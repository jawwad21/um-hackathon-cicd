<script setup>
import { ref } from 'vue'
import { 
  LucideHistory, 
  LucideGitCommit, 
  LucideUser, 
  LucideBrainCircuit, 
  LucideSearch,
  LucideArrowLeft,
  LucideShieldCheck
} from 'lucide-vue-next'

const auditLogs = ref([
  {
    id: 1,
    event: 'Version 2.0.4 Published',
    description: 'Research update merged for Week 4: Large Language Models.',
    user: 'GLM Orchestrator',
    date: 'Today, 10:45 AM',
    type: 'system',
    icon: LucideShieldCheck
  },
  {
    id: 2,
    event: 'Manual Intervention',
    description: 'Clarification provided for Week 12 assessment weightage.',
    user: 'Dr. Lecturer (User)',
    date: 'Yesterday, 04:20 PM',
    type: 'user',
    icon: LucideUser
  },
  {
    id: 3,
    event: 'Research Drift Identified',
    description: 'Research Agent detected 84% mismatch in transformer architectures.',
    user: 'Research Agent',
    date: 'Oct 24, 2026',
    type: 'agent',
    icon: LucideSearch
  },
  {
    id: 4,
    event: 'Initial Commit',
    description: 'Curriculum initialized via raw text parser.',
    user: 'Intent Agent',
    date: 'Oct 20, 2026',
    type: 'system',
    icon: LucideGitCommit
  }
])
</script>

<template>
  <div class="space-y-10 animate-in fade-in duration-700">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="text-4xl font-black tracking-tight mb-2">Audit <span class="text-brand-emerald">Trail</span></h1>
        <p class="text-gray-400">Immutable history of agent reasoning and human-in-the-loop edits.</p>
      </div>
      <div class="text-xs font-mono text-gray-500 bg-white/5 px-4 py-2 rounded-lg border border-white/5">
        LOG_INTEGRITY: <span class="text-brand-emerald">VERIFIED</span>
      </div>
    </div>

    <div class="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
      
      <div v-for="(log, i) in auditLogs" :key="log.id" class="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
        
        <div class="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-brand-navy text-gray-400 group-hover:border-brand-emerald/50 group-hover:text-brand-emerald transition-all duration-500 z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
          <component :is="log.icon" :size="18" />
        </div>

        <div class="w-[calc(100%-4rem)] md:w-[45%] glass-card p-6 border-white/5">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-black text-lg">{{ log.event }}</h3>
            <time class="text-[10px] font-mono text-gray-500 uppercase">{{ log.date }}</time>
          </div>
          <p class="text-sm text-gray-400 mb-4 leading-relaxed">{{ log.description }}</p>
          <div class="flex items-center gap-2">
            <div class="w-5 h-5 rounded-full bg-brand-emerald/10 flex items-center justify-center">
              <LucideUser v-if="log.type === 'user'" :size="12" class="text-brand-emerald" />
              <LucideBrainCircuit v-else :size="12" class="text-brand-emerald" />
            </div>
            <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Actor: {{ log.user }}</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>