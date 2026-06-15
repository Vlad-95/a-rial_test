<template>
  <UsersListActions>
    <RouterLink :to="{ name: 'usersList' }">Назад</RouterLink>
  </UsersListActions>

  <CreateUserForm />
</template>

<script setup lang="ts">
  import UsersListActions from '../components/elements/reusable/UsersListActions.vue';
  import CreateUserForm from '../components/forms/CreateUserForm.vue';
</script>

<style scoped>
  .form {
    max-width: 400px;
    margin: 0 auto;
    border: 1px solid var(--border);
    border-radius: 20px;
    background: var(--accent-bg);
    padding: 20px;

    .form__footer {
      margin-top: 20px;

      button {
        width: 100%;
        padding: 10px 10px;
        border: 1px solid var(--border);
        border-radius: 10px;
        cursor: pointer;
      }
    }
  }
</style>
