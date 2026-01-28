<script setup lang="ts">
import { ref, watch } from "vue";
import InputText from "primevue/inputtext";

const props = withDefaults(
  defineProps<{
    modelValue: string;
    debounceMs?: number;
  }>(),
  { debounceMs: 300 }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const local = ref(props.modelValue);
let timeout: ReturnType<typeof setTimeout> | undefined;

watch(
  () => props.modelValue,
  (v) => (local.value = v)
);

watch(local, (v) => {
  clearTimeout(timeout);
  timeout = setTimeout(() => emit("update:modelValue", v), props.debounceMs);
});
</script>

<template>
  <InputText v-model="local" placeholder="Search breweries…" style="width: 100%" />
</template>
