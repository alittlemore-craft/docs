---
title: Stamina API
description: Read, spend and adjust Endurance stamina in NeoForge add-ons.
status: available
---

In Endurance 0.4.0, use `StaminaApi`, `StaminaActivityEvent`, `StaminaChangedEvent` and `StaminaReserve` from the `io.github.alittlemorecraft.endurance.movement` package on the logical server. For dependency setup and other extension points, see [Integrations](../integrations/).

## Read and spend stamina

`StaminaApi.read(ServerPlayer player)` returns a `StaminaApi.Snapshot` with `regular()`, `temporary()`, `capacity()` and `depleted()` accessors. The depleted flag means the player is exhausted. It can stay true while regular stamina recovers.

`StaminaApi.trySpend(ServerPlayer player, double baseCost, int recoveryDelay)` returns whether the player can perform the action. Pass a finite positive cost and a nonnegative recovery delay in ticks. Invalid arguments throw `IllegalArgumentException`. The method applies the player's modifiers and spends regular stamina first. A positive payment requires enough stamina and recovery from exhaustion. Creative players pay zero. Dead players and spectators receive `false`. Check the result before starting the action.

With [stamina disabled](../configuration/), `read` still exposes the saved amounts and reports `depleted() == false`. A valid `trySpend` is free for eligible players, and Endurance skips `StaminaActivityEvent` until stamina is enabled again.

## Restore stamina and grant a temporary reserve

`StaminaApi.restore(player, amount)` restores regular stamina up to the current capacity. `StaminaApi.grantTemporary(player, amount)` keeps the greater of the remaining and offered temporary reserves. Both return the actual increase, which is zero for dead players, spectators or when stamina is disabled. Pass a finite positive amount or the method throws `IllegalArgumentException`.

Subscribe to `StaminaChangedEvent` on the NeoForge game event bus. After a change, use `player()`, `previous()` and `current()` to identify the player and compare snapshots. Changes to the same player inside the listener do not trigger nested events. Endurance picks up external attribute changes on the next reserve update.

## Charge for sustained activities

Subscribe to `StaminaActivityEvent` on the NeoForge game event bus. Its `player()` method returns a `ServerPlayer`. Endurance posts the event during eligible fallback activities, including ordinary sprinting and recovery. Higher-priority activities such as swimming, climbing, gliding and hanging from a load-bearing hook take precedence.

Call `event.claim(double baseCost, int recoveryDelay)` while your activity is running and stamina is available. The arguments have the same ranges and units as `trySpend`. The first valid claim in listener order returns `true`. Later claims return `false`. Endurance applies the selected cost after the event and can spend the last stamina. Use `trySpend` when the action requires payment in full before it starts. If `StaminaApi.read(player).depleted()` is true, suspend the activity and stop claiming so stamina can recover.

## Combine attribute modifiers

Use Minecraft player attribute modifiers so effects from multiple add-ons can work together. The Java constants below are on `StaminaReserve`.

| Attribute ID                                 | Java constant         | Effect                                        |
| -------------------------------------------- | --------------------- | --------------------------------------------- |
| `endurance:max_stamina`                      | `MAX_STAMINA`         | Regular capacity, base 1000                   |
| `endurance:stamina_recovery`                 | `RECOVERY`            | Recovery rate                                 |
| `endurance:stamina_efficiency`               | `EFFICIENCY`          | General efficiency                            |
| `endurance:stamina_cost_multiplier`          | `EXERTION_COST`       | Multiplier on calculated costs                |
| `endurance:running_stamina_efficiency`       | `RUNNING_EFFICIENCY`  | Sprinting efficiency                          |
| `endurance:swimming_stamina_efficiency`      | `SWIMMING_EFFICIENCY` | Swimming efficiency                           |
| `endurance:paragliding_stamina_efficiency`   | `GLIDING_EFFICIENCY`  | Paragliding efficiency                        |
| `endurance:hook_stamina_cost_multiplier`     | `HOOK_COST`           | Hanging from a load-bearing hook              |
| `endurance:movement_stamina_cost_multiplier` | `MOVEMENT_COST`       | Sprinting, ground jumps, swimming and wading  |
| `endurance:climb_stamina_cost_multiplier`    | `CLIMB_COST`          | Climbing, ledge actions and helping a climber |
| `endurance:ground_jump_stamina_cost`         | `JUMP_COST`           | Base cost of a ground jump, 0 by default      |

Capacity starts at 1000 and the base jump cost at 0. Other attributes start at 1. Capacity, costs and cost multipliers have a minimum of 0. A paid jump replaces the sprint charge on takeoff.

Endurance adds the general and applicable activity-specific efficiency deviations from 1. A total bonus of `0.2` divides the base cost by `1.2`. A total of `-0.2` multiplies it by `1.2`. Endurance then applies the general cost multiplier and the multiplier for the current activity. A general multiplier of 0.85 and a movement multiplier of 0.9 reduce sprint cost to 76.5%. The server reserve is authoritative for gameplay. Capacity is also synchronized to the client.

For an amulet that reduces stamina costs by 20%, give its modifier an ID in your add-on's namespace. Call these methods from the server-side equip and unequip handlers.

```java
import io.github.alittlemorecraft.endurance.movement.StaminaReserve;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.entity.ai.attributes.AttributeModifier;

final class AmuletStaminaDiscount {
    private static final AttributeModifier DISCOUNT = new AttributeModifier(
            ResourceLocation.fromNamespaceAndPath("my_addon", "amulet_discount"),
            -0.2,
            AttributeModifier.Operation.ADD_MULTIPLIED_TOTAL);

    static void equipped(ServerPlayer player) {
        player.getAttribute(StaminaReserve.EXERTION_COST).addTransientModifier(DISCOUNT);
    }

    static void unequipped(ServerPlayer player) {
        player.getAttribute(StaminaReserve.EXERTION_COST).removeModifier(DISCOUNT.id());
    }
}
```

With the default attributes, a successful `StaminaApi.trySpend(player, 25, 0)` now spends 20 stamina in Survival.
