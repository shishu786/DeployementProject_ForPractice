import { BeforeAll, AfterAll, Before, After, Status } from "@cucumber/cucumber";
import fs from "fs";
import path from "path";
import { Browser, BrowserContext, Page } from "playwright";

import { BrowserFactory } from "../config/browserSetUp";
import { getEnvConfig } from "../config/envConfigLoader";
import { CustomWorld } from "../world/custom-world";

let browser: Browser;
let context: BrowserContext;
let page: Page;

const sessionFilePath = path.join(__dirname, "../config/session.json");
let env: any;

// --------------------------- BEFORE ALL ---------------------------

BeforeAll(async function () {
  env = getEnvConfig();

  const selectedBrowser = process.env.BROWSER || "chromium";
  const headlessMode = process.env.HEADLESS === "true";

  browser = await BrowserFactory.getBrowser(selectedBrowser, headlessMode);

  // ⭐ Delete old session.json if exists
  if (fs.existsSync(sessionFilePath)) {
    try {
      fs.unlinkSync(sessionFilePath);
      console.log("🗑 Old session.json deleted.");
    } catch (error) {
      console.log("⚠ Unable to delete old session.json:", error);
    }
  }

  // ⭐ Create new context (fresh session)
  context = await browser.newContext({
    viewport: null,               // Fullscreen mode
  });

  page = await context.newPage();
});

// --------------------------- BEFORE EACH SCENARIO ---------------------------

Before<CustomWorld>(async function (this: CustomWorld) {
  this.browser = browser;
  this.context = context;
  this.page = page;
  this.env = env;
});

// --------------------------- AFTER ALL ---------------------------

AfterAll(async function () {
  try {
    const sessionState = await context.storageState();

    fs.writeFileSync(sessionFilePath, JSON.stringify(sessionState, null, 2));
    console.log("💾 New session.json saved successfully.");
  } catch (err) {
    console.log("⚠ Failed to write new session.json:", err);
  }

  await context.close();
  await browser.close();
});

// --------------------------- AFTER EACH SCENARIO ---------------------------

After<CustomWorld>(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    console.log(`❌ Scenario Failed: ${scenario.pickle.name}`);
  } else {
    console.log(`✅ Scenario Passed: ${scenario.pickle.name}`);
  }
});
