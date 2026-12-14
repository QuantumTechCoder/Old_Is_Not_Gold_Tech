<script setup lang="ts">
import { ref } from 'vue';
import SimShell from '../components/SimShell.vue';

const age = ref('');
const errorMsg = ref('');

function handleContinue() {
  if (!String(age.value ?? '').trim()) {
    errorMsg.value = 'Please enter your age.';
    return;
  }
  errorMsg.value = 'Sorry, email already taken by another user!';
}

function reset() {
  age.value = '';
  errorMsg.value = '';
}
</script>

<template>
  <SimShell app-name="PinBoardr" era="Circa 2015" @reset="reset">
    <div class="pin-canvas">
      <div class="masonry-bg" aria-hidden="true">
        <div class="pin-tile t1">Minimalist Workspace</div>
        <div class="pin-tile t2">Sourdough Recipes</div>
        <div class="pin-tile t3">Nordic Cabin Interior</div>
        <div class="pin-tile t4">Vintage Camera Gear</div>
        <div class="pin-tile t5">Mid-Century Chairs</div>
        <div class="pin-tile t6">Tokyo Night Street</div>
        <div class="pin-tile t7">Typography Posters</div>
        <div class="pin-tile t8">Botanical Prints</div>
      </div>

      <div class="pin-modal">
        <div class="pin-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e60023" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>
        </div>
        <div class="pin-step">Step 2 of 3</div>
        <h2>Welcome to PinBoardr</h2>
        <p class="pin-sub">Tell us your age so we can personalize your home feed.</p>

        <form class="pin-form" @submit.prevent="handleContinue">
          <label class="pin-label">
            <span>Enter your age:</span>
            <input v-model="age" type="number" min="1" max="120" placeholder="25" />
          </label>

          <div v-if="errorMsg" class="pin-error" role="alert">
            {{ errorMsg }}
          </div>

          <button class="pin-btn" type="submit">Continue</button>
        </form>
      </div>
    </div>
  </SimShell>
</template>

<style scoped>
.pin-canvas {
  flex: 1;
  position: relative;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  overflow: hidden;
}

.masonry-bg {
  position: absolute;
  inset: 0;
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  filter: blur(4px) brightness(0.85);
  opacity: 0.55;
  pointer-events: none;
}

.pin-tile {
  border-radius: 16px;
  padding: 18px;
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: flex-end;
  min-height: 210px;
}

.t1 { background: linear-gradient(135deg, #334155, #0f172a); }
.t2 { background: linear-gradient(135deg, #d97706, #92400e); }
.t3 { background: linear-gradient(135deg, #059669, #064e3b); }
.t4 { background: linear-gradient(135deg, #4f46e5, #312e81); }
.t5 { background: linear-gradient(135deg, #db2777, #831843); }
.t6 { background: linear-gradient(135deg, #0284c7, #0c4a6e); }
.t7 { background: linear-gradient(135deg, #7c3aed, #4c1d95); }
.t8 { background: linear-gradient(135deg, #16a34a, #14532d); }

.pin-modal {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 400px;
  background: #ffffff;
  color: #111827;
  border-radius: 24px;
  padding: 34px 28px;
  text-align: center;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.25);
  border: 1px solid #e5e7eb;
}

.pin-logo {
  width: 48px;
  height: 48px;
  margin: 0 auto 12px;
  border-radius: 999px;
  background: #ffe4e6;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pin-step {
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9ca3af;
  margin-bottom: 6px;
}

.pin-modal h2 {
  margin: 0 0 8px;
  font-size: 22px;
  font-weight: 800;
}

.pin-sub {
  margin: 0 0 22px;
  font-size: 13.5px;
  color: #6b7280;
}

.pin-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  text-align: left;
}

.pin-label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #374151;
}

.pin-label input {
  padding: 12px 14px;
  border-radius: 14px;
  border: 2px solid #e5e7eb;
  background: #ffffff;
  font-size: 15px;
  color: #111827;
  outline: none;
}

.pin-label input:focus {
  border-color: #e60023;
}

.pin-error {
  padding: 11px 13px;
  border-radius: 12px;
  background: #fff1f2;
  border: 1px solid #fb7185;
  color: #be123c;
  font-size: 13.5px;
  font-weight: 700;
}

.pin-btn {
  padding: 13px;
  border-radius: 999px;
  border: none;
  background: #e60023;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.pin-btn:hover {
  background: #cc001f;
}
</style>
