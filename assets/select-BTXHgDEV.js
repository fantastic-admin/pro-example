
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Wi as n,_a as r,ea as i,hi as a,la as o,ln as s,pi as c,q as l,qr as u,si as d,xi as f,yi as p}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as m}from"./page-header-CMbmtUY8.js";var h=f({__name:`_basic`,setup(e){let n=o(`1`),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,i)=>(t(),c(s,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r},null,8,[`modelValue`]))}}),g=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const select = ref('1')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <FaSelect v-model="select" :options="options" />
</template>
`,_={class:`space-y-2`},v=f({__name:`_disabled`,setup(e){let n=o(`1`),r=o(`1`),i=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`,disabled:!0},{label:`Option 3`,value:`3`}];return(e,o)=>(t(),a(`div`,_,[p(s,{modelValue:n.value,"onUpdate:modelValue":o[0]||(o[0]=e=>n.value=e),options:i,disabled:``},null,8,[`modelValue`]),p(s,{modelValue:r.value,"onUpdate:modelValue":o[1]||(o[1]=e=>r.value=e),options:i},null,8,[`modelValue`])]))}}),y=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const disabledSelect = ref('1')
const optionDisabledSelect = ref('1')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2', disabled: true },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <div class="space-y-2">
    <FaSelect v-model="disabledSelect" :options="options" disabled />
    <FaSelect v-model="optionDisabledSelect" :options="options" />
  </div>
</template>
`,b=f({__name:`_group`,setup(e){let n=o(`1`),r=[{label:`Group 1`,options:[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`}]},{label:`Group 2`,options:[{label:`Option 3`,value:`3`},{label:`Option 4`,value:`4`}]}];return(e,i)=>(t(),c(s,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r},null,8,[`modelValue`]))}}),x=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const select = ref('1')

const options = [
  {
    label: 'Group 1',
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
  },
  {
    label: 'Group 2',
    options: [
      { label: 'Option 3', value: '3' },
      { label: 'Option 4', value: '4' },
    ],
  },
]
<\/script>

<template>
  <FaSelect v-model="select" :options="options" />
</template>
`,S=f({__name:`_multiple`,setup(e){let n=o([]),r=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,i)=>(t(),c(s,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r,multiple:``},null,8,[`modelValue`]))}}),C=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const select = ref<unknown[]>([])

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <FaSelect
    v-model="select"
    :options="options"
    multiple
  />
</template>
`,w={class:`space-y-2`},T=[{title:`基础`,component:h,componentRaw:g},{title:`组`,component:b,componentRaw:x},{title:`多选`,component:S,componentRaw:C},{title:`定位模式`,component:f({__name:`_position`,setup(e){let n=o(`2`),r=o(`2`),i=[{label:`Option 1`,value:`1`},{label:`Option 2`,value:`2`},{label:`Option 3`,value:`3`}];return(e,o)=>(t(),a(`div`,w,[p(s,{modelValue:n.value,"onUpdate:modelValue":o[0]||(o[0]=e=>n.value=e),options:i,position:`popper`},null,8,[`modelValue`]),p(s,{modelValue:r.value,"onUpdate:modelValue":o[1]||(o[1]=e=>r.value=e),options:i,position:`item-aligned`},null,8,[`modelValue`])]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaSelect from '../index.vue'

const popperValue = ref('2')
const itemAlignedValue = ref('2')

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]
<\/script>

<template>
  <div class="space-y-2">
    <FaSelect
      v-model="popperValue"
      :options="options"
      position="popper"
    />
    <FaSelect
      v-model="itemAlignedValue"
      :options="options"
      position="item-aligned"
    />
  </div>
</template>
`},{title:`禁用`,component:v,componentRaw:y}],E=f({__name:`select`,setup(o){let{t:s}=u();return(o,u)=>{let f=m,h=l;return t(),a(`div`,null,[p(f,{title:r(s)(`route.component.select`),description:`FaSelect`},null,8,[`title`]),(t(!0),a(d,null,e(r(T),e=>(t(),c(h,{key:e.title,code:e.componentRaw,title:e.title},{default:i(()=>[(t(),c(n(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{E as default};