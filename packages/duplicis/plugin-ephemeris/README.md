# Ephemeris

External plugin for predicted orb changes and moon phases. Enable or disable it with
**Settings → Ephemeris**. All options and filters persist per profile through `Plugin.config`.
Disabling it releases downloads, timers, and owned notifications immediately.

## Installation

Use a Duplicis client that provides the shared plugin utilities, sidebar visibility, and
`@duplicis/ui/popout` APIs. The client changes accompanying this port provide those APIs.
From this repository, build the plugin with `pnpm install --frozen-lockfile` and `pnpm build`.
Copy `package.json` and the complete `dist` directory into one plugin folder:

```text
plugins/duplicis-plugin-ephemeris/
  package.json
  dist/
    index.js
    ephemeris.css
```

For packaged clients, place `plugins` beside the Duplicis executable. In development the
plugin directory is relative to the client process working directory; `pnpm start` from the
Duplicis repository normally uses `apps/client/plugins`. Restart the client to discover it.
The previous built-in used the same name, version, and binding keys, so its profile settings
are reused. Do not install a second copy alongside a client that still includes the built-in.

The emitted stylesheet contains the plugin's Tailwind/Skeleton utilities, and image assets are
bundled with the distribution. Keep the entire `dist` tree when installing or distributing it.

- Notifications default to **10 minutes** and **1 minute** before each matching prediction. Each can
  be set to 0 (off), or any whole number of minutes up to 1440.
- The optional countdown defaults to **5 seconds**, counts down once per second, and ends with
  “Predicted now.” Its length can be set from 1 to 60 seconds.
- On connecting, the next matching event within an enabled alert window is announced even if its
  first warning time has passed. If it is already within the countdown, the countdown starts at
  the remaining time. Normal later warnings still apply.
- **Show side window** hides the sidebar button and closes the panel without disabling alerts.
- The gear beside **Refresh Predictions** opens **Settings → Ephemeris** directly.
- **Notifications** independently turns off both advance notifications and the countdown.
- **Notification type** selects game text, a toast, or both (the default).
- Alerts for all eight orbs, darks, glows, normal returns, and all eight moon phases are enabled
  by default. Configure them in **Settings → Ephemeris**, independently of the sidebar filters.
  Existing sidebar selections are preserved; the new alert preferences start with every event enabled.
  Sidebar filters also include every event by default. Multiple selected orbs match any of
  them; “Require every selected orb” matches their joint presence in the same event for searches only.
- Search by school, orb color, state, phase, and a local date/time range; sort earliest or latest
  first. Date headings avoid repeating the date on every line. The list initially covers the
  next seven days and renders 100 matches at a time. Show more reveals the next page, then extends
  the range by one week in the sort direction and downloads any missing monthly files. All sidebar
  filters, including date/text searches, affect only the list; notifications use the separate alert settings.
- **Use emoji images** uses the supplied WebP assets in the panel and popup notifications.
  Disable it to display school names. Native game notifications always use school names because
  the game's text renderer cannot embed images. Moon phases retain their descriptive names.

## Prediction data

The plugin downloads the public GitHub cache from GitHub's raw-file host, avoiding the unauthenticated
GitHub API request limit; it never generates predictions. On **every load or re-enable**, it
loads `scrolls` and `moon_phases` for the **previous, current, and next UTC months**. Successful
downloads are stored in the plugin's IndexedDB cache. A file less than 24 hours old is reused across
plugin reloads and client restarts. Older files, invalid files, and missing files are downloaded
again; expired files are removed during refresh. Settings remain persisted separately.

An hourly refresh, a UTC month rollover, or the Refresh button rebuilds the active list for those
three months, reusing fresh files and downloading expired or missing ones. Other months download
only when the user selects a date range outside the available window. Searches span
at most twelve months, use at most six simultaneous requests, and retain only the current
search months plus the default three-month window. Choosing a date range automatically loads
the necessary files.

Missing files, HTTP failures/rate limits, malformed data, and 20-second request timeouts display
an incomplete-results notice when they affect the selected date range; expand it to see which files
failed. Successful files remain usable. Disable/re-enable or Refresh to
retry. Alerts are predictions from the community cache, not confirmations from the game.
Past warnings are not replayed after a disconnect or system sleep; reconnecting announces the next
upcoming matching event within the configured alert window.

Sources and format:

- [Monthly prediction cache](https://github.com/aberoth-community/ephemeris-prediction-cache/tree/main/predictions)
  uses `[epochMilliseconds, data]` rows. The parser reads `newGlows`, `newDarks`,
  `returnedToNormal`, and moon `phase`, and ignores Discord timestamps.
- [Bot formatting reference](https://github.com/aberoth-community/ephemeris-discord-bot/blob/main/ephemeris/discordBot/helperFuncs.py):
  `createScrollEventMsgLine` groups glow/dark/normal changes; `createLunarEventMsgLine` labels
  moon phases. The internal `Shadow` marker is omitted.
- [Realm/school mapping](https://bookofaberoth.fandom.com/wiki/Realms): white → Divination,
  black → Evocation, green → Enchantment, red → Necromancy, purple → Transmutation,
  yellow → Conjuration, cyan → Abjuration, blue → Illusion.

## Development and tests

`cache.ts` handles bounded downloads and cache replacement; `events.ts` validates and filters
rows; `scheduler.ts` handles wall-clock thresholds and deduplication; `plugin.svelte.ts` owns
the lifecycle and notifications. The views use the client's shared sidebar and popout APIs,
toast snippets, Tailwind/Skeleton styles, and English/Spanish/Portuguese translations.

Run these commands from this plugin repository:

```powershell
pnpm install --frozen-lockfile
pnpm lint:tsc
pnpm lint:svelte
pnpm test
pnpm build
pnpm test:e2e
```

Unit tests cover prediction parsing, filters, UTC boundaries, caching, cancellation, alert
thresholds, countdowns, and missed-alert behavior. The Electron tests exercise the actual
external bundle, sidebar filtering, settings, visibility, notifications, and cleanup. The
controlled game fixture does not verify predictions against the live game.

`pnpm test:e2e` builds the plugin and a Duplicis checkout, then copies the manifest and full
`dist` directory into temporary plugin storage. It uses the client's Electron fixture and an
isolated profile/database; it does not modify a player's installation. In this submodule it
finds the parent client automatically. For a separate checkout, place Duplicis beside this
repository or set `DUPLICIS_CLIENT_ROOT` to the client repository path. Initialize the
client's submodules and install its dependencies before running integration tests.

The package pins its public `@duplicis/types` dependency to the revision containing the shared
UI declarations and direct settings navigation API. To develop against newer, unpublished types, run `pnpm types:local` with a
compatible local types checkout. As a submodule it finds `../types`; otherwise pass the checkout
path, for example `pnpm types:local ../duplicis/packages/types`. This creates an ignored
public-types snapshot and does not import private core source.
