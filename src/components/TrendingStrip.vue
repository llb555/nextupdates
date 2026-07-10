<template>
  <section class="trending-strip" aria-labelledby="trending-strip-heading">
    <div class="strip-head">
      <h2 id="trending-strip-heading" class="strip-title font-display">Trending</h2>
      <span class="strip-count font-label">{{ games.length }} hot</span>
    </div>
    <div class="strip-track-wrap">
      <div class="strip-track" tabindex="0">
        <router-link
          v-for="(game, i) in games"
          :key="'strip-' + (game.src || game.name)"
          :to="gameDetailRoute(game)"
          class="strip-chip"
          :style="{ '--chip-i': i }"
          :aria-label="`Play ${game.name}`"
        >
          <span class="strip-rank font-mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="strip-thumb">
            <GameImage
              :game="game"
              icon-slot="icon"
              :display-px="72"
              aspect-ratio="1 / 1"
              object-fit="cover"
              alt=""
            />
          </div>
          <div class="strip-meta">
            <span class="strip-name truncate">{{ game.name }}</span>
            <span v-if="game.type" class="strip-type font-label">{{ game.type }}</span>
          </div>
          <span class="strip-arrow" aria-hidden="true">→</span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { gameDetailRoute } from '@/utils/games.js'
import GameImage from './GameImage.vue'

defineProps({
  games: { type: Array, default: () => [] },
})
</script>

<style scoped>
.trending-strip {
  margin: 32px 0;
  padding: 28px 0;
  border-top: 3px solid var(--ink);
  border-bottom: 3px solid var(--ink);
  position: relative;
}

.trending-strip::before {
  content: '';
  position: absolute;
  top: -3px;
  left: 0;
  width: 72px;
  height: 3px;
  background: var(--accent-secondary);
}

.strip-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.strip-title {
  margin: 0;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ink);
}

.strip-count {
  color: var(--accent-secondary);
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background: rgba(var(--accent-secondary-rgb), 0.1);
}

.strip-track-wrap {
  position: relative;
  margin: 0 calc(-1 * var(--page-pad-x));
  padding: 0 var(--page-pad-x);
}

.strip-track-wrap::before,
.strip-track-wrap::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 6px;
  width: 32px;
  z-index: 2;
  pointer-events: none;
}

.strip-track-wrap::before {
  left: 0;
  background: linear-gradient(90deg, var(--bg) 30%, transparent);
}

.strip-track-wrap::after {
  right: 0;
  background: linear-gradient(270deg, var(--bg) 30%, transparent);
}

.strip-track {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.strip-track::-webkit-scrollbar {
  display: none;
}

.strip-chip {
  flex: 0 0 min(292px, 78vw);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px 12px 14px;
  background: linear-gradient(135deg, var(--ink-soft) 0%, var(--ink) 100%);
  color: var(--text-on-dark);
  border-radius: var(--radius-lg);
  scroll-snap-align: start;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.06),
    0 8px 20px rgba(11, 16, 32, 0.22);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease,
    background 0.28s ease;
}

.strip-chip:hover {
  transform: translateY(-2px);
  box-shadow:
    0 0 0 1px rgba(20, 184, 166, 0.22),
    var(--shadow-diffuse);
}

.strip-chip:active {
  transform: scale(0.99);
}

.strip-chip:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.strip-rank {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--accent-light);
  flex-shrink: 0;
  min-width: 1.5rem;
}

.strip-thumb {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: 14px;
  overflow: hidden;
  background: var(--ink-muted);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.strip-chip:hover .strip-thumb {
  transform: scale(1.06);
}

.strip-thumb :deep(.app-image) {
  width: 100%;
  height: 100%;
}

.strip-meta {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.strip-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9375rem;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.strip-type {
  font-size: 0.625rem;
  color: rgba(248, 250, 252, 0.5);
}

.strip-arrow {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--accent-light);
  opacity: 0;
  transform: translateX(-6px);
  transition:
    opacity 0.22s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.strip-chip:hover .strip-arrow,
.strip-chip:focus-visible .strip-arrow {
  opacity: 1;
  transform: translateX(0);
}

@media (max-width: 768px) {
  .strip-arrow {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .strip-chip,
  .strip-thumb,
  .strip-arrow {
    transition: none;
  }

  .strip-chip:hover {
    transform: none;
  }

  .strip-chip:hover .strip-thumb {
    transform: none;
  }
}
</style>
