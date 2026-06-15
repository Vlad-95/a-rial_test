<template>
  <form
    action=""
    class="form"
    @submit.prevent="onSubmit"
  >
    <FormItem :caption="'Имя'">
      <UiInput
        v-model="name"
        type="text"
      />
    </FormItem>

    <FormItem :caption="'Роль'">
      <UiInput
        v-model="role"
        type="text"
      />
    </FormItem>

    <div class="form__footer">
      <button type="submit">Добавить</button>
    </div>
  </form>
</template>

<script setup lang="ts">
  import { ref, type Ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { useUsersStore } from '../../stores/useUsersStore';
  import FormItem from './FormItem.vue';
  import UiInput from './UiInput.vue';

  const router = useRouter();
  const usersStore = useUsersStore();

  const name: Ref<string> = ref('');
  const role: Ref<string> = ref('');

  const onSubmit = () => {
    usersStore.addUser({
      id: Date.now(),
      name: name.value,
      role: role.value,
    });

    name.value = '';
    role.value = '';

    router.push({ name: 'usersList' });
  };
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
