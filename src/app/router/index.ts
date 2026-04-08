import { createRouter, createWebHistory } from 'vue-router'
import { ROUTE_NAMES } from '@/shared/const'
import EmployeeListPage from '@/pages/employee/EmployeeListPage/EmployeeListPage.vue'
import EmployeeViewPage from '@/pages/employee/EmployeeViewPage/EmployeeViewPage.vue'
import EmployeeEditPage from '@/pages/employee/EmployeeEditPage/EmployeeEditPage.vue'
import ProjectListPage from '@/pages/project/ProjectListPage/ProjectListPage.vue'
import ProjectViewPage from '@/pages/project/ProjectViewPage/ProjectViewPage.vue'
import ProjectEditPage from '@/pages/project/ProjectEditPage/ProjectEditPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/resumes',
      name: ROUTE_NAMES.EMPLOYEE_LIST,
      component: EmployeeListPage,
    },
    {
      path: '/resumes/:resumeId',
      name: ROUTE_NAMES.EMPLOYEE_VIEW,
      component: EmployeeViewPage,
    },
    {
      path: '/resumes/:resumeId/edit',
      name: ROUTE_NAMES.EMPLOYEE_EDIT,
      component: EmployeeEditPage,
    },
    {
      path: '/resumes/create',
      name: ROUTE_NAMES.EMPLOYEE_CREATE,
      component: EmployeeEditPage,
    },
    {
      path: '/projects',
      name: ROUTE_NAMES.PROJECT_LIST,
      component: ProjectListPage,
    },
    {
      path: '/projects/:projectId',
      name: ROUTE_NAMES.PROJECT_VIEW,
      component: ProjectViewPage,
    },
    {
      path: '/projects/:projectId/edit',
      name: ROUTE_NAMES.PROJECT_EDIT,
      component: ProjectEditPage,
    },
    {
      path: '/projects/create',
      name: ROUTE_NAMES.PROJECT_CREATE,
      component: ProjectEditPage,
    },
  ],
})

router.beforeEach((to) => {
  if (to.path === '/') {
    return { name: ROUTE_NAMES.EMPLOYEE_LIST }
  }
})

export default router
