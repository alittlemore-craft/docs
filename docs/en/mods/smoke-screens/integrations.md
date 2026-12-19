---
title: Integration and build
description: Use Evasion from a mod or bundle it in a modpack.
status: available
---

## Server API

Use `io.github.alittlemorecraft.smoke_screens.SmokeArrows`.

| Method                            | Use                                                                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `arrowItem()`                     | Get the registered smoke arrow after item registration.                                                                                                      |
| `isSmoke(stack)`                  | Recognize new and legacy smoke ammunition.                                                                                                                   |
| `createCloud(level, center)`      | Create a default cloud on the server thread. The mod sends its state to nearby clients.                                                                      |
| `createSmallCloud(level, center)` | On the server thread, create a cloud with a 2.5-block radius for 80 ticks or renew the nearest small cloud in range. See the [renewal rules](#small-clouds). |
| `obscures(mob, target)`           | Check whether smoke blocks a hostile mob’s sight line to a player on the same server level.                                                                  |

```java
import io.github.alittlemorecraft.smoke_screens.SmokeArrows;

SmokeArrows.createCloud(serverLevel, impactPosition);
boolean screened = SmokeArrows.obscures(hostileMob, player);
```

### Small clouds

Call `SmokeArrows.createSmallCloud(ServerLevel level, Vec3 center)` on the server thread with a world-space position. Calling it on another thread throws `IllegalStateException`. A non-finite coordinate throws `IllegalArgumentException` on a loaded level.

The method shares its limit with Small Smoke Rounds. It returns `false` for an unloaded level or if **any** active small cloud in the same dimension within 2.5 blocks, including the boundary, was created or renewed less than 20 ticks ago.

Otherwise it creates a neutral cloud or renews the nearest active small cloud in range, notifies nearby clients and returns `true`. Renewal sets the remaining lifetime to 80 ticks. It preserves the ID, position, density and dispersal state. Dispersers and wind charges work on these clouds.

## Optional integrations

Install gameplay mods and their dependencies on both sides and restart the client and server. The [player guide](../) covers smoke recipes, generator settings and ammunition.

| Mod                                                        | Effect                                                                                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Create                                                     | Drive a generator through its rear shaft. Supply Smoke Medium by bottle or side pipe. [See the connections](../gallery/).                  |
| Create Big Cannons 5.11.7 with Create                      | Fire a Smoke Shell from a cannon or a Small Smoke Round from an autocannon.                                                                |
| Sable                                                      | Smoke stays at the release point when the ship moves.                                                                                      |
| Jade                                                       | Smoke hides the overlay for obscured targets.                                                                                              |
| Punchy                                                     | Animates the Slipstep Phial.                                                                                                               |
| [Held Models](../../held-models/) with Modefite and Puzzle | Shows 3D equipment, including an arrow on the bowstring. The bomb, disperser, knife and rocket use the same setting in hand and in flight. |
| Sound Physics Remastered                                   | Processes the positional sounds of smoke forming and thinning.                                                                             |

Set individual models in **Weapons and ammunition**. The phial is under **Instruments and other items**. If using Refined Tools without Held Models, Modefite handles the bow and crossbow models.

## In Aeroscapes

The pack companion checks the Smoke Arrow talent when firing a bow or crossbow with smoke ammunition and when throwing a smoke bomb. Evasion supplies the recipes and keeps the original `aeroscapes_reimagine:smoke_arrow` ID so arrows carry over in existing worlds.

## Build from source

In the [Evasion](https://github.com/alittlemore-craft/evasion) project, use JDK 21 and run `./gradlew check jar`. The JAR appears in `build/libs/`. See the [GPL license](../../../../licenses/GPL-3.0.txt).
