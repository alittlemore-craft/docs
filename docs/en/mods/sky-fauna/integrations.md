---
title: Integration and build
description: Add habitat rules or use the existing encounter placer.
status: available
---

## Entities and encounters

`Whales.SKY_WHALE` registers `sky_fauna:sky_whale`. Override whale encounter rules with `Whales.useEnvironment(...)` during mod construction.

`io.github.alittlemorecraft.sky_fauna.AeroFauna` exposes the `SKY_RAY` and `CLOUD_JELLY` registry holders. The entities retain their existing `aeroscapes_reimagine:sky_ray` and `aeroscapes_reimagine:cloud_jelly` IDs. The sting damage type retains `aeroscapes_reimagine:jelly_sting`.

Call `FaunaEncounters.spawnNear(level, observer, random, colony)` on the server thread. Set `colony` to `true` for jellies and `false` for rays. It returns the number of creatures placed. The placer follows Overworld spawning rules and checks whether the site is clear and loaded.

## Custom habitats

Call `FaunaEncounters.useEnvironment(...)` during mod construction. The environment may allow sites below a biome’s surface height or reject an encounter based on nearby wildlife. Aeroscapes uses those rules for air gaps between islands and for keeping this fauna away from whales. Sable supplies moving-hull checks when installed.

```java
FaunaEncounters.useEnvironment(new FaunaEncounters.Environment() {
  @Override
  public boolean openBelowSurface(Holder<Biome> biome) {
    return biome.is(OPEN_SKY_BIOME);
  }
});
```

Replace `OPEN_SKY_BIOME` with the biome key or tag for your world.

## Build from source

In the [Sky Fauna](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/main/mods/sky-fauna) project, use JDK 21 and run `./gradlew check jar`. The JAR appears in `build/libs/`. See the [GPL license](../../../../licenses/GPL-3.0.txt).
