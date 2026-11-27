
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Ri as t,hi as n,ki as r,si as i}from"./index-DvWnSlvN.js";var a=[`id`],o=[`offset`,`stop-color`,`stop-opacity`],s=[`id`],c=[`offset`,`stop-color`,`stop-opacity`],l=Object.assign({inheritAttrs:!1},{__name:`DefGrad`,props:{id:{type:String,required:!0},t:{type:String,required:!0,validator:e=>[`linear`,`radial`].includes(e)},stops:{type:Array,required:!0,validator:e=>e.every(e=>Array.isArray(e)&&e.length===3&&[`number`,`string`,`number`].includes(typeof e[0])&&typeof e[1]==`string`&&typeof e[2]==`number`)}},setup(l){return(u,d)=>l.t===`linear`?(t(),n(`linearGradient`,r({key:0},u.$attrs,{id:l.id}),[(t(!0),n(i,null,e(l.stops,([e,r,i],a)=>(t(),n(`stop`,{key:a,offset:e,"stop-color":r,"stop-opacity":i},null,8,o))),128))],16,a)):(t(),n(`radialGradient`,r({key:1},u.$attrs,{id:l.id}),[(t(!0),n(i,null,e(l.stops,([e,r,i],a)=>(t(),n(`stop`,{key:a,offset:e,"stop-color":r,"stop-opacity":i},null,8,c))),128))],16,s))}});export{l as t};