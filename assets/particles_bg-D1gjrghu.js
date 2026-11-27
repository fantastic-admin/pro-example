
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Ar as e,Bi as t,Er as n,Fi as r,Mi as i,Qi as a,Ri as o,Sr as s,Wi as c,_a as l,di as u,ea as d,fi as f,hi as p,jr as m,la as h,pi as g,q as _,qr as v,sa as y,si as b,va as x,xi as S,yi as C}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as w}from"./page-header-CMbmtUY8.js";var T=S({name:`BuiltInParticlesBg`,__name:`index`,props:{color:{default:`#FFF`},quantity:{default:100},staticity:{default:50},ease:{default:50},class:{type:[Boolean,null,String,Object,Array]}},setup(t){let c=t,d=h(null),g=h(null),_=h(null),v=h([]),b=y({x:0,y:0}),S=y({w:0,h:0}),{x:C,y:w}=e(),{pixelRatio:T}=n(),E=null,D=u(()=>{let e=c.color.replace(/^#/,``);e.length===3&&(e=e.split(``).map(e=>e+e).join(``));let t=Number.parseInt(e,16);return`${t>>16&255} ${t>>8&255} ${t&255}`});r(()=>{d.value&&(_.value=d.value.getContext(`2d`)),O(),I()}),i(()=>{E!==null&&window.cancelAnimationFrame(E)}),a([C,w],()=>{k()}),a(T,()=>{O()}),m(g,()=>{O()});function O(){A(),P()}function k(){if(d.value){let e=d.value.getBoundingClientRect(),{w:t,h:n}=S,r=C.value-e.left-t/2,i=w.value-e.top-n/2;r<t/2&&r>-t/2&&i<n/2&&i>-n/2&&(b.x=r,b.y=i)}}function A(){if(g.value&&d.value&&_.value){let e=g.value.offsetWidth,t=g.value.offsetHeight;if(e<=0||t<=0)return;v.value.length=0,S.w=e,S.h=t,d.value.width=S.w*T.value,d.value.height=S.h*T.value,_.value.setTransform(T.value,0,0,T.value,0,0)}}function j(){return{x:Math.floor(Math.random()*S.w),y:Math.floor(Math.random()*S.h),translateX:0,translateY:0,size:Math.floor(Math.random()*2)+1,alpha:0,targetAlpha:Number.parseFloat((Math.random()*.6+.1).toFixed(1)),dx:(Math.random()-.5)*.2,dy:(Math.random()-.5)*.2,magnetism:.1+Math.random()*4}}function M(e,t=!1){if(_.value){let{x:n,y:r,translateX:i,translateY:a,size:o,alpha:s}=e;_.value.translate(i,a),_.value.beginPath(),_.value.arc(n,r,o,0,2*Math.PI),_.value.fillStyle=`rgba(${D.value.split(` `).join(`, `)}, ${s})`,_.value.fill(),_.value.setTransform(T.value,0,0,T.value,0,0),t||v.value.push(e)}}function N(){_.value&&_.value.clearRect(0,0,S.w,S.h)}function P(){N();let e=c.quantity;for(let t=0;t<e;t++)M(j())}function F(e,t,n,r,i){let a=(e-t)*(i-r)/(n-t)+r;return a>0?a:0}function I(){N(),v.value.forEach((e,t)=>{let n=[e.x+e.translateX-e.size,S.w-e.x-e.translateX-e.size,e.y+e.translateY-e.size,S.h-e.y-e.translateY-e.size].reduce((e,t)=>Math.min(e,t)),r=Number.parseFloat(F(n,0,20,0,1).toFixed(2));r>1?(e.alpha+=.02,e.alpha>e.targetAlpha&&(e.alpha=e.targetAlpha)):e.alpha=e.targetAlpha*r,e.x+=e.dx,e.y+=e.dy,e.translateX+=(b.x/(c.staticity/e.magnetism)-e.translateX)/c.ease,e.translateY+=(b.y/(c.staticity/e.magnetism)-e.translateY)/c.ease,e.x<-e.size||e.x>S.w+e.size||e.y<-e.size||e.y>S.h+e.size?(v.value.splice(t,1),M(j())):M({...e,x:e.x,y:e.y,translateX:e.translateX,translateY:e.translateY,alpha:e.alpha},!0)}),E=window.requestAnimationFrame(I)}return(e,t)=>(o(),p(`div`,{ref_key:`canvasContainerRef`,ref:g,class:x(l(s)(`size-full`,c.class)),"aria-hidden":`true`},[f(`canvas`,{ref_key:`canvasRef`,ref:d,class:`size-full block`},null,512)],2))}}),E={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`},D=`#64748B`,O=S({__name:`_basic`,setup(e){return(e,t)=>(o(),p(`div`,E,[C(T,{class:`inset-0 absolute`,color:D})]))}}),k=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaParticlesBg from '../index.vue'

const particleColor = '#64748B'
<\/script>

<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <FaParticlesBg
      class="inset-0 absolute"
      :color="particleColor"
    />
  </div>
</template>
`,A={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`},j=S({__name:`_config`,setup(e){return(e,t)=>(o(),p(`div`,A,[C(T,{class:`inset-0 absolute`,color:`#2563EB`,quantity:1e3,ease:100,staticity:5})]))}}),M=`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaParticlesBg from '../index.vue'
<\/script>

<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <FaParticlesBg
      class="inset-0 absolute"
      color="#2563EB"
      :quantity="1000"
      :ease="100"
      :staticity="5"
    />
  </div>
</template>
`,N={class:`p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden`},P=`#64748B`,F=[{title:`基础`,component:O,componentRaw:k},{title:`颜色、数量、速度`,component:j,componentRaw:M},{title:`搭配文案`,component:S({__name:`_copy`,setup(e){return(e,t)=>(o(),p(`div`,N,[t[0]||(t[0]=f(`span`,{class:`text-8xl text-transparent leading-none font-semibold text-center pointer-events-none whitespace-pre-wrap from-black to-gray-300/80 bg-gradient-to-b bg-clip-text dark:from-white dark:to-slate-900/10`},` Fantastic-admin `,-1)),C(T,{class:`inset-0 absolute`,color:P,quantity:100,ease:100,staticity:10})]))}}),componentRaw:`<script setup lang="ts">
// 组件实际使用时无需手动导入，框架会自动导入
import FaParticlesBg from '../index.vue'

const particleColor = '#64748B'
<\/script>

<template>
  <div class="p-2 bg-background flex flex-col h-50 w-full items-center justify-center relative overflow-hidden">
    <span class="text-8xl text-transparent leading-none font-semibold text-center pointer-events-none whitespace-pre-wrap from-black to-gray-300/80 bg-gradient-to-b bg-clip-text dark:from-white dark:to-slate-900/10">
      Fantastic-admin
    </span>
    <FaParticlesBg
      class="inset-0 absolute"
      :color="particleColor"
      :quantity="100"
      :ease="100"
      :staticity="10"
    />
  </div>
</template>
`}],I=S({__name:`particles_bg`,setup(e){let{t:n}=v();return(e,r)=>{let i=w,a=_;return o(),p(`div`,null,[C(i,{title:l(n)(`route.componentPro.particlesBg`),description:`FaParticlesBg`},null,8,[`title`]),(o(!0),p(b,null,t(l(F),e=>(o(),g(a,{key:e.title,code:e.componentRaw,title:e.title},{default:d(()=>[(o(),g(c(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{I as default};