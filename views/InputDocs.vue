<template>
  <div class="page-container">
    <h2 class="text-3xl font-medium text-gray-800 mb-6">Input 输入框</h2>
    <p class="text-sm text-gray-500 mb-10">通过鼠标或键盘输入字符。</p>

    <!-- 示例 1 -->
    <demo-block title="基础用法" :code="codeBasic">
      <template slot="source">
        <el-input v-model="input" placeholder="请输入内容" style="width: 240px;"></el-input>
      </template>
      <div v-if="input" class="mt-2 text-xs text-gray-500">当前值: {{ input }}</div>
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
    <div class="mt-12">
      <h3 class="text-2xl font-medium text-gray-800 mb-6">Attributes</h3>
      <attributes-table :data="attributes"></attributes-table>
    </div>
  </div>
</template>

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
