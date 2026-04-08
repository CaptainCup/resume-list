<script lang="ts" setup>
import { ROUTE_NAMES } from '@/shared/const'
import type { ProjectFullData } from '@/shared/types'
import { Card, Descriptions, DescriptionsItem, Flex, TypographyTitle } from 'ant-design-vue'

const { project } = defineProps<{ project: ProjectFullData }>()
</script>

<template>
  <Card>
    <Flex vertical gap="middle">
      <RouterLink :to="{ name: ROUTE_NAMES.PROJECT_VIEW, params: { projectId: 2 } }">
        <TypographyTitle :level="4">{{ project.name }}</TypographyTitle>
      </RouterLink>

      <Descriptions bordered>
        <DescriptionsItem label="Период работы" :span="3">
          <span v-if="project.workPeriod.start">{{
            new Date(project.workPeriod.start).toLocaleDateString()
          }}</span>
          -
          <span v-if="project.workPeriod.end">{{
            new Date(project.workPeriod.end).toLocaleDateString()
          }}</span>
          <span v-else>по настоящее время</span>
        </DescriptionsItem>

        <DescriptionsItem label="Описание" :span="3">
          {{ project.description }}
        </DescriptionsItem>

        <DescriptionsItem label="Команда" :span="3">
          Общий размер: {{ project.team.reduce((res, { value }) => res + value, 0) }} человек ({{
            project.team.map((team) => `${team.value} ${team.label}`).join(', ')
          }})
        </DescriptionsItem>

        <DescriptionsItem label="Роль в проекте" :span="3">
          {{ project.role }}
        </DescriptionsItem>

        <DescriptionsItem label="Задачи" :span="3">
          <ul>
            <li v-for="task in project.tasks" :key="task">
              {{ task }}
            </li>
          </ul>
        </DescriptionsItem>

        <DescriptionsItem label="Результаты" :span="3">
          <ul>
            <li v-for="result in project.results" :key="result">
              {{ result }}
            </li>
          </ul>
        </DescriptionsItem>

        <DescriptionsItem label="Стек" :span="3">
          {{ project.stack.join(', ') }}
        </DescriptionsItem>
      </Descriptions>
    </Flex>
  </Card>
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
