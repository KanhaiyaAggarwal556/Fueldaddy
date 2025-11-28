<template>
  <nav class="navbar glass-nav" :class="{ 'dark-theme': isDarkTheme }">
    <div class="navbar-container">
      <!-- Logo on the left -->
      <div class="navbar-logo">
        <!-- Replace this with your actual logo -->
        <img src="../assets/fuelbuddy_logo.jpg" alt="Fuelbuddy Logo" class="logo-img" />
        <span class="logo-text">Fueldaddy</span>
      </div>

      <!-- Search bar and Nav links in the middle/right -->
      <div class="navbar-center">
        <!-- Theme Toggle Button -->
        <!-- <button @click="toggleTheme" class="theme-toggle-button">
          <v-icon :name="isDarkTheme ? 'md-lightmode' : 'md-darkmode'" />
        </button> -->

        <div class="search-container">
          <input
            type="text"
            class="glass-input"
            v-model="searchQuery"
            placeholder="Search..."
            @keyup.enter="handleSearch"
          />
          <button @click="handleSearch" class="search-button">
            <v-icon name="bi-search" />
          </button>
        </div>
      </div>

      <div class="navbar-right">
        <ul class="nav-links">
          <li><router-link to="/home">Home</router-link></li>
          <li><router-link to="/about">About</router-link></li>
          <li><router-link to="/contact">Contact</router-link></li>
        </ul>

        <!-- Profile Icon and Dropdown -->
        <div class="profile-container">
          <button @click="toggleDropdown" class="profile-button">
            <v-icon name="fa-user-circle" scale="1.5" />
          </button>
          <div v-if="isDropdownOpen" class="profile-dropdown">
            <div class="dropdown-header">
              <strong>{{ userName }}</strong>
            </div>
            <hr class="dropdown-divider" />
            <a href="#" @click.prevent="handleLogout" class="dropdown-item">
              <v-icon name="md-logout" class="dropdown-icon" />
              Logout
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from "vue";
import { useRouter } from "vue-router";
import { auth } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { addIcons } from "oh-vue-icons";
import {
  BiSearch,
  FaUserCircle,
  MdLogout,
  MdLightmode,
  MdDarkmode,
} from "oh-vue-icons/icons";

addIcons(BiSearch, FaUserCircle, MdLogout, MdLightmode, MdDarkmode);

const isDarkTheme = ref(localStorage.getItem("darkTheme") === "true" || false);

const router = useRouter();
const userName = ref("Guest");
const searchQuery = ref("");
const isDropdownOpen = ref(false);

// Get user's name from Firebase Auth
let unsubscribeAuth;
onMounted(() => {
  unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
    if (user) {
      userName.value = user.displayName || user.email;

      // 🔥 VERY IMPORTANT: force-refresh the token so custom claims appear
      const freshToken = await user.getIdToken(true);

      // Store the token (localStorage OR a state manager)
      localStorage.setItem("hasura_token", freshToken);

      console.log("🔥 Fresh Firebase Token:", freshToken);
    } else {
      userName.value = "Guest";
      localStorage.removeItem("hasura_token");
    }
  });

});

watch(isDarkTheme, (newTheme) => {
  localStorage.setItem("darkTheme", newTheme);
});

const toggleTheme = () => {
  isDarkTheme.value = !isDarkTheme.value;
};

onUnmounted(() => {
  if (unsubscribeAuth) {
    unsubscribeAuth();
  }
});

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const handleSearch = () => {
  if (!searchQuery.value.trim()) return;
  // Implement your search logic here, e.g., navigate to a search results page
  console.log("Searching for:", searchQuery.value);
  // Example: router.push({ path: '/search', query: { q: searchQuery.value } });
  searchQuery.value = "";
};

const handleLogout = async () => {
  try {
    await signOut(auth);
    console.log("User logged out");
    router.push("/login");
  } catch (error) {
    console.error("Error logging out:", error);
    alert("Failed to log out. Please try again.");
  }
};
</script>

<style scoped>
.navbar {
  background-color: #03035275;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 0 2rem;
  height: 70px;
  display: flex;
  align-items: center;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.dark-theme {
  background-color: #333;
}

.navbar-container {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-logo {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: #333;
}

.searchbar{
  background-color: #a0a0a346;
  outline: none;
  border: none;
}
.logo-img {
  height: 30px; /* Adjusted logo size */
  margin-right: 10px;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: bold;
}

.search-container {
  display: flex;
  align-items: center;
  margin-left: 1rem; /* Add some spacing */
}

.search-container input {
  border: 1px solid #ccc;
  border-radius: 20px;
  padding: 8px 15px;
  width: 250px;
  
}

.search-button {
  background: none;
  border: none;
  cursor: pointer;
  margin-left: -35px;
  color: #666;
}
/* Larger search bar */
.search-container input {
  width: 600px; /* Increased width */
}

.theme-toggle-button {
  background: none;
  border: none;
  cursor: pointer;
  color: #666;
  margin-right: 1rem;
}

.dark-theme .navbar-logo,
.dark-theme .nav-links a,
.dark-theme .search-container input {
  color: #fff;
}

.navbar-right {
  display: flex;
  align-items: center;
}

.nav-links {
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
}

.nav-links li {
  margin-left: 2rem;
}

.nav-links a {
  text-decoration: none;
  color: #555;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-links a:hover,
.nav-links a.router-link-exact-active {
  color: #5867e8;
}

.profile-container {
  position: relative;
  margin-left: 2rem;
}

.profile-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
}

.profile-dropdown {
  position: absolute;
  top: 150%;
  right: 0;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 200px;
  z-index: 100;
  padding: 0.5rem 0;
}

.dropdown-header {
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  color: #666;
}

.dropdown-divider {
  border: 0;
  border-top: 1px solid #eee;
  margin: 0.5rem 0;
}

.dropdown-item {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: #333;
  font-size: 1rem;
}

.dropdown-item:hover {
  background-color: #f5f5f5;
}

.dropdown-icon {
  margin-right: 0.75rem;
}
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  height: 75px;
  z-index: 10;
  display: flex;
  align-items: center;
  padding: 0 4rem;
  transition: 0.3s ease;
}

/* Glassmorphism Effect */
.glass-nav {
  backdrop-filter: blur(18px);
  background: rgba(0, 0, 0, 0.25);
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

/* Logo + Text */
.navbar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-img {
  height: 36px;
}

.logo-text {
  font-size: 1.6rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: 1px;
}

/* Center Section */
.navbar-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

/* Glass Search Box */
.glass-input {
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: white;
  padding: 12px 18px;
  border-radius: 50px;
  width: 500px;
  font-size: 1rem;
  transition: 0.3s ease;
}

.glass-input::placeholder {
  color: #eee;
}

.glass-input:focus {
  background: rgba(255, 255, 255, 0.25);
  outline: none;
}

/* Search Button */
.search-button {
  margin-left: -40px;
  background: none;
  border: none;
  cursor: pointer;
  color: white;
}

/* Navigation Links */
.navbar-right {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav-links a {
  color: #eee;
  font-size: 1.05rem;
  text-decoration: none;
  font-weight: 500;
  transition: 0.25s ease;
}

.nav-links a:hover {
  color: #f9c74f; /* Premium gold accent */
  text-shadow: 0 0 10px rgba(249, 199, 79, 0.8);
}

/* Profile Icon */
.profile-button {
  color: white;
}

.profile-container {
  position: relative;
}

.profile-dropdown {
  background: rgba(30, 30, 30, 0.85);
  backdrop-filter: blur(15px);
  color: white;
  border-radius: 10px;
  padding: 0.5rem 0;
  width: 220px;
  position: absolute;
  top: 120%;
  right: 0;
  box-shadow: 0 4px 15px rgba(0,0,0,0.3);
}

/* Dropdown Hover */
.dropdown-item {
  color: #ddd;
}
.dropdown-item:hover {
  background-color: rgba(255, 255, 255, 0.12);
}

/* Mobile Friendly */
@media (max-width: 900px) {
  .glass-input {
    width: 220px;
  }
}

</style>
