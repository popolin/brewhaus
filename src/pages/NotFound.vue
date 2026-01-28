<script setup lang="ts">
import { useRouter } from "vue-router";
import Card from "primevue/card";
import Button from "primevue/button";

const router = useRouter();
</script>

<template>
  <div class="page">
    <Card class="not-found-card">
      <template #title>404 - Page Not Found</template>
      <template #content>
        <p class="message">The page you're looking for doesn't exist.</p>
        <Button label="Go Home" icon="pi pi-home" @click="router.push('/')" />
      </template>
    </Card>
  </div>
</template>

<style scoped>
.page {
  max-width: 600px;
  margin: 0 auto;
  padding: 48px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
}
.message {
  margin-bottom: 16px;
  opacity: 0.85;
}
</style>
