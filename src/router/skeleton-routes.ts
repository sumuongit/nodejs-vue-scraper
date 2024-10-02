export default [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    children: [
      {
        path: 'cards',
        name: 'dashboard-cards',
        component: () => import('@/views/skeleton-demo/SkeletonDemoCardsView.vue')
      },
      {
        path: 'dialogs',
        name: 'dashboard-dialogs',
        component: () => import('@/views/skeleton-demo/SkeletonDemoDialogsView.vue')
      },
      {
        path: 'form-fields',
        name: 'dashboard-form-fields',
        component: () => import('@/views/skeleton-demo/SkeletonDemoFormFieldsView.vue')
      },
      {
        path: 'profile/change-password',
        name: 'dashboard-change-password',
        component: () => import('@/views/AeslChangePasswordView.vue')
      },
      {
        path: 'module-settings',
        name: 'dashboard-module-settings',
        component: () => import('@/views/DashboardHomeView.vue')
      },
      {
        path: 'weight-setup',
        name: 'dashboard-weight-setup',
        component: () => import('@/views/DashboardHomeView.vue')
      },
      {
        path: 'client-list',
        name: 'dashboard-client-list',
        component: () => import('@/views/DashboardHomeView.vue')
      },
      {
        path: '',
        name: 'dashboard-home',
        component: () => import('@/views/skeleton-demo/SkeletonDemoTablesView.vue')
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
