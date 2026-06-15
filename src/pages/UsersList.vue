<template>
  <UsersListActions>
    <RouterLink :to="{ name: 'userNew' }">Добавить пользователя</RouterLink>
  </UsersListActions>
  <UsersList v-if="usersStore.users.length">
    <UsersListItem
      v-for="user in usersStore.users"
      :key="user.id"
      :item="user"
    />
  </UsersList>
</template>

<script setup lang="ts">
  import { useUsersStore } from '../stores/useUsersStore';
  import UsersList from '../components/blocks/reusable/UsersList.vue';
  import UsersListItem from '../components/elements/reusable/UsersListItem.vue';
  import UsersListActions from '../components/elements/reusable/UsersListActions.vue';

  const usersStore = useUsersStore();
</script>

<style scoped></style>
