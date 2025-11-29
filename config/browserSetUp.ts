import { chromium, firefox, webkit, Browser, LaunchOptions } from "playwright";

export class BrowserFactory {
  static async getBrowser(
    browserName: string,
    headless: boolean = false
  ): Promise<Browser> {
    
    const launchOptions: LaunchOptions = {
      headless,
      // Fullscreen mode for Chromium-based browsers
      args: ["--start-maximized"]
    };

    switch (browserName.toLowerCase()) {
      case "chromium":
      case "chrome":
        return await chromium.launch(launchOptions);

      case "firefox":
        return await firefox.launch({
          headless,
          // Firefox does not support --start-maximized
          // but viewport:null in context will fix it
        });

      case "webkit":
      case "safari":
        return await webkit.launch({
          headless
        });

      default:
        console.warn(`❌ Invalid browser name '${browserName}'. Falling back to Chromium.`);
        return await chromium.launch(launchOptions);
    }
  }
}
