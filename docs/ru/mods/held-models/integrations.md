---
title: Модели, интеграция и сборка
description: Как подготовить модели для рук и подключить рендер к сборке.
status: available
---

## Формат моделей

Используйте загрузчик NeoForge `neoforge:separate_transforms`. В `base` укажите исходную модель для инвентаря, а в четырёх ракурсах рук от первого и третьего лица укажите объёмную модель. Условия выбора исходных состояний оставьте в корневой модели. Структуру можно посмотреть в [JSON модели поводка](../../../../media/mods/held-lead-model.json).

## Дополнительные рендеры

Адаптерам для Punchy, Create, Create Diesel Generators, Supplementaries, Nutritional Balance и Fluid Logistics нужны [версии из конфигурации адаптеров](https://github.com/alittlemore-craft/aeroscapes-reimagine/blob/v1.4.2/mods/held-models/src/main/java/io/github/alittlemorecraft/held_models/HeldModelMixinPlugin.java). При несовпадении версий игра может не запуститься. Для моделей предметов этих модов установите соответствующий ресурс-пак. Если модели-замены для ланчбокса или альтиметра нет, предмет сохраняет исходный вид.

## Ресурс-паки сборки

При создании клиентского мода вызовите `ItemModelResources.useExternalPacks(use3d, packs)`. Передайте функцию, которая возвращает значение переключателя 3D, и запись `ItemModelResources.Packs`. Укажите активные идентификаторы Refined Tools, пакета замен моделей и пакета со смешанными ресурсами. В записи также можно передать функцию дополнительной фильтрации. Рендер применяет настройку при перезагрузке клиентских ресурсов и сохраняет порядок пакетов.

Aeroscapes читает через этот API свою настройку `itemModels3d`.

```java
import io.github.alittlemorecraft.held_models.ItemModelResources;

ItemModelResources.useExternalPacks(
    settings::use3dModels,
    new ItemModelResources.Packs(refinedId, modelsId, mixedId, packs -> packs));
```

Подставьте значения, которые `PackResources.packId()` возвращает для ваших пакетов. `settings::use3dModels` читает настройку клиента. Если дополнительная фильтрация не нужна, последняя функция возвращает полученный список пакетов.

## Сборка из исходников

В каталоге проекта [Held Models](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/v1.4.2/mods/held-models) запустите `./gradlew check jar` с JDK 21. Клиентский JAR появится в `build/libs/`. См. [лицензию GPL](../../../../licenses/GPL-3.0.txt).
