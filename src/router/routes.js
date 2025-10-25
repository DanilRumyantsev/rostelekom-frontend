const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [{ path: '', component: () => import('pages/IndexPage.vue') }],
  },

  {
    path: '/login',
    component: () => import('layouts/EmptyLayout.vue'), // ← обёртка с QLayout
    children: [
      { path: '', component: () => import('pages/AuthPage.vue') }
    ]
  },

  {
    path: '/registration',
    component: () => import('layouts/EmptyLayout.vue'), // ← обёртка с QLayout
    children: [
      { path: '', component: () => import('pages/RegPage.vue') }
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
