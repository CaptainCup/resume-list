import type { ProjectShortData } from './types'
import { skills } from './const'

export const getExperienceLabel = (experience: number): string => {
  const totalYears = Math.floor(experience / 12)
  const showMonth = experience - totalYears * 12

  return `${totalYears ? `${totalYears} лет` : ''}${showMonth ? ` ${showMonth} месяцев` : ''}`
}

export const transformToOptions = (arr: string[]) => {
  return arr.map((item) => ({ label: item, value: item }))
}

export const getTotalExperience = (projects: ProjectShortData[]): number => {
  return projects.reduce((res, project) => {
    return res + project.duration
  }, 0)
}

export const getSoftwareSkillLabel = (softwareSkillName: string): string => {
  if (softwareSkillName in skills) {
    return skills[softwareSkillName as keyof typeof skills].label
  }

  return ''
}
