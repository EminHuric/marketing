<script setup>
import { useContactSettings } from '../composables/useContactSettings.js'

const { contact } = useContactSettings()
const year = new Date().getFullYear()

const navLinks = [
  { label: 'Početna', to: '/' },
  { label: 'Platforme', to: '/#platforme' },
  { label: 'Klijenti', to: '/klijenti' },
  { label: 'O nama', to: '/o-nama' },
  { label: 'Kontakt', to: '/kontakt' },
]
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <router-link to="/" class="brand">
          <span class="brand__icon">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path
                d="M4 10v4a2 2 0 0 0 2 2h1l2.2 4.5h2.2L9.8 16h1.7l6.5-3.4V7.4L11.5 4H6a2 2 0 0 0-2 2v4z"
                fill="currentColor"
              />
              <circle cx="19" cy="10" r="1.4" fill="currentColor" />
            </svg>
          </span>
          <span class="brand__text">MARKETING<b>OGLASI</b></span>
        </router-link>
        <p>
          Pomažemo lokalnim i regionalnim brendovima da ostvare veću vidljivost
          kroz našu mrežu marketinških platformi.
        </p>
        <div class="footer__social">
          <a href="#" aria-label="Facebook">f</a>
          <a href="https://www.instagram.com/marketing_oglasi" target="_blank" rel="noopener" aria-label="Instagram">ig</a>
          <a href="https://www.tiktok.com/@reklamnimaterijal5" target="_blank" rel="noopener" aria-label="TikTok">tt</a>
          <a href="#" aria-label="YouTube">yt</a>
        </div>
      </div>

      <div class="footer__col">
        <h4>Navigacija</h4>
        <ul>
          <li v-for="link in navLinks" :key="link.label">
            <router-link :to="link.to">{{ link.label }}</router-link>
          </li>
        </ul>
      </div>

      <div class="footer__col">
        <h4>Kontakt</h4>
        <ul>
          <li><a :href="`tel:${contact.phone.replace(/\s+/g, '')}`">{{ contact.phone }}</a></li>
          <li><a :href="`mailto:${contact.email}`">{{ contact.email }}</a></li>
          <li><span>{{ contact.address }}</span></li>
        </ul>
      </div>
    </div>

    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <span>© {{ year }} Marketing Oglasi. Sva prava zadržana.</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  background: var(--bg-soft);
  margin-top: 40px;
}

.footer__inner {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 48px;
  padding: 70px 24px 50px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-heading);
  margin-bottom: 18px;
}

.brand__icon {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: linear-gradient(135deg, var(--gold-light), var(--gold));
  color: #17140a;
}

.brand__text {
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.brand__text b {
  color: var(--gold);
}

.footer__brand p {
  font-size: 14px;
  max-width: 320px;
  margin-bottom: 22px;
}

.footer__social {
  display: flex;
  gap: 10px;
}

.footer__social a {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  border: 1px solid var(--border-strong);
  color: var(--text-muted);
  transition: color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}

.footer__social a:hover {
  color: var(--gold);
  border-color: var(--gold);
  transform: translateY(-3px);
}

.footer__col h4 {
  font-size: 14.5px;
  margin-bottom: 20px;
  color: var(--text);
}

.footer__col ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer__col a,
.footer__col span {
  font-size: 14px;
  color: var(--text-muted);
  transition: color 0.25s ease;
}

.footer__col a:hover {
  color: var(--gold);
}

.footer__bottom {
  border-top: 1px solid var(--border);
}

.footer__bottom-inner {
  padding: 20px 24px;
  font-size: 13px;
  color: var(--text-faint);
  text-align: center;
}

@media (max-width: 760px) {
  .footer__inner {
    grid-template-columns: 1fr;
    gap: 36px;
    padding: 56px 24px 40px;
  }
}
</style>
