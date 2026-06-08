<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TabBar from '@/components/TabBar.vue'
import { supabase } from '@/lib/supabase'
import { useUserStore } from '@/stores/user'
import { Coins, Gift, ShoppingBag, Store } from 'lucide-vue-next'

const userStore = useUserStore()
const products = ref<any[]>([])
const loading = ref(true)

const fetchProducts = async () => {
  try {
    loading.value = true
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('coin_cost', { ascending: true })
    
    if (error) throw error
    products.value = data || []
  } catch (err) {
    console.error('Error fetching products:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchProducts()
})

const handleExchange = async (product: any) => {
  if (!userStore.currentUser) return
  
  if (userStore.currentUser.coins_balance < product.coin_cost) {
    window.alert('金币不足，快去做任务赚取金币吧！')
    return
  }

  const confirmMsg = `确认消耗 ${product.coin_cost} 金币兑换【${product.name}】吗？`
  if (!window.confirm(confirmMsg)) return

  try {
    const newBalance = (userStore.currentUser?.coins_balance || 0) - product.coin_cost
    userStore.updateCoins(-product.coin_cost)

    await supabase
      .from('users')
      .update({ coins_balance: newBalance })
      .eq('id', userStore.currentUser?.id)

    await supabase
      .from('orders')
      .insert([
        {
          user_id: userStore.currentUser?.id,
          product_id: product.id,
          status: 'pending'
        }
      ])

    window.alert('兑换成功！请在个人中心查看订单状态。')
  } catch (err) {
    console.error('Exchange failed:', err)
    window.alert('兑换失败，请重试')
    userStore.updateCoins(product.coin_cost)
  }
}
</script>

<template>
  <div class="min-h-screen pb-20 px-4 pt-8">
    <!-- Header -->
    <div class="mb-6 flex flex-col items-center">
      <div class="w-16 h-16 bg-pink-400 border-4 border-slate-900 rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-2">
        <Store class="w-8 h-8 text-slate-900" />
      </div>
      <h1 class="text-3xl game-title text-slate-900">战利品商店</h1>
      <p class="text-slate-600 font-bold text-sm mt-1">使用金币兑换史诗级奖励</p>
    </div>

    <!-- Current Coins Card -->
    <div class="game-card bg-slate-900 p-4 flex items-center justify-between mb-6">
      <div class="flex items-center">
        <div class="w-12 h-12 bg-yellow-400 border-2 border-slate-900 rounded-full flex items-center justify-center mr-3 animate-pulse">
          <Coins class="w-7 h-7 text-slate-900" />
        </div>
        <div>
          <p class="text-[10px] font-black text-slate-400 uppercase">当前可用金币</p>
          <p class="text-2xl font-black text-yellow-400">{{ userStore.currentUser?.coins_balance || 0 }} G</p>
        </div>
      </div>
      <button class="bg-slate-700 text-white border-2 border-slate-600 text-xs font-black uppercase px-3 py-2 rounded-xl active:bg-slate-600">
        兑换记录
      </button>
    </div>

    <!-- 商品列表 -->
    <div>
      <div class="flex items-center mb-4">
        <Gift class="w-6 h-6 text-pink-500 mr-2" />
        <h2 class="game-title text-lg">史诗级战利品</h2>
      </div>

      <div v-if="loading" class="grid grid-cols-2 gap-4">
        <div v-for="i in 4" :key="i" class="game-card p-3 animate-pulse">
          <div class="h-24 bg-slate-200 rounded-lg w-full mb-3"></div>
          <div class="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
          <div class="h-4 bg-slate-200 rounded w-1/2"></div>
        </div>
      </div>
      
      <div v-else-if="products.length === 0" class="game-card bg-slate-100 p-8 text-center border-dashed flex flex-col items-center">
        <ShoppingBag class="w-12 h-12 mb-2 text-slate-300" />
        <p class="font-bold text-slate-400 uppercase">商店正在进货中...</p>
      </div>

      <div v-else class="grid grid-cols-2 gap-4">
        <div 
          v-for="product in products" 
          :key="product.id"
          class="game-card bg-white p-3 flex flex-col group relative"
        >
          <!-- Price Tag Badge -->
          <div class="absolute -top-2 -right-2 bg-yellow-400 border-2 border-slate-900 rounded-full px-2 py-1 z-10 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transform rotate-12">
            <span class="font-black text-slate-900 text-xs flex items-center">{{ product.coin_cost }} <Coins class="w-3 h-3 ml-0.5" /></span>
          </div>

          <div class="h-28 bg-slate-100 border-4 border-slate-900 rounded-xl w-full mb-3 flex items-center justify-center overflow-hidden">
            <img v-if="product.image_url" :src="product.image_url" :alt="product.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform" />
            <Gift v-else class="w-10 h-10 text-slate-300 group-hover:scale-110 transition-transform" />
          </div>
          
          <h3 class="text-xs font-black text-slate-900 uppercase line-clamp-2 flex-1 mb-3">{{ product.name }}</h3>
          
          <button 
            @click="handleExchange(product)"
            class="game-btn-primary w-full py-2 text-xs"
          >
            购买兑换
          </button>
        </div>
      </div>
    </div>
  </div>
  <TabBar />
</template>
