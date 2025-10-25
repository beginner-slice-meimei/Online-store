// 引入axios实例
import httpInstance from "@/utils/http";

// Banner接口函数
export function getBannerAPI() {
  return httpInstance({
    url: '/home/banner'
  })
}

