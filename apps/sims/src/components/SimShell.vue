<script setup lang="ts">
defineProps<{
  appName: string;
  era: string;
}>();

const emit = defineEmits<{
  (e: 'reset'): void;
}>();
</script>

<template>
  <div class="sim-root">
    <header class="sim-nav">
      <div class="sim-nav-left">
        <a class="back-link" href="/gallery/">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          <span>Gallery</span>
        </a>
        <div class="sim-identity">
          <span class="sim-name">{{ appName }}</span>
          <span class="sim-era">{{ era }}</span>
        </div>
      </div>
      <div class="sim-nav-right">
        <button class="reset-btn" type="button" @click="emit('reset')">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
          <span>Reset</span>
        </button>
        <chaos-creds-widget />
      </div>
    </header>

    <main class="sim-stage">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.sim-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.sim-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: #0d0d11;
  position: sticky;
  top: 0;
  z-index: 40;
}

.sim-nav-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: #e4e4e7;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
}

.back-link:hover {
  background: rgba(255, 255, 255, 0.1);
}

.sim-identity {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sim-name {
  font-weight: 700;
  font-size: 14px;
  color: #fafafa;
}

.sim-era {
  font-size: 12px;
  color: #71717a;
}

.sim-nav-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(24, 24, 27, 0.85);
  color: #d4d4d8;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.reset-btn:hover {
  background: rgba(39, 39, 42, 0.95);
}

.sim-stage {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
