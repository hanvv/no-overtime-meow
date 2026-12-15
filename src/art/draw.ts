export const ink = "#302531";
export const svg = (s: string, w = 100, h = w) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 100 100"><g stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#ffdbac">${s}</g></svg>`)}`;
export function colleague(k: number) {
  const coat = ["#86bade", "#fb7f60", "#a18ad6", "#70c8ae", "#363049"][k],
    hair = ["#594146", "#863e33", "#383149", "#904b39", "#363041"][k];
  return svg(
    `<path fill="#544259" d="M29 76H71V93Q51 98 50 86Q43 98 26 92Z"/><path fill="${coat}" d="M19 77Q20 51 50 51Q80 51 81 77L65 76V85H33V76Z"/><path fill="white" d="M35 59L50 83L63 59"/><path fill="${k === 4 ? "#ffc639" : "#dd4644"}" d="M44 61H55L53 69L56 77L50 83L44 77L47 69Z"/><circle cx="23" cy="76" r="7"/><circle cx="77" cy="76" r="7"/>
 ${k === 3 ? '<path fill="#995443" d="M12 56Q-3 18 32 10Q72-5 86 28L92 66L74 64L21 63Z"/>' : ""}
 <rect x="15" y="13" width="70" height="50" rx="23"/><path fill="${hair}" d="${["M15 42Q2 13 35 9Q59-1 85 14L78 17Q92 26 82 40L69 25Q48 34 37 26L31 31L24 30Z", "M14 42L5 20L24 22L15 4L39 12L53 3L64 11L91 5L82 22L92 24L84 40L67 24L54 29L51 22L30 30L27 25Z", "M16 44Q-1 9 29 14Q62-11 84 23L84 40L69 22Q55 34 29 26L24 37Z", "M15 45Q8 9 44 8Q83 1 86 39L69 27L64 19Q45 38 23 31Z", "M15 48Q4 26 18 17L8 11L29 12Q60-6 88 14L79 17Q92 23 83 44L69 26Q49 17 26 28Z"][k]}"/>
 <path d="M34 40V45M66 40V45" stroke-width="6"/>${k === 1 || k === 4 ? '<path d="M27 34L40 39M60 39L73 34"/>' : ""}
 ${k === 0 || k === 2 || k === 4 ? `<g fill="${k === 4 ? ink : "#dff6ff66"}" stroke-width="3"><rect x="20" y="35" width="24" height="15" rx="5"/><rect x="56" y="35" width="24" height="15" rx="5"/><path d="M44 40H56"/></g>` : ""}
 <path d="${k === 3 ? "M43 51Q50 58 57 51" : "M44 54Q49 50 56 54"}" fill="none" stroke-width="3"/>
 ${k === 2 || k === 3 ? `<g transform="rotate(12 77 70)"><rect x="65" y="53" width="25" height="31" rx="3" fill="${k === 3 ? "#ffbd6c" : "#fff"}"/><path d="M72 62H83M72 68H81" stroke-width="2"/></g>` : ""}
 ${k === 4 ? '<path d="M25 44Q22 58 31 59L42 53M58 53L69 59Q79 58 75 44" fill="#625055"/><circle cx="77" cy="72" r="21" fill="#ffb743"/><path d="M65 67Q74 58 84 63M71 78L81 75" stroke="#cc682d"/>' : ""}`,
    170,
  );
}
export const icons = [
  '<circle cx="50" cy="50" r="40" fill="#ff776c"/><path d="M12 43Q50-2 85 38M13 56Q38 25 57 26M30 82Q35 39 80 27M46 88Q51 52 89 43M62 86Q66 69 87 59M15 41L35 69" fill="none"/>',
  '<path fill="#ff8c86" d="M15 71Q15 57 31 53Q49 18 69 53Q95 61 82 82Q75 92 52 85Q13 97 15 71Z"/>' +
    [18, 39, 61, 82]
      .map(
        (x, i) =>
          `<ellipse cx="${x}" cy="${i === 0 || i === 3 ? 37 : 21}" rx="9" ry="12" fill="#ff9785"/>`,
      )
      .join(""),
  '<g transform="rotate(-15 50 50)"><rect x="5" y="23" width="90" height="54" rx="7" fill="#8edaff"/><path stroke-dasharray="6 10" stroke-width="8" d="M15 37H87M15 51H87"/><path stroke-width="6" d="M32 65H68"/></g>',
  '<rect x="23" y="8" width="54" height="80" fill="white"/><rect x="7" y="29" width="86" height="45" rx="9" fill="#a4a5ec"/><path d="M23 59H77V92H23Z" fill="white"/><path d="M35 71H63M35 80H55M73 42H81"/>',
  '<path d="M63 40Q101 24 90 58Q84 74 63 66" fill="none" stroke-width="10"/><path d="M10 33H76L71 75Q43 97 18 75Z" fill="#ffac57"/><ellipse cx="43" cy="34" rx="33" ry="10" fill="#9d5141"/><path d="M27 19L24 10M46 15V6M62 18L65 11"/>',
  '<path d="M6 50Q30 7 72 41L92 24V76L72 59Q32 93 6 50Z" fill="#76d4c7"/><path d="M39 28Q54 50 39 72M25 46V49"/>',
  '<path d="M11 15H89V86H11Z" fill="#ffda85"/><path d="M11 35H89M30 9V21M70 9V21M30 60L45 72L69 48" fill="none" stroke-width="7"/>',
].map((s) => svg(s));
export function office() {
  const c = document.createElement("canvas");
  c.width = 1280;
  c.height = 720;
  const ctx = c.getContext("2d")!;
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    r = 0,
    line = 0,
  ) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
    if (line) {
      ctx.strokeStyle = "#465263";
      ctx.lineWidth = line;
      ctx.stroke();
    }
  }
  box(0, 0, 1280, 720, "#aebfc8");
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 10; j++) {
      const x = i * 80,
        y = j * 80 - 22;
      box(x + 1, y + 1, 79, 79, (i + j) % 2 ? "#dce3df" : "#d6dfde");
      box(x + 2, y + 2, 77, 2, "#edf2eb");
    }
  for (let i = 0; i < 16; i++)
    for (const y of [79, 635]) box(i * 80 + 5, y, 66, 4, "#f7f9ef");
  function plant(x: number, y: number) {
    box(x - 18, y, 36, 28, "#efad85", 6, 3);
    box(x - 22, y - 3, 44, 11, "#ffdfba", 3, 3);
    for (let i = -2; i < 3; i++) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(i * 0.54);
      box(-8, -40, 16, 42, i % 2 ? "#5ca58a" : "#8bca8a", 8, 3);
      ctx.restore();
    }
  }
  for (const x of [7, 192, 883, 1068])
    for (const y of [15, 624]) {
      box(x, y + 10, 200, 82, "#39526726", 13);
      box(x, y, 200, 83, "#af7d62", 8, 3);
      box(x, y, 200, 74, "#eecba0", 8, 3);
      box(x + 55, y + 5, 94, 41, "#587491", 4, 4);
      box(x + 61, y + 10, 82, 29, "#add9e4", 2);
      box(x + 66, y + 51, 71, 15, "#fffbeb", 3, 2);
      for (let j = 0; j < 7; j++) box(x + 72 + 9 * j, y + 55, 5, 6, "#adc1ca");
      box(x + 17, y + 27, 24, 30, "white", 2, 2);
      box(x + 21, y + 32, 15, 3, "#99afc4");
      box(x + 157, y + 39, 13, 20, "#fff4eb", 9, 2);
    }
  for (const x of [45, 1234]) for (const y of [132, 575]) plant(x, y);
  box(507, 263, 266, 184, "#abbfc329", 20);
  ctx.fillStyle = "#788d9b28";
  ctx.textAlign = "center";
  ctx.font = "900 42px sans-serif";
  ctx.fillText("MEOW INC.", 640, 375);
  return c;
}
