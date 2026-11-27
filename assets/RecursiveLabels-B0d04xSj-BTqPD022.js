
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Bi as e,Hi as t,Qi as n,Ri as r,hi as i,la as a,mi as o,pi as s,si as c,xa as l}from"./index-DvWnSlvN.js";var u=[`x`,`y`,`fill`,`font-size`],d={__name:`RecursiveLabels`,props:{color:{type:String,default:`#000000`},dataset:{type:Array,default:()=>[]},hoveredUid:{type:String,default:null}},emits:[`zoom`,`hover`],setup(d,{emit:f}){let p=d,m=a([]);return n(()=>p.dataset,e=>{m.value=e||[]},{immediate:!0}),(n,a)=>{let f=t(`RecursiveLabels`,!0);return r(!0),i(c,null,e(m.value,(t,n)=>(r(),i(c,{key:`level_${n}`},[t.polygonPath&&t.polygonPath.coordinates?(r(),i(c,{key:0},[(r(!0),i(c,null,e(t.polygonPath.coordinates,(e,a)=>(r(),i(`text`,{key:`node_${n}_${a}`,x:e.x,y:e.y+t.circleRadius*2,fill:d.color,"font-size":t.circleRadius,"text-anchor":`middle`,style:{opacity:`0.8`,"pointer-events":`none`}},l(t.name),9,u))),128)),t.nodes&&t.nodes.length>0?(r(),s(f,{key:0,dataset:t.nodes,color:d.color,hoveredUid:d.hoveredUid},null,8,[`dataset`,`color`,`hoveredUid`])):o(``,!0)],64)):o(``,!0)],64))),128)}}};export{d as default};