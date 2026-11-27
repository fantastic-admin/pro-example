
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{a as e,o as t}from"./vue-data-ui-BBIBwc7j.js";import{Ri as n,ai as r,ba as i,fi as a,hi as o,va as s,yi as c}from"./index-DvWnSlvN.js";var l=t({__name:`BaseLegendToggle`,props:{backgroundColor:{type:String,default:`#CCCCCC`},color:{type:String,default:`#2D353C`},fontSize:{type:Number,default:14},checked:{type:Boolean},isCursorPointer:{type:Boolean}},emits:[`toggle`],setup(t,{emit:l}){let u=l;return(l,d)=>(n(),o(`div`,{class:s({"vue-ui-legend-toggle-wrapper":t.isCursorPointer}),"data-dom-to-png-ignore":``},[a(`div`,{class:`vue-ui-legend-toggle`,role:`button`,tabindex:`0`,onClick:d[0]||(d[0]=e=>u(`toggle`)),onKeydown:d[1]||(d[1]=r(e=>u(`toggle`),[`enter`])),style:i({position:`relative`,display:`flex`,alignItems:`center`,justifyContent:`center`,backgroundColor:t.backgroundColor,padding:t.fontSize/4+`px`})},[c(e,{name:t.checked?`minus`:`check`,stroke:t.color,size:t.fontSize*.6,"stroke-width":t.fontSize/4},null,8,[`name`,`stroke`,`size`,`stroke-width`])],36)],2))}},[[`__scopeId`,`data-v-f05513e8`]]);export{l as t};