<template>
  <div class="game-detail-page">
    <header class="detail-header" role="banner">
      <button type="button" class="back-btn" aria-label="Back" @click="goBack">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <h1 v-if="game" class="header-title serif-title">{{ game.name }}</h1>
      <ShareActions
        v-if="game"
        v-bind="gameShare"
        class="header-share"
        group-label="Share this game"
      />
    </header>

    <div v-if="!game" class="state-box page-content">
      <p class="state-title">Game not found</p>
      <p class="state-msg">This game may have been removed or the link is incorrect.</p>
      <div class="state-actions">
        <router-link to="/games" class="btn-primary">Browse Games</router-link>
        <button type="button" class="btn-secondary" @click="goBack">Go back</button>
      </div>
    </div>

    <div v-else id="main-content" class="detail-body page-content" tabindex="-1">
      <div class="detail-layout">
        <div class="main-col">
          <CasinoEntertainmentNotice v-if="showCasinoDisclaimer" />

          <GamePreviewCard
            :game="game"
            title-id="game-hero-title"
            :paused="isPlaying"
            @play="startPlay"
          />

          <section v-if="game.desc" class="desc-card game-desc-html" v-html="game.desc" />

          <section v-else-if="game.description" class="desc-card">
            <h3>Game Overview</h3>
            <p>{{ game.description }}</p>
          </section>

          <section class="related-section">
            <h2 class="related-heading">Related Games</h2>
            <div class="related-grid">
              <RelatedGameCard
                v-for="item in related"
                :key="'rel-' + item.name"
                :game="item"
              />
            </div>
          </section>
        </div>

        <aside class="sidebar">
          <h2 class="sidebar-heading">Articles</h2>
          <div class="sidebar-list">
            <SidebarArticleItem
              v-for="item in sidebarArticles"
              :key="'art-' + item.slug"
              :article="item"
            />
          </div>
          <router-link to="/articles" class="sidebar-more">View all articles →</router-link>
        </aside>
      </div>
    </div>

    <AppFooter />

    <GameIframeOverlay
      v-if="isPlaying && embedUrl"
      :url="embedUrl"
      :title="game?.name"
      :horizontal="isLandscapeGame"
      :show-casino-notice="showCasinoDisclaimer"
      @close="isPlaying = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  findGameByPath,
  getGameEmbedUrl,
  relatedGames,
  gamesData,
  isCasinoStyleGame,
} from '@/utils/games.js'
import { sidebarArticlesForGame } from '@/utils/articles.js'
import { isHorizontalGame } from '@/utils/a11y.js'
import CasinoEntertainmentNotice from '@/components/CasinoEntertainmentNotice.vue'
import GamePreviewCard from '@/components/GamePreviewCard.vue'
import SidebarArticleItem from '@/components/SidebarArticleItem.vue'
import RelatedGameCard from '@/components/RelatedGameCard.vue'
import GameIframeOverlay from '@/components/GameIframeOverlay.vue'
import ShareActions from '@/components/ShareActions.vue'
import AppFooter from '@/components/AppFooter.vue'
import { gameSharePayload } from '@/utils/share.js'

const props = defineProps({
  path: { type: String, required: true },
})

const router = useRouter()
const route = useRoute()
const isPlaying = ref(false)

function scrollDetailToTop() {
  window.scrollTo(0, 0)
}

const game = computed(() => findGameByPath(props.path))
const isLandscapeGame = computed(() => isHorizontalGame(game.value))

onMounted(() => {
  scrollDetailToTop()
  nextTick(scrollDetailToTop)
  if (!game.value) {
    router.replace({ name: 'not-found' })
  }
})

watch(
  () => route.params.path,
  () => {
    scrollDetailToTop()
    nextTick(scrollDetailToTop)
  },
)
const embedUrl = computed(() => (game.value ? getGameEmbedUrl(game.value.src) : ''))
const sidebarArticles = computed(() => sidebarArticlesForGame(game.value, 5))
const related = computed(() => relatedGames(game.value, gamesData, 6))

const gameShare = computed(() =>
  game.value ? gameSharePayload(game.value) : { url: '' }
)

const showCasinoDisclaimer = computed(() => isCasinoStyleGame(game.value))

function startPlay() {
  if (!game.value) return
  isPlaying.value = true
}

function goBack() {
  if (isPlaying.value) {
    isPlaying.value = false
    return
  }
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/games')
  }
}
</script>

<style scoped>
.game-detail-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--bg);
}

.detail-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  padding: 12px 56px;
  background: var(--ink);
  color: var(--text-on-dark);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 4px 24px rgba(11, 16, 32, 0.2);
}

.back-btn {
  position: absolute;
  left: 16px;
  color: var(--accent-light);
  display: flex;
  align-items: center;
  padding: 8px;
  border-radius: 10px;
  transition: background 0.2s, color 0.2s;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.header-title {
  font-family: var(--font-display);
  font-size: clamp(1rem, 3vw, 1.375rem);
  font-weight: 700;
  text-align: center;
  line-height: 1.3;
  letter-spacing: -0.02em;
  max-width: calc(100% - 112px);
  padding: 0 8px;
}

.header-share {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
}

.detail-body {
  padding-top: 8px;
}

.detail-layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 24px;
  align-items: start;
}

.main-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.desc-card {
  background: var(--bg-elevated);
  border-radius: var(--radius-lg);
  padding: 24px 28px;
  color: var(--text);
  line-height: 1.65;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
}

.desc-card h3 {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 10px;
  padding-left: 12px;
  border-left: 3px solid var(--accent);
}

.desc-card h3:not(:first-child) {
  margin-top: 22px;
}

.desc-card p {
  margin: 0 0 8px;
  color: var(--text-secondary);
  font-size: 15px;
}

.related-section {
  margin-top: 12px;
}

.related-heading {
  font-family: var(--font-display);
  font-size: clamp(1.375rem, 3vw, 1.75rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 20px;
  padding-left: 14px;
  border-left: 3px solid var(--accent-secondary);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: sticky;
  top: 72px;
  padding: 20px 18px;
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
}

.sidebar-heading {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  line-height: 1.3;
  color: var(--accent-secondary);
  margin: 0;
}

.sidebar-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sidebar-more {
  margin-top: 4px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  text-decoration: none;
  padding: 8px 0;
  transition: color 0.2s, transform 0.2s;
}

.sidebar-more:hover {
  color: var(--accent-secondary);
  transform: translateX(3px);
  text-decoration: none;
}

.sidebar-more:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 4px;
}

.state-box {
  padding: 80px 20px;
  text-align: center;
  max-width: 420px;
  margin: 0 auto;
}

.state-title {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 8px;
}

.state-msg {
  color: var(--text-muted);
  font-size: 15px;
  margin-bottom: 24px;
}

.state-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.state-actions .btn-primary {
  padding: 12px 28px;
  background: var(--accent);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  border-radius: var(--radius-pill);
  transition: background 0.2s, transform 0.2s;
}

.state-actions .btn-primary:hover {
  background: var(--accent-light);
  transform: translateY(-1px);
}

.state-actions .btn-secondary {
  padding: 12px 28px;
  border: 1px solid var(--border-strong);
  color: var(--text);
  font-size: 15px;
  border-radius: var(--radius-pill);
  transition: border-color 0.2s, color 0.2s;
}

.state-actions .btn-secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
}

@media (max-width: 960px) {
  .detail-layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
  }

  .related-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .detail-header {
    padding-top: calc(10px + var(--safe-top));
  }

  .header-title {
    max-width: calc(100% - 104px);
    font-size: clamp(16px, 4.2vw, 22px);
  }
}

@media (max-width: 520px) {
  .related-grid {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .desc-card {
    padding: 18px 16px;
  }

  .game-desc-html h3 {
    font-size: 16px;
  }

  .game-desc-html p {
    font-size: 14px;
  }
}
</style>

<style>
/* v-html desc from games.js */
.game-desc-html h3 {
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 10px;
  color: var(--text);
}

.game-desc-html h3:not(:first-child) {
  margin-top: 22px;
}

.game-desc-html p {
  margin: 0 0 8px;
  color: var(--text-secondary);
  font-size: 15px;
  line-height: 1.65;
}
</style>
