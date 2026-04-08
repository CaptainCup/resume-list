export type ProjectShortData = {
  name: string
  duration: number
}

export type EmployeeCardProps = {
  id: string
  firstName: string
  lastName: string
  branch: string
  skills: string[]
  projects: ProjectShortData[]
}
