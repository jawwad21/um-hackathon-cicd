<script setup>
import { ref } from 'vue'
import { 
  LucideLibrary, 
  LucideSearch, 
  LucideFileText, 
  LucideCalendar, 
  LucideRefreshCw, 
  LucideLayers,
  LucideExternalLink
} from 'lucide-vue-next'

const searchQuery = ref('')

const curriculums = ref([
  { 
    id: 'CS3001', 
    name: 'Advanced AI Architectures', 
    level: 'Undergraduate (Year 3)', 
    version: '2.0.4', 
    lastSync: '2 hours ago',
    status: 'Synced',
    credits: 3
  },
  { 
    id: 'CS1002', 
    name: 'Introduction to Python', 
    level: 'Foundation', 
    version: '1.4.0', 
    lastSync: '3 days ago',
    status: 'Drift Detected',
    credits: 4
  },
  { 
    id: 'SE2005', 
    name: 'Software Engineering CI/CD', 
    level: 'Undergraduate (Year 2)', 
    version: '1.0.1', 
    lastSync: 'Just now',
    status: 'Synced',
    credits: 3
  }
])
</script>

<template>
  <div class="space-y-10 animate-in fade-in duration-700">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <h1 class="text-4xl font-black tracking-tight mb-2">Content <span class="text-brand-emerald">Library</span></h1>
        <p class="text-gray-400">Registry of all generated curriculums and their version states.</p>
      </div>
      
      <div class="relative w-full md:w-80">
        <LucideSearch class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="18" />
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search Registry..." 
          class="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:border-brand-emerald outline-none transition-all"
        />
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="glass-card p-4 border-white/5">
        <p class="text-[10px] font-black text-gray-500 uppercase mb-1">Total Assets</p>
        <p class="text-2xl font-black">12</p>
      </div>
      <div class="glass-card p-4 border-white/5">
        <p class="text-[10px] font-black text-gray-500 uppercase mb-1">Versions Tracked</p>
        <p class="text-2xl font-black text-brand-emerald">142</p>
      </div>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="item in curriculums" 
        :key="item.id" 
        class="glass-card p-6 flex flex-col group cursor-pointer hover:border-brand-emerald/40"
      >
        <div class="flex justify-between items-start mb-6">
          <div class="w-10 h-10 bg-brand-emerald/10 rounded-xl flex items-center justify-center text-brand-emerald">
            <LucideFileText :size="20" />
          </div>
          <div :class="[
            'px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest',
            item.status === 'Synced' ? 'bg-brand-emerald/10 text-brand-emerald' : 'bg-yellow-500/10 text-yellow-500 animate-pulse'
          ]">
            {{ item.status }}
          </div>
        </div>

        <h3 class="text-lg font-bold mb-1 group-hover:text-brand-emerald transition-colors">{{ item.name }}</h3>
        <p class="text-xs text-gray-500 font-mono mb-6">{{ item.id }} • {{ item.level }}</p>

        <div class="space-y-3 mb-8">
          <div class="flex items-center justify-between text-xs">
            <span class="text-gray-500 flex items-center gap-1.5"><LucideLayers :size="12" /> Version</span>
            <span class="font-bold text-gray-300">v{{ item.version }}</span>
          </div>
          <div class="flex items-center justify-between text-xs">
            <span class="text-gray-500 flex items-center gap-1.5"><LucideCalendar :size="12" /> Last Sync</span>
            <span class="font-bold text-gray-300">{{ item.lastSync }}</span>
          </div>
        </div>

        <div class="mt-auto flex gap-2">
          <button class="flex-1 bg-white/5 hover:bg-white/10 text-[11px] font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
            View JSON
          </button>
          <router-link 
            :to="{ name: 'compare' }" 
            class="flex-1 bg-brand-emerald/10 hover:bg-brand-emerald/20 text-brand-emerald text-[11px] font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Check Drift
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>