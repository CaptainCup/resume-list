export const mockEmployeeData = {
  id: '2',
  firstName: 'Иван',
  lastName: 'Иванов',
  branch: 'Frontend',
  commonInfo: [
    {
      label: 'Английский язык',
      value: 'B2 - Средне-продвинутый',
    },
    {
      label: 'Образование',
      value: 'Высшее (Крутой университет)',
    },
    {
      label: 'Часовой пояс',
      value: 'МСК+5',
    },
  ],
  professionalSkills: [
    'Более 5 лет в сфере коммерческой разработки',
    'Проектирование и разработка приложений «с нуля»',
    'Реализация масштабируемой архитектуры',
    'Проведение Code Review, менторинг',
    'Планирование и декомпозиция задач, принятие технических решений, оценка трудоемкости проектов, грумминги',
    'Работа с адаптивной версткой, исследование проблем с производительностью, оптимизация',
    'Умение осваивать новые технологии в сжатые сроки',
    'Опыт общения с клиентами и технической поддержкой',
  ],
  softwareSkills: [
    {
      group: 'language',
      content: ['JavaScript', 'TypeScript', 'Node.js'],
    },
    {
      group: 'frontend',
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
        'HTML5',
      ],
    },
    {
      group: 'stateManagement',
      content: ['Redux', 'Redux-toolkit', 'RTK Query', 'Redux-Thunk', 'React Query', 'Zustand'],
    },
    {
      group: 'apiAndNetwork',
      content: ['REST', 'REST API', 'WebSockets', 'Axios'],
    },
    {
      group: 'tools',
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
  ],
  projects: [
    {
      id: '1',
      name: 'Проект 1',
      workPeriod: {
        start: '2024-10-12',
        end: '2026-01-23',
      },
      description:
        'Модуль позволяет автоматизировать работу проектных команд, содержит внутри себя инструменты для поддержки принятия решений на каждом этапе жизненного цикла проекта. Модуль разработан на базе Low-code платформы Заказчика. Для реализации поставленных задач требовалась доработка текущих и разработка новых компонентов для дальнейшего использования их в бизнес - логике.',
      team: [
        {
          label: 'Frontend',
          value: 3,
        },
        {
          label: 'Backend',
          value: 2,
        },
        {
          label: 'QA',
          value: 1,
        },
        {
          label: 'Аналитика',
          value: 2,
        },
      ],
      role: 'Frontend-разработчик',
      tasks: [
        'Добавление и изменение функционала по работе с диаграммой в библиотеке DHTMLX Gantt',
        'Ведение разработки по принципам Feature-sliced design',
        'Разработка сложных динамических форм',
        'Добавление юнит-тестов и скриншотных тестов для разрабатываемой функциональности',
        'Участие в рефакторинге старого проекта',
      ],
      results: [
        'Полное устранение технического долга и отложенных задач по проектам',
        'Значительное снижение количества обнаруженных дефектов на стороне команды тестировщиков заказчика и клиентов заказчика',
        'Значительное снижение количества замечаний со стороны команды разработчиков заказчика по итогам прохождения Code Review',
        'Значительное ускорение скорости релиза новой функциональности',
      ],
      stack: [
        'React',
        'TypeScript',
        'Redux Toolkit',
        'Feature-sliced design',
        'AntD',
        'DHTMLX Gantt',
        'LESS',
        'React Testing Library',
        'Jest',
        'BackstopJS',
      ],
    },
  ],
}
