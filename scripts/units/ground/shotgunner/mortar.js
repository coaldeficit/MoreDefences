const ShotT2 = extend(UnitType, "mortar-mech", {});
ShotT2.constructor = () => extend(LegsUnit, {});

Events.on(ClientLoadEvent, e => {
  Blocks.additiveReconstructor.addUpgrade(
    Vars.content.getByName(ContentType.unit, "md3-shotgunner-mech"),
    Vars.content.getByName(ContentType.unit, "md3-mortar-mech")
  )
  Blocks.additiveReconstructor.initCapacities()
})