<template>
  <div 
    class="demo-block"
    @mouseenter="hovering = true"
    @mouseleave="hovering = false"
  >
    <!-- 效果展示区域 -->
    <div class="source">
      <slot name="source"></slot>
    </div>

    <!-- 描述区域 -->
    <div class="meta" v-if="$slots.default">
      <div class="description">
         <p v-if="title" class="description-title">{{ title }}</p>
         <slot></slot>
      </div>
    </div>

    <!-- 源码区域 -->
    <div class="highlight" v-show="isExpanded">
      <div class="highlight-content">
        <el-tooltip content="复制全部代码" placement="top">
           <i class="el-icon-document-copy copy-btn" @click="copyCode"></i>
        </el-tooltip>
        <pre class="code-block"><code ref="codeBlock" class="hljs">{{ code }}</code></pre>
      </div>
    </div>

    <!-- 底部控制条 -->
    <div 
      class="demo-block-control"
      @click="isExpanded = !isExpanded"
    >
      <i :class="[isExpanded ? 'el-icon-caret-top' : 'el-icon-caret-bottom']"></i>
      <span v-show="hovering || isExpanded" class="control-text">{{ isExpanded ? '隐藏代码' : '显示代码' }}</span>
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
.demo-block {
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  background-color: #fff;
  margin-bottom: 2.5rem;
  transition: box-shadow 0.3s ease;
}

.demo-block:hover {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.source {
  padding: 1.5rem;
}

.meta {
  /* Meta container */
}

.description {
  padding: 1rem;
  font-size: 0.875rem;
  color: #4b5563;
  background-color: #fff;
  border-top: 1px solid #f3f4f6;
}

.description-title {
  font-weight: 500;
  color: #000;
  margin-bottom: 0.5rem;
}

.highlight {
  background-color: #f9fafb;
  border-top: 1px solid #e5e7eb;
}

.highlight-content {
  padding: 1rem;
  position: relative;
}

.copy-btn {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  cursor: pointer;
  color: #9ca3af;
  transition: color 0.2s ease;
  font-size: 1rem;
}

.copy-btn:hover {
  color: #409EFF;
}

.code-block {
  margin: 0;
  overflow: auto;
  font-size: 0.75rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  line-height: 1.5;
}

.demo-block-control {
  height: 3rem;
  border-top: 1px solid #f3f4f6;
  background-color: #fff;
  color: #9ca3af;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  user-select: none;
  font-size: 0.875rem;
}

.demo-block-control:hover {
  color: #409EFF;
  background-color: #f9fafb;
}

.control-text {
  margin-left: 0.5rem;
}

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
