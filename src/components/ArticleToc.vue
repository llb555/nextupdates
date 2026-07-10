<template>
  <nav class="article-toc" :aria-label="ariaLabel">
    <p class="article-toc-title">{{ title }}</p>
    <ol class="article-toc-list">
      <li v-for="item in items" :key="item.id">
        <a :href="`#${item.id}`" class="article-toc-link" @click="onJump($event, item.id)">
          {{ item.label }}
        </a>
      </li>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  items: { type: Array, default: () => [] },
  title: { type: String, default: 'On this page' },
  ariaLabel: { type: String, default: 'Table of contents' },
})

function onJump(event, id) {
  const el = document.getElementById(id)
  if (!el) return
  event.preventDefault()
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}
</script>

<style scoped>
.article-toc {
  padding: 18px 20px;
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-left: 3px solid var(--accent);
  box-shadow: var(--shadow-sm);
}

.article-toc-title {
  margin: 0 0 12px;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent-secondary);
}

.article-toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.article-toc-link {
  display: block;
  font-size: 0.875rem;
  line-height: 1.4;
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: 6px;
  padding: 4px 0;
  transition: color 0.2s, transform 0.2s;
}

.article-toc-link:hover {
  color: var(--accent);
  transform: translateX(3px);
}

@media (max-width: 960px) {
  .article-toc {
    margin-bottom: 8px;
  }
}
</style>
