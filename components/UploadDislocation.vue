<script setup lang="ts">
import {useStorage} from "@vueuse/core";

const file = ref()
const open = ref(false)
const {parseExcelFile} = useExcel()
const tableData = useStorage('tableData', {})

function makeId(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(16).slice(0, 12);
}


const handleFile = async (event: Event) => {
  const regex = /dislocation_(\d{4}-\d{2}-\d{2})_\d{2}-\d{2}\.xlsx/;
  if (file.value[0]) {
    const filename = file.value[0].name
    const match = filename.match(regex);
    if (match) {
      const date = match[1]
      const data = await parseExcelFile(file.value[0])
      const newData = {}
      const YYYYMM = date.slice(0, 7)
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
            const id = makeId(key.join('/').replaceAll(' ', ''))
            newData[id] = {
              hash: id,
              'Номер вагона': datum['Номер вагона / контейнера'],
              'Тип вагона': datum['Тип вагона'],
              'Дата и время отправки': datum['Дата и время отправки'].toLocaleDateString(),
              'Контейнера в вагоне': containers[containersKey],
              'Главная группа': datum['Главная группа'],
              'Станция отправления': datum['Станция отправления'],
              'Станция назначения': datum['Станция назначения'],
            }
          }
        }
      }
      tableData.value[YYYYMM] = {...tableData.value[YYYYMM], ...newData}
      useToast().add({
        title: 'Успешно загрузили',
        description: 'Вы успешно загрузили дислокацию за "' + date + '"',
        icon: 'i-ph-check-circle-bold'
      })
    }
  }
  file.value = null
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" title="Загрузка Дислокации" description="Выберите XLSX или XLS для загрузки.">
    <UButton label="Загрузить Дислокацию" size="xl" icon="i-ph-upload-simple-bold"/>
    <template #body>
      <div class="flex w-full items-center justify-center">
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
    </template>
  </UModal>
</template>
