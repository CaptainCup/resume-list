<script setup lang="ts">
import { ROUTE_NAMES } from '@/shared/const'
import { Flex, Typography } from 'ant-design-vue'
import { Header } from 'ant-design-vue/es/layout/layout'
</script>

<template>
  <Header>
    <div class="header-container">
      <Flex gap="middle">
        <RouterLink :to="{ name: ROUTE_NAMES.EMPLOYEE_LIST }">
          <Typography class="text-white">Сотрудники</Typography>
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_NAMES.EMPLOYEE_CREATE }">
          <Typography class="text-white">Добавить сотрудника</Typography>
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_NAMES.PROJECT_LIST }">
          <Typography class="text-white">Проекты</Typography>
        </RouterLink>
        <RouterLink :to="{ name: ROUTE_NAMES.PROJECT_CREATE }">
          <Typography class="text-white">Добавить проект</Typography>
        </RouterLink>
      </Flex>
    </div>
  </Header>
</template>

<style scoped>
.text-white {
  color: white;
}
</style>
