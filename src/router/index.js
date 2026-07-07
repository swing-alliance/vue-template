import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '@/components/UserAuth/LoginPage.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',      // 这里的路径必须和 App.vue 里的 to="/login" 一致
      name: 'login',
      component: LoginPage 
    },
    {
      path:'/register',
      name:'register',
      component:()=>import('@/components/UserAuth/RegisterPage.vue')
    },
    {
    }
  ]
})

export default router