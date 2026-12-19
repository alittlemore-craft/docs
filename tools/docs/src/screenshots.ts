import panorama from "./assets/screenshots/island-panorama.webp";
import panoramaThumb from "./assets/screenshots/island-panorama-thumb.webp";
import village from "./assets/screenshots/island-village.webp";
import villageThumb from "./assets/screenshots/island-village-thumb.webp";
import arch from "./assets/screenshots/sunlit-arch.webp";
import archThumb from "./assets/screenshots/sunlit-arch-thumb.webp";
import rocky from "./assets/screenshots/rocky-islands.webp";
import rockyThumb from "./assets/screenshots/rocky-islands-thumb.webp";
import vines from "./assets/screenshots/glowing-vines.webp";
import vinesThumb from "./assets/screenshots/glowing-vines-thumb.webp";
import sculk from "./assets/screenshots/sculk-islands.webp";
import sculkThumb from "./assets/screenshots/sculk-islands-thumb.webp";
import cherry from "./assets/screenshots/cherry-village.webp";
import cherryThumb from "./assets/screenshots/cherry-village-thumb.webp";
import cliffs from "./assets/screenshots/forested-cliffs.webp";
import cliffsThumb from "./assets/screenshots/forested-cliffs-thumb.webp";
import cliffsideHouse from "./assets/screenshots/cliffside-house.webp";
import cliffsideHouseThumb from "./assets/screenshots/cliffside-house-thumb.webp";
import waterfallGrove from "./assets/screenshots/waterfall-grove.webp";
import waterfallGroveThumb from "./assets/screenshots/waterfall-grove-thumb.webp";
import sandstoneVillage from "./assets/screenshots/sandstone-village.webp";
import sandstoneVillageThumb from "./assets/screenshots/sandstone-village-thumb.webp";
import mistyWetlands from "./assets/screenshots/misty-wetlands.webp";
import mistyWetlandsThumb from "./assets/screenshots/misty-wetlands-thumb.webp";
import lavaArch from "./assets/screenshots/lava-arch.webp";
import lavaArchThumb from "./assets/screenshots/lava-arch-thumb.webp";
import glowingIsland from "./assets/screenshots/glowing-island.webp";
import glowingIslandThumb from "./assets/screenshots/glowing-island-thumb.webp";
import desertTower from "./assets/screenshots/desert-tower.webp";
import desertTowerThumb from "./assets/screenshots/desert-tower-thumb.webp";
import paleCliffs from "./assets/screenshots/pale-cliffs.webp";
import paleCliffsThumb from "./assets/screenshots/pale-cliffs-thumb.webp";
import enduranceItems from "./assets/endurance/endurance-items.png";
import enduranceItemsThumb from "./assets/endurance/thumbnails/endurance-items.webp";
import glidingOverWater from "./assets/endurance/gliding-over-water.jpg";
import glidingOverWaterThumb from "./assets/endurance/thumbnails/gliding-over-water.webp";
import grapplingUnderAnIsland from "./assets/endurance/grappling-under-an-island.jpg";
import grapplingUnderAnIslandThumb from "./assets/endurance/thumbnails/grappling-under-an-island.webp";
import grapplingHookDemo from "./assets/endurance/grappling-hook-demo.gif";
import grapplingHookDemoStill from "./assets/endurance/thumbnails/grappling-hook-demo.webp";
import glidingBetweenIslands from "./assets/endurance/gliding-between-islands.jpg";
import glidingBetweenIslandsThumb from "./assets/endurance/thumbnails/gliding-between-islands.webp";
import glidingOverLava from "./assets/endurance/gliding-over-lava.jpg";
import glidingOverLavaThumb from "./assets/endurance/thumbnails/gliding-over-lava.webp";
import { skyFaunaScreenshots } from "./sky-fauna-screenshots.ts";
import smokeBombs from "./assets/evasion/bombs.png";
import smokeBombsThumb from "./assets/evasion/thumbnails/bombs.webp";
import smokeSignal from "./assets/evasion/signal.png";
import smokeSignalThumb from "./assets/evasion/thumbnails/signal.webp";
import smokeAirship from "./assets/evasion/airship.png";
import smokeAirshipThumb from "./assets/evasion/thumbnails/airship.webp";
import smokeFromAbove from "./assets/evasion/from-above.png";
import smokeFromAboveThumb from "./assets/evasion/thumbnails/from-above.webp";
import smokeInside from "./assets/evasion/inside.png";
import smokeInsideThumb from "./assets/evasion/thumbnails/inside.webp";
import smokeTrail from "./assets/evasion/trail.png";
import smokeTrailThumb from "./assets/evasion/thumbnails/trail.webp";
import smokeShaft from "./assets/evasion/shaft.png";
import smokeShaftThumb from "./assets/evasion/thumbnails/shaft.webp";
import smokeOutlet from "./assets/evasion/outlet.png";
import smokeOutletThumb from "./assets/evasion/thumbnails/outlet.webp";
import heldCompass from "./assets/mods/held-compass.png";
import heldCompassThumb from "./assets/mods/held-compass-thumb.webp";

export const screenshots = {
  ...skyFaunaScreenshots,
  smokeBombs: {
    image: smokeBombs,
    thumbnail: smokeBombsThumb,
    en: {
      alt: "Magenta and cyan smoke clouds cover the shore beside a birch forest.",
      caption: "Two dyed smoke bombs.",
    },
    ru: {
      alt: "Пурпурное и бирюзовое облака дыма закрывают берег у берёзового леса.",
      caption: "Две окрашенные дымовые бомбы.",
    },
  },
  smokeSignal: {
    image: smokeSignal,
    thumbnail: smokeSignalThumb,
    en: {
      alt: "A red smoke signal hangs above a forested headland.",
      caption: "Red smoke signal rocket.",
    },
    ru: {
      alt: "Красное облако сигнального дыма над лесом у моря.",
      caption: "Красная сигнальная ракета.",
    },
  },
  smokeAirship: {
    image: smokeAirship,
    thumbnail: smokeAirshipThumb,
    en: {
      alt: "A grey cloud spreads behind a wooden airship beside a floating cliff.",
      caption: "An airship leaves a smoke trail.",
    },
    ru: {
      alt: "За деревянным кораблём у отвесной скалы стелется серое облако.",
      caption: "Дымовой след за воздушным кораблём.",
    },
  },
  smokeFromAbove: {
    image: smokeFromAbove,
    thumbnail: smokeFromAboveThumb,
    en: {
      alt: "A long smoke trail marks the route of a ship past a floating island.",
      caption: "View from above.",
    },
    ru: {
      alt: "Длинный шлейф дыма отмечает путь корабля мимо парящего острова.",
      caption: "Вид сверху.",
    },
  },
  smokeInside: {
    image: smokeInside,
    thumbnail: smokeInsideThumb,
    en: {
      alt: "An outlet, pipes and nearby machinery under a lantern on the lower deck.",
      caption: "Generator inside the hull.",
    },
    ru: {
      alt: "Под фонарём на нижней палубе видны сопло, трубы и соседние механизмы.",
      caption: "Генератор в корпусе корабля.",
    },
  },
  smokeTrail: {
    image: smokeTrail,
    thumbnail: smokeTrailThumb,
    en: {
      alt: "Smoke spreads from the machinery at the edge of the deck and obscures a nearby island.",
      caption: "A smoke screen off the deck.",
    },
    ru: {
      alt: "Дым от механизмов у края палубы закрывает соседний остров.",
      caption: "Дымовая завеса у борта.",
    },
  },
  smokeShaft: {
    image: smokeShaft,
    thumbnail: smokeShaftThumb,
    en: {
      alt: "A horizontal shaft fits into the centre of the generator’s back panel.",
      caption: "Rear shaft connection.",
    },
    ru: {
      alt: "Горизонтальный вал входит в центр задней стенки генератора.",
      caption: "Подключение вала сзади.",
    },
  },
  smokeOutlet: {
    image: smokeOutlet,
    thumbnail: smokeOutletThumb,
    en: {
      alt: "A copper pipe connects to a side port beside the open nozzle.",
      caption: "Outlet and side pipe.",
    },
    ru: {
      alt: "Медная труба подключена сбоку рядом с открытым соплом.",
      caption: "Сопло и боковая труба.",
    },
  },
  heldCompass: {
    image: heldCompass,
    thumbnail: heldCompassThumb,
    en: {
      alt: "The compass inventory icon, 3D model, and first- and third-person views in both hands.",
      caption:
        "Rendered compass, from the inventory icon to the model in each hand.",
    },
    ru: {
      alt: "Иконка компаса, его объёмная модель и вид от первого и третьего лица в каждой руке.",
      caption: "Рендер компаса в инвентаре и в каждой руке.",
    },
  },
  enduranceItems: {
    image: enduranceItems,
    thumbnail: enduranceItemsThumb,
    en: {
      alt: "Three paragliders, five grappling hooks, stamina mixtures and elixirs, and a hook handle on a display wall.",
      caption: "Endurance gear and elixirs.",
    },
    ru: {
      alt: "На стенде три параплана, пять крюков-кошек, смеси и эликсиры выносливости и рукоять крюка.",
      caption: "Снаряжение и эликсиры Endurance.",
    },
  },
  glidingOverWater: {
    image: glidingOverWater,
    thumbnail: glidingOverWaterThumb,
    en: {
      alt: "A player holding an open blue paraglider above the water next to a coral reef.",
      caption: "Gliding along a coral reef.",
    },
    ru: {
      alt: "Игрок с раскрытым синим парапланом над водой рядом с коралловым рифом.",
      caption: "Полёт вдоль кораллового рифа.",
    },
  },
  grapplingUnderAnIsland: {
    image: grapplingUnderAnIsland,
    thumbnail: grapplingUnderAnIslandThumb,
    en: {
      alt: "A player hanging from a chain anchored to the underside of a floating island.",
      caption: "Hanging beneath a floating island.",
    },
    ru: {
      alt: "Игрок висит на цепи, закреплённой снизу на парящем острове.",
      caption: "На цепи под парящим островом.",
    },
  },
  grapplingHookDemo: {
    image: grapplingHookDemo,
    thumbnail: grapplingHookDemoStill,
    en: {
      alt: "Gameplay clip showing a player grappling a cliff and swinging on a chain beneath a floating island.",
      caption: "A swing beneath an island (GIF).",
    },
    ru: {
      alt: "Запись игры: крюк цепляется за скалу, и игрок раскачивается на цепи под парящим островом.",
      caption: "Раскачивание под островом (GIF).",
    },
  },
  glidingBetweenIslands: {
    image: glidingBetweenIslands,
    thumbnail: glidingBetweenIslandsThumb,
    en: {
      alt: "A player holding a blue paraglider among floating islands, with pools of lava below.",
      caption: "Gliding between islands.",
    },
    ru: {
      alt: "Игрок с синим парапланом летит среди парящих островов, внизу видна лава.",
      caption: "Полёт между островами.",
    },
  },
  glidingOverLava: {
    image: glidingOverLava,
    thumbnail: glidingOverLavaThumb,
    en: {
      alt: "A player under an open paraglider beside a lava-covered island in golden light.",
      caption: "Gliding past a lava-covered island.",
    },
    ru: {
      alt: "Игрок с раскрытым парапланом рядом с островом, покрытым лавой, в золотистом свете.",
      caption: "Полёт вдоль острова, покрытого лавой.",
    },
  },
  panorama: {
    image: panorama,
    thumbnail: panoramaThumb,
    en: {
      alt: "Forested floating islands above clouds, with pink trees in the foreground.",
      caption: "Grassy, forested and autumn-colored islands above the clouds.",
    },
    ru: {
      alt: "Парящие лесные острова над облаками и розовые деревья на переднем плане.",
      caption: "Луга, леса и осенние краски на островах над облаками.",
    },
  },
  village: {
    image: village,
    thumbnail: villageThumb,
    en: {
      alt: "Village houses on a grassy floating island above a stone well and a gap in the terrain.",
      caption: "A village among grassy ledges and open gaps between islands.",
    },
    ru: {
      alt: "Деревенские дома на травянистом парящем острове, ниже — каменный колодец и разрыв в рельефе.",
      caption:
        "Деревня среди травянистых уступов и промежутков между островами.",
    },
  },
  arch: {
    image: arch,
    thumbnail: archThumb,
    en: {
      alt: "Sunlight through an opening in a huge floating rock formation with glowing vines underneath.",
      caption:
        "Sunlight reaches through an opening in the rock above the void.",
    },
    ru: {
      alt: "Солнце в проёме огромной парящей скалы со светящимися лианами на нижней стороне.",
      caption: "Солнечный свет проходит сквозь проём в скале над пустотой.",
    },
  },
  rocky: {
    image: rocky,
    thumbnail: rockyThumb,
    en: {
      alt: "Jagged floating rock islands above red and yellow trees, with sculk in the foreground.",
      caption:
        "Rocky heights, autumn trees and sculk share the same landscape.",
    },
    ru: {
      alt: "Зубчатые скалистые острова над красными и жёлтыми деревьями, на переднем плане — скалк.",
      caption: "Скалистые высоты, осенние деревья и скалк в одном ландшафте.",
    },
  },
  vines: {
    image: vines,
    thumbnail: vinesThumb,
    en: {
      alt: "Glowing yellow berries and hanging vines beneath a dark floating island.",
      caption: "Glowing vines along the underside of an island.",
    },
    ru: {
      alt: "Светящиеся жёлтые ягоды и свисающие лианы под тёмным парящим островом.",
      caption: "Светящиеся лианы на нижней стороне острова.",
    },
  },
  sculk: {
    image: sculk,
    thumbnail: sculkThumb,
    en: {
      alt: "An activated sculk sensor on a sculk-covered ledge, with suspended islands and pointed rock formations beyond.",
      caption: "An activated sculk sensor beneath the floating islands.",
    },
    ru: {
      alt: "Активированный скалк-сенсор на покрытом скалком уступе, за ним — парящие острова и острые скалы.",
      caption: "Активированный скалк-сенсор под парящими островами.",
    },
  },
  cherry: {
    image: cherry,
    thumbnail: cherryThumb,
    en: {
      alt: "A village house and stone well among pink flowering trees on a small island.",
      caption: "A village surrounded by pink flowering trees.",
    },
    ru: {
      alt: "Деревенский дом и каменный колодец среди розовых цветущих деревьев на небольшом острове.",
      caption: "Деревня в окружении розовых цветущих деревьев.",
    },
  },
  cliffs: {
    image: cliffs,
    thumbnail: cliffsThumb,
    en: {
      alt: "Forests and pink trees along a broad island with steep, uneven stone cliffs.",
      caption: "Forested slopes and exposed stone ledges on a broad island.",
    },
    ru: {
      alt: "Леса и розовые деревья на широком острове с крутыми неровными каменными склонами.",
      caption: "Лесистые склоны и открытые каменные уступы большого острова.",
    },
  },
  cliffsideHouse: {
    image: cliffsideHouse,
    thumbnail: cliffsideHouseThumb,
    en: {
      alt: "A tall wooden house set into the steep stone side of a floating island.",
      caption: "A house in the island's cliff face.",
    },
    ru: {
      alt: "Высокий деревянный дом в крутом каменном склоне парящего острова.",
      caption: "Дом в отвесном склоне острова.",
    },
  },
  waterfallGrove: {
    image: waterfallGrove,
    thumbnail: waterfallGroveThumb,
    en: {
      alt: "Ferns and a red mushroom beneath floating islands with waterfalls and hanging vines.",
      caption: "Waterfalls and hanging greenery above a fern-covered ledge.",
    },
    ru: {
      alt: "Папоротники и красный гриб под парящими островами с водопадами и свисающими лианами.",
      caption: "Водопады и свисающая зелень над уступом с папоротниками.",
    },
  },
  sandstoneVillage: {
    image: sandstoneVillage,
    thumbnail: sandstoneVillageThumb,
    en: {
      alt: "Pale village houses with wooden roofs around a garden and pond on a floating island.",
      caption: "A village with gardens and a pond above the clouds.",
    },
    ru: {
      alt: "Светлые деревенские дома с деревянными крышами вокруг сада и пруда на парящем острове.",
      caption: "Деревня с садами и прудом над облаками.",
    },
  },
  mistyWetlands: {
    image: mistyWetlands,
    thumbnail: mistyWetlandsThumb,
    en: {
      alt: "Shallow water, grassy patches and scattered trees across a broad floating island in low mist.",
      caption: "Misty wetlands across the top of an island.",
    },
    ru: {
      alt: "Мелководье, травянистые участки и редкие деревья на широком парящем острове в низком тумане.",
      caption: "Заболоченная поверхность острова в тумане.",
    },
  },
  lavaArch: {
    image: lavaArch,
    thumbnail: lavaArchThumb,
    en: {
      alt: "A dark stone arch with lava and fire above glowing magma blocks, with greenery visible through the opening.",
      caption: "Lava and magma light the space beneath a dark rock arch.",
    },
    ru: {
      alt: "Тёмная каменная арка с лавой и огнём над светящимися блоками магмы; сквозь проём видна зелень.",
      caption: "Лава и магма освещают пространство под тёмной скальной аркой.",
    },
  },
  glowingIsland: {
    image: glowingIsland,
    thumbnail: glowingIslandThumb,
    en: {
      alt: "A towering floating island with glowing hanging vines, stone spires and green ledges below.",
      caption: "Glowing vines trace the steep sides of a towering island.",
    },
    ru: {
      alt: "Высокий парящий остров со светящимися свисающими лианами, каменными шпилями и зелёными уступами внизу.",
      caption: "Светящиеся лианы покрывают крутые склоны высокого острова.",
    },
  },
  desertTower: {
    image: desertTower,
    thumbnail: desertTowerThumb,
    en: {
      alt: "A tall tower with a purple roof beside small buildings, trees and sand-covered island ledges.",
      caption: "A purple-roofed tower above a sandy settlement.",
    },
    ru: {
      alt: "Высокая башня с фиолетовой крышей рядом с небольшими постройками, деревьями и песчаными уступами острова.",
      caption: "Башня с фиолетовой крышей над поселением среди песков.",
    },
  },
  paleCliffs: {
    image: paleCliffs,
    thumbnail: paleCliffsThumb,
    en: {
      alt: "Stone structures on pale, sparsely vegetated island cliffs, with a deep opening on the left.",
      caption: "Stone structures along the rim of pale island cliffs.",
    },
    ru: {
      alt: "Каменные постройки на светлых островных скалах с редкой растительностью; слева — глубокий проём.",
      caption: "Каменные постройки у края светлых островных скал.",
    },
  },
};

export type ScreenshotId = keyof typeof screenshots;
