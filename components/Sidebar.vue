<template>
  <div class="sidebar">
    <el-menu
      class="sidebar-menu"
      router
      unique-opened
    >
      <div v-for="(group, index) in navConfig" :key="index" class="nav-group">
        <div class="nav-group__title">{{ group.groupName }}</div>
        <div class="nav-items">
          <el-menu-item
            v-for="item in group.items"
            :key="item.path"
            :index="item.path"
          >
            {{ item.title }}
          </el-menu-item>
        </div>
      </div>
    </el-menu>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  props: {
    navConfig: {
      type: Array,
      default: () => []
    }
  }
}
</script>

<style scoped>
.sidebar {
  padding: 1.5rem 0;
  height: 100%;
}

.sidebar-menu {
  background-color: #fff;
  border-right: none;
}

.nav-group {
  margin-bottom: 2rem;
}

.nav-group__title {
  padding: 0 1.5rem;
  font-size: 0.75rem;
  color: #9ca3af;
  font-weight: 700;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.nav-items {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* 重写Element UI菜单样式 */
.sidebar-menu .el-menu-item {
  font-size: 0.875rem;
  color: #4b5563;
  height: 2.5rem;
  line-height: 2.5rem;
  padding: 0 1.5rem;
  transition: color 0.2s ease, background-color 0.2s ease;
  text-decoration: none;
  border-right: 3px solid transparent;
}

.sidebar-menu .el-menu-item:hover {
  color: #409EFF;
  background-color: transparent;
}

.sidebar-menu .el-menu-item.is-active {
  color: #409EFF;
  background-color: #ecf5ff;
  font-weight: 600;
  border-right: 3px solid #409EFF;
}
</style>
