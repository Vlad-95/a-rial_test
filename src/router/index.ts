import { createRouter, createWebHistory } from 'vue-router';

export const routes = [
  {
    path: '/',
    name: 'home',
    redirect: { name: 'usersList' },
  },
  {
    path: '/users/',
    name: 'usersList',
    component: () => import('../pages/UsersList.vue'),
  },
  {
    path: '/users/:id/edit',
    name: 'userEdit',
    component: () => import('../pages/UserEdit.vue'),
    props: (route: any) => ({ id: Number(route.params.id) }),
  },
  {
    path: '/users/create',
    name: 'userNew',
    component: () => import('../pages/UserCreate.vue'),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
