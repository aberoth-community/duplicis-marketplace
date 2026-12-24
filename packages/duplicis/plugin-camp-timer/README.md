# camp timer

External Duplicis plugin that times logging out. Enable **camp timer** in the client's
plugin settings.

While you make camp, the server adds one dot to the notification each second
(`Making camp`, `Making camp.`, `Making camp..`). The plugin counts the dots and shows them
as seconds instead: `Making camp: 0 seconds have passed`, `Making camp: 1 second has passed`.
The server sometimes says `Planning your escape` instead; that wording is kept, as in
`Planning your escape: 6 seconds have passed`. Cancelling (`You abandon your plans to sneak
out.`) stops the count.

When camping completes, the server shows `Camp successful!` (or `Escape successful!`)
without sending a dot for the final second. The plugin replaces it with the total, one
second past the last dot: `Made camp in 3 seconds.` or `You escaped in 7 seconds.` Interrupted camps, for example when you move, are left unchanged.

## Seconds remaining

**Show seconds remaining** is enabled by default. When the map plugin has located you and
your area's logout time is listed in `src/logout-times.ts`, the notification counts down
instead: `Making camp: 2 out of 3 seconds remaining`. Areas without a listed time, or when
the map plugin is disabled or unsure of your area, show elapsed seconds. Keys are the map
plugin's area names and match case-insensitively.

The native text is only rewritten locally; nothing is sent to the server.

## Installation

Build with Node 22 or newer and the pnpm version pinned in `package.json`:

```bash
pnpm install --frozen-lockfile
pnpm build
```

Copy `package.json` and the complete `dist` directory into one plugin folder:

```text
plugins/duplicis-camp-timer-plugin/
  package.json
  dist/
    index.js
```

For a packaged client, put `plugins` beside the Duplicis executable. With `pnpm start`
from the Duplicis repository, use `apps/client/plugins`. Restart the client to discover it.

When working in a Duplicis checkout that includes this repository as a submodule, run
`pnpm start:external` from the Duplicis root to build/watch it and start the development
client with a temporary installation.

## Development and tests

```bash
pnpm build
pnpm lint:tsc
```

Tests live in the Duplicis repository at `test/unit/camp-timer.test.ts`. From the Duplicis
root, run:

```bash
pnpm test:unit test/unit/camp-timer.test.ts
```
