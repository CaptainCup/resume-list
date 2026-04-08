export type WorkPeriod = {
  start?: string
  end?: string
}

export type Team = {
  label: string
  value: number
}

export type ProjectFullData = {
  id: string
  name: string
  workPeriod: WorkPeriod
  description: string
  team: Team[]
  role: string
  tasks: string[]
  results: string[]
  stack: string[]
}

export type ProjectListItemData = {
  id: string
  name: string
  projectPeriod: WorkPeriod
  description: string
  team: Team[]
  stack: string[]
}
