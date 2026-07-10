<template>
  <section class="category-block" :class="{ 'category-block--grid': variant === 'grid' }" :id="sectionId">
    <header class="category-header">
      <SectionTitle :title="type" display align="left" class="category-title" />
      <router-link
        v-if="showCategoryLink"
        :to="categoryRoute"
        class="category-more-btn"
      >
        {{ categoryLinkLabel }}
      </router-link>
    </header>

    <div
      v-if="variant === 'grid'"
      class="games-grid"
      :aria-label="`${type} games`"
    >
      <GameCard
        v-for="game in displayGames"
        :key="(game.src || game.name) + '-' + type"
        :game="game"
        variant="portrait"
      />
    </div>

    <div v-else class="games-scroll" tabindex="0" :aria-label="`${type} games`">
      <div class="games-track">
        <GameCard
          v-for="game in displayGames"
          :key="(game.src || game.name) + '-' + type"
          :game="game"
          variant="category"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { gamesData, gamesForCategory } from '@/utils/games.js'
import SectionTitle from './SectionTitle.vue'
import GameCard from './GameCard.vue'

const props = defineProps({
  type: { type: String, required: true },
  games: { type: Array, required: true },
  limit: { type: Number, default: undefined },
  /** `grid` on home — multi-column tiles; `scroll` on category pages */
  variant: { type: String, default: 'scroll' },
})

const sectionId = computed(() => props.type.toLowerCase().replace(/\s+/g, '-'))

const showCategoryLink = computed(
  () => props.limit != null && props.limit > 0
)

const totalInCategory = computed(() =>
  gamesForCategory(props.type, gamesData).length
)

const displayGames = computed(() => {
  if (props.limit == null || props.limit <= 0) return props.games
  return props.games.slice(0, props.limit)
})

const categoryRoute = computed(() => ({
  name: 'games-category',
  params: { type: props.type.toLowerCase() },
}))

const categoryLinkLabel = computed(() => {
  const total = totalInCategory.value
  if (showCategoryLink.value && total > 0) {
    return `All ${total} →`
  }
  return `Open ${props.type} →`
})
</script>

<style scoped>
.category-block {
  margin-top: 36px;
}

.category-block--grid {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-subtle);
}

.category-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
  padding: 0 0 0 14px;
  border-left: 3px solid var(--accent-secondary);
  position: relative;
}

.category-header::before {
  content: '';
  position: absolute;
  left: -3px;
  top: 0;
  width: 3px;
  height: 40%;
  background: var(--accent);
}

.category-header :deep(.section-title-wrap) {
  margin-bottom: 0;
  padding-left: 0;
  border-left: none;
}

.category-more-btn {
  flex-shrink: 0;
  padding: 8px 14px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(var(--accent-rgb), 0.25);
  background: var(--accent-soft);
  transition:
    color 0.2s,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    background 0.2s,
    border-color 0.2s;
}

.category-more-btn:hover {
  color: #fff;
  background: var(--accent);
  border-color: var(--accent);
  transform: translateX(2px);
}

.games-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.games-scroll {
  position: relative;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
  padding-bottom: 8px;
  margin: 0 calc(-1 * var(--page-pad-x));
  padding-left: var(--page-pad-x);
  padding-right: var(--page-pad-x);
}

.games-scroll::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 8px;
  width: 48px;
  background: linear-gradient(270deg, var(--bg) 20%, transparent);
  pointer-events: none;
}

.games-track {
  display: flex;
  flex-wrap: nowrap;
  gap: 12px;
  min-width: min-content;
}

.games-track :deep(.game-tile) {
  flex: 0 0 min(200px, 36vw);
  width: min(200px, 36vw);
  scroll-snap-align: start;
}

@media (max-width: 1100px) {
  .games-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .category-block {
    margin-top: 28px;
  }

  .category-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .games-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .games-track :deep(.game-tile) {
    flex: 0 0 min(160px, 70vw);
    width: min(160px, 70vw);
  }
}
</style>
