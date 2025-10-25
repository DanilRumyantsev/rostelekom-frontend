const routes = [
  {
    path: '/example',
    component: () => import('layouts/MainLayout.vue'),
    children: [{ path: '', component: () => import('pages/IndexPage.vue') }],
  },

  {
    path: '/',
    component: () => import('layouts/EmptyLayout.vue'), 
    children: [
      { path: '', component: () => import('pages/AuthPage.vue') }
    ]
  },

  {
    path: '/registration',
    component: () => import('layouts/EmptyLayout.vue'),
    children: [
      { path: '', component: () => import('pages/RegPage.vue') }
    ]
  },

  {
    path: '/main',
    component: () => import('layouts/EmptyLayout.vue'), 
    children: [
      { path: '', component: () => import('pages/MainPage.vue') }
    ]
  },

  {
    path: '/adminPanel',
    component: () => import('layouts/EmptyLayout.vue'), 
    children: [
      { path: '', component: () => import('pages/AdminPanel.vue') }
    ]
  },

  {
    path: '/users',
    component: () => import('layouts/EmptyLayout.vue'), 
    children: [
      { path: '', component: () => import('pages/UsersPage.vue') }
    ]
  },

  {
    path: '/directoryCard',
    component: () => import('layouts/EmptyLayout.vue'), 
    children: [
      { path: '', component: () => import('pages/DirectoryCard.vue') }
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
