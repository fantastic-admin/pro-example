
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Sr as n,Wi as r,_a as i,ea as a,fi as o,hi as s,pi as c,q as l,qr as u,si as d,va as f,xa as p,xi as m,yi as h}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as g}from"./page-header-CMbmtUY8.js";var _={class:`flex gap-2 items-center`},v={class:`inline-block whitespace-nowrap transition-all duration-300 group-hover:opacity-0 group-hover:translate-x-12 rtl:group-hover:-translate-x-12`},y={class:`text-primary-foreground opacity-0 flex gap-2 size-full translate-x-12 transition-all duration-300 items-center top-0 justify-center absolute z-10 group-hover:opacity-100 group-hover:-translate-x-5 rtl:-translate-x-12 rtl:group-hover:translate-x-5`},b={class:`whitespace-nowrap`},x=m({name:`BuiltInInteractiveButton`,__name:`index`,props:{text:{},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let r=e;return(a,c)=>(t(),s(`button`,{class:f(i(n)(`group relative w-auto cursor-pointer overflow-hidden rounded-full border bg-background p-2 px-6 text-center font-semibold`,r.class))},[o(`div`,_,[c[0]||(c[0]=o(`div`,{class:`rounded-lg bg-primary size-2 scale-100 transition-all duration-300 group-hover:scale-[100.8]`},null,-1)),o(`span`,v,p(e.text),1)]),o(`div`,y,[o(`span`,b,p(e.text),1),c[1]||(c[1]=o(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,class:`lucide lucide-arrow-right rtl:rotate-180`},[o(`path`,{d:`M5 12h14`}),o(`path`,{d:`m12 5 7 7-7 7`})],-1))])],2))}}),S={class:`flex flex-wrap gap-4`},C=[{title:`基础`,component:m({__name:`_basic`,setup(e){return(e,n)=>(t(),s(`div`,S,[h(x,{text:`Fantastic-admin`}),h(x,{text:`Vue.js`})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaInteractiveButton from '../index.vue'
<\/script>

<template>
  <div class="flex flex-wrap gap-4">
    <FaInteractiveButton text="Fantastic-admin" />
    <FaInteractiveButton text="Vue.js" />
  </div>
</template>
`}],w=m({__name:`interactive_button`,setup(n){let{t:o}=u();return(n,u)=>{let f=g,p=l;return t(),s(`div`,null,[h(f,{title:i(o)(`route.componentPro.interactiveButton`),description:`FaInteractiveButton`},null,8,[`title`]),(t(!0),s(d,null,e(i(C),e=>(t(),c(p,{key:e.title,code:e.componentRaw,title:e.title},{default:a(()=>[(t(),c(r(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{w as default};