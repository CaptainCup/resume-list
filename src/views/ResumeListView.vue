<script setup lang="ts">
import ResumeCard from '@/components/ResumeCard.vue'
import ResumeFilter from '@/components/ResumeFilter.vue'
import { mockResumeListData } from '@/data/resumeListData'
import { Alert, Flex } from 'ant-design-vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { getTotalExperience } from '@/shared/utils'
import { MasonryWall } from '@yeger/vue-masonry-wall'
import { useHead } from '@unhead/vue'

useHead({
  title: 'Список сотрудников',
})

const route = useRoute()
const listData = computed(() => {
  return mockResumeListData.filter((resume) => {
    let show = true

    if (route.query.name) {
      show =
        resume.firstName.toLowerCase().includes(route.query.name.toString().toLowerCase()) ||
        resume.lastName.toLowerCase().includes(route.query.name.toString().toLowerCase())
    }

    if (route.query.branches) {
      if (Array.isArray(route.query.branches) && route.query.branches.length) {
        show = route.query.branches.includes(resume.branch)
      }

      if (typeof route.query.branches === 'string') {
        show = route.query.branches === resume.branch
      }
    }

    if (route.query.skills) {
      if (Array.isArray(route.query.skills) && route.query.skills.length) {
        show = route.query.skills.every((skill) => resume.skills?.includes(skill!.toString()))
      }

      if (typeof route.query.skills === 'string') {
        show = resume.skills.includes(route.query.skills)
      }
    }

    if (route.query.exp) {
      show = getTotalExperience(resume.projects) / 12 > parseInt(route.query.exp.toString())
    }

    return show
  })
})
</script>

<template>
  <main>
    <Flex vertical gap="middle">
      <ResumeFilter :count="listData.length" />

      <div v-if="listData.length">
        <MasonryWall :items="listData" :max-columns="2" :gap="16">
          <template #default="{ item }">
            <ResumeCard v-bind="item" />
          </template>
        </MasonryWall>
      </div>

      <div v-else>
        <Alert message="По указанным критериям сотрудников не найдено" />
      </div>
    </Flex>
  </main>
</template>
