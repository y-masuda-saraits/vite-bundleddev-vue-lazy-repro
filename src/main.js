import { createApp, defineAsyncComponent, h, ref } from 'vue'

const LazyView = defineAsyncComponent(() => import('./LazyView.vue'))

createApp({
  setup() {
    const show = ref(false)
    return () =>
      h('main', [
        h('h1', 'Vite bundledDev Vue lazy SFC repro'),
        h(
          'button',
          {
            type: 'button',
            onClick: () => {
              show.value = true
            },
          },
          'Load lazy Vue SFC'
        ),
        show.value ? h(LazyView) : null,
      ])
  },
}).mount('#app')
