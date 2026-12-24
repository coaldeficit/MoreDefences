const dmgroups = require("md3/units/damagegroups")
const vfx = require("md3/libs/vfx")
const mygroups = [
  'basic','malis','blaster','detonator','attractor'
]
const PiciT1 = extend(UnitType, "pici-boat", {
  setStats() {
	this.super$setStats()
	this.stats.add(dmgroups.groupStatUnit, StatValues.string(dmgroups.generateGroupStatUnit(mygroups),{}))
  }
});
PiciT1.constructor = () => extend(UnitWaterMove, {});
dmgroups.addToGroups(mygroups,PiciT1)

PiciT1.immunities.add(StatusEffects.burning);

const gun = extend(Weapon, {
  name: "md3-pici-gun",
  top: true,
  rotate: true,
  y: 2,
  x: 4.5,
  inaccuracy: 2,
  reload: 33,
  shootSound: Sounds.shootDuo,
  mirror: true,
  rotateSpeed: 7,
  bullet: extend(BasicBulletType, {
    speed: 6,
    damage: 30,
    lifetime: 40,
    width: 3.5,
    height: 4.5,
    sprite: "circle-bullet",
    shrinkX: -1.3,
    shrinkY: -0.7888888,
    despawnEffect: Fx.none,
	hitEffect: vfx.piciFlames,
    drag: 0.05,
    fragBullets: 6,
    fragRandomSpread: 0,
    fragSpread: 60,
    fragVelocityMin: 1,
    fragOffsetMax: 1,
    shrinkInterp: Interp.circleOut,
    rangeOverride: 130,
	fragBullet: extend(BulletType, {
      speed: 4.2,
      damage: 12,
      hitSize: 7,
      lifetime: 10,
      pierce: true,
      pierceBuilding: true,
      pierceCap: 2,
      statusDuration: 300,
      status: StatusEffects.burning,
      hitEffect: Fx.hitFlameSmall,
      despawnEffect: Fx.none,
      keepVelocity: false,
      hittable: false,
    }),
	createFrags(b,x,y) {
	  for (let i=0;i<6;i++) {
		let a = (Math.PI/3)*i
		this.fragBullet.create(b,
		  x+Math.cos(a)*5,
		  y+Math.sin(a)*5,
		  60*i,
		  1,
		  1
		)
		b.frags++
	  }
	}
  }),
});

PiciT1.weapons.add(
  gun
)