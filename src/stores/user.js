// Pinia管理用户数据
import { getLoginAPI } from "@/apis/user";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserStore = defineStore('user', () => {
  // 1.定义管理用户数据的state
  const userInfo = ref({})

  // 2.定义获取用户数据的方法
  const getuserInfo = async ({ account, password }) => {
    const res = await getLoginAPI({ account, password })
    userInfo.value = res.data.result
  }

  // 定义清除用户数据的方法
  const clearuserInfo = () => {
    userInfo.value = {}
  }
  // 3.以对象的格式把state和acction return出去
  return {
    userInfo,
    getuserInfo,
    clearuserInfo
  }

}, {
  persist: true   //pinia持久化插件添加配置项
})
