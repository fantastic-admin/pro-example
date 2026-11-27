
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Fi as e,Ii as t,Qi as n,aa as r,di as i,la as a}from"./index-DvWnSlvN.js";function o(e){return typeof e==`function`?e():r(e)?e.value:e}function s({config:r,dataset:s}){let c=i(()=>o(r)??{}),l=i(()=>o(s)),u=a(!!c.value.enable),d=null,f=null;function p(){d!==null&&(clearTimeout(d),d=null)}function m(){p();let e=c.value,t=!!e.enable,n=Number(e.activationDelayMs)||0;!t||n<=0?u.value=t:(u.value=!1,d=setTimeout(()=>{u.value=!!c.value.enable,d=null},n))}function h(e){f?.(),f=null,e&&(f=n(l,m,{deep:!0}))}return n(()=>c.value.pauseOnDatasetChange,h,{immediate:!0}),n(()=>c.value.enable,e=>{p(),u.value=!!e}),n(()=>c.value.activationDelayMs,()=>{d!==null&&m()}),e(()=>{c.value.pauseOnLoad&&m()}),t(()=>{p(),f?.()}),{transitionEnabled:u,pause:m}}export{s as t};