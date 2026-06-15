<template>
  <svg>
    <use :href="`/img/sprite.svg#${name}`" />
  </svg>
</template>

<script setup lang="ts">
  const props = withDefaults(
    defineProps<{
      name: string | undefined;
      size?: {
        w: number;
        h: number;
      };
    }>(),
    {
      size: () => ({ w: 24, h: 24 }),
    },
  );
</script>

<style scoped>
  svg {
    width: v-bind("props.size.w + 'px'");
    height: v-bind("props.size.h + 'px'");
  }
</style>
