<script lang="ts" setup>
import {
  Card,
  Descriptions,
  DescriptionsItem,
  Input,
  RangePicker,
  Select,
  Flex,
  Button,
} from 'ant-design-vue'
import locale from 'ant-design-vue/es/date-picker/locale/ru_RU'
import LabelListInput from '@/shared/ui/LabelListInput.vue'
import { allSkills } from '@/shared/const'
import { transformToOptions } from '@/shared/utils'
import { ref } from 'vue'
import dayjs, { Dayjs } from 'dayjs'
import type { ProjectFullData } from '@/shared/types'
import { emptyProject } from '@/entities/Project/model/const'
import { mockProjectsData } from '@/entities/Project/mockData/projectListData'

const model = defineModel<ProjectFullData>({ default: emptyProject })
const emit = defineEmits<{ (e: 'delete'): void }>()

const projectsList = mockProjectsData.map(({ id, name }) => ({ label: name, value: id }))
const transformedSkills = transformToOptions(allSkills)
const workPeriod = ref<[Dayjs, Dayjs]>([
  dayjs(model.value.workPeriod.start),
  dayjs(model.value.workPeriod.end),
])

const changeWorkPeriod = (newWorkPeriod: [Dayjs, Dayjs] | [string, string]) => {
  model.value.workPeriod.start = dayjs(newWorkPeriod[0]).format('YYYY-MM-DD')
  model.value.workPeriod.end = dayjs(newWorkPeriod[1]).format('YYYY-MM-DD')
}
</script>

<template>
  <Card>
    <Flex vertical gap="middle">
      <Flex gap="middle">
        <Select
          v-model:value="model.name"
          placeholder="Название проекта"
          :options="projectsList"
          show-search
          class="full-width"
        />
        <Button danger @click="emit('delete')">Удалить проект</Button>
      </Flex>
      <Descriptions bordered>
        <DescriptionsItem label="Период работы" :span="3">
          <RangePicker
            format="DD.MM.YYYY"
            :locale="locale"
            v-model:value="workPeriod"
            @change="changeWorkPeriod"
          />
        </DescriptionsItem>

        <DescriptionsItem label="Роль в проекте" :span="3">
          <Input v-model:value="model.role" />
        </DescriptionsItem>

        <DescriptionsItem label="Задачи" :span="3">
          <LabelListInput title="Задачи" v-model="model.tasks" />
        </DescriptionsItem>

        <DescriptionsItem label="Результаты" :span="3">
          <LabelListInput title="Результаты" v-model="model.results" />
        </DescriptionsItem>

        <DescriptionsItem label="Стек" :span="3">
          <Select
            :options="transformedSkills"
            mode="tags"
            class="full-width"
            v-model:value="model.stack"
          />
        </DescriptionsItem>
      </Descriptions>
    </Flex>
  </Card>
</template>
