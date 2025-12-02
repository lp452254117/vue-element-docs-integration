# Vue Element Docs Integration

## 项目简介

这是一个基于 Vue 2 + Element UI 的文档站点集成项目，展示了如何在现有 Vue 项目中嵌入一个 Element UI 风格的文档站点。

## 技术栈

- **Vue 2.6.14** - 前端框架
- **Vue Router 3.5.3** - 路由管理
- **Element UI 2.15.14** - UI 组件库
- **Vite 6.4.1** - 构建工具
- **TypeScript** - 类型支持

## 项目结构

```
├── components/          # 公共组件
│   ├── AttributesTable.vue    # 属性表格组件
│   ├── DemoBlock.vue          # 示例展示组件
│   └── Sidebar.vue            # 侧边栏导航组件
├── views/               # 页面组件
│   ├── ButtonDocs.vue         # Button 组件文档
│   ├── DocLayout.vue          # 文档布局组件
│   ├── Home.vue               # 首页
│   ├── InputDocs.vue          # Input 组件文档
│   └── Installation.vue       # 安装指南
├── App.vue              # 根组件
├── main.js              # 入口文件
├── router.js            # 路由配置
├── vite.config.js       # Vite 配置
└── package.json         # 项目依赖
```

## 实现逻辑

### 1. 文档站点集成方案

该项目展示了如何在现有 Vue 项目中嵌入一个独立的文档站点，主要通过以下方式实现：

- **独立的路由配置**：为文档站点创建独立的路由前缀 `/doc`
- **统一的文档布局**：使用 `DocLayout.vue` 作为所有文档页面的统一布局
- **可复用的文档组件**：封装了 `DemoBlock`、`AttributesTable` 等可复用的文档组件
- **侧边栏导航**：实现了动态生成的侧边栏导航，支持多级菜单

### 2. 组件设计思路

#### DemoBlock 组件

- **功能**：展示组件示例和源码
- **设计**：分为效果展示区、描述区和源码区
- **交互**：支持展开/折叠源码，点击复制源码

#### AttributesTable 组件

- **功能**：展示组件的属性列表
- **设计**：使用 Element UI Table 组件实现
- **数据**：支持动态传入属性数据

#### Sidebar 组件

- **功能**：展示文档导航菜单
- **设计**：支持多级菜单，高亮当前路由
- **数据**：支持动态传入导航配置

## 组件操作步骤

### 1. 如何添加新的文档页面

1. **创建文档页面**：在 `views` 目录下创建新的文档页面组件，如 `SelectDocs.vue`

2. **配置路由**：在 `router.js` 中添加新的路由配置
   ```javascript
   {
     path: 'select',
     name: 'SelectDocs',
     component: SelectDocs,
     meta: { title: 'Select 选择器' }
   }
   ```

3. **更新导航配置**：在 `DocLayout.vue` 的 `navConfig` 中添加新的导航项
   ```javascript
   {
     groupName: "基础组件",
     items: [
       { title: "Button 按钮", path: "/doc/button" },
       { title: "Input 输入框", path: "/doc/input" },
       { title: "Select 选择器", path: "/doc/select" } // 新增
     ]
   }
   ```

### 2. 如何使用 DemoBlock 组件

```vue
<demo-block title="基础用法" :code="codeBasic">
  <template slot="source">
    <!-- 组件示例代码 -->
    <el-button type="primary">主要按钮</el-button>
  </template>
  <!-- 组件描述 -->
  使用 type 属性来定义 Button 的样式。
</demo-block>

<script>
export default {
  data() {
    return {
      codeBasic: `<el-button type="primary">主要按钮</el-button>`
    }
  }
}
</script>
```

### 3. 如何使用 AttributesTable 组件

```vue
<attributes-table :data="attributes"></attributes-table>

<script>
export default {
  data() {
    return {
      attributes: [
        { 
          attribute: 'type', 
          description: '类型', 
          type: 'string', 
          values: 'primary / success / warning / danger / info / text', 
          default: '—' 
        },
        // 更多属性...
      ]
    }
  }
}
</script>
```

## 如何运行项目

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

项目将在 http://localhost:3000/ 启动

### 3. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录

### 4. 预览生产版本

```bash
npm run preview
```

## 如何集成到现有项目

1. **复制组件文件**：将 `components/` 目录下的组件复制到您的项目中

2. **复制页面文件**：将 `views/` 目录下的文档页面复制到您的项目中

3. **配置路由**：在您的路由配置文件中添加文档站点的路由

4. **引入 Element UI**：确保您的项目已经引入了 Element UI

5. **配置导航**：根据您的需求修改 `DocLayout.vue` 中的导航配置

## 许可证

MIT
