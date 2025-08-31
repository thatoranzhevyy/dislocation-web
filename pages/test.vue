<script setup lang="ts">

import {useStorage} from '@vueuse/core'

const tableData = useStorage<any[]>('tableData', [])
const file = ref()
const {parseExcelFile, exportToExcel} = useExcel()

function makeId(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(16).slice(0, 12);
}

const downloadExcel = () => {
  exportToExcel(tableData.value)
};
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
const handleFile = async (event: Event) => {
  if (file.value[0]) {
    const data = await parseExcelFile(file.value[0])
    const newData: any[] = []
    for (const datum of data) {
      if (typeof datum['Контейнера в вагоне'] === 'string') {
        let containers = datum['Контейнера в вагоне'].split(', ')
        for (const containersKey in containers) {
          let key = [
            datum['Номер вагона / контейнера'],
            datum['Дата и время отправки'].toLocaleDateString(),
            containers[containersKey],
            datum['Станция отправления'],
            datum['Станция назначения']
          ]

          newData.push({
            hash: makeId(key.join('/').replaceAll(' ', '')),
            'Номер вагона': datum['Номер вагона / контейнера'],
            'Тип вагона': datum['Тип вагона'],
            'Дата и время отправки': datum['Дата и время отправки'].toLocaleDateString(),
            'Контейнера в вагоне': containers[containersKey],
            'Главная группа': datum['Главная группа'],
            'Станция отправления': datum['Станция отправления'],
            'Станция назначения': datum['Станция назначения'],
          })
        }
      }
    }
    const merged = [...tableData.value, ...newData]
    tableData.value = merged.filter((item, index, self) => index === self.findIndex((t) => t.hash === item.hash))
  }
}
</script>
<template>
  <div v-if="!file" class="h-screen w-screen flex items-center justify-center min-h-screen">
    <UFileUpload
      v-model="file"
      position="inside"
      layout="list"
      multiple
      label="Загрузите Excel"
      description="XLSX или XLS"
      class="w-96 cursor-pointer"
      :ui="{base: 'min-h-48'}"
      type="file" accept=".xlsx, .xls"
      @change="handleFile"
    />
  </div>
  <div v-else>
    <UTable :data="tableData" :columns="tableName " class="flex-1"/>
    <div class="fixed bottom-2 left-1/2 -translate-x-1/2">
      <UButton @click="downloadExcel" label="Скачать в XLSX" size="xl" icon="i-ph-download-simple-bold"/>
    </div>
  </div>
</template>

