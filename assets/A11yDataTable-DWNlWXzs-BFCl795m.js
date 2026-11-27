
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{o as e}from"./vue-data-ui-BBIBwc7j.js";import{Bi as t,Ri as n,Vi as r,fi as i,hi as a,si as o,vi as s,xa as c}from"./index-DvWnSlvN.js";var l=[`id`],u={scope:`row`},d=e({__name:`A11yDataTable`,props:{uid:{String,required:!0},head:{Array,default:()=>[]},body:{Array,default:()=>[]},caption:{String,default:`Data table`},notice:{String,default:`A data table is available below.`}},setup(e){return(d,f)=>(n(),a(`div`,{id:`chart-data-table-${e.uid}`,class:`sr-only`,"data-dom-to-png-ignore":``},[i(`p`,null,c(e.notice),1),i(`table`,null,[i(`caption`,null,c(e.caption),1),i(`thead`,null,[i(`tr`,null,[(n(!0),a(o,null,t(e.head,(t,i)=>(n(),a(`th`,{role:`cell`,key:`a11y-head-${i}-${e.uid}`,scope:`col`},[r(d.$slots,`th`,{th:t},()=>[s(c(t),1)],!0)]))),128))])]),i(`tbody`,null,[(n(!0),a(o,null,t(e.body,(l,f)=>(n(),a(`tr`,{key:`a11y-body-${f}-${e.uid}`},[i(`th`,u,c(l[0]),1),(n(!0),a(o,null,t(l.slice(1),(t,i)=>(n(),a(`td`,{key:`a11y-cell-${f}-${i}-${e.uid}`},[r(d.$slots,`td`,{td:t},()=>[s(c(t),1)],!0)]))),128))]))),128))])])],8,l))}},[[`__scopeId`,`data-v-1090a7c5`]]);export{d as t};