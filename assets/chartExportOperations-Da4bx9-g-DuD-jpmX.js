
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{di as e,la as t}from"./index-DvWnSlvN.js";function n(){let n=t(0),r=e(()=>n.value>0);function i(){n.value+=1}function a(){n.value=Math.max(0,n.value-1)}async function o(e){i();try{return await e()}finally{a()}}return{busy:r,start:i,finish:a,run:o}}var r=new WeakMap;function i(e,t){let n=r.get(e),i=(n?n.then(t,t):t()).finally(()=>{r.get(e)===i&&r.delete(e)});return r.set(e,i),i}export{n,i as t};