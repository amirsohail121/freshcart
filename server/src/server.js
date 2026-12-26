import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT || 5000;

app.get("/", (req, res) => res.send("FreshCart API is running"));

app.listen(port, () => console.log(`Server on http://localhost:${port}`));
