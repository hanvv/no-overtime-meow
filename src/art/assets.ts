import cat from "./cat.svg?raw";
import { colleague, icons, ink, svg } from "./draw.ts";

const path = (d: string, fill = "none", width = 4) =>
  `<path d="${d}" fill="${fill}" stroke-width="${width}"/>`;
const circle = (cx: number, cy: number, r: number, fill: string, width = 4) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke-width="${width}"/>`;
const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  r = 5,
  width = 4,
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" stroke-width="${width}"/>`;
const group = (transform: string, s: string) =>
  `<g transform="${transform}">${s}</g>`;
const yellow = "#ffcd46",
  red = "#ff6459",
  blue = "#68bee7",
  mint = "#79d8b8",
  white = "#fffbea",
  purple = "#ae92ed";
const url = (source: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`;
const star = (x: number, y: number, size: number, color = yellow) =>
  group(
    `translate(${x} ${y}) scale(${size})`,
    path("M0-24L7-9L24-8L12 5L15 22L0 14L-15 22L-12 5L-24-8L-7-9Z", color, 5),
  );
const bow = (x: number, y: number, color: string) =>
  group(
    `translate(${x} ${y}) rotate(-14)`,
    path("M0 0Q-66-68-57 0Q-64 59 0 0Q63 58 58 0Q62-65 0 0Z", color, 8) +
      circle(0, 0, 16, yellow, 6),
  );
const glasses = (color: string) =>
  circle(142, 183, 48, color, 8) +
  circle(295, 183, 48, color, 8) +
  path("M190 177Q218 164 247 177M95 174L68 161M343 174L374 158", "none", 9);
// Coat, stripe, muzzle, eyes, scarf, custom pattern below the eyes, headwear.
const cats = [
  ["#ff9f32", "#d75824", "#fff6df", "#2e2128", "#fe4938", "", ""],
  [
    "#434154",
    "#514f68",
    "#6c647d",
    "#fed969",
    "#58e6d6",
    "",
    glasses("#6ee6ff24") +
      path("M66 187C42 12 387 5 392 180", "none", 14) +
      rect(46, 155, 41, 85, "#66dacc", 19, 9) +
      rect(363, 149, 43, 85, "#66dacc", 19, 9),
  ],
  [
    "#fffdf5",
    "#fffdf5",
    "#fffdf5",
    "#2e2128",
    "#7d69e8",
    path(
      "M82 158Q82 43 102 32Q170 61 181 83Q244 146 167 209Q106 197 57 221Q55 183 82 158M324 86Q377 109 372 155Q347 180 303 145Q271 103 324 86",
      "#454153",
      0,
    ),
    path("M165 80Q229-28 315 64L327 93L170 108Z", yellow, 8) +
      path("M145 99L328 83Q338 99 320 106L152 119Z", "#ff9136", 7) +
      star(232, 67, 0.76, white),
  ],
  [
    "#aa8f86",
    "#aa8f86",
    "#fff9ec",
    "#297ba2",
    "#e892cb",
    path("M179 80Q220 67 267 77L245 147L279 213H159L199 144Z", "#fff9ec", 0),
    bow(320, 91, "#fc92af"),
  ],
  [
    "#ad8864",
    "#5e4337",
    "#ffeacc",
    "#443d32",
    "#389c92",
    "",
    path("M113 135Q120 68 217 58Q305 48 334 127L236 116Z", "#46618c", 9) +
      path(
        "M109 139Q161 119 284 129L325 136Q315 155 222 145L115 150Z",
        "#32405c",
        7,
      ) +
      star(222, 94, 1),
  ],
  [
    "#f4d4aa",
    "#f4d4aa",
    "#d5ac94",
    "#77d1ff",
    "#c43a67",
    path(
      "M82 135L93 34Q121 31 169 86Q98 82 82 135M286 76Q346 32 368 42L373 131Q332 75 286 76M84 183Q114 106 177 134L219 149L273 126Q356 118 355 186Q351 234 254 229Q227 249 182 227Q98 232 84 183",
      "#705353",
      0,
    ),
    bow(358, 127, "#e96461"),
  ],
  [
    "#8d9cb7",
    "#7688a3",
    "#c9d5de",
    "#ffb739",
    "#6b58ad",
    "",
    circle(294, 185, 47, "#fff7b932", 9) +
      path("M338 191Q410 213 353 275", "none", 6) +
      path("M136 99L152 13H273L290 91Z", "#493f5b", 8) +
      path("M144 60H282V91H144Z", "#f7bf46", 7) +
      rect(108, 82, 211, 26, "#554866", 13, 8),
  ],
  [
    "#7e5a4e",
    "#4d3839",
    "#ffdcaf",
    "#83ce9f",
    "#fba332",
    path(
      "M61 188L12 162L37 218L13 240L62 251L44 279L125 260M373 186L424 161L399 214L442 232L390 253L413 275L343 260",
      "#a9836b",
      7,
    ),
    path("M152 110L143 41L193 67L220 22L249 65L304 39L282 107Z", yellow, 8) +
      path("M207 74L221 61L234 75L221 92Z", red, 5),
  ],
  [
    "#e4aa9d",
    "#e4aa9d",
    "#f4cbbb",
    "#4c7d63",
    "#654f8d",
    path("M179 105Q213 115 261 99M184 123Q215 134 253 118", "#e4aa9d", 5),
    circle(91, 147, 15, yellow, 6) +
      path(
        "M92 177Q143 158 197 180Q232 164 246 180Q282 153 340 169L324 208Q278 242 246 189L196 191Q164 242 116 218Z",
        "#373244e8",
        8,
      ) +
      path("M134 182L119 201M158 182L140 209M294 173L279 194", "none", 7),
  ],
  [
    "#fff7e7",
    "#fff7e7",
    "#fff7e7",
    "#2e2128",
    "#50ac98",
    path(
      "M82 158Q82 36 100 33Q141 43 177 80Q214 73 201 133Q175 173 123 164Q88 189 62 186Z",
      "#ff9d36",
      0,
    ) +
      path(
        "M237 77L270 79Q348 28 368 44L373 147Q316 123 278 166Q245 158 237 77",
        "#50424a",
        0,
      ),
    path(
      "M158 105Q101 52 203 36Q196 11 221 6L233 30Q316 21 328 79L308 100Z",
      "#e9544e",
      8,
    ) + star(254, 68, 0.81),
  ],
];
export const catsArt: string[] = cats.map(
  ([coat, stripe, muzzle, eyes, scarf, pattern, hat], i) => {
    const palette: Record<string, string> = {
      "#ff9f32": coat,
      "#d75824": stripe,
      "#d86124": stripe,
      "#fff6df": muzzle,
      "#fff3d5": muzzle,
      "#fff2cc": muzzle,
      "#2e2128": eyes,
      "#fe4938": scarf,
      "#fa5240": scarf,
    };
    const source = cat
      .replace(/#[\da-f]{6}/g, (c) => palette[c] ?? c)
      .replace(/<!--.*?-->/g, "")
      .replace(
        'width="560" height="520"',
        i === 0 ? 'width="560" height="520"' : 'width="336" height="312"',
      )
      .replace('<path d="M89 144', pattern + '<path d="M89 144')
      .replace(
        '<path fill="none" d="M74 214',
        hat + '<path fill="none" d="M74 214',
      );
    return url(source);
  },
);
// Equipment uses a common 100-unit grid, also reused for character props.
const stroke = (d: string, color = ink, w = 4) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const outlines = [
  path("M48 33Q13 8 55 6Q94 0 87 21") +
    rect(22, 20, 57, 74, blue, 28) +
    path("M22 52H79M50 20V52") +
    rect(45, 30, 10, 16, white),
  path("M8 76V20H39L48 30H86V76Z", "#e48844") +
    rect(15, 31, 62, 38, white) +
    path("M8 82L19 43H95L81 82Z", yellow) +
    stroke("M26 54H70", white),
  rect(25, 6, 50, 47, purple, 13) +
    path("M50 68V83M22 88L50 82L78 88M15 41L19 63H80L86 41", "none", 7) +
    rect(17, 54, 66, 17, "#9783dc", 8) +
    circle(23, 90, 6, ink) +
    circle(78, 90, 6, ink),
  rect(15, 6, 70, 88, mint, 10) +
    rect(25, 15, 50, 22, white) +
    stroke("M29 51H75M29 67H75M29 82H56", ink, 7).replace(
      "<path ",
      '<path stroke-dasharray="4 15" ',
    ) +
    rect(63, 64, 11, 22, red),
  path("M28 60L23 79M69 60L76 79", "none", 7) +
    rect(7, 23, 86, 49, "#bfcbdc", 10) +
    circle(65, 47, 21, "#415177") +
    circle(65, 47, 13, blue) +
    circle(61, 43, 4, white, 0) +
    path("M17 39H33M17 49H33M17 59H27"),
  path("M14 86L55 16Q85-6 81 44", "none", 6) +
    path("M8 91L28 57L39 65L18 97Z", red) +
    path("M81 36Q42 45 70 86L81 60L87 82Q101 46 81 36Z", mint),
  path("M35 61Q42 41 31 30C14 0 86 0 69 30Q58 41 65 61Z", red) +
    rect(12, 55, 76, 22, "#ba714c") +
    rect(8, 74, 84, 12, purple) +
    stroke("M41 21L47 18", white, 5),
  path("M5 43L94 8L69 89L43 68L26 83V55Z", white) +
    path("M26 83L26 55L94 8L43 68Z", blue) +
    path("M43 68L26 55"),
  path("M12 63L85 73L88 83H7Z", red) +
    path("M10 67L14 35L87 39L85 51L24 49V67Z", "#b9cbda") +
    path("M9 47L7 20Q30 4 93 30L91 46Z", red) +
    circle(22, 32, 5, yellow),
  rect(7, 24, 86, 56, "#7dbfc8", 14) +
    rect(14, 30, 72, 34, "#edd4a6", 9) +
    path("M23 45H25M35 54H37M46 44H48M60 50H62") +
    group(
      "rotate(25 72 40)",
      path("M72 40V6", "none", 7) +
        rect(59, 34, 27, 34, red) +
        path("M68 43V57M77 43V57"),
    ),
  circle(50, 15, 10, white) +
    circle(50, 53, 38, yellow) +
    path("M14 44H86M50 69V90", "none", 6) +
    circle(50, 66, 7, ink) +
    stroke("M28 34L34 29", white, 5),
  path("M7 26L49 7L93 26V74L50 95L7 74Z", "#dba265") +
    path("M7 26L50 46L93 26L49 7Z", "#ffcc87") +
    path("M50 46V94") +
    path("M27 17L68 37V56L79 51V32L39 12Z", "#fff1bf", 3) +
    path("M17 48L38 58V73L17 64Z", white, 2),
  path("M8 56L65 28L91 54L83 82H13Z", "#e79a5d") +
    path("M5 53L80 36L93 67L70 62L53 77L36 61L9 66Z", mint) +
    path("M6 52L69 27L95 49L62 69L47 55Z", red) +
    path("M8 39L62 10L92 38L87 52H11Z", "#ffe2a5") +
    path("M27 38L30 37M48 29L51 28M64 37L67 36"),
  group(
    "rotate(40 50 50)",
    rect(39, 22, 22, 68, "#697f9a") +
      rect(40, 15, 20, 14, red) +
      circle(50, 44, 5, red, 2) +
      path("M41 75H59"),
  ) + star(83, 14, 0.47, red),
  stroke(
    "M39 65L66 38Q76 24 62 24L23 63C2 86 32 100 50 82L87 45C108 17 71-8 51 12L12 52",
    ink,
    12,
  ) +
    stroke(
      "M39 65L66 38Q76 24 62 24L23 63C2 86 32 100 50 82L87 45C108 17 71-8 51 12L12 52",
      blue,
      5,
    ),
  path("M26 6L49 35L74 6", "none", 9) +
    rect(11, 27, 78, 62, white) +
    rect(11, 27, 78, 16, blue) +
    circle(33, 60, 9, yellow) +
    path("M21 78Q33 61 45 78M55 56H78M55 68H72"),
  path("M43 66L35 85H65L57 66Z", "#75889f") +
    rect(5, 13, 90, 59, "#6684a0") +
    rect(11, 19, 78, 42, "#9ce3f5", 3, 3) +
    stroke("M21 41L33 29M31 48L49 30", white, 4) +
    path("M24 87H76", "none", 7),
  path("M15 41H85L93 84H7Z", red) +
    circle(50, 62, 18, white) +
    circle(50, 62, 7, red) +
    path("M6 34C-2 4 102 4 94 34L91 46H70L66 32H34L30 46H8Z", red),
  path("M8 24Q51-1 92 24L50 94Z", yellow) +
    path("M7 31L3 20Q51-8 97 20L93 31Q52 8 7 31Z", "#e68f48") +
    circle(36, 39, 9, red, 3) +
    circle(63, 36, 8, red, 3) +
    circle(50, 62, 8, red, 3),
  circle(50, 56, 39, "#647590") +
    circle(50, 47, 39, white) +
    path("M13 55Q50 79 87 55") +
    circle(50, 37, 15, "#4b5878") +
    circle(50, 37, 8, mint, 2) +
    path("M39 74H61"),
  path("M43 62L37 84H63L57 62Z", blue) +
    rect(21, 81, 58, 12, blue) +
    circle(50, 40, 35, white) +
    [0, 120, 240]
      .map((d) =>
        group(
          `rotate(${d} 50 40)`,
          path("M50 40Q18 20 48 12Q70 8 50 40Z", mint, 3),
        ),
      )
      .join("") +
    circle(50, 40, 7, yellow, 3),
  path("M29 74L18 90M72 74L82 90", "none", 7) +
    circle(22, 22, 15, red) +
    circle(78, 22, 15, red) +
    circle(50, 50, 37, red) +
    circle(50, 50, 29, white, 3) +
    path("M50 31V50L66 59", "none", 6),
  path("M59 58Q57 2 29 15Q17 20 20 41L25 77", "none", 8) +
    rect(8, 74, 38, 14, "#7786a1") +
    rect(48, 36, 43, 47, blue, 17) +
    circle(74, 76, 13, "#596478") +
    path("M61 50H76M61 58H68"),
  path(
    "M6 77V49Q6 15 23 10L38 20Q51 15 64 20L79 10Q94 20 94 49V77Z",
    "#e59b73",
  ) +
    path("M24 74V56Q50 11 76 56V74Z", "#825859") +
    rect(8, 65, 84, 22, "#ffba91", 10) +
    path("M29 74Q50 84 71 74"),
];
const tools = outlines.map((s) => svg(s));
const badge = [
  path("M50 77L20 47C-1 22 31 6 50 29C69 6 101 22 80 47Z", red),
  path("M54 14L21 54H44L38 83L79 39H56L66 14Z", yellow),
  path("M18 28L50 17L82 28Q82 64 50 82Q18 64 18 28Z", mint) +
    path("M35 47L47 59L66 38"),
  star(50, 49, 1.45),
  circle(50, 50, 31, yellow) +
    path("M35 34L50 49L65 34M50 49V69M34 49H66M37 59H63"),
  path("M17 56Q29 48 25 23Q51 22 52 56L76 47Q91 56 74 69H23Z", blue) +
    path("M19 59H77M41 42L52 39"),
  circle(50, 50, 31, white) +
    circle(50, 50, 19, red) +
    circle(50, 50, 7, white),
  path("M20 72L43 46L58 56L80 24M58 24H80V45", "none", 9),
  path("M50 23V77M23 50H77", "none", 17) + stroke("M50 23V77M23 50H77", red, 9),
  circle(50, 50, 30, white) + path("M50 32V50L67 58"),
];
const perks = Array.from({ length: 80 }, (_, i) => {
  const hue = [
    yellow,
    blue,
    mint,
    "#f8999e",
    purple,
    "#ebb373",
    "#82a0ed",
    "#fc9174",
  ][Math.floor(i / 10)];
  return svg(
    rect(12, 15, 78, 78, hue, 14) +
      rect(7, 8, 78, 78, white, 14) +
      group("translate(6 7) scale(.8)", badge[i % 10]) +
      circle(76, 77, 14, hue, 3) +
      path("M70 77H82M76 71V83", "none", 3),
    80,
  );
});
export const itemArt: string[] = [...icons.slice(0, 6), ...tools, ...perks];
const lens =
  circle(40, 39, 29, "#bdeafa", 7) +
  stroke("M61 62L86 89", ink, 15) +
  stroke("M22 38L38 22", white, 6);
const portfolio =
  rect(37, 15, 26, 28, white, 3, 6) +
  rect(7, 29, 86, 56, "#9f6241") +
  path("M8 48H91", "none", 5) +
  rect(44, 42, 13, 13, yellow, 2);
const graph =
  rect(11, 8, 77, 84, white) +
  path("M22 75H77M22 75V26") +
  stroke("M32 59L46 43L57 50L77 23", red, 8);
const palette =
  path(
    "M17 70Q-7 29 36 14Q80-4 91 49Q98 78 68 67Q47 60 49 81Q30 99 17 70Z",
    "#ffdfa5",
  ) +
  circle(30, 44, 9, red) +
  circle(51, 29, 8, blue) +
  circle(72, 42, 8, mint);
const haircuts = [
  "M15 43Q5 22 19 15L9 10L33 11Q57-5 89 16L78 18Q94 23 83 43L70 25Q48 38 35 24L25 31Z",
  "M15 47Q4 29 18 11Q25 1 53 8Q88 1 85 46L71 22Q62 33 25 32Z",
  "M16 42Q-1 22 14 17Q15 4 33 9Q44-3 57 8Q78 2 82 17Q94 24 85 43L72 28L62 33L53 26L44 31L36 26L25 32Z",
  "M14 51C-2 24 20 1 48 9Q89-1 85 52L72 31Q57 28 57 18Q49 38 25 33Z",
  "M15 43Q7 20 19 11L32 15L40 4L49 13L74 4L70 12L89 9L84 43L73 26L67 33L46 26L36 32L25 26Z",
];
const headset =
  path("M14 43Q11 6 50 6Q88 5 86 44", "none", 6) +
  rect(6, 34, 15, 21, blue) +
  rect(79, 34, 15, 21, blue) +
  path("M14 52Q12 62 43 59") +
  rect(37, 57, 10, 5, ink);
const specs =
  rect(20, 35, 25, 15, "#b9eaf744", 5, 3) +
  rect(55, 35, 25, 15, "#b9eaf744", 5, 3) +
  path("M45 40H55");
const moustache = path(
  "M49 50Q43 49 29 57Q41 62 50 55Q60 62 71 57Q57 48 49 50Z",
  "#726066",
  2,
);
const crown = path("M33 24L26 4L44 12L51 2L61 12L76 4L68 24Z", yellow, 3);
const roles: [number, string, string, string, string][] = [
  [4, "#476592", "#50384a", specs, graph],
  [0, "#674895", "#5d4947", moustache, portfolio],
  [
    2,
    "#d2874f",
    "#5d3c3e",
    "",
    circle(53, 58, 33, "#5a5969", 7) +
      stroke("M31 34L9 9", ink, 14) +
      stroke("M41 42L54 36", white, 6),
  ],
  [0, "#358989", "#482d42", headset, outlines[17]],
  [2, "#4c95ca", "#34304c", specs, lens],
  [3, "#699879", "#593d40", specs, outlines[3]],
  [
    1,
    "#e69488",
    "#a25a42",
    group("translate(74 20) scale(.32)", bow(0, 0, red)),
    outlines[1],
  ],
  [
    3,
    "#b485d9",
    "#69446b",
    group("rotate(-10 45 14)", path("M15 22Q18 1 52 6Q84 5 87 24Z", red, 3)),
    palette,
  ],
  [4, "#4d6987", "#414057", headset, outlines[16]],
  [
    2,
    "#47afab",
    "#a15539",
    path("M24 41H39M61 41H76", "none", 6),
    rect(21, 6, 58, 87, "#534d61") +
      rect(27, 13, 46, 63, "#7dccef", 3, 2) +
      circle(50, 84, 3, white),
  ],
  [3, "#6393e2", "#413350", headset, outlines[15]],
  [0, "#b45b86", "#783f41", specs, outlines[0]],
  [1, "#494461", "#78636a", specs, portfolio],
  [2, "#506387", "#746683", specs, outlines[6]],
  [4, "#328383", "#484157", specs, outlines[12]],
  [
    3,
    "#e76687",
    "#c56149",
    star(25, 25, 0.52),
    circle(50, 50, 42, white) +
      circle(50, 50, 32, red) +
      path("M40 28L74 50L40 72Z", white),
  ],
  [1, "#9973bb", "#343049", star(74, 23, 0.54), outlines[7]],
  [0, "#79603f", "#877676", moustache + specs, badge[4]],
  [4, "#3a485e", "#727992", specs + crown, outlines[10]],
  [3, "#bb455d", "#763548", crown, outlines[6]],
];
function staff(
  [cut, coat, hair, face, prop]: (typeof roles)[number],
  i: number,
) {
  const formal = [1, 16, 17, 18, 19].includes(i),
    eyes = i === 9 ? "" : path("M34 41V44M66 41V44", "none", 6);
  const suit =
    path("M29 77H70V93Q53 98 50 88Q45 98 28 93Z", "#51495d") +
    path("M16 75Q20 52 50 57Q81 53 85 75L69 78V86H31V78Z", coat) +
    path("M35 61L50 82L65 61", white, 3) +
    path("M45 62H55L53 69L56 76L50 82L44 76L47 69Z", formal ? yellow : red, 2) +
    circle(22, 76, 7, "#ffdfbe");
  const head =
    (cut === 3 ? path("M8 65Q1 28 25 15H74Q94 26 92 65Z", hair) : "") +
    rect(15, 12, 70, 51, i % 3 === 1 ? "#edb38d" : "#ffddbc", 23) +
    path(haircuts[cut], hair) +
    eyes +
    path(
      formal
        ? "M27 35L40 39M60 39L73 35M45 55Q50 50 55 55"
        : i % 2
          ? "M44 52Q50 59 56 52"
          : "M45 54H55",
      "none",
      3,
    ) +
    face;
  return svg(
    suit +
      head +
      group(
        `translate(54 48) rotate(${i % 2 ? 10 : -10} 22 22) scale(.45)`,
        prop,
      ) +
      circle(62, 79, 6, "#ffdfbe", 3),
    140,
  );
}
export const enemyArt: string[] = [
  ...Array.from({ length: 5 }, (_, i) => colleague(i)),
  ...roles.map(staff),
];

export function arena(id: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1280;
  c.height = 720;
  const g = c.getContext("2d")!;
  const [base, grout, light, edge, trim] =
    [
      ["#d9e4e4", "#bbcbd0", "#eef6ef", "#42516a", "#7a97af"],
      ["#f4ddba", "#e9bf91", "#ffefcd", "#6d4942", "#d98557"],
      ["#cad5e3", "#b4c1d6", "#d6dfef", "#413d58", "#6f739c"],
      ["#d5e4bd", "#aec9a2", "#e0ecc5", "#40574d", "#659878"],
      ["#e3d5ec", "#c5b5d8", "#efe0ee", "#483758", "#975cac"],
    ][id] ?? [];
  if (!base) return arena(0);
  const finish = (color: string, line = 0) => {
    g.fillStyle = color;
    g.fill();
    if (line) {
      g.strokeStyle = edge;
      g.lineWidth = line;
      g.stroke();
    }
  };
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    r = 0,
    line = 0,
  ) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    finish(color, line);
  }
  function disk(x: number, y: number, r: number, color: string, line = 0) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    finish(color, line);
  }
  function local(x: number, y: number, a: number, draw: () => void) {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    draw();
    g.restore();
  }
  const unit = [80, 64, 80, 64, 96][id];
  box(0, 0, c.width, c.height, grout);
  for (let j = -1; j < 720 / unit; j++)
    for (let i = -1; i < 1280 / unit + 1; i++) {
      const x = i * unit + (id === 3 && j % 2 ? 32 : 0),
        y = j * unit + 18;
      box(x + 1, y + 1, unit - 2, unit - 2, (i + j) % 2 ? base : light, 3);
      box(x + 2, y + 2, unit - 4, 2, "#ffffff7a");
      if (id === 2 || id === 4)
        for (let k = 4; k < unit; k += 6)
          box(x + 3, y + k, unit - 6, 1, "#8799b11a");
      if (id === 1 || id === 3)
        for (let k = 0; k < 4; k++)
          disk(
            x + 7 + Math.abs((18 * i + 39 * j + 13 * k) % 50),
            y + 8 + Math.abs((29 * i + 13 * j + 43 * k) % 48),
            1.7,
            "#8d685419",
          );
      if (id === 4)
        local(x + 1, y + 1, 0.785, () => box(-7, -7, 14, 14, grout, 2));
    }
  const glow = g.createRadialGradient(630, 320, 35, 640, 360, 705);
  glow.addColorStop(0, "#fffdf842");
  glow.addColorStop(0.72, "#fcffff0a");
  glow.addColorStop(1, "#25275228");
  g.fillStyle = glow;
  g.fillRect(0, 0, 1280, 720);
  for (const y of [4, 625]) {
    box(0, y, 1280, 92, trim);
    box(0, y + 3, 1280, 86, edge);
    box(0, y + 10, 1280, 72, trim);
    for (let x = 0; x < 1280; x += 40)
      box(x + 5, y + 39, 30, 9, id === 4 ? yellow : light, 4);
  }
  function plant(x: number, y: number, flower: boolean) {
    disk(x, y + 7, 33, "#26394925");
    disk(x, y, 30, "#f4b77a", 3);
    disk(x, y, 23, "#866452", 2);
    for (let i = 0; i < 8; i++)
      local(x, y, i * 0.785, () => {
        box(-10, -39, 20, 34, i % 2 ? "#91c980" : "#56a488", 11, 2);
        box(-1, -33, 2, 20, "#fff6ab66");
      });
    disk(x, y, 14, "#75b674", 2);
    if (flower) {
      for (let i = 0; i < 5; i++)
        disk(
          x + 9 * Math.cos(i * 1.257),
          y + 9 * Math.sin(i * 1.257),
          8,
          x % 3 ? "#ffb8a0" : "#fff5d0",
          1,
        );
      disk(x, y, 7, yellow, 2);
    }
  }
  function sheet(x: number, y: number) {
    local(x, y, -0.15, () => {
      box(-14, -19, 28, 38, white, 3, 2);
      for (let j = -11; j < 12; j += 7) box(-9, j, 16, 3, "#98abb7", 2);
      box(5, -18, 4, 11, red, 2);
    });
  }
  function desk() {
    box(-96, -35, 192, 84, "#36426128", 12);
    box(-96, -41, 192, 83, trim, 11, 3);
    box(-96, -42, 192, 76, id === 2 ? "#a77760" : "#f4cb9a", 10, 3);
    for (let i = 0; i < 9; i++) box(-85, -36 + 8 * i, 170, 2, "#9159381c");
    if (id === 0) {
      box(-43, -36, 86, 42, edge, 6);
      box(-38, -31, 76, 31, "#83cae2", 3);
      box(-31, -24, 31, 5, white, 2);
      box(-31, -14, 56, 4, "#ffffff77", 2);
      box(-34, 10, 68, 18, white, 4, 2);
      for (let j = -28; j < 30; j += 9) box(j, 14, 5, 9, grout);
      sheet(-65, 0);
      box(50, 7, 13, 16, white, 7, 2);
      disk(69, -16, 13, white, 2);
      disk(69, -16, 8, "#946347");
    }
    if (id === 1) {
      for (const x of [-45, 45]) {
        box(x - 39, -33, 78, 60, "#bf7b4c", 7, 2);
        disk(x - 7, -4, 24, white, 2);
        disk(x - 7, -4, 18, "#ffbd58");
        disk(x - 15, 1, 7, "#8fc871");
        disk(x - 6, -8, 9, "#fff7db");
        disk(x - 6, -8, 4, "#ff9c36");
        disk(x + 2, 3, 5, red);
        for (const j of [23, 29]) box(x + j, -26, 3, 42, edge, 1);
      }
    }
    if (id === 2) {
      sheet(-62, 0);
      sheet(63, 2);
      box(-33, -33, 66, 48, edge, 5);
      box(-28, -28, 56, 38, "#b4e2ea");
      for (let i = 0; i < 4; i++)
        box(-20 + i * 11, -i * 6, 7, 6 + i * 6, [trim, blue, red, yellow][i]);
      box(-39, 15, 78, 9, "#d2d6ea", 4, 2);
      disk(-10, 23, 6, ink);
      local(-15, 13, -0.6, () => box(-2, -17, 5, 29, ink, 2));
      disk(-25, 1, 6, ink);
    }
  }
  function speaker() {
    box(-70, -38, 140, 78, "#594c78", 9, 4);
    for (const x of [-34, 34]) {
      disk(x, 0, 29, ink, 2);
      disk(x, 0, 23, trim);
      disk(x, 0, 17, edge);
      disk(x, 0, 9, yellow);
    }
    for (let i = -4; i <= 4; i++)
      box(i * 15 - 4, -37, 9, 5, i % 2 ? "#f6a7c6" : yellow, 2);
  }
  for (const y of [51, 669])
    for (let i = 0; i < 6; i++) {
      const x = 110 + i * 212;
      if (id < 3) local(x, y, 0, desk);
      if (id === 3) {
        box(x - 100, y - 37, 200, 78, "#b8886c", 12, 4);
        box(x - 94, y - 31, 188, 66, "#785c4a", 9, 2);
        for (let j = -1; j <= 1; j++) plant(x + 59 * j, y, j !== 0);
      }
      if (id === 4) {
        if (i % 3 !== 1) local(x, y, 0, speaker);
        else
          for (let j = 0; j < 5; j++) {
            const l = x + j * 38 - 76;
            disk(l, y, 18, edge, 3);
            disk(l, y, 13, j % 2 ? yellow : "#f2a7d9");
            disk(l - 4, y - 4, 5, white);
          }
      }
    }
  for (const x of [36, 1244])
    for (const y of [123, 597]) {
      if (id === 4) {
        for (let i = 0; i < 8; i++)
          local(x, y, i * 0.785, () =>
            box(-4, 28 + i * 7, 8, 18, [yellow, blue, red, purple][i % 4], 1),
          );
        disk(x, y, 29, edge, 4);
        disk(x, y, 23, purple, 2);
        disk(x - 7, y - 7, 7, white);
      } else plant(x, y, id === 1 || id === 3);
    }
  return c;
}
