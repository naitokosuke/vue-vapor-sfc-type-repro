import { createVaporApp } from "vue";
import App from "./App.vue";

// App.vue is a Vapor SFC (<script setup vapor>), so this should type-check.
createVaporApp(App).mount("#app");
