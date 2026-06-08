<script setup lang="ts">
import TabBar from '@/components/TabBar.vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { User, LogOut, ChevronRight, Award, Clock, HelpCircle } from 'lucide-vue-next'

const userStore = useUserStore()
const router = useRouter()

const handleLogout = () => {
  if (!window.confirm('确认退出登录吗？')) return
  userStore.logout()
  router.replace('/login')
}

const menuItems = [
  { title: '我的任务记录', icon: Clock, path: '/task/list' },
  { title: '我的兑换订单', icon: Award, path: '/mall' },
  { title: '常见问题与帮助', icon: HelpCircle, path: '#' }
]
</script>

<template>
  <div class="min-h-screen pb-20 px-4 pt-8">
    <!-- Header/User Info -->
    <div class="game-card bg-indigo-500 p-6 flex flex-col items-center justify-center relative mt-8 mb-6">
      <!-- 玩家头像浮动在卡片顶部 -->
      <div class="absolute -top-10 w-24 h-24 bg-yellow-400 rounded-full border-4 border-slate-900 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] z-10">
        <span class="text-4xl font-black text-slate-900">{{ userStore.currentUser?.name?.charAt(0) }}</span>
      </div>
      
      <div class="mt-12 text-center">
        <div class="game-badge bg-white text-slate-900 inline-block mb-2">LV. 1 新手</div>
        <h1 class="text-2xl game-title text-white mb-1" style="-webkit-text-stroke: 1px #0f172a;">{{ userStore.currentUser?.name }}</h1>
        <p class="text-indigo-100 font-bold text-xs uppercase tracking-wider">工号: {{ userStore.currentUser?.employee_id }}</p>
        <p class="text-indigo-200 font-bold text-xs uppercase tracking-wider mt-1">{{ userStore.currentUser?.department || '未分配部门' }}</p>
      </div>
    </div>

    <!-- 资产统计 -->
    <div class="grid grid-cols-2 gap-4 mb-6">
      <div class="game-card bg-yellow-300 p-4 flex flex-col items-center justify-center active:scale-95 transition-transform">
        <p class="text-[10px] font-black text-slate-700 uppercase mb-1">可用金币</p>
        <p class="text-3xl font-black text-slate-900">{{ userStore.currentUser?.coins_balance || 0 }}</p>
      </div>
      <div class="game-card bg-cyan-300 p-4 flex flex-col items-center justify-center active:scale-95 transition-transform">
        <p class="text-[10px] font-black text-slate-700 uppercase mb-1">累计金币</p>
        <p class="text-3xl font-black text-slate-900">{{ userStore.currentUser?.total_coins || 0 }}</p>
      </div>
    </div>

    <!-- 菜单列表 -->
    <div class="game-card bg-white p-2 mb-6">
      <div 
        v-for="(item, index) in menuItems" 
        :key="index"
        class="flex items-center justify-between p-4 border-b-4 border-slate-100 last:border-0 active:bg-slate-100 transition-colors rounded-xl"
      >
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-slate-100 border-2 border-slate-900 rounded-lg flex items-center justify-center">
            <Clock v-if="item.title === '我的任务记录'" class="w-5 h-5 text-slate-900 stroke-[3px]" />
            <Award v-else-if="item.title === '我的兑换订单'" class="w-5 h-5 text-slate-900 stroke-[3px]" />
            <HelpCircle v-else class="w-5 h-5 text-slate-900 stroke-[3px]" />
          </div>
          <span class="text-slate-900 text-sm font-black uppercase">{{ item.title }}</span>
        </div>
        <ChevronRight class="w-6 h-6 text-slate-400 stroke-[3px]" />
      </div>
    </div>

    <!-- 退出登录 -->
    <button 
      @click="handleLogout" 
      class="game-card bg-pink-400 w-full py-4 flex justify-center items-center active:translate-y-1 active:shadow-none transition-all"
    >
      <LogOut class="w-6 h-6 mr-2 text-slate-900 stroke-[3px]" /> 
      <span class="font-black text-slate-900 uppercase tracking-widest text-lg">退出登录</span>
    </button>
  </div>
  <TabBar />
</template>
