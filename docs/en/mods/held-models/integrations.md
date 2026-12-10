---
title: Models, integration, and build
description: Author handheld models and connect the renderer to a modpack.
status: available
---

## Model format

Use the NeoForge `neoforge:separate_transforms` loader. Set `base` to the native inventory model and direct the four first- and third-person hand contexts to the held mesh. Leave native state predicates on the root model. The [lead model JSON](../../../../media/mods/held-lead-model.json) shows the structure.

## Optional renderers

Optional adapters for Punchy, Create, Create Diesel Generators, Supplementaries, Nutritional Balance, and Fluid Logistics require the [versions listed in the adapter configuration](https://github.com/alittlemore-craft/aeroscapes-reimagine/blob/v1.4.2/mods/held-models/src/main/java/io/github/alittlemorecraft/held_models/HeldModelMixinPlugin.java). A version mismatch can stop the game from starting. Install the corresponding resource pack for provider-specific meshes. A lunchbox or altimeter with missing replacement assets keeps its native appearance.

## Modpack resource stack

From client mod construction, call `ItemModelResources.useExternalPacks(use3d, packs)` with a Boolean supplier and an `ItemModelResources.Packs` record. Supply the active IDs of the Refined Tools pack, the model override pack, and the mixed-assets pack. The record also takes a function for additional filtering. The renderer adopts the setting when client resources reload and preserves the pack order.

Aeroscapes uses this API to read its existing `itemModels3d` preference.

```java
import io.github.alittlemorecraft.held_models.ItemModelResources;

ItemModelResources.useExternalPacks(
    settings::use3dModels,
    new ItemModelResources.Packs(refinedId, modelsId, mixedId, packs -> packs));
```

Replace the IDs with the values returned by `PackResources.packId()` for your packs. `settings::use3dModels` reads your client preference. The final function returns the pack list as supplied when you have no additional filtering.

## Build from source

In the [Held Models](https://github.com/alittlemore-craft/aeroscapes-reimagine/tree/v1.4.2/mods/held-models) project, use JDK 21 and run `./gradlew check jar`. The client JAR appears in `build/libs/`. See the [GPL license](../../../../licenses/GPL-3.0.txt).
