<template>
  <router-link
    :to="articleRoute(article)"
    class="article-card"
    :class="{ compact, dark }"
  >
    <div class="article-thumb">
      <img
        v-if="coverSrc && !coverFailed"
        :src="coverSrc"
        :alt="article.title"
        class="article-img"
        :class="{ 'article-img--icon': isCategoryIcon }"
        loading="lazy"
        @error="coverFailed = true"
      />
      <div
        v-if="!coverSrc || coverFailed"
        class="article-img-fallback"
        :style="fallbackStyle"
        aria-hidden="true"
      >
        <span class="fallback-letter">{{ fallbackLetter }}</span>
      </div>
    </div>
    <div class="article-body">
      <div class="article-meta-row">
        <span v-if="categoryLabel" class="article-category">{{ categoryLabel }}</span>
        <span class="article-reading">{{ readingLabel }}</span>
      </div>
      <h3 class="article-title">{{ article.title }}</h3>
      <p class="article-excerpt">{{ article.excerpt }}</p>
      <time class="article-date" :datetime="article.publishedAt">{{
        dateLine
      }}</time>
    </div>
  </router-link>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import {
  articleRoute,
  articleCoverUrl,
  articleCoverIsIcon,
  articleCategoryLabel,
  articleReadingLabel,
  articleDateLine,
} from '@/utils/articles.js'

const props = defineProps({
  article: { type: Object, required: true },
  compact: { type: Boolean, default: false },
  dark: { type: Boolean, default: false },
})

const coverFailed = ref(false)

const coverSrc = computed(() => articleCoverUrl(props.article))

watch(
  () => props.article?.slug,
  () => {
    coverFailed.value = false
  }
)

const isCategoryIcon = computed(() => articleCoverIsIcon(coverSrc.value))

const fallbackLetter = computed(() =>
  (props.article.title || 'A').charAt(0).toUpperCase()
)

const fallbackStyle = {
  background: 'linear-gradient(135deg, hsl(28 45% 28%), hsl(28 55% 18%))',
}

const categoryLabel = computed(() => articleCategoryLabel(props.article))

const readingLabel = computed(() => articleReadingLabel(props.article))

const dateLine = computed(() =>
  articleDateLine(props.article, { month: 'short' })
)
</script>

<style scoped>
.article-card {
  display: flex;
  gap: 16px;
  align-items: stretch;
  background: var(--bg-elevated);
  border-radius: var(--radius-lg);
  overflow: hidden;
  padding: 12px;
  min-width: 0;
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease,
    border-color 0.28s ease;
}

.article-card:hover {
  border-color: rgba(var(--accent-rgb), 0.22);
  transform: translateY(-2px);
  box-shadow: var(--shadow-diffuse);
}

.article-card:active {
  transform: scale(0.99);
}

.article-card.dark {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.04),
    0 8px 24px rgba(11, 16, 32, 0.25);
}

.article-card.dark:hover {
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(20, 184, 166, 0.28);
  box-shadow: var(--shadow-diffuse);
}

.article-card.dark .article-title {
  color: var(--text-on-dark);
}

.article-card.dark .article-excerpt,
.article-card.dark .article-reading {
  color: rgba(248, 250, 252, 0.55);
}

.article-card.compact .article-thumb {
  flex: 0 0 72px;
  width: 72px;
}

.article-card.compact .article-img,
.article-card.compact .article-img-fallback {
  min-height: 72px;
}

.article-card.compact .article-excerpt {
  display: none;
}

.article-card:not(.compact) .article-title {
  font-size: clamp(1.0625rem, 2vw, 1.25rem);
}

.article-card.compact .article-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9375rem;
  letter-spacing: -0.02em;
  -webkit-line-clamp: 2;
}

.article-thumb {
  flex: 0 0 120px;
  width: 120px;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--bg-card);
  box-shadow: inset 0 0 0 1px var(--border-subtle);
}

.article-img {
  width: 100%;
  height: 100%;
  min-height: 88px;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.article-card:hover .article-img {
  transform: scale(1.06);
}

.article-img--icon {
  object-fit: contain;
  padding: 20px;
  background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card));
}

.article-img-fallback {
  width: 100%;
  min-height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fallback-letter {
  font-family: var(--font-serif);
  font-size: 36px;
  color: var(--text-secondary);
}

.article-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.article-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.article-category {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.article-reading {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--text-muted);
}

.article-title {
  font-family: var(--font-serif);
  font-size: 1.0625rem;
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.015em;
  color: var(--text);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-excerpt {
  font-size: 13px;
  line-height: 1.45;
  color: var(--text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.article-date {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.02em;
  color: var(--text-faint);
}

@media (max-width: 768px) {
  .article-card {
    flex-direction: column;
    padding: 0;
  }

  .article-thumb {
    flex: none;
    width: 100%;
    border-radius: 14px 14px 0 0;
  }

  .article-img,
  .article-img-fallback {
    min-height: 140px;
    aspect-ratio: 16 / 9;
  }

  .article-body {
    padding: 12px 14px 14px;
  }

  .article-title {
    font-size: 15px;
    -webkit-line-clamp: 2;
  }
}

@media (prefers-reduced-motion: reduce) {
  .article-card,
  .article-img {
    transition: none;
  }

  .article-card:hover .article-img {
    transform: none;
  }
}
</style>
