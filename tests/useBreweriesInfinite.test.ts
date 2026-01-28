// @vitest-environment node

import { describe, it, expect, vi, beforeEach } from "vitest";
import { useBreweriesInfinite } from "@/composables/useBreweriesInfinite";
import { nextTick } from "vue";

vi.mock("@/api/breweries", () => ({
  breweryService: {
    listBreweries: vi.fn(),
  },
}));

import { breweryService } from "@/api/breweries";

describe("useBreweriesInfinite", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (breweryService.listBreweries as any).mockReset();
  });

  it("loads first page and appends next", async () => {
    // Return 20 items to satisfy hasMore check (data.length >= perPage)
    const firstPage = Array.from({ length: 20 }, (_, i) => ({ id: `${i + 1}`, name: `Brewery ${i + 1}` }));
    const secondPage = [{ id: "21", name: "Last Brewery" }];
    
    (breweryService.listBreweries as any)
      .mockResolvedValueOnce(firstPage)
      .mockResolvedValueOnce(secondPage);

    const s = useBreweriesInfinite();
    await s.loadNextPage();
    expect(s.items.value).toHaveLength(20);
    expect(s.items.value[0]?.id).toBe("1");

    await s.loadNextPage();
    expect(s.items.value).toHaveLength(21);
    expect(s.items.value[20]?.id).toBe("21");
  });

  it("resets on query change", async () => {
    (breweryService.listBreweries as any)
      .mockResolvedValueOnce([{ id: "1", name: "A" }])
      .mockResolvedValueOnce([{ id: "9", name: "Z" }]);
    
    const s = useBreweriesInfinite();
    await s.loadNextPage();
    expect(s.items.value[0]?.id).toBe("1");

    s.query.value = "new";
    
    // Wait for watch to trigger and loading to complete
    await vi.waitFor(() => {
      expect(s.loading.value).toBe(false);
    });
    
    await nextTick();
    expect(s.items.value[0]?.id).toBe("9");
  });
});
