
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Wi as n,_a as r,ea as i,hi as a,pi as o,q as s,qr as c,si as l,vi as u,xi as d,yi as f}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as p}from"./kbd-DCxIxgFp.js";import{t as m}from"./KbdGroup-CavAFDF0.js";import{t as h}from"./page-header-CMbmtUY8.js";var g={class:`flex flex-col gap-2`},_=d({__name:`_basic`,setup(e){return(e,n)=>(t(),a(`div`,g,[f(p,null,{default:i(()=>[...n[0]||(n[0]=[u(`Ctrl`,-1)])]),_:1}),f(p,null,{default:i(()=>[...n[1]||(n[1]=[u(`Alt`,-1)])]),_:1}),f(p,null,{default:i(()=>[...n[2]||(n[2]=[u(`Shift`,-1)])]),_:1})]))}}),v=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaKbd from '../index.vue'
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <FaKbd>Ctrl</FaKbd>
    <FaKbd>Alt</FaKbd>
    <FaKbd>Shift</FaKbd>
  </div>
</template>
`,y={class:`flex flex-col gap-2`},b=[{title:`基础`,component:_,componentRaw:v},{title:`组合`,component:d({__name:`_group-basic`,setup(e){return(e,n)=>(t(),a(`div`,y,[f(m,null,{default:i(()=>[f(p,null,{default:i(()=>[...n[0]||(n[0]=[u(`⌘`,-1)])]),_:1}),f(p,null,{default:i(()=>[...n[1]||(n[1]=[u(`⇧`,-1)])]),_:1}),f(p,null,{default:i(()=>[...n[2]||(n[2]=[u(`K`,-1)])]),_:1})]),_:1}),f(m,null,{default:i(()=>[f(p,null,{default:i(()=>[...n[3]||(n[3]=[u(`Ctrl`,-1)])]),_:1}),f(p,null,{default:i(()=>[...n[4]||(n[4]=[u(`Alt`,-1)])]),_:1}),f(p,null,{default:i(()=>[...n[5]||(n[5]=[u(`Delete`,-1)])]),_:1})]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaKbd from '../index.vue'
import FaKbdGroup from '../KbdGroup.vue'
<\/script>

<template>
  <div class="flex flex-col gap-2">
    <FaKbdGroup>
      <FaKbd>⌘</FaKbd>
      <FaKbd>⇧</FaKbd>
      <FaKbd>K</FaKbd>
    </FaKbdGroup>
    <FaKbdGroup>
      <FaKbd>Ctrl</FaKbd>
      <FaKbd>Alt</FaKbd>
      <FaKbd>Delete</FaKbd>
    </FaKbdGroup>
  </div>
</template>
`}],x=d({__name:`kbd`,setup(u){let{t:d}=c();return(c,u)=>{let p=h,m=s;return t(),a(`div`,null,[f(p,{title:r(d)(`route.component.kbd`),description:`FaKbd / FaKbdGroup`},null,8,[`title`]),(t(!0),a(l,null,e(r(b),e=>(t(),o(m,{key:e.title,code:e.componentRaw,title:e.title},{default:i(()=>[(t(),o(n(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{x as default};