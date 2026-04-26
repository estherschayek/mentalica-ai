const express = require("express");
const cors = require("cors");
const profileParametersRoutes = require("./routes/profileParametersRoutes");
const { errorHandler } = require("./middleware/errorHandler");

const defaultCorsOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

function getCorsOrigins() {
  const raw = process.env.CORS_ORIGIN;
  if (!raw || !String(raw).trim()) {
    return defaultCorsOrigins;
  }
  return String(raw)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function createApp() {
  const app = express();

  app.use(cors({ origin: getCorsOrigins() }));
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api", profileParametersRoutes);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
