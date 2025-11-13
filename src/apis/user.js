// 封装所有和用户相关的接口

import httpInstance from '@/utils/http'

export function getLoginAPI({account,password}){
  return httpInstance({
    url:'/login',
    method:'POST',
    data:{
      account,
      password
    }
  })
}