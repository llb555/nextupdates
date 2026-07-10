<template>
  <section class="hero-mosaic" aria-label="Featured games">
    <div class="mosaic-grid">
      <router-link
        v-for="(game, i) in displayGames"
        :key="(game.src || game.name) + '-' + i"
        :to="gameDetailRoute(game)"
        class="mosaic-tile"
        :class="`mosaic-tile--${i + 1}`"
        :aria-label="`Play ${game.name}`"
      >
        <GameImage
          :game="game"
          icon-slot="featured"
          :display-px="i === 0 ? 640 : 400"
          aspect-ratio="auto"
          object-fit="cover"
          class="mosaic-img"
          :eager="i === 0"
          alt=""
        />
        <div class="mosaic-scrim" aria-hidden="true" />
        <div class="mosaic-body">
          <span v-if="game.type" class="mosaic-type font-label">{{ game.type }}</span>
          <h2 class="mosaic-name">{{ game.name }}</h2>
          <span class="mosaic-cta">Play now</span>
        </div>
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { gameDetailRoute } from '@/utils/games.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  games: { type: Array, default: () => [] },
})

const displayGames = computed(() => props.games.slice(0, 3))
</script>

<style scoped>
.hero-mosaic {
  margin-bottom: 8px;
}

.mosaic-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 12px;
  min-height: 340px;
}

.mosaic-tile {
  position: relative;
  display: block;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--ink-muted);
  min-height: 0;
  color: var(--text-on-dark);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.05),
    0 12px 32px rgba(11, 16, 32, 0.2);
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.32s ease;
}

.mosaic-tile::after {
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

.mosaic-tile:hover {
  transform: scale(1.012) translateY(-1px);
  box-shadow:
    0 0 0 1px rgba(20, 184, 166, 0.22),
    var(--shadow-diffuse);
}

.mosaic-tile:hover::after {
  opacity: 1;
}

.mosaic-tile:hover .mosaic-img :deep(img),
.mosaic-tile:hover .mosaic-img :deep(.img-foreground),
.mosaic-tile:hover .mosaic-img :deep(.img-backdrop) {
  transform: scale(1.04);
}

.mosaic-tile:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

.mosaic-tile--1 {
  grid-row: 1 / span 2;
  grid-column: 1;
  min-height: 320px;
}

.mosaic-tile--2 {
  grid-column: 2;
  grid-row: 1;
}

.mosaic-tile--3 {
  grid-column: 2;
  grid-row: 2;
}

.mosaic-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.mosaic-img :deep(img),
.mosaic-img :deep(.img-foreground),
.mosaic-img :deep(.img-backdrop) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.mosaic-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 30%,
    rgba(11, 16, 32, 0.55) 72%,
    rgba(11, 16, 32, 0.92) 100%
  );
  pointer-events: none;
}

.mosaic-body {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mosaic-type {
  color: var(--accent-light);
}

.mosaic-name {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 2.5vw, 1.75rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.mosaic-tile--1 .mosaic-name {
  font-size: clamp(1.5rem, 3.5vw, 2.25rem);
}

.mosaic-cta {
  align-self: flex-start;
  margin-top: 4px;
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  background: var(--accent);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.85;
  transform: translateY(4px);
  transition:
    opacity 0.22s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    background 0.2s ease;
}

.mosaic-tile:hover .mosaic-cta {
  opacity: 1;
  transform: translateY(0);
  background: var(--accent-light);
}

@media (max-width: 768px) {
  .mosaic-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    min-height: 0;
  }

  .mosaic-tile--1,
  .mosaic-tile--2,
  .mosaic-tile--3 {
    grid-column: 1;
    grid-row: auto;
    min-height: 200px;
  }

  .mosaic-tile--1 {
    min-height: 240px;
  }

  .mosaic-body {
    padding: 16px 18px;
  }

  .mosaic-cta {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mosaic-tile,
  .mosaic-img :deep(img),
  .mosaic-img :deep(.img-foreground),
  .mosaic-img :deep(.img-backdrop),
  .mosaic-cta,
  .mosaic-tile::after {
    transition: none;
  }

  .mosaic-tile:hover {
    transform: none;
  }

  .mosaic-tile:hover .mosaic-img :deep(img),
  .mosaic-tile:hover .mosaic-img :deep(.img-foreground),
  .mosaic-tile:hover .mosaic-img :deep(.img-backdrop) {
    transform: none;
  }
}
</style>
