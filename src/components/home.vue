<template>
  <div class="home-container">
    <div class="hero-content">
      <h1 class="title">
        Fuel Prices.<br />
        <span class="highlight">Reimagined.</span>
      </h1>

      <p class="subtitle">
        Real-time fuel price insights, smart tools and a premium experience.
      </p>

      <div class="cta-buttons">
        <button class="btn primary">Check Fuel Prices</button>
        <button class="btn secondary">Explore</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  padding-left: 8vw;
  padding-right: 8vw;
  animation: fadeIn 1.2s ease forwards;
}

.hero-content {
  max-width: 650px;
  animation: slideUp 1.3s ease forwards;
}

.title {
  font-size: 4rem;
  font-weight: 700;
  line-height: 1.1;
  color: #fff;
  margin-bottom: 15px;
  opacity: 0;
  animation: fadeIn 1.4s ease forwards;
}

.highlight {
  color: #4f7cf9a7; /* Golden accent */
}

.subtitle {
  font-size: 1.2rem;
  color: #ddd;
  max-width: 500px;
  margin-bottom: 30px;
  opacity: 0;
  animation: fadeIn 1.6s ease forwards;
}

.cta-buttons {
  display: flex;
  gap: 20px;
}

.btn {
  padding: 12px 28px;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s ease;
}

.primary {
  background: #1277fbd3;
  border: none;
  color: #000;
}

.primary:hover {
  background: #12d933b1;
  transform: translateY(-2px);
}

.secondary {
  background: transparent;
  border: 2px solid #fff;
  color: #fff;
}

.secondary:hover {
  background: #fff;
  color: #000;
  transform: translateY(-2px);
}

/* Animations */

@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: translateY(12px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUp {
  0% {
    opacity: 0;
    transform: translateY(35px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
