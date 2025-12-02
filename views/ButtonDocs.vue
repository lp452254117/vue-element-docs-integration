<template>
  <div class="page-container">
    <h2 class="page-title">Button 按钮</h2>
    <p class="page-description">常用的操作按钮。</p>

    <!-- 示例 1 -->
    <demo-block title="基础用法" :code="codeBasic">
      <template slot="source">
        <el-row>
          <el-button>默认按钮</el-button>
          <el-button type="primary">主要按钮</el-button>
          <el-button type="success">成功按钮</el-button>
          <el-button type="info">信息按钮</el-button>
          <el-button type="warning">警告按钮</el-button>
          <el-button type="danger">危险按钮</el-button>
        </el-row>
      </template>
      使用 <code>type</code>、<code>plain</code>、<code>round</code> 和 <code>circle</code> 属性来定义 Button 的样式。
    </demo-block>

    <!-- 示例 2 -->
    <demo-block title="朴素按钮" :code="codePlain">
      <template slot="source">
        <el-row>
          <el-button plain>朴素按钮</el-button>
          <el-button type="primary" plain>主要按钮</el-button>
          <el-button type="success" plain>成功按钮</el-button>
          <el-button type="danger" plain>危险按钮</el-button>
        </el-row>
      </template>
      <code>plain</code> 属性将按钮设置为朴素按钮，背景色较浅。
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
  name: 'ButtonDocs',
  components: {
    DemoBlock,
    AttributesTable
  },
  data() {
    return {
      codeBasic: `<el-row>
  <el-button>默认按钮</el-button>
  <el-button type="primary">主要按钮</el-button>
  <el-button type="success">成功按钮</el-button>
  <el-button type="info">信息按钮</el-button>
  <el-button type="warning">警告按钮</el-button>
  <el-button type="danger">危险按钮</el-button>
</el-row>`,
      codePlain: `<el-row>
  <el-button plain>朴素按钮</el-button>
  <el-button type="primary" plain>主要按钮</el-button>
  <el-button type="success" plain>成功按钮</el-button>
  <el-button type="danger" plain>危险按钮</el-button>
</el-row>`,
      attributes: [
        { attribute: 'size', description: '尺寸', type: 'string', values: 'medium / small / mini', default: '—' },
        { attribute: 'type', description: '类型', type: 'string', values: 'primary / success / warning / danger / info / text', default: '—' },
        { attribute: 'plain', description: '是否朴素按钮', type: 'boolean', values: '—', default: 'false' },
        { attribute: 'round', description: '是否圆角按钮', type: 'boolean', values: '—', default: 'false' },
        { attribute: 'circle', description: '是否圆形按钮', type: 'boolean', values: '—', default: 'false' },
        { attribute: 'disabled', description: '是否禁用状态', type: 'boolean', values: '—', default: 'false' },
      ]
    }
  }
}
</script>
