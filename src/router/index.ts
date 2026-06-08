import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/login/index.vue')
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('@/pages/home/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/interaction',
    name: 'interaction',
    component: () => import('@/pages/interaction/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/task/list',
    name: 'task-list',
    component: () => import('@/pages/task/list.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/mall',
    name: 'mall',
    component: () => import('@/pages/mall/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/pages/profile/index.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  userStore.checkAuth()
  
  if (to.meta.requiresAuth && !userStore.isAuthenticated) {
    next({ name: 'login' })
  } else if (to.name === 'login' && userStore.isAuthenticated) {
    next({ name: 'home' })
  } else {
    next()
  }
})

export default router