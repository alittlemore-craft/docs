---
title: "A Little More: Endurance"
description: How to install and play Endurance.
status: available
prev: false
---

Adds new ways to climb, descend, and cross terrain, with a shared stamina system.

[Screenshots and gameplay](gallery/) · [Roadmap](roadmap/)

## Installation

Download the [Endurance JAR](https://github.com/alittlemore-craft/endurance/releases/latest) and put it in your instance's `mods` folder. Use **Minecraft Java Edition 1.21.1**, **NeoForge 21.1.248**, and **Java 21**. Update the client and server together. Vitality Elixirs and banner patterns on gliders require Endurance 0.3.0.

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

### Choose a grip

Combine a standard handle with leather to make a **Soft Hook Handle**. It cuts stamina use while hanging by 20%. For a steadier position while mining, combine a standard handle with an iron ingot. This **Stabilizing Hook Handle** damps your swing when you release the movement keys.

Use the handle when assembling a hook or refit one at a smithing table. Leave the template slot empty, put the hook in the middle and a different handle on the right. You lose the old handle. The hook keeps its name, enchantments and remaining durability. Check its tooltip to see which grip is fitted.

## Paragliders

Hold a paraglider in your main hand while falling. The canopy opens automatically. Right-click to fold it or open it again while falling. Opening it recalls a loose hook. A hook that supports your weight keeps the canopy folded.

- **Basic Glider.** Craft from sticks and leather to slow falls.
- **Woven Glider.** At a smithing table, combine a Sewn Glider Canopy, a Basic Glider, and a stick.
- **Reinforced Glider.** Combine a Reinforced Glider Canopy, a Woven Glider, and an iron ingot at a smithing table.

Craft a glider with a banner to copy its background and pattern to both wings. The banner is consumed. A plain banner removes the old pattern. Dyes change the fabric color while keeping the pattern. Both smithing upgrades keep the design. Wash the glider in a water cauldron to remove the color and pattern for one water level.

Woven and Reinforced Gliders turn more easily and descend more slowly. To gain height, fly over a lit campfire, open fire, or an [active geyser supplied by a compatible mod or pack](integrations/#datapack-tags-and-recipes).

![Glider descent limits in still air at 20 ticks per second. Basic 2.0, Woven 1.0, and Reinforced 0.5 blocks per second.](../../../media/mods/endurance-glider-descent.svg)

To land through an updraft, hold **Left Ctrl** during normal flight. All three gliders descend at four blocks per second with the canopy open. Release the key to resume normal flight. Change **Pay Out Chain / Descend** in Controls to remap both actions.

## Stamina and elixirs

Sprinting, swimming, climbing, gliding, and hanging on the hook draw from the same reserve. Rest on solid ground to recover. To play with stamina turned off, see [stamina settings](configuration/).

A short chime warns you once when you have about three seconds of stamina left while hanging or gliding. The estimate includes your extra reserve and uses your current rate of stamina loss.

- **Energizing Elixir** restores spent stamina. Mix a water bottle with a carrot in a crafting grid, then heat the mixture over a campfire, in a furnace, or in a smoker.
- **Enduring Elixir** gives you an extra reserve. Use a golden carrot and the same cooking process.

For tier II, brew a water bottle with a carrot. A brewing stand upgrades Energizing II or Enduring II to tier III with glowstone dust. Adding a golden carrot to Energizing II or III gives you the matching Enduring tier.

In standalone Endurance, **Vitality Elixir I** and **II** each add 250 permanent stamina, raising the base reserve from 1,000 to 1,500. Drink them in order. A duplicate or out-of-order dose stays in the bottle. Neither grants a temporary reserve. One ingredient brews up to three bottles.

- **I.** Brew Enduring Elixir II with Heartroot from a mineshaft or jungle temple.
- **II.** Brew Enduring Elixir III with Emberheart from a bastion remnant. Emberheart is also a rare find at ruined Overworld portals.

In Aeroscapes Reimagine, Creative mode and EMI show both elixirs and their ingredients as “Unavailable in Survival.” The pack disables brewing these elixirs and finding their ingredients in chests. You can still drink a bottle you already have.

Find all the gear, components, and elixirs in the **A Little More: Endurance** Creative inventory tab.

## Credits and license

Tictim's [Paragliders](https://www.curseforge.com/minecraft/mc-mods/paragliders) inspired Endurance's stamina system and paragliders.

Endurance and its guides use GPL-3.0-or-later. You can use and modify the mod privately. If you distribute the JAR, provide its corresponding source and follow the GPL terms. Other independent mods in the same pack keep their own licenses. [Full license text](../../../licenses/GPL-3.0.txt)
