import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/pages/HomeView.vue'),
    meta: { title: 'Green Homes' },
  },
  {
    path: '/recursos',
    name: 'Recursos',
    component: () => import('@/pages/RecursosView.vue'),
    meta: { title: 'Recursos' },
  },
  {
    path: '/certificacion',
    name: 'Certificacion',
    component: () => import('@/pages/CertificacionView.vue'),
    meta: { title: 'Certificación' },
  },
  {
    path: '/productos',
    name: 'Productos',
    component: () => import('@/pages/ProductosView.vue'),
    meta: { title: 'Productos' },
  },
  {
    path: '/calculadora',
    name: 'Calculadora',
    component: () => import('@/pages/CalculadoraView.vue'),
    meta: { title: 'Calculadora' },
  },
  {
    path: '/producto/:id',
    component: () => import('@/pages/ProductosView.vue'),
    meta: { title: '' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.afterEach((to) => {
  if (to.meta.title) {
    document.title = `${to.meta.title}`
  }
})

export default router
