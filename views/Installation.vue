<template>
  <div class="page-container">
    <h2 class="page-title">集成指南</h2>
    <p class="page-description">
      本演示项目展示了如何在您现有的 Vue CLI 项目中内嵌一个 Element UI 风格的文档站点。
    </p>

    <div class="integration-guide">
      <h3 class="guide-title">如何集成到您的项目</h3>
      <ol class="guide-list">
        <li class="guide-item">
          <span class="guide-item-title">复制组件文件</span>：将 <code>components/DemoBlock.vue</code>, <code>components/Sidebar.vue</code>, <code>components/AttributesTable.vue</code> 复制到您的 <code>src/components</code> 目录。
        </li>
        <li class="guide-item">
          <span class="guide-item-title">复制页面文件</span>：将 <code>views/DocLayout.vue</code> 和文档页面 (如 <code>ButtonDocs.vue</code>) 复制到您的 <code>src/views</code> 目录。
        </li>
        <li class="guide-item">
          <span class="guide-item-title">配置路由</span>：打开您的 <code>src/router/index.js</code>，添加如下路由配置：
          <pre class="guide-code">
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

<style scoped>
.page-title {
  font-size: 1.875rem;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 1.5rem;
}

.page-description {
  font-size: 1rem;
  color: #4b5563;
  margin-bottom: 1.5rem;
  line-height: 1.625;
}

.integration-guide {
  padding: 1.5rem;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  margin-bottom: 2rem;
}

.guide-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
}

.guide-list {
  list-style-type: decimal;
  list-style-position: inside;
  font-size: 0.875rem;
  color: #4b5563;
}

.guide-item {
  margin-bottom: 0.75rem;
}

.guide-item-title {
  font-weight: 500;
  color: #000;
}

.guide-code {
  margin-top: 0.5rem;
  background-color: #1f2937;
  color: #fff;
  padding: 1rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  overflow-x: auto;
}
</style>

<script>
export default {
  name: 'Installation'
}
</script>
