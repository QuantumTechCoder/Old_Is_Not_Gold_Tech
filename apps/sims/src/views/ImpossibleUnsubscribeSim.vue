<script setup lang="ts">
import { ref } from 'vue';
import { getCreds } from '@oing/shared-creds';
import SimShell from '../components/SimShell.vue';

const phase = ref<'prompt' | 'login' | 'notfound' | 'subscribed'>('prompt');
const usernameInput = ref('');
const passwordInput = ref('');
const errorMsg = ref('');

function fillCreds() {
  const creds = getCreds();
  usernameInput.value = creds.email;
  passwordInput.value = creds.password;
}

function handleSignIn() {
  const creds = getCreds();
  const u = usernameInput.value.trim();
  const p = passwordInput.value;

  if ((u !== creds.email && u !== creds.username) || p !== creds.password) {
    errorMsg.value = 'Invalid credentials. Copy your identity from "Creds" in the top bar.';
    return;
  }

  errorMsg.value = '';
  phase.value = 'notfound';
}

function createAccountToUnsubscribe() {
  phase.value = 'subscribed';
}

function reset() {
  phase.value = 'prompt';
  usernameInput.value = '';
  passwordInput.value = '';
  errorMsg.value = '';
}
</script>

<template>
  <SimShell app-name="MailChomp" era="Circa 2016" @reset="reset">
    <div class="mc-page">
      <div class="mc-card">
        <div class="mc-brand">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2.2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <span>MailChomp Preference Center</span>
        </div>

        <template v-if="phase === 'prompt'">
          <h2>Manage Email Preferences</h2>
          <p class="mc-sub">You are currently receiving <strong>47 weekly marketing digests</strong>.</p>
          <button class="mc-danger" type="button" @click="phase = 'login'">
            Unsubscribe from all emails
          </button>
        </template>

        <template v-else-if="phase === 'login'">
          <h2>Sign in to unsubscribe</h2>
          <p class="mc-sub">For your security, please sign in with your Creds before unsubscribing.</p>
          <form class="mc-form" @submit.prevent="handleSignIn">
            <input v-model="usernameInput" type="text" placeholder="Email or Username" />
            <input v-model="passwordInput" type="password" placeholder="Password" />
            <div v-if="errorMsg" class="mc-err">{{ errorMsg }}</div>
            <div class="mc-actions">
              <button class="mc-sec" type="button" @click="fillCreds">Autofill Creds</button>
              <button class="mc-pri" type="submit">Sign In to Unsubscribe</button>
            </div>
          </form>
        </template>

        <template v-else-if="phase === 'notfound'">
          <h2>Account not found</h2>
          <div class="mc-err">
            We couldn't find a MailChomp profile for this email. Please create an account to unsubscribe from our mailing list.
          </div>
          <button class="mc-pri full" type="button" @click="createAccountToUnsubscribe">
            Create Account &amp; Unsubscribe
          </button>
        </template>

        <template v-else>
          <h2>Welcome to MailChomp!</h2>
          <div class="mc-ok">
            Account created! As a new member, you have been automatically subscribed to 4 partner newsletters:
          </div>
          <ul class="mc-list">
            <li>Daily Crypto Price Alerts (3x/day)</li>
            <li>Enterprise Cloud Digest</li>
            <li>Weekly Toaster &amp; Appliance Deals</li>
            <li>MailChomp Tips &amp; Promotions</li>
          </ul>
          <button class="mc-sec full" type="button" @click="phase = 'login'">
            Unsubscribe from these emails
          </button>
        </template>
      </div>
    </div>
  </SimShell>
</template>

<style scoped>
.mc-page {
  flex: 1;
  background: #fefce8;
  color: #1c1917;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
}

.mc-card {
  width: 100%;
  max-width: 460px;
  background: #ffffff;
  border: 1px solid #fde68a;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 20px 50px rgba(180, 83, 9, 0.1);
}

.mc-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 14.5px;
  color: #b45309;
  margin-bottom: 14px;
}

.mc-card h2 {
  margin: 0 0 8px;
  font-size: 21px;
  font-weight: 800;
}

.mc-sub {
  margin: 0 0 20px;
  font-size: 13.5px;
  color: #57534e;
  line-height: 1.5;
}

.mc-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mc-form input {
  padding: 11px 13px;
  border-radius: 9px;
  border: 1px solid #d6d3d1;
  background: #ffffff;
  color: #1c1917;
  font-size: 14px;
}

.mc-actions {
  display: flex;
  gap: 10px;
}

.mc-sec {
  flex: 1;
  padding: 11px;
  border-radius: 9px;
  border: 1px solid #d6d3d1;
  background: #fafaf9;
  color: #44403c;
  font-weight: 600;
  font-size: 13.5px;
  cursor: pointer;
}

.mc-pri {
  flex: 1.3;
  padding: 11px 14px;
  border-radius: 9px;
  border: none;
  background: #d97706;
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
}

.mc-danger {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #dc2626;
  color: #fff;
  font-weight: 700;
  font-size: 14.5px;
  cursor: pointer;
}

.full {
  width: 100%;
  margin-top: 14px;
}

.mc-err {
  padding: 11px 13px;
  border-radius: 9px;
  background: #fef2f2;
  border: 1px solid #ef4444;
  color: #b91c1c;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.45;
}

.mc-ok {
  padding: 11px 13px;
  border-radius: 9px;
  background: #fef3c7;
  border: 1px solid #f59e0b;
  color: #92400e;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 12px;
}

.mc-list {
  margin: 0;
  padding-left: 20px;
  font-size: 13.5px;
  color: #44403c;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
</style>
