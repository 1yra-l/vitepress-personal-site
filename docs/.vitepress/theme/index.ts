// docs/.vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import './custom.css'
// 1. 导入你想要全局注册的 Vue 组件
import GlobalCard from './components/GlobalCard.vue' 

// 导入你的插件或库 (例如 Pinia 或 i18n，这里用一个空对象模拟)
const myGlobalPlugin = {
    install(app) {
        // 在这里可以执行全局注册、混入等操作
        app.config.globalProperties.$appName = 'VitePress Site';
        console.log('My Global Plugin has been installed.');
    }
}


export default {
  // 继承默认主题的所有配置
  ...DefaultTheme,
  
  // 增强应用程序的函数，在客户端运行时被调用
  enhanceApp({ app, router, siteData }) {
    
    // ------------------------------------
    // 示例 A: 注册一个全局组件
    // ------------------------------------
    // 现在，在任何 Markdown 文件中都可以直接使用 <GlobalCard> 标签
    app.component('GlobalCard', GlobalCard)
    
    // ------------------------------------
    // 示例 B: 注册一个 Vue 插件
    // ------------------------------------
    app.use(myGlobalPlugin)
    
  }
}