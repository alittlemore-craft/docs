---
title: Integration and build
description: Use Evasion from a mod or bundle it in a modpack.
status: available
---

## Server API

Use `io.github.alittlemorecraft.smoke_screens.SmokeArrows`.

| Method                            | Use                                                                                                                                                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `arrowItem()`                     | Get the registered smoke arrow after item registration.                                                                                                                |
| `isSmoke(stack)`                  | Recognize new and legacy smoke ammunition.                                                                                                                             |
| `createCloud(level, center)`      | Create a default cloud on the server thread. The mod sends its state to nearby clients.                                                                                |
| `createSmallCloud(level, center)` | On the server thread, create a cloud with a 2.5-block radius for 80 ticks or renew the nearest small cloud in range. A repeat request within 20 ticks returns `false`. |
| `obscures(mob, target)`           | Check whether smoke blocks a hostile mob’s sight line to a player on the same server level.                                                                            |

```java
import io.github.alittlemorecraft.smoke_screens.SmokeArrows;

SmokeArrows.createCloud(serverLevel, impactPosition);
boolean screened = SmokeArrows.obscures(hostileMob, player);
```

## In Aeroscapes

The pack companion checks the Smoke Arrow talent when firing a bow or crossbow and when you throw a smoke bomb. Evasion supplies the recipes and keeps the original `aeroscapes_reimagine:smoke_arrow` ID so arrows carry over in existing worlds.

With [Held Models](../../held-models/) `0.1.0.alpha.6` installed, you can see the 3D smoke arrow in hand and on the bowstring without Refined Tools. The smoke bomb, disperser, throwing knife and signal rocket use the same 3D or flat setting in hand and in flight. Change the setting for each item under **Weapons and ammunition**.

## Positional audio

Smoke hisses as the cloud forms. A different sound signals that the cloud is thinning. Sound Physics Remastered can process both positional sounds when installed.

## Build from source

In the [Evasion](https://github.com/alittlemore-craft/evasion) project, use JDK 21 and run `./gradlew check jar`. The JAR appears in `build/libs/`. See the [GPL license](../../../../licenses/GPL-3.0.txt).
