import assert from "node:assert/strict";
import test from "node:test";
import {
  gear,
  benefits,
  recipes,
  applyBenefit,
  fire,
} from "../src/equipment.ts";

const target = (id, x, y = 0, hp = 500) => ({
  id,
  x,
  y,
  r: 17,
  hp,
  max: 500,
  kind: 0,
});
function stub(
  enemies = [
    target(1, 50),
    target(2, 95),
    target(3, -80),
    target(4, 0, 110),
    target(5, 0, -260),
    target(6, 530),
  ],
) {
  return {
    p: {
      x: 0,
      y: 0,
      hp: 35,
      max: 130,
      speed: 225,
      damage: 1,
      haste: 1,
      armor: 0,
      reach: 88,
      crit: 0.06,
      regen: 0,
      rage: 0,
      luck: 0,
      range: 0,
      leech: 0,
      shield: 0,
      bonus: 0,
      thorns: 0,
      dodge: 0,
      rageRate: 0,
      walking: false,
      frenzy: 0,
    },
    enemies,
    shots: [],
    hits: [],
    fx: [],
    xp: 0,
    nearest(q, exclude = []) {
      return this.enemies
        .filter((e) => e.hp > 0 && !exclude.includes(e.id))
        .sort(
          (a, b) =>
            Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y),
        )[0];
    },
    hit(e, dmg) {
      assert.ok(e.hp > 0);
      this.hits.push({ id: e.id, dmg });
      e.hp -= dmg;
    },
    shoot(q, kind, angle, dmg, count) {
      this.shots.push({ x: q.x, y: q.y, kind, angle, dmg, count });
    },
    effect(q, kind, duration, text, r) {
      this.fx.push({ x: q.x, y: q.y, kind, duration, text, r });
    },
    heal(n) {
      this.p.hp = Math.min(this.p.hp + n, this.p.max);
    },
    experience(n) {
      this.xp += n;
    },
  };
}
const weapon = (id, rank = 3) => Object.freeze({ id, rank, cd: 0.37 });
const output = (r) => [...r.shots, ...r.hits].reduce((s, v) => s + v.dmg, 0);

test("装备下标、数量、配方及短文案符合商店接口", () => {
  assert.deepEqual(
    gear.map((g) => g[0]),
    "毛线球/猫爪/机械键盘/打印机/咖啡杯/小鱼干/鼠标/文件夹/办公椅/计算器/投影仪/逗猫棒/印章/纸飞机/订书机/猫砂盆/铃铛/快递箱/三明治/激光笔/回形针/工牌/显示器/电话/披萨/扫地机/风扇/闹钟/吸尘器/猫窝".split(
      "/",
    ),
  );
  assert.equal(benefits.length, 80);
  assert.equal(recipes.length, 30);
  const names = new Set();
  for (const [name, desc, ...numbers] of [
    ...gear,
    ...benefits,
    ...recipes.map((v) => [v.name, v.desc]),
  ]) {
    assert.ok(name && !names.has(name));
    names.add(name);
    assert.ok(desc.length > 0 && [...desc].length <= 16, desc);
    assert.ok(numbers.every((n) => Number.isFinite(n) && n > 0));
  }
  for (const recipe of recipes)
    assert.ok(Number.isInteger(recipe.perk) && benefits[recipe.perk]);
});
test("前十项福利保留原有数值，全部福利有独立效果", () => {
  assert.deepEqual(
    benefits.slice(0, 10).map(([name, , price]) => [name, price]),
    [
      ["劳动合同", 20],
      ["离职申请", 24],
      ["冰美式", 21],
      ["弹性打卡", 16],
      ["降噪耳机", 30],
      ["猫薄荷", 19],
      ["工资雷达", 12],
      ["工位绿植", 27],
      ["猫罐头", 14],
      ["年终奖", 16],
    ],
  );
  const original = [
    { max: 150, hp: 55 },
    { damage: 1.15 },
    { haste: 1.15 },
    { speed: 247.5 },
    { armor: 2 },
    { crit: 0.14 },
    { reach: 133 },
    { regen: 0.6 },
    { hp: 80 },
    { xp: 25 },
  ];
  const states = new Set();
  for (const id of benefits.keys()) {
    const r = stub();
    const before = { ...r.p, xp: 0 };
    applyBenefit(r, id);
    const after = { ...r.p, xp: r.xp };
    assert.notDeepEqual(before, after, benefits[id][0]);
    for (const key of Object.keys(before))
      if (typeof before[key] === "number")
        assert.ok(Number.isFinite(after[key]) && after[key] >= before[key]);
    if (id < 10) assert.deepEqual(after, { ...before, ...original[id] });
    states.add(JSON.stringify(after));
  }
  assert.equal(states.size, 80);
});
test("幸运用百分点，吸收为绝对值，闪避与怨气加成按比例叠加，回复与怨气封顶", () => {
  const r = stub();
  for (let id = 10; id <= 17; id++) applyBenefit(r, id);
  assert.deepEqual(
    [
      r.p.luck,
      r.p.thorns,
      r.p.leech,
      r.p.shield,
      r.p.bonus,
      r.p.range,
      r.p.dodge,
      r.p.rageRate,
    ],
    [6, 12, 0.12, 35, 0.12, 28, 0.07, 0.25],
  );
  for (let i = 0; i < 20; i++)
    for (const id of [5, 8, 16, 18]) applyBenefit(r, id);
  assert.equal(r.p.hp, 130);
  assert.equal(r.p.crit, 1);
  assert.equal(r.p.dodge, 0.6);
  assert.equal(r.p.rage, 100);
});
test("六件旧装备保留价格、倍率、投射物及作用半径", () => {
  assert.deepEqual(
    gear.slice(0, 6).map((g) => g.slice(2)),
    [
      [22, 14, 0.6],
      [18, 25, 0.62],
      [26, 8, 0.77],
      [24, 22, 0.96],
      [28, 22, 1.16],
      [24, 13, 0.88],
    ],
  );
  for (const rank of [1, 2, 3])
    for (let id = 0; id < 6; id++) {
      const r = stub();
      assert.ok(fire(r, weapon(id, rank), false));
      for (const hit of [...r.shots, ...r.hits])
        assert.equal(hit.dmg, gear[id][3] * (1 + 0.68 * (rank - 1)));
      if (id === 1 || id === 4) {
        assert.equal(r.fx[0].r, (id === 1 ? 110 : 77) + 8 * rank);
        assert.equal(r.fx[0].x, id === 1 ? 0 : 50);
      } else {
        assert.deepEqual(
          r.shots.map((s) => s.angle),
          id === 2 ? [-0.11, 0, 0.11] : [0],
        );
        assert.equal(r.shots[0].count, id === 0 ? rank + 1 : id === 3 ? 20 : 0);
      }
    }
});
test("全装备三个等级及进化均有效，保持冷却且不重排同事", () => {
  for (const id of gear.keys()) {
    let last = 0;
    for (const [rank, evolved] of [
      [1, false],
      [2, false],
      [3, false],
      [3, true],
    ]) {
      const r = stub(),
        g = weapon(id, rank);
      assert.ok(fire(r, g, evolved), gear[id][0]);
      assert.deepEqual(
        r.enemies.map((e) => e.id),
        [1, 2, 3, 4, 5, 6],
      );
      assert.ok(output(r) > last, `${gear[id][0]} ${rank} ${evolved}`);
      last = output(r);
      for (const s of r.shots) {
        assert.equal(s.kind, id);
        assert.ok(Number.isInteger(s.count) && s.count >= 0);
        assert.ok(Number.isFinite(s.angle));
      }
      assert.ok(r.shots.length <= 12);
    }
  }
});
test("无活目标、队列已满、近战未进范围时不会消耗冷却", () => {
  for (const id of gear.keys()) {
    const r = stub([target(1, 0, 0, 0)]);
    assert.equal(fire(r, weapon(id), true), false);
    assert.equal(output(r), 0);
    assert.equal(r.fx.length, 0);
  }
  const r = stub([target(1, 170)]);
  r.shoot = () => {};
  assert.equal(fire(r, weapon(0), false), false);
  assert.equal(fire(r, weapon(1), false), false);
  assert.equal(r.fx.length, 0);
  applyBenefit(r, 15);
  assert.equal(fire(r, weapon(1), false), true);
});
test("方向与选敌改变命中集合，进化获得额外覆盖", () => {
  for (const [id, base, advanced] of [
    [7, [1, 2, 4], [1, 2, 3, 4]],
    [9, [1, 3, 2], [1, 3, 2, 4, 5, 6]],
    [19, [1, 2, 6], [1, 2, 3, 4, 5, 6]],
  ]) {
    for (const evolved of [false, true]) {
      const r = stub();
      fire(r, weapon(id), evolved);
      assert.deepEqual(
        r.hits.map((h) => h.id),
        evolved ? advanced : base,
      );
    }
  }
  const r = stub([
    target(1, 80, 0, 50),
    target(2, -200),
    target(3, 400, 0, 200),
  ]);
  fire(r, weapon(12), false);
  assert.equal(r.hits[0].id, 2);
  fire(r, weapon(17), false);
  assert.equal(r.hits[1].id, 3);
});
test("走位与静止加成相反，吸附留出安全距离且不拉动饼总", () => {
  for (const id of [8, 29]) {
    const still = stub(),
      moving = stub();
    moving.p.walking = true;
    fire(still, weapon(id), true);
    fire(moving, weapon(id), true);
    assert.equal(output(still) > output(moving), id === 29);
  }
  const r = stub([target(1, 120), { ...target(2, 185), kind: 4 }]);
  fire(r, weapon(28), true);
  assert.deepEqual(
    r.enemies.map((e) => e.x),
    [108, 185],
  );
});

test("面对单一近身同事，所有装备能发动且进化后输出提升", () => {
  for (const id of gear.keys()) {
    const basic = stub([target(1, 55)]),
      advanced = stub([target(1, 55)]);
    assert.equal(fire(basic, weapon(id), false), true);
    assert.equal(fire(advanced, weapon(id), true), true);
    assert.ok(output(advanced) > output(basic), gear[id][0]);
  }
});
