
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{An as e,Bi as t,Dn as n,Ji as r,Nr as i,Oi as a,On as o,Qi as s,Ri as c,Sr as l,Vi as u,Wi as d,Yi as f,_a as p,ai as m,da as h,di as g,ea as _,fi as v,hi as y,mi as b,oi as x,pi as S,q as C,qi as w,qr as T,si as E,va as D,vi as O,xa as k,xi as A,yi as j}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as M}from"./page-header-CMbmtUY8.js";var N=[`dir`],P=[`tabindex`,`role`,`aria-checked`,`aria-disabled`,`onClick`,`onKeydown`],F={class:`gap-1 grid min-w-0`},I={class:`truncate`},ee={key:0,class:`text-xs text-muted-foreground leading-5 font-normal`},L=A({name:`BuiltInCheckboxGroup`,__name:`CheckboxGroup`,props:a({options:{},disabled:{type:Boolean},min:{},max:{},dir:{},class:{type:[Boolean,null,String,Object,Array]},optionClass:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]},labelClass:{type:[Boolean,null,String,Object,Array]}},{modelValue:{default:()=>[]},modelModifiers:{}}),emits:a([`change`],[`update:modelValue`]),setup(n,{emit:a}){let d=n,h=a,S=f(),C=r(n,`modelValue`),T=i({observe:!0}),O=g(()=>d.dir??(T.value===`rtl`?`rtl`:`ltr`)),A=w(),M=g(()=>C.value.length);s(C,e=>{h(`change`,e)});function L(e,t){return e.id||`${A}-${t}`}function R(e,t){return e.id?e.id:typeof e.value==`string`||typeof e.value==`number`?e.value:t}function z(e){if(d.disabled||e.disabled)return!0;let t=V(e);return!!(t&&d.min!==void 0&&M.value<=d.min||!t&&d.max!==void 0&&M.value>=d.max)}function B(e){return C.value.findIndex(t=>Object.is(t,e.value))}function V(e){return B(e)>-1}function H(e,t){let n=[...C.value],r=n.findIndex(t=>Object.is(t,e.value));t?r===-1&&n.push(e.value):r>-1&&n.splice(r,1),C.value=n}function U(e,t){z(e)||H(e,t===!0)}function W(e){S.option&&!z(e)&&H(e,!V(e))}function G(e){S.option&&!z(e)&&H(e,!V(e))}return(n,r)=>(c(),y(`div`,{role:`group`,dir:O.value,class:D(p(l)(`grid gap-3`,d.class))},[(c(!0),y(E,null,t(d.options,(t,r)=>(c(),y(`div`,{key:R(t,r),tabindex:S.option&&!z(t)?0:void 0,role:S.option?`checkbox`:void 0,"aria-checked":S.option?`${V(t)}`:void 0,"aria-disabled":S.option?`${z(t)}`:void 0,class:D(p(l)(`flex gap-2`,t.description?`items-start`:`items-center`,S.option&&`outline-none focus-visible:ring-ring/50 focus-visible:ring-3 rounded-xl`,d.optionClass)),onClick:e=>W(t),onKeydown:[m(x(e=>G(t),[`prevent`]),[`enter`]),m(x(e=>G(t),[`prevent`]),[`space`])]},[j(p(o),{id:L(t,r),"model-value":V(t),disabled:z(t),class:D(p(l)(d.itemClass,S.option&&`hidden`)),"onUpdate:modelValue":e=>U(t,e)},null,8,[`id`,`model-value`,`disabled`,`class`,`onUpdate:modelValue`]),j(p(e),{for:S.option?void 0:L(t,r),class:D(p(l)(`min-w-0 flex-1 cursor-pointer gap-0`,t.description?`items-start`:`items-center`,z(t)&&`cursor-not-allowed opacity-60`,d.labelClass))},{default:_(()=>[u(n.$slots,`option`,{id:L(t,r),option:t,checked:V(t),disabled:z(t)},()=>[v(`div`,F,[v(`span`,I,k(t.label),1),t.description?(c(),y(`span`,ee,k(t.description),1)):b(``,!0)])])]),_:2},1032,[`for`,`class`])],42,P))),128))],10,N))}}),R=A({__name:`_basic`,setup(e){let t=h(!1);return(e,r)=>(c(),S(n,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e)},{default:_(()=>[...r[1]||(r[1]=[O(` 同意协议 `,-1)])]),_:1},8,[`modelValue`]))}}),z=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>(false)
<\/script>

<template>
  <FaCheckbox v-model="checked">
    同意协议
  </FaCheckbox>
</template>
`,B=A({__name:`_custom-style`,setup(e){let t=h(!0);return(e,r)=>(c(),S(n,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e),class:`px-3 py-2 border border-primary/20 rounded-lg bg-primary/5 gap-3`,"item-class":`size-5 rounded-md border-primary`,"label-class":`text-primary font-medium w-full`},{default:_(()=>[...r[1]||(r[1]=[O(` 开启精细化配置 `,-1)])]),_:1},8,[`modelValue`]))}}),V=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>(true)
<\/script>

<template>
  <FaCheckbox
    v-model="checked"
    class="px-3 py-2 border border-primary/20 rounded-lg bg-primary/5 gap-3"
    item-class="size-5 rounded-md border-primary"
    label-class="text-primary font-medium w-full"
  >
    开启精细化配置
  </FaCheckbox>
</template>
`,H={class:`flex flex-col gap-3`},U=A({__name:`_disabled`,setup(e){let t=h(!1),r=h(!0);return(e,i)=>(c(),y(`div`,H,[j(n,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),disabled:``},{default:_(()=>[...i[2]||(i[2]=[O(` 禁用未选中 `,-1)])]),_:1},8,[`modelValue`]),j(n,{modelValue:r.value,"onUpdate:modelValue":i[1]||(i[1]=e=>r.value=e),disabled:``},{default:_(()=>[...i[3]||(i[3]=[O(` 禁用已选中 `,-1)])]),_:1},8,[`modelValue`])]))}}),W=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const unchecked = shallowRef<CheckboxValue>(false)
const checked = shallowRef<CheckboxValue>(true)
<\/script>

<template>
  <div class="flex flex-col gap-3">
    <FaCheckbox v-model="unchecked" disabled>
      禁用未选中
    </FaCheckbox>
    <FaCheckbox v-model="checked" disabled>
      禁用已选中
    </FaCheckbox>
  </div>
</template>
`,G={class:`gap-4 grid`},K={class:`text-sm text-muted-foreground`},q=A({__name:`_group-basic`,setup(e){let t=h([`music`]),n=[{label:`阅读`,value:`reading`},{label:`音乐`,value:`music`},{label:`运动`,value:`sports`}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(c(),y(`div`,G,[j(L,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),options:n},null,8,[`modelValue`]),j(L,{modelValue:t.value,"onUpdate:modelValue":i[1]||(i[1]=e=>t.value=e),options:n,class:`flex`},null,8,[`modelValue`]),v(`div`,K,` 当前值：`+k(r.value||`未选择`),1)]))}}),J=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['music'])

const options = [
  { label: '阅读', value: 'reading' },
  { label: '音乐', value: 'music' },
  { label: '运动', value: 'sports' },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup v-model="value" :options="options" />
    <FaCheckboxGroup v-model="value" :options="options" class="flex" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,Y={class:`gap-4 grid`},X={class:`gap-1 grid min-w-0`},Z={class:`flex gap-2 items-center`},te={class:`text-sm font-medium truncate`},Q={class:`text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted`},ne={class:`text-xs text-muted-foreground leading-5`},re={class:`text-sm text-muted-foreground`},ie=A({__name:`_group-custom-option`,setup(e){let t=h([`focus`,`balanced`]),n=[{label:`专注模式`,value:`focus`,summary:`任务优先`,description:`突出主任务，弱化辅助信息，适合录入和审批场景。`},{label:`平衡模式`,value:`balanced`,summary:`默认体验`,description:`信息密度与可读性保持平衡，适合作为默认配置。`},{label:`高密度模式`,value:`dense`,summary:`信息看板`,description:`在大屏中同时承载更多信息，适合运营与监控看板。`}];return(e,r)=>(c(),y(`div`,Y,[j(L,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e),options:n,class:`gap-2 md:grid-cols-3`,"option-class":`rounded-xl border border-transparent px-1 py-1`},{option:_(({option:e,checked:t,disabled:n})=>[v(`div`,{class:D([`px-4 py-3 border rounded-xl flex gap-3 w-full transition-colors items-start justify-between`,[t?`border-primary bg-primary/5`:`border-border hover:border-primary/40`,n&&`opacity-60`]])},[v(`div`,X,[v(`div`,Z,[v(`span`,te,k(e.label),1),v(`span`,Q,k(e.summary),1)]),v(`div`,ne,k(e.description),1)]),v(`span`,{class:D([`text-xs font-medium shrink-0`,t?`text-primary`:`text-muted-foreground`])},k(t?`已选中`:`可选择`),3)],2)]),_:1},8,[`modelValue`]),v(`div`,re,` 当前值：`+k(t.value.join(`、`)||`未选择`),1)]))}}),ae=`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['focus', 'balanced'])

const options = [
  {
    label: '专注模式',
    value: 'focus',
    summary: '任务优先',
    description: '突出主任务，弱化辅助信息，适合录入和审批场景。',
  },
  {
    label: '平衡模式',
    value: 'balanced',
    summary: '默认体验',
    description: '信息密度与可读性保持平衡，适合作为默认配置。',
  },
  {
    label: '高密度模式',
    value: 'dense',
    summary: '信息看板',
    description: '在大屏中同时承载更多信息，适合运营与监控看板。',
  },
]
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup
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
                {{ option.summary }}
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
    </FaCheckboxGroup>
    <div class="text-sm text-muted-foreground">
      当前值：{{ value.join('、') || '未选择' }}
    </div>
  </div>
</template>
`,oe={class:`gap-4 grid`},se={class:`text-sm text-muted-foreground`},ce=A({__name:`_group-description`,setup(e){let t=h([`dashboard`,`report`]),n=[{label:`看板订阅`,value:`dashboard`,description:`每天 8:00 推送核心经营指标。`},{label:`周报摘要`,value:`report`,description:`每周一汇总关键数据变化。`},{label:`系统告警`,value:`alarm`,description:`异常波动时立即通知处理人。`}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(c(),y(`div`,oe,[j(L,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),options:n},null,8,[`modelValue`]),v(`div`,se,` 当前值：`+k(r.value||`未选择`),1)]))}}),le=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['dashboard', 'report'])

const options = [
  {
    label: '看板订阅',
    value: 'dashboard',
    description: '每天 8:00 推送核心经营指标。',
  },
  {
    label: '周报摘要',
    value: 'report',
    description: '每周一汇总关键数据变化。',
  },
  {
    label: '系统告警',
    value: 'alarm',
    description: '异常波动时立即通知处理人。',
  },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,ue={class:`gap-4 grid`},$={class:`text-sm text-muted-foreground`},de=A({__name:`_group-disabled`,setup(e){let t=h([`basic`]),n=[{label:`基础能力`,value:`basic`},{label:`审批流`,value:`approval`},{label:`审计日志`,value:`audit`,disabled:!0}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(c(),y(`div`,ue,[j(L,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),options:n},null,8,[`modelValue`]),v(`div`,$,` 当前值：`+k(r.value||`未选择`),1)]))}}),fe=`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['basic'])

const options = [
  { label: '基础能力', value: 'basic' },
  { label: '审批流', value: 'approval' },
  { label: '审计日志', value: 'audit', disabled: true },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup v-model="value" :options="options" />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
  </div>
</template>
`,pe={class:`gap-4 grid`},me={class:`text-sm text-muted-foreground`},he=[{title:`基础`,component:R,componentRaw:z},{title:`禁用`,component:U,componentRaw:W},{title:`半选`,component:A({__name:`_indeterminate`,setup(e){let t=h(`indeterminate`);return(e,r)=>(c(),S(n,{modelValue:t.value,"onUpdate:modelValue":r[0]||(r[0]=e=>t.value=e)},{default:_(()=>[...r[1]||(r[1]=[O(` 部分选中 `,-1)])]),_:1},8,[`modelValue`]))}}),componentRaw:`<script setup lang="ts">
import { shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckbox from '../index.vue'

type CheckboxValue = boolean | 'indeterminate' | undefined

const checked = shallowRef<CheckboxValue>('indeterminate')
<\/script>

<template>
  <FaCheckbox v-model="checked">
    部分选中
  </FaCheckbox>
</template>
`},{title:`自定义样式`,component:B,componentRaw:V},{title:`复选框组 - 基础`,component:q,componentRaw:J},{title:`复选框组 - 描述`,component:ce,componentRaw:le},{title:`复选框组 - 禁用`,component:de,componentRaw:fe},{title:`复选框组 - 数量限制`,component:A({__name:`_group-limit`,setup(e){let t=h([`dashboard`]),n=[{label:`看板订阅`,value:`dashboard`},{label:`周报摘要`,value:`report`},{label:`系统告警`,value:`alarm`}],r=g(()=>n.filter(e=>t.value.includes(e.value)).map(e=>e.label).join(`、`));return(e,i)=>(c(),y(`div`,pe,[j(L,{modelValue:t.value,"onUpdate:modelValue":i[0]||(i[0]=e=>t.value=e),options:n,min:1,max:2},null,8,[`modelValue`]),v(`div`,me,` 当前值：`+k(r.value||`未选择`),1),i[1]||(i[1]=v(`div`,{class:`text-xs text-muted-foreground leading-5`},` 已选数量小于等于 1 时，已选项会被禁用；已选数量大于等于 2 时，未选项会被禁用。 `,-1))]))}}),componentRaw:`<script setup lang="ts">
import { computed, shallowRef } from 'vue'

// 组件实际使用时无需手动导入，框架会自动导入
import FaCheckboxGroup from '../CheckboxGroup.vue'

const value = shallowRef(['dashboard'])

const options = [
  { label: '看板订阅', value: 'dashboard' },
  { label: '周报摘要', value: 'report' },
  { label: '系统告警', value: 'alarm' },
]

const currentText = computed(() =>
  options
    .filter(option => value.value.includes(option.value))
    .map(option => option.label)
    .join('、'),
)
<\/script>

<template>
  <div class="gap-4 grid">
    <FaCheckboxGroup
      v-model="value"
      :options="options"
      :min="1"
      :max="2"
    />
    <div class="text-sm text-muted-foreground">
      当前值：{{ currentText || '未选择' }}
    </div>
    <div class="text-xs text-muted-foreground leading-5">
      已选数量小于等于 1 时，已选项会被禁用；已选数量大于等于 2 时，未选项会被禁用。
    </div>
  </div>
</template>
`},{title:`复选框组 - 自定义选项`,component:ie,componentRaw:ae}],ge=A({__name:`checkbox`,setup(e){let{t:n}=T();return(e,r)=>{let i=M,a=C;return c(),y(`div`,null,[j(i,{title:p(n)(`route.component.checkbox`),description:`FaCheckbox / FaCheckboxGroup`},null,8,[`title`]),(c(!0),y(E,null,t(p(he),e=>(c(),S(a,{key:e.title,code:e.componentRaw,title:e.title},{default:_(()=>[(c(),S(d(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{ge as default};