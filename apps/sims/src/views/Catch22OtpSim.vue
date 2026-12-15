<script setup lang="ts">
import { ref } from 'vue';
import { getCreds, pushEmail } from '@oing/shared-creds';
import SimShell from '../components/SimShell.vue';

const step = ref<'login' | 'otp'>('login');
const usernameInput = ref('');
const passwordInput = ref('');
const otpInput = ref('');
const expectedOtp = ref('');
const statusMsg = ref('');
const loopCount = ref(0);

function fillFromCreds() {
  const creds = getCreds();
  usernameInput.value = creds.username;
  passwordInput.value = creds.password;
}

function handleLogin() {
  const creds = getCreds();
  const u = usernameInput.value.trim();
  const p = passwordInput.value;

  if (!u || !p) {
    statusMsg.value = 'Please enter your username/email and password.';
    return;
  }

  if ((u !== creds.username && u !== creds.email) || p !== creds.password) {
    statusMsg.value = 'Invalid credentials. Copy your identity from "Creds" in the top bar.';
    return;
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  expectedOtp.value = code;
  pushEmail({
    from: 'noreply@secureauth99.lol',
    fromName: 'SecureAuth99',
    subject: `Your 6-digit verification code: ${code}`,
    body: `Hello ${creds.username},\n\nUse the verification code below to finish signing in to SecureAuth99:\n\nCode: ${code}\n\nThis code is valid for this session only.`,
    otpCode: code,
  });

  statusMsg.value = '';
  otpInput.value = '';
  step.value = 'otp';
}

function openOldMail() {
  window.dispatchEvent(new CustomEvent('oing:open-mail'));
}

function handleVerifyOtp() {
  if (otpInput.value.trim() !== expectedOtp.value) {
    statusMsg.value = 'Incorrect OTP code. Check OldMail via "Creds" -> "Open Email".';
    return;
  }

  loopCount.value += 1;
  step.value = 'login';
  otpInput.value = '';
  statusMsg.value = 'Session expired while verifying your code. Please log in again to verify your OTP.';
}

function reset() {
  step.value = 'login';
  usernameInput.value = '';
  passwordInput.value = '';
  otpInput.value = '';
  expectedOtp.value = '';
  statusMsg.value = '';
  loopCount.value = 0;
}
</script>

<template>
  <SimShell app-name="SecureAuth99" era="Circa 2019" @reset="reset">
    <div class="sa-page">
      <div class="sa-card">
        <div class="sa-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span>SecureAuth99 SSO</span>
        </div>

        <template v-if="step === 'login'">
          <h2>Sign in to Enterprise Portal</h2>
          <p class="sa-sub">Two-factor email verification is required for your organization.</p>

          <form class="sa-form" @submit.prevent="handleLogin">
            <label class="sa-field">
              <span>Username or Email</span>
              <input v-model="usernameInput" type="text" placeholder="Your Creds username" />
            </label>
            <label class="sa-field">
              <span>Password</span>
              <input v-model="passwordInput" type="password" placeholder="Your Creds password" />
            </label>

            <div v-if="statusMsg" class="sa-error" role="alert">
              {{ statusMsg }}
            </div>

            <div class="sa-actions">
              <button class="sa-sec" type="button" @click="fillFromCreds">Autofill Creds</button>
              <button class="sa-pri" type="submit">Continue</button>
            </div>
          </form>
        </template>

        <template v-else>
          <h2>Check your OldMail inbox</h2>
          <p class="sa-sub">We sent a 6-digit verification code to your Creds email address.</p>

          <form class="sa-form" @submit.prevent="handleVerifyOtp">
            <label class="sa-field">
              <span>6-Digit OTP Code</span>
              <input v-model="otpInput" type="text" maxlength="6" placeholder="000000" class="otp-input" />
            </label>

            <div v-if="statusMsg" class="sa-error" role="alert">
              {{ statusMsg }}
            </div>

            <div class="sa-actions">
              <button class="sa-sec" type="button" @click="openOldMail">Open OldMail</button>
              <button class="sa-pri" type="submit">Verify Code</button>
            </div>
          </form>
        </template>

        <div v-if="loopCount > 0" class="sa-loop-note">
          Verification loops completed: {{ loopCount }}
        </div>
      </div>
    </div>
  </SimShell>
</template>

<style scoped>
.sa-page {
  flex: 1;
  background: linear-gradient(180deg, #f1f5f9 0%, #e2e8f0 100%);
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
}

.sa-card {
  width: 100%;
  max-width: 440px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.1);
}

.sa-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 15px;
  color: #1e40af;
  margin-bottom: 14px;
}

.sa-card h2 {
  margin: 0 0 6px;
  font-size: 21px;
  font-weight: 800;
}

.sa-sub {
  margin: 0 0 20px;
  font-size: 13.5px;
  color: #64748b;
  line-height: 1.5;
}

.sa-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sa-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  font-weight: 700;
  color: #334155;
}

.sa-field input {
  padding: 11px 13px;
  border-radius: 9px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font-size: 14px;
}

.otp-input {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 18px !important;
  letter-spacing: 0.25em;
  text-align: center;
}

.sa-error {
  padding: 11px 13px;
  border-radius: 9px;
  background: #fef2f2;
  border: 1px solid #ef4444;
  color: #b91c1c;
  font-size: 13px;
  font-weight: 700;
}

.sa-actions {
  display: flex;
  gap: 10px;
  margin-top: 4px;
}

.sa-sec {
  flex: 1;
  padding: 11px;
  border-radius: 9px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #334155;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

.sa-pri {
  flex: 1.2;
  padding: 11px;
  border-radius: 9px;
  border: none;
  background: #2563eb;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.sa-loop-note {
  margin-top: 16px;
  text-align: center;
  font-size: 12px;
  color: #64748b;
}
</style>
