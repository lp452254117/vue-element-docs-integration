<template>
  <div class="doc-layout">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="header-container">
        <div class="logo" @click="$router.push('/')">
          <img src="https://element.eleme.io/favicon.ico" alt="Element" class="logo-img">
          <span class="logo-text">Vue Docs</span>
        </div>
        <div class="header-actions">
          <el-button size="small" plain @click="$router.push('/')">返回主应用</el-button>
        </div>
      </div>
    </header>

    <div class="main-container">
      <!-- 侧边栏导航 -->
      <div class="sidebar-container">
        <sidebar :nav-config="navConfig"></sidebar>
      </div>

      <!-- 内容区域 -->
      <div class="content-container">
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

.header-container {
  max-width: 1536px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 2rem;
}

.logo {
  cursor: pointer;
  display: flex;
  align-items: center;
}

.logo-img {
  width: 2rem;
  height: 2rem;
  margin-right: 0.75rem;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 700;
  color: #409EFF;
}

.header-actions {
  margin-left: auto;
}

.main-container {
  padding-top: 4rem;
  display: flex;
}

.sidebar-container {
  position: fixed;
  top: 4rem;
  bottom: 0;
  left: 0;
  width: 16rem;
  border-right: 1px solid #e5e7eb;
  overflow-y: auto;
  background-color: #fff;
  z-index: 10;
}

.content-container {
  margin-left: 16rem;
  flex: 1;
  padding: 2.5rem;
  min-height: 100vh;
  box-sizing: border-box;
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
