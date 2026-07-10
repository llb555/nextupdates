<template>
  <div
    class="section-title-wrap"
    :class="{
      'align-left': align === 'left',
      dark: dark,
      display: display,
    }"
  >
    <p v-if="kicker" class="section-kicker font-label">{{ kicker }}</p>
    <h2
      :id="id"
      class="section-title"
      :class="{
        serif: serif,
        display: display,
        'align-left': align === 'left',
      }"
    >
      {{ title }}
    </h2>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  kicker: { type: String, default: '' },
  serif: { type: Boolean, default: false },
  display: { type: Boolean, default: false },
  dark: { type: Boolean, default: false },
  id: { type: String, default: undefined },
  align: { type: String, default: 'center' },
})
</script>

<style scoped>
.section-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
  padding-left: 0;
}

.section-title-wrap.align-left {
  align-items: flex-start;
}

.section-title-wrap.display {
  padding-left: 14px;
  border-left: 3px solid var(--accent);
}

.section-title-wrap.display.dark {
  border-left-color: var(--accent-light);
}

.section-title-wrap.dark .section-kicker {
  color: var(--accent-light);
}

.section-title-wrap.dark .section-title {
  color: var(--text-on-dark);
}

.section-kicker {
  margin: 0;
  color: var(--accent-secondary);
}

.section-title {
  width: 100%;
  text-align: center;
  color: var(--ink);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.section-title.serif {
  font-family: var(--font-serif);
  font-weight: 500;
  font-size: clamp(1.375rem, 3vw, 1.75rem);
}

.section-title.display {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.5rem, 3.5vw, 2rem);
  letter-spacing: -0.04em;
  text-transform: none;
}

.section-title.align-left,
.section-title-wrap.align-left .section-title {
  text-align: left;
}

@media (max-width: 768px) {
  .section-title-wrap {
    margin-bottom: 12px;
  }

  .section-title {
    text-align: left;
  }
}
</style>
