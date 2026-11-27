
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Qi as e,_a as t,di as n,ha as r,la as i}from"./index-DvWnSlvN.js";function a({config:a,dataset:o,skeletonDataset:s,skeletonConfig:c,FINAL_CONFIG:l,prepareConfig:u,callback:d=null,dsIsNumber:f=!1,allowEmptyDataset:p=!1}){let m=i(!1),h=n(()=>{let e=t(a)?.loading??!1,n=t(o),i=r(p)?!1:f?[null,void 0].includes(n):n==null||Array.isArray(n)&&n.length===0||Object.keys(n).length===0;return m.value||e||i}),g=i(t(o));return e([h,()=>t(o)],([e,t])=>{g.value=e?s:t,l.value=e?c:u(),d&&d()},{immediate:!0,deep:!0}),{loading:h,FINAL_DATASET:g,manualLoading:m,skeletonDataset:s,skeletonConfig:c}}export{a as t};