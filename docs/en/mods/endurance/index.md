---
title: "A Little More: Endurance"
description: How to install and play Endurance.
status: available
prev: false
---

Adds new ways to climb, descend, and cross terrain, with a shared stamina system.

[Screenshots and gameplay](gallery/) · [Roadmap](roadmap/)

## Installation

Download the [Endurance JAR](https://github.com/alittlemore-craft/endurance/releases/latest) and put it in your instance's `mods` folder. Use **Minecraft Java Edition 1.21.1**, **NeoForge 21.1.248**, and **Java 21**. For multiplayer, update the client and server together. Version 0.1.2 changes how they exchange hook data.

Endurance runs on its own. [Optional integrations](integrations/) cover Create chain conveyors, moving blocks in Sable, and Create Aeronautics equipment.

## Grappling hooks

Use a hook to climb to a ledge, lower yourself, or swing across a gap. The head flies in an arc and can catch while falling. The chain wraps around solid edges as the head flies and as you swing. Each bend uses part of the available chain length.

| Default input | Action                                                  |
| ------------- | ------------------------------------------------------- |
| Right-click   | Throw or recall the hook                                |
| Movement keys | Swing below an anchor                                   |
| Left Shift    | Reel in                                                 |
| Left Ctrl     | Pay out chain                                           |
| Space         | Jump from a taut overhead chain and carry your momentum |
| F             | Swap hands while keeping the hook deployed              |

Move the hook to your off hand to free up your pickaxe while hanging.

**Long Reach** extends the chain, **Agility** speeds up reeling, and **Gentle Touch** prevents the head from breaking fragile blocks.

Make a handle from a plank, a chain, and string. Copper, iron, gold, and diamond heads each use three pieces of their material and one flint. Combine the head and handle in a crafting grid. The recipe book shows the layouts.

| Head      | Base chain length (blocks) | Durability |
| --------- | -------------------------: | ---------: |
| Copper    |                         10 |         42 |
| Iron      |                         12 |         72 |
| Gold      |                         17 |         24 |
| Diamond   |                         21 |        156 |
| Netherite |                         26 |        384 |

Craft a netherite head from a netherite ingot and two flint. At a smithing table, use a **Netherite Upgrade** template, a handle, and the netherite head. A diamond hook can replace the handle in this recipe. Its enchantments carry over to the netherite hook.

On a moving Sable ship, the hook head and each bend in the chain follow the blocks they touch, even on a turn. You can reel in or pay out chain as the ship moves. Your hand stays raised while the chain supports your weight.

## Paragliders

Hold a paraglider in your main hand while falling. The canopy opens automatically. Right-click to fold it or open it again while falling. Opening it recalls a loose hook. A hook that supports your weight keeps the canopy folded.

- **Basic Glider.** Craft from sticks and leather to slow falls.
- **Woven Glider.** At a smithing table, combine a Sewn Glider Canopy, a Basic Glider, and a stick.
- **Reinforced Glider.** Combine a Reinforced Glider Canopy, a Woven Glider, and an iron ingot at a smithing table.

Woven and Reinforced Gliders turn more easily and descend more slowly. To gain height, fly over a lit campfire, open fire, or an [active geyser supplied by a compatible mod or pack](integrations/#datapack-tags-and-recipes).

![Glider descent limits in still air at 20 ticks per second. Basic 2.0, Woven 1.0, and Reinforced 0.5 blocks per second.](../../../media/mods/endurance-glider-descent.svg)

## Stamina and elixirs

Sprinting, swimming, climbing, gliding, and hanging on the hook draw from the same reserve. Rest on solid ground to recover. To play with stamina turned off, see [stamina settings](configuration/).

- **Energizing Elixir** restores spent stamina. Mix a water bottle with a carrot in a crafting grid, then heat the mixture over a campfire, in a furnace, or in a smoker.
- **Enduring Elixir** gives you an extra reserve. Use a golden carrot and the same cooking process.

For tier II, brew a water bottle with a carrot. A brewing stand upgrades Energizing II or Enduring II to tier III with glowstone dust. Adding a golden carrot to Energizing II or III gives you the matching Enduring tier.

Find all the gear, components, and elixirs in the **A Little More: Endurance** Creative inventory tab.

## Credits and license

Tictim's [Paragliders](https://www.curseforge.com/minecraft/mc-mods/paragliders) inspired Endurance's stamina system and paragliders.

Endurance and its guides use GPL-3.0-or-later. You can use and modify the mod privately. If you distribute the JAR, provide its corresponding source and follow the GPL terms. Other independent mods in the same pack keep their own licenses. [Full license text](../../../licenses/GPL-3.0.txt)
