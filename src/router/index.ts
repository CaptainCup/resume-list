import { createRouter, createWebHistory } from 'vue-router'
import ResumeListView from '@/views/ResumeListView.vue'
import ResumeView from '@/views/ResumeView.vue'
import ResumeEditView from '@/views/ResumeEditView.vue'
import ProjectListView from '@/views/ProjectListView.vue'
import ProjectView from '@/views/ProjectView.vue'
import { ROUTE_NAMES } from '@/shared/const'
import ProjectEditView from '@/views/ProjectEditView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/resumes',
      name: ROUTE_NAMES.RESUME_LIST,
      component: ResumeListView,
    },
    {
      path: '/resumes/:resumeId',
      name: ROUTE_NAMES.RESUME_VIEW,
      component: ResumeView,
    },
    {
      path: '/resumes/:resumeId/edit',
      name: ROUTE_NAMES.RESUME_EDIT,
      component: ResumeEditView,
    },
    {
      path: '/resumes/create',
      name: ROUTE_NAMES.RESUME_CREATE,
      component: ResumeEditView,
    },
    {
      path: '/projects',
      name: ROUTE_NAMES.PROJECT_LIST,
      component: ProjectListView,
    },
    {
      path: '/projects/:projectId',
      name: ROUTE_NAMES.PROJECT_VIEW,
      component: ProjectView,
    },
    {
      path: '/projects/:projectId/edit',
      name: ROUTE_NAMES.PROJECT_EDIT,
      component: ProjectEditView,
    },
    {
      path: '/projects/create',
      name: ROUTE_NAMES.PROJECT_CREATE,
      component: ProjectEditView,
    },
  ],
})

router.beforeEach((to) => {
  if (to.path === '/') {
    return { name: ROUTE_NAMES.RESUME_LIST }
  }
})

export default router
