// router/index.js
import { createRouter, createWebHistory } from "vue-router";
import Home from "../page/index.vue";
import Login from "../components/login.vue";
import Signup from "../components/signup.vue";

import { auth } from "../firebase";

const routes = [
  { path: "/", component: Home, meta: { requiresAuth: true } },
  { path: "/home", component: Home, meta: { requiresAuth: true } },
  { path: "/login", component: Login },
  { path: "/signup", component: Signup },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 🔥 Minimal Guard
router.beforeEach((to, from, next) => {
  const user = auth.currentUser; // Firebase gives current user instantly

  if (to.meta.requiresAuth && !user) {
    return next("/login");
  }

  // If logged in, block login/signup page
  if ((to.path === "/login" || to.path === "/signup") && user) {
    return next("/home");
  }

  next();
});

export default router;
