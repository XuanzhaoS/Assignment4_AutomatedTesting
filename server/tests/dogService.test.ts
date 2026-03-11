import { describe, test, expect, vi } from "vitest";
import { getRandomDogImage } from "../services/dogService";

describe("DogService Tests", () => {
  test("getRandomDogImage returns dog image and status success", async () => {
    const mockData = {
      message: "https://mock-dog.jpg",
      status: "success",
    };

    const fetchSpy = vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => mockData,
    } as Response);

    const result = await getRandomDogImage();

    expect(result.imageUrl).toBe(mockData.message);
    expect(result.status).toBe("success");
    expect(fetchSpy).toHaveBeenCalledOnce();
  });

  test("getRandomDogImage throws error when API returns 500", async () => {
    const fetchSpy = vi.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);
  });
});
