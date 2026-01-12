import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./style.css";   // 🔴 THIS LINE IS CRITICAL

const app = createApp(App);

app.use(router);
app.mount("#app");
