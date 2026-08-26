import { createApp } from "./app";
import { parsedEnv } from "./validators/env";

const env = parsedEnv();

const app = createApp(env);

export default {
  port: env.PORT,
  fetch: app.fetch,
};
