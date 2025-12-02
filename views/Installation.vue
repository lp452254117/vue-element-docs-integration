<template>
  <div class="page-container">
    <h2 class="text-3xl font-medium text-gray-800 mb-6">集成指南</h2>
    <p class="text-base text-gray-600 mb-6 leading-relaxed">
      本演示项目展示了如何在您现有的 Vue CLI 项目中内嵌一个 Element UI 风格的文档站点。
    </p>

    <div class="p-6 bg-gray-50 border border-gray-200 rounded mb-8">
      <h3 class="text-lg font-bold text-gray-800 mb-4">如何集成到您的项目</h3>
      <ol class="list-decimal list-inside space-y-3 text-sm text-gray-600">
        <li>
          <span class="font-medium text-black">复制组件文件</span>：将 <code>components/DemoBlock.vue</code>, <code>components/Sidebar.vue</code>, <code>components/AttributesTable.vue</code> 复制到您的 <code>src/components</code> 目录。
        </li>
        <li>
          <span class="font-medium text-black">复制页面文件</span>：将 <code>views/DocLayout.vue</code> 和文档页面 (如 <code>ButtonDocs.vue</code>) 复制到您的 <code>src/views</code> 目录。
        </li>
        <li>
          <span class="font-medium text-black">配置路由</span>：打开您的 <code>src/router/index.js</code>，添加如下路由配置：
          <pre class="mt-2 bg-gray-800 text-white p-4 rounded text-xs font-mono overflow-x-auto">
{
  path: '/doc',
  component: () => import('@/views/DocLayout.vue'),
  children: [
    {
      path: 'button',
      component: () => import('@/views/ButtonDocs.vue')
    },
    // 添加更多文档路由...
  ]
}</pre>
        </li>
      </ol>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Installation'
}
</script>
