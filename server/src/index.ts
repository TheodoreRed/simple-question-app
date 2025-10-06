import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import apiRoutes from "./routes/index.js";
import morgan from "morgan";
import { logger } from "./lib/logger/logger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // Vite dev server
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());

app.use(
  morgan(":method :url :status :res[content-length] - :response-time ms", {
    stream: {
      write: (message) => logger.http(message.trim()),
    },
  })
);

app.use("/api/v1", apiRoutes);

const isProd = process.env.NODE_ENV === "production";
const clientDist = path.join(__dirname, "../../client/dist");

if (isProd) {
  // prod: serve the built app from the same port
  app.use(express.static(clientDist));
  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
} else {
  // dev: stop serving stale dist; OPTIONAL: redirect to Vite for convenience
  app.get("/{*splat}", (req, res) => {
    res.redirect(`http://localhost:5173${req.originalUrl}`);
  });
}

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, () => {
  console.log(`Server on ${PORT} (${isProd ? "prod" : "dev"} mode)`);
});
