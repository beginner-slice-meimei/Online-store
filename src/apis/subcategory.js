import httpInstance from "@/utils/http"

// 二级分类面包屑导航数据

/**
 * @description: 获取二级分类列表数据
 * @param {*} id 分类id 
 * @return {*}
 */

export const getCategoryFilterAPI = (id) => {
  return httpInstance({
    url: '/category/sub/filter',
    params: {
      id
    }
  })
}


// 二级分类商品列表数据

/**
 * @description: 获取导航数据
 * @data { 
     categoryId: 1005000 ,
     page: 1,
     pageSize: 20,
     sortField: 'publishTime' | 'orderNum' | 'evaluateNum'
   } 
 * @return {*}
 */
export function getSubCategoryAPI(data) {
  return httpInstance({
    url: '/category/goods/temporary',
    method: 'POST',
    data
  })
} 