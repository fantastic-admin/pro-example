
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PackageVersion-oJIULP4E-CB0rNW2X.js","./vue-data-ui-BBIBwc7j.js","./index-DvWnSlvN.js","./index-CYNBRHOt.css","./page-header-CMbmtUY8.js","./alert-D4yaiU_Z.js","./command-CxnFViZb.js","./kbd-DCxIxgFp.js","./vue-data-ui-BUxcnmBT.css"])))=>i.map(i=>d[i]);
import{K as e,M as t,Wt as n,a as r,o as i,sn as a}from"./vue-data-ui-BBIBwc7j.js";import{n as o,t as s}from"./useNestedProp-ri-deXpG-BojXmA_b.js";import{t as c}from"./canvas-lib-22VpOI4_-rMZRTy-D.js";import{t as l}from"./useResponsive-CENUxfEL-CENUxfEL.js";import{n as u,t as d}from"./useHints-C-TwxM0Y-DWq0QehA.js";import{t as ee}from"./useChartAccessibility-DOMuYJfm-DsBIiRBG.js";import{n as te}from"./Title-DlhGIAWX-DHsXMmyW.js";import{t as ne}from"./DefGrad-DKMq1REY-C5zX29w2.js";import{Ci as f,Fi as re,Mi as ie,Qi as ae,Ri as p,Vi as m,_a as h,ba as g,bi as oe,bn as se,da as ce,di as _,fi as v,hi as y,ki as le,la as b,mi as x,pi as ue,xa as de,ya as S,yi as C}from"./index-DvWnSlvN.js";var fe=class{constructor(e,t,n,r=!0,i=!0){this.interval=t,this.elapsed=0,this.isPaused=!1;let a=new Blob([`
            let interval;
            let elapsed = 0;
            let paused = false;
            let startTime;
            let tickInterval;

            onmessage = function(e) {
                const { action, data } = e.data;

                switch(action) {
                    case 'start':
                        clearInterval(interval);
                        startTime = Date.now();
                        tickInterval = data.interval;
                        elapsed = 0;
                        paused = false;
                        interval = setInterval(() => {
                            elapsed += tickInterval;
                            postMessage({ elapsed, timestamp: Date.now() });
                        }, tickInterval);
                        break;
                    
                    case 'pause':
                        paused = true;
                        clearInterval(interval);
                        elapsed = Date.now() - startTime;
                        break;

                    case 'resume':
                        if (paused) {
                            startTime = Date.now() - elapsed;
                            interval = setInterval(() => {
                                elapsed += tickInterval;
                                postMessage({ elapsed, timestamp: Date.now() });
                            }, tickInterval);
                        }
                        paused = false;
                        break;

                    case 'stop':
                        clearInterval(interval);
                        elapsed = 0;
                        postMessage({ elapsed });
                        break;

                    case 'reset':
                        elapsed = 0;
                        clearInterval(interval);
                        postMessage({ elapsed });
                        break;

                    case 'lap':
                        postMessage({
                            elapsed,
                            timestamp: Date.now(),
                            action: 'lap'
                        });
                        break;

                    default:
                        break;
                }
            };
        `],{type:`application/javascript`}),o=URL.createObjectURL(a),s;try{s=new Worker(o)}finally{URL.revokeObjectURL(o)}let c=!1,l=new Set,u=e=>{c||s.postMessage(e)};this.destroy=()=>{c||(c=!0,l.forEach(e=>s.removeEventListener(`message`,e)),l.clear(),s.onmessage=null,s.onerror=null,s.terminate())};function d(e){let t=Math.floor(e/1e3),n=Math.floor(e%1e3/10),a=Math.floor(t/3600),o=Math.floor(t%3600/60),s=t%60,c=``;return i&&(c+=String(a).padStart(2,`0`)+`:`),c+=String(o).padStart(2,`0`)+`:`,c+=String(s).padStart(2,`0`),r&&(c+=`.`+String(n).padStart(2,`0`)),c}this.start=()=>{this.isPaused=!1,u({action:`start`,data:{interval:this.interval}})},this.pause=()=>{this.isPaused?this.resume():(this.isPaused=!0,u({action:`pause`}))},this.resume=()=>{this.isPaused&&(this.isPaused=(u({action:`resume`}),!1))},this.stop=()=>{u({action:`stop`}),this.isPaused=!1},this.reset=()=>{u({action:`reset`}),this.elapsed=0,this.isPaused=!1},this.restart=()=>{this.stop(),this.start()},this.lap=()=>new Promise(e=>{u({action:`lap`});let t=n=>{if(l.delete(t),c)return;let{elapsed:r,timestamp:i,action:a}=n.data;if(a===`lap`){let t=d(r);e({timestamp:i||0,elapsed:r,formatted:t})}};c||(l.add(t),s.addEventListener(`message`,t,{once:!0}))}),s.onmessage=t=>{if(c)return;let{elapsed:n,timestamp:r}=t.data;this.elapsed=n,e({timestamp:r||0,elapsed:this.elapsed,formatted:d(this.elapsed)})},s.onerror=e=>{c||n&&n(e)}}},w=a({default:()=>T}),pe=[`xmlns`,`viewBox`],me=[`width`,`height`],he={key:1},ge=[`cx`,`cy`,`r`,`fill`,`stroke`,`stroke-width`],_e=[`d`,`stroke`,`stroke-width`],ve=[`r`,`fill`,`stroke`,`stroke-width`],ye=[`r`,`fill`,`stroke`,`stroke-width`],be=[`x`,`y`],xe={key:5},Se=[`x`,`y`,`font-size`,`fill`,`font-weight`],Ce={key:0,class:`vue-ui-timer-controls`},we=[`title`],Te=[`title`],Ee=[`title`],De=[`title`],Oe=[`title`],T=i({__name:`vue-ui-timer`,props:{config:{type:Object,default(){return{}}}},emits:[`start`,`pause`,`reset`,`restart`,`lap`],setup(i,{expose:a,emit:w}){let T=oe(()=>se(()=>import(`./PackageVersion-oJIULP4E-CB0rNW2X.js`).then(e=>e.t),__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)),{vue_ui_timer:ke}=o(),E=i,D=w,O=b(null),k=b(null),A=b(null),j=ce(null),M=ce(null),N=b(t()),P=b(0);re(()=>{Ae()});function Ae(){if(F.value.responsive){let e=c(()=>{let{width:e,height:t}=l({chart:O.value,title:F.value.style.title.text?k.value:null,legend:A.value});requestAnimationFrame(()=>{B.value.width=e,B.value.height=t,F.value.responsiveProportionalSizing?(B.value.tracker.core=n({relator:Math.min(e,t),adjuster:F.value.style.width,source:6*L.value.radiusRatio,threshold:1,fallback:1}),B.value.tracker.aura=n({relator:Math.min(e,t),adjuster:F.value.style.width,source:12*L.value.aura.radiusRatio,threshold:1,fallback:1}),B.value.label=n({relator:Math.min(e,t),adjuster:F.value.style.width,source:I.value.label.fontSize,threshold:10,fallback:10})):B.value.label=I.value.label.fontSize})});j.value&&(M.value&&j.value.unobserve(M.value),j.value.disconnect()),j.value=new ResizeObserver(e),M.value=O.value.parentNode,j.value.observe(M.value)}}ie(()=>{H.destroy(),j.value&&(M.value&&j.value.unobserve(M.value),j.value.disconnect())});let F=_({get:()=>Me(),set:e=>e}),I=_(()=>F.value.stopwatch),L=_(()=>F.value.stopwatch.tracker),R=_(()=>F.value.stopwatch.legend);u({config:()=>F.value,dataset:()=>[],component:`VueUiTimer`,rules:[d.noHint]});let z=_(()=>F.value.useCursorPointer),{svgRef:je}=ee({config:F.value.style.title});function Me(){return s({userConfig:E.config,defaultConfig:ke})}ae(()=>E.config,e=>{F.value=Me(),Ae(),P.value+=1},{deep:!0});let Ne=_(()=>{if(I.value.showHours&&I.value.showHundredth)return`00:00:00.00`;if(I.value.showHours&&!I.value.showHundredth)return`00:00:00`;if(!I.value.showHours&&I.value.showHundredth)return`00:00.00`;if(!I.value.showHours&&!I.value.showHundredth)return`00:00`}),B=b({height:F.value.style.height,width:F.value.style.width,tracker:{core:6*L.value.radiusRatio,aura:12*L.value.aura.radiusRatio},label:I.value.label.fontSize}),V=b(0),H=new fe(e=>Pe(e),10,``,I.value.showHundredth,I.value.showHours),U=b(!0),W=b(!1),G=b(!1);function K(){D(`start`),U.value&&H.start(),U.value=!1,W.value=!0}function q(){W.value&&(W.value=(D(`reset`),H.stop(),X.value=[],U.value=!0,!1))}function J(){G.value=!G.value,D(`pause`,V.value),H.pause()}function Y(){W.value&&(G.value=!1,D(`restart`),X.value=[],H.restart())}let X=b([]);async function Z(){if(!W.value||G.value)return;let e=await H.lap();e&&(X.value.push(e),D(`lap`,X.value))}function Pe({timestamp:e,elapsed:t,formatted:n}){V.value={timestamp:e,elapsed:t,formatted:n}}let Q=_(()=>Math.min(B.value.width,B.value.height)/2.5*I.value.track.radiusRatio);function Fe(e,t){return e*(360/(t*1e3))%360}function Ie(e){let t=Math.PI/180*e;return{cx:B.value.width/2+Q.value*Math.cos(t),cy:B.value.height/2+Q.value*Math.sin(t)}}let $=_(()=>{let e=Fe(V.value.elapsed,I.value.cycleSeconds),{cx:t,cy:n}=Ie(e-90),r=+(e>180);return{cx:t||B.value.width/2,cy:n||B.value.height/2-Q.value,largeArcFlag:r,sweepFlag:1}});return a({start:K,pause:J,reset:q,restart:Y,lap:Z}),(t,n)=>(p(),y(`div`,{ref_key:`timerChart`,ref:O,class:`vue-data-ui-component vue-ui-timer`,style:g({fontFamily:F.value.style.fontFamily,width:`100%`,height:F.value.responsive?`100%`:`auto`,textAlign:`center`})},[F.value.style.title.text?(p(),y(`div`,{key:0,ref_key:`chartTitle`,ref:k,style:g({width:`100%`,background:F.value.style.backgroundColor})},[(p(),ue(te,{key:`title_${P.value}`,config:{title:{cy:`title`,...F.value.style.title},subtitle:{cy:`subtitle`,...F.value.style.title.subtitle}}},null,8,[`config`]))],4)):x(``,!0),(p(),y(`svg`,{ref_key:`svgRef`,ref:je,xmlns:h(e),viewBox:`0 0 ${B.value.width<=0?10:B.value.width} ${B.value.height<=0?10:B.value.height}`,style:g({maxWidth:`100%`,overflow:`visible`,background:F.value.style.backgroundColor})},[C(h(T)),t.$slots[`chart-background`]?(p(),y(`foreignObject`,{key:0,x:0,y:0,width:B.value.width<=0?10:B.value.width,height:B.value.height<=0?10:B.value.height,style:{pointerEvents:`none`}},[m(t.$slots,`chart-background`,{},void 0,!0)],8,me)):x(``,!0),L.value.gradient.show?(p(),y(`defs`,he,[C(ne,{t:`radial`,id:`tracker_gradient_${N.value}`,cx:`50%`,cy:`50%`,r:`50%`,fx:`50%`,fy:`50%`,stops:[[`0%`,L.value.gradient.color,1],[`100%`,L.value.fill,1]]},null,8,[`id`,`stops`])])):x(``,!0),v(`circle`,{cx:B.value.width/2,cy:B.value.height/2,r:Q.value,fill:I.value.track.fill,stroke:I.value.track.stroke,"stroke-width":I.value.track.strokeWidth},null,8,ge),I.value.cycleTrack.show?(p(),y(`path`,{key:2,d:`M ${B.value.width/2},${B.value.height/2-Q.value} A ${Q.value},${Q.value} 0 ${$.value.largeArcFlag},${$.value.sweepFlag} ${$.value.cx},${$.value.cy}`,stroke:I.value.cycleTrack.stroke,"stroke-width":I.value.cycleTrack.strokeWidth,"stroke-linecap":`round`,fill:`none`},null,8,_e)):x(``,!0),v(`circle`,le($.value,{r:B.value.tracker.core,fill:L.value.gradient.show?`url(#tracker_gradient_${N.value})`:L.value.fill,stroke:L.value.stroke,"stroke-width":L.value.strokeWidth}),null,16,ve),L.value.aura.show?(p(),y(`circle`,le({key:3},$.value,{r:B.value.tracker.aura,fill:`${L.value.aura.fill}`,opacity:.2,stroke:L.value.aura.stroke,"stroke-width":L.value.aura.strokeWidth}),null,16,ye)):x(``,!0),t.$slots.time?(p(),y(`foreignObject`,{key:4,x:B.value.width/2,y:B.value.height/2,height:`0.1`,width:`0.1`,style:{overflow:`visible`}},[m(t.$slots,`time`,S(f({...V.value,...B.value})),void 0,!0)],8,be)):t.$slots.timeSvg?(p(),y(`g`,xe,[m(t.$slots,`timeSvg`,S(f({...V.value,...B.value})),void 0,!0)])):(p(),y(`text`,{key:6,x:B.value.width/2,y:B.value.height/2+B.value.label/4,"font-size":B.value.label,"text-anchor":`middle`,fill:I.value.label.color,"font-weight":I.value.label.bold?`bold`:`normal`,style:{"font-variant-numeric":`tabular-nums !important`}},de(V.value.formatted||Ne.value),9,Se))],12,pe)),v(`div`,{ref_key:`chartLegend`,ref:A,style:g({width:`100%`,backgroundColor:R.value.backgroundColor})},[t.$slots.controls?x(``,!0):(p(),y(`div`,Ce,[R.value.buttons.start?(p(),y(`button`,{key:0,title:R.value.buttonTitles.start,onClick:K,class:`vue-ui-timer-button`,style:g({opacity:W.value?.2:1,cursor:W.value?`default`:z.value?`pointer`:`default`})},[C(r,{name:`play`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,we)):x(``,!0),R.value.buttons.pause?(p(),y(`button`,{key:1,title:G.value?R.value.buttonTitles.resume:R.value.buttonTitles.pause,onClick:J,class:`vue-ui-timer-button`,style:g({opacity:W.value?1:.2,cursor:W.value&&z.value?`pointer`:`default`})},[C(r,{name:`pause`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,Te)):x(``,!0),R.value.buttons.reset?(p(),y(`button`,{key:2,title:R.value.buttonTitles.reset,onClick:q,class:`vue-ui-timer-button`,style:g({opacity:W.value?1:.2,cursor:W.value&&z.value?`pointer`:`default`})},[C(r,{name:`stop`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,Ee)):x(``,!0),R.value.buttons.restart?(p(),y(`button`,{key:3,title:R.value.buttonTitles.restart,onClick:Y,class:`vue-ui-timer-button`,style:g({opacity:W.value?1:.2,cursor:W.value&&z.value?`pointer`:`default`})},[C(r,{name:`restart`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,De)):x(``,!0),R.value.buttons.lap?(p(),y(`button`,{key:4,title:R.value.buttonTitles.lap,onClick:Z,class:`vue-ui-timer-button`,style:g({opacity:W.value&&!G.value?1:.2,cursor:W.value&&!G.value&&z.value?`pointer`:`default`})},[C(r,{name:`lap`,stroke:R.value.buttons.iconColor},null,8,[`stroke`])],12,Oe)):x(``,!0)])),m(t.$slots,`controls`,S(f({start:K,pause:J,reset:q,restart:Y,lap:Z,laps:X.value,isRunning:W.value,isPaused:G.value,...V.value})),void 0,!0),m(t.$slots,`laps`,S(f({laps:X.value,lap:Z,isRunning:W.value,isPaused:G.value,...V.value})),void 0,!0)],4)],4))}},[[`__scopeId`,`data-v-3660ed59`]]);export{w as n};