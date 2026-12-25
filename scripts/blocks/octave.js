const dmgroups = require("md3/units/damagegroups")
const mditems = require("md3/items")
const statuses = require("md3/status-effects")
const mygroups = [
  'meson','simple','detonator','attractor','ganglion'
]
let octave = extend(ItemTurret, "octave", {
  setStats() {
	this.super$setStats()
	this.stats.add(dmgroups.groupStatUnit, StatValues.string(dmgroups.generateGroupStatTurret(mygroups,[1.5,0.25,0.75,1.25,0.5]),{}))
  }
});
let cobaltBulletProto = {
  speed: 5,
  damage: 20,
  lifetime: 35,
  ammoMultiplier: 1,
  width: 10,
  height: 10,
  trailColor: Color.valueOf("f9c27a"),
  trailWidth: 1.5,
  trailLength: 6,
  trailChance: 0,
  hitEntity(b, entity, health) {
    let mult = 1
    if (entity instanceof Unit) {
      if (dmgroups.isInGroup('meson',entity.type)) mult = 1.5
      if (dmgroups.isInGroup('simple',entity.type)) mult = 0.25
      if (dmgroups.isInGroup('detonator',entity.type)) mult = 0.75
      if (dmgroups.isInGroup('attractor',entity.type)) mult = 1.25
      if (dmgroups.isInGroup('ganglion',entity.type)) mult = 0.5
      if (mult != 1) {
        b.damage *= mult
        if (mult > 1) b.data = "crit"
      }
    }
    this.super$hitEntity(b, entity, health);
    if (mult != 1) {
      b.damage /= mult
      b.data = null
    }
  }
}
let bulletumBulletProto = {
  speed: 5,
  damage: 22,
  lifetime: 35,
  ammoMultiplier: 3,
  width: 12,
  height: 12,
  frontColor: Color.valueOf("E971BD"),
  backColor: Color.valueOf("CB4A9B"),
  trailColor: Color.valueOf("CB4A9B"),
  trailWidth: 2,
  trailLength: 7,
  trailChance: 0,
  hitEntity(b, entity, health) {
    let mult = 1
    if (entity instanceof Unit) {
      if (dmgroups.isInGroup('meson',entity.type)) mult = 1.5
      if (dmgroups.isInGroup('simple',entity.type)) mult = 0.25
      if (dmgroups.isInGroup('detonator',entity.type)) mult = 0.75
      if (dmgroups.isInGroup('attractor',entity.type)) mult = 1.25
      if (dmgroups.isInGroup('ganglion',entity.type)) mult = 0.5
      if (mult != 1) {
        b.damage *= mult
        if (mult > 1) b.data = "crit"
      }
    }
    this.super$hitEntity(b, entity, health);
    if (mult != 1) {
      b.damage /= mult
      b.data = null
    }
  }
}
let cobaltBullet = extend(MultiBulletType, {
  bullets: [
    extend(BasicBulletType, cobaltBulletProto),
    extend(BasicBulletType, Object.assign({},cobaltBulletProto,{speed:7,lifetime:25})),
  ],
  damage: cobaltBulletProto.damage,
  speed: 7,
  ammoMultiplier: 1,
  reloadMultiplier: 1.5,
})
let bulletumBullet = extend(MultiBulletType, {
  bullets: [
    extend(BasicBulletType, bulletumBulletProto),
    extend(BasicBulletType, Object.assign({},bulletumBulletProto,{speed:7,lifetime:25})),
  ],
  damage: bulletumBulletProto.damage,
  speed: 7,
  ammoMultiplier: 3,
})
octave.ammo(
  mditems.cobalt, cobaltBullet,
  mditems.bulletum, bulletumBullet,
);
octave.unitSort = (u,x,y)=>{return Mathf.dst2(u.x, u.y, x, y)/((
  (dmgroups.isInGroup('meson',u.type)&&!dmgroups.isInGroup('simple',u.type)&&!dmgroups.isInGroup('detonator',u.type)&&!dmgroups.isInGroup('ganglion',u.type)) ||
  (dmgroups.isInGroup('attractor',u.type)&&!dmgroups.isInGroup('ganglion',u.type))
)?4:1)}
