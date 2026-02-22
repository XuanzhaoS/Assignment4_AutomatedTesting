import { describe } from "vitest";
import request from "supertest";
import { app } from "../index"
import * as dogController from "../controllers/dogController";

describe("Dog routes", () => {
  test("GET/api/dogs/random returns 200 and success true", async () => {});

  test("GET /api/dogs/random returns 500 on internal server error", async () => {});
});
