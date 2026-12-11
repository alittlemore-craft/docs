---
title: Integration and build
description: Use Smoke Screens from a mod or bundle it in a modpack.
status: available
---

## Server API

Use `io.github.alittlemorecraft.smoke_screens.SmokeArrows`.

| Method                       | Use                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| `arrowItem()`                | Get the registered smoke arrow after item registration.                                     |
| `isSmoke(stack)`             | Recognize new and legacy smoke ammunition.                                                  |
| `createCloud(level, center)` | Create a default cloud on the server thread. The mod sends its state to nearby clients.     |
| `obscures(mob, target)`      | Check whether smoke blocks a hostile mob’s sight line to a player on the same server level. |

```java
import io.github.alittlemorecraft.smoke_screens.SmokeArrows;

SmokeArrows.createCloud(serverLevel, impactPosition);
boolean screened = SmokeArrows.obscures(hostileMob, player);
```

## In Aeroscapes

The pack companion checks the Smoke Arrow talent at bow release and when you throw a smoke bomb. Smoke Screens supplies the recipes and keeps the original `aeroscapes_reimagine:smoke_arrow` ID so arrows carry over in existing worlds.

With Held Models and Refined Tools enabled, the smoke arrow and bomb can use 3D hand models. The arrow uses the same model on the bowstring. Switch either item to a flat model under **Weapons and ammunition** in the Held Models settings. [Held Models guide](../../held-models/)

## Positional audio

Smoke hisses as the cloud forms. A different sound signals that the cloud is thinning. Sound Physics Remastered can process both positional sounds when installed.

## Build from source

In the [Smoke Screens](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/v1.4.4/mods/smoke-screens) project, use JDK 21 and run `./gradlew check jar`. The JAR appears in `build/libs/`. See the [GPL license](../../../../licenses/GPL-3.0.txt).
