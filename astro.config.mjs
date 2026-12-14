import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
    site: 'https://templebarbershop.milk-studio.it', // provvisorio: passare al dominio di Kevin quando c'è
    integrations: [tailwind()],
    output: 'static',
});
