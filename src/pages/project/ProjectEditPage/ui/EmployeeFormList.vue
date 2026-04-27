<script setup lang="ts">
import { Alert, Button, Flex } from 'ant-design-vue'
import { emptyEmployeeInProject } from '@/entities/Employee/model/const'
import EmployeeForm from './EmployeeForm.vue'

/* eslint-disable */ 
const employees = defineModel<any>({ default: [] })

const addEmployee = () => {
  employees.value = [...employees.value, { ...emptyEmployeeInProject }]
}

const deleteEmployee = (index: number) => {
  employees.value = [...employees.value.slice(0, index), ...employees.value.slice(index + 1)]
}
</script>

<template>
  <Flex vertical gap="middle">
    <EmployeeForm
      v-for="(employee, index) in employees"
      :key="index"
      v-model="employees[index]"
      @delete="deleteEmployee(+index)"
    />
    <Alert v-if="!employees.length" type="warning" message="Нет сотрудников на проекте" show-icon />
    <Button type="dashed" size="large" @click="addEmployee">Добавить сотрудника</Button>
  </Flex>
</template>
