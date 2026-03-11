import { describe, expect, test, vi } from "vitest";
import request from "supertest";
import { app } from "../index";
import * as dogService from "../services/dogService";

describe("Dog routes", () => {
  test("GET/api/dogs/random returns 200 and success true", async () => {
    vi.spyOn(dogService, "getRandomDogImage").mockResolvedValue({
      status: "success",
      imageUrl: "https://mock.jpg",
    });

    const response = await request(app).get("/api/dogs/random");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.imageUrl).toBe("https://mock.jpg");
  });

  test("GET /api/dogs/random returns 500 on internal server error", async () => {
    vi.spyOn(dogService, 'getRandomDogImage').mockRejectedValue(
      new Error("Network error")
  );

  const response = await request(app).get('/api/dogs/random');

  expect(response.status).toBe(500);
  expect(response.body.success).toBe(false);
  expect(response.body.error).toBeDefined();
  });
});
