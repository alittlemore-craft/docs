---
title: Интеграция и сборка
description: Как задать условия появления или вызвать обычную встречу с животными.
status: available
---

## Животные и их появление

`Whales.SKY_WHALE` регистрирует `sky_fauna:sky_whale`. Для собственных правил появления китов задайте `Whales.useEnvironment(...)` при создании мода.

Класс `io.github.alittlemorecraft.sky_fauna.AeroFauna` предоставляет ссылки на записи реестра `SKY_RAY` и `CLOUD_JELLY`. У животных сохранены идентификаторы `aeroscapes_reimagine:sky_ray` и `aeroscapes_reimagine:cloud_jelly`. У типа урона от щупалец сохранён идентификатор `aeroscapes_reimagine:jelly_sting`.

Вызывайте `FaunaEncounters.spawnNear(level, observer, random, colony)` в серверном потоке. Передайте `true` для колонии медуз или `false` для скатов. Метод возвращает число появившихся животных. Он учитывает правила появления в Верхнем мире и проверяет, что место свободно, а чанки загружены.

## Правила для своего мира

Вызовите `FaunaEncounters.useEnvironment(...)` при создании мода. Правила среды могут разрешить появление ниже поверхности биома или отклонить место из-за соседних животных. Aeroscapes применяет их к промежуткам между островами и разносит места появления с китами. При установленном Sable мод учитывает движущиеся корпуса.

```java
FaunaEncounters.useEnvironment(new FaunaEncounters.Environment() {
  @Override
  public boolean openBelowSurface(Holder<Biome> biome) {
    return biome.is(OPEN_SKY_BIOME);
  }
});
```

Вместо `OPEN_SKY_BIOME` подставьте ключ или тег биома своего мира.

## Сборка из исходников

В каталоге проекта [Sky Fauna](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/main/mods/sky-fauna) запустите `./gradlew check jar` с JDK 21. JAR появится в `build/libs/`. См. [лицензию GPL](../../../../licenses/GPL-3.0.txt).
