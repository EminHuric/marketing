<script setup>
const values = [
  {
    title: 'Pouzdanost',
    description: 'Gradimo dugoročne odnose sa klijentima kroz transparentan i dosledan rad.',
    icon: '🛡️',
  },
  {
    title: 'Veliki domet',
    description: 'Naša mreža platformi svakodnevno dopire do hiljada potencijalnih kupaca.',
    icon: '🌐',
  },
  {
    title: 'Kreativne kampanje',
    description: 'Osmišljavamo sadržaj koji privlači pažnju i ostavlja utisak.',
    icon: '✨',
  },
  {
    title: 'Profesionalna podrška',
    description: 'Tu smo za vas od početka do kraja kampanje, uvek dostupni.',
    icon: '🤝',
  },
]
</script>

<template>
  <section class="section about-page">
    <div class="container">
      <div class="about__hero">
        <div class="about__copy" v-reveal>
          <span class="eyebrow">O nama</span>
          <h2>
            Gradimo mostove između <span class="gold-text">brendova</span> i njihovih kupaca.
          </h2>
          <p class="about__text">
            Naš cilj je da pomognemo lokalnim i regionalnim brendovima da ostvare što veću
            vidljivost na društvenim mrežama i internet platformama. Kroz naše marketinške
            profile i mrežu platformi omogućavamo firmama da predstave svoje proizvode i usluge
            hiljadama potencijalnih kupaca svakog dana.
          </p>
        </div>

        <div class="about__stat-panel glass" v-reveal="{ delay: 120 }">
          <div class="about__stat">
            <b>5+</b>
            <span>Godina iskustva</span>
          </div>
          <div class="about__stat">
            <b>250+</b>
            <span>Zadovoljnih klijenata</span>
          </div>
          <div class="about__stat">
            <b>13K+</b>
            <span>Objavljenih oglasa</span>
          </div>
          <div class="about__stat">
            <b>5.3M+</b>
            <span>Generisanih pregleda</span>
          </div>
        </div>
      </div>

      <div class="values-grid">
        <div
          v-for="(value, i) in values"
          :key="value.title"
          class="value-card glass card-hover"
          v-reveal="{ delay: i * 90 }"
        >
          <span class="value-card__icon">{{ value.icon }}</span>
          <h3>{{ value.title }}</h3>
          <p>{{ value.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about__hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 56px;
  align-items: center;
  margin-bottom: 90px;
}

.about__copy h2 {
  font-size: clamp(28px, 4vw, 40px);
  margin: 18px 0 22px;
}

.about__text {
  font-size: 16px;
}

.about__stat-panel {
  padding: 30px;
  border-radius: var(--radius-lg);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.about__stat {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.about__stat b {
  font-family: var(--font-heading);
  font-size: 26px;
  color: var(--gold);
}

.about__stat span {
  font-size: 13px;
  color: var(--text-muted);
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.value-card {
  padding: 28px 24px;
  border-radius: var(--radius-md);
  text-align: left;
}

.value-card__icon {
  font-size: 26px;
  display: inline-block;
  margin-bottom: 16px;
}

.value-card h3 {
  font-size: 17px;
  margin-bottom: 8px;
}

.value-card p {
  font-size: 14px;
}

@media (max-width: 980px) {
  .about__hero {
    grid-template-columns: 1fr;
  }

  .values-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .about__stat-panel {
    grid-template-columns: 1fr 1fr;
  }

  .values-grid {
    grid-template-columns: 1fr;
  }
}
</style>
