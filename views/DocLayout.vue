<template>
  <div class="doc-layout">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="container flex items-center h-full px-8">
        <div class="logo cursor-pointer flex items-center" @click="$router.push('/')">
          <img src="https://element.eleme.io/favicon.ico" alt="Element" class="w-8 h-8 mr-3">
          <span class="text-xl font-bold text-primary">Vue Docs</span>
        </div>
        <div class="ml-auto">
          <el-button size="small" plain @click="$router.push('/')">返回主应用</el-button>
        </div>
      </div>
    </header>

    <div class="main-container pt-16 flex">
      <!-- 侧边栏导航 -->
      <div class="sidebar-container fixed top-16 bottom-0 left-0 w-64 border-r border-gray-200 overflow-y-auto bg-white z-10 custom-scrollbar">
        <sidebar :nav-config="navConfig"></sidebar>
      </div>

      <!-- 内容区域 -->
      <div class="content-container ml-64 flex-1 p-10 min-h-screen box-border">
        <transition name="el-fade-in-linear" mode="out-in">
          <router-view></router-view>
        </transition>
      </div>
    </div>
  </div>
</template>

<script>
import Sidebar from '../components/Sidebar.vue'

export default {
  name: 'DocLayout',
  components: {
    Sidebar
  },
  data() {
    return {
      navConfig: [
        {
          groupName: "开发指南",
          items: [
            { title: "Installation 安装", path: "/doc/installation" }
          ]
        },
        {
          groupName: "基础组件",
          items: [
            { title: "Button 按钮", path: "/doc/button" },
            { title: "Input 输入框", path: "/doc/input" }
          ]
        }
      ]
    }
  }
}
</script>

<style scoped>
.header {
  height: 64px;
  background-color: #fff;
  color: #333;
  top: 0;
  left: 0;
  width: 100%;
  border-bottom: 1px solid #dcdfe6;
  position: fixed;
  z-index: 100;
  box-shadow: 0 2px 8px #f0f1f2;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #e4e7ed;
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background-color: #fff;
}
</style>
