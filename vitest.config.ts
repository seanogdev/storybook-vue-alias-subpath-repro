import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

const fixAlias = process.env.FIX_VUE_ALIAS === '1';

export default defineConfig({
  test: {
    projects: [
      {
        plugins: [
          vue(),
          storybookTest({ configDir: '.storybook' }),
          fixAlias && {
            name: 'workaround:vue-server-renderer-alias',
            config: () => ({
              resolve: {
                alias: [{ find: /^vue\/server-renderer$/, replacement: 'vue/server-renderer' }],
              },
            }),
          },
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
