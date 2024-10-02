export default [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    children: [    
      {
        path: '',
        name: 'dashboard-home',
        component: () => import('@/views/scm/DashboardView.vue')
      },
      {
        path: 'settings',
        name: 'dashboard-settings',
        component: () => import('@/views/scm/SettingsView.vue')
      }
    ]
  },
  {
    path: '/login',
    name: 'auth',
    component: () => import('@/views/auth/AeslAuthView.vue'),
    children: [
      {
        path: 'forgot-password',
        name: 'auth-forgot-password',
        component: () => import('@/views/auth/AeslForgotPasswordView.vue')
      },
      {
        path: 'forgot-password/:token',
        name: 'auth-forgot-password-token',
        component: () => import('@/views/auth/AeslForgotPasswordTokenView.vue')
      },
      {
        path: '',
        name: 'auth-login',
        component: () => import('@/views/auth/AeslLoginView.vue')
      }
    ]
  }
]
