<template>
  <div class="page articles-page">
    <GamesNavbar
      v-model:query="searchDraft"
      @toggle-menu="menuOpen = true"
      @close="clearSearch"
    />

    <SideMenu
      :open="menuOpen"
      :categories="menuCategories"
      active-category="articles"
      @close="menuOpen = false"
    />

    <main id="main-content" class="articles-main page-content" tabindex="-1">
      <header class="articles-hero">
        <p class="articles-kicker font-label">Editorial</p>
        <SectionTitle title="Articles" display align="left" dark />
        <p class="articles-intro">
          Guides, analysis, and impressions from the {{ siteName }} team.
        </p>
      </header>

      <router-link
        v-if="spotlight && !searchQuery && !activeCategory"
        :to="articleRoute(spotlight)"
        class="spotlight-card"
      >
        <div class="spotlight-thumb">
          <img
            v-if="spotlightCover && !spotlightCoverFailed"
            :src="spotlightCover"
            :alt="spotlight.title"
            class="spotlight-img"
            fetchpriority="high"
            @error="spotlightCoverFailed = true"
          />
          <div v-else class="spotlight-fallback" aria-hidden="true">
            {{ spotlight.title.charAt(0) }}
          </div>
        </div>
        <div class="spotlight-body">
          <span class="spotlight-badge">Editor's pick</span>
          <span v-if="spotlightCategory" class="spotlight-cat">{{ spotlightCategory }}</span>
          <h2 class="spotlight-title">{{ spotlight.title }}</h2>
          <p class="spotlight-excerpt">{{ spotlight.excerpt }}</p>
          <span class="spotlight-meta">{{ spotlightMeta }}</span>
        </div>
      </router-link>

      <div class="articles-toolbar">
        <div class="search-wrap">
          <svg
            class="search-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3-3" />
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            class="search-input"
            placeholder="Search articles…"
            aria-label="Search articles"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="search-clear"
            aria-label="Clear search"
            @click="searchQuery = ''"
          >
            ×
          </button>
        </div>

        <div class="category-filters" role="tablist" aria-label="Article categories">
          <button
            type="button"
            class="category-chip"
            :class="{ active: !activeCategory }"
            role="tab"
            :aria-selected="!activeCategory"
            @click="setCategory('')"
          >
            All
          </button>
          <button
            v-for="cat in ARTICLE_CATEGORIES"
            :key="cat.id"
            type="button"
            class="category-chip"
            :class="{ active: activeCategory === cat.id }"
            role="tab"
            :aria-selected="activeCategory === cat.id"
            @click="setCategory(cat.id)"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <p v-if="filtered.length" class="results-count" aria-live="polite">
        {{ filtered.length }} article{{ filtered.length === 1 ? '' : 's' }}
      </p>

      <div v-if="filtered.length" class="articles-list">
        <ArticleCard
          v-for="item in filtered"
          :key="item.slug"
          :article="item"
        />
      </div>

      <p v-else class="empty-hint">No articles match your search or filter.</p>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  filterArticles,
  spotlightArticle,
  articleRoute,
  articleCoverUrl,
  articleCategoryLabel,
  articleReadingLabel,
  ARTICLE_CATEGORIES,
} from '@/utils/articles.js'
import { sideMenuCategories } from '@/utils/games.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import AppFooter from '@/components/AppFooter.vue'
import { SITE_NAME } from '@/config/site.js'

const siteName = SITE_NAME
const route = useRoute()
const router = useRouter()

const menuOpen = ref(false)
const searchDraft = ref('')
const searchQuery = ref('')
const activeCategory = ref('')
const spotlightCoverFailed = ref(false)

const menuCategories = sideMenuCategories()
const spotlight = computed(() => spotlightArticle())
const spotlightCover = computed(() => articleCoverUrl(spotlight.value))
const spotlightCategory = computed(() =>
  spotlight.value ? articleCategoryLabel(spotlight.value) : ''
)
const spotlightMeta = computed(() => {
  const a = spotlight.value
  if (!a) return ''
  try {
    const date = new Date(a.publishedAt).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    const updated =
      a.updatedAt &&
      a.updatedAt !== a.publishedAt &&
      new Date(a.updatedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    const datePart = updated ? `${date} · Updated ${updated}` : date
    return `${datePart} · ${articleReadingLabel(a)}`
  } catch {
    return articleReadingLabel(a)
  }
})

const filtered = computed(() => filterArticles(searchQuery.value, activeCategory.value))

function syncFromRoute() {
  const cat = typeof route.query.category === 'string' ? route.query.category : ''
  activeCategory.value = ARTICLE_CATEGORIES.some((c) => c.id === cat) ? cat : ''
}

watch(() => route.query.category, syncFromRoute, { immediate: true })

function setCategory(id) {
  const next = id ? { category: id } : {}
  router.replace({ name: 'article-list', query: next })
}

function clearSearch() {
  searchDraft.value = ''
}
</script>

<style scoped>
.articles-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.articles-main {
  flex: 1;
  padding-top: 24px;
  padding-bottom: 48px;
}

.articles-hero {
  margin-bottom: 32px;
  padding: 36px 28px;
  background: var(--ink);
  color: var(--text-on-dark);
  border-radius: var(--radius-xl);
  position: relative;
  overflow: hidden;
}

.articles-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 80% at 100% 0%, rgba(var(--accent-rgb), 0.14) 0%, transparent 55%),
    radial-gradient(ellipse 50% 50% at 0% 100%, rgba(var(--accent-secondary-rgb), 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.articles-kicker {
  position: relative;
  margin: 0 0 10px;
  color: var(--accent-light);
}

.articles-hero :deep(.section-title-wrap) {
  position: relative;
  border-left-color: var(--accent-light);
}

.articles-hero :deep(.section-title) {
  color: #fff;
  font-size: clamp(2rem, 5vw, 3rem);
}

.articles-intro {
  position: relative;
  margin: 12px 0 0;
  font-family: var(--font-serif);
  font-size: 1.125rem;
  font-style: italic;
  line-height: 1.5;
  color: rgba(248, 250, 252, 0.62);
  max-width: 32rem;
}

.spotlight-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  margin-bottom: 28px;
  border-radius: var(--radius-xl);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-md);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease,
    border-color 0.28s ease;
}

.spotlight-card:hover {
  border-color: rgba(var(--accent-rgb), 0.22);
  transform: translateY(-2px);
  box-shadow: var(--shadow-diffuse);
}

.spotlight-card:active {
  transform: scale(0.99);
}

@media (min-width: 720px) {
  .spotlight-card {
    grid-template-columns: 280px minmax(0, 1fr);
  }
}

.spotlight-thumb {
  min-height: 180px;
  background: var(--bg-card);
  overflow: hidden;
}

.spotlight-img {
  width: 100%;
  height: 100%;
  min-height: 180px;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.spotlight-card:hover .spotlight-img {
  transform: scale(1.04);
}

.spotlight-fallback {
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: var(--accent);
  background: linear-gradient(135deg, hsl(28 45% 28%), hsl(28 55% 18%));
}

.spotlight-body {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.spotlight-badge {
  align-self: flex-start;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #fff;
  background: var(--accent);
  padding: 5px 10px;
  border-radius: var(--radius-pill);
}

.spotlight-cat {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--accent);
}

.spotlight-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.375rem, 3vw, 1.75rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--text);
  letter-spacing: -0.015em;
}

.spotlight-excerpt {
  margin: 0;
  font-size: 15px;
  line-height: 1.55;
  color: var(--text-muted);
}

.spotlight-meta {
  font-size: 13px;
  color: var(--text-muted);
}

.articles-toolbar {
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.search-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--bg-elevated);
  border-radius: var(--radius-pill);
  padding: 0 18px;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.search-wrap:focus-within {
  border-color: rgba(var(--accent-rgb), 0.4);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.search-wrap .search-icon {
  flex-shrink: 0;
  color: var(--text-muted);
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 16px;
  padding: 14px 0;
  outline: none;
  min-width: 0;
}

.search-input::placeholder {
  color: var(--text-faint);
}

.search-clear {
  color: var(--text-muted);
  font-size: 22px;
  line-height: 1;
  padding: 4px 8px;
}

.search-clear:hover {
  color: var(--accent);
}

.search-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}

.search-input::-moz-search-clear-button {
  display: none;
}

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.category-chip {
  min-height: var(--touch-target-min);
  padding: 8px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 0.22s ease,
    border-color 0.22s ease,
    color 0.22s ease,
    transform 0.22s ease,
    box-shadow 0.22s ease;
}

.category-chip:hover {
  border-color: rgba(var(--accent-rgb), 0.4);
  color: var(--text);
}

.category-chip.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  box-shadow: 0 4px 16px rgba(var(--accent-rgb), 0.3);
}

.results-count {
  margin: 0 0 14px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.articles-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.empty-hint {
  text-align: center;
  color: var(--text-muted);
  font-size: 15px;
  padding: 48px 20px;
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  border: 1px dashed var(--border);
}

@media (min-width: 1024px) {
  .articles-page {
    padding-top: var(--header-h-desktop);
  }
}

@media (max-width: 768px) {
  .articles-main {
    padding-top: 8px;
  }

  .articles-toolbar {
    margin-bottom: 16px;
  }

  .search-wrap {
    padding: 0 14px;
  }

  .articles-list {
    gap: 12px;
  }

  .empty-hint {
    padding: 36px 16px;
    font-size: 14px;
  }
}

@media (max-width: 430px) {
  .articles-main.page-content {
    padding-left: max(12px, env(safe-area-inset-left, 0px));
    padding-right: max(12px, env(safe-area-inset-right, 0px));
  }
}
</style>
