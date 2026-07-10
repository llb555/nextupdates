<template>
  <router-link
    :to="gameDetailRoute(game)"
    class="featured-item"
    :class="{ 'featured-item--lead': lead }"
    :aria-label="`View ${game.name} details`"
  >
    <div
      class="featured-media"
      @mouseenter="onPointerEnter"
      @mouseleave="onPointerLeave"
    >
      <GameImage
        class="featured-image"
        :class="{ 'featured-image--hidden': previewActive }"
        :game="game"
        icon-slot="featured"
        :display-px="lead ? 640 : 520"
        aspect-ratio="16 / 10"
        object-fit="cover"
        object-position="center center"
        alt=""
      />
      <video
        v-if="canPreview"
        v-show="previewActive"
        ref="videoRef"
        class="featured-video"
        :src="previewActive ? videoSrc : undefined"
        muted
        loop
        playsinline
        preload="none"
        aria-hidden="true"
        @error="onVideoError"
      />
      <div class="featured-scrim" aria-hidden="true" />
      <div class="featured-body">
        <span v-if="game.type" class="featured-type font-label">{{ game.type }}</span>
        <span class="featured-name">{{ game.name }}</span>
        <span class="featured-play font-label" aria-hidden="true">Play</span>
      </div>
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
  lead: { type: Boolean, default: false },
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
.featured-item {
  position: relative;
  display: block;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--ink-muted);
  color: var(--text-on-dark);
  text-decoration: none;
  cursor: pointer;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.06),
    0 8px 24px rgba(11, 16, 32, 0.28);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease;
}

.featured-item::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  box-shadow: inset 0 0 0 2px var(--accent-light);
  transition: opacity 0.25s ease;
}

.featured-item:hover {
  transform: translateY(-2px);
  box-shadow:
    0 0 0 1px rgba(20, 184, 166, 0.28),
    var(--shadow-diffuse);
}

.featured-item:active {
  transform: scale(0.99);
}

.featured-item:hover::before {
  opacity: 1;
}

.featured-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.featured-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.featured-media :deep(.featured-image.app-image) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition:
    opacity 0.28s ease,
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.featured-item:hover .featured-media :deep(.featured-image.app-image) {
  transform: scale(1.05);
}

.featured-image--hidden {
  opacity: 0;
}

.featured-video {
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

.featured-scrim {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: linear-gradient(
    185deg,
    transparent 22%,
    rgba(11, 16, 32, 0.45) 58%,
    rgba(11, 16, 32, 0.94) 100%
  );
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.featured-item:hover .featured-scrim {
  opacity: 0.92;
}

.featured-body {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  padding: 16px 18px;
  pointer-events: none;
}

.featured-type {
  color: var(--accent-light);
  font-size: 0.625rem;
}

.featured-name {
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-align: left;
  width: 100%;
}

.featured-play {
  margin-top: 2px;
  padding: 5px 12px;
  border-radius: var(--radius-pill);
  background: var(--accent);
  color: #fff;
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  opacity: 0;
  transform: translateY(6px);
  transition:
    opacity 0.22s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.featured-item:hover .featured-play,
.featured-item:focus-visible .featured-play {
  opacity: 1;
  transform: translateY(0);
}

.featured-item--lead .featured-media {
  aspect-ratio: 16 / 9;
}

.featured-item--lead .featured-body {
  padding: 20px 22px;
  gap: 6px;
}

.featured-item--lead .featured-name {
  font-size: clamp(1.0625rem, 2.8vw, 1.375rem);
}

.featured-item--lead .featured-play {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 768px) {
  .featured-item {
    border-radius: var(--radius);
    -webkit-tap-highlight-color: transparent;
  }

  .featured-body {
    padding: 14px 16px;
  }

  .featured-name {
    font-size: 0.875rem;
  }

  .featured-item--lead .featured-body {
    padding: 16px 18px;
  }

  .featured-item--lead .featured-name {
    font-size: 1rem;
  }

  .featured-play {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .featured-item,
  .featured-media :deep(.featured-image.app-image),
  .featured-scrim,
  .featured-play,
  .featured-item::before {
    transition: none;
  }

  .featured-item:hover {
    transform: none;
  }

  .featured-item:hover .featured-media :deep(.featured-image.app-image) {
    transform: none;
  }
}
</style>
