/* eslint-disable prettier/prettier */
/* eslint-disable no-undef */
import puppeteer from "puppeteer";
import { fork } from "child_process";

describe("Credit Card Validator form", () => {
  let browser;
  let page;
  let server;
  const baseUrl = "http://localhost:9000";

  beforeAll(async () => {
    server = fork(`${__dirname}/e2e.server.js`, [], { stdio: "inherit" });
    await new Promise((resolve, reject) => {
      server.on("message", msg => { if (msg === "ok") resolve(); });
      server.on("error", reject);
    });

    browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    page = await browser.newPage();
  }, 60000);

  afterAll(async () => {
    if (browser) await browser.close();
    if (server) server.kill("SIGKILL");
  });

  test("should do something", async () => {
    await page.goto(baseUrl);
    await page.waitForSelector("form");
    const title = await page.title();
    expect(title).toBeTruthy();
  }, 30000);
});
