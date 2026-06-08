<script setup lang="ts">
import { Home, MessageSquareHeart, CheckSquare, Store, User } from 'lucide-vue-next'
import { useRoute, useRouter } from 'vue-router'

const navItems = [
  { name: '首页', path: '/home', icon: Home },
  { name: '广场', path: '/interaction', icon: MessageSquareHeart },
  { name: '任务', path: '/task/list', icon: CheckSquare },
  { name: '商城', path: '/mall', icon: Store },
  { name: '我的', path: '/profile', icon: User },
]

const route = useRoute()
const router = useRouter()

const navigateTo = (path: string) => {
  if (path !== route.path) router.push(path)
}
</script>

<template>
  <div class="fixed bottom-4 left-4 right-4 z-50 pointer-events-none">
    <nav class="game-card !rounded-full py-2 px-4 flex justify-around items-center bg-white pointer-events-auto">
      <button
        v-for="item in navItems"
        :key="item.path"
        @click="navigateTo(item.path)"
        class="relative flex flex-col items-center justify-center p-2 rounded-xl transition-all active:scale-90 bg-transparent border-0"
      >
        <!-- 选中时的背景高亮 -->
        <div v-if="route.path === item.path" class="absolute inset-0 bg-yellow-300 border-2 border-slate-900 rounded-xl -z-10 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"></div>
        
        <Home v-if="item.name === '首页'" class="w-6 h-6 transition-transform" :class="route.path === item.path ? 'text-slate-900 stroke-[3px] -translate-y-0.5' : 'text-slate-500 stroke-2'" />
        <MessageSquareHeart v-if="item.name === '广场'" class="w-6 h-6 transition-transform" :class="route.path === item.path ? 'text-slate-900 stroke-[3px] -translate-y-0.5' : 'text-slate-500 stroke-2'" />
        <CheckSquare v-if="item.name === '任务'" class="w-6 h-6 transition-transform" :class="route.path === item.path ? 'text-slate-900 stroke-[3px] -translate-y-0.5' : 'text-slate-500 stroke-2'" />
        <Store v-if="item.name === '商城'" class="w-6 h-6 transition-transform" :class="route.path === item.path ? 'text-slate-900 stroke-[3px] -translate-y-0.5' : 'text-slate-500 stroke-2'" />
        <User v-if="item.name === '我的'" class="w-6 h-6 transition-transform" :class="route.path === item.path ? 'text-slate-900 stroke-[3px] -translate-y-0.5' : 'text-slate-500 stroke-2'" />
        
        <span 
          class="text-[10px] font-black mt-1"
          :class="route.path === item.path ? 'text-slate-900' : 'text-slate-500'"
        >{{ item.name }}</span>
      </button>
    </nav>
  </div>
</template>
