import App from '@/app.svelte';
import '@/app.css';
import { mount } from 'svelte';

mount(App, { target: document.querySelector('#app')! });
