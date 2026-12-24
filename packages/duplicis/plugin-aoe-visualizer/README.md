# AoE Visualizer for Duplicis

Hover an item in your inventory and AoE Visualizer draws its area of effect as a circle around your
character's feet: a transparent fill with a slightly darker edge. It works with the game's own
inventory and with External Inventory's sidebar slots.

## Entries

The sidebar lists the areas of effect it knows. These ship with the plugin, with fixed radii in game
pixels, and already know their scrolls' sprites:

| Entry           | Radius | Color   |
| --------------- | -----: | ------- |
| Healing Wind    |     76 | #ff0000 |
| Revealing Light |     91 | #ffffff |
| Harmony         |     60 | #85f488 |
| Fear            |    121 | #327800 |
| Confusion       |     60 | #02931a |
| Fatigue         |     60 | #02931a |
| Aware           |    182 | #00ffea |

For a shipped entry you can change the color and turn it off. If you had already added one of these
yourself with the same name and radius, it becomes the shipped entry, keeping your color and
hotkeys.
Add your own with an item name, a radius in game pixels and a color. You can rename them, change
their radius and color, turn them off without deleting them, or delete them.

## Teaching an entry its item

An entry matches items by name. The game sends item images without names, so each entry has to be
taught its item once: press **Add item** on the entry, then click the item in your inventory, in
the game or in External Inventory's sidebar. Press Esc to cancel. While you are choosing, clicks on
the game and on inventory slots are not sent to the game, so choosing a consumable does not use it.
The image is learned by the shared plugin utilities, which remember it between sessions and name it
whenever the game caches it, so every plugin can tell the item apart without comparing images
again. **Forget** removes what was learned.

## Finding your feet

AoE Visualizer follows your name tag with the Map plugin, which must be on. Your feet are 13 game
pixels below the shortest character's name tag, plus your name offset, which Map detects from your
area crossings. Until Map has detected it, **Name offset when undetected** is used (2 by default).
