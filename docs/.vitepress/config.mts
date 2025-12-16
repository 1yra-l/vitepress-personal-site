// docs/.vitepress/config.mts
import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/vitepress-personal-site/',
  // 基础信息
  title: '我的个人网站',
  description: '使用VitePress搭建的个人网站',
  
  // 头部配置，用于添加样式等
  head: [
      // 步骤八中自定义样式表的引入
      ['link', { rel: 'stylesheet', href: '/custom.css' }]
  ],

  // 主题配置（导航栏和侧边栏）
  themeConfig: {
    // 顶部导航栏配置
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about' },
      { text: '博客', link: '/blog/first-post' },
      { text: '文档', link: '/docs/guide/getting-started' },
      { text: 'GitHub', link: 'https://github.com/example', target: '_blank' }
    ],
    
    // 侧边栏配置
    sidebar: {
      // 博客侧边栏 (当访问 /blog/ 路径时显示)
      '/blog/': [
        {
          text: '博客文章',
          items: [
            { text: '我的第一篇博客', link: '/blog/first-post' }
          ]
        }
      ],
      // 文档侧边栏 (当访问 /docs/ 路径时显示)
      '/docs/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/docs/guide/getting-started' },
            { text: '配置', link: '/docs/guide/configuration' }
          ]
        },
        {
          text: '参考',
          items: [
            { text: 'API', link: '/docs/reference/api' },
            { text: '主题配置', link: '/docs/reference/theme-config' }
          ]
        }
      ]
    },
    
    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/example' }
    ]
  }
})