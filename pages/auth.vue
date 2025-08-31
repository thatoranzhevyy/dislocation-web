<script setup lang="ts">
useHead({title: 'Авторизация'})
const code = ref([])
const length = 6
const loading = ref(false)
const error = ref<boolean | string>(false)

const isAuth = useState('auth')
// const isAuth = useCookie('auth', {expires: new Date(Date.now() + 8 * 60 * 60 * 1000)})

watch(code, (val) => {
  error.value = false
  if (val.every((digit) => digit !== undefined && digit !== '')) {
    const pin = val.join('')
    if (pin.length === length) {
      onPinComplete(pin)
    }
  }
})

const onPinComplete = async (val: string) => {
  loading.value = true
  error.value = false
  const res = await $fetch("/api/check-password", {
    method: "POST",
    body: {code: val}
  })
  if (res.success) {
    isAuth.value = true
    navigateTo("/")
  } else {
    useToast().add({
      title: 'Неверный пароль',
      description: 'Вы ввели неправильный пароль от сервиса..',
      color: 'error',
      icon: 'i-ph-warning-bold',
    })
    code.value = []
  }
  loading.value = false
}
</script>
<template>
  <div class="flex items-center justify-center h-screen flex-col gap-4">
    <UFormField
      label="Введите пин код сайта"
    >
      <UPinInput
        v-model="code"
        type="number"
        :length="length"
        color="neutral"
        variant="subtle"
        autofocus
        mask
        :disabled="loading"
      />
    </UFormField>
  </div>
</template>

