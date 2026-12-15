import { Run, gear, benefits, products, waves } from "./game.ts";
import cat from "./art/cat.svg";
import { catsArt, itemArt, enemyArt, arena } from "./art/assets.ts";
import { cats, maps, names, tactics, quotes, difficulties } from "./content.ts";
import { recipes } from "./equipment.ts";
import { achievements, type Book as RecordBook } from "./profile.ts";
import { icons, svg } from "./art/draw.ts";
const ui = document.querySelector<HTMLElement>("#ui")!;
const icon = (id: number) => `<img src="${itemArt[id]}" alt="">`;
const button = (a: string, text: string, style = "", off = false) =>
  `<button class="${style}" data-action="${a}" ${off ? "disabled" : ""}>${text}</button>`;
const paper = svg(
  '<path fill="#fff9e2" d="M14 4H62L86 28V95H14Z"/><path fill="#edd29e" d="M62 4V28H86Z"/><path d="M29 41H70M29 54H60M29 67H50" stroke="#aa9586"/>',
);
const sparkle = svg(
  '<path fill="#fffbe5" d="M50 3Q55 44 91 50Q55 57 50 97Q44 56 9 50Q44 44 50 3Z"/>',
);
const speaker = (mute: boolean) =>
  `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10H9L15 5V23L9 18H4Z" fill="currentColor"/><path d="${mute ? "M19 11L25 17M25 11L19 17" : "M19 10Q23 14 19 18M23 6Q30 14 23 22"}"/></svg>`;

function cover(b: RecordBook) {
  return `<section class="cover"><div class="burst"></div><div class="dots"></div><div class="sky">${[95, 165, 130, 90, 80, 180, 245, 194, 120, 175, 235, 140, 190, 290].map((h) => `<i style="height:${h}px"></i>`).join("")}</div><div class="floor"></div>
 <div class="brand">${icon(1)} 喵了个咪科技 <em>MEOW INC.</em></div>${button("sound", speaker(b.mute) + (b.mute ? "音效关" : "音效开"), "sound")}
 <div class="streaks"></div><div class="shadow"></div><img class="hero" src="${cat}" alt="橘猫戴着工牌飞奔下班">
 ${[
   [paper, 668, 195, 92, -25],
   [paper, 1110, 438, 100, 22],
   [paper, 584, 430, 64, 27],
   [icons[4], 1140, 200, 82, 30],
   [sparkle, 776, 93, 61, -5],
   [sparkle, 672, 355, 43, 0],
   [sparkle, 1180, 342, 42, 5],
   [sparkle, 520, 114, 44, 8],
 ]
   .map(
     ([src, x, y, w, r]) =>
       `<img class="float" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)" src="${src}" alt="">`,
   )
   .join("")}
 <div class="logo"><div class="subtitle">NO OVERTIME, MEOW!</div><h1 data-title="猫不加班">猫不加班</h1><span>!</span></div>
 <div class="tag">上班是为了买猫粮，下班才是猫生。</div>
 <div class="actions">${button("start", icon(1) + " 打卡上班 <b>➜</b>", "primary play")}${button("help", "<b>?</b> 员工手册", "manual")}</div>
 <div class="links">${button("archive", "成就与图鉴")}${button("custom", "同事通讯录")}</div><div class="foot"><span>最高纪录　${b.best ? `第 ${b.best} 波` : "尚未打卡"}　　 准时下班　${b.wins} 次</span><span>无尽纪录　${b.endlessBest} 波　 /　V 1.0.0</span></div></section>`;
}
const controls = `<div class="guide"><p class="touch-guide">手机：左侧摇杆走位，右侧点按翻滚、技能或发疯；顶部可暂停。横屏战斗视野更大。</p><p><kbd>WASD</kbd> 或 <kbd>方向键</kbd> 走位，装备自动攻击。捡工资涨经验，波末自动收取余款。</p><p><kbd>空格</kbd> 翻滚躲避　 <kbd>E</kbd> 满怨气发疯 6 秒　 <kbd>Esc</kbd> 暂停</p><p>在绿色茶水间回血。避开红色区域、卷王的冲刺和需求单。每波结束用工资买装备，同名升阶，最多带 5 件。</p><p><kbd>Q</kbd> 专属技能。三级装备搭配指定福利自动进化。第 6、12、18 波击退领导过关，无尽模式跨日继续。</p></div>`;
const panel = (title: string, body: string, extra = "") =>
  `<section class="veil"><article class="panel ${extra}"><h2>${title}</h2>${body}</article></section>`;
function shop(r: Run) {
  return panel(
    "员工福利商城",
    `<div class="wallet">工资　¥ ${r.money}</div><div class="row">${r.stock
      .map((s, i) => {
        if (!s) return '<div class="card empty">已领取</div>';
        const id = s.id,
          [title, desc, cost] = products[id],
          g = r.bag.find((g) => g.id === id);
        return `<div class="card ${id >= gear.length ? "perk" : ""}"><small>${id >= gear.length ? "即时福利" : g ? `升阶 Lv.${g.rank} → ${Math.min(3, g.rank + 1)}` : "自动装备"}</small>${icon(id)}<strong>${title}</strong><p>${desc}</p><small class="hint">${id < gear.length ? (r.perks[recipes[id].perk] ? "配方已备 · " : "搭配 ") + benefits[recipes[id].perk][0] : r.bag.some((g) => recipes[g.id].perk === id - gear.length) ? "背包装备的进化材料" : "本局生效"}</small>${button("buy" + i, r.available(id) || `购买　¥ ${cost}`, "gold", !!r.available(id))}${button("lock" + i, s.lock ? "已锁定 · 解锁" : "锁定商品", s.lock ? "locked" : "link")}</div>`;
      })
      .join("")}</div>
 <div class="inventory"><b>装备 ${r.bag.length}/5</b>${r.bag.map((g, i) => button("sell" + i, `${icon(g.id)}<span>${r.evolved(g.id) ? recipes[g.id].name + " ★" : gear[g.id][0] + " " + g.rank + "级"}<br>回收 +${r.resale(i)}</span>`, "item", r.bag.length === 1)).join("")}</div><div class="stats">${r.stat}</div>
 <div class="row ends">${button("refresh", "刷新　¥ 6", "", r.money < 6 || r.stock.every((s) => s?.lock))}<span>下一波　${waves[(r.stage + 1) % 18][0]} · ${waves[(r.stage + 1) % 18][1]}</span>${button("next", "继续上班 →", "primary")}</div>`,
    "store",
  );
}
function hud(r: Run) {
  return `<div class="hud"><div class="status"><img src="${catsArt[r.config.cat]}" alt=""><div><div class="meter"><i id="hp"></i><b id="health"></b></div><div class="meter fury"><i id="rage"></i><b id="anger"></b></div></div></div>
 <div class="clock"><small>第 ${r.wave + 1} / ${r.config.endless ? "∞" : 18} 波　${waves[r.stage][0]} · ${waves[r.stage][1]}</small><strong id="time"></strong></div><div class="cash"><span id="money"></span><button data-action="pause" aria-label="暂停">Ⅱ</button></div>
 <div class="belt">${Array.from({ length: 5 }, (_, i) => {
   const g = r.bag[i];
   return `<div>${g ? icon(g.id) + `<b>${r.evolved(g.id) ? "★" : g.rank}</b>` : "＋"}</div>`;
 }).join("")}</div>
 <div class="level"><b id="level"></b><div class="meter"><i id="xp"></i></div></div><div class="keys"><span id="skill"></span><span id="roll"></span><span id="frenzy"></span></div>
 <div class="touch-stick" aria-hidden="true"><span>移动</span><i></i></div>
 <div class="touch-actions" role="group" aria-label="触屏技能"><button data-touch="roll">翻滚<b id="touch-roll"></b></button><button data-touch="skill">技能<b id="touch-skill"></b></button><button data-touch="rage">发疯<b id="touch-rage"></b></button></div></div>`;
}
export function meters(r: Run) {
  const p = r.p;
  const set = (id: string, t: string) => {
    const el = document.getElementById(id)!;
    if (el.textContent !== t) el.textContent = t;
  };
  const fill = (id: string, n: number) =>
    (document.getElementById(id)!.style.width = `${n * 100}%`);
  fill("hp", p.hp / p.max);
  fill("rage", p.rage / 100);
  fill("xp", r.xp / r.need);
  set(
    "health",
    `精神 ${Math.ceil(p.hp)} / ${p.max}${p.shield ? "　盾 " + p.shield : ""}`,
  );
  set("anger", `怨气　${p.rage} / 100`);
  set("money", `工资 ¥ ${r.money}`);
  set(
    "time",
    r.boss && !waves[r.stage][2]
      ? `${r.name(r.boss.kind)} ${Math.ceil((r.boss.hp / r.boss.max) * 100)}%`
      : `00:${String(Math.ceil(r.time)).padStart(2, "0")}`,
  );
  set(
    "level",
    `Lv.${r.level}　经验 ${r.xp}/${r.need}${r.pending ? "　待升级 ×" + r.pending : ""}`,
  );
  set(
    "skill",
    `Q · ${p.skill ? Math.ceil(p.skill) + "s" : cats[r.config.cat].skill.split(" ")[0]}`,
  );
  set("roll", `空格 · ${p.cool ? p.cool.toFixed(1) + "s" : "翻滚"}`);
  set(
    "frenzy",
    p.frenzy
      ? `发疯 ${p.frenzy.toFixed(1)}s`
      : p.rage === 100
        ? "按 E 发疯！"
        : "E · 发疯",
  );
  set("touch-roll", p.cool ? `${p.cool.toFixed(1)}s` : "就绪");
  set("touch-skill", p.skill ? `${Math.ceil(p.skill)}s` : "就绪");
  set(
    "touch-rage",
    p.frenzy
      ? `${p.frenzy.toFixed(1)}s`
      : p.rage === 100
        ? "就绪"
        : `${p.rage}%`,
  );
  document
    .querySelector('[data-touch="rage"]')!
    .classList.toggle("charged", p.rage === 100);
  document
    .querySelector(".keys")!
    .classList.toggle("ready", p.rage === 100 || p.frenzy > 0);
}
export function render(r: Run, b: RecordBook) {
  const phase = r.phase;
  const scroller = ".sheet, .veil";
  const scroll =
    ui.dataset.phase === phase ? ui.querySelector(scroller)?.scrollTop : 0;
  ui.dataset.phase = phase;
  ui.parentElement!.dataset.screen = phase;
  switch (phase) {
    case "setup":
      ui.innerHTML = setup(b);
      break;
    case "archive":
      ui.innerHTML = archive(r, b);
      break;
    case "custom":
      ui.innerHTML = custom(b);
      break;
    case "menu":
      ui.innerHTML = cover(b);
      break;
    case "battle":
      ui.innerHTML = hud(r);
      meters(r);
      break;
    case "pause":
    case "help": {
      const pause = phase === "pause";
      ui.innerHTML = panel(
        pause ? "带薪休息" : "员工手册",
        (pause
          ? `<p>${cats[r.config.cat].name} · ${cats[r.config.cat].skill}</p><div class="stats">${r.stat}</div>`
          : "") +
          controls +
          `<div class="row">${button("sound", speaker(b.mute) + (b.mute ? "音效关" : "音效开"))}${button("menu", "返回标题")}${button(pause ? "pause" : "start", pause ? "继续上班" : "打卡上班", "primary")}</div>`,
      );
      break;
    }
    case "upgrade":
      ui.innerHTML = panel(
        "职场进化",
        `<p>选择一项本局强化　·　还可选 ${r.pending} 次</p><div class="row">${r.choices.map((id, i) => button("pick" + i, `<small>能力提升 0${i + 1}</small>${icon(gear.length + id)}<strong>${benefits[id][0]}</strong><p>${benefits[id][1]}</p>`, "card")).join("")}</div><div class="stats">${r.stat}</div>`,
      );
      break;
    case "event":
      ui.innerHTML = panel(
        r.event.title,
        `<p>${r.event.desc}</p><div class="row">${r.event.options.map((o, i) => button("pick" + i, o, i ? "gold" : "")).join("")}</div>`,
      );
      break;
    case "shop":
      ui.innerHTML = shop(r);
      break;
    default: {
      const won = phase === "won";
      ui.innerHTML = panel(
        won ? "准时下班！" : "被迫加班了…",
        `<img width="144" src="${catsArt[r.config.cat]}" alt=""><p>${won ? "18:00 打卡成功，今晚的猫罐头归你了！" : `最后一次精神内耗来自「${escapeHTML(r.reason)}」`}</p><div class="stats">第 ${r.wave + 1} 波　　击退 ${r.kills} 人　　工资收入 ¥ ${r.income}</div><p class="awards">${r.newAwards.length ? "新成就　" + r.newAwards.join(" · ") : "本局完成 " + r.evolutions.size + " 种进化"}</p><div class="row">${button("menu", "返回标题")}${button("retry", won ? "明天再来" : "重新上班", "primary")}</div>`,
      );
    }
  }
  if (scroll) ui.querySelector(scroller)?.scrollTo(0, scroll);
}
function escapeHTML(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
const previews: string[] = [];
function preview(i: number) {
  if (!previews[i]) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 144;
    c.getContext("2d")!.drawImage(arena(i), 0, 0, 256, 144);
    previews[i] = c.toDataURL();
  }
  return previews[i];
}
function page(title: string, subtitle: string, body: string) {
  return `<section class="sheet"><header>${button("menu", "← 返回")}<h2>${title}</h2><small>${subtitle}</small></header>${body}</section>`;
}
function setup(b: RecordBook) {
  const c = b.config,
    a = cats[c.cat];
  return page(
    "今日排班",
    "MEOW INC.　/　人事部",
    `<div class="roster"><aside><div class="clip"></div><div class="tagline">EMPLOYEE　#${String(c.cat + 1).padStart(3, "0")}</div><img alt="${a.name}" src="${catsArt[c.cat]}"><h3>${a.name}　<small>${a.job}</small></h3><p>${a.desc}</p><div class="starter">${icon(a.gear)}初始装备 · ${gear[a.gear][0]}</div><p class="ability">Q　${a.skill}</p></aside>
 <section><div class="label">01　选一只打工猫</div><div class="catgrid">${cats.map((v, i) => button("cat" + i, `<img src="${catsArt[i]}" alt="">${v.name}`, c.cat === i ? "chosen" : "")).join("")}</div>
 <div class="label">02　工作地点 <small>${maps[c.map].desc}</small></div><div class="mapgrid">${maps.map((m, i) => button("map" + i, `<img src="${preview(i)}" alt="">${m.name}`, c.map === i ? "chosen" : "")).join("")}</div>
 <div class="label">03　工作强度</div><div class="difficulty">${difficulties.map((d, i) => button("diff" + i, d, c.difficulty === i ? "chosen" : "")).join("")}</div></section></div>
 <footer>${button("endless", c.endless ? "✓　无尽模式" : "○　无尽模式", c.endless ? "chosen" : "")}<span>${c.endless ? "击退饼总后进入下一天，难度递增" : "09:00 — 18:00　共 18 波，击退饼总即可下班"}</span>${button("play", "确认打卡　➜", "primary")}</footer>`,
  );
}
function archive(r: Run, b: RecordBook) {
  const tab = r.tab;
  const rows =
    tab === 0
      ? achievements.map(
          ([name, info], i) =>
            [name, info, "", b.achieved.includes(i)] as const,
        )
      : tab === 1
        ? gear.map(
            ([name, info], i) =>
              [name, info, itemArt[i], b.found.includes(i)] as const,
          )
        : tab === 2
          ? recipes.map(
              (a, i) =>
                [
                  a.name,
                  `${gear[i][0]} Ⅲ + ${benefits[a.perk][0]}<br>${a.desc}`,
                  itemArt[i],
                  b.evolved.includes(i),
                ] as const,
            )
          : tab === 3
            ? benefits.map(
                ([name, desc], i) =>
                  [
                    name,
                    desc,
                    itemArt[i + gear.length],
                    b.found.includes(i + gear.length),
                  ] as const,
              )
            : names.map(
                (name, i) =>
                  [
                    escapeHTML(r.name(i)),
                    tactics[i],
                    enemyArt[i],
                    b.seen.includes(i),
                  ] as const,
              );
  return page(
    "员工档案",
    `累计击退 ${b.kills} 人　/　准时下班 ${b.wins} 次`,
    `<nav>${["成就", "装备", "进化配方", "福利", "同事"].map((name, i) => button("tab" + i, name, i === tab ? "chosen" : "")).join("")}<span>已记录 ${rows.filter((a) => a[3]).length} / ${rows.length}</span></nav><div class="records">${rows.map(([name, info, src, found], i) => `<div class="entry ${found ? "owned" : ""}">${src ? `<img src="${src}" alt="">` : `<b>${String(i + 1).padStart(2, "0")}</b>`}<div><strong>${name}</strong><p>${info}</p></div>${found ? "<mark>✓</mark>" : ""}</div>`).join("")}</div>`,
  );
}
function custom(b: RecordBook) {
  return page(
    "同事通讯录",
    "自动保存在此浏览器 · 留空恢复默认",
    `<div class="directory">${names.map((name, i) => `<label><img alt="" src="${enemyArt[i]}"><strong>${name}</strong><input data-alias="${i}" aria-label="${name}昵称" maxlength="8" value="${escapeHTML(b.config.aliases[i])}" placeholder="${name}"><input data-line="${i}" aria-label="${name}口头禅" maxlength="16" value="${escapeHTML(b.config.lines[i])}" placeholder="${quotes[i]}"></label>`).join("")}</div>`,
  );
}
