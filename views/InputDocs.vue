<template>
  <div class="page-container">
    <h2 class="page-title">Input 输入框</h2>
    <p class="page-description">通过鼠标或键盘输入字符。</p>

    <!-- 示例 1 -->
    <demo-block title="基础用法" :code="codeBasic">
      <template slot="source">
        <el-input v-model="input" placeholder="请输入内容" style="width: 240px;"></el-input>
      </template>
      <div v-if="input" class="input-value">当前值: {{ input }}</div>
    </demo-block>

    <!-- 示例 2 -->
    <demo-block title="禁用状态" :code="codeDisabled">
      <template slot="source">
        <el-input
          placeholder="请输入内容"
          v-model="inputDisabled"
          :disabled="true"
           style="width: 240px;">
        </el-input>
      </template>
    </demo-block>

    <!-- 属性表格 -->
    <div class="attributes-section">
      <h3 class="section-title">Attributes</h3>
      <attributes-table :data="attributes"></attributes-table>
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
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 2.5rem;
}

.input-value {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: #6b7280;
}

.attributes-section {
  margin-top: 3rem;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 1.5rem;
}
</style>

<script>
import DemoBlock from '../components/DemoBlock.vue'
import AttributesTable from '../components/AttributesTable.vue'

export default {
  name: 'InputDocs',
  components: {
    DemoBlock,
    AttributesTable
  },
  data() {
    return {
      input: '',
      inputDisabled: '',
      codeBasic: `<el-input v-model="input" placeholder="请输入内容"></el-input>`,
      codeDisabled: `<el-input
  placeholder="请输入内容"
  v-model="input"
  :disabled="true">
</el-input>`,
      attributes: [
        { attribute: 'type', description: '类型', type: 'string', values: 'text，textarea 和其他 原生 input 的 type 值', default: 'text' },
        { attribute: 'value / v-model', description: '绑定值', type: 'string / number', values: '—', default: '—' },
        { attribute: 'maxlength', description: '原生属性，最大输入长度', type: 'number', values: '—', default: '—' },
        { attribute: 'minlength', description: '原生属性，最小输入长度', type: 'number', values: '—', default: '—' },
        { attribute: 'placeholder', description: '输入框占位文本', type: 'string', values: '—', default: '—' },
        { attribute: 'clearable', description: '是否可清空', type: 'boolean', values: '—', default: 'false' },
        { attribute: 'disabled', description: '禁用', type: 'boolean', values: '—', default: 'false' },
      ]
    }
  }
}
</script>
