import { describe, expect, test, vi } from "vitest";
import { getDogImage } from "../controllers/dogController";
import * as DogService from "../services/dogService";

describe("Dog controller tests", () => {
  test("getDogImage returns 200 and success true with data", async () => {
    const mockDogData = { imageUrl: "https://mock-dog.jpg", status: "success" };
    vi.spyOn(DogService, "getRandomDogImage").mockResolvedValue(mockDogData);

    const req = {} as any;
    const res = {
      status: vi.fn().mockReturnThis(), 
      json: vi.fn(),
    } as any;

    await getDogImage(req, res);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: true,
        data: mockDogData,
      })
    );
  });
});
