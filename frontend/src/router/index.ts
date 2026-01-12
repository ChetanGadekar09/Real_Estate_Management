import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import AdminLogin from "../views/AdminLogin.vue";
import AdminDashboard from "../views/AdminDashboard.vue";
import ManageProperties from "../views/ManageProperties.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/admin/login", component: AdminLogin },
  { path: "/admin/dashboard", component: AdminDashboard },
  { path: "/admin/properties", component: ManageProperties }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
