<template>
  <div class="not-found-page">
    <GamesNavbar :show-search="false" @toggle-menu="menuOpen = true" />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      active-category="home"
      @close="menuOpen = false"
    />

    <main id="main-content" class="not-found-main page-content" tabindex="-1">
      <p class="code font-display" aria-hidden="true">404</p>
      <h1 class="title font-display">Page not found</h1>
      <p class="message font-editorial">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <div class="actions">
        <router-link to="/games" class="btn-primary">Browse Games</router-link>
        <router-link to="/articles" class="btn-secondary">Articles</router-link>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { sideMenuCategories } from '@/utils/games.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import AppFooter from '@/components/AppFooter.vue'

const menuOpen = ref(false)
const menuCategories = sideMenuCategories()
</script>

<style scoped>
.not-found-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  overflow-x: clip;
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.not-found-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 20px 80px;
}

.code {
  font-size: clamp(4rem, 12vw, 7.5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.06em;
  background: linear-gradient(135deg, var(--accent) 0%, var(--accent-secondary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  opacity: 0.45;
  margin-bottom: 8px;
}

.title {
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 12px;
  color: var(--ink);
}

.message {
  color: var(--text-muted);
  font-size: 1.0625rem;
  max-width: 420px;
  line-height: 1.55;
  margin-bottom: 32px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.btn-primary,
.btn-secondary {
  padding: 12px 28px;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    background 0.22s ease,
    border-color 0.22s ease,
    color 0.22s ease,
    box-shadow 0.22s ease;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
  box-shadow: 0 4px 16px rgba(var(--accent-rgb), 0.3);
}

.btn-primary:hover {
  background: var(--accent-light);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(var(--accent-rgb), 0.4);
}

.btn-secondary {
  border: 1px solid var(--border-strong);
  color: var(--text);
  background: var(--bg-elevated);
}

.btn-secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .not-found-main {
    padding: 32px max(16px, env(safe-area-inset-right, 0px))
      max(40px, env(safe-area-inset-bottom, 0px))
      max(16px, env(safe-area-inset-left, 0px));
  }

  .btn-primary,
  .btn-secondary {
    min-height: var(--touch-target-min);
    padding: 12px 24px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .actions {
    width: 100%;
    max-width: 280px;
  }

  .actions .btn-primary,
  .actions .btn-secondary {
    flex: 1;
    min-width: 0;
  }
}

@media (min-width: 1024px) {
  .not-found-page {
    padding-top: var(--header-h-desktop);
  }
}
</style>
