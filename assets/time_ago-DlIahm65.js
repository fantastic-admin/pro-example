
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Pr as t,Ri as n,Wi as r,_a as i,ea as a,fi as o,hi as s,pi as c,q as l,qr as u,si as d,xa as f,xi as p,yi as m,zr as h}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as g}from"./page-header-CMbmtUY8.js";var _=p({name:`BuiltInTimeAgo`,__name:`index`,props:{date:{default:()=>new Date},max:{},messages:{default:()=>({justNow:`刚刚`,past:e=>/\d/.test(e)?`${e}前`:e,future:e=>/\d/.test(e)?`${e}后`:e,month:(e,t)=>e===1?t?`上个月`:`下个月`:`${e} 月`,year:(e,t)=>e===1?t?`去年`:`明年`:`${e} 年`,day:(e,t)=>e===1?t?`昨天`:`明天`:`${e} 天`,week:(e,t)=>e===1?t?`上周`:`下周`:`${e} 周`,hour:e=>`${e} 小时`,minute:e=>`${e} 分钟`,second:e=>`${e} 秒`,invalid:``})},showSecond:{type:Boolean},updateInterval:{default:3e4}},setup(e){let r=e,a=t(r.date,{messages:r.messages,max:r.max,showSecond:r.showSecond,scheduler:e=>h(e,r.updateInterval)});return(e,t)=>(n(),s(`span`,null,f(i(a)),1))}}),v=[{title:`基础`,component:p({__name:`_basic`,setup(e){return(e,t)=>(n(),c(_,{date:new Date},null,8,[`date`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaTimeAgo from '../index.vue'
<\/script>

<template>
  <FaTimeAgo :date="new Date()" />
</template>
`},{title:`固定日期`,component:p({__name:`_fixed-date`,setup(e){return(e,t)=>(n(),s(d,null,[t[0]||(t[0]=o(`p`,null,`距离 2020/10/17 ：`,-1)),m(_,{date:new Date(`2020/10/17`)},null,8,[`date`])],64))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaTimeAgo from '../index.vue'
<\/script>

<template>
  <p>距离 2020/10/17 ：</p>
  <FaTimeAgo :date="new Date('2020/10/17')" />
</template>
`},{title:`秒级更新`,component:p({__name:`_seconds`,setup(e){return(e,t)=>(n(),s(d,null,[t[0]||(t[0]=o(`p`,null,`显示秒，且更新间隔为1秒`,-1)),m(_,{date:new Date,"update-interval":1e3,"show-second":!0},null,8,[`date`])],64))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaTimeAgo from '../index.vue'
<\/script>

<template>
  <p>显示秒，且更新间隔为1秒</p>
  <FaTimeAgo :date="new Date()" :update-interval="1000" :show-second="true" />
</template>
`}],y=p({__name:`time_ago`,setup(t){let{t:o}=u();return(t,u)=>{let f=g,p=l;return n(),s(`div`,null,[m(f,{title:i(o)(`route.componentPro.timeAgo`),description:`FaTimeAgo`},null,8,[`title`]),(n(!0),s(d,null,e(i(v),e=>(n(),c(p,{key:e.title,code:e.componentRaw,title:e.title},{default:a(()=>[(n(),c(r(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{y as default};