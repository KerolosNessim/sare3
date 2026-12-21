import puppeteer from "puppeteer-core";

const url = process.argv[2] ?? "http://localhost:3100/ar";
const targets = [
  ["desktop", 1440, 900],
  ["mobile", 390, 844],
];
const themes = ["dark", "light"];

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--font-render-hinting=none"],
});

for (const theme of themes) {
  for (const [name, width, height] of targets) {
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.evaluateOnNewDocument((t) => {
      localStorage.setItem("sare3-theme", t);
    }, theme);
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 240));
      }
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 1000));
    const suffix = theme === "light" ? "-light" : "";
    await page.screenshot({ path: `/downloads/landing-${name}${suffix}.png`, fullPage: true });
    await page.close();
    console.log("shot", name, theme);
  }
}

await browser.close();
