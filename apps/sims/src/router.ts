import { createRouter, createWebHistory } from 'vue-router';
import PasswordLeakSim from './views/PasswordLeakSim.vue';
import AgeEmailFailSim from './views/AgeEmailFailSim.vue';
import IdentityRouletteSim from './views/IdentityRouletteSim.vue';
import SisypheanPasswordSim from './views/SisypheanPasswordSim.vue';

export const router = createRouter({
  history: createWebHistory('/sim/'),
  routes: [
    { path: '/password-leak', component: PasswordLeakSim },
    { path: '/age-email-fail', component: AgeEmailFailSim },
    { path: '/identity-roulette', component: IdentityRouletteSim },
    { path: '/sisyphean-password', component: SisypheanPasswordSim },
    { path: '/:pathMatch(.*)*', redirect: '/password-leak' },
  ],
});
