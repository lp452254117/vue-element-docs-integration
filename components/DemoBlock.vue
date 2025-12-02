<template>
  <div 
    class="demo-block border border-gray-200 rounded hover:shadow-md transition-shadow duration-300 mb-10 bg-white"
    @mouseenter="hovering = true"
    @mouseleave="hovering = false"
  >
    <!-- 效果展示区域 -->
    <div class="source p-6">
      <slot name="source"></slot>
    </div>

    <!-- 描述区域 -->
    <div class="meta" v-if="$slots.default">
      <div class="description p-4 text-sm text-gray-600 bg-white border-t border-gray-100">
         <p v-if="title" class="font-medium text-black mb-2">{{ title }}</p>
         <slot></slot>
      </div>
    </div>

    <!-- 源码区域 -->
    <div class="highlight bg-gray-50 border-t border-gray-200" v-show="isExpanded">
      <div class="p-4 relative">
        <el-tooltip content="复制全部代码" placement="top">
           <i class="el-icon-document-copy copy-btn absolute top-3 right-3 cursor-pointer text-gray-400 hover:text-primary transition-colors" @click="copyCode"></i>
        </el-tooltip>
        <pre class="m-0 overflow-auto text-xs font-mono leading-relaxed"><code ref="codeBlock" class="hljs">{{ code }}</code></pre>
      </div>
    </div>

    <!-- 底部控制条 -->
    <div 
      class="demo-block-control h-12 border-t border-gray-100 bg-white text-gray-400 cursor-pointer flex items-center justify-center hover:text-primary hover:bg-gray-50 transition-all duration-200 select-none text-sm"
      @click="isExpanded = !isExpanded"
    >
      <i :class="[isExpanded ? 'el-icon-caret-top' : 'el-icon-caret-bottom']"></i>
      <span v-show="hovering || isExpanded" class="ml-2">{{ isExpanded ? '隐藏代码' : '显示代码' }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DemoBlock',
  props: {
    title: String,
    code: String
  },
  data() {
    return {
      isExpanded: false,
      hovering: false
    }
  },
  methods: {
    copyCode() {
      const textarea = document.createElement('textarea');
      textarea.value = this.code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      this.$message({
        message: '代码已复制到剪贴板',
        type: 'success',
        duration: 1500
      });
    }
  }
}
</script>

<style scoped>
.demo-block .description code {
  color: #5e6d82;
  background-color: #e6effb;
  margin: 0 4px;
  display: inline-block;
  padding: 1px 5px;
  font-size: 12px;
  border-radius: 3px;
  height: 18px;
  line-height: 18px;
}
</style>
