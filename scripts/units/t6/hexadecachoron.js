const statuses = require("md3/status-effects")

const MonoT6 = extend(UnitType, "hexadecachoron-ship", {});
MonoT6.constructor = () => extend(PayloadUnit, {});
MonoT6.controller = (u) => u.team.isAI() ? new DefenderAI() : new CommandAI();

MonoT6.immunities.add(statuses.fortifiedEffect);
let statusfield = extend(StatusFieldAbility, statuses.fortifiedEffect, 1800, 180, 180, {
  /*effect: statuses.fortifiedEffect,
  duration: 1800,
  reload: 180,
  range: 180,*/
  color: Color.valueOf("#84c98e"),
  getBundle() {return 'ability.statusfield'},
})
let shield = extend(ForceFieldAbility, 190, 12, 16000, 720, 12, 0, {
  /*radius: 190,
  regen: 12,
  max: 16000,
  cooldown: 720,
  sides: 12,*/
  getBundle() {return 'ability.forcefield'},
})
MonoT6.abilities.add(statusfield);
MonoT6.abilities.add(shield);