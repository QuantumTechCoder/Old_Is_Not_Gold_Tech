<script setup lang="ts">
import { ref } from 'vue';
import { getCreds } from '@oing/shared-creds';
import SimShell from '../components/SimShell.vue';

const FIRST_WORDS = [
  'marcus', 'elena', 'julian', 'clara', 'owen', 'nadia',
  'devon', 'tessa', 'felix', 'iris', 'lucas', 'mira',
];
const SECOND_WORDS = [
  'vance', 'brooks', 'mercer', 'hayes', 'sterling', 'reid',
  'frost', 'walker', 'bennett', 'quinn', 'cole', 'parker',
];

function randomTwoWordUsername(): string {
  const w1 = FIRST_WORDS[Math.floor(Math.random() * FIRST_WORDS.length)];
  const w2 = SECOND_WORDS[Math.floor(Math.random() * SECOND_WORDS.length)];
  return `${w1}_${w2}`;
}

const username = ref('');
const password = ref('');
const errorMsg = ref('');

function handleSubmit() {
  const creds = getCreds();
  const u = username.value.trim();

  if (!u || !password.value) {
    errorMsg.value = 'Please enter both a username and a password.';
    return;
  }

  if (u !== creds.username) {
    errorMsg.value = 'Unknown account identity. Use your username from "Creds" in the top bar.';
    return;
  }

  const victim = randomTwoWordUsername();
  errorMsg.value = `THIS PASSWORD IS ALREADY USED BY THE USER WITH USERNAME "${victim}"`;
}

function reset() {
  username.value = '';
  password.value = '';
  errorMsg.value = '';
}
</script>

<template>
  <SimShell app-name="BloxForge" era="Circa 2012" @reset="reset">
    <div class="bf-page">
      <div class="bf-header">
        <div class="bf-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
          <span>BLOXFORGE</span>
        </div>
        <div class="bf-links">
          <span>Games</span>
          <span>Avatar Shop</span>
          <span>Create</span>
          <span>Forums</span>
        </div>
      </div>

      <div class="bf-main">
        <div class="bf-promo">
          <h1>Powering Imagination Since 2006</h1>
          <p>Build worlds, script adventures, and play with millions of creators online.</p>
          <div class="bf-worlds">
            <div class="world-tile w1"><span>Obby Mega Tower</span><small>14.2k playing</small></div>
            <div class="world-tile w2"><span>Tycoon City 2</span><small>9.8k playing</small></div>
            <div class="world-tile w3"><span>Skywars Arena</span><small>6.1k playing</small></div>
          </div>
        </div>

        <div class="bf-card">
          <h2>Sign Up and Start Building!</h2>
          <form class="bf-form" @submit.prevent="handleSubmit">
            <label class="bf-field">
              <span>Username</span>
              <input v-model="username" type="text" placeholder="Don't use your real name" autocomplete="off" />
            </label>
            <label class="bf-field">
              <span>Password</span>
              <input v-model="password" type="password" placeholder="Minimum 8 characters" autocomplete="new-password" />
            </label>

            <div v-if="errorMsg" class="bf-error" role="alert">
              {{ errorMsg }}
            </div>

            <button class="bf-submit" type="submit">Sign Up</button>
          </form>
          <p class="bf-terms">By clicking Sign Up, you agree to the Terms of Use and Privacy Policy.</p>
        </div>
      </div>
    </div>
  </SimShell>
</template>

<style scoped>
.bf-page {
  flex: 1;
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0f172a 100%);
  color: #f8fafc;
  display: flex;
  flex-direction: column;
}

.bf-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 36px;
  background: rgba(15, 23, 42, 0.75);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.bf-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 900;
  letter-spacing: 0.06em;
  font-size: 18px;
}

.bf-links {
  display: flex;
  gap: 24px;
  font-size: 14px;
  font-weight: 600;
  color: #cbd5e1;
}

.bf-main {
  flex: 1;
  max-width: 1080px;
  width: 100%;
  margin: 0 auto;
  padding: 48px 24px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 48px;
  align-items: center;
}

@media (max-width: 820px) {
  .bf-main {
    grid-template-columns: 1fr;
  }
}

.bf-promo h1 {
  margin: 0 0 14px;
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 900;
  line-height: 1.1;
}

.bf-promo p {
  margin: 0 0 28px;
  font-size: 16px;
  color: #cbd5e1;
  line-height: 1.5;
}

.bf-worlds {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.world-tile {
  padding: 16px 12px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.world-tile small {
  font-weight: 500;
  color: #e2e8f0;
  font-size: 11.5px;
}

.w1 { background: linear-gradient(135deg, #2563eb, #1d4ed8); }
.w2 { background: linear-gradient(135deg, #059669, #047857); }
.w3 { background: linear-gradient(135deg, #7c3aed, #5b21b6); }

.bf-card {
  background: #ffffff;
  color: #111827;
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
}

.bf-card h2 {
  margin: 0 0 18px;
  font-size: 20px;
  font-weight: 800;
  text-align: center;
}

.bf-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bf-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  font-weight: 700;
  color: #374151;
}

.bf-field input {
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #111827;
  font-size: 14px;
  outline: none;
}

.bf-field input:focus {
  border-color: #2563eb;
  background: #fff;
}

.bf-error {
  padding: 11px 13px;
  border-radius: 8px;
  background: #fef2f2;
  border: 1px solid #ef4444;
  color: #b91c1c;
  font-size: 12.5px;
  font-weight: 800;
  line-height: 1.45;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.bf-submit {
  padding: 12px;
  border-radius: 8px;
  border: none;
  background: #00b06f;
  color: #fff;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}

.bf-submit:hover {
  background: #009960;
}

.bf-terms {
  margin: 14px 0 0;
  font-size: 11.5px;
  color: #64748b;
  text-align: center;
}
</style>
