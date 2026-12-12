import{r as h}from"./index.DBy5LfQW.js";var x={exports:{}},m={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k;function R(){if(k)return m;k=1;var u=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function c(p,r,a){var s=null;if(a!==void 0&&(s=""+a),r.key!==void 0&&(s=""+r.key),"key"in r){a={};for(var t in r)t!=="key"&&(a[t]=r[t])}else a=r;return r=a.ref,{$$typeof:u,type:p,key:s,ref:r!==void 0?r:null,props:a}}return m.Fragment=o,m.jsx=c,m.jsxs=c,m}var w;function E(){return w||(w=1,x.exports=R()),x.exports}var e=E();/**
 * @license @tabler/icons-react v3.48.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var M={outline:{xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},filled:{xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"currentColor",stroke:"none"}};/**
 * @license @tabler/icons-react v3.48.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=(u,o,c,p)=>{const r=h.forwardRef(({color:a="currentColor",size:s=24,stroke:t=2,title:n,className:l,children:i,...y},j)=>h.createElement("svg",{ref:j,...M[u],width:s,height:s,className:["tabler-icon",`tabler-icon-${o}`,l].filter(Boolean).join(" "),strokeWidth:t,stroke:a,...y},[n&&h.createElement("title",{key:"svg-title"},n),...p.map(([b,_])=>h.createElement(b,_)),...Array.isArray(i)?i:[i]]));return r.displayName=`${c}`,r};/**
 * @license @tabler/icons-react v3.48.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=[["path",{d:"M17 7l-10 10",key:"svg-0"}],["path",{d:"M8 7l9 0l0 9",key:"svg-1"}]],f=v("outline","arrow-up-right","ArrowUpRight",N);/**
 * @license @tabler/icons-react v3.48.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["path",{d:"M6 9l6 6l6 -6",key:"svg-0"}]],$=v("outline","chevron-down","ChevronDown",A);/**
 * @license @tabler/icons-react v3.48.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2",key:"svg-0"}],["path",{d:"M7 11l5 5l5 -5",key:"svg-1"}],["path",{d:"M12 4l0 12",key:"svg-2"}]],C=v("outline","download","Download",q);/**
 * @license @tabler/icons-react v3.48.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"M12 8l0 4l2 2",key:"svg-0"}],["path",{d:"M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5",key:"svg-1"}]],S=v("outline","history","History",D);/**
 * @license @tabler/icons-react v3.48.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=[["path",{d:"M7 16.5l-5 -3l5 -3l5 3v5.5l-5 3l0 -5.5",key:"svg-0"}],["path",{d:"M2 13.5v5.5l5 3",key:"svg-1"}],["path",{d:"M7 16.545l5 -3.03",key:"svg-2"}],["path",{d:"M17 16.5l-5 -3l5 -3l5 3v5.5l-5 3l0 -5.5",key:"svg-3"}],["path",{d:"M12 19l5 3",key:"svg-4"}],["path",{d:"M17 16.5l5 -3",key:"svg-5"}],["path",{d:"M12 13.5v-5.5l-5 -3l5 -3l5 3v5.5",key:"svg-6"}],["path",{d:"M7 5.03v5.455",key:"svg-7"}],["path",{d:"M12 8l5 -3",key:"svg-8"}]],P=v("outline","packages","Packages",I),g="V2.6",d={version:g,channel:"正式版",github:`https://github.com/SnowLeopard-Elysia/SnowLeopard-Vision/releases/tag/${g}`,offline:"https://pan.quark.cn/s/7379c2033706",history:"https://pan.quark.cn/s/a221d02a4c99",clouds:{quark:"https://pan.quark.cn/s/361fabfa3840",baidu:"https://pan.baidu.com/s/1nwuFWRNDRiFspM3G-RWmAw?pwd=depq",xunlei:"https://pan.xunlei.com/s/VP8g7VclPVAwQuPT5p-tIWYsA1?pwd=qiz6"}},T={release:{title:`${d.version} ${d.channel}`,description:"安装版与免安装版，按需选择一种下载。",button:`下载 ${d.version}`,sources:[{name:"夸克网盘",note:"",url:d.clouds.quark},{name:"迅雷网盘",note:"",url:d.clouds.xunlei},{name:"百度网盘",note:"",url:d.clouds.baidu},{name:"GitHub Releases",note:"",url:d.github}]},history:{title:"历史版本",description:"如需兼容旧环境或回退，可在这里下载历史版本。",button:"查看历史版本",sources:[{name:"夸克网盘",note:"",url:d.history}]}};function z({type:u}){const o=T[u],[c,p]=h.useState(0),r=o.sources[c],a=o.sources.length>1,s=h.useRef(null);return h.useEffect(()=>{if(!a)return;const t=n=>{s.current?.contains(n.target)||s.current?.removeAttribute("open")};return document.addEventListener("pointerdown",t),()=>document.removeEventListener("pointerdown",t)},[a]),u==="history"?e.jsxs("div",{className:"download-extras",children:[e.jsxs("a",{href:d.offline,target:"_blank",rel:"noreferrer","data-download-link":!0,title:"通过夸克网盘下载额外内容离线包",children:[e.jsx(P,{size:18,"aria-hidden":"true"}),e.jsx("span",{children:"额外内容离线包"}),e.jsx(f,{size:16,"aria-hidden":"true"})]}),e.jsxs("a",{href:r.url,target:"_blank",rel:"noreferrer","data-download-link":!0,title:o.description,children:[e.jsx(S,{size:18,"aria-hidden":"true"}),e.jsx("span",{children:o.button}),e.jsx(f,{size:16,"aria-hidden":"true"})]})]}):e.jsxs("article",{className:`download-card download-card--${u}`,"data-download-card":!0,children:[e.jsxs("div",{className:"download-card__head",children:[e.jsx("h3",{children:o.title}),e.jsx("p",{children:o.description})]}),a&&e.jsxs("div",{className:"download-select",children:[e.jsx("span",{className:"source-label",children:"下载来源"}),e.jsxs("details",{className:"source-picker",ref:s,onKeyDown:t=>{t.key==="Escape"&&(s.current.removeAttribute("open"),s.current.querySelector("summary").focus())},children:[e.jsxs("summary",{"aria-label":`${o.title} 下载来源：${r.name}`,children:[e.jsx("span",{children:r.name}),r.note&&e.jsx("small",{children:r.note}),e.jsx($,{size:18,"aria-hidden":"true"})]}),e.jsx("div",{className:"source-options",role:"group","aria-label":"选择下载来源",onKeyDown:t=>{const n=[...t.currentTarget.querySelectorAll("a")],l=n.indexOf(document.activeElement);let i;t.key==="ArrowDown"&&(i=(l+1)%n.length),t.key==="ArrowUp"&&(i=(l-1+n.length)%n.length),t.key==="Home"&&(i=0),t.key==="End"&&(i=n.length-1),i!==void 0&&(t.preventDefault(),n[i].focus())},children:o.sources.map((t,n)=>e.jsxs("a",{href:t.url,target:"_blank",rel:"noreferrer","aria-current":n===c?"true":void 0,onClick:l=>{l.ctrlKey||l.metaKey||l.shiftKey||l.altKey||(l.preventDefault(),p(n),s.current.removeAttribute("open"),s.current.querySelector("summary").focus())},children:[e.jsx("span",{children:t.name}),t.note&&e.jsx("small",{children:t.note}),e.jsx("span",{className:"source-check","aria-hidden":"true","data-selected":n===c})]},t.name))})]})]}),e.jsxs("a",{className:"download-button",href:r.url,target:"_blank",rel:"noreferrer","data-download-link":!0,children:[e.jsx("span",{className:"download-button__label",children:o.button}),e.jsx(C,{size:20,"aria-hidden":"true"})]})]})}export{z as default};
