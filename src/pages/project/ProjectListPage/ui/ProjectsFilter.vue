<script setup lang="ts">
import { Card, Select, Input, Row, Col, TypographyTitle, Typography, Flex } from 'ant-design-vue'
import { ref, watch } from 'vue'
import { useDebounceFn } from '@vueuse/core'
import { useRoute, useRouter } from 'vue-router'
import { transformToOptions } from '@/shared/utils'
import { skills } from '@/shared/const'

const route = useRoute()
const router = useRouter()

const skillsSelectOptions = Object.values(skills).map((skill) => ({
  label: skill.label,
  options: transformToOptions(skill.content),
}))

const projectStatus = [
  {
    label: 'Проект в работе',
    value: 'IN_PROGRESS',
  },
  {
    label: 'Проект завершен',
    value: 'FINISHED',
  },
]

const { count } = defineProps<{ count: number }>()

let initialFilterSkills: string[] = []

if (Array.isArray(route.query.skills)) {
  initialFilterSkills = route.query.skills
    .filter((branch) => branch)
    .map((branch) => branch!.toString())
} else if (route.query.skills) {
  initialFilterSkills = [route.query.skills.toString()]
}

const filterName = ref<string>(route.query.name?.toString() || '')
const filterSkills = ref<string[]>(initialFilterSkills)
const filterStatus = ref<string | undefined>(route.query.status?.toString() || undefined)

const changeRoute = useDebounceFn((name, skills, status) => {
  router.replace({
    query: {
      ...(name.value ? { name: name.value } : {}),
      skills: skills.value,
      status: status.value,
    },
  })
}, 300)

watch([filterName, filterSkills, filterStatus], () => {
  changeRoute(filterName, filterSkills, filterStatus)
})
</script>

<template>
  <Card>
    <Flex vertical gap="small">
      <TypographyTitle>Проекты</TypographyTitle>
      <Row :gutter="[16, 16]">
        <Col :span="6">
          <Input v-model:value="filterName" class="full-width" placeholder="Название" />
        </Col>
        <Col :span="6">
          <Select
            v-model:value="filterSkills"
            class="full-width"
            :options="skillsSelectOptions"
            placeholder="Стек"
            mode="tags"
            show-search
            allow-clear
          />
        </Col>
        <Col :span="6">
          <Select
            v-model:value="filterStatus"
            class="full-width"
            :options="projectStatus"
            placeholder="Завершенность"
            allow-clear
          />
        </Col>
      </Row>
      <Typography>Найдено {{ count }} проекта</Typography>
    </Flex>
  </Card>
</template>
