<template>
  <router-link
    :to="gameDetailRoute(game)"
    class="related-card"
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
        icon-slot="card"
        :display-px="260"
        aspect-ratio="260 / 140"
        object-fit="contain"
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
    </div>
    <span class="related-name truncate">{{ game.name }}</span>
  </router-link>
</template>

<script setup>
import { toRef } from 'vue'
import { gameDetailRoute } from '@/utils/games.js'
import { useGameHoverPreview } from '@/composables/useGameHoverPreview.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  game: { type: Object, required: true },
})

const {
  previewActive,
  videoRef,
  videoSrc,
  canPreview,
  onPointerEnter,
  onPointerLeave,
  onVideoError,
} = useGameHoverPreview(toRef(props, 'game'))
</script>

<style scoped>
.related-card {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: var(--ink-muted);
  border-radius: var(--radius-lg);
  overflow: hidden;
  color: var(--text-on-dark);
  text-decoration: none;
  text-align: left;
  cursor: pointer;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.05),
    0 6px 18px rgba(11, 16, 32, 0.22);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease;
}

.related-card:hover {
  transform: translateY(-2px);
  box-shadow:
    0 0 0 1px rgba(20, 184, 166, 0.22),
    var(--shadow-diffuse);
}

.related-card:active {
  transform: scale(0.99);
}

.related-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.thumb-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 260 / 140;
  background: var(--ink);
  overflow: hidden;
}

.thumb-wrap :deep(.thumb-image.app-image) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition:
    opacity 0.28s ease,
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.related-card:hover .thumb-wrap :deep(.thumb-image.app-image) {
  transform: scale(1.05);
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
  object-position: center center;
  pointer-events: none;
  background: var(--ink);
}

.related-name {
  display: block;
  padding: 10px 14px;
  font-family: var(--font-display);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-align: left;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

@media (prefers-reduced-motion: reduce) {
  .related-card,
  .thumb-wrap :deep(.thumb-image.app-image) {
    transition: none;
  }

  .related-card:hover {
    transform: none;
  }

  .related-card:hover .thumb-wrap :deep(.thumb-image.app-image) {
    transform: none;
  }
}
</style>
