# Auto Marker for Duplicis

Auto Marker posts to a Discord webhook when a boss dies on your screen. The message names the
boss and the realm it died on. It can also include your character's name:

> Tester killed **First Shaman** on white realm.

**Include character name** (off by default) adds your character's name. **Send realm** (on by
default) says which realm the boss died on. Without it, the message is just the boss, "**First
Shaman**", or "Tester killed **First Shaman**" with your character's name. Realm webhooks still
pick where each kill is sent.

The area is not reported, since Map can place you wrongly. Auto Marker only uses it to tell which
Shaman or Master Alchemist died, and to check for White Wolf. It comes from the built-in Map plugin.

## Sidebar

The Auto Marker sidebar has a tab for each realm, starting on the realm you are on.

- **Camp Marker** has a box for each boss, with one for each of the three Shamans in Orc Cave and
  for the **First** (Alchemist's Den) and **Second** (Deep Alchemist's Den) Master Alchemist. Click one to mark that you are camping it on that
  realm, and again to stop. Bosses you camp are filled in. Your camps last until you unmark them
  or close the client.
- **Recently Killed Bosses** lists the kills on that realm from the last 24 hours, newest first,
  with how long ago each was. Point at or click one to see who reported it and when.
  Kills whose realm is unknown are listed below the tabs. The list needs no webhook, and holds the
  kills Auto Marker would report: turning a boss off below leaves its kills out.

Turn off **Show side menu**, the first setting, to remove the menu from the sidebar. Kills are still
reported, and camps you marked stay marked.

With Ally Link, both are shared with your alliance. A boss an ally is camping is ringed in green;
point at it to see who marked it. Kills allies report are listed with yours. When several of you
see one boss die, it is listed once with everyone who reported it: the server gives every client
the same text IDs, so the next spawn of the boss is told apart. The list starts empty with the
client, and fills in from allies who are connected.

## What counts as a kill

A kill counts when Aberoth draws the red death hit over a boss's name tag on your screen. You
do not need to land the final hit yourself. If two different bosses' name tags overlap at that
moment, the death is not reported.

Master Alchemist can turn invisible, hiding his name tag. His red death text, such as
"Gopp, gop murrr... [11]", identifies him anyway. Each death is sent once, even when both his tag
and his death text are seen. The same death text drawn again within 10 seconds is ignored.

Some bosses only spawn in certain areas: White Wolf in Forest, Shaman in Orc Cave and Grand
Shaman's Lair, and Master Alchemist in Alchemist's Den and Deep Alchemist's Den. If Map places
one of these kills anywhere else, it must have your area wrong, so the area counts as unknown.
Bosses without spawn areas count anywhere.

- **Shaman** is only marked in the areas checked under it: **Orc Cave** (on by default) and
  **Grand Shaman's Lair** (off by default).
- **White Wolf** is only marked in **Forest**. Its name must have been the unfriendly or harmony
  color just before death. A friendly-colored White Wolf is likely a summon.

When a Shaman dies, a toast asks which one you killed: **First**, **Second**, **Third** or **Grand
Shaman's Lair**. Choosing one sends, for example, "**First Shaman** was killed on yellow realm."
You are not asked when Map says you are in Grand Shaman's Lair. Choosing a Shaman whose area is
turned off sends nothing. If the toast expires or you close it, the kill is sent as "Shaman", unless
Map did not know the area and either area is turned off, since it may have been one of those.

When a Master Alchemist dies and Map does not say which den you are in, a toast asks whether it was
the **First** or the **Second**, the one in Deep Alchemist's Den. If Map knows, the kill is sent
straight away as the first or second. An unanswered question sends "Master Alchemist".

Toasts last 10 seconds by default. Change this with **Time to answer (seconds)**, or turn the
questions off with **Ask which Shaman** and **Ask which Master Alchemist**, under each boss. Nothing
is asked when no webhook is set.

Area names must match the names in your imported map data, ignoring case and extra spaces. White
Wolf kills are not sent when Map cannot settle on one area.

The other bosses count anywhere: Ratingar, Grand Shaman, Ourik, Master Alchemist, Forstyll,
Master Thief, Minotaur, Plague Rat, Werewolf, Lich and Skaldor. **Report boss kills** turns
reporting off for every boss. Each boss also has its own toggle below it.

## Shorthand names

**Use shorthand names** (off by default, first under **Report boss kills**) sends each boss by a
short name instead, such as "**S1** was killed on white realm." Each boss has a
**Shorthand name** box under its toggle. An empty box shows, greyed out, what will be sent: the
default shorthand if there is one, otherwise the full name.

Some kinds of boss have their own boxes and defaults:

- **First**, **Second** and **Third Shaman**: S1, S2 and S3.
- **First** and **Second Master Alchemist**: M1 and M2.

When none of these applies, such as an unanswered question or a Shaman in Grand Shaman's Lair, the
boss's own shorthand is sent. Without one, the full name is sent. Toasts and in-game notifications
always use the full name.

## Webhooks

Set **Default Discord webhook URL** to a URL such as
`https://discord.com/api/webhooks/<id>/<token>`. Under it, each realm has its own optional webhook,
which replaces the default for kills in that realm. Blank realm webhooks use the default.

Auto Marker also accepts discordapp.com, canary, ptb and versioned API URLs, plus a
`?thread_id=` query, and sends them all through discord.com. Any other URL shows an error and is
ignored until you correct it. Mentions in messages are disabled.

## Notifications

**Notify when a kill is sent** chooses how you hear about a sent kill: **Toast** (the default),
**In-game notification**, **Both** or **Neither**. Either notification lasts 1.5 seconds and
reads, for example, "Shaman marked as killed on white realm." If Discord rejects a kill or
cannot be reached, an error toast appears whatever this setting is.

## Other plugins

Other plugins, such as Ally Link, can hear of each kill Auto Marker marks with
`observeMarkedKills(listener)`, exported from `@duplicis/plugin-auto-marker`. Each kill has the
boss's name, realm, which of several it was when known, and when it died, with the text IDs of the
boss's name tag (when it was shown) and of its death text. The server gives every client the same
IDs, so kills reported by several players can be matched. It is reported once any
question is answered or times out, as it is sent. A kill Auto Marker would report is also
reported when no webhook is set, so it can be shared without one. Auto Marker works the same
when nothing listens.

The sidebar's lists are shared through these exports:

- `subscribeToCamps(listener)` gives the bosses you are camping, now and on each change.
- `setAllyCamps(id, { name, camps })` shows an ally's camps, replacing their last; pass
  `undefined` to remove them.
- `addAllyKills(kills)` lists kills allies reported, each with `by`, the names of who saw it.
- `getRecentKills()` returns the listed kills in the same form, for allies who missed them.
- `forgetAllyKills()` removes what allies reported and keeps your own kills.

## Client requirements

The client's content security policy must allow `https://discord.com/api/webhooks/` under
`connect-src`. Duplicis clients that include Auto Marker's companion change allow it.

## Development

```bash
pnpm install
pnpm lint:tsc
pnpm build   # dist/index.js
```

Unit tests live in the Duplicis client checkout at `test/unit/auto-marker.test.ts`:

```bash
pnpm vitest run test/unit/auto-marker.test.ts
```
