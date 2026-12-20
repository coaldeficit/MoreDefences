const DaggerT6 = extend(UnitType, "conquest-mech", {});
DaggerT6.constructor = () => extend(MechUnit, {});

DaggerT6.immunities.add(StatusEffects.burning);