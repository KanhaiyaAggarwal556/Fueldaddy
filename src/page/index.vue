<template>
  <div class="page-container">
    <!-- <div class="video-background">
      <video autoplay loop muted playsinline>
        <source src="../assets/home_video.mp4" type="video/mp4" />
      </video>
      <div class="video-overlay"></div> -->
    <!-- </div> -->

    <div class="content">
      <Navbar />
      <Home />
    </div>
  </div>
</template>

<script setup>
import Navbar from "../components/navbar.vue";
import Home from "../components/home.vue";
</script>

<style scoped>
.page-container {
  position: relative;
  height: 100vh;
  width: 100%;
  overflow: hidden; /* Ensures video doesn't cause scrollbars */
}

.video-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 9 0%;
  z-index: -1; /* Places it behind the content */
}

.video-background video {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Makes the video cover the container */
}

.video-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(
    0,
    0,
    0,
    0.5
  ); /* Black overlay with 50% opacity for the "faded" look */
}

.content {
  position: relative;
  z-index: 1; /* Ensures content is on top of the video and overlay */
  height: 100%;
}
</style>
