import { env as stageEnv } from "./env.stage";
import { env as prodEnv } from "./env.prod";

export function getEnvConfig() {
  const currentEnv = process.env.ENV || "stage";

  switch (currentEnv.toLowerCase()) {
    case "prod":
      return prodEnv;

    case "stage":
    default:
      return stageEnv;
  }
}
