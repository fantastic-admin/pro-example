
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pdf-_vFvkFri-BHoMkx0h.js","./dom-to-png-BciywWcQ-eGhNl0iX.js","./vue-data-ui-BBIBwc7j.js","./index-DvWnSlvN.js","./index-CYNBRHOt.css","./page-header-CMbmtUY8.js","./alert-D4yaiU_Z.js","./command-CxnFViZb.js","./kbd-DCxIxgFp.js","./vue-data-ui-BUxcnmBT.css","./chartExportOperations-Da4bx9-g-DuD-jpmX.js","./img-DmLkuOK6-GsDLx2k3.js"])))=>i.map(i=>d[i]);
import{n as e}from"./chartExportOperations-Da4bx9-g-DuD-jpmX.js";import{bn as t}from"./index-DvWnSlvN.js";function n({elementId:n,fileName:r,canPrint:i=!0,options:a}){let o=e(),s=e();async function c(e,t,n){i&&!e.busy.value&&e.run(async()=>{await new Promise(e=>setTimeout(e,100));try{await n()}catch(e){console.error(t,e)}})}function l(){return c(o,`Error generating PDF:`,async()=>{let{default:e}=await t(async()=>{let{default:e}=await import(`./pdf-_vFvkFri-BHoMkx0h.js`);return{default:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url);await e({domElement:document.getElementById(n),fileName:r,orientation:a.orientation,scale:a.scale,aspectRatio:a.aspectRatio??null})})}function u(){return c(s,`Error generating image:`,async()=>{let{default:e}=await t(()=>import(`./img-DmLkuOK6-GsDLx2k3.js`).then(e=>e.t).then(e=>e.n),__vite__mapDeps([11,3,4,2,5,6,7,8,9,1,10]),import.meta.url);await e({domElement:document.getElementById(n),fileName:r,format:`png`,scale:a?.scale})})}return{generatePdf:l,generateImage:u,isPrinting:o.busy,isImaging:s.busy}}export{n as t};