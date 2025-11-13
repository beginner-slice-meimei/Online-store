//axios基础封装
import axios from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore } from '@/stores/user'
import router from '@/router'

//创建axios实例
//根url（接口基地址）
//超时时间
const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 5000
})

//请求拦截器
//响应拦截器
// 添加请求拦截器
httpInstance.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么

  //**在请求拦截器携带Token(多个接口中需要token才能获取数据) */
  // 1.从pinia中获取token
  const userStore = useUserStore()
  const token = userStore.userInfo.token
  // 2.按照后端要求拼接
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config;
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error);
});

// 添加响应拦截器
httpInstance.interceptors.response.use(function (response) {

  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么
  return response;
}, function (error) {
  const userStore = useUserStore()
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  // 统一错误提示
  ElMessage({
    type: 'warning',
    message: error.response.data.message
  })

  //401 token失效错误处理

  if (error.response.status === 401) {
    userStore.clearuserInfo()
    router.push('/login')
  }
  return Promise.reject(error);
});

// 导出
export default httpInstance