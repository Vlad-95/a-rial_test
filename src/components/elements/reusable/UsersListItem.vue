<template>
  <div class="item">
    <div class="item__id">{{ item.id }}</div>
    <div class="item__name">{{ item.name }}</div>
    <div class="item__role">{{ item.role }}</div>
    <div class="item__action">
      <RouterLink :to="{ name: 'userEdit', params: { id: item.id } }">
        <UiIcon name="edit" />
      </RouterLink>
      <button
        type="button"
        @click="deleteUser(item.id)"
      >
        <UiIcon name="trash" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useUsersStore } from '../../../stores/useUsersStore';
  import UiIcon from '../../ui/UiIcon.vue';
  import { type User } from '../../../types';

  const usersStore = useUsersStore();

  defineProps<{ item: User }>();

  const deleteUser = (id: number) => usersStore.deleteUser(id);
</script>

<style scoped>
  .item {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 10px 0;
    gap: 10px;

    .item__id {
      flex: 0 0 150px;
    }

    .item__name {
      flex: 0 0 300px;
    }

    .item__role {
      flex: 1 1 100%;
    }

    .item__action {
      display: flex;
      gap: 5px;
      margin-left: auto;

      a,
      button {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        color: var(--accent);
        background: var(--accent-bg);
        border: 1px solid var(--accent-border);
        cursor: pointer;

        svg {
          fill: currentColor;
        }
      }
    }

    &:not(:last-child) {
      border-bottom: 1px solid var(--border);
    }
  }
</style>
