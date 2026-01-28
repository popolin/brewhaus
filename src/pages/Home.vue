<script setup lang="ts">
import { onMounted } from "vue";
import { useBreweriesInfinite } from "@/composables/useBreweriesInfinite";
import BreweryCard from "@/components/BreweryCard.vue";
import SearchInput from "@/components/SearchInput.vue";
import Skeleton from "primevue/skeleton";
import Card from "primevue/card";
import Button from "primevue/button";
import Message from "primevue/message";

const { items, query, loading, error, hasMore, loadNextPage } = useBreweriesInfinite();

onMounted(() => loadNextPage());
</script>

<template>
  <div class="page">
    <header class="header">
      <h1 class="title">Brewhaus</h1>
      <p class="subtitle">Discover breweries via Open Brewery API</p>
      <SearchInput v-model="query" :debounce-ms="300" />
    </header>

    <main class="list">
      <template v-if="loading && items.length === 0">
        <Card v-for="i in 6" :key="i">
          <template #content>
            <Skeleton width="60%" height="1.5rem" />
            <Skeleton width="40%" height="1rem" style="margin-top: 0.5rem" />
          </template>
        </Card>
      </template>

      <BreweryCard v-for="b in items" :key="b.id" :brewery="b" />
    </main>

    <Message v-if="error" severity="error" :closable="false">
      {{ error }}
      <template #icon>
        <Button label="Retry" icon="pi pi-refresh" text size="small" @click="loadNextPage" />
      </template>
    </Message>

    <div v-if="hasMore" class="load-more">
      <Button label="Load More" icon="pi pi-arrow-down" :loading="loading" @click="loadNextPage" />
    </div>
    <div v-else-if="items.length > 0" class="status">No more results.</div>
  </div>
</template>

<style scoped>
.page {
  max-width: 980px;
  margin: 0 auto;
  padding: 24px 16px 48px;
}
.header {
  display: grid;
  gap: 12px;
  margin-bottom: 16px;
}
.title {
  font-size: 28px;
  margin: 0;
}
.subtitle {
  margin: 0;
  opacity: 0.8;
}
.list {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.status {
  text-align: center;
  opacity: 0.75;
  margin: 16px 0;
  display: flex;
  justify-content: center;
}
.load-more {
  display: flex;
  justify-content: center;
  margin: 24px 0;
}
</style>
