// 引入 Vue 和 Vue Router
import Vue from 'vue'
import VueRouter from 'vue-router'
import router from './router'
import App from './App.vue'
// 引入 Element UI
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

// 注册 Vue Router 和 Element UI
Vue.use(VueRouter)
Vue.use(ElementUI)

// 初始化 Vue 实例
new Vue({
  el: '#app',
  router,
  render: h => h(App)
});
