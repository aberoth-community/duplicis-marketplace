# External inventory

An external Duplicis plugin maintained in
[duplicis-plugin-external-inventory](https://github.com/aberoth-community/duplicis-plugin-external-inventory).
It is not registered as a built-in. Duplicis includes this repository as a submodule at
`packages/plugin-external-inventory`.

For standalone development, use Node 22.12 or newer and the pinned pnpm version:

```sh
pnpm install
pnpm build
pnpm lint:tsc
pnpm lint:svelte
```

Production builds use `vite-plugin-javascript-obfuscator` for plugin JavaScript and compiled
Svelte components. Development serving stays unobfuscated, source maps are disabled, and shared
Duplicis/Svelte runtimes remain external. Obfuscation adds reverse-engineering effort; it does
not make downloadable code or embedded secrets confidential. Ship [LICENSE](LICENSE) with
every build.

Run `pnpm start:external packages/plugin-external-inventory` from the Duplicis root to build and discover it for development.
For manual installation, build with `pnpm -C packages/plugin-external-inventory build`, then
copy this package's `package.json` and complete `dist` directory into a directory inside the
client's external plugin directory. Restart the renderer after installation or enabling/disabling
this plugin's native patches.

Open the backpack sidebar icon or press **I** (also accepts uppercase I). Configure the shortcut
using the settings plugin's normal hotkey recorder. Editable fields, the game's Say buffer,
server input prompts, and IME composition keep their typing input.
The gear button in the inventory header opens this plugin's settings directly.

The top slots are left ring (35), right ring (34), amulet (36), then top/middle/bottom charms
(37/38/39) and sack (logical slot 10). Slots 1–8 correspond to logical slots 11–18.
Sack and primary placement comes from each window's original native grid position: the server
can reuse a dropped sack's window handle for a primary item. Clicks and automatic opening
always use the current live window handle rather than the logical slot number. Equipment fills its fixed slot;
loose inventory fits six items per row by default, independently of game settings. Change
the integer **Items per inventory row** setting (1–16) to resize its cells automatically.
The six SVG outlines preserve the supplied PNGs as horizontal pixel runs, including transparency.
**Accessory and primary slot size (%)** resizes both groups together (50–150%). The default
of 80% saves vertical space; 100% restores the original responsive size. Larger slots stop growing at the panel width;
loose inventory sizing remains controlled by **Items per inventory row**.
An occupied slot replaces its placeholder.

Stacking by global resource cache ID and middle-button rearrangement are on by default.
Compact filling is off by default: removed stacks leave holes, filled by the next new stack.
Enable **Fill empty spaces** to keep all items together. Existing saved settings retain their value.
Clicks target the first remaining member of a stack. Middle-button dragging inserts at the drop
position. Moving to a later slot shifts the intervening items left without creating a gap.
Moving to an earlier slot shifts items right until the first hole. A live preview follows the pointer
and highlights the destination. Escape, losing focus, or releasing outside the inventory cancels
the drag. Dragging never sends mouse input to the server. Ordering lasts for the game session, including closing and
reopening the panel. The inventory region scrolls to the last occupied row.

Automatic opening is enabled separately for primary containers and the sack. The supplied
three primary images and one sack image are the bundled recognition lists. Images are normalized through
a canvas before comparison. Matching sends one left press/release, once per image transition or
panel opening; it does not retry while waiting for the server. Only current, input-ready sessions
are eligible. No unknown image is clicked.

Validation from the Duplicis root:

```sh
pnpm -C packages/plugin-external-inventory lint:tsc
pnpm -C packages/plugin-external-inventory lint:svelte
pnpm test:unit test/unit/external-inventory.test.ts
pnpm -C apps/client build
pnpm -C packages/plugin-external-inventory build
pnpm test:e2e external-inventory.test.ts
```

Electron tests use controlled native fixtures and isolated storage; they do not connect to a
live game server. The native declarations here describe only the hooks this plugin uses and
must be checked when upstream native code changes. Tests live in the Duplicis repository and use
its existing runners. This package builds against pinned public declarations without private core
source; the installed distribution needs only its manifest and `dist`.

Inventory installs its rendering hooks after the settings plugin's item renderer, keeping
item and accessory canvases available to the side menu while suppressing their main-canvas
rendering for as long as the plugin is enabled, including while its menu is closed.
