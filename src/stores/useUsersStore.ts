import { defineStore } from 'pinia';
import { ref } from 'vue';
import { type User } from '../types';

export const useUsersStore = defineStore('users', () => {
  const users = ref<User[]>([]);

  const addUser = (user: User) => {
    users.value.push(user);
  };

  const editUser = (id: number, data: Omit<User, 'id'>) => {
    const user = users.value.find((user) => user.id === id);

    if (!user) return;
    user.name = data.name;
    user.role = data.role;
  };

  const deleteUser = (id: number) => {
    users.value = users.value.filter((user) => user.id !== id);
  };

  const getUserById = (id: number) =>
    users.value.find((user) => user.id === id);

  return {
    users,
    addUser,
    editUser,
    deleteUser,
    getUserById,
  };
});
