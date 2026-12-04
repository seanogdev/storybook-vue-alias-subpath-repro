import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';
import { storybookVuePlugin } from '@storybook/vue3-vite/vite-plugin';

const server = await createServer({
  configFile: false,
  logLevel: 'silent',
  server: { middlewareMode: true },
  plugins: [vue(), storybookVuePlugin()],
});

for (const id of ['vue', 'vue/server-renderer']) {
  const resolved = await server.environments.ssr.pluginContainer.resolveId(id);
  console.log(`${id} ->`, resolved?.id ?? 'NOT RESOLVED');
}
await server.close();
