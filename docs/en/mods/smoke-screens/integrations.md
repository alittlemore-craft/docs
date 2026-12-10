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
| `createCloud(level, center)` | Create a five-second cloud on the server thread. The mod sends its state to nearby clients. |
| `obscures(mob, target)`      | Check whether smoke blocks a hostile mob’s sight line to a player on the same server level. |

```java
import io.github.alittlemorecraft.smoke_screens.SmokeArrows;

SmokeArrows.createCloud(serverLevel, impactPosition);
boolean screened = SmokeArrows.obscures(hostileMob, player);
```

## In Aeroscapes

The pack checks the talent at bow release. Smoke Screens supplies the recipe. The pack’s companion places the item in the Combat tab and supplies the talent tooltip. Keep the existing `aeroscapes_reimagine` IDs when updating a world with smoke arrows.

## Build from source

In the [Smoke Screens](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/v1.4.2/mods/smoke-screens) project, use JDK 21 and run `./gradlew check jar`. The JAR appears in `build/libs/`. See the [GPL license](../../../../licenses/GPL-3.0.txt).
