---
title: Models, integration, and build
description: Author handheld models and connect the renderer to a modpack.
status: available
---

## Model format

Use the NeoForge `neoforge:separate_transforms` loader. Set `base` to the native inventory model and direct the four first- and third-person hand contexts to the held mesh. Leave native state predicates on the root model. The [lead model JSON](../../../../media/mods/held-lead-model.json) shows the structure.

## Pack adapters

The Aeroscapes Reimagine companion owns its Punchy, Create, Supplementaries and other provider-specific adapters. A pack that provides additional models can publish their currently installed item IDs and categories with `HeldModelsMod.registerPackItems`. The second argument is a supplier for a pack-wide master switch. Use `ItemModelResources.useClientFilter` to filter owned resources when `HeldModelsMod.isEnabled(itemId)` is false. The active selection follows client resource reloads.

## Build from source

In the [Held Models](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/main/mods/held-models) project, use JDK 21 and run `./gradlew check jar`. The client JAR appears in `build/libs/`. See the [GPL license](../../../../licenses/GPL-3.0.txt).
