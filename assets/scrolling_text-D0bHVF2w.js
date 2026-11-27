
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Ai as e,Bi as t,Fi as n,Mi as r,Qi as i,Ri as a,Sr as o,Vi as s,Wi as c,Yi as l,_a as u,ba as d,da as f,di as p,ea as m,fi as h,hi as g,la as _,pi as v,q as y,qr as b,si as x,va as S,vi as C,xa as w,xi as T,yi as E}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as D}from"./page-header-CMbmtUY8.js";var O=[`onClick`],k=[`onClick`],A=T({name:`BuiltInScrollingText`,__name:`index`,props:{items:{},visibleCount:{default:1},duration:{default:3e3},transition:{default:500},animation:{default:`slide`},direction:{default:`up`},class:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]}},emits:[`itemClick`],setup(c,{emit:f}){let m=c,h=f,v=_(0),y=_(!1),b=_(!1),T=null,E=_(null),D=_(null),A=_(0),j=null,M=l(),N=p(()=>!!M.item),P=p(()=>N.value&&A.value?A.value:E.value?E.value.clientHeight/m.visibleCount:0),F=p(()=>N.value&&A.value?{height:`${A.value*m.visibleCount}px`}:{}),I=p(()=>m.items.length?m.direction===`down`?Array.from({length:m.visibleCount*2},(e,t)=>{let n=(v.value-m.visibleCount+t+m.items.length)%m.items.length;return{text:m.items[n],originalIndex:n}}):Array.from({length:m.visibleCount*2},(e,t)=>({text:m.items[(v.value+t)%m.items.length],originalIndex:(v.value+t)%m.items.length})):[]),L=p(()=>m.animation===`slide`&&m.direction===`down`?-(P.value*m.visibleCount):0),R=_(null),z=p(()=>({transform:`translateY(${R.value??L.value}px)`,transition:y.value?`transform ${m.transition}ms ease`:`none`})),B=p(()=>({opacity:+!y.value,transition:`opacity ${m.transition}ms ease`}));function V(){b.value||(m.animation===`slide`?m.direction===`up`?(y.value=!0,R.value=-(P.value*m.visibleCount),T=setTimeout(()=>{b.value||(y.value=!1,v.value=(v.value+m.visibleCount)%m.items.length,R.value=null,H())},m.transition)):(y.value=!1,R.value=null,requestAnimationFrame(()=>{requestAnimationFrame(()=>{b.value||(y.value=!0,R.value=0,T=setTimeout(()=>{b.value||(y.value=!1,v.value=(v.value-m.visibleCount+m.items.length)%m.items.length,R.value=null,H())},m.transition))})})):(y.value=!0,T=setTimeout(()=>{b.value||(v.value=m.direction===`up`?(v.value+m.visibleCount)%m.items.length:(v.value-m.visibleCount+m.items.length)%m.items.length,e(()=>{y.value=!1,H()}))},m.transition)))}function H(){T=setTimeout(V,m.duration)}function U(){b.value=!0,T&&(clearTimeout(T),T=null),y.value=!1,R.value=null}function W(){b.value=!1,T&&clearTimeout(T),H()}return i(()=>m.items,()=>{v.value=0,y.value=!1,R.value=null,T&&clearTimeout(T),m.items.length>m.visibleCount&&H()}),n(()=>{m.items.length>m.visibleCount&&H(),j=new ResizeObserver(e=>{let t=e[0]?.contentRect.height;t&&(A.value=t)}),i(D,e=>{j?.disconnect(),e&&j?.observe(e)},{immediate:!0})}),r(()=>{T&&clearTimeout(T),j?.disconnect()}),(e,n)=>(a(),g(`div`,{ref_key:`containerRef`,ref:E,class:S(u(o)(`relative overflow-hidden h-8`,m.class)),style:d(F.value),onMouseenter:U,onMouseleave:W},[m.animation===`slide`?(a(),g(`div`,{key:0,class:`h-full`,style:d(z.value)},[(a(!0),g(x,null,t(I.value,(t,n)=>(a(),g(`div`,{key:`${n}-${t.originalIndex}`,ref_for:!0,ref:e=>{n===0&&(D.value=e)},class:S(u(o)(`flex items-center`,e.$attrs.onItemClick?`cursor-pointer`:``,m.itemClass)),style:d(N.value&&A.value?{height:`${A.value}px`}:{height:`${100/m.visibleCount}%`}),onClick:e=>h(`itemClick`,t.text,t.originalIndex)},[s(e.$slots,`item`,{item:t.text,index:t.originalIndex},()=>[C(w(t.text),1)])],14,O))),128))],4)):(a(),g(`div`,{key:1,class:`h-full`,style:d(B.value)},[(a(!0),g(x,null,t(I.value.slice(0,m.visibleCount),(t,n)=>(a(),g(`div`,{key:t.originalIndex,ref_for:!0,ref:e=>{n===0&&(D.value=e)},class:S(u(o)(`flex items-center`,e.$attrs.onItemClick?`cursor-pointer`:``,m.itemClass)),style:d(N.value&&A.value?{height:`${A.value}px`}:{height:`${100/m.visibleCount}%`}),onClick:e=>h(`itemClick`,t.text,t.originalIndex)},[s(e.$slots,`item`,{item:t.text,index:t.originalIndex},()=>[C(w(t.text),1)])],14,k))),128))],4))],38))}}),j=T({__name:`_basic`,setup(e){return(e,t)=>(a(),v(A,{items:[`Fantastic-admin v6 正式发布，欢迎体验新特性！`,`框架已支持 Vue 3.6 + Vite 8，性能大幅提升`,`新增 30+ 内建 UI 组件，开箱即用`,`支持亮色/暗色主题，一键切换`],class:`text-sm flex-1 h-6`}))}}),M=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaScrollingText from '../index.vue'
<\/script>

<template>
  <FaScrollingText
    :items="[
      'Fantastic-admin v6 正式发布，欢迎体验新特性！',
      '框架已支持 Vue 3.6 + Vite 8，性能大幅提升',
      '新增 30+ 内建 UI 组件，开箱即用',
      '支持亮色/暗色主题，一键切换',
    ]"
    class="text-sm flex-1 h-6"
  />
</template>
`,N={class:`flex flex-col gap-3`},P={class:`text-sm text-muted-foreground`},F=T({__name:`_down-click`,setup(e){let t=[`点击查看：Vue 3 最佳实践指南`,`点击查看：TypeScript 进阶教程`,`点击查看：Vite 构建优化技巧`,`点击查看：Pinia 状态管理详解`,`点击查看：Fantasic Admin 最新功能介绍`],n=f(`等待点击`);function r(e,t){n.value=`点击了第 ${t+1} 条：${e}`}return(e,i)=>(a(),g(`div`,N,[E(A,{items:t,direction:`down`,duration:2e3,class:`text-sm text-primary h-8 cursor-pointer`,onItemClick:r}),h(`div`,P,w(n.value),1)]))}}),I=`<script setup lang="ts">
import { shallowRef } from 'vue'
// 组件实际使用时无需手动导入，框架会自动导入
import FaScrollingText from '../index.vue'

const items = [
  '点击查看：Vue 3 最佳实践指南',
  '点击查看：TypeScript 进阶教程',
  '点击查看：Vite 构建优化技巧',
  '点击查看：Pinia 状态管理详解',
  '点击查看：Fantasic Admin 最新功能介绍',
]
const clickedText = shallowRef('等待点击')

function handleClick(text: string, index: number) {
  clickedText.value = \`点击了第 \${index + 1} 条：\${text}\`
}
<\/script>

<template>
  <div class="flex flex-col gap-3">
    <FaScrollingText
      :items="items"
      direction="down"
      :duration="2000"
      class="text-sm text-primary h-8 cursor-pointer"
      @item-click="handleClick"
    />
    <div class="text-sm text-muted-foreground">
      {{ clickedText }}
    </div>
  </div>
</template>
`,L=T({__name:`_fade`,setup(e){return(e,t)=>(a(),v(A,{items:[`公告：系统将于今晚 22:00 进行维护升级`,`新功能：支持批量导出数据，欢迎体验`,`提示：请及时更新您的账户安全信息`],"visible-count":2,animation:`fade`,transition:300,class:`text-sm px-3 border rounded-lg h-16`,"item-class":`border-b border-dashed last:border-0`}))}}),R=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaScrollingText from '../index.vue'
<\/script>

<template>
  <FaScrollingText
    :items="[
      '公告：系统将于今晚 22:00 进行维护升级',
      '新功能：支持批量导出数据，欢迎体验',
      '提示：请及时更新您的账户安全信息',
    ]"
    :visible-count="2"
    animation="fade"
    :transition="300"
    class="text-sm px-3 border rounded-lg h-16"
    item-class="border-b border-dashed last:border-0"
  />
</template>
`,z={class:`py-1 flex gap-2 w-full items-center`},B={class:`text-sm truncate`},V=[{title:`基础`,component:j,componentRaw:M},{title:`多条可见 + fade 动画`,component:L,componentRaw:R},{title:`向下滚动 + 点击事件`,component:F,componentRaw:I},{title:`自定义条目 slot`,component:T({__name:`_slot`,setup(e){let t=[{tag:`紧急`,text:`系统将于今晚 22:00 进行维护升级`,type:`error`},{tag:`新功能`,text:`支持批量导出数据，欢迎体验`,type:`success`},{tag:`提示`,text:`请及时更新您的账户安全信息`,type:`warning`}];return(e,n)=>(a(),v(A,{items:t.map(e=>e.text)},{item:m(({index:e})=>[h(`div`,z,[h(`span`,{class:S([`text-xs font-medium px-1.5 py-0.5 rounded shrink-0`,{"bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400":t[e].type===`error`,"bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400":t[e].type===`success`,"bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400":t[e].type===`warning`}])},w(t[e].tag),3),h(`span`,B,w(t[e].text),1)])]),_:1},8,[`items`]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaScrollingText from '../index.vue'

const notices = [
  { tag: '紧急', text: '系统将于今晚 22:00 进行维护升级', type: 'error' },
  { tag: '新功能', text: '支持批量导出数据，欢迎体验', type: 'success' },
  { tag: '提示', text: '请及时更新您的账户安全信息', type: 'warning' },
]
<\/script>

<template>
  <FaScrollingText :items="notices.map(n => n.text)">
    <template #item="{ index }">
      <div class="py-1 flex gap-2 w-full items-center">
        <span
          class="text-xs font-medium px-1.5 py-0.5 rounded shrink-0"
          :class="{
            'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400': notices[index].type === 'error',
            'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400': notices[index].type === 'success',
            'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400': notices[index].type === 'warning',
          }"
        >
          {{ notices[index].tag }}
        </span>
        <span class="text-sm truncate">{{ notices[index].text }}</span>
      </div>
    </template>
  </FaScrollingText>
</template>
`}],H=T({__name:`scrolling_text`,setup(e){let{t:n}=b();return(e,r)=>{let i=D,o=y;return a(),g(`div`,null,[E(i,{title:u(n)(`route.componentPro.scrollingText`),description:`FaScrollingText`},null,8,[`title`]),(a(!0),g(x,null,t(u(V),e=>(a(),v(o,{key:e.title,code:e.componentRaw,title:e.title},{default:m(()=>[(a(),v(c(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{H as default};