<script setup lang="ts">
import PageHeader from '@/widgets/PageHeader/PageHeader.vue'
import { Layout } from 'ant-design-vue'
import { RouterView } from 'vue-router'
import 'dayjs/locale/ru'
</script>

<template>
  <Layout class="full-height">
    <PageHeader />

    <main class="layout-container">
      <RouterView />
    </main>
  </Layout>
</template>
