
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
import{Fi as e,Ri as t,Ta as n,Ui as r,Xi as i,Yt as a,ea as o,hi as s,la as c,pn as l,ta as u,vn as d,xi as f,yi as p,yn as m}from"./index-DvWnSlvN.js";import{t as h}from"./department-B8UusG-E.js";var g=f({__name:`index`,props:{id:{default:``}},setup(n,{expose:f}){let g=n,_=c(!1),v=i(`formRef`),y=c({id:g.id,title:``}),b={title(e){return e.trim()?!0:`请输入部门名称`}};e(()=>{y.value.id!==``&&x()});function x(){_.value=!0,h.detail(y.value.id).then(e=>{_.value=!1,y.value.title=e.data.title}).catch(()=>{_.value=!1})}async function S(){return(await v.value?.validate())?.valid?(y.value.id===``?(await h.create(y.value),a().success(`模拟新增成功`)):(await h.edit(y.value),a().success(`模拟编辑成功`)),!0):!1}return f({submit:S}),(e,n)=>{let i=l,a=m,c=d,f=r(`loading`);return u((t(),s(`div`,null,[p(c,{ref_key:`formRef`,ref:v,model:y.value,"validation-schema":b,"label-placement":`right`,"label-width":120},{default:o(()=>[p(a,{name:`title`,label:`部门`,required:``},{default:o(()=>[p(i,{placeholder:`请输入部门名称`,class:`w-full`})]),_:1})]),_:1},8,[`model`])])),[[f,_.value]])}}}),_=n({default:()=>v}),v=g;export{_ as n,v as t};