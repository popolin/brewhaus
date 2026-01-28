import { onBeforeUnmount, ref, watch } from "vue";
import type { Brewery } from "@/api/breweries";
import { breweryService } from "@/api/breweries";

const PER_PAGE = 20;

export function useBreweriesInfinite() {
  const items = ref<Brewery[]>([]);
  const page = ref(1);
  const query = ref("");
  const loading = ref(false);
  const hasMore = ref(true);
  const error = ref<string | undefined>(undefined);

  let abort: AbortController | undefined;

  async function loadNextPage() {
    if (loading.value || !hasMore.value) return;

    loading.value = true;
    error.value = undefined;

    abort?.abort();
    abort = new AbortController();

    try {
      const data = await breweryService.listBreweries({
        page: page.value,
        perPage: PER_PAGE,
        query: query.value,
        signal: abort.signal,
      });

      if (page.value === 1) {
        items.value = data;
      } else {
        items.value.push(...data);
      }

      hasMore.value = data.length >= PER_PAGE;
      page.value += 1;
    } catch (e: unknown) {
      if (e instanceof Error && e.name !== "AbortError") {
        error.value = e.message;
      }
    } finally {
      loading.value = false;
    }
  }

  watch(query, () => {
    abort?.abort();
    page.value = 1;
    hasMore.value = true;
    items.value = [];
    void loadNextPage();
  });

  onBeforeUnmount(() => abort?.abort());

  return {
    items,
    query,
    loading,
    error,
    hasMore,
    loadNextPage,
  };
}
