import { it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

it("reports health", async () => {
  const res = await request(app).get("/api/v1/health");
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: "ok" });
});


it("returns JSON 404 for unknown routes", async () => {
  const res = await request(app).get("/api/v1/nope");
  expect(res.status).toBe(404);
  expect(res.body).toEqual({ message: "Route not found" });
});