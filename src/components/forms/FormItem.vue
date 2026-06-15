<template>
  <div class="item">
    <div class="item__caption">{{ caption }}</div>
    <slot />
    <!-- <input
        type="text"
        class="form__item-input"
        v-model="name"
      /> -->
  </div>
</template>

<script setup lang="ts">
  defineProps<{ caption: string }>();
</script>

<style scoped>
  .item {
    width: 100%;

    .item__caption {
      margin-bottom: 5px;
    }

    &:not(:last-child) {
      margin-bottom: 10px;
    }
  }
</style>
