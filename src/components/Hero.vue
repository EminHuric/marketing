<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="hero">
    <div class="glow-blob hero__glow-1"></div>
    <div class="glow-blob hero__glow-2"></div>

    <div class="container hero__inner">
      <div class="hero__copy" v-reveal>
        <span class="eyebrow">#1 Platforma za reklamiranje</span>
        <h1>
          Povećajte vidljivost<br />
          svog <span class="gold-text">biznisa.</span>
        </h1>
        <p class="hero__desc">
          Pomažemo firmama da kroz naše platforme dođu do većeg broja pregleda,
          novih kupaca i bolje online prisutnosti.
        </p>
        <div class="hero__actions">
          <a href="/#platforme" class="btn btn-primary">
            Reklamiraj se
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <RouterLink to="/klijenti" class="btn btn-outline">Naši klijenti</RouterLink>
        </div>

        <div class="hero__trust">
          <div class="avatars">
            <span></span><span></span><span></span>
          </div>
          <p><b>250+</b> zadovoljnih klijenata</p>
        </div>
      </div>

      <div class="hero__visual" v-reveal="{ delay: 150 }">
        <div class="visual-card glass">
          <div class="visual-card__row">
            <div class="metric">
              <span class="metric__label">Pregleda</span>
              <span class="metric__value">5.3M<sup>+</sup></span>
            </div>
            <div class="metric">
              <span class="metric__label">Pratilaca</span>
              <span class="metric__value">80K<sup>+</sup></span>
            </div>
          </div>
          <div class="visual-card__chart">
            <svg viewBox="0 0 320 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#ffc107" stop-opacity="0.35" />
                  <stop offset="100%" stop-color="#ffc107" stop-opacity="0" />
                </linearGradient>
              </defs>
              <polyline
                points="0,70 40,55 80,60 120,35 160,45 200,20 240,32 280,15 320,25"
                fill="none"
                stroke="#ffc107"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <polygon points="0,70 40,55 80,60 120,35 160,45 200,20 240,32 280,15 320,25 320,100 0,100" fill="url(#chartFill)" />
            </svg>
          </div>
          <div class="visual-card__foot">
            <span class="dot"></span>
            Rast angažovanja +23.5% ovog meseca
          </div>
        </div>

        <div class="floating-badge floating-badge--top glass">
          <span class="floating-badge__icon">📈</span>
          <div>
            <b>132K+</b>
            <small>Klikova</small>
          </div>
        </div>
        <div class="floating-badge floating-badge--bottom glass">
          <span class="floating-badge__icon">⭐</span>
          <div>
            <b>4.9/5</b>
            <small>Ocena klijenata</small>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 90px 0 60px;
  overflow: hidden;
}

.hero__glow-1 {
  width: 520px;
  height: 520px;
  background: rgba(255, 193, 7, 0.16);
  top: -220px;
  left: -160px;
}

.hero__glow-2 {
  width: 420px;
  height: 420px;
  background: rgba(255, 193, 7, 0.08);
  bottom: -180px;
  right: -140px;
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 56px;
  align-items: center;
}

.hero__copy h1 {
  font-size: clamp(36px, 5.2vw, 60px);
  margin: 18px 0 22px;
  letter-spacing: -0.01em;
}

.hero__desc {
  max-width: 480px;
  font-size: 17px;
  margin-bottom: 34px;
}

.hero__actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.hero__trust {
  display: flex;
  align-items: center;
  gap: 14px;
}

.hero__trust p {
  font-size: 14px;
  color: var(--text-muted);
}

.hero__trust b {
  color: var(--text);
}

.avatars {
  display: flex;
}

.avatars span {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px solid var(--bg);
  margin-left: -10px;
  background: linear-gradient(135deg, var(--gold-light), #8a6d00);
}

.avatars span:first-child {
  margin-left: 0;
}

/* visual */
.hero__visual {
  position: relative;
}

.visual-card {
  padding: 28px;
  border-radius: var(--radius-lg);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.45);
}

.visual-card__row {
  display: flex;
  gap: 32px;
  margin-bottom: 24px;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.metric__label {
  font-size: 12.5px;
  color: var(--text-faint);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.metric__value {
  font-family: var(--font-heading);
  font-size: 26px;
  font-weight: 700;
  color: var(--text);
}

.metric__value sup {
  color: var(--gold);
  font-size: 14px;
}

.visual-card__chart {
  height: 100px;
  margin-bottom: 18px;
}

.visual-card__chart svg {
  width: 100%;
  height: 100%;
}

.visual-card__foot {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--text-muted);
  border-top: 1px solid var(--border);
  padding-top: 18px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 8px #4ade80;
}

.floating-badge {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-radius: var(--radius-md);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  animation: float 5s ease-in-out infinite;
}

.floating-badge__icon {
  font-size: 20px;
}

.floating-badge b {
  display: block;
  font-family: var(--font-heading);
  font-size: 15px;
}

.floating-badge small {
  color: var(--text-faint);
  font-size: 11.5px;
}

.floating-badge--top {
  top: -22px;
  right: 10px;
  animation-delay: 0.4s;
}

.floating-badge--bottom {
  bottom: -20px;
  left: -10px;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@media (max-width: 980px) {
  .hero__inner {
    grid-template-columns: 1fr;
  }

  .hero__visual {
    max-width: 460px;
    margin: 0 auto;
  }

  .hero__copy {
    text-align: center;
  }

  .hero__desc {
    margin-left: auto;
    margin-right: auto;
  }

  .hero__actions,
  .hero__trust {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .floating-badge {
    display: none;
  }
}
</style>
