<template>
  <div class="page search-page">
    <GamesNavbar
      v-model:query="query"
      @toggle-menu="menuOpen = true"
    />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      active-category="home"
      @close="menuOpen = false"
    />

    <main id="main-content" class="search-main page-content" tabindex="-1">
      <header class="search-hero">
        <p class="search-kicker font-label">Find a game</p>
        <SectionTitle :title="pageTitle" display align="left" dark />
        <p v-if="query" class="result-hint">
          {{ results.length }} game{{ results.length === 1 ? '' : 's' }} for
          <strong>"{{ query }}"</strong>
        </p>
        <p v-else class="search-lead font-editorial">
          Search by title, genre, or tag.
        </p>
      </header>

      <div v-if="results.length" class="results-grid">
        <GameCard
          v-for="game in results"
          :key="game.src || game.name"
          :game="game"
          variant="portrait"
        />
      </div>

      <div v-else class="empty-state">
        <span class="empty-icon" aria-hidden="true">?</span>
        <p v-if="query" class="empty-title">No matches</p>
        <p v-else class="empty-title">Start typing</p>
        <p class="empty-msg">
          <template v-if="query">No games match your search. Try another keyword.</template>
          <template v-else>Enter a game name or tag in the search bar above.</template>
        </p>
        <router-link to="/games" class="back-link font-label">← Back to games</router-link>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { gamesData, sideMenuCategories, filterGames } from '@/utils/games.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import GameCard from '@/components/GameCard.vue'
import AppFooter from '@/components/AppFooter.vue'

const route = useRoute()

const menuOpen = ref(false)
const query = ref('')

const menuCategories = sideMenuCategories()

const results = computed(() => filterGames(gamesData, query.value))

const pageTitle = computed(() =>
  query.value.trim() ? 'Search Results' : 'Search Games'
)

watch(
  () => route.query.q,
  (q) => {
    query.value = String(q ?? '')
  },
  { immediate: true }
)

</script>

<style scoped>
.search-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  overflow-x: clip;
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.search-main {
  flex: 1;
  padding-top: 24px;
  padding-bottom: 48px;
}

.search-hero {
  margin-bottom: 32px;
  padding: 32px 28px;
  background: var(--ink);
  color: var(--text-on-dark);
  border-radius: var(--radius-xl);
  position: relative;
  overflow: hidden;
}

.search-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 70% at 0% 0%, rgba(var(--accent-rgb), 0.12) 0%, transparent 50%),
    radial-gradient(ellipse 50% 50% at 100% 100%, rgba(var(--accent-secondary-rgb), 0.08) 0%, transparent 45%);
  pointer-events: none;
}

.search-kicker {
  position: relative;
  margin: 0 0 10px;
  color: var(--accent-light);
}

.search-hero :deep(.section-title-wrap) {
  position: relative;
  border-left-color: var(--accent-light);
}

.search-hero :deep(.section-title) {
  color: #fff;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
}

.search-lead {
  position: relative;
  margin: 10px 0 0;
  font-size: 1.0625rem;
  color: rgba(248, 250, 252, 0.6);
}

.result-hint {
  position: relative;
  margin: 12px 0 0;
  color: rgba(248, 250, 252, 0.62);
  font-size: 0.9375rem;
}

.result-hint strong {
  color: var(--accent-light);
  font-weight: 600;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.results-grid :deep(.game-tile) {
  width: 100%;
}

.empty-state {
  text-align: center;
  padding: 56px 24px;
  border-radius: var(--radius-xl);
  background: var(--bg-elevated);
  border: 1px dashed var(--border);
}

.empty-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  margin-bottom: 16px;
  border-radius: 50%;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid rgba(var(--accent-rgb), 0.2);
}

.empty-title {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text);
}

.empty-msg {
  margin: 0 0 24px;
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.5;
  max-width: 28rem;
  margin-left: auto;
  margin-right: auto;
}

.back-link {
  display: inline-flex;
  align-items: center;
  min-height: var(--touch-target-min);
  padding: 10px 20px;
  border-radius: var(--radius-pill);
  color: var(--accent);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: 1px solid rgba(var(--accent-rgb), 0.3);
  background: var(--accent-soft);
  transition:
    background 0.22s ease,
    color 0.22s ease,
    border-color 0.22s ease;
}

.back-link:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

@media (min-width: 1024px) {
  .search-page {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 1100px) {
  .results-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .search-main {
    padding-top: 12px;
  }

  .search-hero {
    padding: 24px 20px;
  }

  .results-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}
</style>
