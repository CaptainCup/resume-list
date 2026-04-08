<script lang="ts">
const emptyValue: SoftwareSkillGroup = {
  group: '',
  content: [],
}

const initialValue = [{ ...emptyValue }]
</script>

<script setup lang="ts">
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons-vue'
import { Button, Flex, Card, TypographyText, Row, Col, Select } from 'ant-design-vue'
import { allSkillBranches, skills } from '@/shared/const'
import { computed } from 'vue'
import type { SoftwareSkillGroup } from '@/shared/types'

const { title } = defineProps<{ title: string }>()
const model = defineModel<SoftwareSkillGroup[]>({ default: initialValue })

const addRow = () => {
  model.value = [...model.value, { ...emptyValue }]
}

const deleteRow = (index: number) => {
  model.value = [...model.value.slice(0, index), ...model.value.slice(index + 1)]
}

const getBranchesOptions = (selectedBranch: string) =>
  allSkillBranches.filter(
    (branch) =>
      branch.value === selectedBranch || !model.value.some((item) => item.group === branch.value),
  )

const onGroupChange = (index: number) => {
  if (model.value[index]) {
    model.value[index].content = []
  }
}

const stackOptions = computed(() =>
  model.value.map((item) =>
    item.group
      ? skills[item.group as keyof typeof skills].content.map((skill: string) => ({
          label: skill,
          value: skill,
        }))
      : [],
  ),
)

const showAddButton = computed(() => model.value.length < Object.keys(skills).length)
</script>

<template>
  <Card>
    <Flex vertical gap="small">
      <TypographyText>{{ title }}</TypographyText>
      <Row v-for="(item, index) in model" :key="index" :gutter="[16, 16]">
        <Col :span="10">
          <Select
            class="full-width"
            :options="getBranchesOptions(item.group)"
            v-model:value="item.group"
            @change="onGroupChange(index)"
            show-search
          />
        </Col>
        <Col :span="10">
          <Select
            class="full-width"
            show-search
            :options="stackOptions[index]"
            v-model:value="item.content"
            mode="tags"
          />
        </Col>
        <Col :span="4">
          <Button
            class="full-width"
            danger
            @click="deleteRow(index)"
            :disabled="model.length === 1"
          >
            <DeleteOutlined />
          </Button>
        </Col>
      </Row>
      <Button type="primary" @click="addRow" v-if="showAddButton">
        <PlusOutlined />
      </Button>
    </Flex>
  </Card>
</template>
