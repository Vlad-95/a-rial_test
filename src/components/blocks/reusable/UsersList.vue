<template>
  <div class="users-list">
    <div class="users-list__head">
      <div class="users-list__id">ID</div>
      <div class="users-list__name">Имя</div>
      <div class="users-list__role">Роль</div>
      <div class="users-list__action">Действия</div>
    </div>
    <div class="users-list__body">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
  .users-list {
    padding: 40px 0;

    .users-list__head {
      display: flex;
      justify-content: flex-start;
      gap: 10px;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
    }

    .users-list__id {
      flex: 0 0 150px;
    }

    .users-list__name {
      flex: 0 0 300px;
    }

    .users-list__role {
      flex: 1 1 100%;
    }

    .users-list__action {
      display: flex;
      gap: 5px;
      margin-left: auto;
    }
  }
</style>
