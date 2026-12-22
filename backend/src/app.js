import express from "express";
import cors from "cors";
import testRoutes from "./routes/test.routes.js";

import { env } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";

const app = express();

if (env.nodeEnv === "development") {
  app.use("/api/v1/test", testRoutes);
}

app.use(
  cors({
    origin: env.clientUrl
  })
);

app.use(express.json());

app.use("/api/v1/health", healthRoutes);

export default app;