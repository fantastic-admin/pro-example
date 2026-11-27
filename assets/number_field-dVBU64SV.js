
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Wi as n,_a as r,ea as i,hi as a,la as o,pi as s,q as c,qr as l,si as u,xi as d,yi as f}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as p}from"./number-field-CfhZxvds.js";import{t as m}from"./page-header-CMbmtUY8.js";var h=[{title:`基础`,component:d({__name:`_basic`,setup(e){let n=o(0);return(e,r)=>(t(),s(p,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e)},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaNumberField from '../index.vue'

const value = ref(0)
<\/script>

<template>
  <FaNumberField v-model="value" />
</template>
`},{title:`最大值/最小值`,component:d({__name:`_min-max`,setup(e){let n=o(5);return(e,r)=>(t(),s(p,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e),min:0,max:10},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaNumberField from '../index.vue'

const value = ref(5)
<\/script>

<template>
  <FaNumberField v-model="value" :min="0" :max="10" />
</template>
`},{title:`步长`,component:d({__name:`_step`,setup(e){let n=o(0);return(e,r)=>(t(),s(p,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e),step:.1},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaNumberField from '../index.vue'

const value = ref(0)
<\/script>

<template>
  <FaNumberField v-model="value" :step="0.1" />
</template>
`},{title:`禁用`,component:d({__name:`_disabled`,setup(e){let n=o(50);return(e,r)=>(t(),s(p,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e),disabled:``},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaNumberField from '../index.vue'

const value = ref(50)
<\/script>

<template>
  <FaNumberField v-model="value" disabled />
</template>
`}],g=d({__name:`number_field`,setup(o){let{t:d}=l();return(o,l)=>{let p=m,g=c;return t(),a(`div`,null,[f(p,{title:r(d)(`route.component.numberField`),description:`FaNumberField`},null,8,[`title`]),(t(!0),a(u,null,e(r(h),e=>(t(),s(g,{key:e.title,code:e.componentRaw,title:e.title},{default:i(()=>[(t(),s(n(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{g as default};