
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Wi as n,_a as r,ea as i,hi as a,la as o,pi as s,q as c,qr as l,si as u,xi as d,yi as f}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as p}from"./slider-LA0fVnTe.js";import{t as m}from"./page-header-CMbmtUY8.js";var h={class:`space-y-6`},g=d({__name:`_alignment`,setup(e){let n=o([30]),r=o([30]);return(e,i)=>(t(),a(`div`,h,[f(p,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),"thumb-alignment":`contain`},null,8,[`modelValue`]),f(p,{modelValue:r.value,"onUpdate:modelValue":i[1]||(i[1]=e=>r.value=e),"thumb-alignment":`overflow`},null,8,[`modelValue`])]))}}),_=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const containValue = ref<number[]>([30])
const overflowValue = ref<number[]>([30])
<\/script>

<template>
  <div class="space-y-6">
    <FaSlider v-model="containValue" thumb-alignment="contain" />
    <FaSlider v-model="overflowValue" thumb-alignment="overflow" />
  </div>
</template>
`,v=d({__name:`_basic`,setup(e){let n=o([30]);return(e,r)=>(t(),s(p,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e)},null,8,[`modelValue`]))}}),y=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const value = ref<number[]>([30])
<\/script>

<template>
  <FaSlider v-model="value" />
</template>
`,b={class:`space-y-6`},x=d({__name:`_inverted`,setup(e){let n=o([30]),r=o([30]);return(e,i)=>(t(),a(`div`,b,[f(p,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e)},null,8,[`modelValue`]),f(p,{modelValue:r.value,"onUpdate:modelValue":i[1]||(i[1]=e=>r.value=e),inverted:``},null,8,[`modelValue`])]))}}),S=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const normalValue = ref<number[]>([30])
const invertedValue = ref<number[]>([30])
<\/script>

<template>
  <div class="space-y-6">
    <FaSlider v-model="normalValue" />
    <FaSlider v-model="invertedValue" inverted />
  </div>
</template>
`,C=d({__name:`_range`,setup(e){let n=o([40]);return(e,r)=>(t(),s(p,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e),min:20,max:80},null,8,[`modelValue`]))}}),w=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const value = ref<number[]>([40])
<\/script>

<template>
  <FaSlider v-model="value" :min="20" :max="80" />
</template>
`,T=d({__name:`_step`,setup(e){let n=o([50]);return(e,r)=>(t(),s(p,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e),step:10},null,8,[`modelValue`]))}}),E=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const value = ref<number[]>([50])
<\/script>

<template>
  <FaSlider v-model="value" :step="10" />
</template>
`,D={class:`space-y-6`},O=[{title:`基础`,component:v,componentRaw:y},{title:`垂直`,component:d({__name:`_vertical`,setup(e){let n=o([30]);return(e,r)=>(t(),s(p,{modelValue:n.value,"onUpdate:modelValue":r[0]||(r[0]=e=>n.value=e),orientation:`vertical`,class:`data-[orientation=vertical]:h-100`},null,8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const value = ref<number[]>([30])
<\/script>

<template>
  <FaSlider v-model="value" orientation="vertical" class="data-[orientation=vertical]:h-100" />
</template>
`},{title:`反转`,component:x,componentRaw:S},{title:`最大值/最小值`,component:C,componentRaw:w},{title:`步长`,component:T,componentRaw:E},{title:`对齐方式`,component:g,componentRaw:_},{title:`提示`,component:d({__name:`_tooltip`,setup(e){let n=o([30]),r=o([70]);return(e,i)=>(t(),a(`div`,D,[f(p,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e)},null,8,[`modelValue`]),f(p,{modelValue:r.value,"onUpdate:modelValue":i[1]||(i[1]=e=>r.value=e),tooltip:!1},null,8,[`modelValue`])]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSlider from '../index.vue'

const withTooltipValue = ref<number[]>([30])
const withoutTooltipValue = ref<number[]>([70])
<\/script>

<template>
  <div class="space-y-6">
    <FaSlider v-model="withTooltipValue" />
    <FaSlider v-model="withoutTooltipValue" :tooltip="false" />
  </div>
</template>
`}],k=d({__name:`slider`,setup(o){let{t:d}=l();return(o,l)=>{let p=m,h=c;return t(),a(`div`,null,[f(p,{title:r(d)(`route.component.slider`),description:`FaSlider`},null,8,[`title`]),(t(!0),a(u,null,e(r(O),e=>(t(),s(h,{key:e.title,code:e.componentRaw,title:e.title},{default:i(()=>[(t(),s(n(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{k as default};