---
title: API выносливости
description: Чтение, расход и настройка выносливости Endurance в дополнениях NeoForge.
status: available
---

В Endurance 0.4.0 используйте `StaminaApi`, `StaminaActivityEvent`, `StaminaChangedEvent` и `StaminaReserve` из пакета `io.github.alittlemorecraft.endurance.movement` на логическом сервере. Подключение зависимости и другие возможности описаны в разделе [Интеграции](../integrations/).

## Чтение и расход выносливости

`StaminaApi.read(ServerPlayer player)` возвращает `StaminaApi.Snapshot` с методами `regular()`, `temporary()`, `capacity()` и `depleted()`. Флаг `depleted()` означает, что игрок истощён. Он может оставаться активным, пока обычная выносливость восстанавливается.

`StaminaApi.trySpend(ServerPlayer player, double baseCost, int recoveryDelay)` сообщает, может ли игрок выполнить действие. Передавайте конечную положительную стоимость и неотрицательную задержку восстановления в тиках. При неверных аргументах метод выбрасывает `IllegalArgumentException`. Он учитывает модификаторы игрока и сначала тратит обычную выносливость. Для оплаты положительной стоимости игроку нужно выйти из состояния истощения и иметь достаточный запас. В творческом режиме расход равен нулю. Для мёртвого игрока и наблюдателя метод возвращает `false`. Проверьте результат перед началом действия.

При [отключённой выносливости](../configuration/) метод `read` по-прежнему возвращает сохранённые значения запаса, а `depleted()` возвращает `false`. Корректный вызов `trySpend` для игрока, который может выполнить действие, проходит без расхода. Пока выносливость выключена, Endurance пропускает `StaminaActivityEvent`.

## Восстановление и временный запас

`StaminaApi.restore(player, amount)` восполняет обычную выносливость до текущего предела. `StaminaApi.grantTemporary(player, amount)` оставляет больший из двух временных запасов, текущего и предложенного. Оба метода возвращают фактическую прибавку. Для мёртвого игрока, наблюдателя или при отключённой выносливости она равна нулю. Передавайте конечное положительное число, иначе метод выбросит `IllegalArgumentException`.

Подпишитесь на `StaminaChangedEvent` на игровой шине NeoForge. После изменения запаса используйте `player()`, `previous()` и `current()`, чтобы получить игрока и сравнить состояния. Изменения того же игрока в обработчике не вызывают вложенного события. Endurance учитывает внешние изменения атрибутов при следующем обновлении запаса.

## Расход за длительное действие

Подпишитесь на `StaminaActivityEvent` в игровой шине событий NeoForge. Метод события `player()` возвращает `ServerPlayer`. Endurance отправляет событие в подходящих состояниях, в том числе при обычном беге и восстановлении. Плавание, подъём, полёт на параплане и вис на натянутой цепи крюка имеют более высокий приоритет.

Вызывайте `event.claim(double baseCost, int recoveryDelay)`, пока действие продолжается и выносливость доступна. Диапазоны и единицы аргументов такие же, как у `trySpend`. Первая корректная заявка в порядке вызова обработчиков возвращает `true`. Последующие заявки возвращают `false`. Endurance списывает выбранный расход после события и может потратить остаток выносливости. Для действия, которое требует полной оплаты перед началом, используйте `trySpend`. Если `StaminaApi.read(player).depleted()` возвращает `true`, приостановите действие и перестаньте заявлять расход, чтобы выносливость могла восстановиться.

## Совмещение модификаторов атрибутов

Используйте модификаторы атрибутов игрока Minecraft, чтобы эффекты разных дополнений могли работать вместе. Константы Java из таблицы объявлены в `StaminaReserve`.

| ID атрибута                                  | Константа Java        | Эффект                                             |
| -------------------------------------------- | --------------------- | -------------------------------------------------- |
| `endurance:max_stamina`                      | `MAX_STAMINA`         | Максимальный обычный запас, базовое значение 1000  |
| `endurance:stamina_recovery`                 | `RECOVERY`            | Скорость восстановления                            |
| `endurance:stamina_efficiency`               | `EFFICIENCY`          | Общая экономия выносливости                        |
| `endurance:stamina_cost_multiplier`          | `EXERTION_COST`       | Множитель рассчитанного расхода                    |
| `endurance:running_stamina_efficiency`       | `RUNNING_EFFICIENCY`  | Экономия выносливости при беге                     |
| `endurance:swimming_stamina_efficiency`      | `SWIMMING_EFFICIENCY` | Экономия выносливости при плавании                 |
| `endurance:paragliding_stamina_efficiency`   | `GLIDING_EFFICIENCY`  | Экономия выносливости в полёте на параплане        |
| `endurance:hook_stamina_cost_multiplier`     | `HOOK_COST`           | Вис на крюке под нагрузкой                         |
| `endurance:movement_stamina_cost_multiplier` | `MOVEMENT_COST`       | Спринт, прыжки с земли, плавание и движение в воде |
| `endurance:climb_stamina_cost_multiplier`    | `CLIMB_COST`          | Лазание, действия на уступе и помощь напарнику     |
| `endurance:ground_jump_stamina_cost`         | `JUMP_COST`           | Базовый расход на прыжок с земли, по умолчанию 0   |

По умолчанию максимальный запас составляет 1000, а прыжок не расходует выносливость. Остальные атрибуты равны 1. Минимум для запаса, расхода и его множителей равен 0. Если прыжок расходует выносливость, в момент отрыва он заменяет расход на спринт.

Endurance складывает отклонения от 1 для общей экономии и экономии при выбранном действии. Сумма `0.2` делит базовый расход на `1.2`, а сумма `-0.2` умножает его на `1.2`. Далее применяются общий множитель расхода и множитель текущего действия. При общем множителе 0,85 и множителе движения 0,9 спринт расходует 76,5% исходного значения. Для игровых решений используйте запас на сервере. Максимальный запас также синхронизируется с клиентом.

Для амулета, который снижает расход выносливости на 20%, задайте ID модификатора в пространстве имён дополнения. Вызывайте эти методы на сервере, когда игрок надевает или снимает амулет.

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

С базовыми значениями атрибутов успешный вызов `StaminaApi.trySpend(player, 25, 0)` потратит 20 единиц выносливости в режиме выживания.
