import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
    site: 'https://templebarbershop.it', // DA CONFERMARE: dominio di Kevin
    integrations: [tailwind()],
    output: 'static',
});
