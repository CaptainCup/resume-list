<script setup lang="ts">
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons-vue'
import { Button, Flex, Input, Card, TypographyText, Row, Col } from 'ant-design-vue'

const { title } = defineProps<{ title: string }>()
const value = defineModel<string[]>({ default: [''] })

const addRow = () => {
  value.value = [...value.value, '']
}

const deleteRow = (index: number) => {
  value.value = [...value.value.slice(0, index), ...value.value.slice(index + 1)]
}
</script>

<template>
  <Card>
    <Flex vertical gap="small">
      <TypographyText>{{ title }}</TypographyText>
      <Row v-for="(item, index) in value" :key="index" :gutter="[16, 16]">
        <Col :span="20">
          <Input placeholder="Значение" v-model:value="value[index]" />
        </Col>
        <Col :span="4">
          <Button
            class="full-width"
            danger
            @click="deleteRow(index)"
            :disabled="value.length === 1"
          >
            <DeleteOutlined />
          </Button>
        </Col>
      </Row>
      <Button type="primary" @click="addRow"><PlusOutlined /></Button>
    </Flex>
  </Card>
</template>
