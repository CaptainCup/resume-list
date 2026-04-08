<script lang="ts" setup>
import {
  Card,
  Col,
  Row,
  Image,
  Flex,
  TypographyTitle,
  TypographyText,
  Tag,
  List,
  ListItem,
  Collapse,
  CollapsePanel,
  Button,
  Popconfirm,
} from 'ant-design-vue'
import { mockEmployeeData } from '@/entities/Employee/mockData/employeeData'
import { DeleteOutlined } from '@ant-design/icons-vue'
import { useRouter } from 'vue-router'
import { getSoftwareSkillLabel } from '@/shared/utils'
import ProjectCard from './ui/ProjectCard.vue'
import { ROUTE_NAMES } from '@/shared/const'
import { useHead } from '@unhead/vue'

useHead({
  title: `Сотрудник ${mockEmployeeData.firstName} ${mockEmployeeData.lastName}`,
})

const router = useRouter()
const fullName = `${mockEmployeeData.firstName} ${mockEmployeeData.lastName}`

const goToEdit = () => {
  router.push({ name: ROUTE_NAMES.EMPLOYEE_EDIT, params: { resumeId: mockEmployeeData.id } })
}

const goToList = () => {
  router.push({ name: ROUTE_NAMES.EMPLOYEE_LIST })
}
</script>

<template>
  <Flex vertical gap="middle">
    <Flex gap="middle">
      <Button @click="goToEdit">Редактировать</Button>
      <Popconfirm
        title="Вы точно хотите удалить резюме?"
        ok-text="Удалить"
        cancel-text="Отмена"
        :ok-button-props="{ style: { background: 'red' } }"
        @confirm="goToList"
      >
        <template #icon>
          <DeleteOutlined style="color: red" />
        </template>
        <Button danger>Удалить</Button>
      </Popconfirm>
    </Flex>
    <Row :gutter="[16, 16]">
      <Col :span="12">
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

              <TypographyTitle :level="3">{{ fullName }}</TypographyTitle>

              <div>
                <Tag>{{ mockEmployeeData.branch }}</Tag>
              </div>

              <div>
                <p v-for="infoItem in mockEmployeeData.commonInfo" :key="infoItem.label">
                  <TypographyText type="secondary">{{ infoItem.label }}:</TypographyText>
                  {{ infoItem.value }}
                </p>
              </div>
            </Flex>
          </Card>

          <Card>
            <TypographyTitle :level="4">Профессиональные навыки и компетенции: </TypographyTitle>
            <List size="small" :data-source="mockEmployeeData.professionalSkills">
              <template #renderItem="{ item }">
                <ListItem>{{ item }}</ListItem>
              </template>
            </List>
          </Card>

          <Card>
            <TypographyTitle :level="4">Стек: </TypographyTitle>
            <Collapse>
              <CollapsePanel
                v-for="softwareSkill in mockEmployeeData.softwareSkills"
                :key="softwareSkill.group"
                :header="getSoftwareSkillLabel(softwareSkill.group)"
              >
                {{ softwareSkill.content.join(', ') }}
              </CollapsePanel>
            </Collapse>
          </Card>
        </Flex>
      </Col>

      <Col :span="12">
        <Flex vertical gap="middle">
          <ProjectCard
            v-for="project in mockEmployeeData.projects"
            :key="project.name"
            :project="project"
          />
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
