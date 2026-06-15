<template>
  <div class="actions">
    <slot />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
  .actions {
    display: flex;
    gap: 5px;
    margin-bottom: 20px;

    &:deep(a),
    &:deep(button) {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
      background: var(--accent-bg);
      border: 1px solid var(--accent-border);
      cursor: pointer;
      text-decoration: none;
      padding: 5px 10px;
    }
  }
</style>
