import "dotenv/config";
import { it, expect, afterAll } from "vitest";
import mongoose from "mongoose";
import connectMongo from "../src/config/mongodb.js";

afterAll(() => mongoose.disconnect());

it("connects to MongoDB", async () => {
  await connectMongo();
  expect(mongoose.connection.readyState).toBe(1); // 1 = connected
});
