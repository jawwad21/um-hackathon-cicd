<script setup>
import { 
  LucideLayoutDashboard, 
  LucidePlusCircle, 
  LucideLibrary, 
  LucideHistory, 
  LucideSettings,
  LucideLogOut
} from 'lucide-vue-next'

const navItems = [
  { name: 'Orchestrator', icon: LucideLayoutDashboard, path: '/dashboard' },
  { name: 'New Curriculum', icon: LucidePlusCircle, path: '/create' },
  { name: 'Content Library', icon: LucideLibrary, path: '/library' },
  { name: 'Version History', icon: LucideHistory, path: '/history' },
]
</script>

<template>
  <div class="flex min-h-screen bg-brand-navy">
    <aside class="w-64 border-r border-white/5 bg-white/[0.01] backdrop-blur-xl flex flex-col fixed h-full z-30">
      <div class="p-8 flex items-center gap-3">
        <div class="w-8 h-8 bg-brand-emerald rounded-lg flex items-center justify-center">
          <LucidePlusCircle class="text-brand-navy" :size="20" />
        </div>
        <span class="text-xl font-black tracking-tighter">ILHAM<span class="text-brand-emerald">.ai</span></span>
      </div>

      <nav class="flex-1 px-4 space-y-2">
        <router-link 
          v-for="item in navItems" 
          :key="item.name"
          :to="item.path"
          class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all group hover:bg-white/5 text-gray-400 hover:text-brand-emerald"
          active-class="bg-brand-emerald/10 !text-brand-emerald border border-brand-emerald/20"
        >
          <component :is="item.icon" :size="20" />
          <span class="font-bold text-sm">{{ item.name }}</span>
        </router-link>
      </nav>

      <div class="p-6 border-t border-white/5">
        <button class="flex items-center gap-3 w-full px-4 py-3 text-gray-500 hover:text-red-400 transition-colors">
          <LucideLogOut :size="20" />
          <span class="font-bold text-sm">Logout</span>
        </button>
      </div>
    </aside>

    <main class="flex-1 ml-64 p-10 relative">
      <div class="max-w-6xl mx-auto">
        <RouterView />
      </div>
    </main>
  </div>
</template>