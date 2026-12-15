import Phaser from "phaser";
import "./style.css";
import "./mobile.css";
import { touchControls } from "./touch.ts";
import { svg } from "./art/draw.ts";
import { catsArt, enemyArt, itemArt, arena } from "./art/assets.ts";
import { Run } from "./game.ts";
import { render, meters } from "./ui.ts";
import { loadBook, record } from "./profile.ts";
const key = "meow.work.v1";
let book = loadBook("{}");
try {
  book = loadBook(localStorage.getItem(key) || "{}");
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(book));
  } catch {}
}
let audio: AudioContext | undefined,
  last = 0;
function tone(name: string) {
  if (book.mute || !audio) return;
  const t = audio.currentTime;
  if (name === "fire" && t - last < 0.12) return;
  if (name === "fire") last = t;
  const f: Record<string, number> = {
    fire: 365,
    hurt: 120,
    coin: 1020,
    roll: 510,
    start: 655,
    won: 880,
  };
  const osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.value = f[name];
  const d = name === "fire" ? 0.07 : name === "won" ? 0.8 : 0.19;
  osc.frequency.exponentialRampToValueAtTime(
    f[name] * (name === "fire" || name === "hurt" ? 0.31 : 1.5),
    t + d,
  );
  gain.gain.value = name === "fire" ? 0.035 : 0.115;
  gain.gain.exponentialRampToValueAtTime(0.0001, t + d);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(t + d);
}
let r = new Run(Math.random, tone, book.config);
const keys = new Set<string>();
let skill = false,
  roll = false,
  rage = false;
const touch = touchControls(
  document.querySelector("#ui")!,
  () => r.active,
  (input) => {
    if (input === "skill") skill = true;
    if (input === "roll") roll = true;
    if (input === "rage") rage = true;
  },
);
function drawUI() {
  touch.reset();
  keys.clear();
  skill = roll = rage = false;
  record(book, r);
  save();
  render(r, book);
}
function resize() {
  touch.reset();
  document.body.style.setProperty(
    "--scale",
    String(Math.min(innerWidth / 1280, innerHeight / 720)),
  );
}
resize();
window.addEventListener("resize", resize);
function action(a: string) {
  try {
    audio ??= new AudioContext();
    void audio.resume();
  } catch {}
  const i = Number(a.match(/\d+$/)?.[0] ?? 0);
  if (a === "menu") record(book, r);
  const config = book.config;
  switch (a) {
    case "start":
    case "setup":
      r.phase = "setup";
      break;
    case "custom":
      r.phase = "custom";
      break;
    case "archive":
      r.phase = "archive";
      break;
    case "endless":
      config.endless = !config.endless;
      break;
    case "play":
    case "retry":
      r = new Run(Math.random, tone, book.config);
      r.begin();
      break;
    case "menu":
      r = new Run(Math.random, tone, book.config);
      break;
    case "help":
      r.phase = "help";
      break;
    case "sound":
      book.mute = !book.mute;
      tone("coin");
      break;
    case "next":
      r.begin();
      break;
    case "pause":
      r.pause();
      break;
    case "refresh":
      r.reroll();
      break;
    default:
      if (a.startsWith("cat")) config.cat = i;
      if (a.startsWith("map")) config.map = i;
      if (a.startsWith("diff")) config.difficulty = i;
      if (a.startsWith("tab")) r.tab = i;
      if (a.startsWith("pick")) r.choose(i);
      if (a.startsWith("sell")) r.sell(i);
      if (a.startsWith("buy")) r.buy(i);
      if (a.startsWith("lock")) {
        const s = r.stock[i];
        if (s) s.lock = !s.lock;
      }
  }
  drawUI();
}
document.addEventListener("input", (ev) => {
  const el = ev.target;
  if (!(el instanceof HTMLInputElement)) return;
  if (el.dataset.alias !== undefined)
    book.config.aliases[Number(el.dataset.alias)] = el.value.slice(0, 8);
  if (el.dataset.line !== undefined)
    book.config.lines[Number(el.dataset.line)] = el.value.slice(0, 16);
  save();
});
document.addEventListener("click", (ev) => {
  const a = (ev.target as Element).closest("button")?.dataset.action;
  if (a) action(a);
});
window.addEventListener("keydown", (e) => {
  if (e.code === "Escape" && !e.repeat && (r.active || r.phase === "pause")) {
    action("pause");
    return;
  }
  if (
    !r.active &&
    e.code === "Escape" &&
    !e.repeat &&
    ["setup", "help", "custom", "archive"].includes(r.phase)
  )
    action("menu");
  if (!r.active) return;
  if (e.code.startsWith("Arrow") || e.code === "Space") e.preventDefault();
  keys.add(e.code);
  if (!e.repeat) {
    if (e.code === "Space") roll = true;
    if (e.code === "KeyE") rage = true;
    if (e.code === "KeyQ") skill = true;
  }
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
function blur() {
  if (r.active) {
    r.pause();
    drawUI();
  }
}
window.addEventListener("blur", blur);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) blur();
});
const down = (a: string, b: string) => Number(keys.has(a) || keys.has(b));
const sources: Record<string, string> = {
  coin: svg(
    '<circle cx="50" cy="50" r="45" fill="#ffd636" stroke-width="7"/><path d="M31 28L50 49L68 28M32 49H68M33 62H67M50 49V76" stroke-width="7"/>',
  ),
  pie: svg(
    '<circle fill="#ffab29" r="44" cx="50" cy="50" stroke="#b93432" stroke-width="9"/><path d="M25 39L57 25M32 63L70 43M53 75L72 65" stroke="#cc592e" stroke-width="7"/>',
  ),
  doc: svg(
    '<path d="M17 4H83V96H17Z" stroke="#c83837" stroke-width="9" fill="#fff"/><path stroke="#d43939" stroke-width="10" d="M50 24V53M50 70V72"/>',
  ),
};
catsArt.forEach((url, i) => (sources["cat" + i] = url));
enemyArt.forEach((url, i) => (sources["e" + i] = url));
itemArt.slice(0, 30).forEach((src, i) => (sources["s" + i] = src));
const loaded: Record<string, HTMLImageElement> = {};
class Office extends Phaser.Scene {
  pool: Phaser.GameObjects.Image[] = [];
  labels: Phaser.GameObjects.Text[] = [];
  idx = 0;
  txt = 0;
  acc = 0;
  g!: Phaser.GameObjects.Graphics;
  background!: Phaser.GameObjects.Image;
  create() {
    for (const [k, img] of Object.entries(loaded))
      this.textures.addImage(k, img);
    for (let j = 0; j < 5; j++) this.textures.addCanvas("office" + j, arena(j));
    this.background = this.add.image(640, 360, "office0");
    this.g = this.add.graphics();
    drawUI();
  }
  image(k: string, x: number, y: number, size: number) {
    const i = this.idx++;
    const s = (this.pool[i] ??= this.add.image(x, y, k));
    return s
      .setTexture(k)
      .setVisible(true)
      .setDepth(i + 2)
      .setPosition(x, y)
      .setDisplaySize(size, k.startsWith("cat") ? size * 0.93 : size)
      .setRotation(0)
      .setFlipX(false)
      .setAlpha(1)
      .clearTint();
  }
  text(x: number, y: number, msg: string, color = "#fff9de", size = 18) {
    const i = this.txt++;
    const t = (this.labels[i] ??= this.add
      .text(0, 0, "", {
        fontFamily: "sans-serif",
        fontStyle: "bold",
        stroke: "#372633",
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(1000));
    if (t.text !== msg) t.setText(msg);
    if (t.style.fontSize !== size + "px") t.setFontSize(size);
    if (t.style.color !== color) t.setColor(color);
    return t.setVisible(true).setPosition(x, y);
  }
  update(_: number, ms: number) {
    if (!r.active) return;
    this.acc += Math.min(ms / 1000, 0.1);
    const dt = 1 / 60;
    while (this.acc >= dt && r.active) {
      r.step(dt, {
        x: down("KeyD", "ArrowRight") - down("KeyA", "ArrowLeft") || touch.x,
        y: down("KeyS", "ArrowDown") - down("KeyW", "ArrowUp") || touch.y,
        roll,
        rage,
        skill,
      });
      this.acc -= dt;
      skill = roll = rage = false;
    }
    if (!r.active) {
      this.acc = 0;
      drawUI();
      return;
    }
    meters(r);
    this.paint();
  }
  paint() {
    const g = this.g.clear(),
      p = r.p,
      t = r.elapsed;
    this.idx = this.txt = 0;
    const tea = r.tea;
    const map = "office" + r.config.map;
    if (this.background.texture.key !== map) this.background.setTexture(map);
    if (t < 2)
      this.text(
        640,
        139,
        `${r.name(r.enemies[0]?.kind ?? 0)}「${r.line(r.enemies[0]?.kind ?? 0)}」`,
        "#fffbd6",
        21,
      );
    const color = r.onBreak ? 0x3ca981 : 0x8b8e96;
    g.fillStyle(color, 0.2)
      .fillCircle(tea.x, tea.y, 67)
      .lineStyle(4, color, 0.85)
      .strokeCircle(tea.x, tea.y, 67);
    this.text(tea.x, tea.y - 14, "✚", "#fffdd6", 30);
    this.text(
      tea.x,
      tea.y + 21,
      r.onBreak ? r.breakLabel : "领导巡视",
      "#fffdd6",
      17,
    );
    for (const c of r.coins)
      this.image("coin", c.x, c.y + 2 * Math.sin(t * 5 + c.x), 23);
    for (const z of r.zones) {
      g.fillStyle(0xf05548, 0.2)
        .fillCircle(z.x, z.y, z.r)
        .fillStyle(0xd93236, 0.36)
        .fillCircle(z.x, z.y, z.r * (1 - z.life / z.duration));
      g.lineStyle(3, 0xd73d3d);
      for (let j = 0; j < 24; j++)
        g.beginPath()
          .arc(z.x, z.y, z.r, (j * Math.PI) / 12, ((j + 0.62) * Math.PI) / 12)
          .strokePath();
      this.text(z.x, z.y, z.label + "！");
    }
    for (const e of r.enemies) {
      const boss = e.r > 25,
        w = boss ? (e.kind === 4 ? 120 : 96) : 61;
      g.fillStyle(0x342435, 0.17).fillEllipse(
        e.x,
        e.y + w * 0.37,
        w * 0.79,
        w * 0.24,
      );
      if ((e.dx || e.dy) && e.cd > 0) {
        g.lineStyle(12, 0xf45448, 0.45).lineBetween(
          e.x,
          e.y,
          e.x + e.dx * 210,
          e.y + e.dy * 210,
        );
        this.text(e.x, e.y - 42, "!", "#ff7868", 27);
      }
      if (boss) {
        this.text(
          e.x,
          e.y - 75,
          e.kind === 4 && e.cd < 0.6
            ? "注意飞饼！"
            : r.name(e.kind) +
                (e.kind === 4
                  ? " · " + ["", "画饼", "降本", "开会"][r.bossPhase]
                  : ""),
          "#ffdb61",
          21,
        );
        if (e.cd < 0.6)
          g.lineStyle(4, 0xff503a, 0.8).strokeCircle(e.x, e.y, 72);
      }
      const s = this.image(
        "e" + e.kind,
        e.x,
        e.y + Math.sin(t * 10 + e.id) * 2,
        w,
      ).setRotation(Math.sin(t * 9 + e.id) * 0.07);
      if (e.flash > 0) s.setAlpha(0.46);
      if (e.hp < e.max) {
        g.fillStyle(0x382637)
          .fillRoundedRect(e.x - w * 0.36, e.y - w * 0.53, w * 0.72, 6, 3)
          .fillStyle(0xf55b4e)
          .fillRoundedRect(
            e.x - w * 0.36 + 1,
            e.y - w * 0.53 + 1,
            ((w * 0.72 - 2) * e.hp) / e.max,
            4,
            2,
          );
      }
    }
    g.fillStyle(0x362635, 0.23)
      .fillEllipse(p.x, p.y + 28, 67, 18)
      .lineStyle(4, p.frenzy ? 0xff6139 : 0xfffeea)
      .strokeEllipse(p.x, p.y + 26, 74, 21);
    if (p.frenzy)
      g.lineStyle(5, 0xff603a, 0.8).strokeCircle(
        p.x,
        p.y,
        50 + Math.sin(t * 16) * 5,
      );
    this.image(
      "cat" + r.config.cat,
      p.x,
      p.y + (p.walking ? Math.sin(t * 17) * 3 : Math.sin(t * 4)),
      88,
    )
      .setFlipX(Math.cos(p.face) > 0)
      .setRotation(p.roll ? p.roll * 39 : 0)
      .setAlpha(p.immune && Math.sin(t * 32) > 0 ? 0.54 : 1);
    if (p.shield || p.buff)
      g.lineStyle(4, 0x56a6ed, 0.85).strokeCircle(p.x, p.y, 48);
    r.bag.forEach((item, i) => {
      const a = t * 1.7 + (i * 2 * Math.PI) / r.bag.length,
        x = p.x + Math.cos(a) * 57,
        y = p.y + Math.sin(a) * 48;
      if (r.evolved(item.id)) g.fillStyle(0xffd525, 0.8).fillCircle(x, y, 16);
      this.image("s" + item.id, x, y, item.cd < 0.1 ? 30 : 24).setRotation(
        0.25 * Math.sin(a),
      );
    });
    for (const s of r.shots)
      this.image(
        s.kind === -1 ? "doc" : s.kind === -2 ? "pie" : "s" + s.kind,
        s.x,
        s.y,
        s.kind < 0 ? 33 : 25,
      ).setRotation(s.kind === 5 ? s.angle + Math.PI : t * 7);
    for (const f of r.fx) {
      const a = f.life / f.duration;
      if (f.text)
        this.text(
          f.x,
          f.y - 26 - 32 * (1 - a),
          f.text,
          f.kind === "hurt"
            ? "#ff806b"
            : f.kind === "crit"
              ? "#ffde45"
              : "#fff",
          f.kind === "hit" ? 17 : 23,
        );
      else {
        g.lineStyle(
          5,
          f.kind === "danger"
            ? 0xe74844
            : f.kind === "coffee"
              ? 0xa05740
              : 0xffffff,
          a,
        ).strokeCircle(f.x, f.y, f.r * (1 - a * 0.55));
        if (f.kind === "pop") {
          this.image("doc", f.x + 30 * (1 - a), f.y - 25 * (1 - a), 16)
            .setAlpha(a)
            .setRotation(6 * a);
        }
        if (f.kind === "pop")
          for (let j = 0; j < 6; j++)
            g.fillStyle(0xffb62e, a).fillCircle(
              f.x + Math.sin(j) * 30 * (1 - a),
              f.y + Math.cos(j) * 30 * (1 - a),
              4,
            );
      }
    }
    for (let i = this.idx; i < this.pool.length; i++)
      this.pool[i].setVisible(false);
    for (let i = this.txt; i < this.labels.length; i++)
      this.labels[i].setVisible(false);
  }
}
// Software WebGL can be slower than Canvas for this sprite-only scene.
function renderer() {
  const gl = document
    .createElement("canvas")
    .getContext("webgl", { failIfMajorPerformanceCaveat: true });
  if (!gl) return Phaser.CANVAS;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|software|softpipe/i.test(name)
    ? Phaser.CANVAS
    : Phaser.AUTO;
}
Promise.all(
  Object.entries(sources).map(async ([k, src]) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    loaded[k] = img;
  }),
)
  .then(
    () =>
      new Phaser.Game({
        type: renderer(),
        width: 1280,
        height: 720,
        parent: "game",
        scene: Office,
        backgroundColor: "#d6dfde",
        banner: false,
        audio: { noAudio: true },
        input: { keyboard: false, mouse: false, touch: false },
      }),
  )
  .catch((e) => {
    console.error(e);
    document.querySelector("#ui")!.textContent =
      "插画载入失败，请重新打开游戏。";
  });
