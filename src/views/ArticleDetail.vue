<template>
  <div class="page article-detail-page">
    <GamesNavbar
      v-model:query="searchDraft"
      @close="clearSearch"
    />

    <main
      v-if="article"
      id="main-content"
      class="article-main page-content"
      tabindex="-1"
    >
      <nav class="article-breadcrumb font-label" aria-label="Breadcrumb">
        <router-link to="/articles">Articles</router-link>
        <span class="breadcrumb-sep" aria-hidden="true">/</span>
        <span class="current truncate">{{ article.title }}</span>
      </nav>

      <article class="article-content">
        <header class="article-masthead">
          <div class="masthead-rule" aria-hidden="true">
            <span class="masthead-rule-accent" />
          </div>

          <div class="article-meta-row">
            <div class="article-meta-tags">
              <router-link
                v-if="categoryLabel"
                :to="{ name: 'article-list', query: { category: article.category } }"
                class="article-category"
              >
                {{ categoryLabel }}
              </router-link>
              <span v-if="categoryLabel" class="meta-dot" aria-hidden="true">·</span>
              <time class="article-date" :datetime="article.publishedAt">{{
                publishedLabel
              }}</time>
              <template v-if="showUpdatedDate">
                <span class="meta-dot" aria-hidden="true">·</span>
                <time
                  class="article-date article-date--updated"
                  :datetime="article.updatedAt"
                >
                  Updated {{ updatedLabel }}
                </time>
              </template>
              <span class="meta-dot" aria-hidden="true">·</span>
              <span class="article-reading">{{ readingLabel }}</span>
            </div>
            <ShareActions
              v-bind="articleShare"
              class="article-share"
              group-label="Share this article"
            />
          </div>

          <p v-if="article.author" class="article-byline font-label">By {{ article.author }}</p>
          <h1 class="article-title">{{ article.title }}</h1>
          <p class="article-lead">{{ article.excerpt }}</p>
        </header>

        <figure v-if="coverSrc && !coverFailed" class="article-hero">
          <div class="article-hero-frame">
            <img
              :src="coverSrc"
              :alt="article.coverAlt || article.title"
              class="article-hero-img"
              :class="{ 'article-hero-img--icon': isCategoryIcon }"
              fetchpriority="high"
              decoding="async"
              @error="coverFailed = true"
            />
          </div>
          <figcaption v-if="article.coverCredit" class="article-img-credit">
            {{ article.coverCredit }}
          </figcaption>
        </figure>

        <div class="article-layout">
          <ArticleToc
            v-if="tocItems.length"
            class="article-toc-col"
            :items="tocItems"
          />

          <div class="article-body article-prose">
          <template v-for="(section, si) in bodySections" :key="si">
            <h2
              v-if="section.heading"
              :id="tocIdForSection(si)"
              class="article-h2"
            >
              {{ section.heading }}
            </h2>
            <figure v-if="section.image && !failedSectionImages[si]" class="article-figure">
              <img
                :src="section.image"
                :alt="section.imageAlt || section.heading"
                class="article-inline-img"
                :class="{ 'article-inline-img--icon': articleCoverIsIcon(section.image) }"
                loading="lazy"
                decoding="async"
                @error="markSectionImageFailed(si)"
              />
              <figcaption v-if="section.imageCredit" class="article-img-credit">
                {{ section.imageCredit }}
              </figcaption>
            </figure>
            <p v-for="(para, pi) in section.paragraphs" :key="`${si}-${pi}`">{{ para }}</p>
            <ul v-if="section.list?.length" class="article-list">
              <li v-for="(item, li) in section.list" :key="`${si}-li-${li}`">{{ item }}</li>
            </ul>
          </template>
          </div>
        </div>

        <div class="article-footer-blocks">
        <section class="explore-llgame" aria-labelledby="explore-site-heading">
          <h2 id="explore-site-heading" class="explore-heading">Explore on {{ siteName }}</h2>
          <p class="explore-lead">
            Ready to play? Browse free HTML5 games or read more guides.
          </p>
          <div class="explore-links">
            <router-link to="/games" class="explore-link">Play games</router-link>
            <router-link to="/articles" class="explore-link">All articles</router-link>
          </div>
        </section>

        <p v-if="article.editorialNote" class="editorial-note">
          {{ article.editorialNote }}
        </p>

        <section v-if="relatedGame" class="related-game" aria-labelledby="related-game-heading">
          <h2 id="related-game-heading" class="related-heading">Play related game</h2>
          <router-link
            :to="gameDetailRoute(relatedGame)"
            class="related-game-btn"
          >
            <img
              v-if="relatedThumb"
              :src="relatedThumb"
              :alt="relatedGame.name"
              class="related-thumb"
            />
            <span class="related-name">{{ relatedGame.name }}</span>
            <span class="related-play">Play</span>
          </router-link>
        </section>

        <section
          v-if="relatedArticlesList.length"
          class="other-content"
          aria-labelledby="other-content-heading"
        >
          <h2 id="other-content-heading" class="other-content-heading">More to read</h2>
          <div class="other-content-list">
            <ArticleCard
              v-for="item in relatedArticlesList"
              :key="item.slug"
              :article="item"
            />
          </div>
          <router-link to="/articles" class="other-content-more">View all articles →</router-link>
        </section>

        <router-link v-else to="/articles" class="back-link font-label">← All articles</router-link>
        </div>
      </article>
    </main>

    <div v-else class="not-found page-content">
      <p class="not-found-title">Article not found</p>
      <router-link to="/articles" class="not-found-link">Back to Articles</router-link>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  findArticleBySlug,
  articleCoverUrl,
  articleCoverIsIcon,
  articleRelatedGame,
  relatedArticles,
  articleCategoryLabel,
  articleReadingLabel,
  formatArticleDate,
} from '@/utils/articles.js'
import { gameIconSrc } from '@/utils/gameImages.js'
import {
  articleSections,
  articleTableOfContents,
} from '@/utils/articleContent.js'
import { gameDetailRoute } from '@/utils/games.js'
import { articleSharePayload } from '@/utils/share.js'
import GamesNavbar from '@/components/GamesNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import ShareActions from '@/components/ShareActions.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import ArticleToc from '@/components/ArticleToc.vue'
import { SITE_NAME } from '@/config/site.js'

const siteName = SITE_NAME

const props = defineProps({
  slug: { type: String, required: true },
})

const router = useRouter()
const searchDraft = ref('')

const article = computed(() => findArticleBySlug(props.slug))

const coverFailed = ref(false)
const failedSectionImages = ref({})

const coverSrc = computed(() => articleCoverUrl(article.value))

function markSectionImageFailed(index) {
  failedSectionImages.value = { ...failedSectionImages.value, [index]: true }
}

watch(
  () => props.slug,
  () => {
    coverFailed.value = false
    failedSectionImages.value = {}
  }
)

const isCategoryIcon = computed(() => articleCoverIsIcon(coverSrc.value))

const relatedGame = computed(() => articleRelatedGame(article.value))

const bodySections = computed(() => articleSections(article.value))

const categoryLabel = computed(() =>
  article.value ? articleCategoryLabel(article.value) : ''
)

const readingLabel = computed(() =>
  article.value ? articleReadingLabel(article.value) : ''
)

const tocItems = computed(() => articleTableOfContents(article.value))

function tocIdForSection(sectionIndex) {
  const item = tocItems.value.find((t) => t.index === sectionIndex)
  return item?.id || ''
}

const relatedThumb = computed(() => {
  const g = relatedGame.value
  return g ? gameIconSrc(g, 'card') : ''
})

const publishedLabel = computed(() =>
  article.value ? formatArticleDate(article.value.publishedAt) : ''
)

const updatedLabel = computed(() =>
  article.value?.updatedAt ? formatArticleDate(article.value.updatedAt) : ''
)

const showUpdatedDate = computed(() => {
  const a = article.value
  return Boolean(a?.updatedAt && a.updatedAt !== a.publishedAt)
})

const articleShare = computed(() =>
  article.value ? articleSharePayload(article.value) : { url: '' }
)

const relatedArticlesList = computed(() =>
  article.value ? relatedArticles(article.value.slug, 4) : []
)

onMounted(() => {
  if (!article.value) {
    router.replace({ name: 'not-found' })
  }
})

function clearSearch() {
  searchDraft.value = ''
}
</script>

<style scoped>
/* SKILL baseline: variance 8, motion 6, density 4 — editorial, airy, no neon glows */
.article-detail-page {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--bg);
  padding-top: calc(var(--header-h-mobile) + var(--safe-top));
  padding-bottom: var(--safe-bottom);
}

.article-main {
  flex: 1;
  width: 100%;
  max-width: 44rem;
  margin: 0 auto;
  padding-top: 12px;
  padding-bottom: 64px;
}

.article-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 32px;
  font-size: 0.625rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.article-breadcrumb a {
  color: var(--accent);
  flex-shrink: 0;
  transition: color 0.3s var(--ease-fluid);
}

.article-breadcrumb a:hover {
  color: var(--ink);
  text-decoration: none;
}

.breadcrumb-sep {
  color: var(--text-faint);
  opacity: 0.5;
}

.article-breadcrumb .current {
  color: var(--text-muted);
  min-width: 0;
}

.article-masthead {
  margin-bottom: 40px;
}

.masthead-rule {
  height: 2px;
  margin-bottom: 24px;
  background: var(--border-strong);
  position: relative;
}

.masthead-rule-accent {
  position: absolute;
  left: 0;
  top: 0;
  width: 48px;
  height: 100%;
  background: var(--accent);
}

.article-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 20px;
  margin-bottom: 16px;
}

.article-meta-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 6px;
  min-width: 0;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.02em;
}

.meta-dot {
  color: var(--text-faint);
  user-select: none;
}

.article-share {
  flex-shrink: 0;
  margin-left: auto;
}

.article-category {
  display: inline-flex;
  align-items: center;
  padding: 4px 11px;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid rgba(var(--accent-rgb), 0.2);
  text-decoration: none;
  transition:
    background 0.3s var(--ease-fluid),
    border-color 0.3s var(--ease-fluid),
    color 0.3s var(--ease-fluid),
    transform 0.3s var(--ease-fluid);
}

.article-category:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.article-category:active {
  transform: scale(0.98);
}

.article-date {
  color: var(--text-secondary);
  font-weight: 500;
}

.article-date--updated {
  color: var(--text-faint);
}

.article-reading {
  color: var(--text-muted);
}

.article-byline {
  margin: 0 0 20px;
  font-size: 0.625rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.article-title {
  font-family: var(--font-serif);
  font-size: clamp(1.625rem, 4vw, 2.125rem);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--ink);
  margin: 0 0 20px;
  text-wrap: balance;
  max-width: 22ch;
}

.article-lead {
  font-family: var(--font-serif);
  font-size: 1.0625rem;
  font-style: italic;
  font-weight: 400;
  line-height: 1.6;
  color: var(--text-muted);
  margin: 0;
  padding-left: 16px;
  border-left: 2px solid var(--accent);
  max-width: 38rem;
}

.article-hero {
  margin: 0 0 44px;
}

.article-hero-frame {
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--ink-muted);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-diffuse);
}

.article-hero-img {
  width: 100%;
  max-height: 26rem;
  object-fit: cover;
  display: block;
}

.article-hero-img--icon {
  object-fit: contain;
  max-height: 13rem;
  padding: 2.5rem;
  background: var(--paper-bright);
}

.article-img-credit {
  margin-top: 10px;
  padding: 0 2px;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  letter-spacing: 0.04em;
  line-height: 1.45;
  color: var(--text-faint);
}

.article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 32px;
  margin-bottom: 16px;
}

.article-toc-col {
  width: 100%;
}

.article-prose {
  max-width: 65ch;
}

.article-h2 {
  scroll-margin-top: calc(var(--header-h-mobile) + 20px);
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--ink);
  margin: 2.75rem 0 1rem;
  line-height: 1.3;
  letter-spacing: -0.02em;
  padding-left: 12px;
  border-left: 2px solid var(--accent);
}

.article-h2:first-child {
  margin-top: 0;
}

.article-figure {
  margin: 2rem 0;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
}

.article-inline-img {
  width: 100%;
  max-height: 20rem;
  object-fit: cover;
  display: block;
}

.article-inline-img--icon {
  object-fit: contain;
  max-height: 13rem;
  padding: 1.75rem;
  background: var(--paper-bright);
}

.article-body p {
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin: 0 0 1.375rem;
  max-width: 65ch;
}

.article-body p:first-of-type {
  color: var(--text);
}

.article-list {
  margin: 0 0 1.5rem;
  padding-left: 0;
  list-style: none;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--text-secondary);
  max-width: 65ch;
}

.article-list li {
  position: relative;
  padding-left: 1.125rem;
  margin-bottom: 0.5rem;
}

.article-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.7em;
  width: 5px;
  height: 5px;
  border-radius: 1px;
  background: var(--accent);
  transform: rotate(45deg);
}

.article-footer-blocks {
  margin-top: 56px;
  padding-top: 40px;
  border-top: 1px solid var(--border-strong);
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.explore-llgame {
  padding: 28px 30px;
  border-radius: var(--radius-lg);
  background: var(--ink);
  color: var(--text-on-dark);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    var(--shadow-diffuse),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.explore-heading {
  margin: 0 0 10px;
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.explore-lead {
  margin: 0 0 20px;
  font-family: var(--font-serif);
  font-size: 0.9375rem;
  font-style: italic;
  line-height: 1.55;
  color: rgba(248, 250, 252, 0.58);
  max-width: 28rem;
}

.explore-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.explore-link {
  display: inline-flex;
  align-items: center;
  min-height: var(--touch-target-min);
  padding: 9px 18px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--text-on-dark);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  transition:
    background 0.3s var(--ease-fluid),
    border-color 0.3s var(--ease-fluid),
    transform 0.3s var(--ease-fluid);
}

.explore-link:hover {
  border-color: rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.1);
}

.explore-link:active {
  transform: scale(0.98);
}

.editorial-note {
  font-family: var(--font-serif);
  font-size: 0.9375rem;
  font-style: italic;
  line-height: 1.65;
  color: var(--text-muted);
  margin: 0;
  padding: 0 0 0 16px;
  border-left: 2px solid var(--accent);
}

.related-game {
  padding: 0;
  border-top: 1px solid var(--border-subtle);
  padding-top: 32px;
}

.related-heading {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0 0 16px;
}

.related-game-btn {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 14px 0;
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid var(--border-subtle);
  transition:
    border-color 0.3s var(--ease-fluid),
    transform 0.3s var(--ease-fluid);
}

.related-game-btn:hover {
  border-bottom-color: var(--accent);
}

.related-game-btn:active {
  transform: scale(0.99);
}

.related-thumb {
  width: 56px;
  height: 56px;
  border-radius: var(--radius);
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid var(--border-subtle);
}

.related-name {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  min-width: 0;
  letter-spacing: -0.02em;
}

.related-play {
  padding: 8px 16px;
  border-radius: var(--radius-pill);
  background: var(--accent);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition:
    background 0.3s var(--ease-fluid),
    transform 0.3s var(--ease-fluid);
}

.related-game-btn:hover .related-play {
  background: var(--accent-light);
}

.related-game-btn:active .related-play {
  transform: scale(0.98);
}

.other-content-heading {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 20px;
  line-height: 1.2;
  letter-spacing: -0.03em;
}

.other-content-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.other-content-more,
.back-link {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  padding: 10px 18px;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  border-radius: var(--radius-pill);
  border: 1px solid rgba(var(--accent-rgb), 0.22);
  background: transparent;
  text-decoration: none;
  transition:
    background 0.3s var(--ease-fluid),
    color 0.3s var(--ease-fluid),
    border-color 0.3s var(--ease-fluid),
    transform 0.3s var(--ease-fluid);
}

.other-content-more {
  margin-top: 4px;
}

.other-content-more:hover,
.back-link:hover {
  background: var(--accent-soft);
  border-color: rgba(var(--accent-rgb), 0.35);
}

.other-content-more:active,
.back-link:active {
  transform: scale(0.98);
}

.not-found {
  flex: 1;
  text-align: center;
  padding: 80px 20px;
}

.not-found-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.not-found-link {
  color: var(--accent);
  font-weight: 600;
}

@media (min-width: 960px) {
  .article-main {
    max-width: 68rem;
    padding-left: max(var(--page-pad-x), 6vw);
    padding-right: var(--page-pad-x);
  }

  .article-layout {
    grid-template-columns: 11rem minmax(0, 1fr);
    gap: 48px;
    align-items: start;
  }

  .article-toc-col {
    position: sticky;
    top: calc(var(--header-h-desktop) + 24px);
  }

  .article-hero {
    margin-left: 2rem;
    margin-right: -1rem;
  }

  .article-title {
    max-width: 18ch;
  }
}

@media (min-width: 1024px) {
  .article-detail-page {
    padding-top: var(--header-h-desktop);
  }

  .article-h2 {
    scroll-margin-top: calc(var(--header-h-desktop) + 20px);
  }
}

@media (max-width: 768px) {
  .article-main {
    padding-bottom: max(48px, var(--safe-bottom));
  }

  .article-title {
    font-size: clamp(1.5rem, 5.5vw, 1.875rem);
    max-width: none;
  }

  .article-lead {
    font-size: 1rem;
    padding-left: 14px;
  }

  .article-meta-tags .meta-dot {
    display: none;
  }

  .article-meta-tags {
    gap: 8px 10px;
  }

  .explore-llgame {
    padding: 22px 20px;
  }

  .related-game-btn {
    grid-template-columns: auto 1fr;
    grid-template-rows: auto auto;
  }

  .related-play {
    grid-column: 1 / -1;
    justify-self: start;
    margin-top: 4px;
  }

  .article-hero {
    margin-left: 0;
    margin-right: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .article-category,
  .explore-link,
  .related-game-btn,
  .related-play,
  .other-content-more,
  .back-link {
    transition: none;
  }

  .article-category:active,
  .explore-link:active,
  .related-game-btn:active,
  .related-play:active,
  .other-content-more:active,
  .back-link:active {
    transform: none;
  }
}
</style>
