<template>
  <div
    class="share-actions"
    :class="{ compact, block: !compact }"
    role="group"
    :aria-label="groupLabel"
  >
    <button
      type="button"
      class="share-trigger"
      :disabled="busy"
      :aria-label="groupLabel"
      :title="statusMessage || triggerTitle"
      @click="onShareLink"
    >
      <svg
        class="share-icon"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7" />
        <path d="M12 16V4m0 0l-4 4m4-4l4 4" />
      </svg>
      <span v-if="!compact" class="share-label">{{ shareButtonLabel }}</span>
    </button>
    <span
      v-if="statusMessage"
      class="share-toast"
      role="status"
      aria-live="polite"
    >{{ statusMessage }}</span>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { canNativeShare, shareLink } from '@/utils/share.js'

const props = defineProps({
  url: { type: String, required: true },
  groupLabel: { type: String, default: 'Share link' },
  /** Icon-only control; no URL block or full-width button */
  compact: { type: Boolean, default: true },
})

const busy = ref(false)
const statusMessage = ref('')
let statusTimer = null

const shareButtonLabel = computed(() =>
  canNativeShare() ? 'Share link' : 'Copy link'
)

const triggerTitle = computed(() => shareButtonLabel.value)

function clearStatusLater() {
  if (statusTimer) clearTimeout(statusTimer)
  statusTimer = setTimeout(() => {
    statusMessage.value = ''
  }, 2200)
}

function setStatus(msg) {
  statusMessage.value = msg
  clearStatusLater()
}

onUnmounted(() => {
  if (statusTimer) clearTimeout(statusTimer)
})

async function onShareLink() {
  if (busy.value || !props.url) return
  busy.value = true
  try {
    const result = await shareLink(props.url)
    if (result === 'shared') setStatus('Shared')
    else if (result === 'copied') setStatus('Copied')
    else if (result === 'cancelled') setStatus('')
    else setStatus('Failed')
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.share-actions {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.share-actions.compact .share-trigger {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition:
    background 0.3s var(--ease-fluid),
    border-color 0.3s var(--ease-fluid),
    color 0.3s var(--ease-fluid),
    transform 0.3s var(--ease-fluid);
}

.share-actions.compact .share-trigger:hover:not(:disabled) {
  border-color: rgba(var(--accent-rgb), 0.45);
  background: var(--accent-soft);
  color: var(--accent);
}

.share-actions.compact .share-trigger:active:not(:disabled) {
  transform: scale(0.98);
}

.share-actions.block {
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  gap: 8px;
}

.share-actions.block .share-trigger {
  width: 100%;
  min-height: var(--touch-target-min);
  padding: 10px 18px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--accent);
  background: var(--accent);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  gap: 8px;
  transition:
    background 0.3s var(--ease-fluid),
    border-color 0.3s var(--ease-fluid),
    transform 0.3s var(--ease-fluid);
}

.share-actions.block .share-trigger:hover:not(:disabled) {
  background: var(--accent-light);
  border-color: var(--accent-light);
}

.share-actions.block .share-trigger:active:not(:disabled) {
  transform: scale(0.98);
}

.share-label {
  line-height: 1;
}

.share-trigger:disabled {
  opacity: 0.55;
  cursor: wait;
}

.share-trigger:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.share-toast {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 20;
  padding: 4px 10px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--accent);
  white-space: nowrap;
  pointer-events: none;
  box-shadow: var(--shadow-diffuse);
}

.share-actions.block .share-toast {
  position: static;
  text-align: center;
  box-shadow: none;
  border: none;
  background: transparent;
  padding: 0;
}
</style>
