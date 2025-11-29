require("ts-node/register");

module.exports = {
  default: {
    require: [
      "ts-node/register", // Enable TypeScript
      "world/custom-world.ts", // Custom world (required)
      "hooks/hooks.ts", // Global Hooks
      "steps/**/*.ts", // Step Definitions
    ],

    publishQuiet: true, // Disable Cucumber banner

    paths: [
      "features/**/*.feature", // Feature files location
    ],

    format: [
      "progress", // Console output
      "json:reports/cucumber-report.json", // JSON Report
      "html:reports/cucumber-report.html", // HTML report (requires plugin)
    ],

    parallel: 0, // Parallel execution (2 workers)
    timeout: 60 * 1000, // Step timeout (60 seconds)
  },
};
