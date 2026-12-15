import type { Run } from "./game.ts";
import { defaultOptions, names, type Options } from "./content.ts";
export type Book = {
  mute: boolean;
  best: number;
  wins: number;
  endlessBest: number;
  kills: number;
  achieved: number[];
  found: number[];
  seen: number[];
  evolved: number[];
  config: Options;
};
export const achievements: [string, string][] = [
  ["初入职场", "完成第一波"],
  ["带薪摸鱼", "一局在休息区停留 30 秒"],
  ["炸毛时刻", "一局开启 3 次发疯"],
  ["神仙同事", "遇到 25 种同事"],
  ["全副武装", "装备 5 件物品"],
  ["整顿职场", "完成一次装备进化"],
  ["拒绝周报", "一局击退 3 名领导"],
  ["打工达人", "累计击退 1000 人"],
  ["准点下班", "完成标准工作日"],
  ["内卷终结者", "在 007 难度下通关"],
  ["没有明天", "无尽模式进入第 19 波"],
  ["福利专家", "收集 50 件商品"],
  ["猫有九命", "一局使用 9 次专属技能"],
  ["年终答辩", "累计下班 5 次"],
  ["全套进化", "完成 30 种进化"],
];
export function loadBook(json: string): Book {
  let data: Partial<Book> = {};
  try {
    data = JSON.parse(json) || {};
  } catch {}
  const num = (v: unknown, max = Number.MAX_SAFE_INTEGER, def = 0) =>
    typeof v === "number" && Number.isSafeInteger(v) && v >= 0 && v <= max
      ? v
      : def;
  const list = (v: unknown, max: number): number[] =>
    Array.isArray(v) ? [...new Set(v.filter((x) => num(x, max, -1) >= 0))] : [];
  const c = data.config || defaultOptions(),
    text = (v: unknown, len: number) =>
      names.map((_, i) =>
        Array.isArray(v) && typeof v[i] === "string" ? v[i].slice(0, len) : "",
      );
  return {
    mute: !!data.mute,
    best: num(data.best, 18),
    wins: num(data.wins),
    endlessBest: num(data.endlessBest),
    kills: num(data.kills),
    found: list(data.found, 109),
    seen: list(data.seen, 24),
    evolved: list(data.evolved, 29),
    achieved: list(data.achieved, achievements.length - 1),
    config: {
      cat: num(c.cat, 9),
      map: num(c.map, 4),
      difficulty: num(c.difficulty, 5, 1),
      endless: !!c.endless,
      aliases: text(c.aliases, 8),
      lines: text(c.lines, 16),
    },
  };
}
const tracked = new WeakMap<Run, { kills: number; won: boolean }>();
export function record(b: Book, r: Run) {
  if (!r.seq) return;
  const old = tracked.get(r) ?? { kills: 0, won: false };
  b.kills += r.kills - old.kills;
  old.kills = r.kills;
  if (r.phase === "won" && !old.won) {
    b.wins++;
    old.won = true;
  }
  tracked.set(r, old);
  const field = r.config.endless ? "endlessBest" : "best";
  b[field] = Math.max(b[field], r.wave + 1);
  for (const [all, set] of [
    [b.found, r.found],
    [b.seen, r.seen],
    [b.evolved, r.evolutions],
  ] as const)
    for (const id of set) if (!all.includes(id)) all.push(id);
  const checks = [
    r.wave > 0 || ["shop", "upgrade", "event"].includes(r.phase),
    r.breakTime >= 30,
    r.rageCount >= 3,
    b.seen.length === 25,
    r.bag.length === 5,
    b.evolved.length > 0,
    r.elites >= 3,
    b.kills >= 1000,
    b.wins > 0,
    r.phase === "won" && r.config.difficulty === 5,
    b.endlessBest >= 19,
    b.found.length >= 50,
    r.uses >= 9,
    b.wins >= 5,
    b.evolved.length === 30,
  ];
  checks.forEach((ok, i) => {
    if (ok && !b.achieved.includes(i)) {
      b.achieved.push(i);
      r.newAwards.push(achievements[i][0]);
    }
  });
}
