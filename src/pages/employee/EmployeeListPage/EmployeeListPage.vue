<script setup lang="ts">
import EmployeeCard from './ui/EmployeeCard.vue'
import EmployeeFilter from './ui/EmployeeFilter.vue'
import { mockEmployeeListData } from '@/entities/Employee/mockData/employeeListData'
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
  return mockEmployeeListData.filter((employee) => {
    let show = true

    if (route.query.name) {
      show =
        employee.firstName.toLowerCase().includes(route.query.name.toString().toLowerCase()) ||
        employee.lastName.toLowerCase().includes(route.query.name.toString().toLowerCase())
    }

    if (route.query.branches) {
      if (Array.isArray(route.query.branches) && route.query.branches.length) {
        show = route.query.branches.includes(employee.branch)
      }

      if (typeof route.query.branches === 'string') {
        show = route.query.branches === employee.branch
      }
    }

    if (route.query.skills) {
      if (Array.isArray(route.query.skills) && route.query.skills.length) {
        show = route.query.skills.every((skill) => employee.skills?.includes(skill!.toString()))
      }

      if (typeof route.query.skills === 'string') {
        show = employee.skills.includes(route.query.skills)
      }
    }

    if (route.query.exp) {
      show = getTotalExperience(employee.projects) / 12 > parseInt(route.query.exp.toString())
    }

    return show
  })
})
</script>

<template>
  <main>
    <Flex vertical gap="middle">
      <EmployeeFilter :count="listData.length" />

      <div v-if="listData.length">
        <MasonryWall :items="listData" :max-columns="2" :gap="16">
          <template #default="{ item }">
            <EmployeeCard v-bind="item" />
          </template>
        </MasonryWall>
      </div>

      <div v-else>
        <Alert message="По указанным критериям сотрудников не найдено" />
      </div>
    </Flex>
  </main>
</template>
