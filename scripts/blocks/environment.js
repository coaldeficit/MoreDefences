// fieros
let fierosCoreZone = extend(Floor, "fieros-core-zone", {});

let niebieskiteBoulder = extend(Prop, "niebieskite-boulder", {});
let niebieskite = extend(Floor, "niebieskite", {});
let denseNiebieskite = extend(Floor, "dense-niebieskite", {});
let hotNiebieskite = extend(Floor, "niebieskite-hot", {});
hotNiebieskite.attributes.set(Attribute.heat, 0.5);
let niebieskiteWall = extend(StaticWall, "niebieskite-wall", {});

let cinnabarBoulder = extend(Prop, "cinnabar-boulder", {});
let cinnabar = extend(Floor, "cinnabar", {});
let crackedCinnabar = extend(Floor, "cracked-cinnabar", {});
let cinnabarWall = extend(StaticWall, "cinnabar-wall", {});
let cinnabarNiebieskiteBoulder = extend(Prop, "cinnabar-niebieskite-boulder", {});
let cinnabarNiebieskite = extend(Floor, "cinnabar-niebieskite", {});
let cinnabarNiebieskiteWall = extend(StaticWall, "cinnabar-niebieskite-wall", {});

let lithimentBoulder = extend(Prop, "lithiment-boulder", {});
let lithiment = extend(Floor, "lithiment", {});
let sandyLithiment = extend(Floor, "sandy-lithiment", {});
let lithilizedNiebieskite = extend(Floor, "lithilized-niebieskite", {});
let lithimentWall = extend(StaticWall, "lithiment-wall", {});

let mercuricBoulder = extend(Prop, "mercuric-boulder", {});
let mercuricRock = extend(Floor, "mercuric-rock", {});
let mercuricWall = extend(StaticWall, "mercuric-wall", {});

let metacinnabarBoulder = extend(Prop, "metacinnabar-boulder", {});
let metacinnabar = extend(Floor, "metacinnabar", {});
let hotMetacinnabar = extend(Floor, "metacinnabar-hot", {});
hotMetacinnabar.attributes.set(Attribute.heat, 0.5);
let metacinnabarWall = extend(StaticWall, "metacinnabar-wall", {});

let hypercinnabar = extend(Floor, "hypercinnabar", {});
let hypercinnabarWall = extend(StaticWall, "hypercinnabar-wall", {});

let blackPanel = extend(Floor, "black-panel", {});
let blackPanelLight = extend(Floor, "black-panel-light", {});
let blackMetalWall = extend(StaticWall, "black-metal-wall", {});
let blackCorrugatedMetalWall = extend(StaticWall, "black-corrugated-metal-wall", {});
let fadedBlackPanel = extend(Floor, "faded-black-panel", {});
let blackMetalDebris = extend(Prop, "black-metal-debris", {});
let blackMetalPlating = extend(Floor, "black-metal-plating", {});
let blackMetalTile1 = extend(Floor, "black-metal-tile1-1", {});

let abandonedMetalWall = extend(StaticWall, "abandoned-metal-wall", {});
let abandonedMetalVent = extend(StaticWall, "abandoned-metal-vent", {});
let damagedAbandonedMetalVent = extend(StaticWall, "damaged-abandoned-metal-vent", {});
let metalPlate = extend(Floor, "metal-plate", {});
let barredFloor = extend(Floor, "barred-floor", {});
let stripedFloor = extend(Floor, "striped-floor", {});
let poleFloor = extend(Floor, "pole-floor", {});

let pessegiteBoulder = extend(Prop, "pessegite-boulder", {});
let pessegite = extend(Floor, "pessegite", {});
let pessegiteCrater = extend(Floor, "pessegite-crater", {});
let pessegiteWall = extend(StaticWall, "pessegite-wall", {});
let frozenMercury = extend(Floor, "frozen-mercury", {});

let sulfuricBoulder = extend(Prop, "sulfuric-boulder", {});
let sulfuricRock = extend(Floor, "sulfuric-rock", {});
let sulfuricRockDense = extend(Floor, "sulfuric-rock-dense", {});
let sulfuricVent = extend(SteamVent, "sulfuric-vent", {});
sulfuricVent.attributes.set(Attribute.heat, 0.5);
let sulfuricGeyser = extend(SteamVent, "sulfuric-geyser", {});
sulfuricGeyser.attributes.set(Attribute.heat, 0.5);
let sulfuricWall = extend(StaticWall, "sulfuric-wall", {});

let dimethyl = extend(Floor, "dimethyl", {});
let lithimentDMM = extend(Floor, "lithiment-dimethyl", {});
let lithimentDMMWall = extend(StaticWall, "lithiment-dimethyl-wall", {});
let cinnabarDMM = extend(Floor, "cinnabar-dimethyl", {});
let cinnabarDMMWall = extend(StaticWall, "cinnabar-dimethyl-wall", {});

let bromineCluster = extend(TallBlock, "bromine-cluster", {});
let metacinnabarCluster = extend(TallBlock, "metacinnabar-cluster", {});
let mercuryCrystal = extend(TallBlock, "mercury-crystal", {});

let cobaltOre = extend(OreBlock, "ore-cobalt", {});
let lithiumOre = extend(OreBlock, "ore-lithium", {});
let bromineOre = extend(OreBlock, "ore-bromine", {});

// serpulo

let dioriteBoulder = extend(Prop, "diorite-boulder", {});
let diorite = extend(Floor, "diorite", {});
let dioriteWall = extend(StaticWall, "diorite-wall", {});

let graniteBoulder = extend(Prop, "granite-boulder", {});
let granite = extend(Floor, "granite", {});
let graniteWall = extend(StaticWall, "granite-wall", {});

let limestoneBoulder = extend(Prop, "limestone-boulder", {});
let limestone = extend(Floor, "limestone", {});
let limestoneWall = extend(StaticWall, "limestone-wall", {});

let scarletSandBoulder = extend(Prop, "scarlet-sand-boulder", {});
let scarletSand = extend(Floor, "scarlet-sand", {});
scarletSand.attributes.set(Attribute.oil, 1.2);
scarletSand.attributes.set(Attribute.water, -0.25);
let scarletSandWater = extend(Floor, "scarlet-sand-water", {});
let scarletRock = extend(Floor, "scarlet-rock", {});
scarletRock.attributes.set(Attribute.water, -0.3);
let scarletPlating = extend(Floor, "scarlet-plating", {});
scarletPlating.attributes.set(Attribute.oil, 1.75);
scarletPlating.attributes.set(Attribute.water, -0.5);
let scarletSandWall = extend(StaticWall, "scarlet-sand-wall", {});

let pearlSandBoulder = extend(Prop, "pearl-sand-boulder", {});
let pearlSand = extend(Floor, "pearl-sand", {});
pearlSand.attributes.set(Attribute.oil, 0.5);
let pearlSandWater = extend(Floor, "pearl-sand-water", {});
let pearlSandTaintedWater = extend(Floor, "pearl-sand-tainted-water", {});
pearlSandTaintedWater.attributes.set(Attribute.spores, 0.15);
let pearlSandWall = extend(StaticWall, "pearl-sand-wall", {});

// misc

let darkWire = extend(OverlayFloor, "dark-wire", {});
let horizontalDarkWire = extend(OverlayFloor, "dark-wire-h", {});
let darkWireNode = extend(OverlayFloor, "dark-wire-node", {});

let metalTiles4Malis = extend(Floor, "metal-tiles-4-malis", {});
let metalTiles6Malis = extend(Floor, "metal-tiles-6-malis", {});
let metalTiles12Malis = extend(Floor, "metal-tiles-12-malis", {});

let tholinBoulder = extend(Prop, "tholin-boulder", {});
let tholin = extend(Floor, "tholin", {});
let tholinWall = extend(StaticWall, "tholin-wall", {});
let tholinWhiteBoulder = extend(Prop, "tholin-white-boulder", {});
let tholinWhite = extend(Floor, "tholin-white", {});
let tholinWhiteWall = extend(StaticWall, "tholin-white-wall", {});

Events.on(ClientLoadEvent, e => {
  // serpulo
  
  Color.valueOf(scarletPlating.mapColor,"#a85031")
  Color.valueOf(pearlSand.mapColor,"#A1B2B7")
  
  // misc
  
  Color.valueOf(darkWire.mapColor,"#52292c")
  Color.valueOf(horizontalDarkWire.mapColor,"#52292c")
  Color.valueOf(darkWireNode.mapColor,"#52292c")
})

module.exports = {
  // fieros
  fierosCoreZone: fierosCoreZone,
  
  niebieskiteBoulder: niebieskiteBoulder,
  niebieskite: niebieskite,
  denseNiebieskite: denseNiebieskite,
  hotNiebieskite: hotNiebieskite,
  niebieskiteWall: niebieskiteWall,
  
  cinnabarBoulder: cinnabarBoulder,
  cinnabar: cinnabar,
  crackedCinnabar: crackedCinnabar,
  cinnabarNiebieskiteBoulder: cinnabarNiebieskiteBoulder,
  cinnabarNiebieskite: cinnabarNiebieskite,
  cinnabarNiebieskiteWall: cinnabarNiebieskiteWall,
  cinnabarWall: cinnabarWall,
  
  lithimentBoulder: lithimentBoulder,
  lithiment: lithiment,
  sandyLithiment: sandyLithiment,
  lithilizedNiebieskite: lithilizedNiebieskite,
  lithimentWall: lithimentWall,
  
  mercuricBoulder: mercuricBoulder,
  mercuricRock: mercuricRock,
  mercuricWall: mercuricWall,
  
  metacinnabarBoulder: metacinnabarBoulder,
  metacinnabar: metacinnabar,
  hotMetacinnabar: hotMetacinnabar,
  metacinnabarWall: metacinnabarWall,

  hypercinnabar: hypercinnabar,
  hypercinnabarWall: hypercinnabarWall,

  blackPanel: blackPanel,
  blackPanelLight: blackPanelLight,
  blackMetalWall: blackMetalWall,
  blackCorrugatedMetalWall: blackCorrugatedMetalWall,
  fadedBlackPanel: fadedBlackPanel,
  blackMetalDebris: blackMetalDebris,
  blackMetalPlating: blackMetalPlating,
  blackMetalTile1: blackMetalTile1,

  abandonedMetalWall: abandonedMetalWall,
  abandonedMetalVent: abandonedMetalVent,
  damagedAbandonedMetalVent: damagedAbandonedMetalVent,
  metalPlate: metalPlate,
  barredFloor: barredFloor,
  stripedFloor: stripedFloor,
  poleFloor: poleFloor,
  
  pessegiteBoulder: pessegiteBoulder,
  pessegite: pessegite,
  pessegiteCrater: pessegiteCrater,
  pessegiteWall: pessegiteWall,
  frozenMercury: frozenMercury,
  
  sulfuricBoulder: sulfuricBoulder,
  sulfuricRock: sulfuricRock,
  sulfuricRockDense: sulfuricRockDense,
  sulfuricVent: sulfuricVent,
  sulfuricGeyser: sulfuricGeyser,
  sulfuricWall: sulfuricWall,
  
  dimethyl: dimethyl,
  lithimentDMM: lithimentDMM,
  lithimentDMMWall: lithimentDMMWall,
  cinnabarDMM: cinnabarDMM,
  cinnabarDMMWall: cinnabarDMMWall,
  
  bromineCluster: bromineCluster,
  metacinnabarCluster: metacinnabarCluster,
  mercuryCrystal: mercuryCrystal,
  
  cobaltOre: cobaltOre,
  lithiumOre: lithiumOre,
  bromineOre: bromineOre,
  
  // serpulo
  
  dioriteBoulder: dioriteBoulder,
  diorite: diorite,
  dioriteWall: dioriteWall,
  
  graniteBoulder: graniteBoulder,
  granite: granite,
  graniteWall: graniteWall,
  
  limestoneBoulder: limestoneBoulder,
  limestone: limestone,
  limestoneWall: limestoneWall,

  scarletSandBoulder: scarletSandBoulder,
  scarletSand: scarletSand,
  scarletSandWater: scarletSandWater,
  scarletRock: scarletRock,
  scarletPlating: scarletPlating,
  scarletSandWall: scarletSandWall,

  pearlSandBoulder: pearlSandBoulder,
  pearlSand: pearlSand,
  pearlSandWater: pearlSandWater,
  pearlSandTaintedWater: pearlSandTaintedWater,
  pearlSandWall: pearlSandWall,
  
  // misc

  darkWire: darkWire,
  horizontalDarkWire: horizontalDarkWire,
  darkWireNode: darkWireNode,

  metalTiles4Malis: metalTiles4Malis,
  metalTiles6Malis: metalTiles6Malis,
  metalTiles12Malis: metalTiles12Malis,
  
  tholinBoulder: tholinBoulder,
  tholin: tholin,
  tholinWall: tholinWall,
  tholinWhiteBoulder: tholinWhiteBoulder,
  tholinWhite: tholinWhite,
  tholinWhiteWall: tholinWhiteWall,
};
