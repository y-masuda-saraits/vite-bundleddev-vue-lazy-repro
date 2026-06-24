# Vite bundledDev Vue lazy SFC repro

Minimal reproduction for a Vite 8.1 full-bundle dev mode error where
`vite:vue` parses a Rolldown `?rolldown-lazy=1` JavaScript proxy as a Vue SFC.

The app does not use `vue-router`. It only uses Vue's `defineAsyncComponent`
with a dynamic import of a valid `.vue` file.

## Reproduction

```bash
git clone https://github.com/y-masuda-saraits/vite-bundleddev-vue-lazy-repro.git
cd vite-bundleddev-vue-lazy-repro
npm install
npm run dev
```

Then open the printed local URL, usually:

```text
http://127.0.0.1:5173/
```

## Actual Behavior

The dev server reports:

```text
[plugin vite:vue] .../src/LazyView.vue?rolldown-lazy=1
RolldownError: At least one <template> or <script> is required in a single file component. .../src/LazyView.vue
SyntaxError: At least one <template> or <script> is required in a single file component. .../src/LazyView.vue
```

The full captured error from `vite@8.1.0` is in
[`error-8.1.0.log`](./error-8.1.0.log).

## Expected Behavior

`src/LazyView.vue` is a valid Vue SFC and should be transformed normally when it
is dynamically imported. The page should render the lazy component instead of
failing in `vite:vue`.

## Notes

The failing config is:

```js
export default defineConfig({
  experimental: {
    bundledDev: true,
  },
  plugins: [vue()],
})
```

This appears similar in shape to vitejs/vite#22651: a Vite plugin receives a
Rolldown `?rolldown-lazy=1` JavaScript proxy while the id still looks like the
original source file.

## System Info

For Vite's issue template:

```bash
npm run envinfo
```
