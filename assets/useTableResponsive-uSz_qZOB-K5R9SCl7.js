
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Ai as e,Mi as t,Qi as n,la as r}from"./index-DvWnSlvN.js";function i(i,a){let o=r(!1),s=null;function c(){s&&(s=(s.disconnect(),null))}async function l(){c(),await e();let t=i.value;t&&(s=new ResizeObserver(e=>{let t=e[0].contentRect.width;o.value=t<a.value}),s.observe(t))}return n([i,a],()=>{l()},{immediate:!0}),t(c),{isResponsive:o,start:l,stop:c}}export{i as t};