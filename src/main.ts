import {mount} from 'svelte';
import KineticIcons from './components/lab/KineticIcons.svelte';

const locale = new URLSearchParams(location.search).get('lang') === 'tr' ? 'tr' : 'en';
document.documentElement.lang = locale;
mount(KineticIcons, {target:document.getElementById('app')!,props:{locale}});

