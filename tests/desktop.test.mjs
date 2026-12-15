import { Run } from "../src/game.ts";
import { loadBook, record } from "../src/profile.ts";
import {
  defaultOptions,
  cats,
  waves,
  names,
  maps,
  difficulties,
} from "../src/content.ts";
import { recipes, gear } from "../src/equipment.ts";
import test from "node:test";
import assert from "node:assert/strict";
const newRun = (cfg = {}, wave = 0) => {
  const r = new Run(
    () => 0.45,
    () => {},
    { ...defaultOptions(), ...cfg },
  );
  r.wave = wave;
  r.begin();
  return r;
};
const step = (r, n = 1) => {
  for (let i = 0; i < n; i++) r.step(1 / 60, { x: 0, y: 0 });
};
test("10 只猫初始装备与技能冷却互相独立", () => {
  assert.equal(cats.length, 10);
  cats.forEach(({ gear }, cat) => {
    const r = newRun({ cat });
    assert.equal(r.bag[0].id, gear);
    r.skill();
    r.skill();
    assert.equal(r.uses, 1);
    assert.ok(r.p.skill > 0);
    const t = r.p.skill;
    step(r);
    assert.ok(r.p.skill < t);
  });
});
test("黑猫回滚到三秒前，三花清理危险和负面区域", () => {
  const r = newRun({ cat: 1 });
  step(r, 180);
  r.p.hp = 5;
  r.p.x = 60;
  r.skill();
  assert.equal(r.p.x, 640);
  assert.equal(r.p.hp, 100);
  const f = newRun({ cat: 9 });
  f.zone(f.p, 75, "加班");
  f.shoot(f.p, -2, 0, 10);
  f.skill();
  assert.equal(f.zones.length + f.shots.length, 0);
});
test("地图有独立休息区收益，六档难度提升首领耐久", () => {
  assert.equal(maps.length, 5);
  maps.forEach((_, map) => {
    const r = newRun({ map });
    Object.assign(r.p, r.tea, { hp: 1, cool: 2.4 });
    r.enemies = [];
    r.spawnIn = 20;
    step(r, map === 4 ? 185 : 60);
    assert.ok(r.p.hp > 3.9);
    if (map === 1) assert.ok(r.p.hp > 9.9);
    if (map === 2) assert.ok(r.p.rage > 5);
    if (map === 3) assert.equal(r.p.cool, 0);
    if (map === 4) assert.equal(r.money, 1);
  });
  let hp = 0;
  difficulties.forEach((_, difficulty) => {
    let b = newRun({ difficulty }, 17).boss;
    assert.ok(b.max > hp);
    hp = b.max;
  });
});
test("每种配方两种购买顺序均能激活，回收后保留收集历史", () => {
  recipes.forEach(({ perk }, id) => {
    for (const first of [true, false]) {
      const r = newRun();
      r.finishWave();
      r.money = 999;
      r.bag = [
        { id, rank: 2, cd: 0 },
        { id: (id + 1) % 30, rank: 1, cd: 0 },
      ];
      const part = gear.length + perk;
      r.stock[0] = { id: first ? part : id };
      r.stock[1] = { id: first ? id : part };
      r.buy(0);
      assert.equal(r.evolved(id), false);
      while (r.phase === "upgrade") r.choose(0);
      r.buy(1);
      assert.ok(r.evolved(id));
      while (r.phase === "upgrade") r.choose(0);
      r.sell(0);
      assert.ok(r.evolutions.has(id));
      assert.ok(!r.evolved(id));
    }
  });
});
test("第六和十二波击退领导后换波，最终战经过三个阶段", () => {
  assert.equal(waves.length, 18);
  for (const n of [5, 11, 17]) {
    const r = newRun({}, n);
    step(r, 30);
    assert.ok(r.active);
    const e = r.boss;
    assert.ok(e);
    if (n === 17) {
      for (const [hp, phase] of [
        [0.9, 1],
        [0.5, 2],
        [0.25, 3],
      ]) {
        e.hp = e.max * hp;
        e.cd = 0;
        r.shots = [];
        step(r);
        assert.equal(r.bossPhase, phase);
        assert.equal(
          r.shots.filter((s) => s.kind === -2).length,
          [0, 10, 14, 18][phase],
        );
      }
    }
    r.hit(e, 1e6);
    step(r);
    assert.equal(r.phase, n === 17 ? "won" : "shop");
  }
});
test("无尽模式击退饼总后保留装备进入第十九波且独立记分", () => {
  const r = newRun({ endless: true }, 17),
    book = loadBook("{}");
  const old = r.scale;
  r.bag[0].rank = 2;
  r.hit(r.boss, 1e6);
  step(r);
  assert.equal(r.phase, "shop");
  r.begin();
  assert.equal(r.wave, 18);
  assert.equal(r.stage, 0);
  assert.equal(r.bag[0].rank, 2);
  assert.ok(r.scale > old);
  record(book, r);
  assert.equal(book.wins, 0);
  assert.equal(book.best, 0);
  assert.equal(book.endlessBest, 19);
  assert.ok(book.achieved.includes(10));
});
test("旧版记录、异常存储、重复结算和自定义称呼", () => {
  const b = loadBook('{"best":8,"mute":true,"wins":1}');
  assert.equal(b.best, 8);
  assert.equal(b.mute, true);
  assert.equal(loadBook("bad").config.cat, 0);
  assert.equal(loadBook('{"config":{"cat":64}}').config.cat, 0);
  const r = newRun({}, 17);
  r.config.aliases[4] = "张总";
  r.config.lines[4] = "别走";
  assert.equal(r.name(4), "张总");
  assert.equal(r.line(4), "别走");
  r.hit(r.boss, 1e6);
  record(b, r);
  record(b, r);
  assert.equal(b.wins, 2);
  assert.equal(b.kills, 1);
  assert.ok(b.achieved.includes(8));
  assert.deepEqual(loadBook(JSON.stringify(b)), b);
});
test("同事全图鉴可执行且位置、伤害和弹道数值有效", () => {
  assert.equal(names.length, 25);
  const r = newRun();
  r.enemies = [];
  r.p.immune = 10;
  names.forEach((_, i) => r.spawn(i, 200 + i * 24, 190));
  step(r, 300);
  assert.equal(r.seen.size, 25);
  for (const o of [...r.enemies, ...r.shots])
    assert.ok(Number.isFinite(o.x + o.y));
});
