import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({
  channel: "chrome",
  args: process.env.WEBGL
    ? ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
    : ["--disable-gpu", "--disable-webgl"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    offline: true,
  });
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text());
  });
  await page.goto(pathToFileURL("dist/猫不加班.html").href);
  page.setDefaultTimeout(15000);
  const click = (a) => page.locator(`[data-action="${a}"]`).click();
  const wait = (phase) => page.locator(`[data-phase="${phase}"]`).waitFor();
  const shot = (name) =>
    page.screenshot({ path: `docs/${name}.png`, animations: "disabled" });
  await wait("menu");
  console.log(await page.locator("button").allTextContents());
  if (process.env.WEBGL) {
    assert.ok(
      await page.locator("#game canvas").evaluate((c) => !!c.getContext("2d")),
    );
    await page.setViewportSize({ width: 960, height: 600 });
    await click("start");
    await wait("setup");
    await click("play");
    await wait("battle");
    await page.waitForFunction(
      () => document.querySelector("#time").textContent !== "00:25",
    );
    await page.keyboard.press("Escape");
    await wait("pause");
    assert.deepEqual(errors, []);
    console.log("SwiftShader fallback OK");
  } else {
    await shot("title");
    await click("archive");
    await wait("archive");
    for (let i = 0; i < 5; i++) {
      await click("tab" + i);
      assert.equal(
        await page.locator(".entry").count(),
        [15, 30, 30, 80, 25][i],
      );
      if (i === 2) await shot("archive");
    }
    await click("menu");
    await click("custom");
    await page.locator('[data-alias="3"]').fill("张经理");
    await page.locator('[data-line="3"]').fill("聊聊进度？");
    await page.reload();
    await wait("menu");
    await click("custom");
    assert.equal(await page.locator('[data-alias="3"]').inputValue(), "张经理");
    assert.equal(
      await page.locator('[data-line="3"]').inputValue(),
      "聊聊进度？",
    );
    await click("menu");
    await click("help");
    await wait("help");
    await click("sound");
    await click("start");
    await wait("setup");
    for (let i = 0; i < 10; i++) await click("cat" + i);
    for (let i = 0; i < 5; i++) await click("map" + i);
    await click("cat1");
    await click("diff0");
    await click("endless");
    await click("endless");
    await shot("setup");
    await click("play");
    await wait("battle");
    await page.keyboard.press("q");
    await page.waitForFunction(() =>
      document.querySelector("#skill").textContent.includes("s"),
    );
    await page.keyboard.down("d");
    await page.keyboard.press("Space");
    await page.waitForFunction(() =>
      document.querySelector("#roll").textContent.includes("s"),
    );
    await page.keyboard.up("d");
    await page.waitForFunction(
      () => document.querySelector("#time").textContent === "00:21",
      {},
      { timeout: 12000 },
    );
    await shot("battle");
    await page.keyboard.press("Escape");
    await wait("pause");
    await click("pause");
    await wait("battle");
    await page.evaluate(() => window.dispatchEvent(new Event("blur")));
    await wait("pause");
    await click("pause");
    await wait("battle");
    await page.waitForFunction(
      () => document.querySelector("#ui").dataset.phase !== "battle",
      undefined,
      { timeout: 70000 },
    );
    while (await page.locator("[data-phase=upgrade]").count())
      await click("pick0");
    await wait("shop");
    await shot("shop");
    await click("lock1");
    const locked = await page
      .locator(".store .card strong")
      .nth(1)
      .textContent();
    if (
      Number((await page.locator(".wallet").innerText()).match(/\d+/)[0]) >= 35
    )
      await click("refresh");
    assert.equal(
      await page.locator(".store .card strong").nth(1).textContent(),
      locked,
    );
    await page.locator('button[data-action^="buy"]:enabled').first().click();
    assert.equal(await page.locator(".empty").count(), 1);
    await click("next");
    await wait("battle");
    assert.match(await page.locator(".clock").innerText(), /卷王出没/);
    await click("pause");
    await click("menu");
    await wait("menu");
    await page.reload();
    await wait("menu");
    assert.match(await page.locator(".foot").innerText(), /第 2 波/);
    assert.deepEqual(errors, []);
    console.log("offline smoke OK");
  }
} finally {
  await browser.close();
}
