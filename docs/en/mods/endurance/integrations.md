---
title: Integrations
description: Endurance integrations for modpacks, datapacks and NeoForge add-ons.
status: available
---

Endurance 0.1.0 runs on Minecraft 1.21.1 with NeoForge 21.1.248 and Java 21. For multiplayer, install the same Endurance release on the client and server. For server settings such as the stamina costs of sprinting, swimming and climbing, see [Configuration](../configuration/).

## Compatible mods

| Mod                              | Version | What Endurance supports                                                                   |
| -------------------------------- | ------- | ----------------------------------------------------------------------------------------- |
| Create                           | 6.0.10  | Recover stamina while riding chain conveyors.                                             |
| Sable                            | 2.0.6   | Anchor grappling hooks to moving blocks.                                                  |
| Create Aeronautics (`simulated`) | 1.3.2   | Spend stamina while hanging from handles or riding ropes. Requires both Create and Sable. |

These mods are optional.

## Datapack tags and recipes

Block tags go in `data/endurance/tags/block/`. Item tags go in `data/endurance/tags/item/`. Use a JSON file named after the tag, such as `no_hook_anchor.json`.

| Tag                          | Use                                                                                                                                                                          |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `#endurance:no_hook_anchor`  | A hook head bounces off these blocks. This rule takes precedence over the fragile-block rule.                                                                                |
| `#endurance:fragile`         | The hook breaks these blocks with drops and retracts if the player can build and the world allows interaction there. Gentle Touch prevents the break.                        |
| `#endurance:geyser_updrafts` | A tagged block with a Boolean `active` property set to `true` creates an updraft for paragliders.                                                                            |
| `#endurance:hooks`           | Use this tag in recipes and item filters. It also controls which items support Endurance's hook enchantments. Adding an item to the tag does not give it grappling behavior. |

Use recipes or loot tables to make Endurance gear available through your pack's progression. Hook repair materials use the corresponding common ingot and gem tags, such as `#c:ingots/iron` and `#c:gems/diamond`.

### Steel grappling hooks

Endurance 0.1.0 registers copper, iron, gold, diamond and netherite hooks. A datapack or a Java add-on using the public API cannot register another hook material. A steel hook with its own item ID, base range and repair rule requires a change to Endurance. Yori3o's Grappling Hooks has its own JSON format for adding materials in a mod JAR. [Yori3o's add-on guide](https://github.com/yori3o/Yori3osGrapplingHooks/wiki/1.-hooks.json)

For a steel crafting path, add a recipe that accepts your steel ingot and returns `endurance:iron_grappling_hook`, or make `endurance:iron_hook_head` from steel and assemble it with the existing handle. Recipe result components can give the iron hook stack a custom name, more durability or an enchantment such as Long Reach. A resource pack can change the hook's appearance. The stack still uses the iron hook's item ID, repair rule and deployed head.

For example, put this recipe in `data/my_pack/recipe/steel_hook_head.json`. It requires a mod that populates `#c:ingots/steel`. If your steel has no common tag, replace the `M` ingredient with the exact steel ingot item ID.

```json
{
  "type": "minecraft:crafting_shaped",
  "category": "equipment",
  "pattern": [" M ", "MFM"],
  "key": {
    "M": { "tag": "c:ingots/steel" },
    "F": { "item": "minecraft:flint" }
  },
  "result": { "id": "endurance:iron_hook_head", "count": 1 }
}
```

To accept steel for anvil repair, add your steel ingot to `#c:ingots/iron`. The iron hook head recipe and any other recipes that use this shared tag will also accept the ingot.

## Java add-ons

Compile against the Endurance release JAR and declare an `endurance` dependency in your NeoForge mod metadata for the versions you test. The [Stamina API](../stamina-api/) covers reserve reads, one-time payments, sustained activities and player attribute modifiers.

### Hanging pose

Animation add-ons that draw their own arms can call `io.github.alittlemorecraft.endurance.hook.HookHangingPose.sample(player, partialTick)` on the client render thread. The returned pose contains the physical left or right arm, the world-space direction toward the first taut chain segment, and a blend weight from 0 to 1. Use that arm for both the pose and the held-item transform. If the sample returns `null`, keep the normal pose.

### Moving geometry

`HookGeometry` handles coordinate transforms and collision queries for moving blocks. Calling `Hooks.setGeometry` replaces the single adapter used by all hooks. The bundled Sable integration uses that same adapter slot.
