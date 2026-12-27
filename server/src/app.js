import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// TODO: GET /api/v1/health → { status: 'ok' }
app.get("/api/v1/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/", (req, res) => res.send("FreshCart API is running"));
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;
