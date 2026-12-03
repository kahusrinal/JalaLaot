import{G as e,K as t,T as n,W as r,t as i}from"./client-BWu328fj.js";import{t as a}from"./4P8onrt99bWKBDQEGKzorS.frame-CMQUpRll.js";import{t as o}from"./xoXWeG8hJQv9NnvAmusjpx.frame-B3Imsw9e.js";import{t as s}from"./iMyZEjZT9eNFcbNu3JfEFw.frame-CGdVkrp7.js";import{t as c}from"./7L483XaUtZDwQV2Rs6Ct2y.frame-AZDtosNT.js";import{t as l}from"./ecMrc2FGCZdxhpoGnHLyam.frame-DjLwhV-X.js";var u=e({argTypes:()=>b,args:()=>y,default:()=>S,folders:()=>x,viewport:()=>`web`}),d=t(r(),1),f=n(),p=`4P8onrt99bWKBDQEGKzorS`,m=`xoXWeG8hJQv9NnvAmusjpx`,h=`iMyZEjZT9eNFcbNu3JfEFw`,g=`7L483XaUtZDwQV2Rs6Ct2y`,_=`ecMrc2FGCZdxhpoGnHLyam`,v={buyer:p,orders:m,profile:h,seller:g,admin:_},y={adatDay:!1,signedIn:!1},b={adatDay:{control:`boolean`},signedIn:{control:`boolean`}},x=[{id:`belanja`,name:`Belanja`,frames:[p,m,h]},{id:`kelola`,name:`Kelola`,frames:[g,_]}];function S(e){let{adatDay:t,signedIn:n,start:r}={...y,...e},[i,u]=(0,d.useState)(()=>r??p),b=e=>u(v[e]??p);(0,d.useEffect)(()=>{typeof window<`u`&&window.scrollTo({top:0})},[i]);let x={adatDay:t,signedIn:n,onNavigate:b};return i===m?(0,f.jsx)(o,{...x}):i===h?(0,f.jsx)(s,{...x}):i===g?(0,f.jsx)(c,{...x}):i===_?(0,f.jsx)(l,{adatDay:t,onNavigate:b}):(0,f.jsx)(a,{...x})}var C=`import React, { useEffect, useState } from 'react'

import Marketplace from '../4P8onrt99bWKBDQEGKzorS.frame'
import PesananSaya from '../xoXWeG8hJQv9NnvAmusjpx.frame'
import ProfilAlamat from '../iMyZEjZT9eNFcbNu3JfEFw.frame'
import SellerCenter from '../7L483XaUtZDwQV2Rs6Ct2y.frame'
import PanelAdminAdat from '../ecMrc2FGCZdxhpoGnHLyam.frame'
import type { View } from '../shared/jala/store'

const MARKETPLACE = '4P8onrt99bWKBDQEGKzorS'
const ORDERS = 'xoXWeG8hJQv9NnvAmusjpx'
const PROFILE = 'iMyZEjZT9eNFcbNu3JfEFw'
const SELLER_CENTER = '7L483XaUtZDwQV2Rs6Ct2y'
const ADMIN = 'ecMrc2FGCZdxhpoGnHLyam'

const FRAME_OF: Record<View, string> = {
  buyer: MARKETPLACE,
  orders: ORDERS,
  profile: PROFILE,
  seller: SELLER_CENTER,
  admin: ADMIN,
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const args = {
  adatDay: false,
  signedIn: false,
}

export const argTypes = {
  adatDay: { control: 'boolean' },
  signedIn: { control: 'boolean' },
}

export const folders = [
  { id: 'belanja', name: 'Belanja', frames: [MARKETPLACE, ORDERS, PROFILE] },
  { id: 'kelola', name: 'Kelola', frames: [SELLER_CENTER, ADMIN] },
]

type Props = Partial<typeof args> & { start?: string }

export default function JalaLaot(props: Props) {
  const { adatDay, signedIn, start } = { ...args, ...props }
  const [step, setStep] = useState(() => start ?? MARKETPLACE)
  const onNavigate = (view: View) => setStep(FRAME_OF[view] ?? MARKETPLACE)

  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
  }, [step])

  const shared = { adatDay, signedIn, onNavigate }
  if (step === ORDERS) return <PesananSaya {...shared} />
  if (step === PROFILE) return <ProfilAlamat {...shared} />
  if (step === SELLER_CENTER) return <SellerCenter {...shared} />
  if (step === ADMIN) return <PanelAdminAdat adatDay={adatDay} onNavigate={onNavigate} />
  return <Marketplace {...shared} />
}
`,w=t(i(),1),T=Object.assign({"./index.tsx":u}),E=Object.assign({}),D=Object.assign({}),O=Object.assign({}),k=Object.assign({"./index.tsx":C}),A=typeof window<`u`&&window.parent!==window;if(A){let e=Object.entries(k).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function j(){I();let e=window.location.pathname,t=L(e);if(t){let e=t.kind===`frames`?D:O,n=`./${t.explorationId}.exploration/${t.kind}/${t.takeId}.tsx`,r=`${t.explorationId}/${t.takeId}`;return t.kind===`frames`?(0,f.jsx)(N,{id:r,Frame:e[n]?.default,file:n}):(0,f.jsx)(M,{id:r,Prototype:e[n]?.default,file:n})}let n=R(e,`/frames/`);if(n){let[e,t]=n.split(`/`),r=t?`./${e}.exploration/frames/${t}.tsx`:`./${n}.frame/index.tsx`,i=(t?D:E)[r]?.default;return(0,f.jsx)(N,{id:n,Frame:i,file:r})}let r=R(e,`/prototypes/`),[i,a]=(r??``).split(`/`);if(a){let e=`./${i}.exploration/prototypes/${a}.tsx`;return(0,f.jsx)(M,{id:r??``,Prototype:O[e]?.default,file:e})}return(0,f.jsx)(M,{id:r??``,Prototype:T[`./index.tsx`]?.default,file:`./index.tsx`})}function M({id:e,Prototype:t,file:n}){let r=new URLSearchParams(window.location.search).get(`start`)??void 0,i=F(e);if(t)return(0,f.jsx)(t,{...i,start:r});let a=Object.keys(E).sort()[0],o=a?E[a]?.default:void 0;return o&&n===`./index.tsx`?(0,f.jsx)(o,{}):n in k?(0,f.jsx)(B,{message:`${n.slice(2)} has no default export.`}):(0,f.jsx)(H,{})}function N({id:e,Frame:t,file:n}){let r=P(e);return t?(0,f.jsx)(t,{...r}):n in k?(0,f.jsx)(V,{}):(0,f.jsx)(H,{})}function P(e){let[t,n]=(0,d.useState)({});return(0,d.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&r.frameId===e&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),A&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function F(e){let[t,n]=(0,d.useState)({});return(0,d.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:prototype-props`&&r.prototypeId===e&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),A&&e&&window.parent.postMessage({type:`mp:prototype-props-request`,prototypeId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function I(){(0,d.useEffect)(()=>{if(!A)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function L(e){let t=e.lastIndexOf(`/explorations/`);if(t===-1)return null;let[n,r,i]=e.slice(t+14).split(`/`).map(z);return!n||!i||r!==`frames`&&r!==`prototypes`?null:{explorationId:n,kind:r,takeId:i}}function R(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];return r?z(r):null}function z(e){try{return decodeURIComponent(e)}catch{return e}}function B({message:e}){return(0,f.jsx)(`div`,{className:`flex min-h-full w-full items-center justify-center p-6 text-center text-sm text-slate-500`,children:e})}function V(){return(0,f.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}function H(){return(0,f.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full`})}var U=document.getElementById(`root`);U&&w.createRoot(U).render((0,f.jsx)(j,{}));