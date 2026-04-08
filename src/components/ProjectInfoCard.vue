<script setup lang="ts">
import { ROUTE_NAMES } from '@/shared/const'
import type { ProjectListItemData } from '@/shared/types'
import { Card, Flex, TypographyTitle, Tag, TypographyText } from 'ant-design-vue'
import { RouterLink } from 'vue-router'

const { id, name, description, stack, projectPeriod } = defineProps<ProjectListItemData>()
</script>

<template>
  <Card>
    <Flex vertical gap="middle">
      <RouterLink :to="{ name: ROUTE_NAMES.PROJECT_VIEW, params: { projectId: id } }">
        <TypographyTitle :level="3">
          {{ name }}
          <TypographyText type="secondary">
            (<span v-if="projectPeriod.start">{{
              new Date(projectPeriod.start).toLocaleDateString()
            }}</span>
            -
            <span v-if="projectPeriod.end">{{
              new Date(projectPeriod.end).toLocaleDateString()
            }}</span>
            <span v-else>по настоящее время</span>)
          </TypographyText>
        </TypographyTitle>
      </RouterLink>

      <TypographyText>{{ description }}</TypographyText>

      <Flex wrap="wrap" gap="small">
        <Tag v-for="skill in stack" :key="skill">{{ skill }}</Tag>
      </Flex>
    </Flex>
  </Card>
</template>
