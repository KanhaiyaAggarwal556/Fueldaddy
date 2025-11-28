<template>
  <video class="videopage" autoplay loop muted>
    <source src="../assets/video.mp4" type="video/mp4" />
  </video>
  <div class="mainPage">
    <div class="container">
      <div class="heading_bar">
        <h1 class="heading">Fueldaddy</h1>
      </div>

      <form
        method="post"
        autocomplete="on"
        @submit.prevent="handleSubmit"
        class="formPage"
      >
        <label for="email" class="labelfield"> Enter your email id*</label>
        <input
          type="email"
          class="inputfield"
          id="email"
          name="username"
          autocomplete="username"
          placeholder=" Enter your Email"
          v-model="email"
          required
        />
        <p v-if="emailError" class="error">{{ emailError }}</p>
        <label for="password" class="labelfield"> Enter your password*</label>
        <div class="password-wrapper">
          <input
            :type="showPassword ? 'text' : 'password'"
            class="inputfield"
            id="password"
            v-model="password"
            name="new-password"
            autocomplete="current-password"
            placeholder="Enter your Password"
            required
          />
          <v-icon
            :name="showPassword ? 'hi-eye-off' : 'hi-eye'"
            class="eye-icon"
            @click="togglePassword"
          />
        </div>
        <button type="submit" class="submitButton">Submit</button>
        <p v-if="formError" class="error">{{ formError }}</p>
      </form>
      <div class="auth">
        <button type="button" class="google_auth" @click="signinWithGoogle">
          <v-icon name="fc-google" class="g-icon" /> Sign in with Google
        </button>
      </div>
      <div>
        <router-link to="/signup" class="backButton"
          >Don't have an Account?</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import "./AuthStyle.css";
import { addIcons } from "oh-vue-icons";
import { HiEye, HiEyeOff, FcGoogle } from "oh-vue-icons/icons";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

// import loginVideo from "../assets/login.mp4";
const email = ref("");
const password = ref("");
const formError = ref("");
const router = useRouter();
const showPassword = ref(false);



addIcons(HiEye, HiEyeOff, FcGoogle);

const emailError = computed(() => {
  if (!email.value) return ""; // no error when empty
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.value) ? "" : "Invalid email format";
});

const handleSubmit = async () => {
  formError.value = "";
  if (emailError.value || !email.value || !password.value) {
    formError.value = "Please enter a valid email and password.";
    return;
  }

  try {

    const userCredential = await signInWithEmailAndPassword(
  auth,
  email.value.trim(),
  password.value.trim()
);
const token = await userCredential.user.getIdToken(true);
console.log("Firebase Token:", token);
    console.log("Login successful");
    router.push("/home");
    email.value = "";
    password.value = "";
  } catch (error) {
    console.error("Login Error:", error.code, error.message);
    if (
      error.code === "auth/user-not-found" ||
      error.code === "auth/wrong-password" ||
      error.code === "auth/invalid-credential"
    ) {
      formError.value = "Invalid credentials. Please try again.";
    } else {
      formError.value = "An error occurred during login. Please try again.";
    }
  }
};
const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

const signinWithGoogle = async () => {
  try {
    formError.value = "";
    const result = await signInWithPopup(auth, googleProvider);

    console.log("Google Signin:", result.user);
    router.push("/home");
  } catch (err) {
    console.error("Google Signin Error:", err);
    formError.value = "Google sign-in failed. Please try again.";
  }
};
</script>

