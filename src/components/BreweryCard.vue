<script setup lang="ts">
import type { Brewery } from "@/api/breweries";
import Card from "primevue/card";
import Tag from "primevue/tag";

defineProps<{ brewery: Brewery }>();
</script>

<template>
  <RouterLink :to="`/breweries/${brewery.id}`" class="link">
    <Card class="brew-card">
      <template #title>
        {{ brewery.name }}
      </template>

      <template #content>
        <div class="meta">
          <Tag :value="brewery.brewery_type ?? 'brewery'" severity="secondary" />
          <span class="location">
            {{ [brewery.city, brewery.state].filter(Boolean).join(", ") }}
          </span>
        </div>
      </template>
    </Card>
  </RouterLink>
</template>

<style scoped>
.link {
  text-decoration: none;
  color: inherit;
  display: block;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}
.link:hover {
  transform: translateY(-2px);
}
.link:hover :deep(.p-card) {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
.meta {
  display: flex;
  gap: 10px;
  align-items: center;
}
.location {
  opacity: 0.75;
  font-size: 13px;
}
</style>
