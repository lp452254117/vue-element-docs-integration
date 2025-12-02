
<template>
  <div class="home-container">
    <div class="home-content">
      <h1 class="home-title">My Existing Vue App</h1>
      <p class="home-description">This represents your main project dashboard or landing page.</p>
      
      <div class="home-buttons">
        <el-button type="primary" @click="$router.push('/doc')">
          Open Documentation <i class="el-icon-document el-icon--right"></i>
        </el-button>
        <el-button>Other Feature</el-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f9fafb;
}

.home-content {
  text-align: center;
}

.home-title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
}

.home-description {
  color: #4b5563;
  margin-bottom: 2rem;
}

.home-buttons > * + * {
  margin-left: 1rem;
}
</style>

<script>
export default {
  name: 'Home'
}
</script>
