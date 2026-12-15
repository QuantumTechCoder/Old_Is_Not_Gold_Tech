<script setup lang="ts">
import { computed, ref } from 'vue';
import { getCreds } from '@oing/shared-creds';
import SimShell from '../components/SimShell.vue';

const usernameInput = ref('');
const birthYear2 = ref('00');
const phoneSlider = ref(5550192834);
const errorMsg = ref('');

const formattedPhone = computed(() => {
  const s = String(phoneSlider.value).padStart(10, '0');
  return `(${s.slice(0, 3)}) ${s.slice(3, 6)}-${s.slice(6)}`;
});

function fillUsername() {
  usernameInput.value = getCreds().username;
}

function handleSubmit() {
  const creds = getCreds();
  if (usernameInput.value.trim() !== creds.username) {
    errorMsg.value = 'Unknown username. Use your saved username from "Creds" in the top bar.';
    return;
  }

  const yy = Number.parseInt(birthYear2.value, 10);
  if (Number.isNaN(yy) || yy < 0 || yy > 99) {
    errorMsg.value = 'Enter a 2-digit birth year (00-99).';
    return;
  }

  const parsedYear = 1900 + yy;
  const age = 2026 - parsedYear;
  errorMsg.value = `Born in ${parsedYear}? You are ${age} years old — accounts for users over 100 are restricted.`;
}

function reset() {
  usernameInput.value = '';
  birthYear2.value = '00';
  phoneSlider.value = 5550192834;
  errorMsg.value = '';
}
</script>

<template>
  <SimShell app-name="RetroBook" era="Circa 1999" @reset="reset">
    <div class="rb-page">
      <div class="rb-card">
        <div class="rb-head">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" stroke-width="2.2"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          <span>RetroBook Profile Verification</span>
        </div>

        <h2>Verify your birthday &amp; phone</h2>
        <p class="rb-sub">Complete Y2K-compliant verification to unlock your account.</p>

        <form class="rb-form" @submit.prevent="handleSubmit">
          <label class="rb-field">
            <div class="rb-row">
              <span>Creds Username</span>
              <button class="rb-mini" type="button" @click="fillUsername">Paste Creds</button>
            </div>
            <input v-model="usernameInput" type="text" placeholder="Your Creds username" />
          </label>

          <label class="rb-field">
            <span>Birth Year (2-digit YY)</span>
            <input v-model="birthYear2" type="text" maxlength="2" placeholder="00" />
          </label>

          <label class="rb-field">
            <div class="rb-row">
              <span>Phone Number (Drag slider to select)</span>
              <strong class="rb-phone">{{ formattedPhone }}</strong>
            </div>
            <input
              v-model.number="phoneSlider"
              type="range"
              min="1000000000"
              max="9999999999"
              step="1"
              class="rb-slider"
            />
          </label>

          <div v-if="errorMsg" class="rb-err" role="alert">{{ errorMsg }}</div>

          <button class="rb-btn" type="submit">Verify Profile</button>
        </form>
      </div>
    </div>
  </SimShell>
</template>

<style scoped>
.rb-page {
  flex: 1;
  background: #f5f3ff;
  color: #1e1b4b;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
}

.rb-card {
  width: 100%;
  max-width: 470px;
  background: #ffffff;
  border: 1px solid #ddd6fe;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 20px 50px rgba(124, 58, 237, 0.12);
}

.rb-head {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 14.5px;
  color: #6d28d9;
  margin-bottom: 12px;
}

.rb-card h2 {
  margin: 0 0 6px;
  font-size: 21px;
  font-weight: 800;
}

.rb-sub {
  margin: 0 0 20px;
  font-size: 13.5px;
  color: #64748b;
}

.rb-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.rb-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #334155;
}

.rb-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.rb-mini {
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #475569;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.rb-field input[type='text'] {
  padding: 11px 13px;
  border-radius: 9px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font-size: 14px;
}

.rb-phone {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #6d28d9;
}

.rb-slider {
  width: 100%;
  accent-color: #7c3aed;
  cursor: pointer;
}

.rb-err {
  padding: 11px 13px;
  border-radius: 9px;
  background: #fef2f2;
  border: 1px solid #ef4444;
  color: #b91c1c;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.45;
}

.rb-btn {
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #7c3aed;
  color: #fff;
  font-size: 14.5px;
  font-weight: 700;
  cursor: pointer;
}
</style>
