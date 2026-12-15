import test from "node:test";
import assert from "node:assert/strict";
import { Run, dist, tea } from "../src/game.ts";
function game(seed = 123) {
  const r = new Run(
    () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
  );
  r.begin();
  return r;
}
const idle = { x: 0, y: 0 };
const step = (r, input = idle, n = 1) => {
  for (let i = 0; i < n; i++) r.step(1 / 60, input);
};
test("斜向走位归一，翻滚冷却与暂停冻结", () => {
  const r = game();
  const p = r.p;
  step(r, { x: 1, y: 1 });
  assert.equal(Math.round(dist(p, { x: 640, y: 360 }) * 100), 375);
  step(r, { x: 1, y: 0, roll: true }, 20);
  assert.equal(p.roll, 0);
  assert.ok(p.cool > 0);
  r.pause();
  const frozen = JSON.stringify(r);
  step(r, idle, 60);
  assert.equal(JSON.stringify(r), frozen);
  r.pause();
  step(r, { x: 1, y: -1 }, 300);
  assert.equal(p.x, 1241);
  assert.equal(p.y, 112);
});
test("茶水间恢复、怨气触发和保护时间", () => {
  const r = game();
  const p = r.p;
  Object.assign(p, { ...tea, hp: 80, rage: 100, immune: 0 });
  step(r, { ...idle, rage: true });
  assert.equal(p.rage, 0);
  assert.equal(p.frenzy, 6);
  assert.ok(p.hp > 80);
  r.hurt(12, "需求");
  const hp = p.hp;
  r.hurt(12, "需求");
  assert.equal(p.hp, hp);
  r.spawn(4, tea.x + 100, tea.y);
  assert.equal(r.onBreak, false);
});
test("多次升级、剩余工资、职场事件只能选一次", () => {
  const r = game();
  r.wave = 1;
  r.eventDue = true;
  r.coins = Array(30).fill(tea);
  r.finishWave();
  assert.equal(r.pending, 2);
  assert.equal(r.money, 50);
  assert.equal(r.phase, "upgrade");
  r.choose(0);
  r.choose(2);
  assert.equal(r.phase, "event");
  r.choose(1);
  const max = r.p.max;
  r.choose(1);
  assert.equal(r.p.max, max);
  assert.equal(r.phase, "shop");
});
test("余额不足、满槽时原地合并、满级限制和回收", () => {
  const r = game();
  r.finishWave();
  r.stock[0] = { id: 0 };
  r.money = 0;
  r.buy(0);
  assert.equal(r.bag[0].rank, 1);
  r.money = 500;
  for (let i = 1; i <= 5; i++) {
    r.stock[1] = { id: i };
    r.buy(1);
  }
  assert.equal(r.bag.length, 5);
  assert.ok(r.stock[1]);
  r.buy(0);
  assert.equal(r.bag[0].rank, 2);
  r.stock[0] = { id: 0 };
  r.buy(0);
  const m = r.money;
  r.stock[0] = { id: 0 };
  r.buy(0);
  assert.equal(r.money, m);
  r.sell(0);
  assert.equal(r.money, m + 33);
  r.buy(1);
  assert.equal(r.bag[4].id, 5);
});
test("商品锁定跨刷新和跨波保留", () => {
  const r = game();
  r.finishWave();
  const item = r.stock[0];
  item.lock = true;
  r.reroll();
  assert.equal(r.money, 14);
  assert.equal(item, r.stock[0]);
  r.begin();
  r.finishWave();
  assert.equal(item, r.stock[0]);
  assert.equal(new Set(r.stock.map((s) => s.id)).size, 4);
});
test("精神归零终止，最后一波无超时胜利", () => {
  const r = game();
  r.p.immune = 0;
  r.hurt(200, "卷王");
  assert.equal(r.phase, "lost");
  assert.equal(r.reason, "卷王");
  const b = game();
  b.wave = 16;
  b.finishWave();
  b.begin();
  step(b, idle, 60);
  assert.equal(b.phase, "battle");
  assert.ok(b.boss);
  b.hit(b.boss, 99999);
  assert.equal(b.phase, "won");
});
test("六件装备均可独立击退近身同事", () => {
  for (let id = 0; id < 6; id++) {
    const r = game();
    r.enemies = [];
    r.spawn(0, 700, 360);
    r.bag = [{ id, rank: 1, cd: 0 }];
    step(r, idle, 80);
    assert.ok(r.kills > 0, `gear ${id}`);
  }
});
test("固定种子从打卡到下班，实际购买并逐帧模拟", () => {
  const r = game(114);
  let frames = 0;
  while (frames < 66000 && !["lost", "won"].includes(r.phase)) {
    if (r.active) {
      const a = (frames / 60) * 0.93;
      const x = 640 + 405 * Math.cos(a),
        y = 355 + 208 * Math.sin(a);
      step(r, { x: x - r.p.x, y: y - r.p.y, rage: true, skill: true });
      frames++;
    } else if (r.phase === "upgrade") {
      const prio = [1, 2, 4, 5, 7, 0, 3, 6];
      r.choose(r.choices.indexOf(prio.find((id) => r.choices.includes(id))));
    } else if (r.phase === "event") r.choose(0);
    else if (r.phase === "shop") {
      for (let i = 0; i < 2; i++) r.buy(i);
      for (let i = 2; i < 4; i++) r.buy(i);
      if (r.phase === "shop") r.begin();
    } else throw Error(r.phase);
  }
  console.log({
    phase: r.phase,
    wave: r.wave + 1,
    hp: r.p.hp,
    seconds: Math.round(frames / 60),
    kills: r.kills,
    money: r.money,
    level: r.level,
    bag: r.bag.map((g) => [g.id, g.rank]),
  });
  assert.equal(r.phase, "won");
});

test("精神归零后同帧的小鱼干不会逆转结算", () => {
  const r = game();
  r.enemies = [];
  r.spawn(0, 650, 360);
  r.p.hp = 1;
  r.p.immune = 0;
  r.shoot(r.p, -1, 0, 15);
  r.shoot(r.p, 5, 0, 15);
  r.updateShots(1 / 60);
  assert.equal(r.phase, "lost");
  assert.equal(r.p.hp, 0);
  assert.equal(r.kills, 0);
});
