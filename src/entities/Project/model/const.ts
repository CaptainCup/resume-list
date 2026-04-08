import type { ProjectFullData } from './types'

export const emptyProject: ProjectFullData = {
  id: 'empty project',
  name: '',
  workPeriod: {
    start: undefined,
    end: undefined,
  },
  description: '',
  team: [],
  role: '',
  tasks: [],
  results: [],
  stack: [],
}

export const projectStatus = ['IN_PROGRESS', 'FINISHED']
