<script setup>
const message = 'Loaded lazy Vue SFC'
</script>

<template>
  <p class="lazy-view">{{ message }}</p>
</template>

<style scoped>
.lazy-view {
  color: #2563eb;
  font-weight: 700;
}
</style>
