<script setup lang="ts">
import { ref } from 'vue';
import SimShell from '../components/SimShell.vue';

const password = ref('');
const confirmPassword = ref('');
const tries = ref(0);
const lockedOut = ref(false);
const currentRule = ref('Choose a strong password to continue.');

const MAX_TRIES = 20;

function nextChaosRule(pw: string, count: number): string {
  if (!/[A-Z]/.test(pw)) return 'Need at least 1 uppercase letter.';
  if ((pw.match(/\d/g) || []).length < 3) return 'Needs at least 3 numbers.';
  if (pw.length < 8) return 'Needs at least 8 characters.';
  if (pw.length >= 16) return 'Should be rememberable, so it should be less than 16 characters.';
  if ((pw.match(/[A-Z]/g) || []).length < 2) return 'Must have at least 2 uppercase letters.';
  if (!/[!@#$%^&*]/.test(pw)) return 'Must include at least 1 special character (!@#$%^&*).';
  if (/[!@#$%^&*]$/.test(pw)) return 'Special character cannot be the last character.';
  if (/(.)\1/.test(pw)) return 'Cannot contain repeated consecutive characters.';
  if (pw.length % 2 === 0) return 'Password length must be an odd number.';
  if (count < 12) return 'Must contain a lowercase letter followed by a symbol, not a number.';
  if (count < 16) return 'Cannot match any pattern from your previous 10 passwords.';
  return 'Must be at least 16 characters AND less than 16 characters.';
}

function handleSubmit() {
  if (lockedOut.value) return;

  if (!password.value || password.value !== confirmPassword.value) {
    currentRule.value = 'Passwords must match before continuing.';
    return;
  }

  tries.value += 1;

  if (tries.value >= MAX_TRIES) {
    lockedOut.value = true;
    currentRule.value = 'You have tried 20 times, you are locked down for 1 month.';
    return;
  }

  currentRule.value = nextChaosRule(password.value, tries.value);
}

function reset() {
  password.value = '';
  confirmPassword.value = '';
  tries.value = 0;
  lockedOut.value = false;
  currentRule.value = 'Choose a strong password to continue.';
}
</script>

<template>
  <SimShell app-name="Vaultly" era="Circa 2018" @reset="reset">
    <div class="vly-page">
      <div class="vly-topbar">
        <div class="vly-brand">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="2.2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
          <span>Vaultly Cloud Security</span>
        </div>
        <div class="vly-steps">Step 2 of 3: Account Credentials</div>
      </div>

      <div class="vly-center">
        <div class="vly-card">
          <div class="vly-head">
            <h2>Choose a strong password</h2>
            <span class="attempt-pill">Attempt {{ tries }} / {{ MAX_TRIES }}</span>
          </div>
          <p class="vly-sub">Your workspace requires a compliant passphrase.</p>

          <form class="vly-form" @submit.prevent="handleSubmit">
            <label class="vly-field">
              <span>Password</span>
              <input v-model="password" type="text" :disabled="lockedOut" placeholder="Enter password" autocomplete="off" />
            </label>

            <label class="vly-field">
              <span>Re-enter Password</span>
              <input v-model="confirmPassword" type="text" :disabled="lockedOut" placeholder="Re-enter password" autocomplete="off" />
            </label>

            <div class="rule-banner" :class="{ locked: lockedOut }" role="alert">
              {{ currentRule }}
            </div>

            <button class="vly-btn" type="submit" :disabled="lockedOut">
              {{ lockedOut ? 'Account Locked (1 Month)' : 'Continue' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </SimShell>
</template>

<style scoped>
.vly-page {
  flex: 1;
  background: #f8fafc;
  color: #0f172a;
  display: flex;
  flex-direction: column;
}

.vly-topbar {
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  padding: 14px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.vly-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 16px;
}

.vly-steps {
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
}

.vly-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
}

.vly-card {
  width: 100%;
  max-width: 460px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
}

.vly-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}

.vly-head h2 {
  margin: 0;
  font-size: 21px;
  font-weight: 800;
}

.attempt-pill {
  font-size: 12px;
  font-weight: 700;
  color: #475569;
  background: #f1f5f9;
  padding: 4px 10px;
  border-radius: 999px;
}

.vly-sub {
  margin: 0 0 20px;
  font-size: 13.5px;
  color: #64748b;
}

.vly-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.vly-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  font-weight: 700;
  color: #334155;
}

.vly-field input {
  padding: 11px 13px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  font-size: 14px;
  color: #0f172a;
}

.rule-banner {
  padding: 12px 14px;
  border-radius: 10px;
  background: #fffbeb;
  border: 1px solid #f59e0b;
  color: #92400e;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.45;
}

.rule-banner.locked {
  background: #fef2f2;
  border-color: #ef4444;
  color: #b91c1c;
}

.vly-btn {
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #0f766e;
  color: #fff;
  font-size: 14.5px;
  font-weight: 700;
  cursor: pointer;
}

.vly-btn:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}
</style>
