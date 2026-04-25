<script setup>
import { LucideUser, LucideMail, LucideBuilding, LucideArrowRight } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-6 py-12">
    <div class="glass-card w-full max-w-lg p-10 border-white/10">
      <div class="text-center mb-10">
        <h2 class="text-3xl font-black tracking-tight mb-2">Get Started</h2>
        <p class="text-gray-400">Join the ILHAM.ai Academic CI/CD Pipeline</p>
      </div>

      <form @submit.prevent class="grid grid-cols-1 gap-6">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-bold text-gray-400 mb-2">First Name</label>
            <input type="text" class="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-brand-emerald outline-none" />
          </div>
          <div>
            <label class="block text-sm font-bold text-gray-400 mb-2">Last Name</label>
            <input type="text" class="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-brand-emerald outline-none" />
          </div>
        </div>

        <div>
          <label class="block text-sm font-bold text-gray-400 mb-2">Institution</label>
          <div class="relative">
            <LucideBuilding class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="18" />
            <input type="text" placeholder="e.g. University of Malaya" class="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 focus:border-brand-emerald outline-none" />
          </div>
        </div>

        <div>
          <label class="block text-sm font-bold text-gray-400 mb-2">Email Address</label>
          <div class="relative">
            <LucideMail class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="18" />
            <input type="email" class="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 focus:border-brand-emerald outline-none" />
          </div>
        </div>

        <button class="w-full bg-brand-emerald text-brand-navy py-4 rounded-xl font-black flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all">
          Create Account <LucideArrowRight :size="18" />
        </button>
      </form>

      <p class="mt-8 text-center text-sm text-gray-500">
        Already have an account? <router-link to="/login" class="text-brand-emerald font-bold ml-1">Sign In</router-link>
      </p>
    </div>
  </div>
</template>