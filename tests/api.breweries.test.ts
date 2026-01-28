// @vitest-environment node

import { describe, it, expect, vi, beforeEach } from "vitest";

let mockGet = vi.fn();

vi.mock("axios", () => {
  const mockGetFn = vi.fn();
  return {
    default: {
      create: vi.fn(() => ({
        get: mockGetFn,
        interceptors: {
          response: {
            use: vi.fn(),
          },
        },
      })),
    },
  };
});

import { BreweryService } from "@/api/breweries";
import axios from "axios";

const axiosInstance = (axios.create as any)();
mockGet = axiosInstance.get;

describe("breweries api", () => {
  let service: BreweryService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new BreweryService();
  });

  it("lists breweries with pagination + query", async () => {
    const mockData = [{ id: "1", name: "Test Brewery" }];
    mockGet.mockResolvedValue({ data: mockData });

    const res = await service.listBreweries({ page: 2, perPage: 10, query: "dog" });
    
    expect(res).toHaveLength(1);
    expect(res[0].name).toBe("Test Brewery");
    expect(mockGet).toHaveBeenCalledWith("/breweries", {
      params: { page: 2, per_page: 10, query: "dog" },
      signal: undefined,
    });
  });

  it("gets brewery by id", async () => {
    const mockData = { id: "abc", name: "X" };
    mockGet.mockResolvedValue({ data: mockData });

    const res = await service.getBreweryById("abc");
    
    expect(res.id).toBe("abc");
    expect(mockGet).toHaveBeenCalledWith("/breweries/abc", {
      signal: undefined,
    });
  });
});
