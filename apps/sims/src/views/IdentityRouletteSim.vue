<script setup lang="ts">
import { ref } from 'vue';
import { getCreds } from '@oing/shared-creds';
import SimShell from '../components/SimShell.vue';

const FIRST_NAMES = ['Marcus', 'Elena', 'Julian', 'Clara', 'Owen', 'Nadia', 'Devon', 'Tessa'];
const LAST_NAMES = ['Vance', 'Brooks', 'Mercer', 'Hayes', 'Sterling', 'Reid', 'Bennett', 'Parker'];

function randomTwoWordName(): { full: string; first: string; email: string; initials: string } {
  const first = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const last = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  return {
    full: `${first} ${last}`,
    first,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@oldmail.lol`,
    initials: `${first[0]}${last[0]}`,
  };
}

const usernameInput = ref('');
const passwordInput = ref('');
const statusMsg = ref('');
const loggedInUser = ref<{ full: string; first: string; email: string; initials: string } | null>(null);

function handleSignIn() {
  const creds = getCreds();
  const u = usernameInput.value.trim();
  const p = passwordInput.value;

  if (!u || !p) {
    statusMsg.value = 'Please enter your username/email and password.';
    return;
  }

  if ((u !== creds.username && u !== creds.email) || p !== creds.password) {
    statusMsg.value = 'Incorrect credentials. Open "Creds" in the top bar to copy your saved account.';
    return;
  }

  statusMsg.value = '';
  loggedInUser.value = randomTwoWordName();
}

function fillFromCreds() {
  const creds = getCreds();
  usernameInput.value = creds.username;
  passwordInput.value = creds.password;
}

function reset() {
  usernameInput.value = '';
  passwordInput.value = '';
  statusMsg.value = '';
  loggedInUser.value = null;
}
</script>

<template>
  <SimShell app-name="FaceVault" era="Circa 2014" @reset="reset">
    <div v-if="!loggedInUser" class="fv-login-page">
      <div class="fv-login-wrap">
        <div class="fv-intro">
          <div class="fv-wordmark">facevault</div>
          <p>Connect with friends and the world around you on FaceVault.</p>
        </div>

        <div class="fv-card">
          <form class="fv-form" @submit.prevent="handleSignIn">
            <input v-model="usernameInput" type="text" placeholder="Email or Username" />
            <input v-model="passwordInput" type="password" placeholder="Password" />

            <div v-if="statusMsg" class="fv-warn">{{ statusMsg }}</div>

            <button class="fv-login-btn" type="submit">Log In</button>
            <button class="fv-creds-btn" type="button" @click="fillFromCreds">
              Autofill Saved Creds
            </button>
          </form>
        </div>
      </div>
    </div>

    <div v-else class="fv-app">
      <div class="fv-topbar">
        <div class="fv-top-left">
          <span class="fv-logo-sm">fv</span>
          <input class="fv-search" type="text" readonly value="Search FaceVault" />
        </div>
        <div class="fv-top-right">
          <span class="fv-user-pill">{{ loggedInUser.full }}</span>
          <button class="fv-logout-btn" type="button" @click="reset">Log Out</button>
        </div>
      </div>

      <div class="fv-body">
        <aside class="fv-sidebar">
          <div class="fv-nav-active">News Feed</div>
          <div>Messages (3)</div>
          <div>Notifications (5)</div>
          <div>Saved</div>
          <div>Account Settings</div>
        </aside>

        <section class="fv-feed">
          <div class="fv-welcome-banner">
            <strong>Password is correct!</strong> Welcome {{ loggedInUser.first }}!
          </div>

          <div class="fv-post">
            <div class="fv-post-head">
              <div class="fv-avatar">{{ loggedInUser.initials }}</div>
              <div>
                <strong>{{ loggedInUser.full }}</strong>
                <div class="fv-time">Yesterday at 4:12 PM · Only Me</div>
              </div>
            </div>
            <p>Reminder to self: change my bank PIN before the weekend.</p>
          </div>

          <div class="fv-post">
            <div class="fv-post-head">
              <div class="fv-avatar alt">HR</div>
              <div>
                <strong>HR Department</strong>
                <div class="fv-time">Direct Message · 2 hrs ago</div>
              </div>
            </div>
            <p>Hi {{ loggedInUser.first }}, your Q4 compensation &amp; tax summary PDF has been uploaded to your private vault.</p>
          </div>
        </section>

        <aside class="fv-contacts">
          <h4>Contacts</h4>
          <div class="fv-contact"><span class="dot"></span> Mom</div>
          <div class="fv-contact"><span class="dot"></span> Dave Miller</div>
          <div class="fv-contact"><span class="dot"></span> Sarah Jenkins</div>
        </aside>
      </div>
    </div>
  </SimShell>
</template>

<style scoped>
.fv-login-page {
  flex: 1;
  background: #f0f2f5;
  color: #1c1e21;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
}

.fv-login-wrap {
  max-width: 920px;
  width: 100%;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 48px;
  align-items: center;
}

@media (max-width: 780px) {
  .fv-login-wrap {
    grid-template-columns: 1fr;
    text-align: center;
  }
}

.fv-wordmark {
  font-size: 46px;
  font-weight: 900;
  color: #1877f2;
  letter-spacing: -0.04em;
  margin-bottom: 10px;
}

.fv-intro p {
  margin: 0;
  font-size: 22px;
  line-height: 1.35;
  color: #1c1e21;
}

.fv-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.fv-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fv-form input {
  padding: 14px 16px;
  border-radius: 8px;
  border: 1px solid #dddfe2;
  background: #ffffff;
  font-size: 15px;
  color: #1c1e21;
  outline: none;
}

.fv-form input:focus {
  border-color: #1877f2;
}

.fv-warn {
  padding: 10px 12px;
  border-radius: 8px;
  background: #fef3c7;
  border: 1px solid #f59e0b;
  color: #92400e;
  font-size: 12.5px;
  font-weight: 600;
}

.fv-login-btn {
  padding: 13px;
  border-radius: 8px;
  border: none;
  background: #1877f2;
  color: #fff;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
}

.fv-creds-btn {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #dadde1;
  background: #f5f6f7;
  color: #4b4f56;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

/* Authenticated Albert Dashboard */
.fv-app {
  flex: 1;
  background: #f0f2f5;
  color: #1c1e21;
  display: flex;
  flex-direction: column;
}

.fv-topbar {
  background: #ffffff;
  padding: 10px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e4e6eb;
}

.fv-top-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.fv-logo-sm {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: #1877f2;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 16px;
}

.fv-search {
  background: #f0f2f5;
  border: none;
  border-radius: 999px;
  padding: 9px 16px;
  font-size: 13.5px;
  color: #65676b;
  width: 220px;
}

.fv-top-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fv-user-pill {
  font-size: 13.5px;
  font-weight: 700;
  background: #e7f3ff;
  color: #1877f2;
  padding: 6px 12px;
  border-radius: 999px;
}

.fv-logout-btn {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  background: #fff;
  color: #374151;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.fv-body {
  flex: 1;
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  grid-template-columns: 220px 1fr 220px;
  gap: 20px;
}

@media (max-width: 860px) {
  .fv-body {
    grid-template-columns: 1fr;
  }
  .fv-sidebar,
  .fv-contacts {
    display: none;
  }
}

.fv-sidebar {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #4b4f56;
}

.fv-sidebar > div {
  padding: 10px 12px;
  border-radius: 8px;
}

.fv-nav-active {
  background: #e7f3ff;
  color: #1877f2;
}

.fv-feed {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fv-welcome-banner {
  background: #dcfce7;
  border: 1px solid #86efac;
  color: #166534;
  padding: 14px 18px;
  border-radius: 10px;
  font-size: 15px;
}

.fv-post {
  background: #ffffff;
  border-radius: 10px;
  padding: 16px 18px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.fv-post-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.fv-avatar {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background: #1877f2;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 13px;
}

.fv-avatar.alt {
  background: #4f46e5;
}

.fv-time {
  font-size: 12px;
  color: #65676b;
}

.fv-post p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.5;
}

.fv-contacts {
  background: #ffffff;
  border-radius: 10px;
  padding: 16px;
  height: fit-content;
}

.fv-contacts h4 {
  margin: 0 0 12px;
  font-size: 14px;
  color: #65676b;
}

.fv-contact {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  font-size: 13.5px;
  font-weight: 600;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #22c55e;
}
</style>
