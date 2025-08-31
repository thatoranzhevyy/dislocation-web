export default defineNuxtRouteMiddleware((to, from) => {
  // const isAuth = useCookie('auth')
  const isAuth = useState('auth')
  if (!isAuth.value && to.name !== 'auth') {
    return navigateTo('/auth')
  }
  if (isAuth.value && to.name === 'auth') {
    return navigateTo('/')
  }
})
