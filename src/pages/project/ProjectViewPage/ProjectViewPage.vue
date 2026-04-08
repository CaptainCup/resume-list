<script setup lang="ts">
import {
  Button,
  Card,
  Col,
  Flex,
  Popconfirm,
  Row,
  TypographyText,
  TypographyTitle,
  Collapse,
  CollapsePanel,
  Image,
  CheckboxGroup,
} from 'ant-design-vue'
import { DeleteOutlined } from '@ant-design/icons-vue'
import { getSoftwareSkillLabel } from '@/shared/utils'
import { mockProjectData } from '@/entities/Project/mockData/projectData'
import { computed, ref } from 'vue'
import { ROUTE_NAMES } from '@/shared/const'
import { useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'

useHead({
  title: `Проект ${mockProjectData.name}`,
})

const router = useRouter()

const team = computed(() =>
  mockProjectData.team
    .reduce(
      (res, member) => {
        const roleIndex = res.findIndex(({ role }) => role === member.role)

        if (res && res[roleIndex] && roleIndex !== -1) {
          res[roleIndex].count = res[roleIndex].count + 1
        } else {
          res.push({ role: member.role, count: 1 })
        }

        return res
      },
      [] as { role: string; count: number }[],
    )
    .map(({ role, count }) => ({
      label: `${count} ${role}`,
      value: role,
    })),
)

const initialFilterTeamValue = team.value.map(({ value }) => value)

const filterTeam = ref(initialFilterTeamValue)

const filteredTeam = computed(() =>
  mockProjectData.team.filter(({ role }) => filterTeam.value.includes(role)),
)

const goToEdit = () => {
  router.push({ name: ROUTE_NAMES.PROJECT_EDIT, params: { projectId: '2' } })
}

const goToList = () => {
  router.push({ name: ROUTE_NAMES.PROJECT_LIST })
}
</script>

<template>
  <Flex vertical gap="middle">
    <Flex gap="middle">
      <Button @click="goToEdit">Редактировать</Button>
      <Popconfirm
        title="Вы точно хотите удалить проект?"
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
                  :width="70"
                  alt="Фото сотрудника"
                  :preview-mask="false"
                  src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                />
              </div>

              <TypographyTitle :level="3">{{ mockProjectData.name }}</TypographyTitle>
              <TypographyText>
                <span v-if="mockProjectData.projectPeriod.start">{{
                  new Date(mockProjectData.projectPeriod.start).toLocaleDateString()
                }}</span>
                -
                <span v-if="mockProjectData.projectPeriod.end">{{
                  new Date(mockProjectData.projectPeriod.end).toLocaleDateString()
                }}</span>
                <span v-else>по настоящее время</span>
              </TypographyText>
            </Flex>
          </Card>

          <Card>
            <TypographyTitle :level="4">Описание проекта: </TypographyTitle>
            <TypographyText>
              {{ mockProjectData.description }}
            </TypographyText>
          </Card>

          <Card>
            <TypographyTitle :level="4">Стек: </TypographyTitle>
            <Collapse>
              <CollapsePanel
                v-for="softwareSkill in mockProjectData.stack"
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
          <Card>
            <TypographyTitle :level="4">Команда: </TypographyTitle>
            <CheckboxGroup :options="team" v-model:value="filterTeam" />
          </Card>

          <Card v-for="member in filteredTeam" :key="member.id">
            <Flex vertical gap="middle">
              <div class="image-container">
                <Image
                  :width="70"
                  alt="Фото сотрудника"
                  :preview-mask="false"
                  src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                />
              </div>

              <div>
                <RouterLink :to="{ name: ROUTE_NAMES.EMPLOYEE_VIEW, params: { resumeId: 2 } }">
                  <TypographyTitle :level="4">
                    {{ `${member.firstName} ${member.lastName}` }}
                  </TypographyTitle>
                </RouterLink>
                <TypographyTitle :level="5">{{ member.role }}</TypographyTitle>
              </div>

              <Collapse>
                <CollapsePanel header="Задачи">
                  <ul>
                    <li v-for="task in member.tasks" :key="task">
                      {{ task }}
                    </li>
                  </ul>
                </CollapsePanel>
                <CollapsePanel header="Результаты">
                  <ul>
                    <li v-for="task in member.results" :key="task">
                      {{ task }}
                    </li>
                  </ul>
                </CollapsePanel>
                <CollapsePanel header="Стек">
                  <ul>
                    <li v-for="stackItem in member.stack" :key="stackItem">
                      {{ stackItem }}
                    </li>
                  </ul>
                </CollapsePanel>
              </Collapse>
            </Flex>
          </Card>
        </Flex>
      </Col>
    </Row>
  </Flex>
</template>

<style lang="css" scoped>
.image-container {
  position: absolute;
  top: 24px;
  right: 24px;
  border-radius: 50%;
  overflow: hidden;
}
</style>
