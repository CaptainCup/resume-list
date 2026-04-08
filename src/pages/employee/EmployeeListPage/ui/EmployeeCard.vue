<script setup lang="ts">
import {
  Card,
  Typography,
  TypographyTitle,
  Flex,
  Tag,
  Collapse,
  CollapsePanel,
  List,
  ListItem,
  Image,
} from 'ant-design-vue'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { ResumeCardProps } from '@/shared/types'
import { getExperienceLabel, getTotalExperience } from '@/shared/utils'
import { ROUTE_NAMES } from '@/shared/const'

const { firstName, lastName, branch, skills, projects } = defineProps<ResumeCardProps>()

const name = computed(() => `${firstName} ${lastName}`)

const projectsTotal = computed(() => {
  const totalExperience = getTotalExperience(projects)
  const experienceLabel = getExperienceLabel(totalExperience)

  return `${projects.length} компаний - ${experienceLabel}`
})

const listData = computed(() => {
  return projects.map((project) => {
    const experienceLabel = getExperienceLabel(project.duration)
    const projectLabel = `${project.name} - ${experienceLabel}`

    return projectLabel
  })
})
</script>

<template>
  <Card>
    <Flex vertical gap="middle">
      <RouterLink :to="{ name: ROUTE_NAMES.EMPLOYEE_VIEW, params: { resumeId: id } }">
        <TypographyTitle :level="3">{{ name }}</TypographyTitle>
      </RouterLink>

      <div>
        <Typography>Направление</Typography>
        <Tag>{{ branch }}</Tag>
      </div>

      <div>
        <Typography>Навыки</Typography>
        <Flex wrap="wrap" gap="small">
          <Tag v-for="skill in skills" :key="skill">{{ skill }}</Tag>
        </Flex>
      </div>

      <div>
        <Typography>Опыт работы</Typography>
        <Collapse>
          <CollapsePanel :header="projectsTotal">
            <List size="small" :data-source="listData">
              <template #renderItem="{ item }">
                <ListItem>{{ item }}</ListItem>
              </template>
            </List>
          </CollapsePanel>
        </Collapse>
      </div>
    </Flex>

    <div class="image-container">
      <Image
        :width="100"
        alt="Фото сотрудника"
        :preview-mask="false"
        src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
      />
    </div>
  </Card>
</template>

<style scoped>
.image-container {
  position: absolute;
  top: 24px;
  right: 24px;
  border-radius: 50%;
  overflow: hidden;
}
</style>
