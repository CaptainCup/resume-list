<script lang="ts">
const emptyValue: {
  label: string
  value: string | number
} = {
  label: '',
  value: '',
}

const initialValue = [{ ...emptyValue }]
</script>

<script setup lang="ts">
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons-vue'
import { Button, Flex, Input, Card, TypographyText, Row, Col, InputNumber } from 'ant-design-vue'

const { title, type = 'text' } = defineProps<{ title: string; type?: 'text' | 'number' }>()
const value = defineModel({ default: initialValue })

const addRow = () => {
  value.value = [...value.value, { ...emptyValue }]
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
        <Col :span="10">
          <Input class="full-width" placeholder="Поле" v-model:value="item.label" />
        </Col>
        <Col :span="10">
          <Input
            v-if="type === 'text'"
            class="full-width"
            placeholder="Значение"
            v-model:value="item.value"
          />
          <InputNumber
            v-else
            class="full-width"
            placeholder="Значение"
            v-model:value="item.value"
          />
        </Col>
        <Col :span="4">
          <Button class="full-width" danger @click="deleteRow(index)" :disabled="value.length === 1"
            ><DeleteOutlined
          /></Button>
        </Col>
      </Row>
      <Button type="primary" @click="addRow"><PlusOutlined /></Button>
    </Flex>
  </Card>
</template>
