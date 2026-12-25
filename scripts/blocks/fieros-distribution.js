// item
let cobaltChannel = extend(Duct, "cobalt-channel", {
  load(){
    this.super$load()
    this.fullIconRegion = Core.atlas.find(this.name + "-full");
  },
  icons(){
    return [
      this.fullIconRegion
    ];
  },
  init(){
    this.super$init()
    this.bridgeReplacement = null
  }
});
let overflowChannel = extend(OverflowGate, "overflow-channel", {});
let cargoLauncher = extend(MassDriver, "cargo-launcher", {});
let buffer = extend(StorageBlock, "fieros-container", {
  update: true,
  unloadable: false,
  coreMerge: false,
});
let bufferBuildType = (blockToAssign) => (() => extend(StorageBlock.StorageBuild, blockToAssign, {
  update(){
    this.super$update();
    this.dump()
  },
  outputsItems() {
    return true
  }
}));
buffer.buildType = bufferBuildType(buffer)
let armoredBuffer = extend(StorageBlock, "fieros-armored-container", {
  load(){
    this.super$load()
    this.iconRegion = Core.atlas.find(this.name + "-icon");
  }
});
let unloader = extend(DirectionalUnloader, "fieros-unloader", {});

// fluid
const cinnabarAqueduct = extend(Conduit, "cinnabar-aqueduct", {
  load(){
    this.super$load()
    this.iconRegion = Core.atlas.find(this.name + "-icon");
  },
  
  icons(){
    return [
      this.iconRegion
    ];
  },
  drawPlanRegion(plan, list){
    Draw.rect(this.iconRegion, plan.drawx(), plan.drawy(), plan.rotation*90);
  },
  init(){
    this.super$init()
    this.junctionReplacement = null
  }
});
let cinnabarAqueductBridge = extend(LiquidBridge, "cinnabar-aqueduct-bridge", {});
let cinnabarTank = extend(LiquidRouter, "cinnabar-liquid-reservoir", {});

module.exports = {
  cobaltChannel: cobaltChannel,
  overflowChannel: overflowChannel,
  cargoLauncher: cargoLauncher,
  buffer: buffer,
  armoredBuffer: armoredBuffer,
  unloader: unloader,
  
  cinnabarAqueduct: cinnabarAqueduct,
  cinnabarAqueductBridge: cinnabarAqueductBridge,
  cinnabarTank: cinnabarTank,
};
