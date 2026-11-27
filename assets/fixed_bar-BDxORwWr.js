
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Wi as n,_a as r,ba as i,ea as a,fi as o,hi as s,la as c,pi as l,q as u,qr as d,si as f,xi as p,yi as m}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as h}from"./slider-LA0fVnTe.js";import{t as g}from"./fixed-bar-Cuqe7HAv.js";import{t as _}from"./page-header-CMbmtUY8.js";var v=[{title:`固定在页面顶部`,component:p({__name:`_top`,setup(e){let n=c([50]);return(e,r)=>(t(),l(g,{position:`top`},{default:a(()=>[m(h,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e)},null,8,[`modelValue`]),o(`div`,{style:i(`height: ${n.value[0]}px;`)},null,4)]),_:1}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../../slider/index.vue'
import FaFixedBar from '../index.vue'

const height = ref([50])
<\/script>

<template>
  <FaFixedBar position="top">
    <FaSlider v-model="height" />
    <div :style="\`height: \${height[0]}px;\`" />
  </FaFixedBar>
</template>
`},{title:`固定在页面底部`,component:p({__name:`_bottom`,setup(e){let n=c([50]);return(e,r)=>(t(),l(g,{position:`bottom`},{default:a(()=>[o(`div`,{style:i(`height: ${n.value[0]}px;`)},null,4),m(h,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e)},null,8,[`modelValue`])]),_:1}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../../slider/index.vue'
import FaFixedBar from '../index.vue'

const height = ref([50])
<\/script>

<template>
  <FaFixedBar position="bottom">
    <div :style="\`height: \${height[0]}px;\`" />
    <FaSlider v-model="height" />
  </FaFixedBar>
</template>
`}],y=p({__name:`fixed_bar`,setup(i){let{t:c}=d();return(i,d)=>{let p=_,h=u;return t(),s(`div`,null,[m(p,{title:r(c)(`route.component.fixedBar`)},{description:a(()=>[...d[0]||(d[0]=[o(`div`,{class:`space-y-2`},[o(`p`,null,`FaFixedBar`),o(`p`,null,`固定在页面顶部或底部，可用于展示页面信息、操作按钮等`)],-1)])]),_:1},8,[`title`]),(t(!0),s(f,null,e(r(v),e=>(t(),l(h,{key:e.title,code:e.componentRaw,title:e.title},{default:a(()=>[(t(),l(n(e.component)))]),_:2},1032,[`code`,`title`]))),128)),d[1]||(d[1]=o(`div`,{class:`m-4 pt-20 border rounded-lg bg-background flex h-vh justify-center`},` 尝试滚动页面，查看固定效果 `,-1))])}}});export{y as default};