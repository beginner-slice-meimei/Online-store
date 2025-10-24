import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/Layout.js'

export const useCategoryStore = defineStore('category', () => {
  // 导航数据列表
  // state，导航列表数据
  const categoryList = ref([])

  // acton，获取数据的方法
  const getCategory = async () => {
    const res = await getCategoryAPI()
    categoryList.value = res.data.result
  }

  return {
    categoryList,
    getCategory
  }
})
