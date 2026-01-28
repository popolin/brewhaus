import { createRouter, createWebHistory } from "vue-router";
import Home from "@/pages/Home.vue";
import BreweryDetails from "@/pages/BreweryDetails.vue";
import NotFound from "@/pages/NotFound.vue";

const UUID_PATTERN = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: Home },
    { path: "/breweries", redirect: "/" },
    {
      path: `/breweries/:id(${UUID_PATTERN})`,
      name: "brewery-details",
      component: BreweryDetails,
      props: true,
    },
    { path: "/:pathMatch(.*)*", name: "not-found", component: NotFound },
  ],
});
