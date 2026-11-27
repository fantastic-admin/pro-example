
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{$i as e,Ai as t,Bi as n,Fi as r,Fn as i,Ir as a,Ji as o,Lr as s,Mi as c,Nr as l,Oi as u,Qi as d,Ri as f,Sr as p,Ti as m,Vi as h,Wi as g,Wn as _,Xi as v,_a as y,ba as b,da as x,di as S,ea as C,fi as w,hi as T,ki as E,la as D,li as O,mi as k,pi as A,q as j,qi as M,qr as N,si as P,va as F,vi as I,xa as L,xi as R,yi as z,zi as ee}from"./index-DvWnSlvN.js";import"./examples-BPII5Kii.js";import{t as B}from"./page-header-CMbmtUY8.js";var V=Symbol(`mention-context`);function H(e){let t=m(V,null);if(!t)throw Error(`\`${e}\` must be used within \`MentionRoot\`.`);return t}var U=/[-_\s./\\|:;,]+/g,W=/[^\p{L}\p{N}\s]/gu;function G(e){if(!e)return``;try{return e.toLowerCase().normalize(`NFC`).replace(W,` `).replace(U,` `).trim().replace(/\s+/g,``)}catch{return e.toLowerCase().normalize(`NFC`).replace(/[^a-z0-9\s]/g,` `).trim().replace(/\s+/g,``)}}function te(e,t,n,r){let i=e.map(e=>e.value);if(!t)return i;if(r)return r(i,t);let a=G(t);return a?e.filter(e=>{let t=G(e.label),r=G(e.value);return n?t===a||r===a:t.includes(a)||r.includes(a)}).map(e=>e.value):i}function K(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:{top:e?.top??0,right:e?.right??0,bottom:e?.bottom??0,left:e?.left??0}}function q(e,t){return e.filter(e=>e!==t)}function ne(e,t){let n=[...t].sort((e,t)=>e.start-t.start);return e.filter(e=>!n.some(t=>t.value===e.value&&t.start===e.start)).map(e=>{let t=n.filter(t=>t.start<e.start).reduce((e,t)=>e+(t.end-t.start+1),0);return{...e,start:e.start-t,end:e.end-t}})}var J=[`id`,`data-state`,`dir`],Y=R({inheritAttrs:!1,__name:`MentionContent`,props:{side:{default:`bottom`},sideOffset:{default:4},align:{default:`start`},alignOffset:{default:0},collisionPadding:{},avoidCollisions:{type:Boolean,default:!0},fitViewport:{type:Boolean,default:!1},hideWhenDetached:{type:Boolean,default:!1},forceMount:{type:Boolean,default:!1},trackAnchor:{type:Boolean,default:!0},strategy:{default:`fixed`},class:{type:[Boolean,null,String,Object,Array]},style:{type:[Boolean,null,String,Object,Array]},onEscapeKeyDown:{},onPointerDownOutside:{}},setup(e){let n=e,i=H(`MentionContent`),a=x(null),o=x({}),s=S(()=>i.dir.value===`rtl`?n.align===`start`?`end`:n.align===`end`?`start`:n.align:n.align);function l(e,t){return e instanceof Node&&e.contains(t)}function u(){let e=i.virtualAnchor.value,t=a.value;if(!e||!t)return;let r=e.getBoundingClientRect(),c=t.getBoundingClientRect(),l=K(n.collisionPadding),u=n.side,d=window.innerWidth,f=window.innerHeight;if(n.hideWhenDetached&&(r.bottom<0||r.top>f||r.right<0||r.left>d)){o.value={visibility:`hidden`};return}let p=e=>e===`top`||e===`bottom`?s.value===`center`?r.left+r.width/2-c.width/2+n.alignOffset:s.value===`end`?r.right-c.width+n.alignOffset:r.left+n.alignOffset:e===`left`?r.left-c.width-n.sideOffset:r.right+n.sideOffset,m=e=>e===`left`||e===`right`?s.value===`center`?r.top+r.height/2-c.height/2+n.alignOffset:s.value===`end`?r.bottom-c.height+n.alignOffset:r.top+n.alignOffset:e===`top`?r.top-c.height-n.sideOffset:r.bottom+n.sideOffset,h=p(u),g=m(u);n.avoidCollisions&&(u===`bottom`&&g+c.height>f-l.bottom&&r.top-c.height-n.sideOffset>=l.top?u=`top`:u===`top`&&g<l.top&&r.bottom+n.sideOffset+c.height<=f-l.bottom?u=`bottom`:u===`right`&&h+c.width>d-l.right&&r.left-c.width-n.sideOffset>=l.left?u=`left`:u===`left`&&h<l.left&&r.right+n.sideOffset+c.width<=d-l.right&&(u=`right`),h=p(u),g=m(u),h=Math.max(l.left,Math.min(d-c.width-l.right,h)),g=Math.max(l.top,Math.min(f-c.height-l.bottom,g)));let _=n.strategy===`absolute`?h+window.scrollX:h,v=n.strategy===`absolute`?g+window.scrollY:g,y={position:n.strategy,left:`${_}px`,top:`${v}px`,minWidth:`max-content`};n.fitViewport&&(y.maxWidth=`${d-l.left-l.right}px`,y.maxHeight=`${f-l.top-l.bottom}px`),!i.open.value&&n.forceMount&&(y.visibility=`hidden`),i.isPasting.value&&(y.opacity=`0`,y.pointerEvents=`none`),o.value=y}let m=0,g=null,_=null;function v(){if(g?.(),_?.(),!i.open.value)return;let e=e=>{let t=a.value,r=i.inputRef.value,o=i.rootRef.value,s=e.target;s&&(l(t,s)||l(r,s)||l(o,s)||(n.onPointerDownOutside?.(e),e.defaultPrevented||i.closeMenu()))},t=e=>{e.key===`Escape`&&(n.onEscapeKeyDown?.(e),e.defaultPrevented||i.closeMenu())};document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),g=()=>document.removeEventListener(`pointerdown`,e),_=()=>document.removeEventListener(`keydown`,t)}function b(){if(cancelAnimationFrame(m),!i.open.value||!n.trackAnchor)return;let e=()=>{u(),m=requestAnimationFrame(e)};m=requestAnimationFrame(e)}return d(()=>i.open.value,async e=>{v(),e?(await t(),u(),b()):cancelAnimationFrame(m)},{immediate:!0}),d(()=>[i.virtualAnchor.value,i.searchTerm.value,i.highlightedId.value],()=>t(u)),r(()=>{i.listRef.value=a.value,t(u),b()}),c(()=>{g?.(),_?.(),cancelAnimationFrame(m),i.listRef.value===a.value&&(i.listRef.value=null)}),(e,t)=>n.forceMount||y(i).open.value?(f(),T(`div`,E({key:0,id:y(i).listId,ref_key:`contentRef`,ref:a,"data-slot":`mention-content`,role:`listbox`,"aria-orientation":`vertical`},e.$attrs,{"data-state":y(i).open.value?`open`:`closed`,dir:y(i).dir.value,style:[o.value,n.style],class:y(p)(`outline-hidden`,n.class)}),[h(e.$slots,`default`)],16,J)):k(``,!0)}}),X=[`dir`],Z=[`data-tag`],re=R({__name:`MentionHighlighter`,setup(e){let i=H(`MentionHighlighter`),a=x(null),o=x(null),s={position:`absolute`,top:`0`,left:`0`,right:`0`,bottom:`0`,color:`transparent`,whiteSpace:`pre-wrap`,wordBreak:`break-word`,pointerEvents:`none`,userSelect:`none`,overflow:`hidden`,width:`100%`},l=S(()=>{let e=i.inputValue.value,t=[],n=0;for(let r of i.mentions.value)r.start>n&&t.push({key:`text-${n}`,text:e.slice(n,r.start),tag:!1}),t.push({key:`mention-${r.start}`,text:e.slice(r.start,r.end),tag:!0}),n=r.end;return n<e.length&&t.push({key:`text-end-${e.length}`,text:e.slice(n),tag:!1}),t.push({key:`space`,text:`\xA0`,tag:!1}),t}),u=S(()=>o.value?{...s,fontStyle:o.value.fontStyle,fontVariant:o.value.fontVariant,fontWeight:o.value.fontWeight,fontSize:o.value.fontSize,lineHeight:o.value.lineHeight,fontFamily:o.value.fontFamily,letterSpacing:o.value.letterSpacing,textTransform:o.value.textTransform,textIndent:o.value.textIndent,padding:o.value.padding,borderWidth:o.value.borderWidth,borderStyle:o.value.borderStyle,borderColor:`transparent`,borderRadius:o.value.borderRadius,boxSizing:o.value.boxSizing,overflowWrap:o.value.overflowWrap,direction:i.dir.value}:s),p=null,m=null,h=null;function g(){let e=i.inputRef.value;e?o.value=window.getComputedStyle(e):o.value=null}function _(){let e=i.inputRef.value,t=a.value;e&&t&&(t.scrollTop=e.scrollTop,t.scrollLeft=e.scrollLeft,t.style.height=`${e.offsetHeight}px`)}function v(){h?.(),p?.disconnect(),m?.disconnect();let e=i.inputRef.value;if(!e)return;let t=()=>_(),n=()=>{g(),_()};e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,n,{passive:!0}),p=new ResizeObserver(n),p.observe(e),m=new MutationObserver(e=>{e.some(e=>e.type===`attributes`&&e.attributeName===`class`)&&n()}),m.observe(e,{attributes:!0,attributeFilter:[`class`]}),h=()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,n)},n()}return d(()=>i.inputRef.value,()=>t(v),{immediate:!0}),d(()=>[i.inputValue.value,i.mentions.value.length],()=>t(_)),r(()=>{g(),t(_)}),c(()=>{h?.(),p?.disconnect(),m?.disconnect()}),(e,t)=>o.value?(f(),T(`div`,{key:0,ref_key:`highlighterRef`,ref:a,"data-slot":`mention-highlighter`,"aria-hidden":`true`,dir:y(i).dir.value,style:b(u.value)},[(f(!0),T(P,null,n(l.value,e=>(f(),T(`span`,{key:e.key,"data-tag":e.tag?``:void 0,class:F(e.tag?`rounded-sm bg-primary text-primary-foreground py-[1px]`:void 0)},L(e.text),11,Z))),128))],12,X)):k(``,!0)}}),ie={class:`relative`},ae=R({inheritAttrs:!1,__name:`MentionInput`,props:{as:{default:`textarea`},type:{default:`text`},rows:{default:4},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let n=e,i=H(`MentionInput`),a=x(null),o=S(()=>n.as);function s(e,t){let n=window.getComputedStyle(t),r=document.createElement(`span`);r.style.cssText=`
    position: absolute;
    visibility: hidden;
    white-space: pre;
    font: ${n.font};
    letter-spacing: ${n.letterSpacing};
    text-transform: ${n.textTransform};
  `,r.textContent=e,document.body.appendChild(r);let i=r.offsetWidth;return document.body.removeChild(r),i}function l(e){let t=window.getComputedStyle(e);return Number.parseInt(t.lineHeight,10)||e.offsetHeight}function u(e,t){let n=()=>{let n=e.getBoundingClientRect(),r=e.value.slice(0,t).split(`
`),a=r.length-1,o=s(r[a]??``,e),c=window.getComputedStyle(e),u=l(e),d=Number.parseFloat(c.getPropertyValue(`padding-left`)||`0`),f=Number.parseFloat(c.getPropertyValue(`padding-right`)||`0`),p=Number.parseFloat(c.getPropertyValue(`padding-top`)||`0`),m=Math.max(1,e.clientWidth-d-f),h=a+Math.floor(o/m),g=e.scrollTop,_=e.scrollLeft,v=o%m,y=i.dir.value===`rtl`?Math.min(n.right-f-v+_,n.right-10):Math.min(n.left+d+v-_,n.right-10),b=n.top+p+(h*u-g);return DOMRect.fromRect({x:y,y:b,width:0,height:u})};i.setVirtualAnchor({getBoundingClientRect:n,getClientRects(){let e=[n()];return e.item=t=>e[t],e}})}function d(){i.closeMenu()}function m(e,t=null){if(i.disabled.value||i.readonly.value)return!1;let n=t??e.selectionStart;if(n===null)return!1;let r=e.value,a=r.lastIndexOf(i.trigger.value,n);if(a===-1||i.mentions.value.some(e=>e.start<=a&&e.end>a))return d(),!1;let o=r.slice(0,a);if(/\S/.test(o)){let e=o.slice(-1);if(e!==` `&&e!==`
`)return d(),!1}let s=r.slice(a+1,n),c=!s.includes(` `),l=n>a,f=n===a+1,p=r.slice(n),m=p[0],h=!m||m===` `||m===`
`||m===i.trigger.value,g=i.mentions.value.some(e=>n>=e.start&&n<e.end);return p.length>0&&!h&&!g?(d(),!1):c&&(l||f)?(u(e,a),i.setSearchTerm(f?``:s),i.setOpen(!0),!0):(d(),!1)}function h(e){if(i.disabled.value||i.readonly.value)return;let t=e.target,n=t.value,r=t.selectionStart??0,a=i.inputValue.value,o=n.length-a.length;o!==0&&i.setMentions(e=>e.map(e=>e.start>=r-(o>0?o:0)?{...e,start:e.start+o,end:e.end+o}:e)),i.inputValue.value=n,m(t)}function _(e){m(e.currentTarget)}function v(e){if(i.disabled.value||i.readonly.value)return;let t=e.currentTarget,n=t.selectionStart??0,r=t.selectionEnd??n;if(n===r)return;let a=i.mentions.value.filter(e=>e.start>=n&&e.start<r||e.end>n&&e.end<=r);a.length!==0&&requestAnimationFrame(()=>{i.value.value=i.value.value.filter(e=>!a.some(t=>t.value===e)),i.removeMentions(a)})}function b(e){m(e.currentTarget)}function C(e){if(i.disabled.value||i.readonly.value)return;let t=e.currentTarget,n=t.selectionStart??0;if(e.inputType!==`deleteContentBackward`)return;let r=i.mentions.value.find(e=>n>e.start&&n<=e.end);if(!r)return;e.preventDefault();let a=t.value[r.end]===` `,o=t.value.slice(0,r.start)+t.value.slice(r.end+ +!!a);t.value=o,i.inputValue.value=o,i.value.value=q(i.value.value,r.value),i.removeMentions([r]),t.setSelectionRange(r.start,r.start)}function w(e){let t=e.currentTarget,n=t.selectionStart??0,r=t.selectionEnd??n,a=n!==r;if((e.key===`ArrowLeft`||e.key===`ArrowRight`)&&!a&&!e.shiftKey){let r=e.metaKey||e.ctrlKey,a=e.key===`ArrowLeft`,o=i.mentions.value.find(e=>{if(a){let i=t.value.slice(e.end,n),a=/^\s*$/.test(i);return r?n>e.start&&(n===e.end||n>e.end&&a):n===e.end||n>e.end&&n<=e.end+1&&a}let i=t.value.slice(n,e.start),o=/^\s*$/.test(i);return r?n>=e.start&&n<e.end||n<e.start&&o:n===e.start||n<e.start&&n>=e.start-1&&o});if(o){e.preventDefault();let i=r?a?o.start:o.end:a?n>o.end?o.end:o.start:n<o.start?o.start:o.end;t.setSelectionRange(i,i);return}}if((e.key===`Backspace`||e.key===`Delete`)&&a){let a=t.value.slice(0,n)+t.value.slice(r),o=i.mentions.value.filter(e=>e.start>=n&&e.start<r||e.end>n&&e.end<=r);if(o.length>0){e.preventDefault(),t.value=a,i.inputValue.value=a,i.value.value=i.value.value.filter(e=>!o.some(t=>t.value===e)),i.removeMentions(o),t.setSelectionRange(n,n);return}}if(e.key===`Backspace`&&!i.open.value&&!a){let r=e.metaKey||e.ctrlKey,a=i.mentions.value.find(e=>{if(!r)return n===e.end||n===e.end+1&&t.value[e.end]===` `||n>e.start&&n<=e.end;let i=t.value.slice(e.end,n);return e.end<=n&&/^\s*$/.test(i)});if(a){let n=t.value[a.end]===` `;e.preventDefault();let r=t.value.slice(0,a.start)+t.value.slice(a.end+ +!!n);t.value=r,i.inputValue.value=r,i.value.value=q(i.value.value,a.value),i.removeMentions([a]),t.setSelectionRange(a.start,a.start);return}}if(i.open.value)switch([`ArrowDown`,`ArrowUp`,`Enter`,`Escape`,`Tab`,`Home`,`End`].includes(e.key)&&e.key!==`Tab`&&e.preventDefault(),e.key){case`Enter`:if(i.highlightedItem.value){e.preventDefault();let r=t.value.lastIndexOf(i.trigger.value,n);r!==-1&&i.addMention(i.highlightedItem.value.value,r)}else d();break;case`Tab`:if(i.modal.value&&i.highlightedItem.value){e.preventDefault();let r=t.value.lastIndexOf(i.trigger.value,n);r!==-1&&i.addMention(i.highlightedItem.value.value,r)}else d();break;case`ArrowDown`:i.moveHighlight(i.highlightedItem.value?`next`:`first`);break;case`ArrowUp`:i.moveHighlight(i.highlightedItem.value?`prev`:`last`);break;case`Home`:!e.metaKey&&!e.ctrlKey&&i.moveHighlight(`first`);break;case`End`:!e.metaKey&&!e.ctrlKey&&i.moveHighlight(`last`);break;case`Escape`:d()}}function D(){if(i.disabled.value||i.readonly.value)return;let e=i.inputRef.value;e&&m(e)}function O(e){if(i.disabled.value||i.readonly.value)return;let t=e.currentTarget;if(!t.value.length)return;let n=t.getBoundingClientRect(),r=window.getComputedStyle(t),a=Number.parseFloat(r.paddingLeft||`0`),o=e.clientX-n.left-a,c=s(t.value,t)/t.value.length,l=Math.round(o/c),u=i.mentions.value.find(e=>l>=e.start&&l<e.end);u&&(e.preventDefault(),requestAnimationFrame(()=>{t.setSelectionRange(u.end,u.end)}))}function k(e){if(i.disabled.value||i.readonly.value)return;let n=e.currentTarget,r=e.clipboardData?.getData(`text`)??``,a=n.selectionStart??0,o=n.selectionEnd??a;if(r.indexOf(i.trigger.value)===-1)return;e.preventDefault();let s=r.split(i.trigger.value),c=s[0]??``;requestAnimationFrame(async()=>{i.isPasting.value=!0,i.setOpen(!0),await t();let e=i.getEnabledItems(),l=[],u=[...i.value.value],d=r.match(/\s+$/)?.[0]??``;for(let t=1;t<s.length;t++){let n=s[t];if(!n)continue;let r=n.split(/(\s+)/),o=``,f=``,p=``,m=!1;for(let t=r.length;t>0;t--){let n=r.slice(0,t).filter((e,t)=>t%2==0),i=n.join(` `).trim();if(!i||!e.find(e=>G(e.value)===G(i)))continue;o=i;let a=n.length*2-1,s=r[a],c=r[a+1];s&&/^\s+/.test(s)&&c?(f=s,p=r.slice(a+1).join(``)):p=r.slice(a).join(``),m=!0;break}let h=a+c.length;if(m){let n=e.find(e=>G(e.value)===G(o));if(n){let e=`${i.trigger.value}${n.label}`,r=t===s.length-1&&!p;c+=e+f+p+(r?d:``),u.push(n.value),l.push({value:n.value,label:n.label,start:h,end:h+e.length})}}else{let e=r[0]??``,n=r[1]??``;f=/^\s+/.test(n)?n:``,p=r.slice(2).join(``);let a=t===s.length-1;c+=`${i.trigger.value}${e}${f}${p}${a?d:``}`}}let f=n.value.slice(0,a)+c+n.value.slice(o);n.value=f,i.inputValue.value=f,l.length>0&&(i.value.value=u,i.setMentions(e=>[...e,...l]));let p=a+c.length;n.setSelectionRange(p,p),i.isPasting.value=!1,i.setOpen(!1)})}return r(()=>{i.inputRef.value=a.value}),c(()=>{i.inputRef.value===a.value&&(i.inputRef.value=null)}),(e,t)=>(f(),T(`div`,ie,[z(re),(f(),A(g(o.value),E({id:y(i).inputId,ref_key:`inputRef`,ref:a},e.$attrs,{"data-slot":`mention-input`,role:`combobox`,autocomplete:`off`,"aria-expanded":y(i).open.value,"aria-controls":y(i).listId,"aria-labelledby":y(i).labelId,"aria-autocomplete":`list`,"aria-activedescendant":y(i).highlightedItem.value?.id,"aria-disabled":y(i).disabled.value,"aria-readonly":y(i).readonly.value,disabled:y(i).disabled.value,readonly:y(i).readonly.value,dir:y(i).dir.value,rows:n.as===`textarea`?n.rows:void 0,type:n.as===`input`?n.type:void 0,value:y(i).inputValue.value,class:y(p)(n.class),onBeforeinput:C,onInput:h,onClick:_,onCut:v,onFocus:b,onKeydown:w,onPaste:k,onPointerdown:O,onSelect:D}),null,16,[`id`,`aria-expanded`,`aria-controls`,`aria-labelledby`,`aria-activedescendant`,`aria-disabled`,`aria-readonly`,`disabled`,`readonly`,`dir`,`rows`,`type`,`value`,`class`]))]))}}),oe=R({__name:`MentionItem`,props:{value:{},label:{},disabled:{type:Boolean,default:!1},class:{type:[Boolean,null,String,Object,Array]},asChild:{type:Boolean},as:{type:[String,Object,Function],default:`div`}},setup(t){let n=t,r=H(`MentionItem`),i=x(null),a=M(),o=S(()=>n.label??n.value),s=S(()=>n.disabled||r.disabled.value),l=S(()=>r.isItemVisible(n.value)),u=S(()=>r.highlightedId.value===a),d=S(()=>r.value.value.includes(n.value));e(()=>{if(!n.value)throw Error("`MentionItem` value cannot be an empty string");r.upsertItem({id:a,ref:i,value:n.value,label:o.value,disabled:s.value})}),c(()=>{r.removeItem(a)});function m(){if(s.value)return;let e=r.inputRef.value;if(!e)return;let t=e.selectionStart??0,i=e.value.lastIndexOf(r.trigger.value,t);i!==-1&&r.addMention(n.value,i)}function g(e){if(s.value)return;let t=e.target;t&&(t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId),e.button===0&&!e.ctrlKey&&e.preventDefault())}function v(){s.value||r.setHighlightedId(a)}return(e,r)=>(f(),A(y(_),{id:y(a),ref_key:`itemRef`,ref:i,"data-slot":`mention-item`,as:t.as,"as-child":t.asChild,role:`option`,"aria-selected":d.value,"data-selected":d.value?``:void 0,"data-highlighted":u.value?``:void 0,"data-disabled":s.value?``:void 0,class:F(y(p)(n.class)),style:b({display:l.value?void 0:`none`}),onClick:m,onPointerdown:g,onPointermove:v},{default:C(()=>[h(e.$slots,`default`,{},()=>[I(L(o.value),1)])]),_:3},8,[`id`,`as`,`as-child`,`aria-selected`,`data-selected`,`data-highlighted`,`data-disabled`,`class`,`style`]))}}),se=R({__name:`MentionLabel`,props:{for:{},asChild:{type:Boolean},as:{type:[String,Object,Function]},class:{type:[Boolean,null,String,Object,Array]}},setup(e){let t=e,n=H(`MentionLabel`),r=s(t,`class`,`for`);return(e,a)=>(f(),A(y(i),E({id:y(n).labelId,"data-slot":`mention-label`,for:y(n).inputId},y(r),{class:y(p)(`flex items-center gap-2 text-sm leading-none font-medium select-none`,t.class)}),{default:C(()=>[h(e.$slots,`default`)]),_:3},16,[`id`,`for`,`class`]))}}),Q=R({__name:`MentionPortal`,props:{container:{}},setup(e){let t=e;return(e,n)=>(f(),A(O,{to:t.container??`body`},[h(e.$slots,`default`)],8,[`to`]))}}),ce=[`name`,`value`,`disabled`,`readonly`,`required`],le=R({__name:`MentionRoot`,props:{class:{type:[Boolean,null,String,Object,Array]},value:{},defaultValue:{},open:{type:Boolean},defaultOpen:{type:Boolean,default:!1},inputValue:{},trigger:{default:`@`},dir:{},disabled:{type:Boolean,default:!1},exactMatch:{type:Boolean,default:!1},loop:{type:Boolean,default:!1},modal:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},required:{type:Boolean,default:!1},name:{},onFilter:{}},emits:[`update:value`,`update:open`,`update:inputValue`],setup(e,{emit:t}){let r=e,i=t,o=v(`rootRef`),s=x(null),c=x(null),u=x(null),p=x(``),m=x(null),g=x([]),b=x([]),w=x(!1),E=a(r,`open`,i,{passive:!0,defaultValue:r.defaultOpen}),D=a(r,`value`,i,{passive:!0,defaultValue:r.defaultValue?[...r.defaultValue]:[]}),O=a(r,`inputValue`,i,{passive:!0,defaultValue:``}),k=l({observe:!0}),j=S(()=>r.dir??(k.value===`rtl`?`rtl`:`ltr`)),N=S(()=>r.disabled),I=S(()=>r.readonly),L=S(()=>r.loop),R=S(()=>r.modal),z=S(()=>r.trigger),B=M(),H=M(),U=M(),W=S(()=>new Set(te(g.value,p.value,r.exactMatch,r.onFilter))),G=S(()=>g.value.filter(e=>W.value.has(e.value))),K=S(()=>G.value.filter(e=>!e.disabled)),q=S(()=>g.value.find(e=>e.id===m.value)??null);function J(){E.value=!1,m.value=null,u.value=null,p.value=``}function Y(e){e&&p.value&&G.value.length===0||(E.value=e,e?m.value=K.value[0]?.id??null:(m.value=null,u.value=null))}function X(e){p.value=e}function Z(e){u.value=e}function re(e){m.value=e}function ie(e){let t=K.value;if(t.length===0){m.value=null;return}let n=t.findIndex(e=>e.id===m.value);if(e===`first`){m.value=t[0]?.id??null;return}if(e===`last`){m.value=t.at(-1)?.id??null;return}let r=e===`next`?0:t.length-1;if(n===-1){m.value=t[r]?.id??null;return}let i=n+(e===`next`?1:-1);i=L.value?(i+t.length)%t.length:Math.max(0,Math.min(t.length-1,i)),m.value=t[i]?.id??null}function ae(e){let t=g.value,n=t.findIndex(t=>t.id===e.id);if(n===-1){g.value=[...t,e];return}let r=t[n];r&&r.ref===e.ref&&r.value===e.value&&r.label===e.label&&r.disabled===e.disabled||(g.value=t.map((t,r)=>r===n?e:t))}function oe(e){g.value=g.value.filter(t=>t.id!==e)}function se(e){return W.value.has(e)}function Q(){return g.value.filter(e=>!e.disabled)}function le(e){b.value=typeof e==`function`?e(b.value):e}function ue(e){b.value=ne(b.value,e)}function $(e,t){let n=s.value;if(!n)return;let r=Q().find(t=>t.value===e);if(!r)return;let i=r.label??e,a=`${z.value}${i}`,o=n.value.slice(0,t),c=n.selectionStart??t,l=`${o}${a} ${n.value.slice(c)}`,u=a.length+1,d={value:e,label:i,start:t,end:t+a.length};b.value=[...b.value.map(e=>e.start>=c?{...e,start:e.start+u,end:e.end+u}:e),d],n.value=l,O.value=l,D.value=[...D.value,e];let f=t+a.length+1;n.setSelectionRange(f,f),n.focus(),J()}return d(()=>E.value,e=>{e?m.value=K.value[0]?.id??null:(m.value=null,u.value=null)}),d(()=>[p.value,G.value.length],([e,t])=>{E.value&&e&&t===0&&J()}),d(()=>K.value.map(e=>e.id).join(`,`),()=>{E.value&&(m.value&&K.value.some(e=>e.id===m.value)||(m.value=K.value[0]?.id??null))}),ee(V,{open:E,value:D,inputValue:O,searchTerm:p,trigger:z,highlightedId:m,highlightedItem:q,mentions:b,visibleItems:G,visibleEnabledItems:K,dir:j,disabled:N,readonly:I,loop:L,modal:R,inputId:B,labelId:H,listId:U,rootRef:o,inputRef:s,listRef:c,virtualAnchor:u,isPasting:w,closeMenu:J,setOpen:Y,setSearchTerm:X,setVirtualAnchor:Z,setHighlightedId:re,moveHighlight:ie,upsertItem:ae,removeItem:oe,isItemVisible:se,getEnabledItems:Q,addMention:$,setMentions:le,removeMentions:ue}),(e,t)=>(f(),A(y(_),{ref_key:`rootRef`,ref:o,"data-slot":`mention-root`,as:`div`,class:F(r.class)},{default:C(()=>[h(e.$slots,`default`,{open:y(E),inputValue:y(O),value:y(D),searchTerm:p.value,visibleItems:G.value,highlightedItem:q.value}),(f(!0),T(P,null,n(y(D),(e,t)=>(f(),T(`input`,{key:`${e}-${t}`,type:`hidden`,name:r.name,value:e,disabled:N.value,readonly:I.value,required:r.required&&t===0},null,8,ce))),128))]),_:3},8,[`class`]))}}),ue={class:`truncate`},$=R({name:`BuiltInMention`,inheritAttrs:!1,__name:`index`,props:u({items:{},label:{},placeholder:{},rows:{default:4},inputAs:{default:`textarea`},class:{type:[Boolean,null,String,Object,Array]},labelClass:{type:[Boolean,null,String,Object,Array]},inputClass:{type:[Boolean,null,String,Object,Array]},contentClass:{type:[Boolean,null,String,Object,Array]},itemClass:{type:[Boolean,null,String,Object,Array]},trigger:{default:`@`},disabled:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},required:{type:Boolean,default:!1},name:{},exactMatch:{type:Boolean,default:!1},loop:{type:Boolean,default:!1},modal:{type:Boolean,default:!1},defaultOpen:{type:Boolean,default:!1}},{modelValue:{default:``},modelModifiers:{},value:{default:()=>[]},valueModifiers:{},open:{type:Boolean,default:!1},openModifiers:{}}),emits:[`update:modelValue`,`update:value`,`update:open`],setup(e){let t=e,r=o(e,`modelValue`),i=o(e,`value`),a=o(e,`open`);return(e,o)=>(f(),A(y(le),E(e.$attrs,{"input-value":r.value,"onUpdate:inputValue":o[0]||(o[0]=e=>r.value=e),value:i.value,"onUpdate:value":o[1]||(o[1]=e=>i.value=e),open:a.value,"onUpdate:open":o[2]||(o[2]=e=>a.value=e),trigger:t.trigger,disabled:t.disabled,readonly:t.readonly,required:t.required,name:t.name,"exact-match":t.exactMatch,loop:t.loop,modal:t.modal,"default-open":t.defaultOpen,class:y(p)(`grid gap-2`,t.class)}),{default:C(({highlightedItem:r})=>[e.$slots.label||t.label?(f(),A(y(se),{key:0,class:F(y(p)(`text-foreground`,t.labelClass))},{default:C(()=>[h(e.$slots,`label`,{},()=>[I(L(t.label),1)])]),_:3},8,[`class`])):k(``,!0),z(y(ae),{as:t.inputAs,rows:t.rows,placeholder:t.placeholder,class:F(y(p)(`border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 min-h-24 w-full resize-y rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50`,t.inputAs===`input`?`min-h-9 resize-none py-1.5`:``,t.inputClass))},null,8,[`as`,`rows`,`placeholder`,`class`]),z(y(Q),null,{default:C(()=>[z(y(Y),{class:F(y(p)(`bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 z-2000 max-h-72 min-w-[12rem] overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md`,t.contentClass))},{default:C(()=>[(f(!0),T(P,null,n(t.items,n=>(f(),A(y(oe),{key:n.value,value:n.value,label:n.label,disabled:n.disabled,class:F(y(p)(`relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none transition-colors focus:bg-accent focus:text-accent-foreground hover:bg-accent hover:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[selected]:font-medium data-[disabled]:pointer-events-none data-[disabled]:opacity-50`,t.itemClass))},{default:C(()=>[h(e.$slots,`item`,{item:n,selected:i.value.includes(n.value),highlighted:r?.value===n.value,disabled:!!n.disabled},()=>[w(`span`,ue,L(n.label??n.value),1)])]),_:2},1032,[`value`,`label`,`disabled`,`class`]))),128))]),_:2},1032,[`class`])]),_:2},1024)]),_:3},16,[`input-value`,`value`,`open`,`trigger`,`disabled`,`readonly`,`required`,`name`,`exact-match`,`loop`,`modal`,`default-open`,`class`]))}}),de={class:`space-y-4`},fe={class:`p-4 border rounded-lg border-dashed bg-muted/20 space-y-3`},pe={class:`space-y-1`},me={class:`text-sm min-h-6`},he={class:`space-y-2`},ge={class:`flex flex-wrap gap-2`},_e={key:0,class:`text-sm text-muted-foreground`},ve=R({__name:`_basic`,setup(e){let t=D(``),r=D([]),i=[{value:`linyue`,label:`林岳`},{value:`olivia`,label:`Olivia Chen`},{value:`jayden`,label:`Jayden Wu`},{value:`cici`,label:`Cici Xu`},{value:`mika`,label:`Mika Tan`,disabled:!0}],a=S(()=>i.filter(e=>r.value.includes(e.value)));return(e,o)=>(f(),T(`div`,de,[z($,{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=e=>t.value=e),value:r.value,"onUpdate:value":o[1]||(o[1]=e=>r.value=e),label:`项目讨论`,placeholder:`输入 @ 选择协作者，例如 @lin`,items:i},null,8,[`modelValue`,`value`]),w(`div`,fe,[w(`div`,pe,[o[2]||(o[2]=w(`div`,{class:`text-xs text-muted-foreground tracking-wide uppercase`},` 当前输入 `,-1)),w(`div`,me,L(t.value||`暂无内容`),1)]),w(`div`,he,[o[3]||(o[3]=w(`div`,{class:`text-xs text-muted-foreground tracking-wide uppercase`},` 命中的提及值 `,-1)),w(`div`,ge,[(f(!0),T(P,null,n(a.value,e=>(f(),T(`span`,{key:e.value,class:`text-xs text-secondary-foreground px-2 py-0.5 rounded-full bg-secondary inline-flex items-center`},L(e.label)+` · `+L(e.value),1))),128)),a.value.length===0?(f(),T(`span`,_e,` 还没有选择任何成员 `)):k(``,!0)])])])]))}}),ye=`<script setup lang="ts">
import { computed, ref } from 'vue'
// 组件实际使用时无需手动导入，框架会自动导入
import FaMention from '../index.vue'

const message = ref('')
const mentions = ref<string[]>([])

const people = [
  { value: 'linyue', label: '林岳' },
  { value: 'olivia', label: 'Olivia Chen' },
  { value: 'jayden', label: 'Jayden Wu' },
  { value: 'cici', label: 'Cici Xu' },
  { value: 'mika', label: 'Mika Tan', disabled: true },
]

const selectedPeople = computed(() => {
  return people.filter(item => mentions.value.includes(item.value))
})
<\/script>

<template>
  <div class="space-y-4">
    <FaMention
      v-model="message"
      v-model:value="mentions"
      label="项目讨论"
      placeholder="输入 @ 选择协作者，例如 @lin"
      :items="people"
    />
    <div class="p-4 border rounded-lg border-dashed bg-muted/20 space-y-3">
      <div class="space-y-1">
        <div class="text-xs text-muted-foreground tracking-wide uppercase">
          当前输入
        </div>
        <div class="text-sm min-h-6">
          {{ message || '暂无内容' }}
        </div>
      </div>
      <div class="space-y-2">
        <div class="text-xs text-muted-foreground tracking-wide uppercase">
          命中的提及值
        </div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="item in selectedPeople"
            :key="item.value"
            class="text-xs text-secondary-foreground px-2 py-0.5 rounded-full bg-secondary inline-flex items-center"
          >
            {{ item.label }} · {{ item.value }}
          </span>
          <span
            v-if="selectedPeople.length === 0"
            class="text-sm text-muted-foreground"
          >
            还没有选择任何成员
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
`,be={class:`space-y-4`},xe={class:`flex gap-3 w-full items-center`},Se={class:`flex-1 min-w-0`},Ce={class:`text-sm font-medium truncate`},we={class:`text-xs text-muted-foreground truncate`},Te={key:0,class:`text-xs text-secondary-foreground px-2 py-0.5 rounded-full bg-secondary inline-flex items-center`},Ee=R({__name:`_custom-item`,setup(e){let t=D(``),n=D([]),r=[{value:`lucas`,label:`Lucas He`},{value:`nora`,label:`Nora Lin`},{value:`stella`,label:`Stella Yang`},{value:`harper`,label:`Harper Qiu`}],i={lucas:{email:`lucas.he@fantastic.dev`,role:`Frontend`},nora:{email:`nora.lin@fantastic.dev`,role:`Design`},stella:{email:`stella.yang@fantastic.dev`,role:`QA`},harper:{email:`harper.qiu@fantastic.dev`,role:`PM`}};function a(e){return e.split(/\s+/).slice(0,2).map(e=>e[0]?.toUpperCase()??``).join(``)}return(e,o)=>(f(),T(`div`,be,[z($,{modelValue:t.value,"onUpdate:modelValue":o[0]||(o[0]=e=>t.value=e),value:n.value,"onUpdate:value":o[1]||(o[1]=e=>n.value=e),label:`Code Review`,placeholder:`在评论里 @ reviewer`,items:r},{item:C(({item:e,selected:t,highlighted:n})=>[w(`div`,xe,[w(`div`,{class:F([`text-[11px] font-semibold border rounded-full flex-center size-8 transition-colors`,n?`border-primary/40 bg-primary/12 text-primary`:`border-border bg-background text-foreground`])},L(a(e.label??e.value)),3),w(`div`,Se,[w(`div`,Ce,L(e.label??e.value),1),w(`div`,we,L(i[e.value]?.role)+` · `+L(i[e.value]?.email),1)]),t?(f(),T(`span`,Te,` 已选 `)):k(``,!0)])]),_:1},8,[`modelValue`,`value`]),o[2]||(o[2]=w(`div`,{class:`text-sm text-muted-foreground p-4 border rounded-lg bg-card`}," 自定义 `#item` 插槽后，可以保留基础键盘导航和插入逻辑，只重绘候选项外观。 ",-1))]))}}),De=`<script setup lang="ts">
import { ref } from 'vue'
// 组件实际使用时无需手动导入，框架会自动导入
import FaMention from '../index.vue'

const content = ref('')
const mentions = ref<string[]>([])

const reviewers = [
  { value: 'lucas', label: 'Lucas He' },
  { value: 'nora', label: 'Nora Lin' },
  { value: 'stella', label: 'Stella Yang' },
  { value: 'harper', label: 'Harper Qiu' },
]

const directory: Record<string, { email: string, role: string }> = {
  lucas: {
    email: 'lucas.he@fantastic.dev',
    role: 'Frontend',
  },
  nora: {
    email: 'nora.lin@fantastic.dev',
    role: 'Design',
  },
  stella: {
    email: 'stella.yang@fantastic.dev',
    role: 'QA',
  },
  harper: {
    email: 'harper.qiu@fantastic.dev',
    role: 'PM',
  },
}

function getInitials(label: string) {
  return label
    .split(/\\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('')
}
<\/script>

<template>
  <div class="space-y-4">
    <FaMention
      v-model="content"
      v-model:value="mentions"
      label="Code Review"
      placeholder="在评论里 @ reviewer"
      :items="reviewers"
    >
      <template #item="{ item, selected, highlighted }">
        <div class="flex gap-3 w-full items-center">
          <div
            class="text-[11px] font-semibold border rounded-full flex-center size-8 transition-colors"
            :class="highlighted ? 'border-primary/40 bg-primary/12 text-primary' : 'border-border bg-background text-foreground'"
          >
            {{ getInitials(item.label ?? item.value) }}
          </div>
          <div class="flex-1 min-w-0">
            <div class="text-sm font-medium truncate">
              {{ item.label ?? item.value }}
            </div>
            <div class="text-xs text-muted-foreground truncate">
              {{ directory[item.value]?.role }} · {{ directory[item.value]?.email }}
            </div>
          </div>
          <span
            v-if="selected"
            class="text-xs text-secondary-foreground px-2 py-0.5 rounded-full bg-secondary inline-flex items-center"
          >
            已选
          </span>
        </div>
      </template>
    </FaMention>
    <div class="text-sm text-muted-foreground p-4 border rounded-lg bg-card">
      自定义 \`#item\` 插槽后，可以保留基础键盘导航和插入逻辑，只重绘候选项外观。
    </div>
  </div>
</template>
`,Oe={class:`space-y-4`},ke={class:`flex flex-wrap gap-2`},Ae={key:0,class:`text-sm text-muted-foreground`},je=[{title:`基础`,component:ve,componentRaw:ye},{title:`自定义候选项`,component:Ee,componentRaw:De},{title:`单行输入与自定义触发词`,component:R({__name:`_single-line-trigger`,setup(e){let t=D(``),r=D([]),i=[{value:`FE-128`,label:`FE-128 登录页联调`},{value:`FE-204`,label:`FE-204 权限菜单重构`},{value:`OPS-32`,label:`OPS-32 发布流水线巡检`},{value:`UX-19`,label:`UX-19 暗色主题验收`}];return(e,a)=>(f(),T(`div`,Oe,[z($,{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=e=>t.value=e),value:r.value,"onUpdate:value":a[1]||(a[1]=e=>r.value=e),"input-as":`input`,trigger:`#`,label:`更新标题`,placeholder:`输入 # 关联任务，例如 #FE`,items:i},null,8,[`modelValue`,`value`]),w(`div`,ke,[(f(!0),T(P,null,n(r.value,e=>(f(),T(`span`,{key:e,class:`text-xs text-foreground px-2 py-0.5 border rounded-full bg-background inline-flex items-center`},L(e),1))),128)),r.value.length===0?(f(),T(`span`,Ae,` 尚未关联任务 `)):k(``,!0)])]))}}),componentRaw:`<script setup lang="ts">
import { ref } from 'vue'
// 组件实际使用时无需手动导入，框架会自动导入
import FaMention from '../index.vue'

const subject = ref('')
const linkedIssues = ref<string[]>([])

const issues = [
  { value: 'FE-128', label: 'FE-128 登录页联调' },
  { value: 'FE-204', label: 'FE-204 权限菜单重构' },
  { value: 'OPS-32', label: 'OPS-32 发布流水线巡检' },
  { value: 'UX-19', label: 'UX-19 暗色主题验收' },
]
<\/script>

<template>
  <div class="space-y-4">
    <FaMention
      v-model="subject"
      v-model:value="linkedIssues"
      input-as="input"
      trigger="#"
      label="更新标题"
      placeholder="输入 # 关联任务，例如 #FE"
      :items="issues"
    />
    <div class="flex flex-wrap gap-2">
      <span
        v-for="issue in linkedIssues"
        :key="issue"
        class="text-xs text-foreground px-2 py-0.5 border rounded-full bg-background inline-flex items-center"
      >
        {{ issue }}
      </span>
      <span
        v-if="linkedIssues.length === 0"
        class="text-sm text-muted-foreground"
      >
        尚未关联任务
      </span>
    </div>
  </div>
</template>
`}],Me=R({__name:`mention`,setup(e){let{t}=N();return(e,r)=>{let i=B,a=j;return f(),T(`div`,null,[z(i,{title:y(t)(`route.componentPro.mention`),description:`FaMention`},null,8,[`title`]),(f(!0),T(P,null,n(y(je),e=>(f(),A(a,{key:e.title,code:e.componentRaw,title:e.title},{default:C(()=>[(f(),A(g(e.component)))]),_:2},1032,[`code`,`title`]))),128))])}}});export{Me as default};