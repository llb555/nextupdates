<template>
  <footer class="app-footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <p class="footer-logo font-display">Nextupdates</p>
        <p class="footer-blurb font-editorial">
          Free browser games and original reads — no installs, no accounts required.
        </p>
      </div>
      <nav class="footer-nav" aria-label="Site links">
        <router-link to="/about">About</router-link>
        <router-link to="/privacy">Privacy</router-link>
        <router-link to="/terms">Terms</router-link>
        <router-link to="/articles">Articles</router-link>
      </nav>
    </div>
    <p class="copyright font-label">
      © {{ year }} {{ siteName }} · All rights reserved
    </p>
  </footer>
</template>

<script setup>
import { SITE_COPYRIGHT_BRAND } from '@/config/site.js'

const siteName = SITE_COPYRIGHT_BRAND
const year = new Date().getFullYear()
</script>

<style scoped>
.app-footer {
  position: relative;
  background: var(--ink);
  color: var(--text-on-dark);
  padding: 48px 28px max(32px, env(safe-area-inset-bottom, 0px));
  margin-top: auto;
  overflow: hidden;
}

.app-footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(
    90deg,
    var(--accent-secondary) 0%,
    var(--accent-light) 50%,
    var(--accent-secondary) 100%
  );
}

.app-footer::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 80% at 100% 0%, rgba(var(--accent-rgb), 0.08) 0%, transparent 50%),
    radial-gradient(ellipse 40% 60% at 0% 100%, rgba(var(--accent-secondary-rgb), 0.06) 0%, transparent 45%);
  pointer-events: none;
}

.footer-grid {
  position: relative;
  z-index: 1;
  max-width: var(--max-width);
  margin: 0 auto 32px;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 32px;
  align-items: start;
}

.footer-logo {
  margin: 0 0 12px;
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
}

.footer-blurb {
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.55;
  color: rgba(248, 250, 252, 0.65);
  max-width: 24rem;
}

.footer-nav {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 24px;
  justify-items: end;
}

.footer-nav a {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(248, 250, 252, 0.55);
  padding: 4px 0;
  transition: color 0.2s, transform 0.2s;
}

.footer-nav a:hover {
  color: var(--accent-light);
  transform: translateX(3px);
}

.copyright {
  position: relative;
  z-index: 1;
  max-width: var(--max-width);
  margin: 0 auto;
  text-align: center;
  color: rgba(248, 250, 252, 0.35);
  font-size: 0.625rem;
}

@media (max-width: 768px) {
  .app-footer {
    padding: 36px 16px max(28px, env(safe-area-inset-bottom, 0px));
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .footer-nav {
    justify-items: start;
    grid-template-columns: 1fr 1fr;
  }
}
</style>
