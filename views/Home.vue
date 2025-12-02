
<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-50">
    <div class="text-center">
      <h1 class="text-4xl font-bold text-gray-800 mb-4">My Existing Vue App</h1>
      <p class="text-gray-600 mb-8">This represents your main project dashboard or landing page.</p>
      
      <div class="space-x-4">
        <el-button type="primary" @click="$router.push('/doc')">
          Open Documentation <i class="el-icon-document el-icon--right"></i>
        </el-button>
        <el-button>Other Feature</el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>
