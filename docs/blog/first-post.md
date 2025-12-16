---
# 顶部的三条横线必须独占一行，不能多也不能少。
title: 我的第一篇博客：VitePress初体验
date: 2025-01-01
# 可以在这里添加 author, tags 等自定义元数据
--- 
# 🌟 VitePress初体验：静态网站的魅力

> 发布日期：2025年1月1日

本篇博客记录了我使用 VitePress 搭建个人网站的过程和心得体会。

## 1. 为什么选择 VitePress?

得益于 Vue 3 和 Vite 的强大生态，VitePress 提供了：

1.  **极速启动**：本地开发几乎秒启动。
2.  **高性能**：最终生成的文件极致优化，加载速度快。
3.  **Markdown 友好**：所有内容都用 Markdown 编写，专注于内容本身。

## 2. 核心 Markdown 扩展应用

VitePress 增强了 Markdown，你可以轻松地使用**自定义容器**来突出重点信息：

::: tip 提示
VitePress 是一个优秀的静态网站生成器，它将开发效率和用户体验做到了极致。
:::

::: warning 注意
不要忘记在你的项目根目录下运行 `npm install` 来安装依赖！
:::

## 3. 代码块演示

VitePress 支持代码高亮，方便展示技术细节。

```javascript
// 示例：一个简单的 Vue 3 计数器组件
import { ref } from 'vue'

export default {
  setup() {
    const count = ref(0)
    return { count }
  }
}