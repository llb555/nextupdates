<template>
  <div class="page legal-page">
    <GamesNavbar
      v-model:query="searchDraft"
      @toggle-menu="menuOpen = true"
      @close="clearSearch"
    />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      active-category="home"
      @close="menuOpen = false"
    />

    <main id="main-content" class="legal-main page-content" tabindex="-1">
      <article class="legal-article">
        <h1 class="legal-title">{{ page.title }}</h1>
        <p class="legal-updated">Last updated: {{ page.updated }}</p>

        <section
          v-for="(section, i) in page.sections"
          :key="i"
          class="legal-section"
        >
          <h2 v-if="section.heading">{{ section.heading }}</h2>
          <p v-for="(para, j) in section.paragraphs" :key="j">{{ para }}</p>
        </section>

        <router-link to="/games" class="back-link">← Back to Home</router-link>
      </article>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { sideMenuCategories } from '@/utils/games.js'

const menuCategories = sideMenuCategories()
import { LEGAL_PAGES } from '@/content/legalPages.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import AppFooter from '@/components/AppFooter.vue'

const props = defineProps({
  pageKey: {
    type: String,
    required: true,
    validator: (v) => Object.prototype.hasOwnProperty.call(LEGAL_PAGES, v),
  },
})

const menuOpen = ref(false)
const searchDraft = ref('')

const page = computed(() => LEGAL_PAGES[props.pageKey])

function clearSearch() {
  searchDraft.value = ''
}
</script>

<style scoped>
.legal-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.legal-main {
  flex: 1;
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
  padding: 24px var(--page-pad-x) 48px;
}

.legal-article {
  background: var(--bg-elevated);
  border-radius: var(--radius-xl);
  padding: 40px 36px;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
}

.legal-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(
    90deg,
    var(--accent-secondary),
    var(--accent-light),
    var(--accent-secondary)
  );
}

.legal-title {
  font-family: var(--font-serif);
  font-size: clamp(1.75rem, 4vw, 2.25rem);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
  padding-top: 8px;
}

.legal-updated {
  font-family: var(--font-mono);
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  margin-bottom: 32px;
}

.legal-section {
  margin-bottom: 28px;
}

.legal-section h2 {
  font-family: var(--font-display);
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
  padding-left: 12px;
  border-left: 3px solid var(--accent);
  color: var(--ink);
}

.legal-section p {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.legal-section p:last-child {
  margin-bottom: 0;
}

.back-link {
  display: inline-flex;
  align-items: center;
  margin-top: 32px;
  padding: 10px 18px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  border-radius: var(--radius-pill);
  border: 1px solid rgba(var(--accent-rgb), 0.25);
  background: var(--accent-soft);
  transition: background 0.22s, color 0.22s, border-color 0.22s;
}

.back-link:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  opacity: 1;
}

@media (min-width: 1024px) {
  .legal-page {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 768px) {
  .legal-main {
    padding: 8px max(12px, env(safe-area-inset-right, 0px))
      max(32px, env(safe-area-inset-bottom, 0px))
      max(12px, env(safe-area-inset-left, 0px));
  }

  .legal-article {
    padding: 22px 16px;
  }

  .back-link {
    min-height: var(--touch-target-min);
  }
}
</style>
