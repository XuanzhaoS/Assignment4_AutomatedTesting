import { describe, test, expect, vi } from 'vitest';
import { getRandomDogImage } from "../services/dogService";

describe('DogService Tests', () => {

    test("getRandomDogImage returns dog image and status success", async () => {
        const mockData = { 
            message: "", 
            status: "success" 
        };
    });
    
    test("getRandomDogImage throws error when API returns 500", async () => {
        const fetchSpy = vi.spyOn(global, "fetch").mockResolvedValue({
        ok: false,
        status: 500,
        } as Response);
    
    });
    });