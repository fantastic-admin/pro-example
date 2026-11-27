
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Wi as n,_a as r,ea as i,hi as a,pi as o,q as s,qr as c,si as l,vi as u,xi as d,yi as f}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as p}from"./page-header-CMbmtUY8.js";import{t as m}from"./text-shiny-CePovHxy.js";var h=[{title:`基础`,component:d({__name:`_basic`,setup(e){return(e,n)=>(t(),o(m,null,{default:i(()=>[...n[0]||(n[0]=[u(` Fantastic-admin `,-1)])]),_:1}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaTextShiny from '../index.vue'
<\/script>

<template>
  <FaTextShiny>
    Fantastic-admin
  </FaTextShiny>
</template>
`},{title:`颜色`,component:d({__name:`_color`,setup(e){return(e,n)=>(t(),a(`div`,null,[n[2]||(n[2]=u(` 适合做 `,-1)),f(m,{class:`text-rose-600 font-bold dark:text-rose-400`},{default:i(()=>[...n[0]||(n[0]=[u(` 行内重点强调 `,-1)])]),_:1}),n[3]||(n[3]=u(` ，也可以通过文字颜色类控制成 `,-1)),f(m,{class:`text-emerald-600 font-bold dark:text-emerald-400`},{default:i(()=>[...n[1]||(n[1]=[u(` 品牌高亮 `,-1)])]),_:1}),n[4]||(n[4]=u(` 。 `,-1))]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaTextShiny from '../index.vue'
<\/script>

<template>
  <div>
    适合做
    <FaTextShiny class="text-rose-600 font-bold dark:text-rose-400">
      行内重点强调
    </FaTextShiny>
    ，也可以通过文字颜色类控制成
    <FaTextShiny class="text-emerald-600 font-bold dark:text-emerald-400">
      品牌高亮
    </FaTextShiny>
    。
  </div>
</template>
`},{title:`速度与延迟`,component:d({__name:`_speed-delay`,setup(e){return(e,n)=>(t(),a(`div`,null,[f(m,{duration:1.1,delay:0,class:`text-4xl text-amber-600 tracking-tight font-black dark:text-amber-400`},{default:i(()=>[...n[0]||(n[0]=[u(` 快速扫光 `,-1)])]),_:1}),f(m,{duration:2.4,delay:.4,class:`text-4xl text-violet-600 tracking-tight font-black dark:text-violet-400`},{default:i(()=>[...n[1]||(n[1]=[u(` 更慢一点的节奏 `,-1)])]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaTextShiny from '../index.vue'
<\/script>

<template>
  <div>
    <FaTextShiny
      :duration="1.1"
      :delay="0"
      class="text-4xl text-amber-600 tracking-tight font-black dark:text-amber-400"
    >
      快速扫光
    </FaTextShiny>
    <FaTextShiny
      :duration="2.4"
      :delay="0.4"
      class="text-4xl text-violet-600 tracking-tight font-black dark:text-violet-400"
    >
      更慢一点的节奏
    </FaTextShiny>
  </div>
</template>
`}],g=d({__name:`text_shiny`,setup(u){let{t:d}=c();return(c,u)=>{let m=p,g=s;return t(),a(`div`,null,[f(m,{title:r(d)(`route.componentPro.textShiny`),description:`FaTextShiny`},null,8,[`title`]),(t(!0),a(l,null,e(r(h),e=>(t(),o(g,{key:e.title,code:e.componentRaw,title:e.title},{default:i(()=>[(t(),o(n(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{g as default};