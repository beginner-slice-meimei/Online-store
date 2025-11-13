<script setup>
import { useUserStore } from '@/stores/user';
import { ElPopconfirm } from 'element-plus';
import { useRouter } from 'vue-router';

const userStore = useUserStore()
const router = useRouter()
const confirm = ()=>{
  console.log("用户退出登录了");
  // 退出登录逻辑
  // 1.清除当前用户信息(PiniaStore)
  const userStore = useUserStore()
  userStore.clearuserInfo()
  // 2.退回到登录页
  router.replace('/login')
}
</script>

<template>
<div class="balck-nav">
  <div class="container">
    <ul>
      <!-- 多态模板渲染 -->

      <!-- 多模板适配：未登录时显示请先登录模板，登录时显示具体用户信息模板：是否有token -->
      useUserStore.
      <template v-if="userStore.userInfo.token">
      <li><a href=""><i class="iconfont icon-user"></i>{{userStore.userInfo.account}}</a></li>
      <li>
        <!-- 弹出确认框 -->
         <el-popconfirm @confirm = "confirm" title="确认退出吗？" confirm-button-text="确认" cancel-button-text="取消">
          <!-- 插槽 -->
          <template #reference>
            <a href="javascript:;">退出登录</a>
          </template>
         </el-popconfirm> 
      </li>
      <li><a href="">我的订单</a></li>
      <li><a href="">会员中心</a></li>
      </template>
      <template v-else>
        <!-- 绑定点击事件，跳转到登录页 -->
        <li>
          <RouterLink to = "/login">请先登录</RouterLink>
        </li>
        <li><a href="javascript:;">帮助中心</a></li>
        <li><a href="javascript:;">关于我们</a></li>
      </template>
    </ul>
  </div>
</div>
</template>



<style scoped lang="scss">
  .balck-nav{
    background-color: #333;
    ul{
      display: flex;
      height: 53px;
      justify-content: flex-end;
      align-items: center;
      li{
        a{
          padding: 0 15px;
          color: #cdcdcd;
          line-height: 1;
          display: inline-block;
          i{
            font-size: 14px;
            margin-right: 2px;
          }
          &:hover {
            color: $xtxColor;
          }
        }
        // 除了当前li之后的所有同级元素
        ~li {
          a{
            border-left: 2px solid #666;
          }
        }
      }
      
    }
  }

</style>