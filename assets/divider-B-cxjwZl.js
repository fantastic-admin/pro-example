
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Tn as n,Wi as r,_a as i,ea as a,fi as o,hi as s,pi as c,q as l,qr as u,si as d,vi as f,xi as p,yi as m}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as h}from"./page-header-CMbmtUY8.js";var g=[{title:`基础`,component:p({__name:`_basic`,setup(e){return(e,r)=>(t(),s(`div`,null,[r[1]||(r[1]=o(`div`,{class:`text-sm text-muted-foreground`},` 上方内容 `,-1)),m(n),r[2]||(r[2]=o(`div`,{class:`text-sm text-muted-foreground`},` 下方内容 `,-1)),m(n,null,{default:a(()=>[...r[0]||(r[0]=[f(` 分割文字 `,-1)])]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaDivider from '../index.vue'
<\/script>

<template>
  <div>
    <div class="text-sm text-muted-foreground">
      上方内容
    </div>
    <FaDivider />
    <div class="text-sm text-muted-foreground">
      下方内容
    </div>
    <FaDivider>
      分割文字
    </FaDivider>
  </div>
</template>
`},{title:`位置`,component:p({__name:`_position`,setup(e){return(e,r)=>(t(),s(`div`,null,[m(n,null,{default:a(()=>[...r[0]||(r[0]=[f(` center `,-1)])]),_:1}),m(n,{position:`start`},{default:a(()=>[...r[1]||(r[1]=[f(` start `,-1)])]),_:1}),m(n,{position:`end`},{default:a(()=>[...r[2]||(r[2]=[f(` end `,-1)])]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaDivider from '../index.vue'
<\/script>

<template>
  <div>
    <FaDivider>
      center
    </FaDivider>
    <FaDivider position="start">
      start
    </FaDivider>
    <FaDivider position="end">
      end
    </FaDivider>
  </div>
</template>
`}],_=p({__name:`divider`,setup(n){let{t:o}=u();return(n,u)=>{let f=h,p=l;return t(),s(`div`,null,[m(f,{title:i(o)(`route.component.divider`),description:`FaDivider`},null,8,[`title`]),(t(!0),s(d,null,e(i(g),e=>(t(),c(p,{key:e.title,code:e.componentRaw,title:e.title},{default:a(()=>[(t(),c(r(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{_ as default};