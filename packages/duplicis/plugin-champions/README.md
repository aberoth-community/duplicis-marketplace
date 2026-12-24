# Champions

An external Duplicis plugin for the public Aberoth Champions leaderboards. Hold **Control**
and right-click a player's name on the main canvas to open their details. Configure the held
key or combination in **Settings → Champions → Player details key**, using the same hotkey
recorder as Auto Dropper. Click the 🏆 sidebar icon to open Champions directly. Turn off
**Settings → Champions → Show sidebar icon** to hide it while keeping player-name shortcuts
available. Its details menu also supports exact player-name and leaderboard-rank searches.

Canvas lookup uses the client's shared `utils.names.isNpcName(name)` check to distinguish
players from NPC and mob labels. Hold the same details key and right-click a mob name to
view its NPC extras catalog observations: HP range, experience, challenge level, uniqueness,
and respawn estimates. Missing values display **unknown**. Matching is case-insensitive. Player names are matched without the "*" a recently renamed character's tag shows, the "!" a wanted player's tag shows, or surrounding whitespace; this applies to lookups, labels, the account list, imports and leaderboard rows.
The catalog lives in Duplicis at `packages/plugin-npc-extras/src/mobs.ts`; friendly NPC labels
live in `npc-names.ts`. Champions uses NPC extras' public `getMobInfo(name)` export when
available and displays unknown values if the provider is unavailable. Manual player searches
remain available.

Enable **Show player skill total** to display a player's skill total alongside their name.
Its sub-options control line sharing, alignment, color, cache size, and above-name placement. Skill display
and above-name placement default to off. Players absent from the skill leaderboard show an
unknown value. Labels follow native name positions, fonts, and canvas scaling without altering
names or intercepting clicks.
**Skill total alignment** chooses Default, Left, or Right within a shared row, starting at Left. Default yields
to the other label's preference. Shared rows hold at most two labels. Conflicting preferences
use priority, then first appearance, with the earlier label on the left when priorities tie.
**Player skill cache size** sets the session limit (1–4096 players), defaulting to **64**.
It is saved per profile and applies immediately, retaining the most recently used completed
entries when reduced. In-flight reads finish before any remaining excess entries are removed.
The session keeps recently used player names and skill totals in memory, including
unranked results. Returning name tags use these totals immediately, even if their native text
ID or capitalization changes. Concurrent reads are deduplicated; least recently used entries
are evicted at the limit. The cache clears on game-session replacement, text-session teardown,
plugin exit, and leaderboard revision changes. Temporary read failures retry after five seconds.
Labels use the client's shared `utils.nameLabels` API. **Share skill total line** defaults to
on, allowing skill totals and NPC extras damage to share the lowest compatible row. Turn it
off for a separate row. The client uses native drawing baselines and measured text height,
without reserving space for disabled annotations. This requires a client with the shared
name-label service.

**Skill total color** opens the client's shared themed color picker from a right-aligned swatch.
It defaults to lavender (`#C2B3FF`, RGB 194/179/255), updates above-name and side labels after
selection, and is saved per profile. Existing saved color choices are retained.

## Accounts: allies, enemies, schools and mains

The **Accounts** section at the bottom of the Champions menu keeps your own list of player
accounts. For each account you can record whether it is an **Ally** or **Enemy** (or leave it
unknown), its school of magic (Divination, Enchantment, Evocation, Necromancy, Transmutation,
Conjuration, Abjuration or Illusion; unknown by default), and its main account(s), separated by
commas. Edit or remove entries from the list below the form, or click a name to look it up.

Looking up a player with the details key also shows an **Account** card: ally or enemy status,
school, main accounts, **Other accounts** (accounts that share a main account with this one),
and **Alt accounts** when other entries list this player as their main. Names in the card are
clickable. **Add to accounts** or **Edit account** fills the form for that player.

When **Settings → Champions → Show ally and enemy labels** is on (the default), a green **A** is
drawn to the left of ally names and a red **E** to the left of enemy names, including wanted
players' names. The letter is 40% of the name's text size, sits a small gap from the name, and is aligned with the top of the name. Players with
unknown status get no label.

When **Settings → Champions → Show school labels** is on (the default), the account's school of
magic is shown in the same column, below the letter, at the same size with a small gap between them: Div (Divination),
Ench (Enchantment), Evo (Evocation), Nec (Necromancy), Trans (Transmutation), Conj (Conjuration),
Abj (Abjuration) or Illu (Illusion). Each is colored like its school's spell scrolls: pale white for Divination, light grey for Evocation, green for Enchantment, red for Necromancy, purple for Transmutation, olive-yellow for Conjuration, teal for Abjuration and blue for Illusion. The letter aligns with the top of the name and the school with
its baseline. Accounts with an unknown school get no school label; a known school is shown even
when ally or enemy status is unknown.

**Export** saves the list as `champions-accounts-<date>.json` to share with allies. **Merge file**
adds another list to yours, field by field: each account's relation, school and mains record
when they were last edited, and the more recently edited value wins. A field left empty when an
account was added was never set and never replaces anything, so a newer file with more mains but
no school keeps your school. Emptying mains or setting Ally/Enemy back to Unknown is an edit, so
a newer clear does override older values; an empty school never replaces a known one. Ties keep your value. Merging never deletes accounts. **Replace from file** discards your list
after confirmation.

The account list is saved **per profile**, like settings: each profile has its own list, and
export, merge and replace affect only the active profile. It lives in the client's local user
data, in the `profileAccounts` store of the `duplicis-champions` IndexedDB database (version 3),
keyed by profile ID and account name. It is never part of the plugin build or the repository; share
a list with Export and Merge file. A list saved by an earlier version, before lists were per
profile, is moved to the first profile that opens Champions after the update.

Each player has a case-insensitive name key, display name, and a rank and numeric amount for
Most Skillful (skill total), Wealthiest (gold), Most Valiant (enemies vanquished), and Most
Righteous (criminals jailed). Missing board entries display **Unranked**. This means absent
from the published board, which may have a limited number of entries. Redacted names on the
public pages are excluded because they cannot be matched reliably; published ranks are preserved.

Data lives in its own persistent IndexedDB database, `duplicis-champions`, shared across
profiles in the same client installation. The `players` store has a lowercase name primary
key and indexes for display name, each board's rank, and each board's amount. Each board
field is `{ rank, amount }` or `null`. `metadata/updatedAt` records the last successful update.
Only one client process at a time can open the client's IndexedDB, so each call opens and closes
its own connection. A client that cannot open it keeps its data in memory, starting from the
account list it last read, and tries again at most every 10 seconds. When the database opens, a
newer leaderboard snapshot replaces the saved one, accounts edited in memory merge field by field
with the saved list, and deletions and replaced lists apply as made.
The menu shows this timestamp, update status, and failures. A fresh snapshot is reused on
startup; the plugin checks once a minute and refreshes when it is at least one hour old.

All four pages must download and validate before one transaction replaces the snapshot and
timestamp. Failures preserve previous data and retry on the next minute. A cross-window lock
prevents duplicate refreshes. Disabling the plugin cancels downloads and releases its input
listeners, timer, menu, and scoped stylesheet. Updates run while the client and plugin are active.

Sources:

- https://aberoth.com/highscore/Most_Skillful_More.html
- https://aberoth.com/highscore/Wealthiest_More.html
- https://aberoth.com/highscore/Most_Valiant_More.html
- https://aberoth.com/highscore/Most_Righteous.html

### Sharing the list with other plugins

Other plugins, such as Ally Link, can keep allies' lists in step through two exports of
`@duplicis/plugin-champions`. `subscribeToAccounts(listener)` gives the active profile's list at
once and after each change, or `undefined` while Champions is off. `mergeSharedAccounts(list)`
merges accounts into it exactly as **Merge file** does: field by field, the more recent edit
winning, nothing deleted. Invalid entries are skipped. It resolves with how many accounts
changed, and merges run one at a time. Champions works the same when nothing uses them.

## Build and install

Use Node 22.12+ and pnpm 11.15.1. In a standalone checkout:

```sh
pnpm install --frozen-lockfile
pnpm lint:tsc
pnpm lint:svelte
pnpm build
```

Install `package.json`, `LICENSE`, and the complete `dist` directory together in a directory
under Duplicis' external `plugins` folder. Restart the client and enable Champions in Settings.
The client supplies core and Svelte through its import map; the plugin does not bundle them.

In the Duplicis repository this plugin is a submodule at `packages/plugin-champions` and is
not a built-in client dependency. Run `pnpm start:external` from the Duplicis root to build,
watch, and load external plugins in development. Restart to load rebuilt external modules.

Tests live in the parent Duplicis repository and use its existing tools and isolated storage:

```sh
pnpm test:unit test/unit/champions.test.ts test/unit/champions-roster.test.ts
pnpm build
pnpm test:e2e champions.test.ts champions-extras.test.ts champions-roster.test.ts
```

Name hit detection filters the shared current text snapshot by the client's name colors,
then checks native `SubWindow` text layout rectangles. It accounts for font size, text motion,
canvas sizing, and overlapping windows, and ignores ambiguous overlapping names. The narrow
native layout adapter is needed because the current public utility API has no name hit test.
It fails closed if those native layout fields change. Fixture tests do not verify live gameplay.

Free to use with Duplicis, but not to redistribute; see [LICENSE](LICENSE).
