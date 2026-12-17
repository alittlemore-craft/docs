---
title: Stamina settings
description: Turn stamina on or off and tune movement costs in Endurance.
status: available
---

## Turn stamina off

In singleplayer, open **Mods → A Little More: Endurance → Config → Gameplay** from the main menu. Set **Stamina** to **OFF** and click **Done**. This setting applies to all singleplayer worlds in the current Minecraft profile. Stamina starts enabled.

For a dedicated server, stop the server, edit `config/endurance-common.toml` in its installation folder, then start it again. This setting applies to everyone on that server.

```toml
staminaEnabled = false
```

When stamina is off, the bar disappears, movement has no stamina cost or exhaustion penalties, and the saved reserve is preserved. Grappling hooks and paragliders remain usable. Set **Stamina** back to **On**, or change the server setting to `true`, to resume using stamina.

## Suspend permanent upgrades

Edit `config/endurance-common.toml` on the server or in the singleplayer profile. Standalone Endurance enables both settings by default. Restart the server or reopen the world after a change.

- `permanentProgressionEnabled = false` suspends permanent bonuses, Vitality Elixir brewing and ingredient loot. Earned levels stay saved. Set it back to `true` to restore the bonuses.
- `permanentProgressionAcquisitionEnabled = false` disables only brewing and ingredient loot. Aeroscapes Reimagine enables the first setting and disables the second. Existing bottles still grant permanent bonuses.

## Tune sprinting, swimming, and climbing

Edit `config/endurance-server.toml` in the instance or server. The active world's `serverconfig/endurance-server.toml`, if present, overrides it. Use the `[movement]` section. [NeoForge server configuration](https://docs.neoforged.net/docs/1.21.1/misc/config/#configuration-types)

| Setting      | Activity                        | Default per tick |
| ------------ | ------------------------------- | ---------------: |
| `sprintCost` | Sprinting                       |              5.0 |
| `swimCost`   | Active swimming                 |              6.0 |
| `climbCost`  | Climbing up a climbable surface |              3.0 |

Use `0.0` to waive a cost in this table. Wading, gliding, load-bearing hooks, and supported handles and rope rides still have their own costs.

For automatic settings supplied by a pack or add-on, see the [stamina API and attributes](../stamina-api/).
