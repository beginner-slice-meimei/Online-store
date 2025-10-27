import httpInstance from '@/utils/http'

// 发送get请求
export function getCategoryAPI() {
  return httpInstance({
    url: 'home/category/head'
  })
}

