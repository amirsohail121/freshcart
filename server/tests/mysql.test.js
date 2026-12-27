import "dotenv/config";
import { it, expect, afterAll } from "vitest";
import pool from "../src/config/mysql.js";

afterAll(() => pool.end()); // close connections when done

it("connects to the freshcart database", async () => {
  const [rows] = await pool.query("SELECT DATABASE() AS name"); // which database am I in?
  expect(rows[0].name).toBe("freshcart");
});
