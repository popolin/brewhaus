import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import "./style.css";

import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import "primeicons/primeicons.css";

createApp(App)
  .use(router)
  .use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: ".dark-mode",
        cssLayer: false,
      },
    },
    ripple: true,
  })
  .mount("#app");
