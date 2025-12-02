
<template>
  <div class="mt-12 mb-10">
    <h3 class="text-xl font-medium text-text-main mb-6">{{ title }}</h3>
    <el-table :data="data" style="width: 100%">
      <el-table-column prop="attribute" label="Attribute" width="180">
        <template slot-scope="scope">
           <span class="font-mono text-primary-hover">{{ scope.row.attribute }}</span>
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
            <span class="font-mono text-xs">{{ scope.row.values || '—' }}</span>
         </template>
      </el-table-column>
      <el-table-column prop="default" label="Default" width="150">
         <template slot-scope="scope">
            <span class="font-mono">{{ scope.row.default || '—' }}</span>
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
