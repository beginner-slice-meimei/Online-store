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
// function getSubCategory(id) {
//   return httpInstance({
//     url: '/category/sub',
//     method: postMessage,
//     data
//   })
// }