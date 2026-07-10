<template>
  <div class="page games-page">
    <GamesNavbar
      v-model:query="searchDraft"
      :show-articles-shortcut="isHomeView"
      @toggle-menu="menuOpen = true"
      @close="clearSearch"
    />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      :active-category="activeCategory"
      @close="menuOpen = false"
    />

    <main
      id="main-content"
      class="games-main page-content"
      :class="{ 'games-main--category': !isHomeView }"
      tabindex="-1"
    >
      <template v-if="isHomeView">
        <header class="home-intro">
          <p class="home-eyebrow font-label">Nextupdates arcade</p>
          <h1 class="home-title font-display">
            Games that load<br /><em>before</em> you finish scrolling.
          </h1>
        </header>

        <HeroMosaic :games="carousel" />

        <TrendingStrip :games="trending" />

        <section class="home-editorial surface-dark" aria-label="Editor picks">
          <div class="editorial-inner">
            <EditorChoiceArticles :articles="editorArticles" embedded dark />
            <div class="editorial-games">
              <p class="editorial-games-label font-label">Staff picks</p>
              <FeaturedGamesRow :games="featuredPair" stacked />
            </div>
          </div>
        </section>
      </template>

      <div
        id="all-categories"
        class="categories-wrap"
        :class="{ 'categories-wrap--home': isHomeView }"
      >
        <CategorySection
          v-for="section in categorySections"
          :key="section.type"
          :type="section.type"
          :games="section.games"
          :limit="isHomeView ? 8 : undefined"
          :variant="isHomeView ? 'grid' : 'scroll'"
        />
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
defineOptions({ name: 'GamesHome' })

import {
  ref,
  computed,
  watch,
  onMounted,
  onActivated,
  onDeactivated,
  onBeforeUnmount,
  nextTick,
} from 'vue'
import { useRoute, onBeforeRouteLeave } from 'vue-router'
import {
  saveScrollPosition,
  restoreScrollPosition,
  isScrollNearSavedPosition,
  isGamesListLeaveTarget,
  getScrollPosition,
} from '@/utils/scrollCache.js'
import {
  gamesData,
  sideMenuCategories,
  carouselGames,
  trendingGames,
  featuredPairGames,
  categorySections as buildCategorySections,
  categoryLabel,
  gamesForCategory,
} from '@/utils/games.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import HeroMosaic from '@/components/HeroMosaic.vue'
import TrendingStrip from '@/components/TrendingStrip.vue'
import FeaturedGamesRow from '@/components/FeaturedGamesRow.vue'
import CategorySection from '@/components/CategorySection.vue'
import AppFooter from '@/components/AppFooter.vue'
import EditorChoiceArticles from '@/components/EditorChoiceArticles.vue'
import { featuredArticles } from '@/utils/articles.js'
import {
  applyHomeIconPreloads,
  clearGameIconPreloads,
} from '@/utils/resourceHints.js'

const route = useRoute()

const props = defineProps({
  category: { type: String, default: '' },
})

const menuOpen = ref(false)
const searchDraft = ref('')
const menuCategories = sideMenuCategories()

const activeCategory = computed(() => props.category?.toLowerCase() || 'home')

const isHomeView = computed(() => !props.category)

const carousel = computed(() => carouselGames(gamesData))
const trending = computed(() => trendingGames(gamesData).slice(0, 6))

const featuredPair = computed(() => featuredPairGames(gamesData))
const editorArticles = computed(() => featuredArticles(6))

const categorySections = computed(() => {
  if (props.category) {
    const slug = props.category.toLowerCase()
    const label = categoryLabel(props.category)
    const games = gamesForCategory(props.category, gamesData)
    return games.length ? [{ type: label, games }] : []
  }
  return buildCategorySections(gamesData, { homePreview: true, perSection: 8 })
})

function clearSearch() {
  searchDraft.value = ''
}

function scrollToHash() {
  if (route.hash === '#all-categories') {
    setTimeout(() => {
      document.getElementById('all-categories')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }
}

onBeforeRouteLeave((to) => {
  if (isGamesListLeaveTarget(to.name)) return
  saveScrollPosition(route.fullPath)
})

onDeactivated(() => {
  if (!isHomeView.value) clearGameIconPreloads()
})

function refreshHomePreloads() {
  if (!isHomeView.value) return
  applyHomeIconPreloads(gamesData)
}

watch(isHomeView, (home) => {
  if (home) refreshHomePreloads()
  else clearGameIconPreloads()
})

function applyScrollOnEnter() {
  if (props.category) {
    window.scrollTo(0, 0)
    return
  }

  const saved = getScrollPosition(route.fullPath)
  if (saved && !isScrollNearSavedPosition(route.fullPath)) {
    restoreScrollPosition(route.fullPath)
    return
  }

  if (route.hash === '#all-categories') {
    scrollToHash()
  }
}

onBeforeUnmount(() => {
  clearGameIconPreloads()
})

onMounted(() => {
  refreshHomePreloads()
  applyScrollOnEnter()
  if (window.innerWidth <= 768 && window.scrollX !== 0) {
    window.scrollTo({ left: 0, top: window.scrollY })
  }
})

watch(
  () => route.hash,
  (hash) => {
    if (hash === '#all-categories' && isHomeView.value) scrollToHash()
  },
)

onActivated(() => {
  refreshHomePreloads()
  nextTick(() => {
    applyScrollOnEnter()
  })
})
</script>

<style scoped>
.games-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  overflow-x: hidden;
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.games-main {
  flex: 1;
  min-width: 0;
  width: 100%;
  overflow-x: clip;
}

.games-main--category {
  padding-top: 12px;
}

.home-intro {
  margin: 28px 0 24px;
  max-width: 28rem;
  position: relative;
  padding-left: 18px;
}

.home-intro::before {
  content: '';
  position: absolute;
  left: 0;
  top: 4px;
  bottom: 4px;
  width: 3px;
  border-radius: 2px;
  background: linear-gradient(180deg, var(--accent-secondary), var(--accent));
}

.home-eyebrow {
  margin: 0 0 12px;
  color: var(--accent-secondary);
}

.home-title {
  margin: 0;
  font-size: clamp(2.25rem, 6vw, 3.75rem);
  line-height: 0.95;
  color: var(--ink);
  letter-spacing: -0.04em;
}

.home-title em {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  color: var(--accent);
}

.home-editorial {
  margin: 48px 0 0;
  padding: 36px 28px;
  position: relative;
  overflow: hidden;
}

.home-editorial::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 100% 0%, rgba(var(--accent-rgb), 0.12) 0%, transparent 55%),
    radial-gradient(ellipse 50% 40% at 0% 100%, rgba(var(--accent-secondary-rgb), 0.08) 0%, transparent 50%);
  pointer-events: none;
}

.home-editorial::after {
  content: '';
  position: absolute;
  top: 0;
  left: 28px;
  right: 28px;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(20, 184, 166, 0.4) 30%,
    rgba(232, 93, 76, 0.35) 70%,
    transparent
  );
  pointer-events: none;
}

.editorial-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
  gap: 28px;
  align-items: start;
}

.editorial-games-label {
  margin: 0 0 14px;
  color: var(--accent-light);
  padding-left: 14px;
  border-left: 2px solid var(--accent-light);
}

.categories-wrap {
  margin-top: 48px;
}

.categories-wrap--home {
  margin-top: 56px;
  padding-top: 40px;
  border-top: 3px solid var(--ink);
}

.categories-wrap--home::before {
  content: 'Library';
  display: block;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent-secondary);
  margin-bottom: 6px;
}

.categories-wrap--home::after {
  content: 'All genres';
  display: block;
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink);
  margin-bottom: 28px;
}

@media (min-width: 1024px) {
  .games-page {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 960px) {
  .editorial-inner {
    grid-template-columns: 1fr;
  }

  .home-editorial {
    padding: 24px 20px;
    border-radius: var(--radius-xl);
  }
}

@media (max-width: 768px) {
  .home-intro {
    margin: 16px 0 20px;
  }

  .home-title {
    font-size: 2rem;
  }

  .home-title br {
    display: none;
  }

  .home-editorial {
    margin-top: 32px;
    padding: 20px 16px;
  }

  .games-main.page-content {
    padding-bottom: 32px;
  }

  .categories-wrap--home {
    margin-top: 36px;
    padding-top: 28px;
  }
}
</style>
