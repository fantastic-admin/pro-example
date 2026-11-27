
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,Wi as n,_a as r,di as i,ea as a,fi as o,hi as s,la as c,pi as l,q as u,qr as d,si as f,va as p,xa as m,xi as h,yi as g}from"./index-DvWnSlvN.js";import{bt as _}from"./examples-BPII5Kii.js";import{t as v}from"./page-header-CMbmtUY8.js";var y={class:`gap-4 grid`},b={class:`text-sm text-muted-foreground`},x=h({__name:`_basic`,setup(e){let n=c(`comfortable`),r=[{label:`默认`,value:`default`},{label:`舒适`,value:`comfortable`},{label:`紧凑`,value:`compact`}];return(e,i)=>(t(),s(`div`,y,[g(_,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r},null,8,[`modelValue`]),g(_,{modelValue:n.value,"onUpdate:modelValue":i[1]||(i[1]=e=>n.value=e),options:r,class:`flex`},null,8,[`modelValue`]),o(`div`,b,` 当前值：`+m(n.value),1)]))}}),S=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaRadioGroup from '../index.vue'

const value = ref('comfortable')

const options = [
  { label: '默认', value: 'default' },
  { label: '舒适', value: 'comfortable' },
  { label: '紧凑', value: 'compact' },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <FaRadioGroup v-model="value" :options="options" />
    <FaRadioGroup v-model="value" :options="options" class="flex" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ value }}
    </div>
  </div>
</template>
`,C={class:`gap-4 grid`},w={class:`gap-1 grid min-w-0`},T={class:`flex gap-2 items-center`},E={class:`text-sm font-medium truncate`},D={class:`text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted`},O={class:`text-xs text-muted-foreground leading-5`},k={class:`text-sm text-muted-foreground`},A=h({__name:`_custom-option`,setup(e){let n=c(`balanced`),r=[{label:`专注模式`,value:`focus`,badge:`录入`,description:`突出主任务，弱化辅助信息，适合录入和审批场景。`},{label:`平衡模式`,value:`balanced`,badge:`推荐`,description:`信息密度与可读性保持平衡，适合作为默认配置。`},{label:`高密度模式`,value:`dense`,badge:`大屏`,description:`在大屏中同时承载更多信息，适合运营与监控看板。`}];return(e,i)=>(t(),s(`div`,C,[g(_,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r,class:`gap-2 md:grid-cols-3`,"option-class":`rounded-xl border border-transparent px-1 py-1`},{option:a(({option:e,checked:t,disabled:n})=>[o(`div`,{class:p([`px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between`,[t?`border-primary bg-primary/5`:`border-border hover:border-primary/40`,n&&`opacity-60`]])},[o(`div`,w,[o(`div`,T,[o(`span`,E,m(e.label),1),o(`span`,D,m(e.badge),1)]),o(`div`,O,m(e.description),1)]),o(`span`,{class:p([`text-xs font-medium shrink-0`,t?`text-primary`:`text-muted-foreground`])},m(t?`已选中`:`可选择`),3)],2)]),_:1},8,[`modelValue`]),o(`div`,k,` 当前值：`+m(n.value),1)]))}}),j=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { ref } from 'vue'
import FaRadioGroup from '../index.vue'

const value = ref('balanced')

const options = [
  {
    label: '专注模式',
    value: 'focus',
    badge: '录入',
    description: '突出主任务，弱化辅助信息，适合录入和审批场景。',
  },
  {
    label: '平衡模式',
    value: 'balanced',
    badge: '推荐',
    description: '信息密度与可读性保持平衡，适合作为默认配置。',
  },
  {
    label: '高密度模式',
    value: 'dense',
    badge: '大屏',
    description: '在大屏中同时承载更多信息，适合运营与监控看板。',
  },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <FaRadioGroup
      v-model="value"
      :options="options"
      class="gap-2 md:grid-cols-3"
      option-class="rounded-xl border border-transparent px-1 py-1"
    >
      <template #option="{ option, checked, disabled }">
        <div
          class="px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between"
          :class="[
            checked ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40',
            disabled && 'opacity-60',
          ]"
        >
          <div class="gap-1 grid min-w-0">
            <div class="flex gap-2 items-center">
              <span class="text-sm font-medium truncate">{{ option.label }}</span>
              <span class="text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
                {{ option.badge }}
              </span>
            </div>
            <div class="text-xs text-muted-foreground leading-5">
              {{ option.description }}
            </div>
          </div>
          <span class="text-xs font-medium shrink-0" :class="checked ? 'text-primary' : 'text-muted-foreground'">
            {{ checked ? '已选中' : '可选择' }}
          </span>
        </div>
      </template>
    </FaRadioGroup>
    <div class="text-sm text-muted-foreground">
      当前值：{{ value }}
    </div>
  </div>
</template>
`,M={class:`gap-4 grid`},N={class:`text-sm text-muted-foreground`},P=[{title:`基础`,component:x,componentRaw:S},{title:`带描述和禁用态`,component:h({__name:`_description-disabled`,setup(e){let n=c(`growth`),r=[{label:`创业版`,value:`starter`,description:`适合 1-10 人小团队，保留核心能力。`},{label:`成长版`,value:`growth`,description:`适合多角色协作，支持审批与审计流程。`},{label:`企业版`,value:`enterprise`,description:`高级安全策略与 SSO 即将开放。`,disabled:!0}],a=i(()=>r.find(e=>e.value===n.value)?.label??``);return(e,i)=>(t(),s(`div`,M,[g(_,{modelValue:n.value,"onUpdate:modelValue":i[0]||(i[0]=e=>n.value=e),options:r},null,8,[`modelValue`]),o(`div`,N,` 已选套餐：`+m(a.value),1)]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import { computed, ref } from 'vue'
import FaRadioGroup from '../index.vue'

const value = ref('growth')

const options = [
  {
    label: '创业版',
    value: 'starter',
    description: '适合 1-10 人小团队，保留核心能力。',
  },
  {
    label: '成长版',
    value: 'growth',
    description: '适合多角色协作，支持审批与审计流程。',
  },
  {
    label: '企业版',
    value: 'enterprise',
    description: '高级安全策略与 SSO 即将开放。',
    disabled: true,
  },
]

const currentLabel = computed(() =>
  options.find(option => option.value === value.value)?.label ?? '',
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaRadioGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      已选套餐：{{ currentLabel }}
    </div>
  </div>
</template>
`},{title:`自定义选项内容`,component:A,componentRaw:j}],F=h({__name:`radio_group`,setup(i){let{t:o}=d();return(i,c)=>{let d=v,p=u;return t(),s(`div`,null,[g(d,{title:r(o)(`route.component.radioGroup`),description:`FaRadioGroup`},null,8,[`title`]),(t(!0),s(f,null,e(r(P),e=>(t(),l(p,{key:e.title,code:e.componentRaw,title:e.title},{default:a(()=>[(t(),l(n(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{F as default};