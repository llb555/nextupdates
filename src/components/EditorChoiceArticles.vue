<template>
  <section
    id="home-articles"
    class="articles-section"
    :class="{
      'articles-section--embedded': embedded,
      'articles-section--dark': dark,
    }"
    aria-labelledby="editor-articles-heading"
  >
    <div class="articles-header">
      <router-link to="/articles" class="articles-title-link">
        <SectionTitle
          id="editor-articles-heading"
          :title="HOME_ARTICLES_SECTION_TITLE"
          kicker="Reads"
          display
          align="left"
          :dark="dark"
        />
        <p class="articles-tagline">{{ HOME_ARTICLES_SECTION_TAGLINE }}</p>
      </router-link>
      <router-link to="/articles" class="articles-view-all">
        All articles
      </router-link>
    </div>

    <div class="articles-list">
      <ArticleCard
        v-for="(item, i) in articles"
        :key="item.slug"
        :article="item"
        :compact="i > 0"
        :dark="dark"
      />
    </div>
  </section>
</template>

<script setup>
import {
  HOME_ARTICLES_SECTION_TITLE,
  HOME_ARTICLES_SECTION_TAGLINE,
} from '@/config/site.js'
import SectionTitle from './SectionTitle.vue'
import ArticleCard from './ArticleCard.vue'

defineProps({
  articles: { type: Array, default: () => [] },
  embedded: { type: Boolean, default: false },
  dark: { type: Boolean, default: false },
})
</script>

<style scoped>
.articles-section {
  width: 100%;
  min-width: 0;
}

.articles-section--dark .articles-tagline {
  color: rgba(248, 250, 252, 0.62);
}

.articles-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.articles-title-link {
  flex: 1;
  min-width: 0;
  color: inherit;
}

.articles-title-link :deep(.section-title-wrap) {
  margin-bottom: 8px;
}

.articles-tagline {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1rem;
  font-style: italic;
  line-height: 1.5;
  color: var(--text-muted);
  max-width: 32rem;
}

.articles-view-all {
  flex-shrink: 0;
  padding: 10px 18px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-on-dark);
  background: rgba(255, 255, 255, 0.05);
  transition:
    background 0.22s ease,
    border-color 0.22s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.22s ease;
}

.articles-section:not(.articles-section--dark) .articles-view-all {
  border-color: var(--border);
  color: var(--text);
  background: transparent;
}

.articles-view-all:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(var(--accent-rgb), 0.35);
}

.articles-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (max-width: 768px) {
  .articles-header {
    flex-direction: column;
    gap: 12px;
  }

  .articles-view-all {
    align-self: flex-start;
  }
}
</style>
