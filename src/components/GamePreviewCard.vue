<template>
  <section
    class="preview-card"
    :class="{ compact }"
    :aria-labelledby="titleId"
  >
    <div class="preview-stage" aria-hidden="true">
      <video
        v-if="useVideo"
        ref="videoRef"
        class="stage-media"
        :src="videoSrc"
        muted
        loop
        playsinline
        autoplay
        preload="metadata"
        @error="onVideoError"
      />
      <div v-else class="stage-media stage-fallback" :style="bgStyle" />
      <div class="stage-vignette" />
    </div>

    <div class="preview-panel">
      <div class="preview-info">
        <div class="preview-icon-wrap">
          <GameImage
            :game="game"
            icon-slot="hero"
            :display-px="compact ? 88 : 108"
            eager
            aspect-ratio="1"
          />
        </div>
        <div class="preview-meta">
          <h2 :id="titleId" class="preview-title">{{ game.name }}</h2>
          <span v-if="game.type" class="type-tag">{{ game.type }}</span>
        </div>
      </div>

      <p v-if="showLandscape && isLandscape" class="landscape-badge" role="note">
        <span aria-hidden="true">↻</span>
        Best in landscape — rotate your device when playing
      </p>

      <button
        v-if="showPlayButton"
        type="button"
        class="play-now-btn"
        :aria-label="`Play ${game.name} now`"
        @click="$emit('play')"
      >
        Play Now
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { gameHeroBgSrc, gameVideoSrc } from '@/utils/gameImages.js'
import { isHorizontalGame } from '@/utils/a11y.js'
import GameImage from './GameImage.vue'

const props = defineProps({
  game: { type: Object, required: true },
  titleId: { type: String, default: 'game-preview-title' },
  compact: { type: Boolean, default: false },
  showPlayButton: { type: Boolean, default: true },
  showLandscape: { type: Boolean, default: true },
  /** Pause background preview clip (e.g. while iframe is open) */
  paused: { type: Boolean, default: false },
})

defineEmits(['play'])

const videoRef = ref(null)
const videoFailed = ref(false)
const reduceMotion = ref(false)

const isLandscape = computed(() => isHorizontalGame(props.game))
const videoSrc = computed(() => gameVideoSrc(props.game))
const useVideo = computed(
  () => !!videoSrc.value && !videoFailed.value && !reduceMotion.value
)

const bgStyle = computed(() => ({
  backgroundImage: `url(${gameHeroBgSrc(props.game)})`,
}))

function onVideoError() {
  videoFailed.value = true
}

function syncVideoPlayback() {
  const el = videoRef.value
  if (!el || !useVideo.value) return
  if (props.paused) {
    el.pause()
  } else {
    el.play().catch(() => {})
  }
}

onMounted(() => {
  reduceMotion.value =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  syncVideoPlayback()
})

onBeforeUnmount(() => {
  videoRef.value?.pause()
})

watch(() => props.game, () => {
  videoFailed.value = false
})

watch([useVideo, () => props.paused], syncVideoPlayback)
</script>

<style scoped>
.preview-card {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  isolation: isolate;
  width: 100%;
  background: var(--ink-muted);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.04),
    0 16px 40px rgba(11, 16, 32, 0.28);
}

.preview-stage {
  position: relative;
  height: clamp(180px, 38vw, 320px);
  overflow: hidden;
}

.preview-card.compact .preview-stage {
  height: clamp(150px, 42vw, 220px);
}

.stage-media {
  position: absolute;
  inset: -12%;
  width: 124%;
  height: 124%;
  object-fit: cover;
  filter: blur(14px) brightness(0.52) saturate(1.2);
  transform: scale(1.05);
  pointer-events: none;
}

.stage-fallback {
  background-size: cover;
  background-position: center;
}

.stage-vignette {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(11, 16, 32, 0.1) 0%,
    rgba(11, 16, 32, 0.45) 55%,
    rgba(11, 16, 32, 0.92) 100%
  );
}

.preview-panel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px 20px 20px;
  margin-top: -28px;
  background: var(--ink-soft);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--text-on-dark);
}

.preview-card.compact .preview-panel {
  padding: 14px 16px 16px;
  margin-top: -22px;
  gap: 14px;
}

.preview-info {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.preview-icon-wrap {
  width: 108px;
  height: 108px;
  border-radius: 16px;
  flex-shrink: 0;
  overflow: hidden;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
  border: 1px solid var(--border-subtle);
}

.preview-card.compact .preview-icon-wrap {
  width: 88px;
  height: 88px;
  border-radius: 14px;
}

.preview-icon-wrap :deep(.app-image) {
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.preview-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.preview-title {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 4.5vw, 1.75rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--text-on-dark);
}

.preview-card.compact .preview-title {
  font-size: clamp(1.125rem, 4vw, 1.375rem);
}

.type-tag {
  display: inline-block;
  padding: 5px 14px;
  border: 1px solid rgba(20, 184, 166, 0.45);
  border-radius: var(--radius-pill);
  background: rgba(var(--accent-rgb), 0.12);
  color: var(--accent-light);
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1.2;
}

.landscape-badge {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  padding: 10px 12px;
  background: rgba(var(--accent-secondary-rgb), 0.1);
  border: 1px solid rgba(var(--accent-secondary-rgb), 0.28);
  border-radius: var(--radius);
  color: rgba(248, 250, 252, 0.75);
  font-size: 12px;
  line-height: 1.4;
}

.landscape-badge span[aria-hidden] {
  color: var(--accent-secondary);
  font-size: 16px;
  flex-shrink: 0;
}

.play-now-btn {
  width: 100%;
  padding: 15px 24px;
  background: var(--accent);
  color: #fff;
  font-family: var(--font-display);
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  border-radius: var(--radius-pill);
  transition:
    background 0.22s ease,
    transform 0.15s ease,
    box-shadow 0.22s ease;
  box-shadow: 0 6px 20px rgba(var(--accent-rgb), 0.35);
}

.play-now-btn:hover {
  background: var(--accent-light);
  box-shadow: 0 8px 28px rgba(var(--accent-rgb), 0.45);
}

.play-now-btn:active {
  transform: scale(0.98);
}

.play-now-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

@media (max-width: 768px) {
  .preview-panel {
    padding: 14px 16px 16px;
    gap: 12px;
  }

  .preview-info {
    gap: 12px;
  }

  .play-now-btn {
    min-height: var(--touch-target-min);
    padding: 14px 20px;
    font-size: 16px;
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 430px) {
  .preview-card.compact .preview-stage {
    height: clamp(140px, 36vw, 200px);
  }

  .preview-card.compact .preview-icon-wrap {
    width: 72px;
    height: 72px;
  }

  .preview-card.compact .preview-panel {
    padding: 12px 14px 14px;
    gap: 10px;
    margin-top: -18px;
  }

  .preview-card.compact .preview-info {
    gap: 10px;
  }

  .preview-card.compact .preview-title {
    font-size: 17px;
  }

  .landscape-badge {
    font-size: 11px;
    padding: 8px 10px;
  }

  .play-now-btn {
    padding: 12px 18px;
    font-size: 15px;
  }
}
</style>
