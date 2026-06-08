<script setup lang="ts">
import TabBar from '@/components/TabBar.vue'
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabase'
import { Heart, MessageCircle, Share2, Plus, Coins } from 'lucide-vue-next'

const praises = ref<any[]>([])
const loading = ref(true)

const fetchPraises = async () => {
  try {
    loading.value = true
    // In a real app we would join with users table to get names
    // For demo, we just fetch praises
    const { data, error } = await supabase
      .from('praises')
      .select(`
        id,
        content,
        coins_awarded,
        created_at,
        from_user:users!from_user_id(name),
        to_user:users!to_user_id(name)
      `)
      .order('created_at', { ascending: false })
      .limit(10)
    
    if (error) throw error
    praises.value = data || []
  } catch (err) {
    console.error('Error fetching praises:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchPraises()
})

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
}
</script>

<template>
  <div class="min-h-screen pb-20 px-4 pt-8">
    <!-- Header -->
    <div class="mb-4 flex flex-col items-center">
      <h1 class="text-3xl game-title text-slate-900 mb-1" style="-webkit-text-stroke: 1px #0f172a;">世界频道</h1>
      <p class="text-slate-600 font-bold text-xs uppercase">交流大厅与动态</p>
    </div>

    <!-- Tabs -->
    <div class="flex space-x-2 mb-6">
      <button class="flex-1 border-4 border-slate-900 bg-yellow-400 text-slate-900 font-black py-2 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] uppercase">
        表扬墙
      </button>
      <button class="flex-1 border-4 border-slate-900 bg-white text-slate-900 font-black py-2 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] uppercase active:translate-y-0.5 active:shadow-none transition-all">
        最新动态
      </button>
    </div>

    <!-- 夸赞列表 -->
    <div class="space-y-4">
      <div v-if="loading" class="text-center py-10">
        <div class="animate-spin rounded-full h-12 w-12 border-b-4 border-slate-900 mx-auto"></div>
      </div>
      
      <div v-else-if="praises.length === 0" class="game-card bg-slate-100 p-8 text-center border-dashed">
        <p class="font-bold text-slate-400 uppercase">大厅静悄悄的...</p>
      </div>

      <div 
        v-else
        v-for="praise in praises" 
        :key="praise.id"
        class="game-card bg-white p-4 relative"
      >
        <div class="flex items-start">
          <div class="w-12 h-12 bg-indigo-500 border-2 border-slate-900 rounded-lg flex flex-shrink-0 items-center justify-center text-white font-black text-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transform -rotate-3 z-10">
            {{ praise.from_user?.name?.charAt(0) || '?' }}
          </div>
          
          <div class="ml-3 flex-1 bg-slate-100 border-2 border-slate-900 rounded-xl p-3 relative shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <!-- 气泡小尾巴 -->
            <div class="absolute w-3 h-3 bg-slate-100 border-l-2 border-b-2 border-slate-900 rotate-45 -left-[7px] top-4"></div>
            
            <div class="flex justify-between items-start mb-2">
              <div>
                <p class="text-xs font-black text-slate-900 uppercase">{{ praise.from_user?.name || '匿名' }}</p>
                <p class="text-[10px] text-slate-500 font-bold">{{ formatDate(praise.created_at) }}</p>
              </div>
              <div class="game-badge bg-yellow-400 text-slate-900 flex items-center">
                +{{ praise.coins_awarded }} <Coins class="w-3 h-3 ml-0.5" />
              </div>
            </div>

            <p class="text-sm font-bold text-slate-700 leading-snug">
              <span class="text-indigo-600 font-black uppercase">@{{ praise.to_user?.name || '某人' }}</span>
              {{ praise.content }}
            </p>
          </div>
        </div>

        <div class="mt-3 flex justify-end space-x-3 text-slate-500">
          <button class="flex items-center space-x-1 hover:text-pink-500 transition active:scale-90">
            <Heart class="w-5 h-5 stroke-[2.5px]" />
          </button>
          <button class="flex items-center space-x-1 hover:text-indigo-500 transition active:scale-90">
            <MessageCircle class="w-5 h-5 stroke-[2.5px]" />
          </button>
        </div>
      </div>
    </div>

    <!-- 悬浮发帖按钮 -->
    <button class="fixed right-6 bottom-24 w-16 h-16 bg-yellow-400 border-4 border-slate-900 rounded-full shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center text-slate-900 hover:bg-yellow-300 active:translate-y-1 active:shadow-none transition-all z-20">
      <Plus class="w-8 h-8 stroke-[3px]" />
    </button>
  </div>
  <TabBar />
</template>
