---
title: Модели, интеграция и сборка
description: Как подготовить модели для рук и подключить рендер к сборке.
status: available
---

## Формат моделей

Используйте загрузчик NeoForge `neoforge:separate_transforms`. В `base` укажите исходную модель для инвентаря, а в четырёх ракурсах рук от первого и третьего лица укажите объёмную модель. Условия выбора исходных состояний оставьте в корневой модели. Структуру можно посмотреть в [JSON модели поводка](../../../../media/mods/held-lead-model.json).

## Адаптеры для сборок

За адаптеры Punchy, Create, Supplementaries и других модов отвечает вспомогательный мод Aeroscapes Reimagine. Сборка с дополнительными моделями может передавать ID и категории установленных предметов через `HeldModelsMod.registerPackItems`. Второй аргумент читает общий переключатель сборки. Через `ItemModelResources.useClientFilter` убирайте свои замены из списка ресурсов, когда `HeldModelsMod.isEnabled(itemId)` возвращает `false`. Настройка применяется при перезагрузке ресурсов клиента.

## Сборка из исходников

В каталоге проекта [Held Models](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/main/mods/held-models) запустите `./gradlew check jar` с JDK 21. Клиентский JAR появится в `build/libs/`. См. [лицензию GPL](../../../../licenses/GPL-3.0.txt).
