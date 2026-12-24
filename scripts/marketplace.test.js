import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import { assemble, pluginsToBuild, readPlugins } from './marketplace.js'

let root

const write = (path, text) => {
  mkdirSync(dirname(join(root, path)), { recursive: true })
  writeFileSync(join(root, path), text)
}
const commit = () =>
  execFileSync('git', ['add', '-A', '-f', 'packages'], { cwd: root, stdio: 'ignore' })

/** Add a plugin; `prebuilt` ones hold `dist`, others hold source with a build script. */
function plugin(folder, { prebuilt = false, files = {}, ...manifest } = {}) {
  const base = `packages/${folder}`
  write(
    `${base}/package.json`,
    JSON.stringify({
      name: folder.split('/')[1],
      version: '1.0.0',
      description: 'Test plugin.',
      author: 'Tester',
      main: './dist/index.js',
      ...(prebuilt ? {} : { scripts: { build: 'vite build' } }),
      ...manifest,
    }),
  )
  if (prebuilt) write(`${base}/dist/index.js`, 'built')
  else {
    write(`${base}/src/index.ts`, 'source')
    write(`${base}/pnpm-lock.yaml`, '')
  }
  for (const [path, text] of Object.entries(files)) write(`${base}/${path}`, text)
  commit()
}

const built = (folder, text = 'built') => write(`out/${folder}/dist/index.js`, text)

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'marketplace-'))
  mkdirSync(join(root, 'packages'))
  execFileSync('git', ['init', '-q'], { cwd: root })
})
afterEach(() => rmSync(root, { recursive: true, force: true }))

test('third-party plugins must be source; duplicis plugins may be prebuilt', () => {
  plugin('duplicis/closed', { name: '@duplicis/plugin-closed', prebuilt: true })
  plugin('duplicis/open', { name: '@duplicis/plugin-open' })
  plugin('third-party/community')
  assert.equal(readPlugins(root).length, 3)

  plugin('third-party/sneaky', { prebuilt: true })
  assert.throws(() => readPlugins(root), /third-party\/sneaky: dist must not be committed/)
})

test('third-party plugins cannot take a reserved or used name', () => {
  plugin('third-party/fake', { name: '@duplicis/plugin-map' })
  plugin('third-party/taken', { name: 'external-inventory' })
  plugin('third-party/one', { name: 'same' })
  plugin('third-party/two', { name: 'same' })
  assert.throws(
    () => readPlugins(root),
    (error) => {
      assert.match(error.message, /"@duplicis\/plugin-map" is reserved/)
      assert.match(error.message, /"external-inventory" is reserved/)
      assert.match(error.message, /name same is already used/)
      return true
    },
  )
})

test('invalid manifests and folders are rejected', () => {
  plugin('third-party/bad', { version: '1.0', main: '../x.js', engines: { duplicis: '^1.0.0' } })
  mkdirSync(join(root, 'packages/official'))
  assert.throws(
    () => readPlugins(root),
    (error) => {
      for (const text of [/must be x\.y\.z/, /inside \.\/dist/, />=1\.3\.0/, /packages\/official/])
        assert.match(error.message, text)
      return true
    },
  )
})

test('publishes the catalog, then only builds versions that are new', () => {
  plugin('third-party/base')
  plugin('third-party/addon', {
    peerDependencies: { base: '>=1.0.0', '@duplicis/plugin-map': '*' },
    engines: { duplicis: '>=1.3.0' },
    devDependencies: { vite: '*' },
    files: { LICENSE: 'text' },
  })
  built('third-party/base')
  built('third-party/addon')
  const [addon] = assemble(root)
  assert.deepEqual(addon.requires, ['base'])
  assert.equal(addon.minClient, '1.3.0')
  assert.equal(addon.closedSource, false)
  assert.deepEqual(addon.files.map(({ path }) => path).sort(), [
    'LICENSE',
    'dist/index.js',
    'package.json',
  ])
  const shipped = JSON.parse(
    readFileSync(join(root, 'site/plugins/third-party/addon/1.0.0/package.json'), 'utf8'),
  )
  assert.equal(shipped.scripts, undefined)
  assert.equal(shipped.devDependencies, undefined)

  cpSync(join(root, 'site'), join(root, 'published'), { recursive: true })
  rmSync(join(root, 'out'), { recursive: true })
  const catalog = () =>
    JSON.parse(readFileSync(join(root, 'published/catalog.json'), 'utf8')).plugins
  assert.deepEqual(pluginsToBuild(readPlugins(root), catalog()), [])

  write('packages/third-party/base/README.md', 'readme')
  commit()
  assert.deepEqual(pluginsToBuild(readPlugins(root), catalog()), [])

  write('packages/third-party/base/src/index.ts', 'changed')
  commit()
  assert.throws(
    () => assemble(root),
    /third-party\/base: raise "version" above the published 1\.0\.0/,
  )

  plugin('third-party/base', { version: '1.0.1' })
  built('third-party/base', 'new')
  const entries = assemble(root)
  assert.equal(entries.find(({ name }) => name === 'base').version, '1.0.1')
  assert.deepEqual(
    entries.find(({ name }) => name === 'addon'),
    addon,
  )
  assert.ok(existsSync(join(root, 'site/plugins/third-party/base/1.0.0/dist/index.js')))
})

test('a plugin removed from the repository leaves the catalog', () => {
  plugin('third-party/base')
  built('third-party/base')
  assemble(root)
  cpSync(join(root, 'site'), join(root, 'published'), { recursive: true })
  rmSync(join(root, 'packages/third-party/base'), { recursive: true })
  commit()
  assert.deepEqual(assemble(root), [])
})

test('a build without the main file is not published', () => {
  plugin('third-party/base')
  write('out/third-party/base/dist/other.js', '')
  assert.throws(() => assemble(root), /did not create \.\/dist\/index\.js/)
})
