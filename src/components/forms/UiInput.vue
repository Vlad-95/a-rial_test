<template>
  <input
    class="input"
    v-bind="$attrs"
    v-model="value"
  />
</template>

<script setup lang="ts">
  const value = defineModel();
</script>

<style scoped>
  .input {
    width: 100%;
    padding: 10px 10px;
    border: 1px solid var(--border);
    border-radius: 10px;
  }
</style>
