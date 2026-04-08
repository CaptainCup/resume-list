export type ProjectShortData = {
  name: string
  duration: number
}

export type ResumeCardProps = {
  id: string
  firstName: string
  lastName: string
  branch: string
  skills: string[]
  projects: ProjectShortData[]
}

export type SoftwareSkillGroup = {
  group: string
  content: string[]
}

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
