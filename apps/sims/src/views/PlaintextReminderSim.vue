<script setup lang="ts">
import { ref } from 'vue';
import { getCreds, pushEmail } from '@oing/shared-creds';
import SimShell from '../components/SimShell.vue';

const emailInput = ref('');
const statusMsg = ref('');
const sent = ref(false);

function fillEmail() {
  emailInput.value = getCreds().email;
}

function handleRecover() {
  const creds = getCreds();
  const entered = emailInput.value.trim();

  if (!entered) {
    statusMsg.value = 'Please enter your account email.';
    return;
  }

  if (entered !== creds.email && entered !== creds.username) {
    statusMsg.value = 'Email not found. Use your email from "Creds" in the top bar.';
    return;
  }

  pushEmail({
    from: 'security@chirpbox.lol',
    fromName: 'ChirpBox Security',
    subject: 'Your ChirpBox Password Reminder',
    body: `Hi ${creds.username},\n\nYou requested a password reminder for your ChirpBox account.\n\nYour current password is: ${creds.password}\n\nFor your security, please do not share this email with anyone!`,
  });

  statusMsg.value = '';
  sent.value = true;
}

function openOldMail() {
  window.dispatchEvent(new CustomEvent('oing:open-mail'));
}

function reset() {
  emailInput.value = '';
  statusMsg.value = '';
  sent.value = false;
}
</script>

<template>
  <SimShell app-name="ChirpBox" era="Circa 2011" @reset="reset">
    <div class="cb-page">
      <div class="cb-topbar">
        <div class="cb-brand">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#0ea5e9"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
          <span>ChirpBox</span>
        </div>
        <span class="cb-help">Account Recovery</span>
      </div>

      <div class="cb-center">
        <div class="cb-card">
          <h2>Forgot your password?</h2>
          <p class="cb-sub">Enter your Creds email address and we'll send your account details right over.</p>

          <form v-if="!sent" class="cb-form" @submit.prevent="handleRecover">
            <label class="cb-field">
              <span>Account Email</span>
              <input v-model="emailInput" type="email" placeholder="you@oldmail.lol" />
            </label>

            <div v-if="statusMsg" class="cb-err" role="alert">{{ statusMsg }}</div>

            <div class="cb-actions">
              <button class="cb-sec" type="button" @click="fillEmail">Use Saved Email</button>
              <button class="cb-pri" type="submit">Send Reminder</button>
            </div>
          </form>

          <div v-else class="cb-sent">
            <div class="cb-ok">Password reminder sent to your OldMail inbox!</div>
            <p>Check your inbox to view your recovery email.</p>
            <button class="cb-pri" type="button" @click="openOldMail">Open OldMail Inbox</button>
          </div>
        </div>
      </div>
    </div>
  </SimShell>
</template>

<style scoped>
.cb-page {
  flex: 1;
  background: #f0f9ff;
  color: #0f172a;
  display: flex;
  flex-direction: column;
}

.cb-topbar {
  background: #ffffff;
  border-bottom: 1px solid #bae6fd;
  padding: 14px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cb-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 18px;
  color: #0284c7;
}

.cb-help {
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
}

.cb-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
}

.cb-card {
  width: 100%;
  max-width: 440px;
  background: #ffffff;
  border: 1px solid #e0f2fe;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 20px 50px rgba(2, 132, 199, 0.1);
}

.cb-card h2 {
  margin: 0 0 8px;
  font-size: 22px;
  font-weight: 800;
}

.cb-sub {
  margin: 0 0 20px;
  font-size: 13.5px;
  color: #64748b;
  line-height: 1.5;
}

.cb-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cb-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  font-weight: 700;
  color: #334155;
}

.cb-field input {
  padding: 11px 13px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font-size: 14px;
}

.cb-err {
  padding: 10px 12px;
  border-radius: 9px;
  background: #fef2f2;
  border: 1px solid #ef4444;
  color: #b91c1c;
  font-size: 13px;
  font-weight: 600;
}

.cb-actions {
  display: flex;
  gap: 10px;
}

.cb-sec {
  flex: 1;
  padding: 11px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #334155;
  font-weight: 600;
  font-size: 13.5px;
  cursor: pointer;
}

.cb-pri {
  flex: 1.2;
  padding: 11px 16px;
  border-radius: 10px;
  border: none;
  background: #0ea5e9;
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
}

.cb-sent {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cb-ok {
  padding: 12px 14px;
  border-radius: 10px;
  background: #dcfce7;
  border: 1px solid #86efac;
  color: #166534;
  font-weight: 700;
  font-size: 13.5px;
}

.cb-sent p {
  margin: 0;
  font-size: 13.5px;
  color: #475569;
}
</style>
