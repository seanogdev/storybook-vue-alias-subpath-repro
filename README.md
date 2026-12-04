# storybook-vue-alias-subpath-repro

`@storybook/vue3-vite` sets the Vite alias `vue: 'vue/dist/vue.esm-bundler.js'`. Vite string aliases also match subpaths, so `vue/server-renderer` is rewritten to `vue/dist/vue.esm-bundler.js/server-renderer`, which does not exist.

Every Vue SFC compiled for SSR imports `vue/server-renderer`. In Vitest browser mode, `vitest related` walks the `ssr` module graph, and a module with an unresolved import counts as failed, so it counts as affected. Every story that imports an SFC is selected, whatever file changed.

Versions: Storybook 11.0.2, Vitest 5.1.2, Vite 7, Vue 3.5.

## Setup

```sh
pnpm install
pnpm exec playwright install chromium
```

## 1. The alias breaks `vue/server-renderer`

```sh
pnpm check:resolve
```

```
vue -> .../node_modules/vue/dist/vue.esm-bundler.js
vue/server-renderer -> vue/dist/vue.esm-bundler.js/server-renderer
```

The second line should be a path to `vue/server-renderer/index.mjs`.

## 2. `vitest related` selects every story

`src/unrelated.ts` is imported by nothing.

```sh
pnpm related
```

Expected: no affected files. Actual:

```
Affected  2 of 2 test files (related to src/unrelated.ts)
```

## 3. With the workaround alias

The workaround is a plugin in `vitest.config.ts` that keeps `vue/server-renderer` as it is:

```ts
resolve: { alias: [{ find: /^vue\/server-renderer$/, replacement: 'vue/server-renderer' }] }
```

```sh
FIX_VUE_ALIAS=1 pnpm related
# No affected test files found

FIX_VUE_ALIAS=1 pnpm related:button
# Affected  1 of 2 test files (related to src/components/Button.vue)
```

A change to a component still selects its own story.

## Fix

Alias only the bare specifier: `{ find: /^vue$/, replacement: 'vue/dist/vue.esm-bundler.js' }`.
