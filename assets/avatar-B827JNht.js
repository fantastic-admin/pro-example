
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Wi as n,_a as r,ea as i,hi as a,pi as o,q as s,qr as c,si as l,sn as u,xi as d,yi as f}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as p}from"./avatar-Du-9zPXX.js";import{t as m}from"./page-header-CMbmtUY8.js";var h=d({__name:`_basic`,setup(e){return(e,n)=>(t(),o(p,{src:`https://fantastic-admin.hurui.me/logo.svg`}))}}),g=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaAvatar from '../index.vue'
<\/script>

<template>
  <FaAvatar src="https://fantastic-admin.hurui.me/logo.svg" />
</template>
`,_={class:`flex space-x--2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background`},v=[{title:`基础`,component:h,componentRaw:g},{title:`回退显示`,component:d({__name:`_fallback`,setup(e){return(e,n)=>(t(),o(p,{src:``,fallback:`Hooray`}))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaAvatar from '../index.vue'
<\/script>

<template>
  <FaAvatar src="" fallback="Hooray" />
</template>
`},{title:`自定义样式`,component:d({__name:`_custom-style`,setup(e){return(e,n)=>(t(),a(`div`,_,[f(u,{text:`Fantastic-admin`},{default:i(()=>[f(p,{src:`https://github.com/fantastic-admin.png`,class:`transition hover:scale-110 hover:z-1`})]),_:1}),f(u,{text:`Hooray`},{default:i(()=>[f(p,{src:`https://github.com/hooray.png`,class:`transition hover:scale-110 hover:z-1`})]),_:1}),f(u,{text:`Admin`},{default:i(()=>[f(p,{src:`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=admin`,class:`transition hover:scale-110 hover:z-1`})]),_:1})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaTooltip from '../../tooltip/index.vue'
import FaAvatar from '../index.vue'
<\/script>

<template>
  <div class="flex space-x--2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">
    <FaTooltip text="Fantastic-admin">
      <FaAvatar src="https://github.com/fantastic-admin.png" class="transition hover:scale-110 hover:z-1" />
    </FaTooltip>
    <FaTooltip text="Hooray">
      <FaAvatar src="https://github.com/hooray.png" class="transition hover:scale-110 hover:z-1" />
    </FaTooltip>
    <FaTooltip text="Admin">
      <FaAvatar src="https://api.dicebear.com/9.x/bottts-neutral/svg?seed=admin" class="transition hover:scale-110 hover:z-1" />
    </FaTooltip>
  </div>
</template>
`}],y=d({__name:`avatar`,setup(u){let{t:d}=c();return(c,u)=>{let p=m,h=s;return t(),a(`div`,null,[f(p,{title:r(d)(`route.component.avatar`),description:`FaAvatar`},null,8,[`title`]),(t(!0),a(l,null,e(r(v),e=>(t(),o(h,{key:e.title,code:e.componentRaw,title:e.title},{default:i(()=>[(t(),o(n(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{y as default};