<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import type { Brewery } from "@/api/breweries";
import { breweryService, BreweryNotFoundError } from "@/api/breweries";
import Card from "primevue/card";
import Button from "primevue/button";
import Skeleton from "primevue/skeleton";
import Message from "primevue/message";

const route = useRoute();
const router = useRouter();
const brewery = ref<Brewery | null>(null);
const loading = ref(false);
const error = ref<string | undefined>(undefined);

const fetchBrewery = async () => {
  const id = String(route.params.id);
  loading.value = true;
  error.value = undefined;
  brewery.value = null;

  try {
    brewery.value = await breweryService.getBreweryById(id);
  } catch (e: unknown) {
    error.value = e instanceof BreweryNotFoundError ? e.message : "Unexpected error";
  } finally {
    loading.value = false;
  }
};

onMounted(() => fetchBrewery());
</script>

<template>
  <div class="page">
    <Button label="Back" icon="pi pi-arrow-left" outlined @click="router.push('/')" />

    <Card v-if="loading" class="details-card">
      <template #title>
        <Skeleton width="70%" height="2rem" />
      </template>
      <template #content>
        <Skeleton width="40%" height="1.5rem" />
        <Skeleton width="60%" height="1rem" style="margin-top: 1rem" />
      </template>
    </Card>

    <Message v-else-if="error" severity="error" :closable="false" style="margin-top: 14px">
      {{ error }}
      <template #icon>
        <Button label="Retry" icon="pi pi-refresh" text size="small" @click="fetchBrewery" />
      </template>
    </Message>

    <Card v-else-if="brewery" class="details-card">
      <template #title>
        {{ brewery.name }}
      </template>

      <template #content>
        <div class="meta">
          <span class="pill">{{ brewery.brewery_type ?? "brewery" }}</span>
          <span class="muted">{{
            [brewery.city, brewery.state, brewery.country].filter(Boolean).join(", ")
          }}</span>
        </div>

        <dl class="dl">
          <div v-if="brewery.street">
            <dt>Street</dt>
            <dd>{{ brewery.street }}</dd>
          </div>
          <div v-if="brewery.postal_code">
            <dt>Postal code</dt>
            <dd>{{ brewery.postal_code }}</dd>
          </div>
          <div v-if="brewery.website_url">
            <dt>Website</dt>
            <dd>
              <a :href="brewery.website_url" target="_blank" rel="noreferrer">{{
                brewery.website_url
              }}</a>
            </dd>
          </div>
        </dl>
      </template>
    </Card>
  </div>
</template>

<style scoped>
.page {
  max-width: 880px;
  margin: 0 auto;
  padding: 24px 16px 48px;
}
.details-card {
  margin-top: 14px;
}
.meta {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 14px;
}
.pill {
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid var(--surface-border);
}
.muted {
  opacity: 0.75;
  font-size: 13px;
}
.dl {
  display: grid;
  gap: 10px;
}
dt {
  font-weight: 650;
  opacity: 0.9;
}
dd {
  margin: 4px 0 0;
  opacity: 0.9;
}
a {
  color: inherit;
  text-decoration: underline;
}
</style>
