import { createRouter, createWebHistory } from 'vue-router';
import PasswordLeakSim from './views/PasswordLeakSim.vue';
import AgeEmailFailSim from './views/AgeEmailFailSim.vue';
import IdentityRouletteSim from './views/IdentityRouletteSim.vue';
import SisypheanPasswordSim from './views/SisypheanPasswordSim.vue';
import Catch22OtpSim from './views/Catch22OtpSim.vue';
import PlaintextReminderSim from './views/PlaintextReminderSim.vue';
import ImpossibleUnsubscribeSim from './views/ImpossibleUnsubscribeSim.vue';
import Y2kPhoneSliderSim from './views/Y2kPhoneSliderSim.vue';

export const router = createRouter({
  history: createWebHistory('/sim/'),
  routes: [
    { path: '/password-leak', component: PasswordLeakSim },
    { path: '/age-email-fail', component: AgeEmailFailSim },
    { path: '/identity-roulette', component: IdentityRouletteSim },
    { path: '/sisyphean-password', component: SisypheanPasswordSim },
    { path: '/catch22-otp', component: Catch22OtpSim },
    { path: '/plaintext-reminder', component: PlaintextReminderSim },
    { path: '/impossible-unsubscribe', component: ImpossibleUnsubscribeSim },
    { path: '/y2k-phone-slider', component: Y2kPhoneSliderSim },
    { path: '/:pathMatch(.*)*', redirect: '/password-leak' },
  ],
});
