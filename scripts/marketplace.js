// Checks, builds and publishes the plugins in `packages/`. Uses only Node's own modules, so the
// job that publishes runs no third-party code.
//
//   check              validate every plugin
//   plan               validate, and print which plugins need building (GitHub Actions output)
//   build <plugin>     build one plugin, such as `third-party/my-plugin`, into `out/`
//   assemble           combine `out/` with what is already published into `site/`
//
// `plan` and `assemble` compare with the published `dist` branch, checked out in `published/`.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  appendFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const SECTIONS = ['duplicis', 'third-party']

/** Names of plugins released with the client that lack the reserved `@duplicis/` scope. */
const RESERVED = new Set(['external-inventory'])

// The client applies the same limits (apps/client/src/main/marketplace/catalog.ts).
const NAME = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z][a-z0-9._-]*$/
const ID = /^[a-z0-9][a-z0-9-]*$/
const VERSION = /^\d+\.\d+\.\d+$/
const SEGMENT = /^[\w@$~+-][\w@$~+.-]*$/
const MAX_FILES = 500
const MAX_BYTES = 50 * 1024 * 1024

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))
const stripDot = (path) => String(path).replace(/^\.\//, '')
const isText = (value, max) => typeof value === 'string' && value.length > 0 && value.length <= max

const compareVersions = (a, b) => {
  const [left, right] = [a, b].map((version) => version.split('.').map(Number))
  return left[0] - right[0] || left[1] - right[1] || left[2] - right[2]
}

/** Files git tracks in a folder, as `{ mode, hash, path }`, with paths relative to it. */
function trackedFiles(root, folder) {
  const output = execFileSync('git', ['ls-files', '-s', '-z', '--', '.'], {
    cwd: join(root, folder),
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  })
  return output
    .split('\0')
    .filter(Boolean)
    .map((line) => {
      const [, mode, hash, path] = /^(\d+) ([0-9a-f]+) \d\t(.*)$/s.exec(line)
      return { mode, hash, path }
    })
}

/** Everything wrong with one plugin's tracked files and manifest. */
export function pluginErrors({ section, id, manifest, files }) {
  const errors = []
  const need = (ok, message) => void (ok || errors.push(message))
  const paths = files.map((file) => file.path)
  const main = stripDot(manifest.main ?? '')
  const hasDist = paths.some((path) => path.startsWith('dist/'))
  const hasBuild = isText(manifest.scripts?.build, 500)

  need(ID.test(id), 'the folder name may use only lowercase letters, digits and dashes')
  need(isText(manifest.name, 100) && NAME.test(manifest.name), '"name" is missing or invalid')
  need(isText(manifest.version, 50) && VERSION.test(manifest.version), '"version" must be x.y.z')
  need(isText(manifest.description, 2000), '"description" is missing')
  need(/^dist\/[^\s]+\.js$/.test(main), '"main" must be a .js file inside ./dist')
  need(
    manifest.duplicis?.displayName === undefined || isText(manifest.duplicis.displayName, 500),
    '"duplicis.displayName" must be text',
  )
  const { duplicis: client } = manifest.engines ?? {}
  need(
    client === undefined || /^>=\d+\.\d+\.\d+$/.test(client),
    '"engines.duplicis" must look like ">=1.3.0"',
  )
  need(
    files.every(({ mode }) => mode === '100644' || mode === '100755'),
    'symbolic links and submodules are not allowed',
  )
  need(
    !paths.some((path) => /(^|\/)node_modules\//.test(path)),
    'node_modules must not be committed',
  )

  if (section === 'third-party') {
    need(isText(authorOf(manifest), 500), '"author" is missing')
    need(
      !manifest.name?.startsWith?.('@duplicis/') && !RESERVED.has(manifest.name),
      `the name "${manifest.name}" is reserved for Duplicis plugins`,
    )
    need(!hasDist, 'dist must not be committed; it is built from the source')
    need(hasBuild, '"scripts.build" is missing')
  } else {
    need(hasBuild !== hasDist, 'provide either a build script or a prebuilt dist, not both')
  }
  if (hasBuild) need(paths.includes('pnpm-lock.yaml'), 'pnpm-lock.yaml is missing')
  return errors
}

const authorOf = ({ author }) => (typeof author === 'string' ? author : author?.name)

/** Read and validate every plugin. Throws one error listing every problem. */
export function readPlugins(root) {
  const plugins = []
  const errors = []
  const seen = new Map()
  for (const entry of readdirSync(join(root, 'packages'), { withFileTypes: true }))
    if (!SECTIONS.includes(entry.name))
      errors.push(`packages/${entry.name}: plugins go in packages/third-party`)
  for (const section of SECTIONS) {
    const parent = join(root, 'packages', section)
    if (!existsSync(parent)) continue
    for (const entry of readdirSync(parent, { withFileTypes: true })) {
      if (entry.name === '.gitkeep') continue
      const folder = `packages/${section}/${entry.name}`
      try {
        if (!entry.isDirectory()) throw new Error('only plugin folders belong here')
        const files = trackedFiles(root, folder)
        if (!files.some(({ path }) => path === 'package.json'))
          throw new Error('package.json is missing, or not added to git')
        const manifest = readJson(join(root, folder, 'package.json'))
        const plugin = { section, id: entry.name, folder, manifest, files }
        errors.push(...pluginErrors(plugin).map((message) => `${folder}: ${message}`))
        for (const key of [`name ${manifest.name}`, `folder name ${entry.name}`]) {
          if (seen.has(key))
            errors.push(`${folder}: the ${key} is already used by ${seen.get(key)}`)
          seen.set(key, folder)
        }
        plugins.push(plugin)
      } catch (error) {
        errors.push(`${folder}: ${error.message}`)
      }
    }
  }
  if (errors.length) throw new Error(errors.join('\n'))
  return plugins
}

/** Identifies a plugin's source. Its README can change without a new version. */
const sourceHash = ({ files }) =>
  createHash('sha256')
    .update(
      files
        .filter(({ path }) => path !== 'README.md')
        .map(({ mode, hash, path }) => `${mode} ${hash} ${path}\n`)
        .sort()
        .join(''),
    )
    .digest('hex')

/** Plugins whose current version is not published yet. Throws when a change kept its version. */
export function pluginsToBuild(plugins, published) {
  const errors = []
  const pending = plugins.filter((plugin) => {
    const previous = published.find((entry) => entry.name === plugin.manifest.name)
    if (!previous) return true
    const order = compareVersions(plugin.manifest.version, previous.version)
    if (order > 0) return true
    if (order < 0 || previous.source !== sourceHash(plugin))
      errors.push(`${plugin.folder}: raise "version" above the published ${previous.version}`)
    return false
  })
  if (errors.length) throw new Error(errors.join('\n'))
  return pending
}

const publishedEntries = (root) => {
  const path = join(root, 'published/catalog.json')
  return existsSync(path) ? readJson(path).plugins : []
}

/** Build one plugin, and copy what players download to `out/<section>/<id>`. */
function build(root, target) {
  const plugin = readPlugins(root).find(({ section, id }) => `${section}/${id}` === target)
  if (!plugin) throw new Error(`Unknown plugin: ${target}`)
  const source = join(root, plugin.folder)
  if (plugin.manifest.scripts?.build) {
    // Arguments are constant, so the shell that Windows needs to start pnpm is safe here.
    const pnpm = (...args) =>
      execFileSync('pnpm', args, {
        cwd: source,
        stdio: 'inherit',
        shell: process.platform === 'win32',
      })
    pnpm('install', '--frozen-lockfile')
    pnpm('run', '--if-present', 'lint:tsc')
    pnpm('run', 'build')
  }
  const output = join(root, 'out', plugin.section, plugin.id)
  rmSync(output, { recursive: true, force: true })
  mkdirSync(output, { recursive: true })
  cpSync(join(source, 'dist'), join(output, 'dist'), { recursive: true })
}

/** Paths of every file below a folder, separated by `/`. */
function listFiles(directory, prefix = '') {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = `${prefix}${entry.name}`
    if (entry.isDirectory()) return listFiles(join(directory, entry.name), `${path}/`)
    if (!entry.isFile()) throw new Error(`${path} is not a regular file`)
    return [path]
  })
}

/** Create the files players download for one plugin, and its catalog entry. */
function publishPlugin(root, site, plugin, names) {
  const { section, id, folder, manifest } = plugin
  const built = join(root, 'out', section, id, 'dist')
  if (!existsSync(built)) throw new Error(`${folder}: it was not built`)
  const target = join(site, 'plugins', section, id, manifest.version)
  rmSync(target, { recursive: true, force: true })
  mkdirSync(target, { recursive: true })
  listFiles(built)
  cpSync(built, join(target, 'dist'), { recursive: true })
  const { scripts: _, devDependencies: __, packageManager: ___, ...shipped } = manifest
  writeFileSync(join(target, 'package.json'), JSON.stringify(shipped, null, 2) + '\n')
  for (const { path } of plugin.files)
    if (/^(?:licen[cs]e|copying|notice)(?:\.|$)/i.test(path) && !path.includes('/'))
      cpSync(join(root, folder, path), join(target, path))

  const files = listFiles(target).map((path) => {
    if (path.length > 200 || !path.split('/').every((s) => SEGMENT.test(s) && !s.endsWith('.')))
      throw new Error(`${folder}: unsupported file name ${path}`)
    const contents = readFileSync(join(target, path))
    return {
      path,
      size: contents.length,
      sha256: createHash('sha256').update(contents).digest('hex'),
    }
  })
  const paths = files.map(({ path }) => path)
  if (files.length > MAX_FILES || files.reduce((sum, { size }) => sum + size, 0) > MAX_BYTES)
    throw new Error(`${folder}: the built plugin is too large`)
  if (new Set(paths.map((path) => path.toLowerCase())).size !== paths.length)
    throw new Error(`${folder}: two built files differ only by upper and lower case`)
  if (!paths.includes(stripDot(manifest.main)))
    throw new Error(`${folder}: the build did not create ${manifest.main}`)
  const guide = manifest.duplicis?.guide
  if (guide && !paths.includes(stripDot(guide)))
    throw new Error(`${folder}: the build did not create the guide ${guide}`)

  return {
    name: manifest.name,
    id,
    section,
    closedSource: !manifest.scripts?.build,
    version: manifest.version,
    displayName: manifest.duplicis?.displayName ?? manifest.name,
    description: manifest.description,
    author: authorOf(manifest),
    minClient: manifest.engines?.duplicis?.slice(2),
    requires: Object.keys({ ...manifest.dependencies, ...manifest.peerDependencies }).filter(
      (name) => names.has(name) && name !== manifest.name,
    ),
    source: sourceHash(plugin),
    files,
  }
}

/** Write the complete next state of the `dist` branch to `site/`. */
export function assemble(root) {
  const plugins = readPlugins(root)
  const published = publishedEntries(root)
  const pending = new Set(pluginsToBuild(plugins, published))
  const names = new Set(plugins.map(({ manifest }) => manifest.name))
  const site = join(root, 'site')
  rmSync(site, { recursive: true, force: true })
  mkdirSync(site, { recursive: true })
  // Older versions stay, so a client that just read the previous catalog can finish.
  if (existsSync(join(root, 'published/plugins')))
    cpSync(join(root, 'published/plugins'), join(site, 'plugins'), { recursive: true })
  const entries = plugins.map((plugin) =>
    pending.has(plugin)
      ? publishPlugin(root, site, plugin, names)
      : published.find(({ name }) => name === plugin.manifest.name),
  )
  entries.sort((a, b) => a.name.localeCompare(b.name))
  writeFileSync(
    join(site, 'catalog.json'),
    JSON.stringify({ version: 1, plugins: entries }, null, 2) + '\n',
  )
  return entries
}

function run([command, argument]) {
  const root = resolve(fileURLToPath(import.meta.url), '../..')
  if (command === 'check') {
    console.log(`${readPlugins(root).length} plugin(s) are valid.`)
  } else if (command === 'plan') {
    const pending = pluginsToBuild(readPlugins(root), publishedEntries(root))
    const targets = JSON.stringify(pending.map(({ section, id }) => `${section}/${id}`))
    console.log(`To build: ${targets}`)
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `plugins=${targets}\n`)
  } else if (command === 'build' && argument) {
    build(root, argument)
  } else if (command === 'assemble') {
    console.log(`The catalog lists ${assemble(root).length} plugin(s).`)
  } else {
    throw new Error('Usage: marketplace.js check | plan | build <section/plugin> | assemble')
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    run(process.argv.slice(2))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
