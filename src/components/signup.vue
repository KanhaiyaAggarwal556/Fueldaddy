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
        <label for="name" class="labelfield"> Enter your full name*</label>
        <input
          type="text"
          class="inputfield"
          id="name"
          name="name"
          placeholder=" Enter your name"
          v-model="name"
          required
        />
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
        <!-- This will show validation errors from computed property -->
        <p v-if="emailError" class="error">{{ emailError }}</p>
        <label for="password" class="labelfield"> Enter your password*</label>
        <div class="password-wrapper">
          <input
            :type="showPassword ? 'text' : 'password'"
            class="inputfield"
            id="password"
            v-model="password"
            name="new-password"
            autocomplete="new-password"
            placeholder="Enter your Password"
            required
          />
          <v-icon
            :name="showPassword ? 'hi-eye-off' : 'hi-eye'"
            class="eye-icon"
            @click="togglePassword"
          />
        </div>

        <!-- This will show validation errors from computed property -->
        <p class="error" v-if="passwordError">{{ passwordError }}</p>
        <button type="submit" class="submitButton">Submit</button>
        <p v-if="formError" class="error">{{ formError }}</p>
      </form>
      <div class="auth">
        <button type="button" class="google_auth" @click="signupWithGoogle">
          <v-icon name="fc-google" class="g-icon" /> Sign up with Google
        </button>
      </div>
      <div>
        <router-link to="/login" class="backButton"
          >Already have an Account?</router-link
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
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
// import signupVideo from "../assets/signup.mp4";
const email = ref("");
const password = ref("");
const name = ref("");
const router = useRouter();
const showPassword = ref(false);
const formError = ref("");

addIcons(HiEye, HiEyeOff, FcGoogle);

// checking the email flow
const emailError = computed(() => {
  if (!email.value) return "";
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.value) ? "" : "Invalid email format";
});

// checking the password flow
const passwordError = computed(() => {
  if (!password.value) return ""; // Don't show error if field is empty
  if (password.value.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  const regex = [
    /[A-Z]/, // uppercase letter
    /[a-z]/, // lowercase letter
    /[0-9]/, // number
    /[^A-Za-z0-9]/, // special character
  ];
  const missing = [];
  if (!regex[0].test(password.value)) missing.push("uppercase letter");
  if (!regex[1].test(password.value)) missing.push("lowercase letter");
  if (!regex[2].test(password.value)) missing.push("number");
  if (!regex[3].test(password.value)) missing.push("special character");

  if (missing.length > 0) {
    return `Password must contain at least one ${missing.join(", ")}.`;
  }
  return "";
});

//handling of submit formatting
const handleSubmit = async () => {
  formError.value = ""; // Reset form error on new submission
  // Use computed properties for validation
  if (
    emailError.value ||
    passwordError.value ||
    !name.value ||
    !email.value ||
    !password.value
  ) {
    formError.value = "Please fix the errors and fill all required fields.";
    return;
  }

  try {
    const userCred = await createUserWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value.trim()
    );
    await updateProfile(userCred.user, {
      displayName: name.value.trim(),
    });
    alert("Signup Successfully");
    console.log("you have successfully signed up congrats");
    router.push("/home");
    email.value = "";
    password.value = "";
  } catch (e) {
    console.error("Signup Error:", e.code, e.message);
    if (e.code === "auth/email-already-in-use") {
      formError.value = "This email is already in use. Please login.";
    } else if (e.code === "auth/weak-password") {
      formError.value = "The password is too weak.";
    } else {
      formError.value = "An error occurred during signup. Please try again.";
    }
  }
};
const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

const signupWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    console.log("Google Signup:", result.user);
    router.push("/home");
  } catch (err) {
    console.error("Google Signup Error:", err);
    formError.value = "Google signup failed. Please try again.";
  }
};
</script>