import { createRouter, createWebHistory } from 'vue-router'

// --- Public & Auth Views ---
import LandingView from '../views/LandingView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'

// --- Layouts ---
import DashboardLayout from '../layouts/DashboardLayout.vue'

// --- Dashboard & Milestone Views ---
import OrchestratorView from '../views/Orchestrator.vue'      // Task 2.1
import CreateCurriculum from '../views/CreateCurriculum.vue'  // Task 1.1 & 1.3
import ProcessingProgress from '../views/ProcessingProgress.vue' // Task 1.2
import VersionCompare from '../views/VersionCompare.vue'      // Task 3.1
import ContentLibrary from '../views/ContentLibrary.vue'      // Task 3.2
import VersionHistory from '../views/VersionHistory.vue'      // Task 3.3

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: LandingView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView
    },
    {
      /**
       * Main System Shell (Architecture Shell)
       * All CI/CD features are nested here to ensure the 
       * DashboardLayout (Sidebar/Nav) is persistent.
       */
      path: '/app',
      component: DashboardLayout,
      children: [
        {
          /**
           * Milestone 2: GLM Orchestrator Dashboard
           * The "Brain" of the system showing live agent reasoning.
           */
          path: 'dashboard',
          name: 'dashboard',
          component: OrchestratorView
        },
        {
          /**
           * Milestone 1: Input Processing Layer
           * The "Parser/Extractor" UI for raw data and constraints.
           */
          path: 'create',
          name: 'create',
          component: CreateCurriculum
        },
        {
          /**
           * Task 1.2: Orchestrator Handoff
           * The transition stepper from Input to Reasoning.
           */
          path: 'processing',
          name: 'processing',
          component: ProcessingProgress
        },
        {
          /**
           * Task 3.1: Version Comparison View
           * The "Pull Request" UI for research drift updates.
           */
          path: 'compare',
          name: 'compare',
          component: VersionCompare
        },
        {
          /**
           * Task 3.2: Content Library (Registry)
           * Where the "Stateful workflow engine" stores generated content.
           */
          path: 'library',
          name: 'library',
          component: ContentLibrary
        },
        {
          /**
           * Task 3.3: Audit Trail (History)
           * Immutable timeline of agent decisions and human edits.
           */
          path: 'history',
          name: 'history',
          component: VersionHistory
        }
      ]
    },
    /**
     * Error Handling: Redirect unknown paths back to landing.
     * Prevents the user from hitting a dead end in the SPA.
     */
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    // Mimics a fresh page load for a more "Mindblowing" smooth entrance
    return savedPosition || { top: 0 }
  }
})

export default router