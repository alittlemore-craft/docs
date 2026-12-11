---
title: Интеграция и сборка
description: Как использовать Smoke Screens из другого мода или подключить его к сборке.
status: available
---

## Серверный API

Используйте `io.github.alittlemorecraft.smoke_screens.SmokeArrows`.

| Метод                        | Назначение                                                                                |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| `arrowItem()`                | Получить дымовую стрелу после регистрации предметов.                                      |
| `isSmoke(stack)`             | Распознать новые и старые дымовые боеприпасы.                                             |
| `createCloud(level, center)` | Создать обычное облако в серверном потоке. Мод передаст его состояние ближайшим клиентам. |
| `obscures(mob, target)`      | Проверить, закрывает ли дым игрока от враждебного моба в том же серверном мире.           |

```java
import io.github.alittlemorecraft.smoke_screens.SmokeArrows;

SmokeArrows.createCloud(serverLevel, impactPosition);
boolean screened = SmokeArrows.obscures(hostileMob, player);
```

## В Aeroscapes

Мод сборки проверяет талант «Дымовая стрела» при отпускании тетивы и при броске дымовой бомбы. Smoke Screens добавляет рецепты и сохраняет прежний идентификатор `aeroscapes_reimagine:smoke_arrow`, чтобы стрелы из существующих миров продолжили работать.

При включённых Held Models и Refined Tools у дымовой стрелы и бомбы в руках объёмные модели. На тетиве у стрелы та же модель. Переключить любой из этих предметов на плоскую модель можно в категории **«Оружие и боеприпасы»** настроек Held Models. [Руководство Held Models](../../held-models/)

## Пространственный звук

При появлении облака слышно шипение, а когда дым начинает рассеиваться, слышен другой звук. Если установлен Sound Physics Remastered, он может обработать оба звука с учётом их положения в мире.

## Сборка из исходников

В каталоге проекта [Smoke Screens](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/v1.4.4/mods/smoke-screens) запустите `./gradlew check jar` с JDK 21. JAR появится в `build/libs/`. См. [лицензию GPL](../../../../licenses/GPL-3.0.txt).
