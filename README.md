# Duplicis Marketplace

Plugins you can install from the **Marketplace** tab in the settings menu of
[Duplicis](https://duplicis.app).

- **Duplicis plugins** ([`packages/duplicis`](packages/duplicis)) are made by the Duplicis
  developers. Some are published as built files only, and are labeled "Closed source".
- **Third-party plugins** ([`packages/third-party`](packages/third-party)) are made by the
  community. Their full source is in this repository, and the published files are built from it.

> [!WARNING]
> Plugins have full access to the client, including your saved logins. Third-party plugins are
> reviewed before they are added, but a review can't guarantee that a plugin is safe.

Installed plugins are updated when the client starts. To choose when to update, turn off
**Update plugins automatically** in the Marketplace tab.

## Add your plugin

New to Duplicis plugins? Start with the
[developer guide](https://duplicis.app/dev/getting-started).

1. Fork this repository.
2. Add your plugin in `packages/third-party/<your-plugin>`. Use lowercase letters, digits and
   dashes in the folder name.
3. Build it and [test it](#test-your-plugin) in the client.
4. Open a pull request that says what the plugin does and lists any websites it contacts.

Your pull request is checked and built automatically. Once a Duplicis developer approves and
merges it, the plugin is published and appears in the Marketplace tab within a few minutes.

### Files

```
packages/third-party/my-plugin/
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── README.md
├── LICENSE
├── public/guide.json   (optional: the guide players can open in the client)
└── src/index.ts
```

Do not commit `dist/` or `node_modules/`.

### package.json

```json
{
  "name": "duplicis-plugin-my-plugin",
  "version": "1.0.0",
  "description": "One sentence telling players what it does.",
  "author": "Your name",
  "license": "MIT",
  "type": "module",
  "main": "./dist/index.js",
  "scripts": {
    "build": "vite build"
  },
  "devDependencies": {
    "@sveltejs/vite-plugin-svelte": "^7.2.0",
    "svelte": "5.56.7",
    "vite": "^8.1.5"
  },
  "duplicis": {
    "displayName": "My Plugin",
    "guide": "./dist/guide.json"
  }
}
```

- `name` must be unique and can't start with `@duplicis/`. Don't change it after release, or
  players will lose their settings.
- `version` must have the form `1.2.3`.
- Remove `guide` if you don't include `public/guide.json`.
- If your plugin needs a recent client, add `"engines": { "duplicis": ">=1.3.0" }`.
- If it imports another marketplace plugin, add that plugin to `peerDependencies`. The client
  installs it along with yours.

### vite.config.ts

The client provides Svelte and every `@duplicis/*` package, so don't bundle them:

```ts
import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte({ compilerOptions: { css: 'injected' } })],
  build: {
    target: 'chrome130',
    lib: { entry: './src/index.ts', formats: ['es'], fileName: () => 'index.js' },
    rollupOptions: { external: [/^@duplicis\//, /^svelte(?:\/|$)/] },
  },
})
```

Include all of your plugin's styles. Tailwind classes that the client doesn't already use won't
work unless your plugin ships them.

### src/index.ts

```ts
import { Plugin } from '@duplicis/core'

export default class MyPlugin extends Plugin {
  static override name = 'duplicis-plugin-my-plugin'

  override onLoad() {
    console.log('My Plugin is running')
  }
}
```

`name` must match the name in `package.json`.

### Test your plugin

1. Run `pnpm install` and `pnpm build` in your plugin's folder. Commit the `pnpm-lock.yaml` this
   creates.
2. Create a folder for your plugin inside the client's `plugins` folder:
   - Windows: `%APPDATA%\Duplicis\plugins`
   - macOS: `~/Library/Application Support/Duplicis/plugins`
3. Copy `package.json` and `dist` into it, then restart Duplicis.
4. Check that the plugin works, and that it can be turned off and on again.
5. Add your files to git, then run `pnpm check` in this repository's root folder.

Delete the test folder before installing your plugin from the marketplace. The client doesn't
replace plugins that were copied in by hand.

## Rules for third-party plugins

- Include all source code in a readable form. Prebuilt, minified or obfuscated code is not
  accepted.
- Do not download and run code from elsewhere.
- Do not read or send saved logins. Tell players about any other data the plugin sends.
- Only include code and assets you have the right to share.

The client blocks connections to websites it doesn't already allow. If your plugin needs a new
one, say so in your pull request, since it requires a client update.

## Update your plugin

Open a pull request with your changes and a higher `version`. Once it is merged, players with
automatic updates get it the next time they start the client. Others see an **Update** button.

Every change needs a higher version, except changes to `README.md`.

## For Duplicis developers

Plugins in `packages/duplicis` use the same format, may use `@duplicis/` names, and are published
in one of two ways:

- **From source:** the same files as a third-party plugin.
- **Prebuilt:** `package.json`, `dist/`, `README.md` and `LICENSE` only. Leave `scripts.build` out
  of `package.json`. The Marketplace tab labels these "Closed source".

Pushing to `main` runs the [workflow](.github/workflows/marketplace.yml), which publishes to the
`dist` branch. The client reads only that branch, so don't edit it by hand. To remove a plugin
from the marketplace, delete its folder. Players who installed it keep it.
