// 引入axios实例
import httpInstance from "@/utils/http";

// Banner接口函数
export function getBannerAPI() {
  return httpInstance({
    url: '/home/banner'
  })
}

//获取新鲜好物接口函数
export function findNewAPI() {
  return httpInstance({
    url: '/home/new'
  })
}

//获取人气推荐接口函数
export function getHotAPI() {
  return httpInstance({
    url: '/home/hot'
  })
}

// 获取产品接口函数
export function getGoodsAPI() {
  return httpInstance({
    url: '/home/goods'
  })
}