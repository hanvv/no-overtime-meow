import type { Run } from "./game.ts";

// 下标供背包、商店、贴图和进化配方共用。间隔单位为秒。
export const gear: [
  name: string,
  desc: string,
  price: number,
  damage: number,
  interval: number,
][] = [
  ["毛线球", "弹射到附近的同事", 22, 14, 0.6],
  ["猫爪", "抓击周围一圈同事", 18, 25, 0.62],
  ["机械键盘", "连续打出三枚键帽", 26, 8, 0.77],
  ["打印机", "飞出穿透人群的纸张", 24, 22, 0.96],
  ["咖啡杯", "在目标附近泼洒咖啡", 28, 22, 1.16],
  ["小鱼干", "追踪目标，命中回复精神", 24, 13, 0.88],
  ["鼠标", "快速弹向下一名同事", 21, 10, 0.46],
  ["文件夹", "横扫前方半圆", 20, 33, 0.85],
  ["办公椅", "近身回旋，移动时增伤", 23, 21, 0.65],
  ["计算器", "按顺序点名最近三人", 27, 16, 0.92],
  ["投影仪", "照亮前方长条区域", 28, 30, 1.32],
  ["逗猫棒", "抽打中距离目标，末端增伤", 22, 21, 0.64],
  ["印章", "重击最强同事及其周围", 29, 39, 1.6],
  ["纸飞机", "双翼平行穿过人群", 24, 13, 0.94],
  ["订书机", "快速发出一枚穿透钉", 19, 9, 0.35],
  ["猫砂盆", "近身扬沙，越近伤害越高", 24, 30, 1.08],
  ["铃铛", "声波震到中距离同事", 28, 21, 1.3],
  ["快递箱", "投向最远同事，落地溅射", 26, 36, 1.49],
  ["三明治", "抛出两片追踪吐司", 23, 12, 0.96],
  ["激光笔", "瞬间划过一条细长直线", 28, 16, 0.68],
  ["回形针", "弹射穿梭，连击多名同事", 25, 17, 0.92],
  ["工牌", "就近刷卡，残血目标加伤", 22, 13, 0.55],
  ["显示器", "前方广角闪屏", 25, 27, 1.14],
  ["电话", "同时呼叫最近和最远同事", 24, 18, 0.94],
  ["披萨", "六块披萨向四周飞散", 27, 18, 1.12],
  ["扫地机", "清扫脚下和前方一片区域", 24, 23, 0.8],
  ["风扇", "扇出三股追踪气流", 26, 10, 1.1],
  ["闹钟", "大范围响铃，发疯时增伤", 29, 35, 2.25],
  ["吸尘器", "扇形吸附并伤害前方同事", 26, 22, 0.82],
  ["猫窝", "近身反击，静止时增伤", 23, 19, 0.76],
];

// 描述与实际增量放在一起，商店只读前三列。百分比均用小数，幸运用百分点。
type Grant = Partial<
  Pick<
    Run["p"],
    | "max"
    | "damage"
    | "haste"
    | "speed"
    | "armor"
    | "crit"
    | "reach"
    | "regen"
    | "luck"
    | "thorns"
    | "leech"
    | "shield"
    | "bonus"
    | "range"
    | "dodge"
    | "rageRate"
  >
> & { heal?: number; xp?: number; rage?: number };
const perks: [string, string, number, Grant][] = [
  ["劳动合同", "精神上限 +20，回复 20", 20, { max: 20, heal: 20 }],
  ["离职申请", "伤害 +15%", 24, { damage: 0.15 }],
  ["冰美式", "攻速 +15%", 21, { haste: 0.15 }],
  ["弹性打卡", "移动速度 +10%", 16, { speed: 22.5 }],
  ["降噪耳机", "每次受伤减少 2 点", 30, { armor: 2 }],
  ["猫薄荷", "暴击率 +8%", 19, { crit: 0.08 }],
  ["工资雷达", "拾取半径 +45", 12, { reach: 45 }],
  ["工位绿植", "每秒回复 0.6 精神", 27, { regen: 0.6 }],
  ["猫罐头", "立即回复 45 精神", 14, { heal: 45 }],
  ["年终奖", "立即获得 25 经验", 16, { xp: 25 }],
  // 10–19 基础特长
  ["幸运锦鲤", "幸运+6", 15, { luck: 6 }],
  ["劳动仲裁", "反伤+12", 22, { thorns: 12 }],
  ["带薪吸猫", "每次命中回复0.12", 32, { leech: 0.12 }],
  ["五险一金", "护盾+35", 16, { shield: 35 }],
  ["绩效奖金", "工资加成+12%", 28, { bonus: 0.12 }],
  ["加长工位", "攻击范围+28", 20, { range: 28 }],
  ["已读不回", "闪避+7%", 25, { dodge: 0.07 }],
  ["加班通知", "怨气获取+25%", 18, { rageRate: 0.25 }],
  ["临时会议", "立即获得60怨气", 10, { rage: 60 }],
  ["带薪病假", "回复25，护盾+15", 16, { heal: 25, shield: 15 }],
  // 20–29 通勤与行政
  ["通勤补贴", "移速+9，工资+5%", 18, { speed: 9, bonus: 0.05 }],
  ["班车专座", "移速+18，护盾+10", 19, { speed: 18, shield: 10 }],
  ["错峰上班", "移速+9，闪避+4%", 21, { speed: 9, dodge: 0.04 }],
  ["门禁升级", "减伤+1，护盾+15", 22, { armor: 1, shield: 15 }],
  ["全勤奖", "经验+18，工资+4%", 21, { xp: 18, bonus: 0.04 }],
  ["工龄补贴", "上限+12，工资+5%", 22, { max: 12, bonus: 0.05 }],
  ["调休单", "上限+15，回复35", 23, { max: 15, heal: 35 }],
  ["报销额度", "拾取+30，工资+6%", 21, { reach: 30, bonus: 0.06 }],
  ["远程办公", "范围+16，闪避+3%", 21, { range: 16, dodge: 0.03 }],
  ["专属车位", "移速+9，拾取+40", 16, { speed: 9, reach: 40 }],
  // 30–39 茶水间
  ["双份浓缩", "攻速+10%，怨气+20", 18, { haste: 0.1, rage: 20 }],
  ["无糖拿铁", "攻速+8%，秒回+0.3", 23, { haste: 0.08, regen: 0.3 }],
  ["奶泡拉花", "幸运+4，回复25", 16, { luck: 4, heal: 25 }],
  ["下午茶", "回复30，经验+10", 15, { heal: 30, xp: 10 }],
  ["薄荷糖", "暴击+5%，移速+9", 18, { crit: 0.05, speed: 9 }],
  ["能量棒", "伤害+9%，回复20", 20, { damage: 0.09, heal: 20 }],
  ["冰镇汽水", "移速+9，秒回+0.3", 19, { speed: 9, regen: 0.3 }],
  ["黑巧克力", "暴击+4%，伤害+7%", 20, { crit: 0.04, damage: 0.07 }],
  ["坚果礼盒", "上限+10，减伤+1", 24, { max: 10, armor: 1 }],
  ["自助午餐", "命中回0.06，回复25", 22, { leech: 0.06, heal: 25 }],
  // 40–49 办公用品
  ["鼠标垫", "攻速+8%，拾取+30", 18, { haste: 0.08, reach: 30 }],
  ["审批单", "反伤+8，伤害+6%", 23, { thorns: 8, damage: 0.06 }],
  ["万向轮", "移速+18，范围+12", 21, { speed: 18, range: 12 }],
  ["财务报表", "暴击+4%，工资+6%", 23, { crit: 0.04, bonus: 0.06 }],
  ["高清幕布", "范围+18，伤害+7%", 23, { range: 18, damage: 0.07 }],
  ["印泥盒", "伤害+10%，幸运+3", 22, { damage: 0.1, luck: 3 }],
  ["便签纸", "经验+12，闪避+3%", 18, { xp: 12, dodge: 0.03 }],
  ["装订耗材", "攻速+7%，暴击+4%", 19, { haste: 0.07, crit: 0.04 }],
  ["打包胶带", "范围+15，拾取+40", 20, { range: 15, reach: 40 }],
  ["演示遥控器", "暴击+5%，范围+12", 20, { crit: 0.05, range: 12 }],
  // 50–59 猫咪福利
  ["毛绒玩具", "反伤+6，范围+14", 20, { thorns: 6, range: 14 }],
  ["猫抓板", "反伤+7，减伤+1", 26, { thorns: 7, armor: 1 }],
  ["猫条", "命中回0.05，攻速+7%", 23, { leech: 0.05, haste: 0.07 }],
  ["羽毛挂件", "闪避+4%，攻速+6%", 22, { dodge: 0.04, haste: 0.06 }],
  ["除臭滤芯", "减伤+1，秒回+0.3", 27, { armor: 1, regen: 0.3 }],
  ["平安项圈", "幸运+5，护盾+20", 21, { luck: 5, shield: 20 }],
  ["猫爬架", "上限+10，范围+18", 22, { max: 10, range: 18 }],
  ["猫草盆栽", "秒回+0.3，命中回0.05", 25, { regen: 0.3, leech: 0.05 }],
  ["纸箱城堡", "上限+10，护盾+25", 20, { max: 10, shield: 25 }],
  ["午睡毯", "秒回+0.4，反伤+5", 25, { regen: 0.4, thorns: 5 }],
  // 60–69 团队建设
  ["破冰游戏", "怨气+30，攻速+6%", 14, { rage: 30, haste: 0.06 }],
  ["团建抽奖", "幸运+4，经验+15", 19, { luck: 4, xp: 15 }],
  ["头脑风暴", "怨气获取+15%，范围+12", 18, { rageRate: 0.15, range: 12 }],
  ["项目复盘", "经验+15，伤害+6%", 19, { xp: 15, damage: 0.06 }],
  ["线上会议", "怨气获取+15%，闪避+3%", 21, { rageRate: 0.15, dodge: 0.03 }],
  ["生日派对", "护盾+20，经验+15", 18, { shield: 20, xp: 15 }],
  ["双人值班", "反伤+6，闪避+4%", 23, { thorns: 6, dodge: 0.04 }],
  ["周五早退", "闪避+4%，幸运+4", 22, { dodge: 0.04, luck: 4 }],
  ["调薪面谈", "工资+6%，怨气获取+15%", 22, { bonus: 0.06, rageRate: 0.15 }],
  ["年会大奖", "工资+8%，幸运+4", 26, { bonus: 0.08, luck: 4 }],
  // 70–79 后勤与晋升
  ["防蓝光膜", "护盾+15，闪避+3%", 18, { shield: 15, dodge: 0.03 }],
  ["免提耳麦", "范围+12，攻速+8%", 19, { range: 12, haste: 0.08 }],
  ["芝士加量", "上限+10，命中回0.06", 24, { max: 10, leech: 0.06 }],
  ["备用电池", "攻速+6%，护盾+18", 17, { haste: 0.06, shield: 18 }],
  ["空调遥控器", "移速+9，攻速+8%", 18, { speed: 9, haste: 0.08 }],
  ["叫醒服务", "伤害+7%，怨气获取+15%", 21, { damage: 0.07, rageRate: 0.15 }],
  ["防尘袋", "拾取+30，反伤+8", 21, { reach: 30, thorns: 8 }],
  ["带薪进修", "经验+16，攻速+6%", 18, { xp: 16, haste: 0.06 }],
  ["晋升答辩", "伤害+8%，攻速+8%", 25, { damage: 0.08, haste: 0.08 }],
  ["准点下班卡", "移速+18，伤害+8%", 24, { speed: 18, damage: 0.08 }],
];

export const benefits: [string, string, number][] = perks.map(
  ([name, desc, price]) => [name, desc, price],
);

export function applyBenefit(r: Run, id: number): void {
  if (!perks[id]) return;
  const { heal, xp, rage, ...increments } = perks[id][3];
  for (const field of Object.keys(increments) as (keyof typeof increments)[]) {
    const cap = field === "crit" ? 1 : field === "dodge" ? 0.6 : Infinity;
    r.p[field] = Math.min(cap, r.p[field] + increments[field]!);
  }
  if (heal) r.heal(heal);
  if (rage) r.p.rage = Math.min(100, r.p.rage + rage);
  if (xp) r.experience(xp);
}

export const recipes: { name: string; perk: number; desc: string }[] = [
  { name: "线团风暴", perk: 50, desc: "双球分头弹射，连跳六次" },
  { name: "疯狂星期喵", perk: 5, desc: "大范围抓击，近身再抓一次" },
  { name: "通宵赶工", perk: 2, desc: "五键齐发，贯穿三人" },
  { name: "需求永动机", perk: 46, desc: "三排纸张扇形穿透" },
  { name: "咖啡瀑布", perk: 30, desc: "双点泼洒，范围扩大" },
  { name: "海鲜自助餐", perk: 8, desc: "双鱼追踪，分别回血" },
  { name: "无限滑动", perk: 40, desc: "双向弹射，额外连跳三次" },
  { name: "全员抄送", perk: 41, desc: "横扫整圈，正面伤害更高" },
  { name: "工位漂移", perk: 42, desc: "扩圈回旋，移动时追加冲击" },
  { name: "一键结算", perk: 43, desc: "点名六人，首个目标翻倍" },
  { name: "巨幕放映", perk: 44, desc: "双向投影，光带更宽" },
  { name: "羽毛旋风", perk: 53, desc: "挥扫整圈，末端双倍伤害" },
  { name: "一票否决", perk: 45, desc: "大范围盖章，中心再盖一次" },
  { name: "跨城出差", perk: 48, desc: "四翼编队深度穿透" },
  { name: "一键装订", perk: 47, desc: "双排齐射，连续贯穿五人" },
  { name: "沙尘暴", perk: 54, desc: "扬沙扩散，脚下再爆发" },
  { name: "全楼广播", perk: 55, desc: "扩大音域，近处追加回声" },
  { name: "仓库清仓", perk: 58, desc: "最近最远各投一箱" },
  { name: "三层俱乐部", perk: 39, desc: "三片吐司追踪并穿透" },
  { name: "光点矩阵", perk: 49, desc: "十字扫过，中心光束加宽" },
  { name: "环环相扣", perk: 76, desc: "两枚分流，各弹射七次" },
  { name: "下班打卡", perk: 79, desc: "连续刷三人，半血即增伤" },
  { name: "全景桌面", perk: 70, desc: "全周闪屏，正面追加伤害" },
  { name: "群组通话", perk: 71, desc: "近远两端各引发范围震荡" },
  { name: "芝士狂欢", perk: 72, desc: "十二块披萨穿过人群" },
  { name: "全屋清扫", perk: 73, desc: "清扫路径加宽，往返两次" },
  { name: "中央空调", perk: 74, desc: "五股追踪气流穿过同事" },
  { name: "下班倒计时", perk: 75, desc: "全场响铃，近处二次震荡" },
  { name: "黑洞模式", perk: 62, desc: "环形吸附，近处伤害翻倍" },
  { name: "带薪午睡", perk: 59, desc: "扩大保护圈，静止追加回击" },
];

type Point = { x: number; y: number };
type Enemy = Run["enemies"][number];
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const angle = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x);

// 只结算本次攻击。冷却、命中修正、追踪及弹射均由 Run 驱动。
export function fire(
  r: Run,
  g: { id: number; rank: number; cd: number },
  evolved: boolean,
): boolean {
  const p = r.p,
    k = g.id,
    rank = g.rank,
    t = r.nearest(p);
  if (!t || !gear[k]) return false;
  const a = angle(p, t),
    ux = Math.cos(a),
    uy = Math.sin(a);
  const damage = gear[k][3] * (1 + 0.68 * (rank - 1)) * (evolved ? 1.3 : 1);
  const extra = p.range ?? 0;
  const offset = (forward: number, side = 0) => ({
    x: p.x + ux * forward - uy * side,
    y: p.y + uy * forward + ux * side,
  });
  const forward = (e: Point) => (e.x - p.x) * ux + (e.y - p.y) * uy;
  const side = (e: Point) => (e.y - p.y) * ux - (e.x - p.x) * uy;
  const strike = (e: Enemy, multiplier = 1) => r.hit(e, damage * multiplier);
  function extreme(strongest = false) {
    let choice = t!,
      score = -Infinity;
    for (const e of r.enemies) {
      if (e.hp <= 0) continue;
      const value = strongest ? e.hp : distance(e, p);
      if (value > score) {
        choice = e;
        score = value;
      }
    }
    return choice;
  }
  // 前排点名的上限为六人，避免排序整个敌人数组或更改其顺序。
  function mark(
    limit: number,
    multiplier: (e: Enemy, index: number) => number,
  ) {
    const used: number[] = [];
    for (let i = 0; i < limit; i++) {
      const e = r.nearest(p, used);
      if (!e || used.includes(e.id)) break;
      used.push(e.id);
      r.effect(e, "claw", 0.16, "", 26);
      strike(e, multiplier(e, i));
    }
  }
  // 先检查距离。近身装备空挥不消耗冷却，额外范围只叠加一次。
  function area(
    center: Point,
    radius: number,
    scale: (e: Enemy, d: number) => number = () => 1,
    kind = "claw",
  ) {
    radius += extra;
    if (center === p && distance(p, t!) > radius + t!.r) return false;
    let any = false;
    for (const e of r.enemies) {
      if (e.hp <= 0) continue;
      const d = distance(center, e);
      if (d >= radius + e.r) continue;
      const factor = scale(e, d);
      if (factor > 0) {
        strike(e, factor);
        any = true;
      }
    }
    if (any) r.effect(center, kind, 0.23, "", radius);
    return any;
  }
  function beam(length: number, width: number, cross: boolean) {
    length += extra;
    width += extra * 0.2;
    let any = false;
    for (const e of r.enemies) {
      if (e.hp <= 0) continue;
      const x = forward(e),
        y = Math.abs(side(e));
      const along =
        (evolved || x >= -e.r) &&
        Math.abs(x) <= length + e.r &&
        y <= width + e.r;
      const across = cross && Math.abs(x) <= width + e.r && y <= length + e.r;
      if (along || across) {
        strike(e);
        any = true;
      }
    }
    if (any) {
      const step = Math.max(46, length / 12);
      for (let d = 0; d <= length; d += step) {
        r.effect(offset(d), "claw", 0.14, "", width);
        if (evolved && d) r.effect(offset(-d), "claw", 0.14, "", width);
        if (cross && d) {
          r.effect(offset(0, d), "claw", 0.14, "", width);
          r.effect(offset(0, -d), "claw", 0.14, "", width);
        }
      }
    }
    return any;
  }
  const before = r.shots?.length;
  const shoot = (dir: number, count = 0, scale = 1, origin: Point = p) =>
    r.shoot(origin, k, dir, damage * scale, count);
  const fan = (n: number, gap: number, count = 0, scale = 1) => {
    for (let i = 0; i < n; i++)
      shoot(a + (i - (n - 1) / 2) * gap, count, scale);
  };
  switch (k) {
    case 0:
    case 6:
    case 20: {
      const bounces = k === 0 ? rank + 1 : k === 6 ? rank : rank + 2;
      const count = bounces + (evolved ? (k === 6 ? 3 : 2) : 0);
      shoot(a, count);
      if (evolved) {
        const second = k === 6 ? extreme() : r.nearest(p, [t.id]);
        shoot(second ? angle(p, second) : a, count, 0.7);
      }
      break;
    }
    case 1: {
      const fired = area(p, 110 + rank * 8 + (evolved ? 45 : 0));
      if (fired && evolved) area(p, 86, () => 0.6);
      return fired;
    }
    case 2:
      fan(evolved ? 5 : 3, 0.11, evolved ? 2 : 0);
      break;
    case 3:
      fan(evolved ? 3 : 1, 0.15, 20, evolved ? 0.8 : 1);
      break;
    case 4: {
      const fired = area(
        t,
        77 + rank * 8 + (evolved ? 26 : 0),
        undefined,
        "coffee",
      );
      if (evolved) area(r.nearest(p, [t.id]) ?? t, 78, () => 0.65, "coffee");
      return fired;
    }
    case 5:
      fan(evolved ? 2 : 1, 0.28, 0, evolved ? 0.85 : 1);
      break;
    case 7:
      return area(p, 152 + rank * 8, (e) =>
        forward(e) >= 0 ? (evolved ? 1.35 : 1) : evolved ? 1 : 0,
      );
    case 8: {
      const fired = area(p, 86 + rank * 8 + (evolved ? 48 : 0), () =>
        p.walking ? 1.4 : 1,
      );
      if (evolved && p.walking && fired) area(p, 118, () => 0.55);
      return fired;
    }
    case 9:
      mark(evolved ? 6 : 3, (_, i) => (evolved && i === 0 ? 2 : 1));
      return true;
    case 10:
      return beam(475 + rank * 35, evolved ? 94 : 52, false);
    case 11:
      return area(p, 180 + rank * 12, (e, d) =>
        !evolved && forward(e) < d * 0.5
          ? 0
          : d >= 120
            ? evolved
              ? 2
              : 1.6
            : 1,
      );
    case 12: {
      const target = extreme(true);
      const fired = area(target, 52 + rank * 7 + (evolved ? 40 : 0));
      if (evolved) area(target, 40, () => 0.65);
      return fired;
    }
    case 13:
    case 14: {
      const lanes =
        k === 13
          ? evolved
            ? [-28, -10, 10, 28]
            : [-10, 10]
          : evolved
            ? [-7, 7]
            : [0];
      for (const lane of lanes)
        shoot(
          a,
          k === 13 ? (evolved ? 8 : rank + 1) : evolved ? 4 : 1,
          evolved ? 0.83 : 1,
          offset(0, lane),
        );
      break;
    }
    case 15: {
      const fired = area(
        p,
        134 + rank * 9 + (evolved ? 55 : 0),
        (_, d) => (d < 80 ? 1.6 : 1),
        "coffee",
      );
      if (fired && evolved) area(p, 95, () => 0.8, "coffee");
      return fired;
    }
    case 16:
    case 27: {
      const radius =
        k === 16
          ? 194 + rank * 14 + (evolved ? 80 : 0)
          : evolved
            ? 1500
            : 315 + rank * 18;
      const fired = area(p, radius, () => (k === 27 && p.frenzy > 0 ? 1.6 : 1));
      if (fired && evolved) area(p, k === 16 ? 153 : 260, () => 0.65);
      return fired;
    }
    case 17: {
      const fired = area(extreme(), 79 + rank * 8);
      if (evolved) area(t, 97, () => 0.8);
      return fired;
    }
    case 18:
      fan(evolved ? 3 : 2, 0.35, evolved ? 1 : 0);
      break;
    case 19:
      return beam(1450, evolved ? 28 : 9, evolved);
    case 21:
      mark(evolved ? 3 : 1, (e) =>
        e.hp <= e.max * (evolved ? 0.5 : 0.3) ? 1.9 : 1,
      );
      return true;
    case 22:
      return area(p, 232 + rank * 14, (e, d) =>
        forward(e) >= 0.34 * d ? (evolved ? 1.5 : 1) : evolved ? 1 : 0,
      );
    case 23: {
      const far = extreme();
      if (evolved) {
        area(t, 82);
        area(far, 82);
      } else
        for (const e of far === t ? [t] : [t, far]) {
          strike(e);
          r.effect(e, "claw", 0.18, "", 25);
        }
      return true;
    }
    case 24: {
      const count = evolved ? 12 : 6;
      for (let i = 0; i < count; i++)
        shoot(a + (i * 2 * Math.PI) / count, evolved ? 3 : 0);
      break;
    }
    case 25: {
      const fired = area(offset(73), 100 + rank * 6 + (evolved ? 35 : 0));
      if (fired && evolved) area(p, 155, () => 0.8);
      return fired;
    }
    case 26:
      fan(evolved ? 5 : 3, 0.4, evolved ? 1 : 0);
      break;
    case 28:
      return area(p, 205 + rank * 9, (e, d) => {
        if (!evolved && forward(e) < 0.6 * d) return 0;
        // 和猫咪保留安全间距，不拉动首领。
        if (d > 108 && e.kind !== 4) {
          const pull = Math.min(evolved ? 48 : 26, d - 108) / d;
          e.x += (p.x - e.x) * pull;
          e.y += (p.y - e.y) * pull;
        }
        return evolved && d <= 118 ? 2 : 1;
      });
    case 29: {
      const fired = area(p, 121 + rank * 10 + (evolved ? 52 : 0), () =>
        p.walking ? 1 : 1.75,
      );
      if (fired && evolved && !p.walking) area(p, 137, () => 0.7);
      return fired;
    }
    default:
      return false;
  }
  // 队列达到上限时，Run.shoot 会拒绝追加投射物。
  return before === undefined || r.shots.length > before;
}
