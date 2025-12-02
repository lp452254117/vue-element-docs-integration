// 引入 Vue 和 Vue Router
import Vue from 'vue'
import VueRouter from 'vue-router'

// 引入组件
import Home from './views/Home.vue'
import DocLayout from './views/DocLayout.vue'
import Installation from './views/Installation.vue'
import ButtonDocs from './views/ButtonDocs.vue'
import InputDocs from './views/InputDocs.vue'

// 注册 Vue Router
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    // 文档站点的根路由
    path: '/doc',
    component: DocLayout,
    redirect: '/doc/installation',
    children: [
      {
        path: 'installation',
        name: 'Installation',
        component: Installation,
        meta: { title: '安装指南' }
      },
      {
        path: 'button',
        name: 'ButtonDocs',
        component: ButtonDocs,
        meta: { title: 'Button 按钮' }
      },
      {
        path: 'input',
        name: 'InputDocs',
        component: InputDocs,
        meta: { title: 'Input 输入框' }
      }
    ]
  }
];

// 导出 router 实例
const router = new VueRouter({
  mode: 'hash', // 或者 'history'
  routes
});

export default router;
