<script setup lang="ts">
import {useStorage} from "@vueuse/core";

useHead({title: 'Главная'})

const tableData = useStorage('tableData', {})
const isAuth = useState('auth')
const Data = ref({})

watch(tableData, (newVal, oldVal) => {
  Data.value = {}
  for (const valueKey in tableData.value) {
    Data.value[valueKey] = Object.values(tableData.value[valueKey])
  }

})

onMounted(() => {
  for (const valueKey in tableData.value) {
    Data.value[valueKey] = Object.values(tableData.value[valueKey])
  }
})
const logout = () => {
  isAuth.value = null
  navigateTo('/auth')
}
const tableName = ref([
  {accessorKey: 'Номер вагона', header: 'Номер вагона'},
  {accessorKey: 'Тип вагона', header: 'Тип вагона'},
  {accessorKey: 'Дата и время отправки', header: 'Дата и время отправки'},
  {accessorKey: 'Контейнера в вагоне', header: 'Контейнера в вагоне'},
  {accessorKey: 'Тип контейнера', header: 'Тип контейнера'},
  {accessorKey: 'Главная группа', header: 'Главная группа'},
  {accessorKey: 'Станция отправления', header: 'Станция отправления'},
  {accessorKey: 'Станция назначения', header: 'Станция назначения'},
])
</script>

<template>
  <UTable :data="Data['2025-08']" :columns="tableName" class="flex-1"/>
  <div class="fixed  bottom-2 left-1/2 -translate-x-1/2">
    <div class="flex space-x-2">
      <UploadDislocation/>
      <UButton color="neutral" variant="soft" label="Выйти" size="xl" @click="logout"/>
    </div>
  </div>
</template>
