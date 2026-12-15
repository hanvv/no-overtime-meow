import { gear, benefits, recipes, applyBenefit, fire } from "./equipment.ts";
import {
  waves,
  events,
  cats,
  defaultOptions,
  names,
  quotes,
  type Options,
} from "./content.ts";
export { gear, benefits, waves };
export const products = [...gear, ...benefits];
export const tea = { x: 147, y: 350 };
const leaders = [4, 5, 6, 23, 24];
const normal = [
  0, 1, 2, 3, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
];
export type Point = { x: number; y: number };
export type Input = Point & { roll?: boolean; rage?: boolean; skill?: boolean };
type Phase =
  | "menu"
  | "setup"
  | "archive"
  | "custom"
  | "help"
  | "battle"
  | "pause"
  | "upgrade"
  | "event"
  | "shop"
  | "lost"
  | "won";
type Enemy = Point & {
  id: number;
  kind: number;
  hp: number;
  max: number;
  speed: number;
  cd: number;
  dx: number;
  dy: number;
  flash: number;
  r: number;
};
type Shot = Point & {
  kind: number;
  angle: number;
  ttl: number;
  dmg: number;
  hits: number[];
  count: number;
};
type Effect = Point & {
  kind: string;
  life: number;
  duration: number;
  text: string;
  r: number;
};
const clamp = (n: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(n, hi));
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const angle = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x);
const move = (p: Point, a: number, s: number) => {
  p.x += Math.cos(a) * s;
  p.y += Math.sin(a) * s;
};
export class Run {
  tab = 0;
  newAwards: string[] = [];
  perks = benefits.map(() => 0);
  found = new Set<number>();
  seen = new Set<number>();
  evolutions = new Set<number>();
  config: Options;
  eventIndex = 0;
  elites = 0;
  rageCount = 0;
  uses = 0;
  breakTime = 0;
  shiftTime = 0;
  salaryRemainder = 0;
  bonusClock = 0;
  luckBuff = 0;
  history: (Point & { hp: number })[] = [];
  get stage() {
    return this.wave % 18;
  }
  get days() {
    return Math.floor(this.wave / 18);
  }
  get scale() {
    return (
      [0.67, 1, 1.19, 1.42, 1.75, 2.15][this.config.difficulty] *
      (1 + this.days * 0.72)
    );
  }
  get tea() {
    return [
      tea,
      { x: 1100, y: 360 },
      { x: 630, y: 190 },
      { x: 245, y: 502 },
      { x: 1050, y: 207 },
    ][this.config.map];
  }
  get breakLabel() {
    return this.onBreak
      ? ["茶水间 +5", "午餐 +9", "签到 +3", "树荫 +4", "红包 +3"][
          this.config.map
        ]
      : "领导巡视";
  }
  name(k: number) {
    return this.config.aliases[k]?.trim() || names[k];
  }
  line(k: number) {
    return this.config.lines[k]?.trim() || quotes[k];
  }
  evolved(id: number) {
    return (
      !!this.perks[recipes[id]?.perk] &&
      this.bag.some((g) => g.id === id && g.rank === 3)
    );
  }
  get bossPhase(): 1 | 2 | 3 {
    const b = this.boss;
    if (!b || b.kind !== 4) return 1;
    return b.hp > b.max * 0.67 ? 1 : b.hp > b.max * 0.34 ? 2 : 3;
  }
  phase: Phase = "menu";
  wave = 0;
  time = 0;
  elapsed = 0;
  spawnIn = 0;
  seq = 0;
  reason = "";
  kills = 0;
  income = 0;
  money = 0;
  level = 1;
  xp = 0;
  pending = 0;
  choices: number[] = [];
  eventDue = false;
  p = {
    luck: 0,
    thorns: 0,
    leech: 0,
    shield: 0,
    bonus: 0,
    range: 0,
    dodge: 0,
    rageRate: 0,
    skill: 0,
    buff: 0,
    x: 640,
    y: 360,
    hp: 130,
    max: 130,
    damage: 1,
    haste: 1,
    speed: 225,
    armor: 0,
    crit: 0.06,
    reach: 88,
    regen: 0,
    rage: 0,
    frenzy: 0,
    roll: 0,
    cool: 0,
    immune: 0,
    face: 0,
    walking: false,
  };
  enemies: Enemy[] = [];
  shots: Shot[] = [];
  coins: Point[] = [];
  zones: (Point & {
    life: number;
    duration: number;
    r: number;
    label: string;
  })[] = [];
  fx: Effect[] = [];
  bag = [{ id: 0, rank: 1, cd: 0 }];
  stock: ({ id: number; lock: boolean } | null)[] = [null, null, null, null];
  random: () => number;
  sound: (name: string) => void;
  constructor(
    random = Math.random,
    sound = (_: string) => {},
    config = defaultOptions(),
  ) {
    this.config = config;
    const c = config.cat,
      p = this.p;
    p.max = p.hp = [130, 100, 110, 110, 120, 105, 110, 150, 90, 110][c];
    if (c === 1) {
      p.crit += 0.15;
      p.speed *= 1.15;
    }
    if (c === 3) p.regen = 0.8;
    if (c === 4) p.armor = 3;
    if (c === 5) p.haste = 1.25;
    if (c === 6) p.bonus = 0.25;
    if (c === 7) {
      p.speed *= 0.9;
      p.range = 35;
    }
    if (c === 9) {
      p.luck = 12;
      p.dodge = 0.08;
    }
    this.bag[0].id = cats[c].gear;
    this.found.add(cats[c].gear);
    this.random = random;
    this.sound = sound;
  }
  get need() {
    return 12 + 5 * (this.level - 1);
  }
  get boss() {
    return this.enemies.find((e) => leaders.includes(e.kind) && e.hp > 0);
  }
  get onBreak() {
    return !this.enemies.some(
      (e) => leaders.includes(e.kind) && e.hp > 0 && dist(e, this.tea) < 180,
    );
  }
  get event() {
    return events[this.eventIndex];
  }
  get active() {
    return this.phase === "battle";
  }
  get stat() {
    return `伤害 ${Math.round(this.p.damage * 100)}%　攻速 ${Math.round(this.p.haste * 100)}%　减伤 ${this.p.armor}　暴击 ${Math.round(Math.min(100, this.p.crit * 100 + this.p.luck))}%　移速 ${Math.round(this.p.speed)}　回复 ${this.p.regen.toFixed(1)}/秒`;
  }
  rand(n: number) {
    return Math.floor(this.random() * n);
  }
  begin() {
    if (this.phase !== "menu" && this.phase !== "shop") return;
    if (this.phase === "shop") this.wave++;
    this.time = waves[this.stage][2];
    this.elapsed = 0;
    this.spawnIn = 1;
    this.phase = "battle";
    this.eventDue = [1, 4, 6, 9, 12, 15].includes(this.stage);
    if (this.eventDue) this.eventIndex = this.rand(events.length);
    this.history = [];
    this.luckBuff = this.config.cat === 2 ? 1 + this.rand(3) : 0;
    this.p.skill = this.p.buff = 0;
    this.shiftTime = 0;
    Object.assign(this.p, {
      x: 640,
      y: 360,
      cool: 0,
      roll: 0,
      immune: 1,
      walking: false,
      frenzy: 0,
    });
    this.bag.forEach((g) => (g.cd = 0.22));
    if (this.stage === 5) this.spawn(5, 1000, 355);
    if (this.stage === 11) this.spawn(6, 1000, 355);
    if (this.stage === 17) this.spawn(4, 1000, 355);
    if (this.stage === 9) this.spawn(23, 270, 350);
    if (this.stage === 14) this.spawn(24, 990, 370);
    if (this.luckBuff)
      this.effect(
        this.p,
        "notice",
        1.6,
        ["", "今日增伤 +35%", "今日攻速 +35%", "今日减伤 +5"][this.luckBuff],
      );
    for (let i = 0; i < 5 + this.stage; i++) {
      const a = i * 2.4 + 0.3;
      this.spawn(
        i % Math.min(4, this.stage + 1),
        640 + Math.cos(a) * 470,
        360 + Math.sin(a) * 204,
      );
    }
    this.sound("start");
  }
  pause() {
    if (this.active) this.phase = "pause";
    else if (this.phase === "pause") this.phase = "battle";
  }
  heal(n: number) {
    this.p.hp = Math.min(this.p.max, this.p.hp + n);
  }
  earn(n: number) {
    const cash = n * (1 + this.p.bonus) + this.salaryRemainder;
    const paid = Math.floor(cash + 1e-8);
    this.salaryRemainder = cash - paid;
    this.money += paid;
    this.income += paid;
  }
  experience(n: number) {
    this.xp += n;
    while (this.xp >= this.need) {
      this.xp -= this.need;
      this.level++;
      this.pending++;
    }
  }
  collect(n: number) {
    this.earn(n);
    this.experience(n);
  }
  effect(q: Point, kind: string, duration: number, text = "", r = 0) {
    this.fx.push({ x: q.x, y: q.y, kind, life: duration, duration, text, r });
  }
  benefit(id: number) {
    if (id === -1) {
      this.earn(45);
      return;
    }
    if (!benefits[id]) return;
    this.perks[id]++;
    this.found.add(gear.length + id);
    applyBenefit(this, id);
    this.checkEvolution();
  }
  checkEvolution() {
    for (const g of this.bag) if (this.evolved(g.id)) this.evolutions.add(g.id);
  }
  skill() {
    const p = this.p;
    if (!this.active || p.skill > 0) return;
    const c = this.config.cat;
    if (c === 0 || c === 6) {
      this.collect(this.coins.length);
      this.coins = [];
      if (!c) this.heal(p.max * 0.25);
      else this.earn(8);
    }
    if (c === 1) {
      const snapshot = this.history[0];
      if (snapshot) {
        p.x = snapshot.x;
        p.y = snapshot.y;
        p.hp = Math.max(p.hp, snapshot.hp);
      }
      p.immune = 1;
    }
    if (c === 2) p.frenzy = Math.max(p.frenzy, 5);
    if (c === 3) p.shield += 30;
    if (c === 4) {
      for (const e of this.enemies)
        if (dist(e, p) < 240) {
          if (e.r < 25) move(e, angle(p, e), 110);
          this.hit(e, 75 + this.level * 6);
        }
      this.effect(p, "claw", 0.44, "", 240);
    }
    if (c === 5 || c === 8) p.buff = 6;
    if (c === 7) p.immune = 4;
    if (c === 9) {
      this.zones = [];
      this.shots = this.shots.filter((s) => s.kind >= 0);
      p.immune = 0.7;
    }
    p.skill = [22, 15, 20, 22, 12, 20, 20, 18, 16, 10][c];
    this.uses++;
    this.effect(p, "notice", 1, cats[c].skill.split(" ")[0]);
    this.sound("start");
  }
  finishWave() {
    if (!this.active) return;
    this.collect(this.coins.length);
    this.earn(20);
    this.heal(18);
    this.coins = [];
    this.enemies = [];
    this.fx = [];
    this.shots = [];
    this.zones = [];
    this.reroll(true);
    this.reward();
    this.sound("start");
  }
  reward() {
    if (this.pending) {
      this.phase = "upgrade";
      const pool = [0, 1, 2, 3, 4, 5, 6, 7];
      this.choices = Array.from(
        { length: 3 },
        () => pool.splice(this.rand(pool.length), 1)[0],
      );
    } else this.phase = this.eventDue ? "event" : "shop";
  }
  choose(i: number) {
    if (this.phase === "upgrade" && this.choices[i] != null) {
      this.benefit(this.choices[i]);
      this.pending--;
      this.reward();
    } else if (this.phase === "event" && this.event.options[i]) {
      this.eventDue = false;
      this.benefit(this.event.effects[i]);
      this.reward();
    }
  }
  reroll(free = false) {
    if (!free) {
      if (
        this.phase !== "shop" ||
        this.money < 6 ||
        this.stock.every((s) => s?.lock)
      )
        return;
      this.money -= 6;
    }
    const used = this.stock.filter((s) => s?.lock).map((s) => s!.id);
    this.stock = this.stock.map((s, i) => {
      if (s?.lock) return s;
      const pool = products
        .map((_, j) => j)
        .filter(
          (j) =>
            !used.includes(j) && (i < 2 ? j < gear.length : j >= gear.length),
        );
      // Reserve a chance to find an upgrade even when the full catalog is large.
      const focus = this.bag.filter((g) => g.rank < 3).map((g) => g.id);
      const parts = this.bag
        .filter((g) => !this.perks[recipes[g.id].perk])
        .map((g) => gear.length + recipes[g.id].perk);
      const target = (i === 0 ? focus : i === 2 ? parts : []).filter((j) =>
        pool.includes(j),
      );
      const offer =
        target.length && this.random() < (i === 0 ? 0.68 : 0.5) ? target : pool;
      const id = offer[this.rand(offer.length)];
      used.push(id);
      return { id, lock: false };
    });
  }
  available(id: number) {
    const g = this.bag.find((a) => a.id === id);
    if (g?.rank === 3) return "已满级";
    if (id < gear.length && !g && this.bag.length >= 5) return "装备已满";
    if (this.money < products[id][2]) return "工资不足";
    return "";
  }
  buy(i: number) {
    const s = this.stock[i];
    if (this.phase !== "shop" || !s || this.available(s.id)) return;
    const id = s.id;
    this.money -= products[id][2];
    this.stock[i] = null;
    if (id < gear.length) {
      const g = this.bag.find((a) => a.id === id);
      if (g) g.rank++;
      else this.bag.push({ id, rank: 1, cd: 0 });
    } else this.benefit(id - gear.length);
    this.found.add(id);
    this.checkEvolution();
    if (this.pending) this.reward();
    this.sound("coin");
  }
  resale(i: number) {
    const g = this.bag[i];
    return Math.floor((gear[g.id][2] * g.rank) / 2);
  }
  sell(i: number) {
    if (this.phase !== "shop" || !this.bag[i] || this.bag.length === 1) return;
    this.money += this.resale(i);
    this.bag.splice(i, 1);
  }
  spawn(kind: number, x: number, y: number) {
    const chief = leaders.includes(kind);
    const base =
      kind === 4
        ? 25000
        : kind === 5
          ? 1250
          : kind === 6
            ? 5200
            : chief
              ? 1600
              : ([14, 13, 18, 23][kind] ?? (kind === 11 ? 35 : 17)) *
                (1 + this.stage * 0.22);
    const max = Math.round(base * this.scale);
    if (!this.seen.has(kind) && this.elapsed > 2 && this.config.lines[kind])
      this.effect(
        { x: 640, y: 200 },
        "notice",
        2,
        `${this.name(kind)}「${this.line(kind)}」`,
      );
    this.seen.add(kind);
    this.enemies.push({
      id: ++this.seq,
      kind,
      x,
      y,
      hp: max,
      max,
      speed:
        (([56, 80, 45, 42, 62][kind] ?? (kind === 11 ? 32 : 56)) +
          this.stage * 2 +
          this.rand(16)) *
        (0.94 +
          0.06 * this.config.difficulty +
          Math.min(0.6, this.days * 0.12)),
      cd: 1 + this.random() * 1.5,
      dx: 0,
      dy: 0,
      flash: 0,
      r: chief ? (kind === 4 ? 42 : 34) : 17,
    });
  }
  spawnGroup() {
    const count =
      waves[this.stage][2] === 0
        ? 2
        : 1 + Math.floor(this.stage / 4) + (this.seq % 4 === 0 ? 1 : 0);
    for (let i = 0; i < count && this.enemies.length < 105; i++) {
      let x = 0,
        y = 0;
      for (let j = 0; j < 5; j++) {
        x = 38 + this.rand(1204);
        y = 108 + this.rand(505);
        if (this.rand(2)) x = this.rand(2) ? 15 : 1265;
        else y = this.rand(2) ? 628 : 87;
        if (dist({ x, y }, this.p) > 270) break;
      }
      const pool = Math.min(
        normal.length,
        1 +
          this.stage +
          (this.stage >= 4 ? Math.floor((this.stage - 2) / 2) : 0),
      );
      const kind = this.random() < 0.38 ? 0 : normal[this.rand(pool)];
      this.spawn(kind, x, y);
    }
    this.spawnIn =
      (waves[this.stage][2] === 0
        ? 1.7
        : Math.max(0.44, 0.88 - this.stage * 0.025)) /
      (0.96 + 0.04 * this.config.difficulty);
  }
  gainRage(n: number) {
    this.p.rage = Math.min(
      100,
      Math.round(this.p.rage + n * (1 + this.p.rageRate)),
    );
  }
  hurt(amount: number, source: string) {
    const p = this.p;
    if (!this.active || p.immune > 0 || p.roll > 0) return;
    if (p.dodge && this.random() < p.dodge) {
      p.immune = 0.4;
      this.effect(p, "notice", 0.6, "闪避！");
      return;
    }
    const raw = Math.max(
      1,
      Math.round(amount * (0.55 + 0.45 * this.scale)) -
        p.armor -
        (this.luckBuff === 3 ? 5 : 0),
    );
    const absorbed = Math.min(raw, p.shield);
    p.shield -= absorbed;
    const dmg = raw - absorbed;
    p.hp = Math.max(0, p.hp - dmg);
    p.immune = 0.75;
    this.gainRage(18);
    this.effect(p, "hurt", 0.52, `-${dmg}`);
    this.sound("hurt");
    if (p.hp <= 0) {
      this.phase = "lost";
      this.reason = source;
    } else if (p.thorns) {
      for (const e of this.enemies) if (dist(e, p) < 155) this.hit(e, p.thorns);
    }
  }
  hit(e: Enemy, base: number) {
    if (!this.active || e.hp <= 0) return;
    const p = this.p,
      cat = this.config.cat;
    const crit = this.random() < p.crit + p.luck / 100;
    if (p.leech || (cat === 8 && p.buff))
      this.heal(p.leech + (cat === 8 && p.buff ? 0.55 : 0));
    if (cat === 4 && dist(e, p) < 145) base *= 1.3;
    if (cat === 8) base *= 2 - p.hp / p.max;
    if (this.luckBuff === 1) base *= 1.35;
    const dmg = Math.round(
      base * this.p.damage * (crit ? 2 : 1) * (this.p.frenzy > 0 ? 1.4 : 1),
    );
    const phase = e.kind === 4 ? this.bossPhase : 0;
    e.hp -= dmg;
    if (e.kind === 4 && e.hp > 0 && phase !== this.bossPhase) {
      e.cd = 0.48;
      this.effect(
        e,
        "notice",
        1.4,
        this.bossPhase === 2 ? "降本增效！" : "临时开会！",
      );
      this.zone(this.p, 86, "开会");
    }
    if (e.r < 25 && e.flash <= 0) move(e, angle(this.p, e), 5);
    e.flash = 0.085;
    this.effect(e, crit ? "crit" : "hit", 0.38, String(dmg));
    if (e.hp > 0) return;
    this.kills++;
    this.gainRage(4);
    if (this.kills % (3 + Math.floor(this.stage / 3) * 2) === 1)
      this.coins.push({ x: e.x, y: e.y });
    this.effect(e, "pop", 0.26, "", 30);
    if (leaders.includes(e.kind)) {
      this.elites++;
      this.earn(16);
      this.effect(e, "notice", 1, "散会 +16");
    }
    if (e.kind === 4 && !this.config.endless) {
      this.collect(this.coins.length);
      this.coins = [];
      this.phase = "won";
      this.sound("won");
    }
  }
  nearest(q: Point, exclude: number[] = []) {
    let best: Enemy | undefined,
      d = Infinity;
    for (const e of this.enemies) {
      if (e.hp <= 0 || exclude.includes(e.id)) continue;
      const n = dist(q, e);
      if (n < d) {
        best = e;
        d = n;
      }
    }
    return best;
  }
  shoot(q: Point, kind: number, a: number, dmg: number, count = 0) {
    if (this.shots.length < 240)
      this.shots.push({
        x: q.x,
        y: q.y,
        angle: a,
        kind,
        dmg,
        hits: [],
        count,
        ttl: kind < 0 ? 4 : 2.4,
      });
  }
  attack(dt: number) {
    for (const g of this.bag) {
      g.cd -= dt;
      if (g.cd > 0) continue;
      if (!fire(this, g, this.evolved(g.id))) continue;
      const p = this.p;
      g.cd =
        gear[g.id][4] /
        (p.haste *
          (p.frenzy > 0 ? 1.85 : 1) *
          (p.buff && this.config.cat === 5 ? 2 : 1) *
          (this.luckBuff === 2 ? 1.35 : 1));
      this.sound("fire");
    }
  }
  updateShots(dt: number) {
    for (const s of this.shots) {
      if (!this.active) return;
      s.ttl -= dt;
      if ([5, 18, 26].includes(s.kind)) {
        const t = this.nearest(s, s.hits);
        if (t) s.angle = angle(s, t);
      }
      move(s, s.angle, dt * (s.kind === -2 ? 182 : s.kind === -1 ? 212 : 570));
      if (s.kind < 0) {
        if (dist(s, this.p) < 27) {
          this.hurt(
            s.dmg,
            s.kind === -2 ? this.name(4) + "的大饼" : "临时需求单",
          );
          s.ttl = 0;
        }
        continue;
      }
      for (const e of this.enemies) {
        if (e.hp <= 0 || s.hits.includes(e.id) || dist(e, s) > e.r + 10)
          continue;
        this.hit(e, s.dmg);
        s.hits.push(e.id);
        if (s.kind === 5) this.heal(1.1);
        if (s.count-- <= 0) {
          s.ttl = 0;
          break;
        }
        if ([0, 6, 20].includes(s.kind)) {
          const next = this.nearest(s, s.hits);
          if (next) s.angle = angle(s, next);
          else s.ttl = 0;
          break;
        }
      }
    }
    this.shots = this.shots.filter(
      (s) => s.ttl > 0 && s.x > -25 && s.x < 1305 && s.y > 45 && s.y < 675,
    );
  }
  zone(q: Point, r: number, label: string) {
    if (this.zones.length < 16)
      this.zones.push({ x: q.x, y: q.y, r, label, duration: 1.2, life: 1.2 });
  }
  updateEnemies(dt: number) {
    const p = this.p;
    for (const e of this.enemies) {
      if (!this.active) return;
      if (e.hp <= 0) continue;
      const k = e.kind,
        d = dist(e, p),
        a = angle(e, p),
        phase = k === 4 ? this.bossPhase : 1;
      const volley = (n: number, spread: number, offset = 0) => {
        for (let j = 0; j < n; j++)
          this.shoot(
            e,
            k === 4 ? -2 : -1,
            a + offset + (j - (n - 1) / 2) * spread,
            k === 4 ? 19 : 14,
          );
      };
      const summon = () => {
        if (this.enemies.length < 95) this.spawn(0, e.x, e.y);
      };
      e.flash -= dt;
      e.cd -= dt;
      if ([1, 5, 16, 21].includes(k) && e.cd < 0.6) {
        if (e.cd > 0) {
          if (!e.dx && !e.dy) {
            e.dx = Math.cos(a);
            e.dy = Math.sin(a);
          }
        } else {
          e.x += e.dx * dt * 435;
          e.y += e.dy * dt * 435;
          if (e.cd < -0.48) {
            if (k === 5) this.zone(e, 110, "进度");
            e.cd = k === 16 ? 1.4 : k === 5 ? 1.7 : 2.6;
            e.dx = e.dy = 0;
          }
        }
      } else {
        const ranged = [2, 3, 7, 9, 12, 15, 18, 20, 22, 23, 24].includes(k);
        if (!ranged || d > 270)
          move(
            e,
            a,
            e.speed *
              dt *
              (k === 14 ? (e.cd < 0.65 ? 3 : 0.18) : k === 21 ? 1.5 : 1),
          );
        if (k === 12 || k === 20) move(e, a + Math.PI / 2, dt * 75);
        if (e.cd <= 0) {
          e.cd = 3.6;
          switch (k) {
            case 2:
              volley(1, 0);
              e.cd = 2.9;
              break;
            case 3:
              this.zone(p, 76, "面谈");
              break;
            case 4: {
              const n = phase === 1 ? 10 : phase === 2 ? 14 : 18;
              volley(n, (Math.PI * 2) / n, this.elapsed * 0.17);
              e.cd = phase === 1 ? 2.3 : phase === 2 ? 1.85 : 1.5;
              if (phase >= 2) {
                summon();
                this.zone(p, phase === 3 ? 99 : 72, "会议");
              }
              if (phase === 3)
                for (const s of [-1, 1])
                  this.zone({ x: p.x + 155 * s, y: p.y }, 74, "加班");
              break;
            }
            case 6:
              volley(7, 0.24);
              this.zone(p, 95, "周报");
              e.cd = 2.1;
              break;
            case 7:
              volley(2, Math.PI, this.elapsed);
              break;
            case 8:
              summon();
              break;
            case 9:
              this.zone(
                {
                  x: p.x + Math.cos(p.face) * 65,
                  y: p.y + Math.sin(p.face) * 65,
                },
                62,
                "Bug",
              );
              break;
            case 10:
              if (d < 270) volley(3, 0.25);
              break;
            case 12:
              volley(2, 0.26);
              break;
            case 13:
              this.zone(e, 107, "故障");
              break;
            case 15:
              volley(1, 0);
              e.cd = 1.55;
              break;
            case 17:
              this.zone(e, 140, "条款");
              break;
            case 18:
              volley(4, 0.29);
              break;
            case 19:
              for (const ally of this.enemies)
                if (ally.hp > 0 && ally.r < 25 && dist(ally, e) < 140)
                  ally.hp = Math.min(ally.max, ally.hp + 14);
              this.effect(e, "notice", 0.6, "维护 +14");
              break;
            case 20:
              volley(5, Math.PI * 0.4);
              break;
            case 22:
              volley(8, Math.PI / 4);
              break;
            case 23:
              volley(4, Math.PI / 2, this.elapsed);
              this.zone(p, 75, "故障");
              this.zone(e, 95, "故障");
              break;
            case 24:
              summon();
              for (let j = -1; j <= 1; j++)
                this.zone({ x: p.x + 120 * j, y: p.y }, 62, "绩效");
              break;
          }
        }
      }
      e.x = clamp(e.x, 15, 1265);
      e.y = clamp(e.y, 87, 628);
      if (dist(p, e) < e.r + 15)
        this.hurt(
          e.r > 25 ? 23 : 12 + Math.floor(this.stage * 0.6),
          this.name(k),
        );
    }
    for (const z of this.zones) {
      z.life -= dt;
      if (z.life <= 0) {
        this.effect(z, "danger", 0.2, "", z.r);
        if (dist(p, z) < z.r) this.hurt(18, z.label);
      }
    }
    this.zones = this.zones.filter((z) => z.life > 0);
  }
  step(dt: number, input: Input) {
    if (!this.active) return;
    this.elapsed += dt;
    this.time -= dt;
    this.spawnIn -= dt;
    if (this.spawnIn <= 0) this.spawnGroup();
    const p = this.p;
    for (const k of [
      "immune",
      "cool",
      "roll",
      "frenzy",
      "skill",
      "buff",
    ] as const)
      p[k] = Math.max(0, p[k] - dt);
    if (this.config.cat === 1) {
      this.history.push({ x: p.x, y: p.y, hp: p.hp });
      if (this.history.length > 180) this.history.shift();
    }
    if (input.skill) this.skill();
    if (!this.active) return;
    p.walking = !!(input.x || input.y);
    if (p.walking && !p.roll) p.face = Math.atan2(input.y, input.x);
    if (input.roll && !p.cool) {
      p.cool = 2.4;
      p.roll = 0.16;
      this.sound("roll");
    }
    if (input.rage && p.rage >= 100 && !p.frenzy) {
      this.rageCount++;
      p.rage = 0;
      p.frenzy = 6;
      this.sound("start");
      this.effect(p, "crit", 1, "拒绝加班！");
    }
    if (p.walking || p.roll)
      move(p, p.face, dt * (p.roll ? 760 : p.speed * (p.frenzy ? 1.32 : 1)));
    p.x = clamp(p.x, 39, 1241);
    p.y = clamp(p.y, 112, 606);
    this.heal(p.regen * dt);
    if (dist(p, this.tea) < 67 && this.onBreak) {
      const m = this.config.map;
      this.breakTime += dt;
      this.heal([5, 9, 3, 4, 3][m] * dt);
      if (m === 2) {
        this.shiftTime += dt;
        if (this.shiftTime >= 0.25) {
          this.shiftTime -= 0.25;
          this.gainRage(2);
        }
      }
      if (m === 3) p.cool = Math.max(0, p.cool - dt * 2);
      if (m === 4) {
        this.bonusClock += dt;
        if (this.bonusClock >= 3) {
          this.earn(1);
          this.bonusClock -= 3;
        }
      }
    }
    this.fx = this.fx.filter((f) => (f.life -= dt) > 0);
    this.updateEnemies(dt);
    if (!this.active) return;
    this.attack(dt);
    if (!this.active) return;
    this.updateShots(dt);
    if (!this.active) return;
    this.enemies = this.enemies.filter((e) => e.hp > 0);
    this.coins = this.coins.filter((c) => {
      const d = dist(c, p);
      if (d < 25) {
        this.collect(1);
        this.sound("coin");
        return false;
      }
      if (d < p.reach) move(c, angle(c, p), dt * 520);
      return true;
    });
    if (this.active && (waves[this.stage][2] ? this.time <= 0 : !this.boss))
      this.finishWave();
  }
}
