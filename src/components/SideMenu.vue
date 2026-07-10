<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="overlay"
      aria-hidden="true"
      tabindex="-1"
      @click="$emit('close')"
    />
    <aside
      ref="menuRef"
      class="side-menu"
      :class="{ open }"
      role="dialog"
      aria-modal="true"
      aria-label="Game categories"
    >
      <div class="menu-header">
        <h2 id="side-menu-title">Category</h2>
        <button class="close-btn" aria-label="Close menu" @click="$emit('close')">×</button>
      </div>
      <nav class="menu-list" aria-labelledby="side-menu-title">
        <router-link
          v-for="cat in categories"
          :key="cat.id"
          :to="cat.to"
          class="menu-item"
          :class="{ active: activeCategory === cat.id }"
          :aria-current="activeCategory === cat.id ? 'page' : undefined"
          @click="onMenuNav(cat, $event)"
        >
          <span class="menu-icon" aria-hidden="true">
            <CategoryIcon v-if="cat.iconSrc" :src="cat.iconSrc" />
            <span v-else-if="cat.icon" v-html="cat.icon" />
          </span>
          <span>{{ cat.label }}</span>
        </router-link>
      </nav>
      <router-link
        to="/articles"
        class="menu-extra-link menu-extra-link--highlight"
        :class="{ active: activeCategory === 'articles' }"
        aria-label="Go to Articles — guides and original reads"
        @click="$emit('close')"
      >
        <span class="menu-extra-label">Guides &amp; Articles</span>
        <span class="menu-extra-hint">Reviews, tips &amp; industry</span>
      </router-link>
    </aside>
  </Teleport>
</template>

<script setup>
import { ref, toRef } from 'vue'
import { useRoute } from 'vue-router'
import { useFocusTrap, useEscapeKey } from '@/utils/a11y.js'
import { clearScrollPosition } from '@/utils/scrollCache.js'
import CategoryIcon from './CategoryIcon.vue'

const props = defineProps({
  open: Boolean,
  categories: { type: Array, required: true },
  activeCategory: { type: String, default: 'home' },
})

const emit = defineEmits(['close'])

const route = useRoute()
const menuRef = ref(null)

function onMenuNav(cat, event) {
  emit('close')
  const target = cat.to?.split('?')[0]?.split('#')[0] || ''
  const current = route.path
  if (target && current === target) {
    event.preventDefault()
    if (route.name === 'games-category') {
      clearScrollPosition(route.fullPath)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
const openRef = toRef(props, 'open')

useFocusTrap(menuRef, openRef)
useEscapeKey(() => emit('close'), openRef)
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 300;
}

.side-menu {
  position: fixed;
  top: 0;
  left: 0;
  width: min(300px, 88vw);
  height: 100%;
  background: var(--ink);
  color: var(--text-on-dark);
  z-index: 400;
  transform: translateX(-100%);
  transition: transform 0.3s ease;
  padding: max(20px, env(safe-area-inset-top, 0px)) 18px
    max(24px, env(safe-area-inset-bottom, 0px));
  overflow-y: auto;
}

.side-menu.open {
  transform: translateX(0);
}

.menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.menu-header h2 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-on-dark);
}

.close-btn {
  color: rgba(248, 250, 252, 0.7);
  font-size: 28px;
  line-height: 1;
  padding: 4px 8px;
  border-radius: 8px;
}

.close-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  background: transparent;
  border: 1px solid transparent;
  color: rgba(248, 250, 252, 0.75);
  font-size: 0.9375rem;
  transition: background 0.2s, border-color 0.2s, color 0.2s;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}

.menu-item:focus-visible {
  outline: 2px solid var(--accent-light);
  outline-offset: 2px;
}

.menu-item.active {
  background: rgba(13, 148, 136, 0.2);
  border-color: rgba(13, 148, 136, 0.45);
  color: #fff;
}

.menu-icon {
  width: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-light);
}

.menu-item.active .menu-icon {
  color: #fff;
}

.menu-extra-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 20px;
  padding: 16px;
  text-align: left;
  border: 1px solid rgba(232, 93, 76, 0.35);
  border-radius: 14px;
  background: rgba(232, 93, 76, 0.1);
  color: inherit;
}

.menu-extra-label {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
}

.menu-extra-hint {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(248, 250, 252, 0.5);
}

.menu-extra-link.active {
  border-color: var(--accent-secondary);
}

.menu-extra-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .side-menu {
    width: min(300px, 88vw);
    height: 100dvh;
    padding: max(16px, env(safe-area-inset-top, 0px))
      max(16px, env(safe-area-inset-right, 0px))
      max(20px, env(safe-area-inset-bottom, 0px))
      max(16px, env(safe-area-inset-left, 0px));
    -webkit-overflow-scrolling: touch;
  }

  .close-btn {
    min-width: var(--touch-target-min);
    min-height: var(--touch-target-min);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .menu-item {
    min-height: var(--touch-target-min);
    padding: 12px 18px;
  }

  .menu-extra-link {
    min-height: var(--touch-target-min);
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .side-menu {
    transition: none;
  }
}
</style>
