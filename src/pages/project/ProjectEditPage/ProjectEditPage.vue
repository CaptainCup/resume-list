<script setup lang="ts">
import {
  Button,
  Flex,
  Popconfirm,
  TypographyText,
  Row,
  Col,
  Card,
  Image,
  Input,
  RangePicker,
  Textarea,
} from 'ant-design-vue'
import SkillInput from '@/features/SkillInput/SkillInput.vue'
import { mockProjectData } from '@/entities/Project/mockData/projectData'
import { ref, toRaw } from 'vue'
import locale from 'ant-design-vue/es/date-picker/locale/ru_RU'
import dayjs, { Dayjs } from 'dayjs'
import EmployeeFormList from './ui/EmployeeFormList.vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/shared/const'
import { useHead } from '@unhead/vue'

useHead({
  title: `Редактирование проекта ${mockProjectData.name}`,
})

const router = useRouter()

const name = ref(mockProjectData.name)
const projectPeriod = ref<[Dayjs, Dayjs]>([
  dayjs(mockProjectData.projectPeriod.start),
  dayjs(mockProjectData.projectPeriod.end),
])
const description = ref(mockProjectData.description)
const stack = ref(mockProjectData.stack)
const team = ref(mockProjectData.team)

const backToProject = () => {
  router.push({ name: ROUTE_NAMES.PROJECT_VIEW, params: { projectId: '2' } })
}

const handleSaveProject = () => {
  const updatedProject = {
    name: name.value,
    projectPeriod: {
      start: dayjs(projectPeriod.value[0]).format(),
      end: dayjs(projectPeriod.value[1]).format(),
    },
    description: description.value,
    stack: toRaw(stack.value),
    team: toRaw(team.value),
  }

  console.log('---Saved---')
  console.log(updatedProject)

  backToProject()
}
</script>

<template>
  <Flex vertical gap="middle">
    <Flex gap="middle">
      <Popconfirm ok-text="Выйти" cancel-text="Отмена" @confirm="backToProject">
        <template #title>
          <Flex vertical>
            <TypographyText>Выйти из режима редактирования?</TypographyText>
            <TypographyText type="secondary">Несохраненные изменения будут удалены</TypographyText>
          </Flex>
        </template>
        <Button>Выйти из редактирования</Button>
      </Popconfirm>

      <Button type="primary" @click="handleSaveProject">Сохранить</Button>
    </Flex>

    <Row :gutter="[16, 16]">
      <Col :span="12">
        <Flex vertical gap="middle">
          <Card>
            <Flex justify="space-between" gap="middle">
              <Flex vertical gap="small" flex="1">
                <Input v-model:value="name" />
                <RangePicker format="DD.MM.YYYY" :locale="locale" v-model:value="projectPeriod" />
              </Flex>
              <div class="image-container">
                <Image
                  :width="70"
                  alt="Фото проекта"
                  :preview-mask="false"
                  src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                />
              </div>
            </Flex>
          </Card>

          <Card>
            <Textarea v-model:value="description" auto-size />
          </Card>

          <Card>
            <SkillInput title="Стек" v-model="stack" />
          </Card>
        </Flex>
      </Col>

      <Col :span="12">
        <EmployeeFormList v-model="team" />
      </Col>
    </Row>
  </Flex>
</template>

<style lang="css" scoped>
.image-container {
  border-radius: 50%;
  overflow: hidden;
}
</style>
