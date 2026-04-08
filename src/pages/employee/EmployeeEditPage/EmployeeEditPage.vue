<script lang="ts" setup>
import {
  Card,
  Col,
  Row,
  Image,
  Flex,
  Button,
  Input,
  Select,
  Popconfirm,
  TypographyText,
} from 'ant-design-vue'
import { mockEmployeeData } from '@/entities/Employee/mockData/employeeData'
import { ref, toRaw } from 'vue'
import { transformToOptions } from '@/shared/utils'
import { branches, ROUTE_NAMES } from '@/shared/const'
import LabelAndValueListInput from '@/shared/ui/LabelAndValueListInput.vue'
import LabelListInput from '@/shared/ui/LabelListInput.vue'
import SkillInput from '@/features/SkillInput/SkillInput.vue'
import { useRouter } from 'vue-router'
import ProjectFormList from './ui/ProjectFormList.vue'
import type { ProjectFullData } from '@/shared/types'
import { useHead } from '@unhead/vue'

useHead({
  title: `Редактирование резюме: ${mockEmployeeData.firstName} ${mockEmployeeData.lastName}`,
})

const router = useRouter()

const transformedBranches = transformToOptions(branches)

const firstName = ref<string>(mockEmployeeData.firstName)
const lastName = ref<string>(mockEmployeeData.lastName)
const branch = ref<string>(mockEmployeeData.branch)
const commonInfo = ref(mockEmployeeData.commonInfo)
const professionalSkills = ref(mockEmployeeData.professionalSkills)
const softwareSkills = ref(mockEmployeeData.softwareSkills)
const projects = ref<ProjectFullData[]>(mockEmployeeData.projects)

const backToResume = () => {
  router.push({ name: ROUTE_NAMES.EMPLOYEE_VIEW, params: { resumeId: '2' } })
}

const handleSaveResume = () => {
  const updatedResume = {
    firstName: firstName.value,
    lastName: lastName.value,
    branch: branch.value,
    commonInfo: toRaw(commonInfo.value),
    professionalSkills: toRaw(professionalSkills.value),
    softwareSkills: toRaw(softwareSkills.value),
    projects: toRaw(projects.value),
  }

  console.log('---Saved---')
  console.log(updatedResume)

  backToResume()
}
</script>

<template>
  <Flex vertical gap="middle">
    <Flex gap="middle">
      <Popconfirm ok-text="Выйти" cancel-text="Отмена" @confirm="backToResume">
        <template #title>
          <Flex vertical>
            <TypographyText>Выйти из режима редактирования?</TypographyText>
            <TypographyText type="secondary">Несохраненные изменения будут удалены</TypographyText>
          </Flex>
        </template>
        <Button>Выйти из редактирования</Button>
      </Popconfirm>

      <Button @click="handleSaveResume" type="primary">Сохранить</Button>
    </Flex>

    <Row :gutter="[16, 16]">
      <Col :span="10">
        <Flex vertical gap="middle">
          <Card>
            <Flex vertical gap="small">
              <div class="image-container">
                <Image
                  :width="250"
                  alt="Фото сотрудника"
                  :preview-mask="false"
                  src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                />
              </div>

              <Input v-model:value="firstName" placeholder="Имя" />
              <Input v-model:value="lastName" placeholder="Фамилия" />
              <Select
                v-model:value="branch"
                :options="transformedBranches"
                placeholder="Направление"
              />

              <LabelAndValueListInput v-model="commonInfo" title="Общие навыки" type="text" />
            </Flex>
          </Card>

          <Card>
            <LabelListInput v-model="professionalSkills" title="Профессиональные навыки" />
          </Card>

          <Card>
            <SkillInput title="Стек" v-model="softwareSkills" />
          </Card>
        </Flex>
      </Col>

      <Col :span="14">
        <Flex vertical gap="middle">
          <ProjectFormList v-model="projects" />
        </Flex>
      </Col>
    </Row>
  </Flex>
</template>

<style lang="css" scoped>
.image-container {
  display: flex;
  justify-content: center;
  border-radius: 50%;
  overflow: hidden;
  width: fit-content;
  margin: 0 auto;
}
</style>
