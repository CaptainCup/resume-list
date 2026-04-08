<script setup lang="ts">
import ProjectForm from './ProjectForm.vue'
import { Alert, Button, Flex } from 'ant-design-vue'
import { emptyProject } from '@/entities/Project/model/const'
import type { ProjectFullData } from '@/shared/types'
import { v4 as uuidv4 } from 'uuid'

const projects = defineModel<ProjectFullData[]>({ default: [] })

const addProject = () => {
  projects.value = [...projects.value, { ...emptyProject, id: uuidv4() }]
}

const deleteProject = (index: number) => {
  projects.value = [...projects.value.slice(0, index), ...projects.value.slice(index + 1)]
}
</script>

<template>
  <Flex vertical gap="middle">
    <ProjectForm
      v-for="(project, index) in projects"
      :key="project.id"
      v-model="projects[index]"
      @delete="deleteProject(index)"
    />
    <Alert v-if="!projects.length" type="warning" message="Нет проектов" show-icon />
    <Button type="dashed" size="large" @click="addProject">Добавить проект</Button>
  </Flex>
</template>
