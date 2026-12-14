import { createApp } from 'vue';
import { registerCredsWidget } from '@oing/shared-creds';
import './style.css';
import App from './App.vue';
import { router } from './router';

registerCredsWidget();

createApp(App).use(router).mount('#app');
