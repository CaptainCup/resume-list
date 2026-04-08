<script setup lang="ts">
import {
  Card,
  Select,
  InputNumber,
  Input,
  Row,
  Col,
  TypographyTitle,
  Typography,
  Flex,
} from 'ant-design-vue'
import { ref, watch } from 'vue'
import { useDebounceFn } from '@vueuse/core'
import { useRoute, useRouter } from 'vue-router'
import { transformToOptions } from '@/shared/utils'
import { branches, skills } from '@/shared/const'

const route = useRoute()
const router = useRouter()

const transformedBranches = transformToOptions(branches)
const skillsSelectOptions = Object.values(skills).map((skill) => ({
  label: skill.label,
  options: transformToOptions(skill.content),
}))

const { count } = defineProps<{ count: number }>()

let initialFilterBranches: string[] = []

if (Array.isArray(route.query.branches)) {
  initialFilterBranches = route.query.branches
    .filter((branch) => branch)
    .map((branch) => branch!.toString())
} else if (route.query.branches) {
  initialFilterBranches = [route.query.branches.toString()]
}

let initialFilterSkills: string[] = []

if (Array.isArray(route.query.skills)) {
  initialFilterSkills = route.query.skills
    .filter((branch) => branch)
    .map((branch) => branch!.toString())
} else if (route.query.skills) {
  initialFilterSkills = [route.query.skills.toString()]
}

const filterName = ref<string>(route.query.name?.toString() || '')
const filterBranches = ref<string[]>(initialFilterBranches)
const filterSkills = ref<string[]>(initialFilterSkills)
const filterExp = ref<string>(route.query.exp?.toString() || '')

const changeRoute = useDebounceFn((name, branches, skills, exp) => {
  router.replace({
    query: {
      ...(name.value ? { name: name.value } : {}),
      branches: branches.value,
      skills: skills.value,
      ...(exp.value ? { exp: exp.value } : {}),
    },
  })
}, 300)

watch([filterName, filterBranches, filterSkills, filterExp], () => {
  changeRoute(filterName, filterBranches, filterSkills, filterExp)
})
</script>

<template>
  <Card>
    <Flex vertical gap="small">
      <TypographyTitle>Специалисты</TypographyTitle>
      <Row :gutter="[16, 16]">
        <Col :span="6">
          <Input v-model:value="filterName" class="full-width" placeholder="Имя сотрудника" />
        </Col>
        <Col :span="6">
          <Select
            v-model:value="filterBranches"
            class="full-width"
            :options="transformedBranches"
            placeholder="Направление"
            mode="tags"
          />
        </Col>
        <Col :span="6">
          <Select
            v-model:value="filterSkills"
            class="full-width"
            :options="skillsSelectOptions"
            placeholder="Требуемые навыки"
            mode="tags"
            show-search
            allow-clear
          />
        </Col>
        <Col :span="6">
          <InputNumber
            v-model:value="filterExp"
            class="full-width"
            placeholder="Минимальный стаж (лет)"
          />
        </Col>
      </Row>
      <Typography>Найдено {{ count }} сотрудника</Typography>
    </Flex>
  </Card>
</template>
