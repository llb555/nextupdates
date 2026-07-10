<template>
  <router-link
    :to="gameDetailRoute(game)"
    class="icon-item"
    :class="{ fill }"
    :aria-label="`View ${game.name} details`"
  >
    <div class="icon-wrap">
      <GameImage
        :game="game"
        icon-slot="icon"
        :display-px="fill ? 104 : 72"
        aspect-ratio="1 / 1"
        object-fit="contain"
      />
    </div>
    <p class="icon-name truncate">{{ game.name }}</p>
    <StarRating :rating="game.Rating" small />
  </router-link>
</template>

<script setup>
import { gameDetailRoute } from '@/utils/games.js'
import GameImage from './GameImage.vue'
import StarRating from './StarRating.vue'

defineProps({
  game: { type: Object, required: true },
  fill: { type: Boolean, default: false },
})
</script>

<style scoped>
.icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 90px;
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  text-align: center;
  transition:
    transform 0.18s ease,
    filter 0.18s ease;
}

.icon-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: 12px;
}

.icon-item:hover {
  transform: translateY(-2px);
}

.icon-item.fill {
  width: 100%;
  max-width: 112px;
  margin: 0 auto;
  flex-shrink: 1;
  min-width: 0;
}

.icon-item.fill .icon-wrap {
  width: 100%;
  aspect-ratio: 12 / 9;
  height: auto;
  max-width: 104px;
  padding: 0;
  border-radius: 14px;
  background: var(--ink-muted);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 6px 16px rgba(11, 16, 32, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.icon-wrap {
  position: relative;
  width: 72px;
  height: 72px;
  padding: 4px;
  border-radius: 18px;
  overflow: hidden;
  background: linear-gradient(165deg, var(--ink-muted) 0%, var(--ink) 100%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 10px 22px rgba(11, 16, 32, 0.32),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  margin-bottom: 6px;
  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.22s ease,
    border-color 0.22s ease;
}

.icon-wrap :deep(.app-image) {
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background: var(--bg-elevated);
}

.icon-wrap :deep(img),
.icon-wrap :deep(.img-fallback),
.icon-wrap :deep(.img-shimmer) {
  border-radius: 14px;
}

.icon-item:hover .icon-wrap {
  border-color: rgba(20, 184, 166, 0.45);
  box-shadow:
    0 14px 28px rgba(11, 16, 32, 0.38),
    0 0 0 1px rgba(var(--accent-rgb), 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transform: scale(1.04);
}

.icon-name {
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 600;
  width: 100%;
  margin-bottom: 4px;
  color: var(--text-secondary);
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.icon-item.fill .icon-name,
.icon-item.fill :deep(.star-rating) {
  display: none;
}

.icon-item.fill .icon-wrap :deep(img),
.icon-item.fill .icon-wrap :deep(.img-fallback),
.icon-item.fill .icon-wrap :deep(.img-shimmer),
.icon-item.fill .icon-wrap :deep(.img-backdrop),
.icon-item.fill .icon-wrap :deep(.img-foreground) {
  border-radius: 14px;
}

@media (max-width: 768px) {
  .icon-item.fill {
    max-width: 92px;
  }

  .icon-item.fill .icon-wrap {
    max-width: 88px;
  }
}
</style>
