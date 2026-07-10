<template>
  <router-link
    :to="gameDetailRoute(game)"
    class="game-tile"
    :class="[variant, { 'has-preview': canPreview }]"
    :aria-label="`View ${game.name} details`"
  >
    <div
      class="thumb-wrap"
      @mouseenter="onPointerEnter"
      @mouseleave="onPointerLeave"
    >
      <GameImage
        class="thumb-image"
        :class="{ 'thumb-image--hidden': previewActive }"
        :game="game"
        :icon-slot="variant === 'category' ? 'category' : 'card'"
        :display-px="variant === 'portrait' ? 320 : 260"
        :aspect-ratio="variant === 'portrait' ? '3 / 4' : '260 / 140'"
        :foreground-scale="1"
        :backdrop-scale="variant === 'portrait' ? 1.15 : 1.05"
        object-fit="cover"
        object-position="center center"
        alt=""
      />
      <video
        v-if="canPreview"
        v-show="previewActive"
        ref="videoRef"
        class="thumb-video"
        :src="previewActive ? videoSrc : undefined"
        muted
        loop
        playsinline
        preload="none"
        aria-hidden="true"
        @error="onVideoError"
      />
      <div v-if="variant === 'portrait'" class="thumb-overlay">
        <span v-if="game.type" class="thumb-type font-label">{{ game.type }}</span>
        <span class="thumb-name">{{ game.name }}</span>
      </div>
      <span v-if="game.label && variant !== 'category' && variant !== 'portrait'" class="badge">{{ game.label }}</span>
    </div>
  </router-link>
</template>

<script setup>
import { toRef } from 'vue'
import { gameDetailRoute } from '@/utils/games.js'
import { useGameHoverPreview } from '@/composables/useGameHoverPreview.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  game: { type: Object, required: true },
  variant: { type: String, default: 'default' },
  hoverPreview: { type: Boolean, default: true },
})

const {
  previewActive,
  videoRef,
  videoSrc,
  canPreview,
  onPointerEnter,
  onPointerLeave,
  onVideoError,
} = useGameHoverPreview(toRef(props, 'game'), {
  enabled: toRef(props, 'hoverPreview'),
})
</script>

<style scoped>
.game-tile {
  display: block;
  width: 100%;
  color: inherit;
  text-decoration: none;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--ink-muted);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.04),
    0 6px 18px rgba(11, 16, 32, 0.18);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease;
}

.game-tile:hover {
  transform: translateY(-3px);
  box-shadow:
    0 0 0 1px rgba(20, 184, 166, 0.22),
    var(--shadow-diffuse);
}

.game-tile:active {
  transform: scale(0.99);
}

.game-tile:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.thumb-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 260 / 140;
  overflow: hidden;
}

.game-tile.portrait .thumb-wrap {
  aspect-ratio: 3 / 4;
}

.thumb-wrap :deep(.thumb-image.app-image) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: opacity 0.28s ease, transform 0.35s ease;
}

.game-tile:hover .thumb-wrap :deep(.thumb-image.app-image) {
  transform: scale(1.04);
}

.thumb-image--hidden {
  opacity: 0;
}

.thumb-video {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  background: var(--ink);
}

.thumb-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 4px;
  padding: 16px;
  background: linear-gradient(180deg, transparent 45%, rgba(11, 16, 32, 0.88) 100%);
  pointer-events: none;
}

.thumb-type {
  color: var(--accent-light);
  font-size: 0.625rem;
}

.thumb-name {
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.2;
  color: #fff;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 3;
  background: var(--accent-secondary);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 6px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.game-tile.category {
  border-radius: var(--radius);
  background: var(--bg-card);
}

.game-tile.category .thumb-wrap {
  aspect-ratio: 260 / 140;
  background: var(--bg-card);
}

@media (prefers-reduced-motion: reduce) {
  .game-tile,
  .thumb-wrap :deep(.thumb-image.app-image) {
    transition: none;
  }

  .game-tile:hover {
    transform: none;
  }

  .game-tile:hover .thumb-wrap :deep(.thumb-image.app-image) {
    transform: none;
  }
}
</style>
