import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router'
import { useUserStore } from '../stores/user'
import routes from './routes'
import { useLocalStorage } from '@vueuse/core'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...routes]
})

// some utility functions for middleware
function checkIfGoingToAuthRoutes(route: RouteLocationNormalized) {
  return route.matched.findIndex((r) => r.name === 'auth') !== -1
}
// middleware
// executed before each route visit
router.beforeEach((to, from ,next) => {
  const token = useLocalStorage('token', '')
  console.log({token})
  if(token.value) {
    if(to.path === '/login') {
      next('/')
    } else {
      next()
    }
  } else {
    if(to.path === '/login') {
      next()
    } else {
      next('/login')
    }
  }
})
// router.beforeEach(async (to, from, next) => {
//   let userStore = useUserStore()

//   if (!userStore.isUserFetchingFinished) {
//     // user not fetched
//     // fetch user
//     try {
//       await userStore.fetchAndStoreUser()
//     } catch (e) {
//       console.log('Fetching user failed')
//     }
//   } else {
//     // user was previously fetched
//     if (!checkIfGoingToAuthRoutes(to) && userStore.userFetchError) {
//       // going to pages that require user validation
//       // and the user api previously faced error
//       try {
//         // dispose old store and reinitiate
//         // this is needed to re initiate useApi composable with refreshed token
//         userStore.$dispose()
//         userStore = useUserStore()

//         // fetch user again
//         await userStore.fetchAndStoreUser()
//       } catch (e) {
//         console.log('Fetch user failed again')
//       }
//     }
//   }

//   if (checkIfGoingToAuthRoutes(to)) {
//     // going to auth routes
//     // if authenticated - redirect to home
//     // else render auth page
//     if (userStore.userFetchError) {
//       // not authenticated
//       next()
//     } else {
//       // authenticated
//       next('/')
//     }
//   } else {
//     // going to other routes
//     // if authenticated - render page
//     // else redirect to login page
//     if (userStore.userFetchError) {
//       // not authenticated
//       next('/login')
//     } else {
//       // authenticated
//       next()
//     }
//   }
// })

export default router
