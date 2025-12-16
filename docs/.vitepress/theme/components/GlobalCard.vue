<template>
  <div class="custom-card">
    <h3>🎉 全局组件示例</h3>
    <p>这是一个通过 index.ts 全局注册的组件，可以在任何 Markdown 中使用：</p >
    <slot></slot>
  </div>
</template>

<style scoped>
.custom-card {
  padding: 15px;
  border-left: 5px solid var(--vp-c-brand);
  background-color: var(--vp-c-bg-soft);
  border-radius: 4px;
  margin: 20px 0;
}
.custom-card h3 {
  color: var(--vp-c-brand);
  margin-top: 0;
  font-size: 1.2em;
}
</style>