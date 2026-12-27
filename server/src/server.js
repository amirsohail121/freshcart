import "dotenv/config";
import app from "./app.js";
import pool from "./config/mysql.js";            // 1. MySQL pool
import connectMongo from "./config/mongodb.js";  //    MongoDB function


const port = process.env.PORT || 5000;

async function start() {
  await pool.query("SELECT 1"); // 2. check MySQL answers
  await connectMongo(); // 3. connect MongoDB
  app.listen(port, () => console.log(`Server on http://localhost:${port}`));
}

start()

