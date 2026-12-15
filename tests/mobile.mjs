import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--disable-webgl"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 720 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    offline: !process.env.MEOW_URL,
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(12000);
  await page.goto(
    process.env.MEOW_URL ?? pathToFileURL("dist/猫不加班.html").href,
  );
  const phase = (p) => page.locator(`#ui[data-phase="${p}"]`).waitFor();
  const action = (a) => page.locator(`button[data-action="${a}"]`).tap();
  const center = async (sel, id) => {
    const b = await page.locator(sel).boundingBox();
    assert.ok(b, sel);
    return { id, x: b.x + b.width / 2, y: b.y + b.height / 2 };
  };
  const checkWidths = () =>
    page.evaluate(() => {
      const el = document.querySelector("#ui > section");
      return !el || el.scrollWidth <= el.clientWidth + 1;
    });
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, touchPoints = []) =>
    cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  const stick = page.locator(".touch-stick");
  const knob = () =>
    stick.evaluate((e) => e.style.getPropertyValue("--stick-x"));

  await phase("menu");
  await action("archive");
  await action("tab3");
  assert.equal(await page.locator(".entry").count(), 80);
  assert.ok(await checkWidths());
  await action("menu");
  await action("custom");
  await page.locator('[data-alias="24"]').fill("饼老板");
  assert.ok(await checkWidths());
  await action("menu");
  await action("start");
  await action("cat0");
  await action("map1");
  await action("diff0");
  assert.ok(await checkWidths());
  await action("play");
  await phase("battle");
  assert.equal(await page.locator("#touch-skill").textContent(), "就绪");

  const left = await center(".touch-stick", 1);
  const right = await center('[data-touch="skill"]', 2);
  await touch("touchStart", [left]);
  await touch("touchMove", [{ ...left, x: left.x + 32 }]);
  assert.ok(parseFloat(await knob()) > 20);
  await touch("touchStart", [{ ...left, x: left.x + 32 }, right]);
  await page.waitForFunction(() =>
    document.querySelector("#touch-skill")?.textContent.endsWith("s"),
  );
  assert.ok(parseFloat(await knob()) > 20);
  await touch("touchCancel");
  assert.equal(await knob(), "");
  await page.locator('[data-touch="roll"]').tap();
  await page.waitForFunction(() =>
    document.querySelector("#touch-roll")?.textContent.endsWith("s"),
  );
  await action("pause");
  await phase("pause");
  await action("pause");
  await phase("battle");

  const held = await center(".touch-stick", 1);
  await touch("touchStart", [{ ...held, x: held.x + 20 }]);
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await phase("pause");
  await touch("touchEnd");
  await page.setViewportSize({ width: 720, height: 390 });
  await action("pause");
  await phase("battle");
  assert.equal(await knob(), "");
  const arena = await page.locator("#game canvas").boundingBox();
  assert.ok(Math.abs(arena.width / arena.height - 16 / 9) < 0.02);
  await page.waitForFunction(
    () => document.querySelector("#ui").dataset.phase !== "battle",
    undefined,
    { timeout: 60000 },
  );
  while (await page.locator('#ui[data-phase="upgrade"]').count())
    await action("pick0");
  await phase("shop");
  assert.ok(await checkWidths());
  await action("lock1");
  await page.locator('button[data-action^="buy"]:enabled').first().tap();
  assert.equal(await page.locator(".empty").count(), 1);
  await action("next");
  await phase("battle");
  assert.match(
    await page.locator(".clock small").textContent(),
    /第 2 \/ 18 波/,
  );
  assert.deepEqual(errors, []);
  console.log(
    "Mobile portrait, multi-touch, pause, landscape shop and wave 2 OK",
  );
} finally {
  await browser.close();
}
