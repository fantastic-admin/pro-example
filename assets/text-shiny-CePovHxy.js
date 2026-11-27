
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Ri as e,Sr as t,Vi as n,_a as r,at as i,ba as a,di as o,ea as s,pi as c,va as l,xi as u}from"./index-DvWnSlvN.js";var d=u({name:`BuiltInTextShiny`,__name:`index`,props:{duration:{default:1.5},delay:{default:1.5},class:{type:[Boolean,null,String,Object,Array]}},setup(u){let d=u,f=o(()=>({WebkitTextFillColor:`transparent`,backgroundColor:`currentColor`,backgroundImage:`linear-gradient(to right, currentColor 0%, var(--shimmer-contrast) 40%, var(--shimmer-contrast) 60%, currentColor 100%)`,WebkitBackgroundClip:`text`,backgroundClip:`text`,backgroundRepeat:`no-repeat`,backgroundSize:`50% 200%`})),p=o(()=>({duration:d.duration,delay:d.delay,repeat:1/0,repeatDelay:1.5,ease:`linear`}));return(o,u)=>(e(),c(r(i),{as:`span`,class:l(r(t)(`inline-block [--shimmer-contrast:rgba(255,255,255,0.6)] dark:[--shimmer-contrast:rgba(0,0,0,0.5)]`,d.class)),style:a(f.value),initial:{backgroundPositionX:`250%`},animate:{backgroundPositionX:[`-100%`,`250%`]},transition:p.value},{default:s(()=>[n(o.$slots,`default`)]),_:3},8,[`class`,`style`,`transition`]))}});export{d as t};