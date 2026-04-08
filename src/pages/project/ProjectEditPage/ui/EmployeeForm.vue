<script setup lang="ts">
import { Button, Flex, Card, Select } from 'ant-design-vue'
import LabelListInput from '@/shared/ui/LabelListInput.vue'
import { skills } from '@/shared/const'
import { emptyEmployeeInProject } from '@/entities/Employee/model/const'
import { transformToOptions } from '@/shared/utils'
import { mockEmployeeListData } from '@/entities/Employee/mockData/employeeListData'
import { ROLE_IN_PROJECT_LABEL } from '@/shared/const'

const model = defineModel({ default: emptyEmployeeInProject })
const emit = defineEmits<{ (e: 'delete'): void }>()

const skillsSelectOptions = Object.values(skills).map((skill) => ({
  label: skill.label,
  options: transformToOptions(skill.content),
}))

const memberList = mockEmployeeListData.map((member) => ({
  label: `${member.firstName} ${member.lastName}`,
  value: member.id,
}))

const rolesList = Object.entries(ROLE_IN_PROJECT_LABEL).map(([role, label]) => ({
  label,
  value: role,
}))
</script>

<template>
  <Card>
    <Flex vertical gap="middle">
      <Flex gap="middle">
        <Select
          v-model:value="model.id"
          placeholder="Сотрудник"
          :options="memberList"
          allow-clear
          class="full-width"
        />
        <Button danger @click="emit('delete')">Удалить сотрудника из проекта</Button>
      </Flex>
      <Select v-model:value="model.role" placeholder="Роль" :options="rolesList" allow-clear />
      <LabelListInput v-model="model.tasks" title="Задачи" />
      <LabelListInput v-model="model.results" title="Результаты" />
      <Select
        v-model:value="model.stack"
        class="full-width"
        :options="skillsSelectOptions"
        placeholder="Стек"
        mode="tags"
        show-search
        allow-clear
      />
    </Flex>
  </Card>
</template>
