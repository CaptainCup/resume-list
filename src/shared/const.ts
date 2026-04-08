export const branches = ['Frontend', 'Backend']

export const skills = {
  language: {
    label: 'Языки программирования',
    content: ['JavaScript', 'TypeScript', 'NodeJS'],
  },
  frontend: {
    label: 'Frontend',
    content: [
      'React',
      'React-Router',
      'ANT Design',
      'MUI',
      'CSS3',
      'SCSS',
      'SASS',
      'Less',
      'Bootstrap',
      'BEM',
      'CSS-modules',
      'HTML',
    ],
  },
  stateManagement: {
    label: 'State-менеджмент',
    content: ['Redux', 'Redux-toolkit', 'RTK Query', 'Redux-Thunk', 'React Query', 'Zustand'],
  },
  apiAndNetwork: {
    label: 'API и сетевые технологии',
    content: ['REST', 'REST API', 'WebSockets', 'Axios'],
  },
  tools: {
    label: 'Инструменты разработки',
    content: [
      'Webpack',
      'module federation',
      'ESLint',
      'Prettier',
      'Jest',
      'React Testing Library',
      'StoryBook',
      'Figma',
      'BackstopJS',
      'Playwright',
    ],
  },
}

export const allSkillBranches = Object.entries(skills).map(([value, { label }]) => ({
  label,
  value,
}))

export const allSkills = Object.values(skills)
  .map(({ content }) => content)
  .flat()

export enum ROUTE_NAMES {
  EMPLOYEE_VIEW = 'employee-view',
  EMPLOYEE_EDIT = 'employee-edit',
  EMPLOYEE_LIST = 'employee-list',
  EMPLOYEE_CREATE = 'employee-create',
  PROJECT_VIEW = 'project-view',
  PROJECT_EDIT = 'project-edit',
  PROJECT_LIST = 'project-list',
  PROJECT_CREATE = 'project-create',
}

export enum ROLE_IN_PROJECT {
  FRONTEND_DEV = 'FRONTEND_DEV',
  FRONTEND_LEAD = 'FRONTEND_LEAD',
  BACKEND_DEV = 'BACKEND_DEV',
  BACKEND_LEAD = 'BACKEND_LEAD',
  TEST = 'TEST',
  DESIGNER = 'DESIGNER',
  PROJECT_RULER = 'PROJECT_RULER',
  ANALYST = 'ANALYST',
}

export const ROLE_IN_PROJECT_LABEL = {
  [ROLE_IN_PROJECT.FRONTEND_DEV]: 'Frontend-разработчик',
  [ROLE_IN_PROJECT.FRONTEND_LEAD]: 'Lead Frontend-разработчик',
  [ROLE_IN_PROJECT.BACKEND_DEV]: 'Backend-разработчик',
  [ROLE_IN_PROJECT.BACKEND_LEAD]: 'Lead Backend-разработчик',
  [ROLE_IN_PROJECT.TEST]: 'Тестировщик',
  [ROLE_IN_PROJECT.DESIGNER]: 'Дизайнер',
  [ROLE_IN_PROJECT.PROJECT_RULER]: 'Руководитель проекта',
  [ROLE_IN_PROJECT.ANALYST]: 'Аналитик',
}
