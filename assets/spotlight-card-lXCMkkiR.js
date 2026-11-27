
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Fi as e,Ri as t,Sr as n,Vi as r,_a as i,ba as a,di as o,fi as s,hi as c,la as l,va as u,xi as d}from"./index-DvWnSlvN.js";var f=d({name:`BuiltInSpotlightCard`,__name:`index`,props:{gradientSize:{default:200},gradientColor:{default:`oklch(var(--primary))`},gradientOpacity:{default:.1},class:{type:[Boolean,null,String,Object,Array]},slotClass:{type:[Boolean,null,String,Object,Array]}},setup(d){let f=d,p=l(-f.gradientSize*10),m=l(-f.gradientSize*10);function h(e){let t=e.currentTarget.getBoundingClientRect();p.value=e.clientX-t.left,m.value=e.clientY-t.top}function g(){p.value=-f.gradientSize*10,m.value=-f.gradientSize*10}e(()=>{p.value=-f.gradientSize*10,m.value=-f.gradientSize*10});let _=o(()=>`radial-gradient(
    circle ${f.gradientSize}px at ${p.value}px ${m.value}px,
    ${f.gradientColor} 0%,
    rgba(0, 0, 0, 0) 100%
  )`);return(e,o)=>(t(),c(`div`,{class:u(i(n)(`group/spotlightCard relative size-full overflow-hidden border rounded-xl bg-neutral-950/[.012] dark:bg-white/5`,f.class)),onMousemove:h,onMouseleave:g},[s(`div`,{class:u(i(n)(`relative z-10`,f.slotClass))},[r(e.$slots,`default`)],2),s(`div`,{class:`rounded-xl opacity-0 pointer-events-none transition-opacity duration-300 inset-0 absolute group-hover/spotlightCard:opacity-100`,style:a({background:_.value,opacity:d.gradientOpacity})},null,4)],34))}});export{f as t};