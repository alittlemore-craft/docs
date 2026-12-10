---
title: Интеграция и сборка
description: Как использовать Smoke Screens из другого мода или подключить его к сборке.
status: available
---

## Серверный API

Используйте `io.github.alittlemorecraft.smoke_screens.SmokeArrows`.

| Метод                        | Назначение                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------------------ |
| `arrowItem()`                | Получить дымовую стрелу после регистрации предметов.                                             |
| `isSmoke(stack)`             | Распознать новые и старые дымовые боеприпасы.                                                    |
| `createCloud(level, center)` | Создать облако на пять секунд в серверном потоке. Мод передаст его состояние ближайшим клиентам. |
| `obscures(mob, target)`      | Проверить, закрывает ли дым игрока от враждебного моба в том же серверном мире.                  |

```java
import io.github.alittlemorecraft.smoke_screens.SmokeArrows;

SmokeArrows.createCloud(serverLevel, impactPosition);
boolean screened = SmokeArrows.obscures(hostileMob, player);
```

## В Aeroscapes

Сборка проверяет талант при отпускании тетивы. Рецепт добавляет Smoke Screens. Мод сборки помещает стрелу в боевую вкладку и добавляет подсказку о таланте. При обновлении мира с дымовыми стрелами сохраняйте прежние идентификаторы в пространстве имён `aeroscapes_reimagine`.

## Сборка из исходников

В каталоге проекта [Smoke Screens](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/v1.4.2/mods/smoke-screens) запустите `./gradlew check jar` с JDK 21. JAR появится в `build/libs/`. См. [лицензию GPL](../../../../licenses/GPL-3.0.txt).
