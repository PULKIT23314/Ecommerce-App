import{c as n,r as x,j as a}from"./index-BJUN0R1R.js";import{g as f}from"./helpers-BsLPq3tH.js";/**
 * @license lucide-react v0.424.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=n("StarHalf",[["path",{d:"M12 17.8 5.8 21 7 14.1 2 9.3l7-1L12 2",key:"nare05"}]]);/**
 * @license lucide-react v0.424.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=n("Star",[["polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",key:"8f66p6"}]]),d=x.memo(function({rate:e,count:r}){const{full:o,half:c,empty:i}=f(e);return a.jsxs("div",{className:"flex items-center gap-1",children:[Array(o).fill(0).map((m,t)=>a.jsx(l,{className:"w-4 h-4 fill-amazon-yellow text-amazon-yellow"},"f"+t)),c===1&&a.jsx(p,{className:"w-4 h-4 fill-amazon-yellow text-amazon-yellow"}),Array(i).fill(0).map((m,t)=>a.jsx(l,{className:"w-4 h-4 text-gray-300 dark:text-gray-600"},"e"+t)),r!==void 0&&a.jsxs("span",{className:"text-xs text-amazon-blue ml-1",children:["(",r,")"]})]})});function h({message:s,onRetry:e}){return a.jsxs("div",{className:"flex flex-col items-center justify-center py-20 gap-4",children:[a.jsx("div",{className:"text-red-500 text-6xl",children:"⚠"}),a.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-300",children:s||"Something went wrong"}),e&&a.jsx("button",{onClick:e,className:"btn-primary",children:"Try Again"})]})}export{h as E,d as S};
