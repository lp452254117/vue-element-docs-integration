<template>
  <div class="sidebar py-6">
    <div v-for="(group, index) in navConfig" :key="index" class="nav-group mb-8">
      <div class="nav-group__title px-6 text-xs text-gray-400 font-bold mb-3 uppercase tracking-wider">{{ group.groupName }}</div>
      <ul class="nav-items">
        <li v-for="item in group.items" :key="item.path" class="nav-item">
          <router-link 
            :to="item.path"
            class="nav-link block px-6 py-3 text-sm text-gray-600 hover:text-primary transition-colors duration-200"
            active-class="active-link"
          >
            {{ item.title }}
          </router-link>
        </li>
      </ul>
    </div>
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
.active-link {
  color: #409EFF;
  background-color: #ecf5ff;
  font-weight: 600;
  border-right: 3px solid #409EFF;
}
</style>
