
<template>
  <div class="attributes-table-container">
    <h3 class="attributes-table-title">{{ title }}</h3>
    <el-table :data="data" style="width: 100%">
      <el-table-column prop="attribute" label="Attribute" width="180">
        <template slot-scope="scope">
           <span class="attribute-name">{{ scope.row.attribute }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="description" label="Description"></el-table-column>
      <el-table-column prop="type" label="Type" width="150">
         <template slot-scope="scope">
            <el-tag size="mini" type="info">{{ scope.row.type }}</el-tag>
         </template>
      </el-table-column>
      <el-table-column prop="values" label="Accepted Values" width="200">
         <template slot-scope="scope">
            <span class="attribute-values">{{ scope.row.values || '—' }}</span>
         </template>
      </el-table-column>
      <el-table-column prop="default" label="Default" width="150">
         <template slot-scope="scope">
            <span class="attribute-default">{{ scope.row.default || '—' }}</span>
         </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  name: 'AttributesTable',
  props: {
    title: {
      type: String,
      default: "Attributes"
    },
    data: {
      type: Array,
      default: () => []
    }
  }
}
</script>

<style scoped>
.attributes-table-container {
  margin-top: 3rem;
  margin-bottom: 2.5rem;
}

.attributes-table-title {
  font-size: 1.25rem;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 1.5rem;
}

.attribute-name {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  color: #409EFF;
  transition: color 0.2s ease;
}

.attribute-name:hover {
  color: #66b1ff;
}

.attribute-values {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-size: 0.75rem;
}

.attribute-default {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}
</style>
