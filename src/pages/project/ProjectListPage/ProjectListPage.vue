<script setup lang="ts">
import { Alert, Flex } from 'ant-design-vue'
import { mockProjectsData } from '@/entities/Project/mockData/projectListData'
import ProjectInfoCard from './ui/ProjectInfoCard.vue'
import ProjectsFilter from './ui/ProjectsFilter.vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { projectStatus } from '@/entities/Project/model/const'
import { MasonryWall } from '@yeger/vue-masonry-wall'
import { useHead } from '@unhead/vue'

useHead({
  title: 'Список проектов',
})

const route = useRoute()
const listData = computed(() => {
  return mockProjectsData.filter((project) => {
    let show = true

    if (route.query.name) {
      show = project.name.toLowerCase().includes(route.query.name.toString().toLowerCase())
    }

    if (route.query.skills) {
      if (Array.isArray(route.query.skills) && route.query.skills.length) {
        show = route.query.skills.every((skill) => project.stack?.includes(skill!.toString()))
      }

      if (typeof route.query.skills === 'string') {
        show = project.stack.includes(route.query.skills)
      }
    }

    if (route.query.status === projectStatus[0]) {
      show = !project.projectPeriod.end
    }

    if (route.query.status === projectStatus[1]) {
      show = !!project.projectPeriod.end
    }

    return show
  })
})
</script>

<template>
  <main>
    <Flex vertical gap="middle">
      <ProjectsFilter :count="listData.length" />

      <div v-if="listData.length">
        <MasonryWall :items="listData" :max-columns="2" :gap="16">
          <template #default="{ item }">
            <ProjectInfoCard v-bind="item" />
          </template>
        </MasonryWall>
      </div>

      <div v-else>
        <Alert message="По указанным критериям проектов не найдено" />
      </div>
    </Flex>
  </main>
</template>
