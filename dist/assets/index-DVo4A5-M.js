const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/TestmonialForm-BAU54pn9.js","assets/TestmonialForm-Bg6MGM2O.css","assets/LoginView-BlmPPS0I.js","assets/LoginView-2epcIlI5.css","assets/ResetPassword-Bdb_Hdem.js","assets/RegisterView-BpPtbcde.js","assets/RegisterView-CK2WuyCd.css","assets/CustomerDashboard-COgeVdiB.js","assets/CustomerDashboard-D-w_sfy0.css","assets/SubmitWork-BBvv7vIp.js","assets/Loader-Bms4SLE-.js","assets/Loader-C8XNq0oa.css","assets/Submissions--oRFl7Oh.js","assets/Submissions-tn0RQdqM.css","assets/ContactUs-DoEPY0aW.js","assets/ContactUs-CKTk72_O.css","assets/PrivacyPolicy-mpNUWFf1.js","assets/PrivacyPolicy-BWxHcoHJ.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();/**
* @vue/shared v3.5.15
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function Pu(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Le={},Ds=[],Tn=()=>{},Fw=()=>!1,tl=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),ku=t=>t.startsWith("onUpdate:"),at=Object.assign,xu=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Bw=Object.prototype.hasOwnProperty,Pe=(t,e)=>Bw.call(t,e),se=Array.isArray,Vs=t=>fo(t)==="[object Map]",Xs=t=>fo(t)==="[object Set]",Wd=t=>fo(t)==="[object Date]",pe=t=>typeof t=="function",Ye=t=>typeof t=="string",Cn=t=>typeof t=="symbol",Me=t=>t!==null&&typeof t=="object",Ug=t=>(Me(t)||pe(t))&&pe(t.then)&&pe(t.catch),Fg=Object.prototype.toString,fo=t=>Fg.call(t),$w=t=>fo(t).slice(8,-1),Bg=t=>fo(t)==="[object Object]",Ou=t=>Ye(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,xi=Pu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),nl=t=>{const e=Object.create(null);return n=>e[n]||(e[n]=t(n))},jw=/-(\w)/g,rn=nl(t=>t.replace(jw,(e,n)=>n?n.toUpperCase():"")),qw=/\B([A-Z])/g,ps=nl(t=>t.replace(qw,"-$1").toLowerCase()),rl=nl(t=>t.charAt(0).toUpperCase()+t.slice(1)),uc=nl(t=>t?`on${rl(t)}`:""),Tr=(t,e)=>!Object.is(t,e),ca=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},$g=(t,e,n,r=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:r,value:n})},Aa=t=>{const e=parseFloat(t);return isNaN(e)?t:e},Hw=t=>{const e=Ye(t)?Number(t):NaN;return isNaN(e)?t:e};let Kd;const sl=()=>Kd||(Kd=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function il(t){if(se(t)){const e={};for(let n=0;n<t.length;n++){const r=t[n],s=Ye(r)?Gw(r):il(r);if(s)for(const i in s)e[i]=s[i]}return e}else if(Ye(t)||Me(t))return t}const zw=/;(?![^(]*\))/g,Ww=/:([^]+)/,Kw=/\/\*[^]*?\*\//g;function Gw(t){const e={};return t.replace(Kw,"").split(zw).forEach(n=>{if(n){const r=n.split(Ww);r.length>1&&(e[r[0].trim()]=r[1].trim())}}),e}function st(t){let e="";if(Ye(t))e=t;else if(se(t))for(let n=0;n<t.length;n++){const r=st(t[n]);r&&(e+=r+" ")}else if(Me(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Qw="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Yw=Pu(Qw);function jg(t){return!!t||t===""}function Jw(t,e){if(t.length!==e.length)return!1;let n=!0;for(let r=0;n&&r<t.length;r++)n=os(t[r],e[r]);return n}function os(t,e){if(t===e)return!0;let n=Wd(t),r=Wd(e);if(n||r)return n&&r?t.getTime()===e.getTime():!1;if(n=Cn(t),r=Cn(e),n||r)return t===e;if(n=se(t),r=se(e),n||r)return n&&r?Jw(t,e):!1;if(n=Me(t),r=Me(e),n||r){if(!n||!r)return!1;const s=Object.keys(t).length,i=Object.keys(e).length;if(s!==i)return!1;for(const o in t){const l=t.hasOwnProperty(o),c=e.hasOwnProperty(o);if(l&&!c||!l&&c||!os(t[o],e[o]))return!1}}return String(t)===String(e)}function Du(t,e){return t.findIndex(n=>os(n,e))}const qg=t=>!!(t&&t.__v_isRef===!0),wn=t=>Ye(t)?t:t==null?"":se(t)||Me(t)&&(t.toString===Fg||!pe(t.toString))?qg(t)?wn(t.value):JSON.stringify(t,Hg,2):String(t),Hg=(t,e)=>qg(e)?Hg(t,e.value):Vs(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[r,s],i)=>(n[hc(r,i)+" =>"]=s,n),{})}:Xs(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>hc(n))}:Cn(e)?hc(e):Me(e)&&!se(e)&&!Bg(e)?String(e):e,hc=(t,e="")=>{var n;return Cn(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.15
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Et;class zg{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Et,!e&&Et&&(this.index=(Et.scopes||(Et.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){const n=Et;try{return Et=this,e()}finally{Et=n}}}on(){++this._on===1&&(this.prevScope=Et,Et=this)}off(){this._on>0&&--this._on===0&&(Et=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,r=this.scopes.length;n<r;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Wg(t){return new zg(t)}function Kg(){return Et}function Xw(t,e=!1){Et&&Et.cleanups.push(t)}let Ue;const dc=new WeakSet;class Gg{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Et&&Et.active&&Et.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,dc.has(this)&&(dc.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Yg(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Gd(this),Jg(this);const e=Ue,n=cn;Ue=this,cn=!0;try{return this.fn()}finally{Xg(this),Ue=e,cn=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Lu(e);this.deps=this.depsTail=void 0,Gd(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?dc.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Bc(this)&&this.run()}get dirty(){return Bc(this)}}let Qg=0,Oi,Di;function Yg(t,e=!1){if(t.flags|=8,e){t.next=Di,Di=t;return}t.next=Oi,Oi=t}function Vu(){Qg++}function Nu(){if(--Qg>0)return;if(Di){let e=Di;for(Di=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;Oi;){let e=Oi;for(Oi=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(r){t||(t=r)}e=n}}if(t)throw t}function Jg(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Xg(t){let e,n=t.depsTail,r=n;for(;r;){const s=r.prevDep;r.version===-1?(r===n&&(n=s),Lu(r),Zw(r)):e=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=s}t.deps=e,t.depsTail=n}function Bc(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Zg(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Zg(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Ki)||(t.globalVersion=Ki,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Bc(t))))return;t.flags|=2;const e=t.dep,n=Ue,r=cn;Ue=t,cn=!0;try{Jg(t);const s=t.fn(t._value);(e.version===0||Tr(s,t._value))&&(t.flags|=128,t._value=s,e.version++)}catch(s){throw e.version++,s}finally{Ue=n,cn=r,Xg(t),t.flags&=-3}}function Lu(t,e=!1){const{dep:n,prevSub:r,nextSub:s}=t;if(r&&(r.nextSub=s,t.prevSub=void 0),s&&(s.prevSub=r,t.nextSub=void 0),n.subs===t&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Lu(i,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Zw(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let cn=!0;const em=[];function Hn(){em.push(cn),cn=!1}function zn(){const t=em.pop();cn=t===void 0?!0:t}function Gd(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Ue;Ue=void 0;try{e()}finally{Ue=n}}}let Ki=0;class eE{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Mu{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0}track(e){if(!Ue||!cn||Ue===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Ue)n=this.activeLink=new eE(Ue,this),Ue.deps?(n.prevDep=Ue.depsTail,Ue.depsTail.nextDep=n,Ue.depsTail=n):Ue.deps=Ue.depsTail=n,tm(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=Ue.depsTail,n.nextDep=void 0,Ue.depsTail.nextDep=n,Ue.depsTail=n,Ue.deps===n&&(Ue.deps=r)}return n}trigger(e){this.version++,Ki++,this.notify(e)}notify(e){Vu();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Nu()}}}function tm(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let r=e.deps;r;r=r.nextDep)tm(r)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const ba=new WeakMap,ns=Symbol(""),$c=Symbol(""),Gi=Symbol("");function At(t,e,n){if(cn&&Ue){let r=ba.get(t);r||ba.set(t,r=new Map);let s=r.get(n);s||(r.set(n,s=new Mu),s.map=r,s.key=n),s.track()}}function Un(t,e,n,r,s,i){const o=ba.get(t);if(!o){Ki++;return}const l=c=>{c&&c.trigger()};if(Vu(),e==="clear")o.forEach(l);else{const c=se(t),u=c&&Ou(n);if(c&&n==="length"){const h=Number(r);o.forEach((f,g)=>{(g==="length"||g===Gi||!Cn(g)&&g>=h)&&l(f)})}else switch((n!==void 0||o.has(void 0))&&l(o.get(n)),u&&l(o.get(Gi)),e){case"add":c?u&&l(o.get("length")):(l(o.get(ns)),Vs(t)&&l(o.get($c)));break;case"delete":c||(l(o.get(ns)),Vs(t)&&l(o.get($c)));break;case"set":Vs(t)&&l(o.get(ns));break}}Nu()}function tE(t,e){const n=ba.get(t);return n&&n.get(e)}function As(t){const e=Ie(t);return e===t?e:(At(e,"iterate",Gi),Xt(t)?e:e.map(dt))}function ol(t){return At(t=Ie(t),"iterate",Gi),t}const nE={__proto__:null,[Symbol.iterator](){return fc(this,Symbol.iterator,dt)},concat(...t){return As(this).concat(...t.map(e=>se(e)?As(e):e))},entries(){return fc(this,"entries",t=>(t[1]=dt(t[1]),t))},every(t,e){return Dn(this,"every",t,e,void 0,arguments)},filter(t,e){return Dn(this,"filter",t,e,n=>n.map(dt),arguments)},find(t,e){return Dn(this,"find",t,e,dt,arguments)},findIndex(t,e){return Dn(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return Dn(this,"findLast",t,e,dt,arguments)},findLastIndex(t,e){return Dn(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return Dn(this,"forEach",t,e,void 0,arguments)},includes(...t){return pc(this,"includes",t)},indexOf(...t){return pc(this,"indexOf",t)},join(t){return As(this).join(t)},lastIndexOf(...t){return pc(this,"lastIndexOf",t)},map(t,e){return Dn(this,"map",t,e,void 0,arguments)},pop(){return _i(this,"pop")},push(...t){return _i(this,"push",t)},reduce(t,...e){return Qd(this,"reduce",t,e)},reduceRight(t,...e){return Qd(this,"reduceRight",t,e)},shift(){return _i(this,"shift")},some(t,e){return Dn(this,"some",t,e,void 0,arguments)},splice(...t){return _i(this,"splice",t)},toReversed(){return As(this).toReversed()},toSorted(t){return As(this).toSorted(t)},toSpliced(...t){return As(this).toSpliced(...t)},unshift(...t){return _i(this,"unshift",t)},values(){return fc(this,"values",dt)}};function fc(t,e,n){const r=ol(t),s=r[e]();return r!==t&&!Xt(t)&&(s._next=s.next,s.next=()=>{const i=s._next();return i.value&&(i.value=n(i.value)),i}),s}const rE=Array.prototype;function Dn(t,e,n,r,s,i){const o=ol(t),l=o!==t&&!Xt(t),c=o[e];if(c!==rE[e]){const f=c.apply(t,i);return l?dt(f):f}let u=n;o!==t&&(l?u=function(f,g){return n.call(this,dt(f),g,t)}:n.length>2&&(u=function(f,g){return n.call(this,f,g,t)}));const h=c.call(o,u,r);return l&&s?s(h):h}function Qd(t,e,n,r){const s=ol(t);let i=n;return s!==t&&(Xt(t)?n.length>3&&(i=function(o,l,c){return n.call(this,o,l,c,t)}):i=function(o,l,c){return n.call(this,o,dt(l),c,t)}),s[e](i,...r)}function pc(t,e,n){const r=Ie(t);At(r,"iterate",Gi);const s=r[e](...n);return(s===-1||s===!1)&&Bu(n[0])?(n[0]=Ie(n[0]),r[e](...n)):s}function _i(t,e,n=[]){Hn(),Vu();const r=Ie(t)[e].apply(t,n);return Nu(),zn(),r}const sE=Pu("__proto__,__v_isRef,__isVue"),nm=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Cn));function iE(t){Cn(t)||(t=String(t));const e=Ie(this);return At(e,"has",t),e.hasOwnProperty(t)}class rm{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,r){if(n==="__v_skip")return e.__v_skip;const s=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return i;if(n==="__v_raw")return r===(s?i?gE:am:i?om:im).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(r)?e:void 0;const o=se(e);if(!s){let c;if(o&&(c=nE[n]))return c;if(n==="hasOwnProperty")return iE}const l=Reflect.get(e,n,Qe(e)?e:r);return(Cn(n)?nm.has(n):sE(n))||(s||At(e,"get",n),i)?l:Qe(l)?o&&Ou(n)?l:l.value:Me(l)?s?cm(l):po(l):l}}class sm extends rm{constructor(e=!1){super(!1,e)}set(e,n,r,s){let i=e[n];if(!this._isShallow){const c=Cr(i);if(!Xt(r)&&!Cr(r)&&(i=Ie(i),r=Ie(r)),!se(e)&&Qe(i)&&!Qe(r))return c?!1:(i.value=r,!0)}const o=se(e)&&Ou(n)?Number(n)<e.length:Pe(e,n),l=Reflect.set(e,n,r,Qe(e)?e:s);return e===Ie(s)&&(o?Tr(r,i)&&Un(e,"set",n,r):Un(e,"add",n,r)),l}deleteProperty(e,n){const r=Pe(e,n);e[n];const s=Reflect.deleteProperty(e,n);return s&&r&&Un(e,"delete",n,void 0),s}has(e,n){const r=Reflect.has(e,n);return(!Cn(n)||!nm.has(n))&&At(e,"has",n),r}ownKeys(e){return At(e,"iterate",se(e)?"length":ns),Reflect.ownKeys(e)}}class oE extends rm{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const aE=new sm,lE=new oE,cE=new sm(!0);const jc=t=>t,Ko=t=>Reflect.getPrototypeOf(t);function uE(t,e,n){return function(...r){const s=this.__v_raw,i=Ie(s),o=Vs(i),l=t==="entries"||t===Symbol.iterator&&o,c=t==="keys"&&o,u=s[t](...r),h=n?jc:e?Ra:dt;return!e&&At(i,"iterate",c?$c:ns),{next(){const{value:f,done:g}=u.next();return g?{value:f,done:g}:{value:l?[h(f[0]),h(f[1])]:h(f),done:g}},[Symbol.iterator](){return this}}}}function Go(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function hE(t,e){const n={get(s){const i=this.__v_raw,o=Ie(i),l=Ie(s);t||(Tr(s,l)&&At(o,"get",s),At(o,"get",l));const{has:c}=Ko(o),u=e?jc:t?Ra:dt;if(c.call(o,s))return u(i.get(s));if(c.call(o,l))return u(i.get(l));i!==o&&i.get(s)},get size(){const s=this.__v_raw;return!t&&At(Ie(s),"iterate",ns),Reflect.get(s,"size",s)},has(s){const i=this.__v_raw,o=Ie(i),l=Ie(s);return t||(Tr(s,l)&&At(o,"has",s),At(o,"has",l)),s===l?i.has(s):i.has(s)||i.has(l)},forEach(s,i){const o=this,l=o.__v_raw,c=Ie(l),u=e?jc:t?Ra:dt;return!t&&At(c,"iterate",ns),l.forEach((h,f)=>s.call(i,u(h),u(f),o))}};return at(n,t?{add:Go("add"),set:Go("set"),delete:Go("delete"),clear:Go("clear")}:{add(s){!e&&!Xt(s)&&!Cr(s)&&(s=Ie(s));const i=Ie(this);return Ko(i).has.call(i,s)||(i.add(s),Un(i,"add",s,s)),this},set(s,i){!e&&!Xt(i)&&!Cr(i)&&(i=Ie(i));const o=Ie(this),{has:l,get:c}=Ko(o);let u=l.call(o,s);u||(s=Ie(s),u=l.call(o,s));const h=c.call(o,s);return o.set(s,i),u?Tr(i,h)&&Un(o,"set",s,i):Un(o,"add",s,i),this},delete(s){const i=Ie(this),{has:o,get:l}=Ko(i);let c=o.call(i,s);c||(s=Ie(s),c=o.call(i,s)),l&&l.call(i,s);const u=i.delete(s);return c&&Un(i,"delete",s,void 0),u},clear(){const s=Ie(this),i=s.size!==0,o=s.clear();return i&&Un(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=uE(s,t,e)}),n}function Uu(t,e){const n=hE(t,e);return(r,s,i)=>s==="__v_isReactive"?!t:s==="__v_isReadonly"?t:s==="__v_raw"?r:Reflect.get(Pe(n,s)&&s in r?n:r,s,i)}const dE={get:Uu(!1,!1)},fE={get:Uu(!1,!0)},pE={get:Uu(!0,!1)};const im=new WeakMap,om=new WeakMap,am=new WeakMap,gE=new WeakMap;function mE(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function _E(t){return t.__v_skip||!Object.isExtensible(t)?0:mE($w(t))}function po(t){return Cr(t)?t:Fu(t,!1,aE,dE,im)}function lm(t){return Fu(t,!1,cE,fE,om)}function cm(t){return Fu(t,!0,lE,pE,am)}function Fu(t,e,n,r,s){if(!Me(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;const i=_E(t);if(i===0)return t;const o=s.get(t);if(o)return o;const l=new Proxy(t,i===2?r:n);return s.set(t,l),l}function Ir(t){return Cr(t)?Ir(t.__v_raw):!!(t&&t.__v_isReactive)}function Cr(t){return!!(t&&t.__v_isReadonly)}function Xt(t){return!!(t&&t.__v_isShallow)}function Bu(t){return t?!!t.__v_raw:!1}function Ie(t){const e=t&&t.__v_raw;return e?Ie(e):t}function $u(t){return!Pe(t,"__v_skip")&&Object.isExtensible(t)&&$g(t,"__v_skip",!0),t}const dt=t=>Me(t)?po(t):t,Ra=t=>Me(t)?cm(t):t;function Qe(t){return t?t.__v_isRef===!0:!1}function De(t){return um(t,!1)}function yE(t){return um(t,!0)}function um(t,e){return Qe(t)?t:new vE(t,e)}class vE{constructor(e,n){this.dep=new Mu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:Ie(e),this._value=n?e:dt(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,r=this.__v_isShallow||Xt(e)||Cr(e);e=r?e:Ie(e),Tr(e,n)&&(this._rawValue=e,this._value=r?e:dt(e),this.dep.trigger())}}function tt(t){return Qe(t)?t.value:t}const wE={get:(t,e,n)=>e==="__v_raw"?t:tt(Reflect.get(t,e,n)),set:(t,e,n,r)=>{const s=t[e];return Qe(s)&&!Qe(n)?(s.value=n,!0):Reflect.set(t,e,n,r)}};function hm(t){return Ir(t)?t:new Proxy(t,wE)}function EE(t){const e=se(t)?new Array(t.length):{};for(const n in t)e[n]=IE(t,n);return e}class TE{constructor(e,n,r){this._object=e,this._key=n,this._defaultValue=r,this.__v_isRef=!0,this._value=void 0}get value(){const e=this._object[this._key];return this._value=e===void 0?this._defaultValue:e}set value(e){this._object[this._key]=e}get dep(){return tE(Ie(this._object),this._key)}}function IE(t,e,n){const r=t[e];return Qe(r)?r:new TE(t,e,n)}class AE{constructor(e,n,r){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Mu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ki-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&Ue!==this)return Yg(this,!0),!0}get value(){const e=this.dep.track();return Zg(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function bE(t,e,n=!1){let r,s;return pe(t)?r=t:(r=t.get,s=t.set),new AE(r,s,n)}const Qo={},Sa=new WeakMap;let Jr;function RE(t,e=!1,n=Jr){if(n){let r=Sa.get(n);r||Sa.set(n,r=[]),r.push(t)}}function SE(t,e,n=Le){const{immediate:r,deep:s,once:i,scheduler:o,augmentJob:l,call:c}=n,u=j=>s?j:Xt(j)||s===!1||s===0?Fn(j,1):Fn(j);let h,f,g,_,S=!1,k=!1;if(Qe(t)?(f=()=>t.value,S=Xt(t)):Ir(t)?(f=()=>u(t),S=!0):se(t)?(k=!0,S=t.some(j=>Ir(j)||Xt(j)),f=()=>t.map(j=>{if(Qe(j))return j.value;if(Ir(j))return u(j);if(pe(j))return c?c(j,2):j()})):pe(t)?e?f=c?()=>c(t,2):t:f=()=>{if(g){Hn();try{g()}finally{zn()}}const j=Jr;Jr=h;try{return c?c(t,3,[_]):t(_)}finally{Jr=j}}:f=Tn,e&&s){const j=f,ee=s===!0?1/0:s;f=()=>Fn(j(),ee)}const C=Kg(),U=()=>{h.stop(),C&&C.active&&xu(C.effects,h)};if(i&&e){const j=e;e=(...ee)=>{j(...ee),U()}}let D=k?new Array(t.length).fill(Qo):Qo;const M=j=>{if(!(!(h.flags&1)||!h.dirty&&!j))if(e){const ee=h.run();if(s||S||(k?ee.some((ie,b)=>Tr(ie,D[b])):Tr(ee,D))){g&&g();const ie=Jr;Jr=h;try{const b=[ee,D===Qo?void 0:k&&D[0]===Qo?[]:D,_];D=ee,c?c(e,3,b):e(...b)}finally{Jr=ie}}}else h.run()};return l&&l(M),h=new Gg(f),h.scheduler=o?()=>o(M,!1):M,_=j=>RE(j,!1,h),g=h.onStop=()=>{const j=Sa.get(h);if(j){if(c)c(j,4);else for(const ee of j)ee();Sa.delete(h)}},e?r?M(!0):D=h.run():o?o(M.bind(null,!0),!0):h.run(),U.pause=h.pause.bind(h),U.resume=h.resume.bind(h),U.stop=U,U}function Fn(t,e=1/0,n){if(e<=0||!Me(t)||t.__v_skip||(n=n||new Set,n.has(t)))return t;if(n.add(t),e--,Qe(t))Fn(t.value,e,n);else if(se(t))for(let r=0;r<t.length;r++)Fn(t[r],e,n);else if(Xs(t)||Vs(t))t.forEach(r=>{Fn(r,e,n)});else if(Bg(t)){for(const r in t)Fn(t[r],e,n);for(const r of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,r)&&Fn(t[r],e,n)}return t}/**
* @vue/runtime-core v3.5.15
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function go(t,e,n,r){try{return r?t(...r):t()}catch(s){al(s,e,n)}}function un(t,e,n,r){if(pe(t)){const s=go(t,e,n,r);return s&&Ug(s)&&s.catch(i=>{al(i,e,n)}),s}if(se(t)){const s=[];for(let i=0;i<t.length;i++)s.push(un(t[i],e,n,r));return s}}function al(t,e,n,r=!0){const s=e?e.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||Le;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const h=l.ec;if(h){for(let f=0;f<h.length;f++)if(h[f](t,c,u)===!1)return}l=l.parent}if(i){Hn(),go(i,null,10,[t,c,u]),zn();return}}CE(t,n,s,r,o)}function CE(t,e,n,r=!0,s=!1){if(s)throw t;console.error(t)}const xt=[];let _n=-1;const Ns=[];let hr=null,Ss=0;const dm=Promise.resolve();let Ca=null;function ll(t){const e=Ca||dm;return t?e.then(this?t.bind(this):t):e}function PE(t){let e=_n+1,n=xt.length;for(;e<n;){const r=e+n>>>1,s=xt[r],i=Qi(s);i<t||i===t&&s.flags&2?e=r+1:n=r}return e}function ju(t){if(!(t.flags&1)){const e=Qi(t),n=xt[xt.length-1];!n||!(t.flags&2)&&e>=Qi(n)?xt.push(t):xt.splice(PE(e),0,t),t.flags|=1,fm()}}function fm(){Ca||(Ca=dm.then(gm))}function kE(t){se(t)?Ns.push(...t):hr&&t.id===-1?hr.splice(Ss+1,0,t):t.flags&1||(Ns.push(t),t.flags|=1),fm()}function Yd(t,e,n=_n+1){for(;n<xt.length;n++){const r=xt[n];if(r&&r.flags&2){if(t&&r.id!==t.uid)continue;xt.splice(n,1),n--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function pm(t){if(Ns.length){const e=[...new Set(Ns)].sort((n,r)=>Qi(n)-Qi(r));if(Ns.length=0,hr){hr.push(...e);return}for(hr=e,Ss=0;Ss<hr.length;Ss++){const n=hr[Ss];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}hr=null,Ss=0}}const Qi=t=>t.id==null?t.flags&2?-1:1/0:t.id;function gm(t){try{for(_n=0;_n<xt.length;_n++){const e=xt[_n];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),go(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;_n<xt.length;_n++){const e=xt[_n];e&&(e.flags&=-2)}_n=-1,xt.length=0,pm(),Ca=null,(xt.length||Ns.length)&&gm()}}let Vt=null,mm=null;function Pa(t){const e=Vt;return Vt=t,mm=t&&t.type.__scopeId||null,e}function Tt(t,e=Vt,n){if(!e||t._n)return t;const r=(...s)=>{r._d&&lf(-1);const i=Pa(e);let o;try{o=t(...s)}finally{Pa(i),r._d&&lf(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function xE(t,e){if(Vt===null)return t;const n=gl(Vt),r=t.dirs||(t.dirs=[]);for(let s=0;s<e.length;s++){let[i,o,l,c=Le]=e[s];i&&(pe(i)&&(i={mounted:i,updated:i}),i.deep&&Fn(o),r.push({dir:i,instance:n,value:o,oldValue:void 0,arg:l,modifiers:c}))}return t}function Kr(t,e,n,r){const s=t.dirs,i=e&&e.dirs;for(let o=0;o<s.length;o++){const l=s[o];i&&(l.oldValue=i[o].value);let c=l.dir[r];c&&(Hn(),un(c,n,8,[t.el,l,t,e]),zn())}}const OE=Symbol("_vte"),_m=t=>t.__isTeleport,dr=Symbol("_leaveCb"),Yo=Symbol("_enterCb");function DE(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return hl(()=>{t.isMounted=!0}),Rm(()=>{t.isUnmounting=!0}),t}const Yt=[Function,Array],ym={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Yt,onEnter:Yt,onAfterEnter:Yt,onEnterCancelled:Yt,onBeforeLeave:Yt,onLeave:Yt,onAfterLeave:Yt,onLeaveCancelled:Yt,onBeforeAppear:Yt,onAppear:Yt,onAfterAppear:Yt,onAppearCancelled:Yt},vm=t=>{const e=t.subTree;return e.component?vm(e.component):e},VE={name:"BaseTransition",props:ym,setup(t,{slots:e}){const n=xT(),r=DE();return()=>{const s=e.default&&Tm(e.default(),!0);if(!s||!s.length)return;const i=wm(s),o=Ie(t),{mode:l}=o;if(r.isLeaving)return gc(i);const c=Jd(i);if(!c)return gc(i);let u=qc(c,o,r,n,f=>u=f);c.type!==Ot&&Yi(c,u);let h=n.subTree&&Jd(n.subTree);if(h&&h.type!==Ot&&!es(c,h)&&vm(n).type!==Ot){let f=qc(h,o,r,n);if(Yi(h,f),l==="out-in"&&c.type!==Ot)return r.isLeaving=!0,f.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete f.afterLeave,h=void 0},gc(i);l==="in-out"&&c.type!==Ot?f.delayLeave=(g,_,S)=>{const k=Em(r,h);k[String(h.key)]=h,g[dr]=()=>{_(),g[dr]=void 0,delete u.delayedLeave,h=void 0},u.delayedLeave=()=>{S(),delete u.delayedLeave,h=void 0}}:h=void 0}else h&&(h=void 0);return i}}};function wm(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==Ot){e=n;break}}return e}const NE=VE;function Em(t,e){const{leavingVNodes:n}=t;let r=n.get(e.type);return r||(r=Object.create(null),n.set(e.type,r)),r}function qc(t,e,n,r,s){const{appear:i,mode:o,persisted:l=!1,onBeforeEnter:c,onEnter:u,onAfterEnter:h,onEnterCancelled:f,onBeforeLeave:g,onLeave:_,onAfterLeave:S,onLeaveCancelled:k,onBeforeAppear:C,onAppear:U,onAfterAppear:D,onAppearCancelled:M}=e,j=String(t.key),ee=Em(n,t),ie=(y,T)=>{y&&un(y,r,9,T)},b=(y,T)=>{const R=T[1];ie(y,T),se(y)?y.every(A=>A.length<=1)&&R():y.length<=1&&R()},v={mode:o,persisted:l,beforeEnter(y){let T=c;if(!n.isMounted)if(i)T=C||c;else return;y[dr]&&y[dr](!0);const R=ee[j];R&&es(t,R)&&R.el[dr]&&R.el[dr](),ie(T,[y])},enter(y){let T=u,R=h,A=f;if(!n.isMounted)if(i)T=U||u,R=D||h,A=M||f;else return;let w=!1;const Se=y[Yo]=Ke=>{w||(w=!0,Ke?ie(A,[y]):ie(R,[y]),v.delayedLeave&&v.delayedLeave(),y[Yo]=void 0)};T?b(T,[y,Se]):Se()},leave(y,T){const R=String(t.key);if(y[Yo]&&y[Yo](!0),n.isUnmounting)return T();ie(g,[y]);let A=!1;const w=y[dr]=Se=>{A||(A=!0,T(),Se?ie(k,[y]):ie(S,[y]),y[dr]=void 0,ee[R]===t&&delete ee[R])};ee[R]=t,_?b(_,[y,w]):w()},clone(y){const T=qc(y,e,n,r,s);return s&&s(T),T}};return v}function gc(t){if(cl(t))return t=Pr(t),t.children=null,t}function Jd(t){if(!cl(t))return _m(t.type)&&t.children?wm(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&pe(n.default))return n.default()}}function Yi(t,e){t.shapeFlag&6&&t.component?(t.transition=e,Yi(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Tm(t,e=!1,n){let r=[],s=0;for(let i=0;i<t.length;i++){let o=t[i];const l=n==null?o.key:String(n)+String(o.key!=null?o.key:i);o.type===nt?(o.patchFlag&128&&s++,r=r.concat(Tm(o.children,e,l))):(e||o.type!==Ot)&&r.push(l!=null?Pr(o,{key:l}):o)}if(s>1)for(let i=0;i<r.length;i++)r[i].patchFlag=-2;return r}/*! #__NO_SIDE_EFFECTS__ */function Im(t,e){return pe(t)?at({name:t.name},e,{setup:t}):t}function Am(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function ka(t,e,n,r,s=!1){if(se(t)){t.forEach((S,k)=>ka(S,e&&(se(e)?e[k]:e),n,r,s));return}if(Vi(r)&&!s){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&ka(t,e,n,r.component.subTree);return}const i=r.shapeFlag&4?gl(r.component):r.el,o=s?null:i,{i:l,r:c}=t,u=e&&e.r,h=l.refs===Le?l.refs={}:l.refs,f=l.setupState,g=Ie(f),_=f===Le?()=>!1:S=>Pe(g,S);if(u!=null&&u!==c&&(Ye(u)?(h[u]=null,_(u)&&(f[u]=null)):Qe(u)&&(u.value=null)),pe(c))go(c,l,12,[o,h]);else{const S=Ye(c),k=Qe(c);if(S||k){const C=()=>{if(t.f){const U=S?_(c)?f[c]:h[c]:c.value;s?se(U)&&xu(U,i):se(U)?U.includes(i)||U.push(i):S?(h[c]=[i],_(c)&&(f[c]=h[c])):(c.value=[i],t.k&&(h[t.k]=c.value))}else S?(h[c]=o,_(c)&&(f[c]=o)):k&&(c.value=o,t.k&&(h[t.k]=o))};o?(C.id=-1,jt(C,n)):C()}}}sl().requestIdleCallback;sl().cancelIdleCallback;const Vi=t=>!!t.type.__asyncLoader,cl=t=>t.type.__isKeepAlive;function LE(t,e){bm(t,"a",e)}function ME(t,e){bm(t,"da",e)}function bm(t,e,n=ot){const r=t.__wdc||(t.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return t()});if(ul(e,r,n),n){let s=n.parent;for(;s&&s.parent;)cl(s.parent.vnode)&&UE(r,e,n,s),s=s.parent}}function UE(t,e,n,r){const s=ul(e,t,r,!0);qu(()=>{xu(r[e],s)},n)}function ul(t,e,n=ot,r=!1){if(n){const s=n[t]||(n[t]=[]),i=e.__weh||(e.__weh=(...o)=>{Hn();const l=mo(n),c=un(e,n,t,o);return l(),zn(),c});return r?s.unshift(i):s.push(i),i}}const Jn=t=>(e,n=ot)=>{(!Xi||t==="sp")&&ul(t,(...r)=>e(...r),n)},FE=Jn("bm"),hl=Jn("m"),BE=Jn("bu"),$E=Jn("u"),Rm=Jn("bum"),qu=Jn("um"),jE=Jn("sp"),qE=Jn("rtg"),HE=Jn("rtc");function zE(t,e=ot){ul("ec",t,e)}const WE="components";function Sm(t,e){return GE(WE,t,!0,e)||t}const KE=Symbol.for("v-ndc");function GE(t,e,n=!0,r=!1){const s=Vt||ot;if(s){const i=s.type;{const l=LT(i,!1);if(l&&(l===e||l===rn(e)||l===rl(rn(e))))return i}const o=Xd(s[t]||i[t],e)||Xd(s.appContext[t],e);return!o&&r?i:o}}function Xd(t,e){return t&&(t[e]||t[rn(e)]||t[rl(rn(e))])}function rs(t,e,n,r){let s;const i=n,o=se(t);if(o||Ye(t)){const l=o&&Ir(t);let c=!1,u=!1;l&&(c=!Xt(t),u=Cr(t),t=ol(t)),s=new Array(t.length);for(let h=0,f=t.length;h<f;h++)s[h]=e(c?u?Ra(dt(t[h])):dt(t[h]):t[h],h,void 0,i)}else if(typeof t=="number"){s=new Array(t);for(let l=0;l<t;l++)s[l]=e(l+1,l,void 0,i)}else if(Me(t))if(t[Symbol.iterator])s=Array.from(t,(l,c)=>e(l,c,void 0,i));else{const l=Object.keys(t);s=new Array(l.length);for(let c=0,u=l.length;c<u;c++){const h=l[c];s[c]=e(t[h],h,c,i)}}else s=[];return s}const Hc=t=>t?Km(t)?gl(t):Hc(t.parent):null,Ni=at(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Hc(t.parent),$root:t=>Hc(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Pm(t),$forceUpdate:t=>t.f||(t.f=()=>{ju(t.update)}),$nextTick:t=>t.n||(t.n=ll.bind(t.proxy)),$watch:t=>mT.bind(t)}),mc=(t,e)=>t!==Le&&!t.__isScriptSetup&&Pe(t,e),QE={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:r,data:s,props:i,accessCache:o,type:l,appContext:c}=t;let u;if(e[0]!=="$"){const _=o[e];if(_!==void 0)switch(_){case 1:return r[e];case 2:return s[e];case 4:return n[e];case 3:return i[e]}else{if(mc(r,e))return o[e]=1,r[e];if(s!==Le&&Pe(s,e))return o[e]=2,s[e];if((u=t.propsOptions[0])&&Pe(u,e))return o[e]=3,i[e];if(n!==Le&&Pe(n,e))return o[e]=4,n[e];zc&&(o[e]=0)}}const h=Ni[e];let f,g;if(h)return e==="$attrs"&&At(t.attrs,"get",""),h(t);if((f=l.__cssModules)&&(f=f[e]))return f;if(n!==Le&&Pe(n,e))return o[e]=4,n[e];if(g=c.config.globalProperties,Pe(g,e))return g[e]},set({_:t},e,n){const{data:r,setupState:s,ctx:i}=t;return mc(s,e)?(s[e]=n,!0):r!==Le&&Pe(r,e)?(r[e]=n,!0):Pe(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(i[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:r,appContext:s,propsOptions:i}},o){let l;return!!n[o]||t!==Le&&Pe(t,o)||mc(e,o)||(l=i[0])&&Pe(l,o)||Pe(r,o)||Pe(Ni,o)||Pe(s.config.globalProperties,o)},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:Pe(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function Zd(t){return se(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let zc=!0;function YE(t){const e=Pm(t),n=t.proxy,r=t.ctx;zc=!1,e.beforeCreate&&ef(e.beforeCreate,t,"bc");const{data:s,computed:i,methods:o,watch:l,provide:c,inject:u,created:h,beforeMount:f,mounted:g,beforeUpdate:_,updated:S,activated:k,deactivated:C,beforeDestroy:U,beforeUnmount:D,destroyed:M,unmounted:j,render:ee,renderTracked:ie,renderTriggered:b,errorCaptured:v,serverPrefetch:y,expose:T,inheritAttrs:R,components:A,directives:w,filters:Se}=e;if(u&&JE(u,r,null),o)for(const he in o){const _e=o[he];pe(_e)&&(r[he]=_e.bind(n))}if(s){const he=s.call(n,n);Me(he)&&(t.data=po(he))}if(zc=!0,i)for(const he in i){const _e=i[he],Bt=pe(_e)?_e.bind(n,n):pe(_e.get)?_e.get.bind(n,n):Tn,on=!pe(_e)&&pe(_e.set)?_e.set.bind(n):Tn,Kt=Dt({get:Bt,set:on});Object.defineProperty(r,he,{enumerable:!0,configurable:!0,get:()=>Kt.value,set:$e=>Kt.value=$e})}if(l)for(const he in l)Cm(l[he],r,n,he);if(c){const he=pe(c)?c.call(n):c;Reflect.ownKeys(he).forEach(_e=>{ua(_e,he[_e])})}h&&ef(h,t,"c");function Oe(he,_e){se(_e)?_e.forEach(Bt=>he(Bt.bind(n))):_e&&he(_e.bind(n))}if(Oe(FE,f),Oe(hl,g),Oe(BE,_),Oe($E,S),Oe(LE,k),Oe(ME,C),Oe(zE,v),Oe(HE,ie),Oe(qE,b),Oe(Rm,D),Oe(qu,j),Oe(jE,y),se(T))if(T.length){const he=t.exposed||(t.exposed={});T.forEach(_e=>{Object.defineProperty(he,_e,{get:()=>n[_e],set:Bt=>n[_e]=Bt})})}else t.exposed||(t.exposed={});ee&&t.render===Tn&&(t.render=ee),R!=null&&(t.inheritAttrs=R),A&&(t.components=A),w&&(t.directives=w),y&&Am(t)}function JE(t,e,n=Tn){se(t)&&(t=Wc(t));for(const r in t){const s=t[r];let i;Me(s)?"default"in s?i=Zt(s.from||r,s.default,!0):i=Zt(s.from||r):i=Zt(s),Qe(i)?Object.defineProperty(e,r,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):e[r]=i}}function ef(t,e,n){un(se(t)?t.map(r=>r.bind(e.proxy)):t.bind(e.proxy),e,n)}function Cm(t,e,n,r){let s=r.includes(".")?$m(n,r):()=>n[r];if(Ye(t)){const i=e[t];pe(i)&&Li(s,i)}else if(pe(t))Li(s,t.bind(n));else if(Me(t))if(se(t))t.forEach(i=>Cm(i,e,n,r));else{const i=pe(t.handler)?t.handler.bind(n):e[t.handler];pe(i)&&Li(s,i,t)}}function Pm(t){const e=t.type,{mixins:n,extends:r}=e,{mixins:s,optionsCache:i,config:{optionMergeStrategies:o}}=t.appContext,l=i.get(e);let c;return l?c=l:!s.length&&!n&&!r?c=e:(c={},s.length&&s.forEach(u=>xa(c,u,o,!0)),xa(c,e,o)),Me(e)&&i.set(e,c),c}function xa(t,e,n,r=!1){const{mixins:s,extends:i}=e;i&&xa(t,i,n,!0),s&&s.forEach(o=>xa(t,o,n,!0));for(const o in e)if(!(r&&o==="expose")){const l=XE[o]||n&&n[o];t[o]=l?l(t[o],e[o]):e[o]}return t}const XE={data:tf,props:nf,emits:nf,methods:Ai,computed:Ai,beforeCreate:Pt,created:Pt,beforeMount:Pt,mounted:Pt,beforeUpdate:Pt,updated:Pt,beforeDestroy:Pt,beforeUnmount:Pt,destroyed:Pt,unmounted:Pt,activated:Pt,deactivated:Pt,errorCaptured:Pt,serverPrefetch:Pt,components:Ai,directives:Ai,watch:eT,provide:tf,inject:ZE};function tf(t,e){return e?t?function(){return at(pe(t)?t.call(this,this):t,pe(e)?e.call(this,this):e)}:e:t}function ZE(t,e){return Ai(Wc(t),Wc(e))}function Wc(t){if(se(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function Pt(t,e){return t?[...new Set([].concat(t,e))]:e}function Ai(t,e){return t?at(Object.create(null),t,e):e}function nf(t,e){return t?se(t)&&se(e)?[...new Set([...t,...e])]:at(Object.create(null),Zd(t),Zd(e??{})):e}function eT(t,e){if(!t)return e;if(!e)return t;const n=at(Object.create(null),t);for(const r in e)n[r]=Pt(t[r],e[r]);return n}function km(){return{app:null,config:{isNativeTag:Fw,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let tT=0;function nT(t,e){return function(r,s=null){pe(r)||(r=at({},r)),s!=null&&!Me(s)&&(s=null);const i=km(),o=new WeakSet,l=[];let c=!1;const u=i.app={_uid:tT++,_component:r,_props:s,_container:null,_context:i,_instance:null,version:UT,get config(){return i.config},set config(h){},use(h,...f){return o.has(h)||(h&&pe(h.install)?(o.add(h),h.install(u,...f)):pe(h)&&(o.add(h),h(u,...f))),u},mixin(h){return i.mixins.includes(h)||i.mixins.push(h),u},component(h,f){return f?(i.components[h]=f,u):i.components[h]},directive(h,f){return f?(i.directives[h]=f,u):i.directives[h]},mount(h,f,g){if(!c){const _=u._ceVNode||we(r,s);return _.appContext=i,g===!0?g="svg":g===!1&&(g=void 0),t(_,h,g),c=!0,u._container=h,h.__vue_app__=u,gl(_.component)}},onUnmount(h){l.push(h)},unmount(){c&&(un(l,u._instance,16),t(null,u._container),delete u._container.__vue_app__)},provide(h,f){return i.provides[h]=f,u},runWithContext(h){const f=ss;ss=u;try{return h()}finally{ss=f}}};return u}}let ss=null;function ua(t,e){if(ot){let n=ot.provides;const r=ot.parent&&ot.parent.provides;r===n&&(n=ot.provides=Object.create(r)),n[t]=e}}function Zt(t,e,n=!1){const r=ot||Vt;if(r||ss){let s=ss?ss._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(s&&t in s)return s[t];if(arguments.length>1)return n&&pe(e)?e.call(r&&r.proxy):e}}function rT(){return!!(ot||Vt||ss)}const xm={},Om=()=>Object.create(xm),Dm=t=>Object.getPrototypeOf(t)===xm;function sT(t,e,n,r=!1){const s={},i=Om();t.propsDefaults=Object.create(null),Vm(t,e,s,i);for(const o in t.propsOptions[0])o in s||(s[o]=void 0);n?t.props=r?s:lm(s):t.type.props?t.props=s:t.props=i,t.attrs=i}function iT(t,e,n,r){const{props:s,attrs:i,vnode:{patchFlag:o}}=t,l=Ie(s),[c]=t.propsOptions;let u=!1;if((r||o>0)&&!(o&16)){if(o&8){const h=t.vnode.dynamicProps;for(let f=0;f<h.length;f++){let g=h[f];if(dl(t.emitsOptions,g))continue;const _=e[g];if(c)if(Pe(i,g))_!==i[g]&&(i[g]=_,u=!0);else{const S=rn(g);s[S]=Kc(c,l,S,_,t,!1)}else _!==i[g]&&(i[g]=_,u=!0)}}}else{Vm(t,e,s,i)&&(u=!0);let h;for(const f in l)(!e||!Pe(e,f)&&((h=ps(f))===f||!Pe(e,h)))&&(c?n&&(n[f]!==void 0||n[h]!==void 0)&&(s[f]=Kc(c,l,f,void 0,t,!0)):delete s[f]);if(i!==l)for(const f in i)(!e||!Pe(e,f))&&(delete i[f],u=!0)}u&&Un(t.attrs,"set","")}function Vm(t,e,n,r){const[s,i]=t.propsOptions;let o=!1,l;if(e)for(let c in e){if(xi(c))continue;const u=e[c];let h;s&&Pe(s,h=rn(c))?!i||!i.includes(h)?n[h]=u:(l||(l={}))[h]=u:dl(t.emitsOptions,c)||(!(c in r)||u!==r[c])&&(r[c]=u,o=!0)}if(i){const c=Ie(n),u=l||Le;for(let h=0;h<i.length;h++){const f=i[h];n[f]=Kc(s,c,f,u[f],t,!Pe(u,f))}}return o}function Kc(t,e,n,r,s,i){const o=t[n];if(o!=null){const l=Pe(o,"default");if(l&&r===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&pe(c)){const{propsDefaults:u}=s;if(n in u)r=u[n];else{const h=mo(s);r=u[n]=c.call(null,e),h()}}else r=c;s.ce&&s.ce._setProp(n,r)}o[0]&&(i&&!l?r=!1:o[1]&&(r===""||r===ps(n))&&(r=!0))}return r}const oT=new WeakMap;function Nm(t,e,n=!1){const r=n?oT:e.propsCache,s=r.get(t);if(s)return s;const i=t.props,o={},l=[];let c=!1;if(!pe(t)){const h=f=>{c=!0;const[g,_]=Nm(f,e,!0);at(o,g),_&&l.push(..._)};!n&&e.mixins.length&&e.mixins.forEach(h),t.extends&&h(t.extends),t.mixins&&t.mixins.forEach(h)}if(!i&&!c)return Me(t)&&r.set(t,Ds),Ds;if(se(i))for(let h=0;h<i.length;h++){const f=rn(i[h]);rf(f)&&(o[f]=Le)}else if(i)for(const h in i){const f=rn(h);if(rf(f)){const g=i[h],_=o[f]=se(g)||pe(g)?{type:g}:at({},g),S=_.type;let k=!1,C=!0;if(se(S))for(let U=0;U<S.length;++U){const D=S[U],M=pe(D)&&D.name;if(M==="Boolean"){k=!0;break}else M==="String"&&(C=!1)}else k=pe(S)&&S.name==="Boolean";_[0]=k,_[1]=C,(k||Pe(_,"default"))&&l.push(f)}}const u=[o,l];return Me(t)&&r.set(t,u),u}function rf(t){return t[0]!=="$"&&!xi(t)}const Hu=t=>t[0]==="_"||t==="$stable",zu=t=>se(t)?t.map(vn):[vn(t)],aT=(t,e,n)=>{if(e._n)return e;const r=Tt((...s)=>zu(e(...s)),n);return r._c=!1,r},Lm=(t,e,n)=>{const r=t._ctx;for(const s in t){if(Hu(s))continue;const i=t[s];if(pe(i))e[s]=aT(s,i,r);else if(i!=null){const o=zu(i);e[s]=()=>o}}},Mm=(t,e)=>{const n=zu(e);t.slots.default=()=>n},Um=(t,e,n)=>{for(const r in e)(n||!Hu(r))&&(t[r]=e[r])},lT=(t,e,n)=>{const r=t.slots=Om();if(t.vnode.shapeFlag&32){const s=e._;s?(Um(r,e,n),n&&$g(r,"_",s,!0)):Lm(e,r)}else e&&Mm(t,e)},cT=(t,e,n)=>{const{vnode:r,slots:s}=t;let i=!0,o=Le;if(r.shapeFlag&32){const l=e._;l?n&&l===1?i=!1:Um(s,e,n):(i=!e.$stable,Lm(e,s)),o=e}else e&&(Mm(t,e),o={default:1});if(i)for(const l in s)!Hu(l)&&o[l]==null&&delete s[l]},jt=IT;function uT(t){return hT(t)}function hT(t,e){const n=sl();n.__VUE__=!0;const{insert:r,remove:s,patchProp:i,createElement:o,createText:l,createComment:c,setText:u,setElementText:h,parentNode:f,nextSibling:g,setScopeId:_=Tn,insertStaticContent:S}=t,k=(E,I,P,L=null,$=null,F=null,Q=void 0,z=null,H=!!I.dynamicChildren)=>{if(E===I)return;E&&!es(E,I)&&(L=N(E),$e(E,$,F,!0),E=null),I.patchFlag===-2&&(H=!1,I.dynamicChildren=null);const{type:q,ref:oe,shapeFlag:K}=I;switch(q){case fl:C(E,I,P,L);break;case Ot:U(E,I,P,L);break;case ha:E==null&&D(I,P,L,Q);break;case nt:A(E,I,P,L,$,F,Q,z,H);break;default:K&1?ee(E,I,P,L,$,F,Q,z,H):K&6?w(E,I,P,L,$,F,Q,z,H):(K&64||K&128)&&q.process(E,I,P,L,$,F,Q,z,H,te)}oe!=null&&$&&ka(oe,E&&E.ref,F,I||E,!I)},C=(E,I,P,L)=>{if(E==null)r(I.el=l(I.children),P,L);else{const $=I.el=E.el;I.children!==E.children&&u($,I.children)}},U=(E,I,P,L)=>{E==null?r(I.el=c(I.children||""),P,L):I.el=E.el},D=(E,I,P,L)=>{[E.el,E.anchor]=S(E.children,I,P,L,E.el,E.anchor)},M=({el:E,anchor:I},P,L)=>{let $;for(;E&&E!==I;)$=g(E),r(E,P,L),E=$;r(I,P,L)},j=({el:E,anchor:I})=>{let P;for(;E&&E!==I;)P=g(E),s(E),E=P;s(I)},ee=(E,I,P,L,$,F,Q,z,H)=>{I.type==="svg"?Q="svg":I.type==="math"&&(Q="mathml"),E==null?ie(I,P,L,$,F,Q,z,H):y(E,I,$,F,Q,z,H)},ie=(E,I,P,L,$,F,Q,z)=>{let H,q;const{props:oe,shapeFlag:K,transition:ne,dirs:ue}=E;if(H=E.el=o(E.type,F,oe&&oe.is,oe),K&8?h(H,E.children):K&16&&v(E.children,H,null,L,$,_c(E,F),Q,z),ue&&Kr(E,null,L,"created"),b(H,E,E.scopeId,Q,L),oe){for(const ge in oe)ge!=="value"&&!xi(ge)&&i(H,ge,null,oe[ge],F,L);"value"in oe&&i(H,"value",null,oe.value,F),(q=oe.onVnodeBeforeMount)&&mn(q,L,E)}ue&&Kr(E,null,L,"beforeMount");const ae=dT($,ne);ae&&ne.beforeEnter(H),r(H,I,P),((q=oe&&oe.onVnodeMounted)||ae||ue)&&jt(()=>{q&&mn(q,L,E),ae&&ne.enter(H),ue&&Kr(E,null,L,"mounted")},$)},b=(E,I,P,L,$)=>{if(P&&_(E,P),L)for(let F=0;F<L.length;F++)_(E,L[F]);if($){let F=$.subTree;if(I===F||qm(F.type)&&(F.ssContent===I||F.ssFallback===I)){const Q=$.vnode;b(E,Q,Q.scopeId,Q.slotScopeIds,$.parent)}}},v=(E,I,P,L,$,F,Q,z,H=0)=>{for(let q=H;q<E.length;q++){const oe=E[q]=z?fr(E[q]):vn(E[q]);k(null,oe,I,P,L,$,F,Q,z)}},y=(E,I,P,L,$,F,Q)=>{const z=I.el=E.el;let{patchFlag:H,dynamicChildren:q,dirs:oe}=I;H|=E.patchFlag&16;const K=E.props||Le,ne=I.props||Le;let ue;if(P&&Gr(P,!1),(ue=ne.onVnodeBeforeUpdate)&&mn(ue,P,I,E),oe&&Kr(I,E,P,"beforeUpdate"),P&&Gr(P,!0),(K.innerHTML&&ne.innerHTML==null||K.textContent&&ne.textContent==null)&&h(z,""),q?T(E.dynamicChildren,q,z,P,L,_c(I,$),F):Q||_e(E,I,z,null,P,L,_c(I,$),F,!1),H>0){if(H&16)R(z,K,ne,P,$);else if(H&2&&K.class!==ne.class&&i(z,"class",null,ne.class,$),H&4&&i(z,"style",K.style,ne.style,$),H&8){const ae=I.dynamicProps;for(let ge=0;ge<ae.length;ge++){const Ee=ae[ge],mt=K[Ee],lt=ne[Ee];(lt!==mt||Ee==="value")&&i(z,Ee,mt,lt,$,P)}}H&1&&E.children!==I.children&&h(z,I.children)}else!Q&&q==null&&R(z,K,ne,P,$);((ue=ne.onVnodeUpdated)||oe)&&jt(()=>{ue&&mn(ue,P,I,E),oe&&Kr(I,E,P,"updated")},L)},T=(E,I,P,L,$,F,Q)=>{for(let z=0;z<I.length;z++){const H=E[z],q=I[z],oe=H.el&&(H.type===nt||!es(H,q)||H.shapeFlag&198)?f(H.el):P;k(H,q,oe,null,L,$,F,Q,!0)}},R=(E,I,P,L,$)=>{if(I!==P){if(I!==Le)for(const F in I)!xi(F)&&!(F in P)&&i(E,F,I[F],null,$,L);for(const F in P){if(xi(F))continue;const Q=P[F],z=I[F];Q!==z&&F!=="value"&&i(E,F,z,Q,$,L)}"value"in P&&i(E,"value",I.value,P.value,$)}},A=(E,I,P,L,$,F,Q,z,H)=>{const q=I.el=E?E.el:l(""),oe=I.anchor=E?E.anchor:l("");let{patchFlag:K,dynamicChildren:ne,slotScopeIds:ue}=I;ue&&(z=z?z.concat(ue):ue),E==null?(r(q,P,L),r(oe,P,L),v(I.children||[],P,oe,$,F,Q,z,H)):K>0&&K&64&&ne&&E.dynamicChildren?(T(E.dynamicChildren,ne,P,$,F,Q,z),(I.key!=null||$&&I===$.subTree)&&Fm(E,I,!0)):_e(E,I,P,oe,$,F,Q,z,H)},w=(E,I,P,L,$,F,Q,z,H)=>{I.slotScopeIds=z,E==null?I.shapeFlag&512?$.ctx.activate(I,P,L,Q,H):Se(I,P,L,$,F,Q,H):Ke(E,I,H)},Se=(E,I,P,L,$,F,Q)=>{const z=E.component=kT(E,L,$);if(cl(E)&&(z.ctx.renderer=te),OT(z,!1,Q),z.asyncDep){if($&&$.registerDep(z,Oe,Q),!E.el){const H=z.subTree=we(Ot);U(null,H,I,P)}}else Oe(z,E,I,P,$,F,Q)},Ke=(E,I,P)=>{const L=I.component=E.component;if(ET(E,I,P))if(L.asyncDep&&!L.asyncResolved){he(L,I,P);return}else L.next=I,L.update();else I.el=E.el,L.vnode=I},Oe=(E,I,P,L,$,F,Q)=>{const z=()=>{if(E.isMounted){let{next:K,bu:ne,u:ue,parent:ae,vnode:ge}=E;{const _t=Bm(E);if(_t){K&&(K.el=ge.el,he(E,K,Q)),_t.asyncDep.then(()=>{E.isUnmounted||z()});return}}let Ee=K,mt;Gr(E,!1),K?(K.el=ge.el,he(E,K,Q)):K=ge,ne&&ca(ne),(mt=K.props&&K.props.onVnodeBeforeUpdate)&&mn(mt,ae,K,ge),Gr(E,!0);const lt=of(E),Gt=E.subTree;E.subTree=lt,k(Gt,lt,f(Gt.el),N(Gt),E,$,F),K.el=lt.el,Ee===null&&TT(E,lt.el),ue&&jt(ue,$),(mt=K.props&&K.props.onVnodeUpdated)&&jt(()=>mn(mt,ae,K,ge),$)}else{let K;const{el:ne,props:ue}=I,{bm:ae,m:ge,parent:Ee,root:mt,type:lt}=E,Gt=Vi(I);Gr(E,!1),ae&&ca(ae),!Gt&&(K=ue&&ue.onVnodeBeforeMount)&&mn(K,Ee,I),Gr(E,!0);{mt.ce&&mt.ce._injectChildStyle(lt);const _t=E.subTree=of(E);k(null,_t,P,L,E,$,F),I.el=_t.el}if(ge&&jt(ge,$),!Gt&&(K=ue&&ue.onVnodeMounted)){const _t=I;jt(()=>mn(K,Ee,_t),$)}(I.shapeFlag&256||Ee&&Vi(Ee.vnode)&&Ee.vnode.shapeFlag&256)&&E.a&&jt(E.a,$),E.isMounted=!0,I=P=L=null}};E.scope.on();const H=E.effect=new Gg(z);E.scope.off();const q=E.update=H.run.bind(H),oe=E.job=H.runIfDirty.bind(H);oe.i=E,oe.id=E.uid,H.scheduler=()=>ju(oe),Gr(E,!0),q()},he=(E,I,P)=>{I.component=E;const L=E.vnode.props;E.vnode=I,E.next=null,iT(E,I.props,L,P),cT(E,I.children,P),Hn(),Yd(E),zn()},_e=(E,I,P,L,$,F,Q,z,H=!1)=>{const q=E&&E.children,oe=E?E.shapeFlag:0,K=I.children,{patchFlag:ne,shapeFlag:ue}=I;if(ne>0){if(ne&128){on(q,K,P,L,$,F,Q,z,H);return}else if(ne&256){Bt(q,K,P,L,$,F,Q,z,H);return}}ue&8?(oe&16&&Lt(q,$,F),K!==q&&h(P,K)):oe&16?ue&16?on(q,K,P,L,$,F,Q,z,H):Lt(q,$,F,!0):(oe&8&&h(P,""),ue&16&&v(K,P,L,$,F,Q,z,H))},Bt=(E,I,P,L,$,F,Q,z,H)=>{E=E||Ds,I=I||Ds;const q=E.length,oe=I.length,K=Math.min(q,oe);let ne;for(ne=0;ne<K;ne++){const ue=I[ne]=H?fr(I[ne]):vn(I[ne]);k(E[ne],ue,P,null,$,F,Q,z,H)}q>oe?Lt(E,$,F,!0,!1,K):v(I,P,L,$,F,Q,z,H,K)},on=(E,I,P,L,$,F,Q,z,H)=>{let q=0;const oe=I.length;let K=E.length-1,ne=oe-1;for(;q<=K&&q<=ne;){const ue=E[q],ae=I[q]=H?fr(I[q]):vn(I[q]);if(es(ue,ae))k(ue,ae,P,null,$,F,Q,z,H);else break;q++}for(;q<=K&&q<=ne;){const ue=E[K],ae=I[ne]=H?fr(I[ne]):vn(I[ne]);if(es(ue,ae))k(ue,ae,P,null,$,F,Q,z,H);else break;K--,ne--}if(q>K){if(q<=ne){const ue=ne+1,ae=ue<oe?I[ue].el:L;for(;q<=ne;)k(null,I[q]=H?fr(I[q]):vn(I[q]),P,ae,$,F,Q,z,H),q++}}else if(q>ne)for(;q<=K;)$e(E[q],$,F,!0),q++;else{const ue=q,ae=q,ge=new Map;for(q=ae;q<=ne;q++){const ct=I[q]=H?fr(I[q]):vn(I[q]);ct.key!=null&&ge.set(ct.key,q)}let Ee,mt=0;const lt=ne-ae+1;let Gt=!1,_t=0;const tr=new Array(lt);for(q=0;q<lt;q++)tr[q]=0;for(q=ue;q<=K;q++){const ct=E[q];if(mt>=lt){$e(ct,$,F,!0);continue}let Qt;if(ct.key!=null)Qt=ge.get(ct.key);else for(Ee=ae;Ee<=ne;Ee++)if(tr[Ee-ae]===0&&es(ct,I[Ee])){Qt=Ee;break}Qt===void 0?$e(ct,$,F,!0):(tr[Qt-ae]=q+1,Qt>=_t?_t=Qt:Gt=!0,k(ct,I[Qt],P,null,$,F,Q,z,H),mt++)}const si=Gt?fT(tr):Ds;for(Ee=si.length-1,q=lt-1;q>=0;q--){const ct=ae+q,Qt=I[ct],xo=ct+1<oe?I[ct+1].el:L;tr[q]===0?k(null,Qt,P,xo,$,F,Q,z,H):Gt&&(Ee<0||q!==si[Ee]?Kt(Qt,P,xo,2):Ee--)}}},Kt=(E,I,P,L,$=null)=>{const{el:F,type:Q,transition:z,children:H,shapeFlag:q}=E;if(q&6){Kt(E.component.subTree,I,P,L);return}if(q&128){E.suspense.move(I,P,L);return}if(q&64){Q.move(E,I,P,te);return}if(Q===nt){r(F,I,P);for(let K=0;K<H.length;K++)Kt(H[K],I,P,L);r(E.anchor,I,P);return}if(Q===ha){M(E,I,P);return}if(L!==2&&q&1&&z)if(L===0)z.beforeEnter(F),r(F,I,P),jt(()=>z.enter(F),$);else{const{leave:K,delayLeave:ne,afterLeave:ue}=z,ae=()=>{E.ctx.isUnmounted?s(F):r(F,I,P)},ge=()=>{K(F,()=>{ae(),ue&&ue()})};ne?ne(F,ae,ge):ge()}else r(F,I,P)},$e=(E,I,P,L=!1,$=!1)=>{const{type:F,props:Q,ref:z,children:H,dynamicChildren:q,shapeFlag:oe,patchFlag:K,dirs:ne,cacheIndex:ue}=E;if(K===-2&&($=!1),z!=null&&(Hn(),ka(z,null,P,E,!0),zn()),ue!=null&&(I.renderCache[ue]=void 0),oe&256){I.ctx.deactivate(E);return}const ae=oe&1&&ne,ge=!Vi(E);let Ee;if(ge&&(Ee=Q&&Q.onVnodeBeforeUnmount)&&mn(Ee,I,E),oe&6)gn(E.component,P,L);else{if(oe&128){E.suspense.unmount(P,L);return}ae&&Kr(E,null,I,"beforeUnmount"),oe&64?E.type.remove(E,I,P,te,L):q&&!q.hasOnce&&(F!==nt||K>0&&K&64)?Lt(q,I,P,!1,!0):(F===nt&&K&384||!$&&oe&16)&&Lt(H,I,P),L&&je(E)}(ge&&(Ee=Q&&Q.onVnodeUnmounted)||ae)&&jt(()=>{Ee&&mn(Ee,I,E),ae&&Kr(E,null,I,"unmounted")},P)},je=E=>{const{type:I,el:P,anchor:L,transition:$}=E;if(I===nt){er(P,L);return}if(I===ha){j(E);return}const F=()=>{s(P),$&&!$.persisted&&$.afterLeave&&$.afterLeave()};if(E.shapeFlag&1&&$&&!$.persisted){const{leave:Q,delayLeave:z}=$,H=()=>Q(P,F);z?z(E.el,F,H):H()}else F()},er=(E,I)=>{let P;for(;E!==I;)P=g(E),s(E),E=P;s(I)},gn=(E,I,P)=>{const{bum:L,scope:$,job:F,subTree:Q,um:z,m:H,a:q,parent:oe,slots:{__:K}}=E;sf(H),sf(q),L&&ca(L),oe&&se(K)&&K.forEach(ne=>{oe.renderCache[ne]=void 0}),$.stop(),F&&(F.flags|=8,$e(Q,E,I,P)),z&&jt(z,I),jt(()=>{E.isUnmounted=!0},I),I&&I.pendingBranch&&!I.isUnmounted&&E.asyncDep&&!E.asyncResolved&&E.suspenseId===I.pendingId&&(I.deps--,I.deps===0&&I.resolve())},Lt=(E,I,P,L=!1,$=!1,F=0)=>{for(let Q=F;Q<E.length;Q++)$e(E[Q],I,P,L,$)},N=E=>{if(E.shapeFlag&6)return N(E.component.subTree);if(E.shapeFlag&128)return E.suspense.next();const I=g(E.anchor||E.el),P=I&&I[OE];return P?g(P):I};let X=!1;const J=(E,I,P)=>{E==null?I._vnode&&$e(I._vnode,null,null,!0):k(I._vnode||null,E,I,null,null,null,P),I._vnode=E,X||(X=!0,Yd(),pm(),X=!1)},te={p:k,um:$e,m:Kt,r:je,mt:Se,mc:v,pc:_e,pbc:T,n:N,o:t};return{render:J,hydrate:void 0,createApp:nT(J)}}function _c({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Gr({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function dT(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Fm(t,e,n=!1){const r=t.children,s=e.children;if(se(r)&&se(s))for(let i=0;i<r.length;i++){const o=r[i];let l=s[i];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=s[i]=fr(s[i]),l.el=o.el),!n&&l.patchFlag!==-2&&Fm(o,l)),l.type===fl&&(l.el=o.el),l.type===Ot&&!l.el&&(l.el=o.el)}}function fT(t){const e=t.slice(),n=[0];let r,s,i,o,l;const c=t.length;for(r=0;r<c;r++){const u=t[r];if(u!==0){if(s=n[n.length-1],t[s]<u){e[r]=s,n.push(r);continue}for(i=0,o=n.length-1;i<o;)l=i+o>>1,t[n[l]]<u?i=l+1:o=l;u<t[n[i]]&&(i>0&&(e[r]=n[i-1]),n[i]=r)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=e[o];return n}function Bm(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Bm(e)}function sf(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}const pT=Symbol.for("v-scx"),gT=()=>Zt(pT);function F2(t,e){return Wu(t,null,e)}function Li(t,e,n){return Wu(t,e,n)}function Wu(t,e,n=Le){const{immediate:r,deep:s,flush:i,once:o}=n,l=at({},n),c=e&&r||!e&&i!=="post";let u;if(Xi){if(i==="sync"){const _=gT();u=_.__watcherHandles||(_.__watcherHandles=[])}else if(!c){const _=()=>{};return _.stop=Tn,_.resume=Tn,_.pause=Tn,_}}const h=ot;l.call=(_,S,k)=>un(_,h,S,k);let f=!1;i==="post"?l.scheduler=_=>{jt(_,h&&h.suspense)}:i!=="sync"&&(f=!0,l.scheduler=(_,S)=>{S?_():ju(_)}),l.augmentJob=_=>{e&&(_.flags|=4),f&&(_.flags|=2,h&&(_.id=h.uid,_.i=h))};const g=SE(t,e,l);return Xi&&(u?u.push(g):c&&g()),g}function mT(t,e,n){const r=this.proxy,s=Ye(t)?t.includes(".")?$m(r,t):()=>r[t]:t.bind(r,r);let i;pe(e)?i=e:(i=e.handler,n=e);const o=mo(this),l=Wu(s,i.bind(r),n);return o(),l}function $m(t,e){const n=e.split(".");return()=>{let r=t;for(let s=0;s<n.length&&r;s++)r=r[n[s]];return r}}const _T=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${rn(e)}Modifiers`]||t[`${ps(e)}Modifiers`];function yT(t,e,...n){if(t.isUnmounted)return;const r=t.vnode.props||Le;let s=n;const i=e.startsWith("update:"),o=i&&_T(r,e.slice(7));o&&(o.trim&&(s=n.map(h=>Ye(h)?h.trim():h)),o.number&&(s=n.map(Aa)));let l,c=r[l=uc(e)]||r[l=uc(rn(e))];!c&&i&&(c=r[l=uc(ps(e))]),c&&un(c,t,6,s);const u=r[l+"Once"];if(u){if(!t.emitted)t.emitted={};else if(t.emitted[l])return;t.emitted[l]=!0,un(u,t,6,s)}}function jm(t,e,n=!1){const r=e.emitsCache,s=r.get(t);if(s!==void 0)return s;const i=t.emits;let o={},l=!1;if(!pe(t)){const c=u=>{const h=jm(u,e,!0);h&&(l=!0,at(o,h))};!n&&e.mixins.length&&e.mixins.forEach(c),t.extends&&c(t.extends),t.mixins&&t.mixins.forEach(c)}return!i&&!l?(Me(t)&&r.set(t,null),null):(se(i)?i.forEach(c=>o[c]=null):at(o,i),Me(t)&&r.set(t,o),o)}function dl(t,e){return!t||!tl(e)?!1:(e=e.slice(2).replace(/Once$/,""),Pe(t,e[0].toLowerCase()+e.slice(1))||Pe(t,ps(e))||Pe(t,e))}function of(t){const{type:e,vnode:n,proxy:r,withProxy:s,propsOptions:[i],slots:o,attrs:l,emit:c,render:u,renderCache:h,props:f,data:g,setupState:_,ctx:S,inheritAttrs:k}=t,C=Pa(t);let U,D;try{if(n.shapeFlag&4){const j=s||r,ee=j;U=vn(u.call(ee,j,h,f,_,g,S)),D=l}else{const j=e;U=vn(j.length>1?j(f,{attrs:l,slots:o,emit:c}):j(f,null)),D=e.props?l:vT(l)}}catch(j){Mi.length=0,al(j,t,1),U=we(Ot)}let M=U;if(D&&k!==!1){const j=Object.keys(D),{shapeFlag:ee}=M;j.length&&ee&7&&(i&&j.some(ku)&&(D=wT(D,i)),M=Pr(M,D,!1,!0))}return n.dirs&&(M=Pr(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(n.dirs):n.dirs),n.transition&&Yi(M,n.transition),U=M,Pa(C),U}const vT=t=>{let e;for(const n in t)(n==="class"||n==="style"||tl(n))&&((e||(e={}))[n]=t[n]);return e},wT=(t,e)=>{const n={};for(const r in t)(!ku(r)||!(r.slice(9)in e))&&(n[r]=t[r]);return n};function ET(t,e,n){const{props:r,children:s,component:i}=t,{props:o,children:l,patchFlag:c}=e,u=i.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?af(r,o,u):!!o;if(c&8){const h=e.dynamicProps;for(let f=0;f<h.length;f++){const g=h[f];if(o[g]!==r[g]&&!dl(u,g))return!0}}}else return(s||l)&&(!l||!l.$stable)?!0:r===o?!1:r?o?af(r,o,u):!0:!!o;return!1}function af(t,e,n){const r=Object.keys(e);if(r.length!==Object.keys(t).length)return!0;for(let s=0;s<r.length;s++){const i=r[s];if(e[i]!==t[i]&&!dl(n,i))return!0}return!1}function TT({vnode:t,parent:e},n){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===t&&(r.el=t.el),r===t)(t=e.vnode).el=n,e=e.parent;else break}}const qm=t=>t.__isSuspense;function IT(t,e){e&&e.pendingBranch?se(t)?e.effects.push(...t):e.effects.push(t):kE(t)}const nt=Symbol.for("v-fgt"),fl=Symbol.for("v-txt"),Ot=Symbol.for("v-cmt"),ha=Symbol.for("v-stc"),Mi=[];let Ht=null;function ke(t=!1){Mi.push(Ht=t?null:[])}function AT(){Mi.pop(),Ht=Mi[Mi.length-1]||null}let Ji=1;function lf(t,e=!1){Ji+=t,t<0&&Ht&&e&&(Ht.hasOnce=!0)}function Hm(t){return t.dynamicChildren=Ji>0?Ht||Ds:null,AT(),Ji>0&&Ht&&Ht.push(t),t}function Ne(t,e,n,r,s,i){return Hm(Y(t,e,n,r,s,i,!0))}function Gc(t,e,n,r,s){return Hm(we(t,e,n,r,s,!0))}function Oa(t){return t?t.__v_isVNode===!0:!1}function es(t,e){return t.type===e.type&&t.key===e.key}const zm=({key:t})=>t??null,da=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Ye(t)||Qe(t)||pe(t)?{i:Vt,r:t,k:e,f:!!n}:t:null);function Y(t,e=null,n=null,r=0,s=null,i=t===nt?0:1,o=!1,l=!1){const c={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&zm(e),ref:e&&da(e),scopeId:mm,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:r,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Vt};return l?(Ku(c,n),i&128&&t.normalize(c)):n&&(c.shapeFlag|=Ye(n)?8:16),Ji>0&&!o&&Ht&&(c.patchFlag>0||i&6)&&c.patchFlag!==32&&Ht.push(c),c}const we=bT;function bT(t,e=null,n=null,r=0,s=null,i=!1){if((!t||t===KE)&&(t=Ot),Oa(t)){const l=Pr(t,e,!0);return n&&Ku(l,n),Ji>0&&!i&&Ht&&(l.shapeFlag&6?Ht[Ht.indexOf(t)]=l:Ht.push(l)),l.patchFlag=-2,l}if(MT(t)&&(t=t.__vccOpts),e){e=RT(e);let{class:l,style:c}=e;l&&!Ye(l)&&(e.class=st(l)),Me(c)&&(Bu(c)&&!se(c)&&(c=at({},c)),e.style=il(c))}const o=Ye(t)?1:qm(t)?128:_m(t)?64:Me(t)?4:pe(t)?2:0;return Y(t,e,n,r,s,o,i,!0)}function RT(t){return t?Bu(t)||Dm(t)?at({},t):t:null}function Pr(t,e,n=!1,r=!1){const{props:s,ref:i,patchFlag:o,children:l,transition:c}=t,u=e?ST(s||{},e):s,h={__v_isVNode:!0,__v_skip:!0,type:t.type,props:u,key:u&&zm(u),ref:e&&e.ref?n&&i?se(i)?i.concat(da(e)):[i,da(e)]:da(e):i,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:l,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==nt?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:c,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Pr(t.ssContent),ssFallback:t.ssFallback&&Pr(t.ssFallback),el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return c&&r&&Yi(h,c.clone(h)),h}function ft(t=" ",e=0){return we(fl,null,t,e)}function pl(t,e){const n=we(ha,null,t);return n.staticCount=e,n}function Wm(t="",e=!1){return e?(ke(),Gc(Ot,null,t)):we(Ot,null,t)}function vn(t){return t==null||typeof t=="boolean"?we(Ot):se(t)?we(nt,null,t.slice()):Oa(t)?fr(t):we(fl,null,String(t))}function fr(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Pr(t)}function Ku(t,e){let n=0;const{shapeFlag:r}=t;if(e==null)e=null;else if(se(e))n=16;else if(typeof e=="object")if(r&65){const s=e.default;s&&(s._c&&(s._d=!1),Ku(t,s()),s._c&&(s._d=!0));return}else{n=32;const s=e._;!s&&!Dm(e)?e._ctx=Vt:s===3&&Vt&&(Vt.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else pe(e)?(e={default:e,_ctx:Vt},n=32):(e=String(e),r&64?(n=16,e=[ft(e)]):n=8);t.children=e,t.shapeFlag|=n}function ST(...t){const e={};for(let n=0;n<t.length;n++){const r=t[n];for(const s in r)if(s==="class")e.class!==r.class&&(e.class=st([e.class,r.class]));else if(s==="style")e.style=il([e.style,r.style]);else if(tl(s)){const i=e[s],o=r[s];o&&i!==o&&!(se(i)&&i.includes(o))&&(e[s]=i?[].concat(i,o):o)}else s!==""&&(e[s]=r[s])}return e}function mn(t,e,n,r=null){un(t,e,7,[n,r])}const CT=km();let PT=0;function kT(t,e,n){const r=t.type,s=(e?e.appContext:t.appContext)||CT,i={uid:PT++,vnode:t,type:r,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new zg(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Nm(r,s),emitsOptions:jm(r,s),emit:null,emitted:null,propsDefaults:Le,inheritAttrs:r.inheritAttrs,ctx:Le,data:Le,props:Le,attrs:Le,slots:Le,refs:Le,setupState:Le,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=e?e.root:i,i.emit=yT.bind(null,i),t.ce&&t.ce(i),i}let ot=null;const xT=()=>ot||Vt;let Da,Qc;{const t=sl(),e=(n,r)=>{let s;return(s=t[n])||(s=t[n]=[]),s.push(r),i=>{s.length>1?s.forEach(o=>o(i)):s[0](i)}};Da=e("__VUE_INSTANCE_SETTERS__",n=>ot=n),Qc=e("__VUE_SSR_SETTERS__",n=>Xi=n)}const mo=t=>{const e=ot;return Da(t),t.scope.on(),()=>{t.scope.off(),Da(e)}},cf=()=>{ot&&ot.scope.off(),Da(null)};function Km(t){return t.vnode.shapeFlag&4}let Xi=!1;function OT(t,e=!1,n=!1){e&&Qc(e);const{props:r,children:s}=t.vnode,i=Km(t);sT(t,r,i,e),lT(t,s,n||e);const o=i?DT(t,e):void 0;return e&&Qc(!1),o}function DT(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,QE);const{setup:r}=n;if(r){Hn();const s=t.setupContext=r.length>1?NT(t):null,i=mo(t),o=go(r,t,0,[t.props,s]),l=Ug(o);if(zn(),i(),(l||t.sp)&&!Vi(t)&&Am(t),l){if(o.then(cf,cf),e)return o.then(c=>{uf(t,c)}).catch(c=>{al(c,t,0)});t.asyncDep=o}else uf(t,o)}else Gm(t)}function uf(t,e,n){pe(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:Me(e)&&(t.setupState=hm(e)),Gm(t)}function Gm(t,e,n){const r=t.type;t.render||(t.render=r.render||Tn);{const s=mo(t);Hn();try{YE(t)}finally{zn(),s()}}}const VT={get(t,e){return At(t,"get",""),t[e]}};function NT(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,VT),slots:t.slots,emit:t.emit,expose:e}}function gl(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(hm($u(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Ni)return Ni[n](t)},has(e,n){return n in e||n in Ni}})):t.proxy}function LT(t,e=!0){return pe(t)?t.displayName||t.name:t.name||e&&t.__name}function MT(t){return pe(t)&&"__vccOpts"in t}const Dt=(t,e)=>bE(t,e,Xi);function Gu(t,e,n){const r=arguments.length;return r===2?Me(e)&&!se(e)?Oa(e)?we(t,null,[e]):we(t,e):we(t,null,e):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Oa(n)&&(n=[n]),we(t,e,n))}const UT="3.5.15";/**
* @vue/runtime-dom v3.5.15
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Yc;const hf=typeof window<"u"&&window.trustedTypes;if(hf)try{Yc=hf.createPolicy("vue",{createHTML:t=>t})}catch{}const Qm=Yc?t=>Yc.createHTML(t):t=>t,FT="http://www.w3.org/2000/svg",BT="http://www.w3.org/1998/Math/MathML",Mn=typeof document<"u"?document:null,df=Mn&&Mn.createElement("template"),$T={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,r)=>{const s=e==="svg"?Mn.createElementNS(FT,t):e==="mathml"?Mn.createElementNS(BT,t):n?Mn.createElement(t,{is:n}):Mn.createElement(t);return t==="select"&&r&&r.multiple!=null&&s.setAttribute("multiple",r.multiple),s},createText:t=>Mn.createTextNode(t),createComment:t=>Mn.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Mn.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,r,s,i){const o=n?n.previousSibling:e.lastChild;if(s&&(s===i||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),n),!(s===i||!(s=s.nextSibling)););else{df.innerHTML=Qm(r==="svg"?`<svg>${t}</svg>`:r==="mathml"?`<math>${t}</math>`:t);const l=df.content;if(r==="svg"||r==="mathml"){const c=l.firstChild;for(;c.firstChild;)l.appendChild(c.firstChild);l.removeChild(c)}e.insertBefore(l,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},ir="transition",yi="animation",Zi=Symbol("_vtc"),Ym={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},jT=at({},ym,Ym),qT=t=>(t.displayName="Transition",t.props=jT,t),HT=qT((t,{slots:e})=>Gu(NE,zT(t),e)),Qr=(t,e=[])=>{se(t)?t.forEach(n=>n(...e)):t&&t(...e)},ff=t=>t?se(t)?t.some(e=>e.length>1):t.length>1:!1;function zT(t){const e={};for(const A in t)A in Ym||(e[A]=t[A]);if(t.css===!1)return e;const{name:n="v",type:r,duration:s,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:l=`${n}-enter-to`,appearFromClass:c=i,appearActiveClass:u=o,appearToClass:h=l,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:g=`${n}-leave-active`,leaveToClass:_=`${n}-leave-to`}=t,S=WT(s),k=S&&S[0],C=S&&S[1],{onBeforeEnter:U,onEnter:D,onEnterCancelled:M,onLeave:j,onLeaveCancelled:ee,onBeforeAppear:ie=U,onAppear:b=D,onAppearCancelled:v=M}=e,y=(A,w,Se,Ke)=>{A._enterCancelled=Ke,Yr(A,w?h:l),Yr(A,w?u:o),Se&&Se()},T=(A,w)=>{A._isLeaving=!1,Yr(A,f),Yr(A,_),Yr(A,g),w&&w()},R=A=>(w,Se)=>{const Ke=A?b:D,Oe=()=>y(w,A,Se);Qr(Ke,[w,Oe]),pf(()=>{Yr(w,A?c:i),Vn(w,A?h:l),ff(Ke)||gf(w,r,k,Oe)})};return at(e,{onBeforeEnter(A){Qr(U,[A]),Vn(A,i),Vn(A,o)},onBeforeAppear(A){Qr(ie,[A]),Vn(A,c),Vn(A,u)},onEnter:R(!1),onAppear:R(!0),onLeave(A,w){A._isLeaving=!0;const Se=()=>T(A,w);Vn(A,f),A._enterCancelled?(Vn(A,g),yf()):(yf(),Vn(A,g)),pf(()=>{A._isLeaving&&(Yr(A,f),Vn(A,_),ff(j)||gf(A,r,C,Se))}),Qr(j,[A,Se])},onEnterCancelled(A){y(A,!1,void 0,!0),Qr(M,[A])},onAppearCancelled(A){y(A,!0,void 0,!0),Qr(v,[A])},onLeaveCancelled(A){T(A),Qr(ee,[A])}})}function WT(t){if(t==null)return null;if(Me(t))return[yc(t.enter),yc(t.leave)];{const e=yc(t);return[e,e]}}function yc(t){return Hw(t)}function Vn(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[Zi]||(t[Zi]=new Set)).add(e)}function Yr(t,e){e.split(/\s+/).forEach(r=>r&&t.classList.remove(r));const n=t[Zi];n&&(n.delete(e),n.size||(t[Zi]=void 0))}function pf(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let KT=0;function gf(t,e,n,r){const s=t._endId=++KT,i=()=>{s===t._endId&&r()};if(n!=null)return setTimeout(i,n);const{type:o,timeout:l,propCount:c}=GT(t,e);if(!o)return r();const u=o+"end";let h=0;const f=()=>{t.removeEventListener(u,g),i()},g=_=>{_.target===t&&++h>=c&&f()};setTimeout(()=>{h<c&&f()},l+1),t.addEventListener(u,g)}function GT(t,e){const n=window.getComputedStyle(t),r=S=>(n[S]||"").split(", "),s=r(`${ir}Delay`),i=r(`${ir}Duration`),o=mf(s,i),l=r(`${yi}Delay`),c=r(`${yi}Duration`),u=mf(l,c);let h=null,f=0,g=0;e===ir?o>0&&(h=ir,f=o,g=i.length):e===yi?u>0&&(h=yi,f=u,g=c.length):(f=Math.max(o,u),h=f>0?o>u?ir:yi:null,g=h?h===ir?i.length:c.length:0);const _=h===ir&&/\b(transform|all)(,|$)/.test(r(`${ir}Property`).toString());return{type:h,timeout:f,propCount:g,hasTransform:_}}function mf(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,r)=>_f(n)+_f(t[r])))}function _f(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function yf(){return document.body.offsetHeight}function QT(t,e,n){const r=t[Zi];r&&(e=(e?[e,...r]:[...r]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const Va=Symbol("_vod"),Jm=Symbol("_vsh"),YT={beforeMount(t,{value:e},{transition:n}){t[Va]=t.style.display==="none"?"":t.style.display,n&&e?n.beforeEnter(t):vi(t,e)},mounted(t,{value:e},{transition:n}){n&&e&&n.enter(t)},updated(t,{value:e,oldValue:n},{transition:r}){!e!=!n&&(r?e?(r.beforeEnter(t),vi(t,!0),r.enter(t)):r.leave(t,()=>{vi(t,!1)}):vi(t,e))},beforeUnmount(t,{value:e}){vi(t,e)}};function vi(t,e){t.style.display=e?t[Va]:"none",t[Jm]=!e}const JT=Symbol(""),XT=/(^|;)\s*display\s*:/;function ZT(t,e,n){const r=t.style,s=Ye(n);let i=!1;if(n&&!s){if(e)if(Ye(e))for(const o of e.split(";")){const l=o.slice(0,o.indexOf(":")).trim();n[l]==null&&fa(r,l,"")}else for(const o in e)n[o]==null&&fa(r,o,"");for(const o in n)o==="display"&&(i=!0),fa(r,o,n[o])}else if(s){if(e!==n){const o=r[JT];o&&(n+=";"+o),r.cssText=n,i=XT.test(n)}}else e&&t.removeAttribute("style");Va in t&&(t[Va]=i?r.display:"",t[Jm]&&(r.display="none"))}const vf=/\s*!important$/;function fa(t,e,n){if(se(n))n.forEach(r=>fa(t,e,r));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const r=e0(t,e);vf.test(n)?t.setProperty(ps(r),n.replace(vf,""),"important"):t[r]=n}}const wf=["Webkit","Moz","ms"],vc={};function e0(t,e){const n=vc[e];if(n)return n;let r=rn(e);if(r!=="filter"&&r in t)return vc[e]=r;r=rl(r);for(let s=0;s<wf.length;s++){const i=wf[s]+r;if(i in t)return vc[e]=i}return e}const Ef="http://www.w3.org/1999/xlink";function Tf(t,e,n,r,s,i=Yw(e)){r&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Ef,e.slice(6,e.length)):t.setAttributeNS(Ef,e,n):n==null||i&&!jg(n)?t.removeAttribute(e):t.setAttribute(e,i?"":Cn(n)?String(n):n)}function If(t,e,n,r,s){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?Qm(n):n);return}const i=t.tagName;if(e==="value"&&i!=="PROGRESS"&&!i.includes("-")){const l=i==="OPTION"?t.getAttribute("value")||"":t.value,c=n==null?t.type==="checkbox"?"on":"":String(n);(l!==c||!("_value"in t))&&(t.value=c),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const l=typeof t[e];l==="boolean"?n=jg(n):n==null&&l==="string"?(n="",o=!0):l==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(s||e)}function Bn(t,e,n,r){t.addEventListener(e,n,r)}function t0(t,e,n,r){t.removeEventListener(e,n,r)}const Af=Symbol("_vei");function n0(t,e,n,r,s=null){const i=t[Af]||(t[Af]={}),o=i[e];if(r&&o)o.value=r;else{const[l,c]=r0(e);if(r){const u=i[e]=o0(r,s);Bn(t,l,u,c)}else o&&(t0(t,l,o,c),i[e]=void 0)}}const bf=/(?:Once|Passive|Capture)$/;function r0(t){let e;if(bf.test(t)){e={};let r;for(;r=t.match(bf);)t=t.slice(0,t.length-r[0].length),e[r[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):ps(t.slice(2)),e]}let wc=0;const s0=Promise.resolve(),i0=()=>wc||(s0.then(()=>wc=0),wc=Date.now());function o0(t,e){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;un(a0(r,n.value),e,5,[r])};return n.value=t,n.attached=i0(),n}function a0(t,e){if(se(e)){const n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(r=>s=>!s._stopped&&r&&r(s))}else return e}const Rf=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,l0=(t,e,n,r,s,i)=>{const o=s==="svg";e==="class"?QT(t,r,o):e==="style"?ZT(t,n,r):tl(e)?ku(e)||n0(t,e,n,r,i):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):c0(t,e,r,o))?(If(t,e,r),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Tf(t,e,r,o,i,e!=="value")):t._isVueCE&&(/[A-Z]/.test(e)||!Ye(r))?If(t,rn(e),r,i,e):(e==="true-value"?t._trueValue=r:e==="false-value"&&(t._falseValue=r),Tf(t,e,r,o))};function c0(t,e,n,r){if(r)return!!(e==="innerHTML"||e==="textContent"||e in t&&Rf(e)&&pe(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=t.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Rf(e)&&Ye(n)?!1:e in t}const kr=t=>{const e=t.props["onUpdate:modelValue"]||!1;return se(e)?n=>ca(e,n):e};function u0(t){t.target.composing=!0}function Sf(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const en=Symbol("_assign"),Cf={created(t,{modifiers:{lazy:e,trim:n,number:r}},s){t[en]=kr(s);const i=r||s.props&&s.props.type==="number";Bn(t,e?"change":"input",o=>{if(o.target.composing)return;let l=t.value;n&&(l=l.trim()),i&&(l=Aa(l)),t[en](l)}),n&&Bn(t,"change",()=>{t.value=t.value.trim()}),e||(Bn(t,"compositionstart",u0),Bn(t,"compositionend",Sf),Bn(t,"change",Sf))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:r,trim:s,number:i}},o){if(t[en]=kr(o),t.composing)return;const l=(i||t.type==="number")&&!/^0\d/.test(t.value)?Aa(t.value):t.value,c=e??"";l!==c&&(document.activeElement===t&&t.type!=="range"&&(r&&e===n||s&&t.value.trim()===c)||(t.value=c))}},h0={deep:!0,created(t,e,n){t[en]=kr(n),Bn(t,"change",()=>{const r=t._modelValue,s=$s(t),i=t.checked,o=t[en];if(se(r)){const l=Du(r,s),c=l!==-1;if(i&&!c)o(r.concat(s));else if(!i&&c){const u=[...r];u.splice(l,1),o(u)}}else if(Xs(r)){const l=new Set(r);i?l.add(s):l.delete(s),o(l)}else o(Xm(t,i))})},mounted:Pf,beforeUpdate(t,e,n){t[en]=kr(n),Pf(t,e,n)}};function Pf(t,{value:e,oldValue:n},r){t._modelValue=e;let s;if(se(e))s=Du(e,r.props.value)>-1;else if(Xs(e))s=e.has(r.props.value);else{if(e===n)return;s=os(e,Xm(t,!0))}t.checked!==s&&(t.checked=s)}const d0={created(t,{value:e},n){t.checked=os(e,n.props.value),t[en]=kr(n),Bn(t,"change",()=>{t[en]($s(t))})},beforeUpdate(t,{value:e,oldValue:n},r){t[en]=kr(r),e!==n&&(t.checked=os(e,r.props.value))}},f0={deep:!0,created(t,{value:e,modifiers:{number:n}},r){const s=Xs(e);Bn(t,"change",()=>{const i=Array.prototype.filter.call(t.options,o=>o.selected).map(o=>n?Aa($s(o)):$s(o));t[en](t.multiple?s?new Set(i):i:i[0]),t._assigning=!0,ll(()=>{t._assigning=!1})}),t[en]=kr(r)},mounted(t,{value:e}){kf(t,e)},beforeUpdate(t,e,n){t[en]=kr(n)},updated(t,{value:e}){t._assigning||kf(t,e)}};function kf(t,e){const n=t.multiple,r=se(e);if(!(n&&!r&&!Xs(e))){for(let s=0,i=t.options.length;s<i;s++){const o=t.options[s],l=$s(o);if(n)if(r){const c=typeof l;c==="string"||c==="number"?o.selected=e.some(u=>String(u)===String(l)):o.selected=Du(e,l)>-1}else o.selected=e.has(l);else if(os($s(o),e)){t.selectedIndex!==s&&(t.selectedIndex=s);return}}!n&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function $s(t){return"_value"in t?t._value:t.value}function Xm(t,e){const n=e?"_trueValue":"_falseValue";return n in t?t[n]:e}const B2={created(t,e,n){Jo(t,e,n,null,"created")},mounted(t,e,n){Jo(t,e,n,null,"mounted")},beforeUpdate(t,e,n,r){Jo(t,e,n,r,"beforeUpdate")},updated(t,e,n,r){Jo(t,e,n,r,"updated")}};function p0(t,e){switch(t){case"SELECT":return f0;case"TEXTAREA":return Cf;default:switch(e){case"checkbox":return h0;case"radio":return d0;default:return Cf}}}function Jo(t,e,n,r,s){const o=p0(t.tagName,n.props&&n.props.type)[s];o&&o(t,e,n,r)}const g0=["ctrl","shift","alt","meta"],m0={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>g0.some(n=>t[`${n}Key`]&&!e.includes(n))},$2=(t,e)=>{const n=t._withMods||(t._withMods={}),r=e.join(".");return n[r]||(n[r]=(s,...i)=>{for(let o=0;o<e.length;o++){const l=m0[e[o]];if(l&&l(s,e))return}return t(s,...i)})},_0=at({patchProp:l0},$T);let xf;function y0(){return xf||(xf=uT(_0))}const v0=(...t)=>{const e=y0().createApp(...t),{mount:n}=e;return e.mount=r=>{const s=E0(r);if(!s)return;const i=e._component;!pe(i)&&!i.render&&!i.template&&(i.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=n(s,!1,w0(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e};function w0(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function E0(t){return Ye(t)?document.querySelector(t):t}/*!
 * pinia v3.0.2
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Zm;const ml=t=>Zm=t,e_=Symbol();function Jc(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var Ui;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(Ui||(Ui={}));function T0(){const t=Wg(!0),e=t.run(()=>De({}));let n=[],r=[];const s=$u({install(i){ml(s),s._a=i,i.provide(e_,s),i.config.globalProperties.$pinia=s,r.forEach(o=>n.push(o)),r=[]},use(i){return this._a?n.push(i):r.push(i),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return s}const t_=()=>{};function Of(t,e,n,r=t_){t.push(e);const s=()=>{const i=t.indexOf(e);i>-1&&(t.splice(i,1),r())};return!n&&Kg()&&Xw(s),s}function bs(t,...e){t.slice().forEach(n=>{n(...e)})}const I0=t=>t(),Df=Symbol(),Ec=Symbol();function Xc(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,r)=>t.set(r,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const r=e[n],s=t[n];Jc(s)&&Jc(r)&&t.hasOwnProperty(n)&&!Qe(r)&&!Ir(r)?t[n]=Xc(s,r):t[n]=r}return t}const A0=Symbol();function b0(t){return!Jc(t)||!Object.prototype.hasOwnProperty.call(t,A0)}const{assign:cr}=Object;function R0(t){return!!(Qe(t)&&t.effect)}function S0(t,e,n,r){const{state:s,actions:i,getters:o}=e,l=n.state.value[t];let c;function u(){l||(n.state.value[t]=s?s():{});const h=EE(n.state.value[t]);return cr(h,i,Object.keys(o||{}).reduce((f,g)=>(f[g]=$u(Dt(()=>{ml(n);const _=n._s.get(t);return o[g].call(_,_)})),f),{}))}return c=n_(t,u,e,n,r,!0),c}function n_(t,e,n={},r,s,i){let o;const l=cr({actions:{}},n),c={deep:!0};let u,h,f=[],g=[],_;const S=r.state.value[t];!i&&!S&&(r.state.value[t]={}),De({});let k;function C(v){let y;u=h=!1,typeof v=="function"?(v(r.state.value[t]),y={type:Ui.patchFunction,storeId:t,events:_}):(Xc(r.state.value[t],v),y={type:Ui.patchObject,payload:v,storeId:t,events:_});const T=k=Symbol();ll().then(()=>{k===T&&(u=!0)}),h=!0,bs(f,y,r.state.value[t])}const U=i?function(){const{state:y}=n,T=y?y():{};this.$patch(R=>{cr(R,T)})}:t_;function D(){o.stop(),f=[],g=[],r._s.delete(t)}const M=(v,y="")=>{if(Df in v)return v[Ec]=y,v;const T=function(){ml(r);const R=Array.from(arguments),A=[],w=[];function Se(he){A.push(he)}function Ke(he){w.push(he)}bs(g,{args:R,name:T[Ec],store:ee,after:Se,onError:Ke});let Oe;try{Oe=v.apply(this&&this.$id===t?this:ee,R)}catch(he){throw bs(w,he),he}return Oe instanceof Promise?Oe.then(he=>(bs(A,he),he)).catch(he=>(bs(w,he),Promise.reject(he))):(bs(A,Oe),Oe)};return T[Df]=!0,T[Ec]=y,T},j={_p:r,$id:t,$onAction:Of.bind(null,g),$patch:C,$reset:U,$subscribe(v,y={}){const T=Of(f,v,y.detached,()=>R()),R=o.run(()=>Li(()=>r.state.value[t],A=>{(y.flush==="sync"?h:u)&&v({storeId:t,type:Ui.direct,events:_},A)},cr({},c,y)));return T},$dispose:D},ee=po(j);r._s.set(t,ee);const b=(r._a&&r._a.runWithContext||I0)(()=>r._e.run(()=>(o=Wg()).run(()=>e({action:M}))));for(const v in b){const y=b[v];if(Qe(y)&&!R0(y)||Ir(y))i||(S&&b0(y)&&(Qe(y)?y.value=S[v]:Xc(y,S[v])),r.state.value[t][v]=y);else if(typeof y=="function"){const T=M(y,v);b[v]=T,l.actions[v]=y}}return cr(ee,b),cr(Ie(ee),b),Object.defineProperty(ee,"$state",{get:()=>r.state.value[t],set:v=>{C(y=>{cr(y,v)})}}),r._p.forEach(v=>{cr(ee,o.run(()=>v({store:ee,app:r._a,pinia:r,options:l})))}),S&&i&&n.hydrate&&n.hydrate(ee.$state,S),u=!0,h=!0,ee}/*! #__NO_SIDE_EFFECTS__ */function C0(t,e,n){let r;const s=typeof e=="function";r=s?n:e;function i(o,l){const c=rT();return o=o||(c?Zt(e_,null):null),o&&ml(o),o=Zm,o._s.has(t)||(s?n_(t,e,r,o):S0(t,r,o)),o._s.get(t)}return i.$id=t,i}const P0="modulepreload",k0=function(t){return"/"+t},Vf={},Jt=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){let o=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=o(n.map(u=>{if(u=k0(u),u in Vf)return;Vf[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${f}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":P0,h||(g.as="script"),g.crossOrigin="",g.href=u,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((_,S)=>{g.addEventListener("load",_),g.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${u}`)))})}))}function i(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return s.then(o=>{for(const l of o||[])l.status==="rejected"&&i(l.reason);return e().catch(i)})};/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */const Cs=typeof document<"u";function r_(t){return typeof t=="object"||"displayName"in t||"props"in t||"__vccOpts"in t}function x0(t){return t.__esModule||t[Symbol.toStringTag]==="Module"||t.default&&r_(t.default)}const Ce=Object.assign;function Tc(t,e){const n={};for(const r in e){const s=e[r];n[r]=hn(s)?s.map(t):t(s)}return n}const Fi=()=>{},hn=Array.isArray,s_=/#/g,O0=/&/g,D0=/\//g,V0=/=/g,N0=/\?/g,i_=/\+/g,L0=/%5B/g,M0=/%5D/g,o_=/%5E/g,U0=/%60/g,a_=/%7B/g,F0=/%7C/g,l_=/%7D/g,B0=/%20/g;function Qu(t){return encodeURI(""+t).replace(F0,"|").replace(L0,"[").replace(M0,"]")}function $0(t){return Qu(t).replace(a_,"{").replace(l_,"}").replace(o_,"^")}function Zc(t){return Qu(t).replace(i_,"%2B").replace(B0,"+").replace(s_,"%23").replace(O0,"%26").replace(U0,"`").replace(a_,"{").replace(l_,"}").replace(o_,"^")}function j0(t){return Zc(t).replace(V0,"%3D")}function q0(t){return Qu(t).replace(s_,"%23").replace(N0,"%3F")}function H0(t){return t==null?"":q0(t).replace(D0,"%2F")}function eo(t){try{return decodeURIComponent(""+t)}catch{}return""+t}const z0=/\/$/,W0=t=>t.replace(z0,"");function Ic(t,e,n="/"){let r,s={},i="",o="";const l=e.indexOf("#");let c=e.indexOf("?");return l<c&&l>=0&&(c=-1),c>-1&&(r=e.slice(0,c),i=e.slice(c+1,l>-1?l:e.length),s=t(i)),l>-1&&(r=r||e.slice(0,l),o=e.slice(l,e.length)),r=Y0(r??e,n),{fullPath:r+(i&&"?")+i+o,path:r,query:s,hash:eo(o)}}function K0(t,e){const n=e.query?t(e.query):"";return e.path+(n&&"?")+n+(e.hash||"")}function Nf(t,e){return!e||!t.toLowerCase().startsWith(e.toLowerCase())?t:t.slice(e.length)||"/"}function G0(t,e,n){const r=e.matched.length-1,s=n.matched.length-1;return r>-1&&r===s&&js(e.matched[r],n.matched[s])&&c_(e.params,n.params)&&t(e.query)===t(n.query)&&e.hash===n.hash}function js(t,e){return(t.aliasOf||t)===(e.aliasOf||e)}function c_(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(const n in t)if(!Q0(t[n],e[n]))return!1;return!0}function Q0(t,e){return hn(t)?Lf(t,e):hn(e)?Lf(e,t):t===e}function Lf(t,e){return hn(e)?t.length===e.length&&t.every((n,r)=>n===e[r]):t.length===1&&t[0]===e}function Y0(t,e){if(t.startsWith("/"))return t;if(!t)return e;const n=e.split("/"),r=t.split("/"),s=r[r.length-1];(s===".."||s===".")&&r.push("");let i=n.length-1,o,l;for(o=0;o<r.length;o++)if(l=r[o],l!==".")if(l==="..")i>1&&i--;else break;return n.slice(0,i).join("/")+"/"+r.slice(o).join("/")}const or={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};var to;(function(t){t.pop="pop",t.push="push"})(to||(to={}));var Bi;(function(t){t.back="back",t.forward="forward",t.unknown=""})(Bi||(Bi={}));function J0(t){if(!t)if(Cs){const e=document.querySelector("base");t=e&&e.getAttribute("href")||"/",t=t.replace(/^\w+:\/\/[^\/]+/,"")}else t="/";return t[0]!=="/"&&t[0]!=="#"&&(t="/"+t),W0(t)}const X0=/^[^#]+#/;function Z0(t,e){return t.replace(X0,"#")+e}function eI(t,e){const n=document.documentElement.getBoundingClientRect(),r=t.getBoundingClientRect();return{behavior:e.behavior,left:r.left-n.left-(e.left||0),top:r.top-n.top-(e.top||0)}}const _l=()=>({left:window.scrollX,top:window.scrollY});function tI(t){let e;if("el"in t){const n=t.el,r=typeof n=="string"&&n.startsWith("#"),s=typeof n=="string"?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!s)return;e=eI(s,t)}else e=t;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.scrollX,e.top!=null?e.top:window.scrollY)}function Mf(t,e){return(history.state?history.state.position-e:-1)+t}const eu=new Map;function nI(t,e){eu.set(t,e)}function rI(t){const e=eu.get(t);return eu.delete(t),e}let sI=()=>location.protocol+"//"+location.host;function u_(t,e){const{pathname:n,search:r,hash:s}=e,i=t.indexOf("#");if(i>-1){let l=s.includes(t.slice(i))?t.slice(i).length:1,c=s.slice(l);return c[0]!=="/"&&(c="/"+c),Nf(c,"")}return Nf(n,t)+r+s}function iI(t,e,n,r){let s=[],i=[],o=null;const l=({state:g})=>{const _=u_(t,location),S=n.value,k=e.value;let C=0;if(g){if(n.value=_,e.value=g,o&&o===S){o=null;return}C=k?g.position-k.position:0}else r(_);s.forEach(U=>{U(n.value,S,{delta:C,type:to.pop,direction:C?C>0?Bi.forward:Bi.back:Bi.unknown})})};function c(){o=n.value}function u(g){s.push(g);const _=()=>{const S=s.indexOf(g);S>-1&&s.splice(S,1)};return i.push(_),_}function h(){const{history:g}=window;g.state&&g.replaceState(Ce({},g.state,{scroll:_l()}),"")}function f(){for(const g of i)g();i=[],window.removeEventListener("popstate",l),window.removeEventListener("beforeunload",h)}return window.addEventListener("popstate",l),window.addEventListener("beforeunload",h,{passive:!0}),{pauseListeners:c,listen:u,destroy:f}}function Uf(t,e,n,r=!1,s=!1){return{back:t,current:e,forward:n,replaced:r,position:window.history.length,scroll:s?_l():null}}function oI(t){const{history:e,location:n}=window,r={value:u_(t,n)},s={value:e.state};s.value||i(r.value,{back:null,current:r.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function i(c,u,h){const f=t.indexOf("#"),g=f>-1?(n.host&&document.querySelector("base")?t:t.slice(f))+c:sI()+t+c;try{e[h?"replaceState":"pushState"](u,"",g),s.value=u}catch(_){console.error(_),n[h?"replace":"assign"](g)}}function o(c,u){const h=Ce({},e.state,Uf(s.value.back,c,s.value.forward,!0),u,{position:s.value.position});i(c,h,!0),r.value=c}function l(c,u){const h=Ce({},s.value,e.state,{forward:c,scroll:_l()});i(h.current,h,!0);const f=Ce({},Uf(r.value,c,null),{position:h.position+1},u);i(c,f,!1),r.value=c}return{location:r,state:s,push:l,replace:o}}function aI(t){t=J0(t);const e=oI(t),n=iI(t,e.state,e.location,e.replace);function r(i,o=!0){o||n.pauseListeners(),history.go(i)}const s=Ce({location:"",base:t,go:r,createHref:Z0.bind(null,t)},e,n);return Object.defineProperty(s,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(s,"state",{enumerable:!0,get:()=>e.state.value}),s}function lI(t){return typeof t=="string"||t&&typeof t=="object"}function h_(t){return typeof t=="string"||typeof t=="symbol"}const d_=Symbol("");var Ff;(function(t){t[t.aborted=4]="aborted",t[t.cancelled=8]="cancelled",t[t.duplicated=16]="duplicated"})(Ff||(Ff={}));function qs(t,e){return Ce(new Error,{type:t,[d_]:!0},e)}function Nn(t,e){return t instanceof Error&&d_ in t&&(e==null||!!(t.type&e))}const Bf="[^/]+?",cI={sensitive:!1,strict:!1,start:!0,end:!0},uI=/[.+*?^${}()[\]/\\]/g;function hI(t,e){const n=Ce({},cI,e),r=[];let s=n.start?"^":"";const i=[];for(const u of t){const h=u.length?[]:[90];n.strict&&!u.length&&(s+="/");for(let f=0;f<u.length;f++){const g=u[f];let _=40+(n.sensitive?.25:0);if(g.type===0)f||(s+="/"),s+=g.value.replace(uI,"\\$&"),_+=40;else if(g.type===1){const{value:S,repeatable:k,optional:C,regexp:U}=g;i.push({name:S,repeatable:k,optional:C});const D=U||Bf;if(D!==Bf){_+=10;try{new RegExp(`(${D})`)}catch(j){throw new Error(`Invalid custom RegExp for param "${S}" (${D}): `+j.message)}}let M=k?`((?:${D})(?:/(?:${D}))*)`:`(${D})`;f||(M=C&&u.length<2?`(?:/${M})`:"/"+M),C&&(M+="?"),s+=M,_+=20,C&&(_+=-8),k&&(_+=-20),D===".*"&&(_+=-50)}h.push(_)}r.push(h)}if(n.strict&&n.end){const u=r.length-1;r[u][r[u].length-1]+=.7000000000000001}n.strict||(s+="/?"),n.end?s+="$":n.strict&&!s.endsWith("/")&&(s+="(?:/|$)");const o=new RegExp(s,n.sensitive?"":"i");function l(u){const h=u.match(o),f={};if(!h)return null;for(let g=1;g<h.length;g++){const _=h[g]||"",S=i[g-1];f[S.name]=_&&S.repeatable?_.split("/"):_}return f}function c(u){let h="",f=!1;for(const g of t){(!f||!h.endsWith("/"))&&(h+="/"),f=!1;for(const _ of g)if(_.type===0)h+=_.value;else if(_.type===1){const{value:S,repeatable:k,optional:C}=_,U=S in u?u[S]:"";if(hn(U)&&!k)throw new Error(`Provided param "${S}" is an array but it is not repeatable (* or + modifiers)`);const D=hn(U)?U.join("/"):U;if(!D)if(C)g.length<2&&(h.endsWith("/")?h=h.slice(0,-1):f=!0);else throw new Error(`Missing required param "${S}"`);h+=D}}return h||"/"}return{re:o,score:r,keys:i,parse:l,stringify:c}}function dI(t,e){let n=0;for(;n<t.length&&n<e.length;){const r=e[n]-t[n];if(r)return r;n++}return t.length<e.length?t.length===1&&t[0]===80?-1:1:t.length>e.length?e.length===1&&e[0]===80?1:-1:0}function f_(t,e){let n=0;const r=t.score,s=e.score;for(;n<r.length&&n<s.length;){const i=dI(r[n],s[n]);if(i)return i;n++}if(Math.abs(s.length-r.length)===1){if($f(r))return 1;if($f(s))return-1}return s.length-r.length}function $f(t){const e=t[t.length-1];return t.length>0&&e[e.length-1]<0}const fI={type:0,value:""},pI=/[a-zA-Z0-9_]/;function gI(t){if(!t)return[[]];if(t==="/")return[[fI]];if(!t.startsWith("/"))throw new Error(`Invalid path "${t}"`);function e(_){throw new Error(`ERR (${n})/"${u}": ${_}`)}let n=0,r=n;const s=[];let i;function o(){i&&s.push(i),i=[]}let l=0,c,u="",h="";function f(){u&&(n===0?i.push({type:0,value:u}):n===1||n===2||n===3?(i.length>1&&(c==="*"||c==="+")&&e(`A repeatable param (${u}) must be alone in its segment. eg: '/:ids+.`),i.push({type:1,value:u,regexp:h,repeatable:c==="*"||c==="+",optional:c==="*"||c==="?"})):e("Invalid state to consume buffer"),u="")}function g(){u+=c}for(;l<t.length;){if(c=t[l++],c==="\\"&&n!==2){r=n,n=4;continue}switch(n){case 0:c==="/"?(u&&f(),o()):c===":"?(f(),n=1):g();break;case 4:g(),n=r;break;case 1:c==="("?n=2:pI.test(c)?g():(f(),n=0,c!=="*"&&c!=="?"&&c!=="+"&&l--);break;case 2:c===")"?h[h.length-1]=="\\"?h=h.slice(0,-1)+c:n=3:h+=c;break;case 3:f(),n=0,c!=="*"&&c!=="?"&&c!=="+"&&l--,h="";break;default:e("Unknown state");break}}return n===2&&e(`Unfinished custom RegExp for param "${u}"`),f(),o(),s}function mI(t,e,n){const r=hI(gI(t.path),n),s=Ce(r,{record:t,parent:e,children:[],alias:[]});return e&&!s.record.aliasOf==!e.record.aliasOf&&e.children.push(s),s}function _I(t,e){const n=[],r=new Map;e=zf({strict:!1,end:!0,sensitive:!1},e);function s(f){return r.get(f)}function i(f,g,_){const S=!_,k=qf(f);k.aliasOf=_&&_.record;const C=zf(e,f),U=[k];if("alias"in f){const j=typeof f.alias=="string"?[f.alias]:f.alias;for(const ee of j)U.push(qf(Ce({},k,{components:_?_.record.components:k.components,path:ee,aliasOf:_?_.record:k})))}let D,M;for(const j of U){const{path:ee}=j;if(g&&ee[0]!=="/"){const ie=g.record.path,b=ie[ie.length-1]==="/"?"":"/";j.path=g.record.path+(ee&&b+ee)}if(D=mI(j,g,C),_?_.alias.push(D):(M=M||D,M!==D&&M.alias.push(D),S&&f.name&&!Hf(D)&&o(f.name)),p_(D)&&c(D),k.children){const ie=k.children;for(let b=0;b<ie.length;b++)i(ie[b],D,_&&_.children[b])}_=_||D}return M?()=>{o(M)}:Fi}function o(f){if(h_(f)){const g=r.get(f);g&&(r.delete(f),n.splice(n.indexOf(g),1),g.children.forEach(o),g.alias.forEach(o))}else{const g=n.indexOf(f);g>-1&&(n.splice(g,1),f.record.name&&r.delete(f.record.name),f.children.forEach(o),f.alias.forEach(o))}}function l(){return n}function c(f){const g=wI(f,n);n.splice(g,0,f),f.record.name&&!Hf(f)&&r.set(f.record.name,f)}function u(f,g){let _,S={},k,C;if("name"in f&&f.name){if(_=r.get(f.name),!_)throw qs(1,{location:f});C=_.record.name,S=Ce(jf(g.params,_.keys.filter(M=>!M.optional).concat(_.parent?_.parent.keys.filter(M=>M.optional):[]).map(M=>M.name)),f.params&&jf(f.params,_.keys.map(M=>M.name))),k=_.stringify(S)}else if(f.path!=null)k=f.path,_=n.find(M=>M.re.test(k)),_&&(S=_.parse(k),C=_.record.name);else{if(_=g.name?r.get(g.name):n.find(M=>M.re.test(g.path)),!_)throw qs(1,{location:f,currentLocation:g});C=_.record.name,S=Ce({},g.params,f.params),k=_.stringify(S)}const U=[];let D=_;for(;D;)U.unshift(D.record),D=D.parent;return{name:C,path:k,params:S,matched:U,meta:vI(U)}}t.forEach(f=>i(f));function h(){n.length=0,r.clear()}return{addRoute:i,resolve:u,removeRoute:o,clearRoutes:h,getRoutes:l,getRecordMatcher:s}}function jf(t,e){const n={};for(const r of e)r in t&&(n[r]=t[r]);return n}function qf(t){const e={path:t.path,redirect:t.redirect,name:t.name,meta:t.meta||{},aliasOf:t.aliasOf,beforeEnter:t.beforeEnter,props:yI(t),children:t.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in t?t.components||null:t.component&&{default:t.component}};return Object.defineProperty(e,"mods",{value:{}}),e}function yI(t){const e={},n=t.props||!1;if("component"in t)e.default=n;else for(const r in t.components)e[r]=typeof n=="object"?n[r]:n;return e}function Hf(t){for(;t;){if(t.record.aliasOf)return!0;t=t.parent}return!1}function vI(t){return t.reduce((e,n)=>Ce(e,n.meta),{})}function zf(t,e){const n={};for(const r in t)n[r]=r in e?e[r]:t[r];return n}function wI(t,e){let n=0,r=e.length;for(;n!==r;){const i=n+r>>1;f_(t,e[i])<0?r=i:n=i+1}const s=EI(t);return s&&(r=e.lastIndexOf(s,r-1)),r}function EI(t){let e=t;for(;e=e.parent;)if(p_(e)&&f_(t,e)===0)return e}function p_({record:t}){return!!(t.name||t.components&&Object.keys(t.components).length||t.redirect)}function TI(t){const e={};if(t===""||t==="?")return e;const r=(t[0]==="?"?t.slice(1):t).split("&");for(let s=0;s<r.length;++s){const i=r[s].replace(i_," "),o=i.indexOf("="),l=eo(o<0?i:i.slice(0,o)),c=o<0?null:eo(i.slice(o+1));if(l in e){let u=e[l];hn(u)||(u=e[l]=[u]),u.push(c)}else e[l]=c}return e}function Wf(t){let e="";for(let n in t){const r=t[n];if(n=j0(n),r==null){r!==void 0&&(e+=(e.length?"&":"")+n);continue}(hn(r)?r.map(i=>i&&Zc(i)):[r&&Zc(r)]).forEach(i=>{i!==void 0&&(e+=(e.length?"&":"")+n,i!=null&&(e+="="+i))})}return e}function II(t){const e={};for(const n in t){const r=t[n];r!==void 0&&(e[n]=hn(r)?r.map(s=>s==null?null:""+s):r==null?r:""+r)}return e}const AI=Symbol(""),Kf=Symbol(""),yl=Symbol(""),Yu=Symbol(""),tu=Symbol("");function wi(){let t=[];function e(r){return t.push(r),()=>{const s=t.indexOf(r);s>-1&&t.splice(s,1)}}function n(){t=[]}return{add:e,list:()=>t.slice(),reset:n}}function pr(t,e,n,r,s,i=o=>o()){const o=r&&(r.enterCallbacks[s]=r.enterCallbacks[s]||[]);return()=>new Promise((l,c)=>{const u=g=>{g===!1?c(qs(4,{from:n,to:e})):g instanceof Error?c(g):lI(g)?c(qs(2,{from:e,to:g})):(o&&r.enterCallbacks[s]===o&&typeof g=="function"&&o.push(g),l())},h=i(()=>t.call(r&&r.instances[s],e,n,u));let f=Promise.resolve(h);t.length<3&&(f=f.then(u)),f.catch(g=>c(g))})}function Ac(t,e,n,r,s=i=>i()){const i=[];for(const o of t)for(const l in o.components){let c=o.components[l];if(!(e!=="beforeRouteEnter"&&!o.instances[l]))if(r_(c)){const h=(c.__vccOpts||c)[e];h&&i.push(pr(h,n,r,o,l,s))}else{let u=c();i.push(()=>u.then(h=>{if(!h)throw new Error(`Couldn't resolve component "${l}" at "${o.path}"`);const f=x0(h)?h.default:h;o.mods[l]=h,o.components[l]=f;const _=(f.__vccOpts||f)[e];return _&&pr(_,n,r,o,l,s)()}))}}return i}function Gf(t){const e=Zt(yl),n=Zt(Yu),r=Dt(()=>{const c=tt(t.to);return e.resolve(c)}),s=Dt(()=>{const{matched:c}=r.value,{length:u}=c,h=c[u-1],f=n.matched;if(!h||!f.length)return-1;const g=f.findIndex(js.bind(null,h));if(g>-1)return g;const _=Qf(c[u-2]);return u>1&&Qf(h)===_&&f[f.length-1].path!==_?f.findIndex(js.bind(null,c[u-2])):g}),i=Dt(()=>s.value>-1&&CI(n.params,r.value.params)),o=Dt(()=>s.value>-1&&s.value===n.matched.length-1&&c_(n.params,r.value.params));function l(c={}){if(SI(c)){const u=e[tt(t.replace)?"replace":"push"](tt(t.to)).catch(Fi);return t.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>u),u}return Promise.resolve()}return{route:r,href:Dt(()=>r.value.href),isActive:i,isExactActive:o,navigate:l}}function bI(t){return t.length===1?t[0]:t}const RI=Im({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Gf,setup(t,{slots:e}){const n=po(Gf(t)),{options:r}=Zt(yl),s=Dt(()=>({[Yf(t.activeClass,r.linkActiveClass,"router-link-active")]:n.isActive,[Yf(t.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const i=e.default&&bI(e.default(n));return t.custom?i:Gu("a",{"aria-current":n.isExactActive?t.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:s.value},i)}}}),qt=RI;function SI(t){if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget&&t.currentTarget.getAttribute){const e=t.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return t.preventDefault&&t.preventDefault(),!0}}function CI(t,e){for(const n in e){const r=e[n],s=t[n];if(typeof r=="string"){if(r!==s)return!1}else if(!hn(s)||s.length!==r.length||r.some((i,o)=>i!==s[o]))return!1}return!0}function Qf(t){return t?t.aliasOf?t.aliasOf.path:t.path:""}const Yf=(t,e,n)=>t??e??n,PI=Im({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(t,{attrs:e,slots:n}){const r=Zt(tu),s=Dt(()=>t.route||r.value),i=Zt(Kf,0),o=Dt(()=>{let u=tt(i);const{matched:h}=s.value;let f;for(;(f=h[u])&&!f.components;)u++;return u}),l=Dt(()=>s.value.matched[o.value]);ua(Kf,Dt(()=>o.value+1)),ua(AI,l),ua(tu,s);const c=De();return Li(()=>[c.value,l.value,t.name],([u,h,f],[g,_,S])=>{h&&(h.instances[f]=u,_&&_!==h&&u&&u===g&&(h.leaveGuards.size||(h.leaveGuards=_.leaveGuards),h.updateGuards.size||(h.updateGuards=_.updateGuards))),u&&h&&(!_||!js(h,_)||!g)&&(h.enterCallbacks[f]||[]).forEach(k=>k(u))},{flush:"post"}),()=>{const u=s.value,h=t.name,f=l.value,g=f&&f.components[h];if(!g)return Jf(n.default,{Component:g,route:u});const _=f.props[h],S=_?_===!0?u.params:typeof _=="function"?_(u):_:null,C=Gu(g,Ce({},S,e,{onVnodeUnmounted:U=>{U.component.isUnmounted&&(f.instances[h]=null)},ref:c}));return Jf(n.default,{Component:C,route:u})||C}}});function Jf(t,e){if(!t)return null;const n=t(e);return n.length===1?n[0]:n}const g_=PI;function kI(t){const e=_I(t.routes,t),n=t.parseQuery||TI,r=t.stringifyQuery||Wf,s=t.history,i=wi(),o=wi(),l=wi(),c=yE(or);let u=or;Cs&&t.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const h=Tc.bind(null,N=>""+N),f=Tc.bind(null,H0),g=Tc.bind(null,eo);function _(N,X){let J,te;return h_(N)?(J=e.getRecordMatcher(N),te=X):te=N,e.addRoute(te,J)}function S(N){const X=e.getRecordMatcher(N);X&&e.removeRoute(X)}function k(){return e.getRoutes().map(N=>N.record)}function C(N){return!!e.getRecordMatcher(N)}function U(N,X){if(X=Ce({},X||c.value),typeof N=="string"){const P=Ic(n,N,X.path),L=e.resolve({path:P.path},X),$=s.createHref(P.fullPath);return Ce(P,L,{params:g(L.params),hash:eo(P.hash),redirectedFrom:void 0,href:$})}let J;if(N.path!=null)J=Ce({},N,{path:Ic(n,N.path,X.path).path});else{const P=Ce({},N.params);for(const L in P)P[L]==null&&delete P[L];J=Ce({},N,{params:f(P)}),X.params=f(X.params)}const te=e.resolve(J,X),Ae=N.hash||"";te.params=h(g(te.params));const E=K0(r,Ce({},N,{hash:$0(Ae),path:te.path})),I=s.createHref(E);return Ce({fullPath:E,hash:Ae,query:r===Wf?II(N.query):N.query||{}},te,{redirectedFrom:void 0,href:I})}function D(N){return typeof N=="string"?Ic(n,N,c.value.path):Ce({},N)}function M(N,X){if(u!==N)return qs(8,{from:X,to:N})}function j(N){return b(N)}function ee(N){return j(Ce(D(N),{replace:!0}))}function ie(N){const X=N.matched[N.matched.length-1];if(X&&X.redirect){const{redirect:J}=X;let te=typeof J=="function"?J(N):J;return typeof te=="string"&&(te=te.includes("?")||te.includes("#")?te=D(te):{path:te},te.params={}),Ce({query:N.query,hash:N.hash,params:te.path!=null?{}:N.params},te)}}function b(N,X){const J=u=U(N),te=c.value,Ae=N.state,E=N.force,I=N.replace===!0,P=ie(J);if(P)return b(Ce(D(P),{state:typeof P=="object"?Ce({},Ae,P.state):Ae,force:E,replace:I}),X||J);const L=J;L.redirectedFrom=X;let $;return!E&&G0(r,te,J)&&($=qs(16,{to:L,from:te}),Kt(te,te,!0,!1)),($?Promise.resolve($):T(L,te)).catch(F=>Nn(F)?Nn(F,2)?F:on(F):_e(F,L,te)).then(F=>{if(F){if(Nn(F,2))return b(Ce({replace:I},D(F.to),{state:typeof F.to=="object"?Ce({},Ae,F.to.state):Ae,force:E}),X||L)}else F=A(L,te,!0,I,Ae);return R(L,te,F),F})}function v(N,X){const J=M(N,X);return J?Promise.reject(J):Promise.resolve()}function y(N){const X=er.values().next().value;return X&&typeof X.runWithContext=="function"?X.runWithContext(N):N()}function T(N,X){let J;const[te,Ae,E]=xI(N,X);J=Ac(te.reverse(),"beforeRouteLeave",N,X);for(const P of te)P.leaveGuards.forEach(L=>{J.push(pr(L,N,X))});const I=v.bind(null,N,X);return J.push(I),Lt(J).then(()=>{J=[];for(const P of i.list())J.push(pr(P,N,X));return J.push(I),Lt(J)}).then(()=>{J=Ac(Ae,"beforeRouteUpdate",N,X);for(const P of Ae)P.updateGuards.forEach(L=>{J.push(pr(L,N,X))});return J.push(I),Lt(J)}).then(()=>{J=[];for(const P of E)if(P.beforeEnter)if(hn(P.beforeEnter))for(const L of P.beforeEnter)J.push(pr(L,N,X));else J.push(pr(P.beforeEnter,N,X));return J.push(I),Lt(J)}).then(()=>(N.matched.forEach(P=>P.enterCallbacks={}),J=Ac(E,"beforeRouteEnter",N,X,y),J.push(I),Lt(J))).then(()=>{J=[];for(const P of o.list())J.push(pr(P,N,X));return J.push(I),Lt(J)}).catch(P=>Nn(P,8)?P:Promise.reject(P))}function R(N,X,J){l.list().forEach(te=>y(()=>te(N,X,J)))}function A(N,X,J,te,Ae){const E=M(N,X);if(E)return E;const I=X===or,P=Cs?history.state:{};J&&(te||I?s.replace(N.fullPath,Ce({scroll:I&&P&&P.scroll},Ae)):s.push(N.fullPath,Ae)),c.value=N,Kt(N,X,J,I),on()}let w;function Se(){w||(w=s.listen((N,X,J)=>{if(!gn.listening)return;const te=U(N),Ae=ie(te);if(Ae){b(Ce(Ae,{replace:!0,force:!0}),te).catch(Fi);return}u=te;const E=c.value;Cs&&nI(Mf(E.fullPath,J.delta),_l()),T(te,E).catch(I=>Nn(I,12)?I:Nn(I,2)?(b(Ce(D(I.to),{force:!0}),te).then(P=>{Nn(P,20)&&!J.delta&&J.type===to.pop&&s.go(-1,!1)}).catch(Fi),Promise.reject()):(J.delta&&s.go(-J.delta,!1),_e(I,te,E))).then(I=>{I=I||A(te,E,!1),I&&(J.delta&&!Nn(I,8)?s.go(-J.delta,!1):J.type===to.pop&&Nn(I,20)&&s.go(-1,!1)),R(te,E,I)}).catch(Fi)}))}let Ke=wi(),Oe=wi(),he;function _e(N,X,J){on(N);const te=Oe.list();return te.length?te.forEach(Ae=>Ae(N,X,J)):console.error(N),Promise.reject(N)}function Bt(){return he&&c.value!==or?Promise.resolve():new Promise((N,X)=>{Ke.add([N,X])})}function on(N){return he||(he=!N,Se(),Ke.list().forEach(([X,J])=>N?J(N):X()),Ke.reset()),N}function Kt(N,X,J,te){const{scrollBehavior:Ae}=t;if(!Cs||!Ae)return Promise.resolve();const E=!J&&rI(Mf(N.fullPath,0))||(te||!J)&&history.state&&history.state.scroll||null;return ll().then(()=>Ae(N,X,E)).then(I=>I&&tI(I)).catch(I=>_e(I,N,X))}const $e=N=>s.go(N);let je;const er=new Set,gn={currentRoute:c,listening:!0,addRoute:_,removeRoute:S,clearRoutes:e.clearRoutes,hasRoute:C,getRoutes:k,resolve:U,options:t,push:j,replace:ee,go:$e,back:()=>$e(-1),forward:()=>$e(1),beforeEach:i.add,beforeResolve:o.add,afterEach:l.add,onError:Oe.add,isReady:Bt,install(N){const X=this;N.component("RouterLink",qt),N.component("RouterView",g_),N.config.globalProperties.$router=X,Object.defineProperty(N.config.globalProperties,"$route",{enumerable:!0,get:()=>tt(c)}),Cs&&!je&&c.value===or&&(je=!0,j(s.location).catch(Ae=>{}));const J={};for(const Ae in or)Object.defineProperty(J,Ae,{get:()=>c.value[Ae],enumerable:!0});N.provide(yl,X),N.provide(Yu,lm(J)),N.provide(tu,c);const te=N.unmount;er.add(N),N.unmount=function(){er.delete(N),er.size<1&&(u=or,w&&w(),w=null,c.value=or,je=!1,he=!1),te()}}};function Lt(N){return N.reduce((X,J)=>X.then(()=>y(J)),Promise.resolve())}return gn}function xI(t,e){const n=[],r=[],s=[],i=Math.max(e.matched.length,t.matched.length);for(let o=0;o<i;o++){const l=e.matched[o];l&&(t.matched.find(u=>js(u,l))?r.push(l):n.push(l));const c=t.matched[o];c&&(e.matched.find(u=>js(u,c))||s.push(c))}return[n,r,s]}function OI(){return Zt(yl)}function j2(t){return Zt(Yu)}const DI="/assets/2-DNNhCTub.png",Xf="/assets/males-DN9f4Rio.png",Zs=(t,e)=>{const n=t.__vccOpts||t;for(const[r,s]of e)n[r]=s;return n},VI={},NI={class:"mt-12 bg-gray-50 text-[#825E3F] rounded-xl p-8 md:p-12 shadow-2xl hover:shadow-3xl transition-all duration-300 z-10 group"};function LI(t,e){return ke(),Ne("div",NI,e[0]||(e[0]=[pl('<div class="max-w-4xl mx-auto text-center"><div class="mb-6 flex justify-center"><div class="bg-[#825E3F] bg-opacity-20 p-4 rounded-full group-hover:bg-opacity-30 transition-colors"><svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div></div><h3 class="playfair text-3xl md:text-5xl text-[#825E3F] font-bold mb-6"> Our Core Commitment <span class="block w-16 h-1 bg-red mt-4 mx-auto rounded-full group-hover:w-24 transition-all"></span></h3><div class="space-y-6"><p class="lora text-lg md:text-xl text-justify text-gray-500 leading-relaxed opacity-95 max-w-3xl mx-auto"> At EduPro, we bridge academic excellence with community empowerment. Through innovative solutions and personalized support, we equip learners at all levels with skills for success while fostering digital citizenship and career readiness in underserved communities. </p><div class="flex justify-center space-x-2"><div class="w-3 h-3 bg-white bg-opacity-30 rounded-full animate-pulse"></div><div class="w-3 h-3 bg-white bg-opacity-30 rounded-full animate-pulse delay-100"></div><div class="w-3 h-3 bg-white bg-opacity-30 rounded-full animate-pulse delay-200"></div></div></div></div>',1)]))}const MI=Zs(VI,[["render",LI]]),UI={},FI={class:"py-20 bg-white"};function BI(t,e){return ke(),Ne("section",FI,e[0]||(e[0]=[pl('<div class="container mx-auto px-4"><h2 class="playfair text-3xl md:text-5xl text-[#825E3F] font-bold text-center mb-12 text-[#825E3F]"> Our Quality Services </h2><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"><div class="bg-blue-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all"><div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg></div><h3 class="text-xl font-semibold mb-4">Academic Editing &amp; Proofreading</h3><ul class="list-disc pl-5 space-y-2 text-gray-600"><li>Undergraduate &amp; Postgraduate Work</li><li>Grammar, formatting, and clarity review</li><li>In-text citation verification</li><li>Reference list validation</li><li>Journal submission support</li></ul></div><div class="bg-green-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all"><div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg></div><h3 class="text-xl font-semibold mb-4">Seminars &amp; Workshops</h3><ul class="list-disc pl-5 space-y-2 text-gray-600"><li>Academic writing &amp; research skills</li><li>Digital literacy training</li><li>Cybersecurity workshops</li><li>Online/in-person options</li><li>All age groups catered</li></ul></div><div class="bg-purple-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all"><div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg></div><h3 class="text-xl font-semibold mb-4">Tutoring Services</h3><div class="space-y-4"><div><h4 class="font-medium mb-2">Primary/Secondary</h4><ul class="list-disc pl-5 space-y-1 text-gray-600"><li>Personalized subject tutoring</li><li>Foundation skill building</li><li>Performance improvement</li></ul></div><div><h4 class="font-medium mb-2">Tertiary Students</h4><ul class="list-disc pl-5 space-y-1 text-gray-600"><li>University course support</li><li>Group &amp; individual sessions</li><li>Online/face-to-face options</li></ul></div></div></div><div class="bg-orange-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all"><div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg></div><h3 class="text-xl font-semibold mb-4">Computer Classes</h3><ul class="list-disc pl-5 space-y-2 text-gray-600"><li>Basic computer literacy</li><li>Typing &amp; internet research</li><li>Educational software training</li><li>Holiday/weekend classes</li><li>Child-friendly curriculum</li></ul></div><div class="bg-teal-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all"><div class="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg></div><h3 class="text-xl font-semibold mb-4">Community Programs</h3><ul class="list-disc pl-5 space-y-2 text-gray-600"><li>Career planning sessions</li><li>Mentorship initiatives</li><li>Digital literacy outreach</li><li>Underserved community support</li><li>Customized local programs</li></ul></div></div></div>',1)]))}const $I=Zs(UI,[["render",BI]]),jI={__name:"AboutSection",setup(t){return De([{value:"98%",title:"Success Rate"},{value:"200+",title:"Students Helped"},{value:"10+",title:"Expert Consultants"},{value:"24/7",title:"Support Available"}]),(e,n)=>(ke(),Ne("div",null,[we($I),n[0]||(n[0]=pl('<section class="py-20 bg-white relative"><div class="hidden md:block absolute inset-0 z-0 overflow-hidden"><img src="'+Xf+'" alt="About Us" class="w-full h-full object-cover rounded-lg shadow-xl"><div class="absolute bottom-6 right-6 bg-primary-color p-6 rounded-lg text-[#e5e9f0] playfair text-2xl shadow-lg"> 5+ Years Experience </div></div><div class="container mx-auto px-4 relative z-10"><div class="md:hidden"><div class="relative w-full h-full mb-12"><img src="'+Xf+'" alt="About Us" class="rounded-lg shadow-xl w-full"><div class="absolute -bottom-6 -right-6 bg-primary-color p-6 rounded-lg text-[#e5e9f0] playfair text-2xl shadow-lg"> 5+ Years Experience </div></div></div><div class="md:bg-white md:bg-opacity-30 md:backdrop-blur-sm md:p-8 md:rounded-lg"><h2 class="playfair text-3xl md:text-5xl text-primary-color font-bold text-center mb-12"> Why Choose EduPro Learning? </h2><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"><div class="bg-blue-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"><div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></div><h3 class="text-xl font-semibold mb-4">Expert Team</h3><ul class="list-disc pl-5 space-y-2 text-gray-600 text-sm"><li>Master&#39;s &amp; PhD qualified professionals</li><li>Published researchers &amp; conference speakers</li><li>Educators &amp; industry experts</li><li>Personalized service since 2020</li></ul></div><div class="bg-green-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"><div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div><h3 class="text-xl font-semibold mb-4">Quality Commitment</h3><ul class="list-disc pl-5 space-y-2 text-gray-600 text-sm"><li>Rigorous project reviews</li><li>Updated academic guidelines</li><li>Curriculum-aligned tutoring</li><li>Modern tech integration</li></ul></div><div class="bg-purple-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"><div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg></div><h3 class="text-xl font-semibold mb-4">Client-Centered</h3><ul class="list-disc pl-5 space-y-2 text-gray-600 text-sm"><li>Flexible session formats</li><li>Personalized learning plans</li><li>Multiple communication channels</li><li>Accessibility focus</li></ul></div><div class="bg-orange-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"><div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4"><svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg></div><h3 class="text-xl font-semibold mb-4">Community Impact</h3><ul class="list-disc pl-5 space-y-2 text-gray-600 text-sm"><li>Digital literacy programs</li><li>Youth mentorship initiatives</li><li>Remote area outreach</li><li>Career guidance workshops</li></ul></div></div></div></div></section>',1)),we(MI)]))}},m_="/assets/logo-B8vNLRbn.png";function qI(){return{clients:De({items:[],lastVisible:null,hasMore:!0,filters:{},orderBy:{field:"createdAt",direction:"desc"},pageSize:10,clientsItems:[],total:0,search:{term:"",field:"name",results:[],isActive:!1}}),clientsubmissions:De({items:[],lastVisible:null,hasMore:!0,filters:{},orderBy:{field:"createdAt",direction:"desc"},pageSize:10,total:0,clientsItems:[],search:{term:"",field:"name",results:[],isActive:!1}}),recentactivity:De({items:[],lastVisible:null,hasMore:!0,filters:{},orderBy:{field:"createdAt",direction:"desc"},pageSize:10,clientsItems:[],total:0,search:{term:"",field:"name",results:[],isActive:!1}}),testmonials:De({items:[],lastVisible:null,hasMore:!0,filters:{},orderBy:{field:"createdAt",direction:"desc"},pageSize:10,clientsItems:[],total:0,search:{term:"",field:"name",results:[],isActive:!1}}),payments:De({items:[],lastVisible:null,hasMore:!0,filters:{},orderBy:{field:"createdAt",direction:"desc"},pageSize:10,clientsItems:[],total:0,search:{term:"",field:"name",results:[],isActive:!1}}),currentUser:De(null),recentActivity:De([]),loading:De(!1),error:De(null),authInitialized:De(!1)}}const HI=()=>{};var Zf={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const __=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},zI=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],l=t[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},y_={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,l=o?t[s+1]:0,c=s+2<t.length,u=c?t[s+2]:0,h=i>>2,f=(i&3)<<4|l>>4;let g=(l&15)<<2|u>>6,_=u&63;c||(_=64,o||(g=64)),r.push(n[h],n[f],n[g],n[_])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(__(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):zI(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],l=s<t.length?n[t.charAt(s)]:0;++s;const u=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||l==null||u==null||f==null)throw new WI;const g=i<<2|l>>4;if(r.push(g),u!==64){const _=l<<4&240|u>>2;if(r.push(_),f!==64){const S=u<<6&192|f;r.push(S)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class WI extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const KI=function(t){const e=__(t);return y_.encodeByteArray(e,!0)},Na=function(t){return KI(t).replace(/\./g,"")},v_=function(t){try{return y_.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GI(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QI=()=>GI().__FIREBASE_DEFAULTS__,YI=()=>{if(typeof process>"u"||typeof Zf>"u")return;const t=Zf.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},JI=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&v_(t[1]);return e&&JSON.parse(e)},vl=()=>{try{return HI()||QI()||YI()||JI()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},w_=t=>{var e,n;return(n=(e=vl())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},Ju=t=>{const e=w_(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},E_=()=>{var t;return(t=vl())===null||t===void 0?void 0:t.config},T_=t=>{var e;return(e=vl())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XI{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ur(t){return t.endsWith(".cloudworkstations.dev")}async function wl(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I_(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",s=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},t);return[Na(JSON.stringify(n)),Na(JSON.stringify(o)),""].join(".")}const $i={};function ZI(){const t={prod:[],emulator:[]};for(const e of Object.keys($i))$i[e]?t.emulator.push(e):t.prod.push(e);return t}function eA(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let ep=!1;function El(t,e){if(typeof window>"u"||typeof document>"u"||!Ur(window.location.host)||$i[t]===e||$i[t]||ep)return;$i[t]=e;function n(g){return`__firebase__banner__${g}`}const r="__firebase__banner",i=ZI().prod.length>0;function o(){const g=document.getElementById(r);g&&g.remove()}function l(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function c(g,_){g.setAttribute("width","24"),g.setAttribute("id",_),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function u(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{ep=!0,o()},g}function h(g,_){g.setAttribute("id",_),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function f(){const g=eA(r),_=n("text"),S=document.getElementById(_)||document.createElement("span"),k=n("learnmore"),C=document.getElementById(k)||document.createElement("a"),U=n("preprendIcon"),D=document.getElementById(U)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const M=g.element;l(M),h(C,k);const j=u();c(D,U),M.append(D,S,C,j),document.body.appendChild(M)}i?(S.innerText="Preview backend disconnected.",D.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(D.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,S.innerText="Preview backend running in this workspace."),S.setAttribute("id",_)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function tA(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Rt())}function nA(){var t;const e=(t=vl())===null||t===void 0?void 0:t.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function rA(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function sA(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function iA(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function oA(){const t=Rt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function aA(){return!nA()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function lA(){try{return typeof indexedDB=="object"}catch{return!1}}function cA(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uA="FirebaseError";class kn extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=uA,Object.setPrototypeOf(this,kn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,_o.prototype.create)}}class _o{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?hA(i,r):"Error",l=`${this.serviceName}: ${o} (${s}).`;return new kn(s,l,r)}}function hA(t,e){return t.replace(dA,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const dA=/\{\$([^}]+)}/g;function fA(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function as(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(tp(i)&&tp(o)){if(!as(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function tp(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yo(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function bi(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ri(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function pA(t,e){const n=new gA(t,e);return n.subscribe.bind(n)}class gA{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");mA(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=bc),s.error===void 0&&(s.error=bc),s.complete===void 0&&(s.complete=bc);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function mA(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function bc(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xe(t){return t&&t._delegate?t._delegate:t}class Wn{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _A{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new XI;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(vA(e))try{this.getOrInitializeService({instanceIdentifier:Xr})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Xr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xr){return this.instances.has(e)}getOptions(e=Xr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);r===l&&o.resolve(s)}return s}onInit(e,n){var r;const s=this.normalizeInstanceIdentifier(n),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:yA(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Xr){return this.component?this.component.multipleInstances?e:Xr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function yA(t){return t===Xr?void 0:t}function vA(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wA{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new _A(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ye;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(ye||(ye={}));const EA={debug:ye.DEBUG,verbose:ye.VERBOSE,info:ye.INFO,warn:ye.WARN,error:ye.ERROR,silent:ye.SILENT},TA=ye.INFO,IA={[ye.DEBUG]:"log",[ye.VERBOSE]:"log",[ye.INFO]:"info",[ye.WARN]:"warn",[ye.ERROR]:"error"},AA=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=IA[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Xu{constructor(e){this.name=e,this._logLevel=TA,this._logHandler=AA,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ye))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?EA[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ye.DEBUG,...e),this._logHandler(this,ye.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ye.VERBOSE,...e),this._logHandler(this,ye.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ye.INFO,...e),this._logHandler(this,ye.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ye.WARN,...e),this._logHandler(this,ye.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ye.ERROR,...e),this._logHandler(this,ye.ERROR,...e)}}const bA=(t,e)=>e.some(n=>t instanceof n);let np,rp;function RA(){return np||(np=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function SA(){return rp||(rp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const A_=new WeakMap,nu=new WeakMap,b_=new WeakMap,Rc=new WeakMap,Zu=new WeakMap;function CA(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(Ar(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&A_.set(n,t)}).catch(()=>{}),Zu.set(e,t),e}function PA(t){if(nu.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});nu.set(t,e)}let ru={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return nu.get(t);if(e==="objectStoreNames")return t.objectStoreNames||b_.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Ar(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function kA(t){ru=t(ru)}function xA(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Sc(this),e,...n);return b_.set(r,e.sort?e.sort():[e]),Ar(r)}:SA().includes(t)?function(...e){return t.apply(Sc(this),e),Ar(A_.get(this))}:function(...e){return Ar(t.apply(Sc(this),e))}}function OA(t){return typeof t=="function"?xA(t):(t instanceof IDBTransaction&&PA(t),bA(t,RA())?new Proxy(t,ru):t)}function Ar(t){if(t instanceof IDBRequest)return CA(t);if(Rc.has(t))return Rc.get(t);const e=OA(t);return e!==t&&(Rc.set(t,e),Zu.set(e,t)),e}const Sc=t=>Zu.get(t);function DA(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),l=Ar(o);return r&&o.addEventListener("upgradeneeded",c=>{r(Ar(o.result),c.oldVersion,c.newVersion,Ar(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),l.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",u=>s(u.oldVersion,u.newVersion,u))}).catch(()=>{}),l}const VA=["get","getKey","getAll","getAllKeys","count"],NA=["put","add","delete","clear"],Cc=new Map;function sp(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Cc.get(e))return Cc.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=NA.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||VA.includes(n)))return;const i=async function(o,...l){const c=this.transaction(o,s?"readwrite":"readonly");let u=c.store;return r&&(u=u.index(l.shift())),(await Promise.all([u[n](...l),s&&c.done]))[0]};return Cc.set(e,i),i}kA(t=>({...t,get:(e,n,r)=>sp(e,n)||t.get(e,n,r),has:(e,n)=>!!sp(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LA{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(MA(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function MA(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const su="@firebase/app",ip="0.13.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kn=new Xu("@firebase/app"),UA="@firebase/app-compat",FA="@firebase/analytics-compat",BA="@firebase/analytics",$A="@firebase/app-check-compat",jA="@firebase/app-check",qA="@firebase/auth",HA="@firebase/auth-compat",zA="@firebase/database",WA="@firebase/data-connect",KA="@firebase/database-compat",GA="@firebase/functions",QA="@firebase/functions-compat",YA="@firebase/installations",JA="@firebase/installations-compat",XA="@firebase/messaging",ZA="@firebase/messaging-compat",eb="@firebase/performance",tb="@firebase/performance-compat",nb="@firebase/remote-config",rb="@firebase/remote-config-compat",sb="@firebase/storage",ib="@firebase/storage-compat",ob="@firebase/firestore",ab="@firebase/ai",lb="@firebase/firestore-compat",cb="firebase",ub="11.8.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iu="[DEFAULT]",hb={[su]:"fire-core",[UA]:"fire-core-compat",[BA]:"fire-analytics",[FA]:"fire-analytics-compat",[jA]:"fire-app-check",[$A]:"fire-app-check-compat",[qA]:"fire-auth",[HA]:"fire-auth-compat",[zA]:"fire-rtdb",[WA]:"fire-data-connect",[KA]:"fire-rtdb-compat",[GA]:"fire-fn",[QA]:"fire-fn-compat",[YA]:"fire-iid",[JA]:"fire-iid-compat",[XA]:"fire-fcm",[ZA]:"fire-fcm-compat",[eb]:"fire-perf",[tb]:"fire-perf-compat",[nb]:"fire-rc",[rb]:"fire-rc-compat",[sb]:"fire-gcs",[ib]:"fire-gcs-compat",[ob]:"fire-fst",[lb]:"fire-fst-compat",[ab]:"fire-vertex","fire-js":"fire-js",[cb]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const La=new Map,db=new Map,ou=new Map;function op(t,e){try{t.container.addComponent(e)}catch(n){Kn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function xr(t){const e=t.name;if(ou.has(e))return Kn.debug(`There were multiple attempts to register component ${e}.`),!1;ou.set(e,t);for(const n of La.values())op(n,t);for(const n of db.values())op(n,t);return!0}function vo(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Ut(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},br=new _o("app","Firebase",fb);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pb{constructor(e,n,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Wn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw br.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gs=ub;function R_(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r=Object.assign({name:iu,automaticDataCollectionEnabled:!0},e),s=r.name;if(typeof s!="string"||!s)throw br.create("bad-app-name",{appName:String(s)});if(n||(n=E_()),!n)throw br.create("no-options");const i=La.get(s);if(i){if(as(n,i.options)&&as(r,i.config))return i;throw br.create("duplicate-app",{appName:s})}const o=new wA(s);for(const c of ou.values())o.addComponent(c);const l=new pb(n,r,o);return La.set(s,l),l}function Tl(t=iu){const e=La.get(t);if(!e&&t===iu&&E_())return R_();if(!e)throw br.create("no-app",{appName:t});return e}function tn(t,e,n){var r;let s=(r=hb[t])!==null&&r!==void 0?r:t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const l=[`Unable to register library "${s}" with version "${e}":`];i&&l.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Kn.warn(l.join(" "));return}xr(new Wn(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gb="firebase-heartbeat-database",mb=1,no="firebase-heartbeat-store";let Pc=null;function S_(){return Pc||(Pc=DA(gb,mb,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(no)}catch(n){console.warn(n)}}}}).catch(t=>{throw br.create("idb-open",{originalErrorMessage:t.message})})),Pc}async function _b(t){try{const n=(await S_()).transaction(no),r=await n.objectStore(no).get(C_(t));return await n.done,r}catch(e){if(e instanceof kn)Kn.warn(e.message);else{const n=br.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Kn.warn(n.message)}}}async function ap(t,e){try{const r=(await S_()).transaction(no,"readwrite");await r.objectStore(no).put(e,C_(t)),await r.done}catch(n){if(n instanceof kn)Kn.warn(n.message);else{const r=br.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Kn.warn(r.message)}}}function C_(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yb=1024,vb=30;class wb{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Tb(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=lp();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>vb){const o=Ib(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Kn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=lp(),{heartbeatsToSend:r,unsentEntries:s}=Eb(this._heartbeatsCache.heartbeats),i=Na(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return Kn.warn(n),""}}}function lp(){return new Date().toISOString().substring(0,10)}function Eb(t,e=yb){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),cp(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),cp(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class Tb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return lA()?cA().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await _b(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return ap(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return ap(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function cp(t){return Na(JSON.stringify({version:2,heartbeats:t})).length}function Ib(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ab(t){xr(new Wn("platform-logger",e=>new LA(e),"PRIVATE")),xr(new Wn("heartbeat",e=>new wb(e),"PRIVATE")),tn(su,ip,t),tn(su,ip,"esm2017"),tn("fire-js","")}Ab("");function eh(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(t);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(t,r[s])&&(n[r[s]]=t[r[s]]);return n}function P_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const bb=P_,k_=new _o("auth","Firebase",P_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ma=new Xu("@firebase/auth");function Rb(t,...e){Ma.logLevel<=ye.WARN&&Ma.warn(`Auth (${gs}): ${t}`,...e)}function pa(t,...e){Ma.logLevel<=ye.ERROR&&Ma.error(`Auth (${gs}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dn(t,...e){throw th(t,...e)}function In(t,...e){return th(t,...e)}function x_(t,e,n){const r=Object.assign(Object.assign({},bb()),{[e]:n});return new _o("auth","Firebase",r).create(e,{appName:t.name})}function qn(t){return x_(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function th(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return k_.create(t,...e)}function le(t,e,...n){if(!t)throw th(e,...n)}function $n(t){const e="INTERNAL ASSERTION FAILED: "+t;throw pa(e),new Error(e)}function Gn(t,e){t||$n(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function au(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function Sb(){return up()==="http:"||up()==="https:"}function up(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cb(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Sb()||sA()||"connection"in navigator)?navigator.onLine:!0}function Pb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wo{constructor(e,n){this.shortDelay=e,this.longDelay=n,Gn(n>e,"Short delay should be less than long delay!"),this.isMobile=tA()||iA()}get(){return Cb()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nh(t,e){Gn(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O_{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;$n("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;$n("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;$n("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xb=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Ob=new wo(3e4,6e4);function Xn(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function pn(t,e,n,r,s={}){return D_(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const l=yo(Object.assign({key:t.config.apiKey},o)).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const u=Object.assign({method:e,headers:c},i);return rA()||(u.referrerPolicy="no-referrer"),t.emulatorConfig&&Ur(t.emulatorConfig.host)&&(u.credentials="include"),O_.fetch()(await V_(t,t.config.apiHost,n,l),u)})}async function D_(t,e,n){t._canInitEmulator=!1;const r=Object.assign(Object.assign({},kb),e);try{const s=new Vb(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Xo(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[c,u]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Xo(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Xo(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw Xo(t,"user-disabled",o);const h=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw x_(t,h,u);dn(t,h)}}catch(s){if(s instanceof kn)throw s;dn(t,"network-request-failed",{message:String(s)})}}async function Eo(t,e,n,r,s={}){const i=await pn(t,e,n,r,s);return"mfaPendingCredential"in i&&dn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function V_(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?nh(t.config,s):`${t.config.apiScheme}://${s}`;return xb.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function Db(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Vb{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(In(this.auth,"network-request-failed")),Ob.get())})}}function Xo(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=In(t,e,r);return s.customData._tokenResponse=n,s}function hp(t){return t!==void 0&&t.enterprise!==void 0}class Nb{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return Db(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Lb(t,e){return pn(t,"GET","/v2/recaptchaConfig",Xn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mb(t,e){return pn(t,"POST","/v1/accounts:delete",e)}async function Ua(t,e){return pn(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ji(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Ub(t,e=!1){const n=xe(t),r=await n.getIdToken(e),s=rh(r);le(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:ji(kc(s.auth_time)),issuedAtTime:ji(kc(s.iat)),expirationTime:ji(kc(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function kc(t){return Number(t)*1e3}function rh(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return pa("JWT malformed, contained fewer than 3 sections"),null;try{const s=v_(n);return s?JSON.parse(s):(pa("Failed to decode base64 JWT payload"),null)}catch(s){return pa("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function dp(t){const e=rh(t);return le(e,"internal-error"),le(typeof e.exp<"u","internal-error"),le(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ls(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof kn&&Fb(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function Fb({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bb{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lu{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=ji(this.lastLoginAt),this.creationTime=ji(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fa(t){var e;const n=t.auth,r=await t.getIdToken(),s=await ls(t,Ua(n,{idToken:r}));le(s==null?void 0:s.users.length,n,"internal-error");const i=s.users[0];t._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?N_(i.providerUserInfo):[],l=jb(t.providerData,o),c=t.isAnonymous,u=!(t.email&&i.passwordHash)&&!(l!=null&&l.length),h=c?u:!1,f={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:l,metadata:new lu(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(t,f)}async function $b(t){const e=xe(t);await Fa(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function jb(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function N_(t){return t.map(e=>{var{providerId:n}=e,r=eh(e,["providerId"]);return{providerId:n,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qb(t,e){const n=await D_(t,{},async()=>{const r=yo({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await V_(t,s,"/v1/token",`key=${i}`),l=await t._getAdditionalHeaders();return l["Content-Type"]="application/x-www-form-urlencoded",O_.fetch()(o,{method:"POST",headers:l,body:r})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Hb(t,e){return pn(t,"POST","/v2/accounts:revokeToken",Xn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ls{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){le(e.idToken,"internal-error"),le(typeof e.idToken<"u","internal-error"),le(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):dp(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){le(e.length!==0,"internal-error");const n=dp(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(le(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await qb(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new Ls;return r&&(le(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(le(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(le(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ls,this.toJSON())}_performRefresh(){return $n("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ar(t,e){le(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class ln{constructor(e){var{uid:n,auth:r,stsTokenManager:s}=e,i=eh(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Bb(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new lu(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await ls(this,this.stsTokenManager.getToken(this.auth,e));return le(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Ub(this,e)}reload(){return $b(this)}_assign(e){this!==e&&(le(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new ln(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){le(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Fa(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ut(this.auth.app))return Promise.reject(qn(this.auth));const e=await this.getIdToken();return await ls(this,Mb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var r,s,i,o,l,c,u,h;const f=(r=n.displayName)!==null&&r!==void 0?r:void 0,g=(s=n.email)!==null&&s!==void 0?s:void 0,_=(i=n.phoneNumber)!==null&&i!==void 0?i:void 0,S=(o=n.photoURL)!==null&&o!==void 0?o:void 0,k=(l=n.tenantId)!==null&&l!==void 0?l:void 0,C=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,U=(u=n.createdAt)!==null&&u!==void 0?u:void 0,D=(h=n.lastLoginAt)!==null&&h!==void 0?h:void 0,{uid:M,emailVerified:j,isAnonymous:ee,providerData:ie,stsTokenManager:b}=n;le(M&&b,e,"internal-error");const v=Ls.fromJSON(this.name,b);le(typeof M=="string",e,"internal-error"),ar(f,e.name),ar(g,e.name),le(typeof j=="boolean",e,"internal-error"),le(typeof ee=="boolean",e,"internal-error"),ar(_,e.name),ar(S,e.name),ar(k,e.name),ar(C,e.name),ar(U,e.name),ar(D,e.name);const y=new ln({uid:M,auth:e,email:g,emailVerified:j,displayName:f,isAnonymous:ee,photoURL:S,phoneNumber:_,tenantId:k,stsTokenManager:v,createdAt:U,lastLoginAt:D});return ie&&Array.isArray(ie)&&(y.providerData=ie.map(T=>Object.assign({},T))),C&&(y._redirectEventId=C),y}static async _fromIdTokenResponse(e,n,r=!1){const s=new Ls;s.updateFromServerResponse(n);const i=new ln({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Fa(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];le(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?N_(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),l=new Ls;l.updateFromIdToken(r);const c=new ln({uid:s.localId,auth:e,stsTokenManager:l,isAnonymous:o}),u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new lu(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,u),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fp=new Map;function jn(t){Gn(t instanceof Function,"Expected a class definition");let e=fp.get(t);return e?(Gn(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,fp.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}L_.type="NONE";const pp=L_;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ga(t,e,n){return`firebase:${t}:${e}:${n}`}class Ms{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=ga(this.userKey,s.apiKey,i),this.fullPersistenceKey=ga("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Ua(this.auth,{idToken:e}).catch(()=>{});return n?ln._fromGetAccountInfoResponse(this.auth,n,e):null}return ln._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Ms(jn(pp),e,r);const s=(await Promise.all(n.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let i=s[0]||jn(pp);const o=ga(r,e.config.apiKey,e.name);let l=null;for(const u of n)try{const h=await u._get(o);if(h){let f;if(typeof h=="string"){const g=await Ua(e,{idToken:h}).catch(()=>{});if(!g)break;f=await ln._fromGetAccountInfoResponse(e,g,h)}else f=ln._fromJSON(e,h);u!==i&&(l=f),i=u;break}}catch{}const c=s.filter(u=>u._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new Ms(i,e,r):(i=c[0],l&&await i._set(o,l.toJSON()),await Promise.all(n.map(async u=>{if(u!==i)try{await u._remove(o)}catch{}})),new Ms(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gp(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(B_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(M_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(j_(e))return"Blackberry";if(q_(e))return"Webos";if(U_(e))return"Safari";if((e.includes("chrome/")||F_(e))&&!e.includes("edge/"))return"Chrome";if($_(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function M_(t=Rt()){return/firefox\//i.test(t)}function U_(t=Rt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function F_(t=Rt()){return/crios\//i.test(t)}function B_(t=Rt()){return/iemobile/i.test(t)}function $_(t=Rt()){return/android/i.test(t)}function j_(t=Rt()){return/blackberry/i.test(t)}function q_(t=Rt()){return/webos/i.test(t)}function sh(t=Rt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function zb(t=Rt()){var e;return sh(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Wb(){return oA()&&document.documentMode===10}function H_(t=Rt()){return sh(t)||$_(t)||q_(t)||j_(t)||/windows phone/i.test(t)||B_(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function z_(t,e=[]){let n;switch(t){case"Browser":n=gp(Rt());break;case"Worker":n=`${gp(Rt())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${gs}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kb{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,l)=>{try{const c=e(i);o(c)}catch(c){l(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Gb(t,e={}){return pn(t,"GET","/v2/passwordPolicy",Xn(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qb=6;class Yb{constructor(e){var n,r,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:Qb,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,r,s,i,o,l;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(n=c.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),c.isValid&&(c.isValid=(r=c.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(s=c.containsLowercaseLetter)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(i=c.containsUppercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(o=c.containsNumericCharacter)!==null&&o!==void 0?o:!0),c.isValid&&(c.isValid=(l=c.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),c}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jb{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new mp(this),this.idTokenSubscription=new mp(this),this.beforeStateQueue=new Kb(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=k_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=jn(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await Ms.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Ua(this,{idToken:e}),r=await ln._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(Ut(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,l=s==null?void 0:s._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===l)&&(c!=null&&c.user)&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return le(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Fa(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Pb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ut(this.app))return Promise.reject(qn(this));const n=e?xe(e):null;return n&&le(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&le(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ut(this.app)?Promise.reject(qn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ut(this.app)?Promise.reject(qn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(jn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Gb(this),n=new Yb(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new _o("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await Hb(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&jn(e)||this._popupRedirectResolver;le(n,this,"argument-error"),this.redirectPersistenceManager=await Ms.create(this,[jn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(le(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return le(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=z_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(n["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(n["X-Firebase-AppCheck"]=s),n}async _getAppCheckToken(){var e;if(Ut(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&Rb(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Fr(t){return xe(t)}class mp{constructor(e){this.auth=e,this.observer=null,this.addObserver=pA(n=>this.observer=n)}get next(){return le(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Il={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Xb(t){Il=t}function W_(t){return Il.loadJS(t)}function Zb(){return Il.recaptchaEnterpriseScript}function eR(){return Il.gapiScript}function tR(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class nR{constructor(){this.enterprise=new rR}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class rR{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const sR="recaptcha-enterprise",K_="NO_RECAPTCHA";class iR{constructor(e){this.type=sR,this.auth=Fr(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,l)=>{Lb(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const u=new Nb(c);return i.tenantId==null?i._agentRecaptchaConfig=u:i._tenantRecaptchaConfigs[i.tenantId]=u,o(u.siteKey)}}).catch(c=>{l(c)})})}function s(i,o,l){const c=window.grecaptcha;hp(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(u=>{o(u)}).catch(()=>{o(K_)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new nR().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(l=>{if(!n&&hp(window.grecaptcha))s(l,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=Zb();c.length!==0&&(c+=l),W_(c).then(()=>{s(l,i,o)}).catch(u=>{o(u)})}}).catch(l=>{o(l)})})}}async function _p(t,e,n,r=!1,s=!1){const i=new iR(t);let o;if(s)o=K_;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const l=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const c=l.phoneEnrollmentInfo.phoneNumber,u=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const c=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function Ba(t,e,n,r,s){var i;if(!((i=t._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await _p(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await _p(t,e,n,n==="getOobCode");return r(t,l)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oR(t,e){const n=vo(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(as(i,e??{}))return s;dn(s,"already-initialized")}return n.initialize({options:e})}function aR(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(jn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function G_(t,e,n){const r=Fr(t);le(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!!(n!=null&&n.disableWarnings),i=Q_(e),{host:o,port:l}=lR(e),c=l===null?"":`:${l}`,u={url:`${i}//${o}${c}/`},h=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){le(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),le(as(u,r.config.emulator)&&as(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=u,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,Ur(o)?(wl(`${i}//${o}${c}`),El("Auth",!0)):s||cR()}function Q_(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function lR(t){const e=Q_(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:yp(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:yp(o)}}}function yp(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function cR(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ih{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return $n("not implemented")}_getIdTokenResponse(e){return $n("not implemented")}_linkToIdToken(e,n){return $n("not implemented")}_getReauthenticationResolver(e){return $n("not implemented")}}async function uR(t,e){return pn(t,"POST","/v1/accounts:update",e)}async function hR(t,e){return pn(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dR(t,e){return Eo(t,"POST","/v1/accounts:signInWithPassword",Xn(t,e))}async function Y_(t,e){return pn(t,"POST","/v1/accounts:sendOobCode",Xn(t,e))}async function fR(t,e){return Y_(t,e)}async function pR(t,e){return Y_(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gR(t,e){return Eo(t,"POST","/v1/accounts:signInWithEmailLink",Xn(t,e))}async function mR(t,e){return Eo(t,"POST","/v1/accounts:signInWithEmailLink",Xn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ro extends ih{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new ro(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new ro(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ba(e,n,"signInWithPassword",dR);case"emailLink":return gR(e,{email:this._email,oobCode:this._password});default:dn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ba(e,r,"signUpPassword",hR);case"emailLink":return mR(e,{idToken:n,email:this._email,oobCode:this._password});default:dn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Us(t,e){return Eo(t,"POST","/v1/accounts:signInWithIdp",Xn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _R="http://localhost";class cs extends ih{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new cs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):dn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=n,i=eh(n,["providerId","signInMethod"]);if(!r||!s)return null;const o=new cs(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Us(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,Us(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Us(e,n)}buildRequest(){const e={requestUri:_R,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=yo(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yR(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function vR(t){const e=bi(Ri(t)).link,n=e?bi(Ri(e)).deep_link_id:null,r=bi(Ri(t)).deep_link_id;return(r?bi(Ri(r)).link:null)||r||n||e||t}class oh{constructor(e){var n,r,s,i,o,l;const c=bi(Ri(e)),u=(n=c.apiKey)!==null&&n!==void 0?n:null,h=(r=c.oobCode)!==null&&r!==void 0?r:null,f=yR((s=c.mode)!==null&&s!==void 0?s:null);le(u&&h&&f,"argument-error"),this.apiKey=u,this.operation=f,this.code=h,this.continueUrl=(i=c.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=c.lang)!==null&&o!==void 0?o:null,this.tenantId=(l=c.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const n=vR(e);try{return new oh(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ms{constructor(){this.providerId=ms.PROVIDER_ID}static credential(e,n){return ro._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=oh.parseLink(n);return le(r,"argument-error"),ro._fromEmailAndCode(e,r.code,r.tenantId)}}ms.PROVIDER_ID="password";ms.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ms.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class J_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class To extends J_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gr extends To{constructor(){super("facebook.com")}static credential(e){return cs._fromParams({providerId:gr.PROVIDER_ID,signInMethod:gr.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return gr.credentialFromTaggedObject(e)}static credentialFromError(e){return gr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return gr.credential(e.oauthAccessToken)}catch{return null}}}gr.FACEBOOK_SIGN_IN_METHOD="facebook.com";gr.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mr extends To{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return cs._fromParams({providerId:mr.PROVIDER_ID,signInMethod:mr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return mr.credentialFromTaggedObject(e)}static credentialFromError(e){return mr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return mr.credential(n,r)}catch{return null}}}mr.GOOGLE_SIGN_IN_METHOD="google.com";mr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _r extends To{constructor(){super("github.com")}static credential(e){return cs._fromParams({providerId:_r.PROVIDER_ID,signInMethod:_r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return _r.credentialFromTaggedObject(e)}static credentialFromError(e){return _r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return _r.credential(e.oauthAccessToken)}catch{return null}}}_r.GITHUB_SIGN_IN_METHOD="github.com";_r.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yr extends To{constructor(){super("twitter.com")}static credential(e,n){return cs._fromParams({providerId:yr.PROVIDER_ID,signInMethod:yr.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return yr.credentialFromTaggedObject(e)}static credentialFromError(e){return yr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return yr.credential(n,r)}catch{return null}}}yr.TWITTER_SIGN_IN_METHOD="twitter.com";yr.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wR(t,e){return Eo(t,"POST","/v1/accounts:signUp",Xn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class us{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await ln._fromIdTokenResponse(e,r,s),o=vp(r);return new us({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=vp(r);return new us({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function vp(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $a extends kn{constructor(e,n,r,s){var i;super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,$a.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new $a(e,n,r,s)}}function X_(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?$a._fromErrorAndOperation(t,i,e,r):i})}async function ER(t,e,n=!1){const r=await ls(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return us._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Z_(t,e,n=!1){const{auth:r}=t;if(Ut(r.app))return Promise.reject(qn(r));const s="reauthenticate";try{const i=await ls(t,X_(r,s,e,t),n);le(i.idToken,r,"internal-error");const o=rh(i.idToken);le(o,r,"internal-error");const{sub:l}=o;return le(t.uid===l,r,"user-mismatch"),us._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&dn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ey(t,e,n=!1){if(Ut(t.app))return Promise.reject(qn(t));const r="signIn",s=await X_(t,r,e),i=await us._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function TR(t,e){return ey(Fr(t),e)}async function IR(t,e){return Z_(xe(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ty(t){const e=Fr(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function AR(t,e,n){const r=Fr(t);await Ba(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",pR)}async function bR(t,e,n){if(Ut(t.app))return Promise.reject(qn(t));const r=Fr(t),o=await Ba(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",wR).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&ty(t),c}),l=await us._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(l.user),l}function RR(t,e,n){return Ut(t.app)?Promise.reject(qn(t)):TR(xe(t),ms.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&ty(t),r})}async function SR(t,e){const n=xe(t),s={requestType:"VERIFY_EMAIL",idToken:await t.getIdToken()},{email:i}=await fR(n.auth,s);i!==t.email&&await t.reload()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function CR(t,e){return pn(t,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wp(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=xe(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await ls(r,CR(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const l=r.providerData.find(({providerId:c})=>c==="password");l&&(l.displayName=r.displayName,l.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function PR(t,e){return kR(xe(t),null,e)}async function kR(t,e,n){const{auth:r}=t,i={idToken:await t.getIdToken(),returnSecureToken:!0};n&&(i.password=n);const o=await ls(t,uR(r,i));await t._updateTokensIfNecessary(o,!0)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xR(t,e){return xe(t).setPersistence(e)}function OR(t,e,n,r){return xe(t).onIdTokenChanged(e,n,r)}function DR(t,e,n){return xe(t).beforeAuthStateChanged(e,n)}function VR(t,e,n,r){return xe(t).onAuthStateChanged(e,n,r)}function Ep(t){return xe(t).signOut()}const ja="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ny{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(ja,"1"),this.storage.removeItem(ja),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NR=1e3,LR=10;class ry extends ny{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=H_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,l,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);Wb()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,LR):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},NR)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}ry.type="LOCAL";const sy=ry;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iy extends ny{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}iy.type="SESSION";const oy=iy;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function MR(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Al{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Al(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const l=Array.from(o).map(async u=>u(n.origin,i)),c=await MR(l);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Al.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ah(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UR{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((l,c)=>{const u=ah("",20);s.port1.start();const h=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const g=f;if(g.data.eventId===u)switch(g.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(g.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function An(){return window}function FR(t){An().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ay(){return typeof An().WorkerGlobalScope<"u"&&typeof An().importScripts=="function"}async function BR(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function $R(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function jR(){return ay()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ly="firebaseLocalStorageDb",qR=1,qa="firebaseLocalStorage",cy="fbase_key";class Io{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function bl(t,e){return t.transaction([qa],e?"readwrite":"readonly").objectStore(qa)}function HR(){const t=indexedDB.deleteDatabase(ly);return new Io(t).toPromise()}function cu(){const t=indexedDB.open(ly,qR);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(qa,{keyPath:cy})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(qa)?e(r):(r.close(),await HR(),e(await cu()))})})}async function Tp(t,e,n){const r=bl(t,!0).put({[cy]:e,value:n});return new Io(r).toPromise()}async function zR(t,e){const n=bl(t,!1).get(e),r=await new Io(n).toPromise();return r===void 0?null:r.value}function Ip(t,e){const n=bl(t,!0).delete(e);return new Io(n).toPromise()}const WR=800,KR=3;class uy{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await cu(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>KR)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return ay()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Al._getInstance(jR()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await BR(),!this.activeServiceWorker)return;this.sender=new UR(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((n=r[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||$R()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await cu();return await Tp(e,ja,"1"),await Ip(e,ja),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Tp(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>zR(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Ip(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=bl(s,!1).getAll();return new Io(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),WR)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}uy.type="LOCAL";const GR=uy;new wo(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QR(t,e){return e?jn(e):(le(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lh extends ih{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Us(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Us(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Us(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function YR(t){return ey(t.auth,new lh(t),t.bypassAuthState)}function JR(t){const{auth:e,user:n}=t;return le(n,e,"internal-error"),Z_(n,new lh(t),t.bypassAuthState)}async function XR(t){const{auth:e,user:n}=t;return le(n,e,"internal-error"),ER(n,new lh(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hy{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return YR;case"linkViaPopup":case"linkViaRedirect":return XR;case"reauthViaPopup":case"reauthViaRedirect":return JR;default:dn(this.auth,"internal-error")}}resolve(e){Gn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Gn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZR=new wo(2e3,1e4);class Os extends hy{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Os.currentPopupAction&&Os.currentPopupAction.cancel(),Os.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return le(e,this.auth,"internal-error"),e}async onExecution(){Gn(this.filter.length===1,"Popup operations only handle one event");const e=ah();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(In(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(In(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Os.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if(!((r=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(In(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,ZR.get())};e()}}Os.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const e1="pendingRedirect",ma=new Map;class t1 extends hy{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=ma.get(this.auth._key());if(!e){try{const r=await n1(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}ma.set(this.auth._key(),e)}return this.bypassAuthState||ma.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function n1(t,e){const n=i1(e),r=s1(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function r1(t,e){ma.set(t._key(),e)}function s1(t){return jn(t._redirectPersistence)}function i1(t){return ga(e1,t.config.apiKey,t.name)}async function o1(t,e,n=!1){if(Ut(t.app))return Promise.reject(qn(t));const r=Fr(t),s=QR(r,e),o=await new t1(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const a1=10*60*1e3;class l1{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!c1(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!dy(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";n.onError(In(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=a1&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ap(e))}saveEventToCache(e){this.cachedEventUids.add(Ap(e)),this.lastProcessedEventTime=Date.now()}}function Ap(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function dy({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function c1(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return dy(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function u1(t,e={}){return pn(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const h1=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,d1=/^https?/;async function f1(t){if(t.config.emulator)return;const{authorizedDomains:e}=await u1(t);for(const n of e)try{if(p1(n))return}catch{}dn(t,"unauthorized-domain")}function p1(t){const e=au(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!d1.test(n))return!1;if(h1.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g1=new wo(3e4,6e4);function bp(){const t=An().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function m1(t){return new Promise((e,n)=>{var r,s,i;function o(){bp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{bp(),n(In(t,"network-request-failed"))},timeout:g1.get()})}if(!((s=(r=An().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=An().gapi)===null||i===void 0)&&i.load)o();else{const l=tR("iframefcb");return An()[l]=()=>{gapi.load?o():n(In(t,"network-request-failed"))},W_(`${eR()}?onload=${l}`).catch(c=>n(c))}}).catch(e=>{throw _a=null,e})}let _a=null;function _1(t){return _a=_a||m1(t),_a}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y1=new wo(5e3,15e3),v1="__/auth/iframe",w1="emulator/auth/iframe",E1={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},T1=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function I1(t){const e=t.config;le(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?nh(e,w1):`https://${t.config.authDomain}/${v1}`,r={apiKey:e.apiKey,appName:t.name,v:gs},s=T1.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${yo(r).slice(1)}`}async function A1(t){const e=await _1(t),n=An().gapi;return le(n,t,"internal-error"),e.open({where:document.body,url:I1(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:E1,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=In(t,"network-request-failed"),l=An().setTimeout(()=>{i(o)},y1.get());function c(){An().clearTimeout(l),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const b1={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},R1=500,S1=600,C1="_blank",P1="http://localhost";class Rp{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function k1(t,e,n,r=R1,s=S1){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const c=Object.assign(Object.assign({},b1),{width:r.toString(),height:s.toString(),top:i,left:o}),u=Rt().toLowerCase();n&&(l=F_(u)?C1:n),M_(u)&&(e=e||P1,c.scrollbars="yes");const h=Object.entries(c).reduce((g,[_,S])=>`${g}${_}=${S},`,"");if(zb(u)&&l!=="_self")return x1(e||"",l),new Rp(null);const f=window.open(e||"",l,h);le(f,t,"popup-blocked");try{f.focus()}catch{}return new Rp(f)}function x1(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O1="__/auth/handler",D1="emulator/auth/handler",V1=encodeURIComponent("fac");async function Sp(t,e,n,r,s,i){le(t.config.authDomain,t,"auth-domain-config-required"),le(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:gs,eventId:s};if(e instanceof J_){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",fA(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof To){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const l=o;for(const h of Object.keys(l))l[h]===void 0&&delete l[h];const c=await t._getAppCheckToken(),u=c?`#${V1}=${encodeURIComponent(c)}`:"";return`${N1(t)}?${yo(l).slice(1)}${u}`}function N1({config:t}){return t.emulator?nh(t,D1):`https://${t.authDomain}/${O1}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xc="webStorageSupport";class L1{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=oy,this._completeRedirectFn=o1,this._overrideRedirectResult=r1}async _openPopup(e,n,r,s){var i;Gn((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Sp(e,n,r,au(),s);return k1(e,o,ah())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await Sp(e,n,r,au(),s);return FR(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(Gn(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await A1(e),r=new l1(e);return n.register("authEvent",s=>(le(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(xc,{type:xc},s=>{var i;const o=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[xc];o!==void 0&&n(!!o),dn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=f1(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return H_()||U_()||sh()}}const M1=L1;var Cp="@firebase/auth",Pp="1.10.6";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U1{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){le(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F1(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function B1(t){xr(new Wn("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=r.options;le(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:z_(t)},u=new Jb(r,s,i,c);return aR(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),xr(new Wn("auth-internal",e=>{const n=Fr(e.getProvider("auth").getImmediate());return(r=>new U1(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),tn(Cp,Pp,F1(t)),tn(Cp,Pp,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $1=5*60,j1=T_("authIdTokenMaxAge")||$1;let kp=null;const q1=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>j1)return;const s=n==null?void 0:n.token;kp!==s&&(kp=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function H1(t=Tl()){const e=vo(t,"auth");if(e.isInitialized())return e.getImmediate();const n=oR(t,{popupRedirectResolver:M1,persistence:[GR,sy,oy]}),r=T_("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=q1(i.toString());DR(n,o,()=>o(n.currentUser)),OR(n,l=>o(l))}}const s=w_("auth");return s&&G_(n,`http://${s}`),n}function z1(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}Xb({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=In("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",z1().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});B1("Browser");var W1="firebase",K1="11.8.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */tn(W1,K1,"app");var xp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Rr,fy;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,v){function y(){}y.prototype=v.prototype,b.D=v.prototype,b.prototype=new y,b.prototype.constructor=b,b.C=function(T,R,A){for(var w=Array(arguments.length-2),Se=2;Se<arguments.length;Se++)w[Se-2]=arguments[Se];return v.prototype[R].apply(T,w)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,n),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(b,v,y){y||(y=0);var T=Array(16);if(typeof v=="string")for(var R=0;16>R;++R)T[R]=v.charCodeAt(y++)|v.charCodeAt(y++)<<8|v.charCodeAt(y++)<<16|v.charCodeAt(y++)<<24;else for(R=0;16>R;++R)T[R]=v[y++]|v[y++]<<8|v[y++]<<16|v[y++]<<24;v=b.g[0],y=b.g[1],R=b.g[2];var A=b.g[3],w=v+(A^y&(R^A))+T[0]+3614090360&4294967295;v=y+(w<<7&4294967295|w>>>25),w=A+(R^v&(y^R))+T[1]+3905402710&4294967295,A=v+(w<<12&4294967295|w>>>20),w=R+(y^A&(v^y))+T[2]+606105819&4294967295,R=A+(w<<17&4294967295|w>>>15),w=y+(v^R&(A^v))+T[3]+3250441966&4294967295,y=R+(w<<22&4294967295|w>>>10),w=v+(A^y&(R^A))+T[4]+4118548399&4294967295,v=y+(w<<7&4294967295|w>>>25),w=A+(R^v&(y^R))+T[5]+1200080426&4294967295,A=v+(w<<12&4294967295|w>>>20),w=R+(y^A&(v^y))+T[6]+2821735955&4294967295,R=A+(w<<17&4294967295|w>>>15),w=y+(v^R&(A^v))+T[7]+4249261313&4294967295,y=R+(w<<22&4294967295|w>>>10),w=v+(A^y&(R^A))+T[8]+1770035416&4294967295,v=y+(w<<7&4294967295|w>>>25),w=A+(R^v&(y^R))+T[9]+2336552879&4294967295,A=v+(w<<12&4294967295|w>>>20),w=R+(y^A&(v^y))+T[10]+4294925233&4294967295,R=A+(w<<17&4294967295|w>>>15),w=y+(v^R&(A^v))+T[11]+2304563134&4294967295,y=R+(w<<22&4294967295|w>>>10),w=v+(A^y&(R^A))+T[12]+1804603682&4294967295,v=y+(w<<7&4294967295|w>>>25),w=A+(R^v&(y^R))+T[13]+4254626195&4294967295,A=v+(w<<12&4294967295|w>>>20),w=R+(y^A&(v^y))+T[14]+2792965006&4294967295,R=A+(w<<17&4294967295|w>>>15),w=y+(v^R&(A^v))+T[15]+1236535329&4294967295,y=R+(w<<22&4294967295|w>>>10),w=v+(R^A&(y^R))+T[1]+4129170786&4294967295,v=y+(w<<5&4294967295|w>>>27),w=A+(y^R&(v^y))+T[6]+3225465664&4294967295,A=v+(w<<9&4294967295|w>>>23),w=R+(v^y&(A^v))+T[11]+643717713&4294967295,R=A+(w<<14&4294967295|w>>>18),w=y+(A^v&(R^A))+T[0]+3921069994&4294967295,y=R+(w<<20&4294967295|w>>>12),w=v+(R^A&(y^R))+T[5]+3593408605&4294967295,v=y+(w<<5&4294967295|w>>>27),w=A+(y^R&(v^y))+T[10]+38016083&4294967295,A=v+(w<<9&4294967295|w>>>23),w=R+(v^y&(A^v))+T[15]+3634488961&4294967295,R=A+(w<<14&4294967295|w>>>18),w=y+(A^v&(R^A))+T[4]+3889429448&4294967295,y=R+(w<<20&4294967295|w>>>12),w=v+(R^A&(y^R))+T[9]+568446438&4294967295,v=y+(w<<5&4294967295|w>>>27),w=A+(y^R&(v^y))+T[14]+3275163606&4294967295,A=v+(w<<9&4294967295|w>>>23),w=R+(v^y&(A^v))+T[3]+4107603335&4294967295,R=A+(w<<14&4294967295|w>>>18),w=y+(A^v&(R^A))+T[8]+1163531501&4294967295,y=R+(w<<20&4294967295|w>>>12),w=v+(R^A&(y^R))+T[13]+2850285829&4294967295,v=y+(w<<5&4294967295|w>>>27),w=A+(y^R&(v^y))+T[2]+4243563512&4294967295,A=v+(w<<9&4294967295|w>>>23),w=R+(v^y&(A^v))+T[7]+1735328473&4294967295,R=A+(w<<14&4294967295|w>>>18),w=y+(A^v&(R^A))+T[12]+2368359562&4294967295,y=R+(w<<20&4294967295|w>>>12),w=v+(y^R^A)+T[5]+4294588738&4294967295,v=y+(w<<4&4294967295|w>>>28),w=A+(v^y^R)+T[8]+2272392833&4294967295,A=v+(w<<11&4294967295|w>>>21),w=R+(A^v^y)+T[11]+1839030562&4294967295,R=A+(w<<16&4294967295|w>>>16),w=y+(R^A^v)+T[14]+4259657740&4294967295,y=R+(w<<23&4294967295|w>>>9),w=v+(y^R^A)+T[1]+2763975236&4294967295,v=y+(w<<4&4294967295|w>>>28),w=A+(v^y^R)+T[4]+1272893353&4294967295,A=v+(w<<11&4294967295|w>>>21),w=R+(A^v^y)+T[7]+4139469664&4294967295,R=A+(w<<16&4294967295|w>>>16),w=y+(R^A^v)+T[10]+3200236656&4294967295,y=R+(w<<23&4294967295|w>>>9),w=v+(y^R^A)+T[13]+681279174&4294967295,v=y+(w<<4&4294967295|w>>>28),w=A+(v^y^R)+T[0]+3936430074&4294967295,A=v+(w<<11&4294967295|w>>>21),w=R+(A^v^y)+T[3]+3572445317&4294967295,R=A+(w<<16&4294967295|w>>>16),w=y+(R^A^v)+T[6]+76029189&4294967295,y=R+(w<<23&4294967295|w>>>9),w=v+(y^R^A)+T[9]+3654602809&4294967295,v=y+(w<<4&4294967295|w>>>28),w=A+(v^y^R)+T[12]+3873151461&4294967295,A=v+(w<<11&4294967295|w>>>21),w=R+(A^v^y)+T[15]+530742520&4294967295,R=A+(w<<16&4294967295|w>>>16),w=y+(R^A^v)+T[2]+3299628645&4294967295,y=R+(w<<23&4294967295|w>>>9),w=v+(R^(y|~A))+T[0]+4096336452&4294967295,v=y+(w<<6&4294967295|w>>>26),w=A+(y^(v|~R))+T[7]+1126891415&4294967295,A=v+(w<<10&4294967295|w>>>22),w=R+(v^(A|~y))+T[14]+2878612391&4294967295,R=A+(w<<15&4294967295|w>>>17),w=y+(A^(R|~v))+T[5]+4237533241&4294967295,y=R+(w<<21&4294967295|w>>>11),w=v+(R^(y|~A))+T[12]+1700485571&4294967295,v=y+(w<<6&4294967295|w>>>26),w=A+(y^(v|~R))+T[3]+2399980690&4294967295,A=v+(w<<10&4294967295|w>>>22),w=R+(v^(A|~y))+T[10]+4293915773&4294967295,R=A+(w<<15&4294967295|w>>>17),w=y+(A^(R|~v))+T[1]+2240044497&4294967295,y=R+(w<<21&4294967295|w>>>11),w=v+(R^(y|~A))+T[8]+1873313359&4294967295,v=y+(w<<6&4294967295|w>>>26),w=A+(y^(v|~R))+T[15]+4264355552&4294967295,A=v+(w<<10&4294967295|w>>>22),w=R+(v^(A|~y))+T[6]+2734768916&4294967295,R=A+(w<<15&4294967295|w>>>17),w=y+(A^(R|~v))+T[13]+1309151649&4294967295,y=R+(w<<21&4294967295|w>>>11),w=v+(R^(y|~A))+T[4]+4149444226&4294967295,v=y+(w<<6&4294967295|w>>>26),w=A+(y^(v|~R))+T[11]+3174756917&4294967295,A=v+(w<<10&4294967295|w>>>22),w=R+(v^(A|~y))+T[2]+718787259&4294967295,R=A+(w<<15&4294967295|w>>>17),w=y+(A^(R|~v))+T[9]+3951481745&4294967295,b.g[0]=b.g[0]+v&4294967295,b.g[1]=b.g[1]+(R+(w<<21&4294967295|w>>>11))&4294967295,b.g[2]=b.g[2]+R&4294967295,b.g[3]=b.g[3]+A&4294967295}r.prototype.u=function(b,v){v===void 0&&(v=b.length);for(var y=v-this.blockSize,T=this.B,R=this.h,A=0;A<v;){if(R==0)for(;A<=y;)s(this,b,A),A+=this.blockSize;if(typeof b=="string"){for(;A<v;)if(T[R++]=b.charCodeAt(A++),R==this.blockSize){s(this,T),R=0;break}}else for(;A<v;)if(T[R++]=b[A++],R==this.blockSize){s(this,T),R=0;break}}this.h=R,this.o+=v},r.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var v=1;v<b.length-8;++v)b[v]=0;var y=8*this.o;for(v=b.length-8;v<b.length;++v)b[v]=y&255,y/=256;for(this.u(b),b=Array(16),v=y=0;4>v;++v)for(var T=0;32>T;T+=8)b[y++]=this.g[v]>>>T&255;return b};function i(b,v){var y=l;return Object.prototype.hasOwnProperty.call(y,b)?y[b]:y[b]=v(b)}function o(b,v){this.h=v;for(var y=[],T=!0,R=b.length-1;0<=R;R--){var A=b[R]|0;T&&A==v||(y[R]=A,T=!1)}this.g=y}var l={};function c(b){return-128<=b&&128>b?i(b,function(v){return new o([v|0],0>v?-1:0)}):new o([b|0],0>b?-1:0)}function u(b){if(isNaN(b)||!isFinite(b))return f;if(0>b)return C(u(-b));for(var v=[],y=1,T=0;b>=y;T++)v[T]=b/y|0,y*=4294967296;return new o(v,0)}function h(b,v){if(b.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(b.charAt(0)=="-")return C(h(b.substring(1),v));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=u(Math.pow(v,8)),T=f,R=0;R<b.length;R+=8){var A=Math.min(8,b.length-R),w=parseInt(b.substring(R,R+A),v);8>A?(A=u(Math.pow(v,A)),T=T.j(A).add(u(w))):(T=T.j(y),T=T.add(u(w)))}return T}var f=c(0),g=c(1),_=c(16777216);t=o.prototype,t.m=function(){if(k(this))return-C(this).m();for(var b=0,v=1,y=0;y<this.g.length;y++){var T=this.i(y);b+=(0<=T?T:4294967296+T)*v,v*=4294967296}return b},t.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(S(this))return"0";if(k(this))return"-"+C(this).toString(b);for(var v=u(Math.pow(b,6)),y=this,T="";;){var R=j(y,v).g;y=U(y,R.j(v));var A=((0<y.g.length?y.g[0]:y.h)>>>0).toString(b);if(y=R,S(y))return A+T;for(;6>A.length;)A="0"+A;T=A+T}},t.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function S(b){if(b.h!=0)return!1;for(var v=0;v<b.g.length;v++)if(b.g[v]!=0)return!1;return!0}function k(b){return b.h==-1}t.l=function(b){return b=U(this,b),k(b)?-1:S(b)?0:1};function C(b){for(var v=b.g.length,y=[],T=0;T<v;T++)y[T]=~b.g[T];return new o(y,~b.h).add(g)}t.abs=function(){return k(this)?C(this):this},t.add=function(b){for(var v=Math.max(this.g.length,b.g.length),y=[],T=0,R=0;R<=v;R++){var A=T+(this.i(R)&65535)+(b.i(R)&65535),w=(A>>>16)+(this.i(R)>>>16)+(b.i(R)>>>16);T=w>>>16,A&=65535,w&=65535,y[R]=w<<16|A}return new o(y,y[y.length-1]&-2147483648?-1:0)};function U(b,v){return b.add(C(v))}t.j=function(b){if(S(this)||S(b))return f;if(k(this))return k(b)?C(this).j(C(b)):C(C(this).j(b));if(k(b))return C(this.j(C(b)));if(0>this.l(_)&&0>b.l(_))return u(this.m()*b.m());for(var v=this.g.length+b.g.length,y=[],T=0;T<2*v;T++)y[T]=0;for(T=0;T<this.g.length;T++)for(var R=0;R<b.g.length;R++){var A=this.i(T)>>>16,w=this.i(T)&65535,Se=b.i(R)>>>16,Ke=b.i(R)&65535;y[2*T+2*R]+=w*Ke,D(y,2*T+2*R),y[2*T+2*R+1]+=A*Ke,D(y,2*T+2*R+1),y[2*T+2*R+1]+=w*Se,D(y,2*T+2*R+1),y[2*T+2*R+2]+=A*Se,D(y,2*T+2*R+2)}for(T=0;T<v;T++)y[T]=y[2*T+1]<<16|y[2*T];for(T=v;T<2*v;T++)y[T]=0;return new o(y,0)};function D(b,v){for(;(b[v]&65535)!=b[v];)b[v+1]+=b[v]>>>16,b[v]&=65535,v++}function M(b,v){this.g=b,this.h=v}function j(b,v){if(S(v))throw Error("division by zero");if(S(b))return new M(f,f);if(k(b))return v=j(C(b),v),new M(C(v.g),C(v.h));if(k(v))return v=j(b,C(v)),new M(C(v.g),v.h);if(30<b.g.length){if(k(b)||k(v))throw Error("slowDivide_ only works with positive integers.");for(var y=g,T=v;0>=T.l(b);)y=ee(y),T=ee(T);var R=ie(y,1),A=ie(T,1);for(T=ie(T,2),y=ie(y,2);!S(T);){var w=A.add(T);0>=w.l(b)&&(R=R.add(y),A=w),T=ie(T,1),y=ie(y,1)}return v=U(b,R.j(v)),new M(R,v)}for(R=f;0<=b.l(v);){for(y=Math.max(1,Math.floor(b.m()/v.m())),T=Math.ceil(Math.log(y)/Math.LN2),T=48>=T?1:Math.pow(2,T-48),A=u(y),w=A.j(v);k(w)||0<w.l(b);)y-=T,A=u(y),w=A.j(v);S(A)&&(A=g),R=R.add(A),b=U(b,w)}return new M(R,b)}t.A=function(b){return j(this,b).h},t.and=function(b){for(var v=Math.max(this.g.length,b.g.length),y=[],T=0;T<v;T++)y[T]=this.i(T)&b.i(T);return new o(y,this.h&b.h)},t.or=function(b){for(var v=Math.max(this.g.length,b.g.length),y=[],T=0;T<v;T++)y[T]=this.i(T)|b.i(T);return new o(y,this.h|b.h)},t.xor=function(b){for(var v=Math.max(this.g.length,b.g.length),y=[],T=0;T<v;T++)y[T]=this.i(T)^b.i(T);return new o(y,this.h^b.h)};function ee(b){for(var v=b.g.length+1,y=[],T=0;T<v;T++)y[T]=b.i(T)<<1|b.i(T-1)>>>31;return new o(y,b.h)}function ie(b,v){var y=v>>5;v%=32;for(var T=b.g.length-y,R=[],A=0;A<T;A++)R[A]=0<v?b.i(A+y)>>>v|b.i(A+y+1)<<32-v:b.i(A+y);return new o(R,b.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,fy=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=u,o.fromString=h,Rr=o}).apply(typeof xp<"u"?xp:typeof self<"u"?self:typeof window<"u"?window:{});var Zo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var py,Si,gy,ya,uu,my,_y,yy;(function(){var t,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,d,p){return a==Array.prototype||a==Object.prototype||(a[d]=p.value),a};function n(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Zo=="object"&&Zo];for(var d=0;d<a.length;++d){var p=a[d];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=n(this);function s(a,d){if(d)e:{var p=r;a=a.split(".");for(var m=0;m<a.length-1;m++){var x=a[m];if(!(x in p))break e;p=p[x]}a=a[a.length-1],m=p[a],d=d(m),d!=m&&d!=null&&e(p,a,{configurable:!0,writable:!0,value:d})}}function i(a,d){a instanceof String&&(a+="");var p=0,m=!1,x={next:function(){if(!m&&p<a.length){var O=p++;return{value:d(O,a[O]),done:!1}}return m=!0,{done:!0,value:void 0}}};return x[Symbol.iterator]=function(){return x},x}s("Array.prototype.values",function(a){return a||function(){return i(this,function(d,p){return p})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function c(a){var d=typeof a;return d=d!="object"?d:a?Array.isArray(a)?"array":d:"null",d=="array"||d=="object"&&typeof a.length=="number"}function u(a){var d=typeof a;return d=="object"&&a!=null||d=="function"}function h(a,d,p){return a.call.apply(a.bind,arguments)}function f(a,d,p){if(!a)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var x=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(x,m),a.apply(d,x)}}return function(){return a.apply(d,arguments)}}function g(a,d,p){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?h:f,g.apply(null,arguments)}function _(a,d){var p=Array.prototype.slice.call(arguments,1);return function(){var m=p.slice();return m.push.apply(m,arguments),a.apply(this,m)}}function S(a,d){function p(){}p.prototype=d.prototype,a.aa=d.prototype,a.prototype=new p,a.prototype.constructor=a,a.Qb=function(m,x,O){for(var W=Array(arguments.length-2),Ve=2;Ve<arguments.length;Ve++)W[Ve-2]=arguments[Ve];return d.prototype[x].apply(m,W)}}function k(a){const d=a.length;if(0<d){const p=Array(d);for(let m=0;m<d;m++)p[m]=a[m];return p}return[]}function C(a,d){for(let p=1;p<arguments.length;p++){const m=arguments[p];if(c(m)){const x=a.length||0,O=m.length||0;a.length=x+O;for(let W=0;W<O;W++)a[x+W]=m[W]}else a.push(m)}}class U{constructor(d,p){this.i=d,this.j=p,this.h=0,this.g=null}get(){let d;return 0<this.h?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function D(a){return/^[\s\xa0]*$/.test(a)}function M(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function j(a){return j[" "](a),a}j[" "]=function(){};var ee=M().indexOf("Gecko")!=-1&&!(M().toLowerCase().indexOf("webkit")!=-1&&M().indexOf("Edge")==-1)&&!(M().indexOf("Trident")!=-1||M().indexOf("MSIE")!=-1)&&M().indexOf("Edge")==-1;function ie(a,d,p){for(const m in a)d.call(p,a[m],m,a)}function b(a,d){for(const p in a)d.call(void 0,a[p],p,a)}function v(a){const d={};for(const p in a)d[p]=a[p];return d}const y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function T(a,d){let p,m;for(let x=1;x<arguments.length;x++){m=arguments[x];for(p in m)a[p]=m[p];for(let O=0;O<y.length;O++)p=y[O],Object.prototype.hasOwnProperty.call(m,p)&&(a[p]=m[p])}}function R(a){var d=1;a=a.split(":");const p=[];for(;0<d&&a.length;)p.push(a.shift()),d--;return a.length&&p.push(a.join(":")),p}function A(a){l.setTimeout(()=>{throw a},0)}function w(){var a=Bt;let d=null;return a.g&&(d=a.g,a.g=a.g.next,a.g||(a.h=null),d.next=null),d}class Se{constructor(){this.h=this.g=null}add(d,p){const m=Ke.get();m.set(d,p),this.h?this.h.next=m:this.g=m,this.h=m}}var Ke=new U(()=>new Oe,a=>a.reset());class Oe{constructor(){this.next=this.g=this.h=null}set(d,p){this.h=d,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let he,_e=!1,Bt=new Se,on=()=>{const a=l.Promise.resolve(void 0);he=()=>{a.then(Kt)}};var Kt=()=>{for(var a;a=w();){try{a.h.call(a.g)}catch(p){A(p)}var d=Ke;d.j(a),100>d.h&&(d.h++,a.next=d.g,d.g=a)}_e=!1};function $e(){this.s=this.s,this.C=this.C}$e.prototype.s=!1,$e.prototype.ma=function(){this.s||(this.s=!0,this.N())},$e.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function je(a,d){this.type=a,this.g=this.target=d,this.defaultPrevented=!1}je.prototype.h=function(){this.defaultPrevented=!0};var er=function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,d=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const p=()=>{};l.addEventListener("test",p,d),l.removeEventListener("test",p,d)}catch{}return a}();function gn(a,d){if(je.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var p=this.type=a.type,m=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=d,d=a.relatedTarget){if(ee){e:{try{j(d.nodeName);var x=!0;break e}catch{}x=!1}x||(d=null)}}else p=="mouseover"?d=a.fromElement:p=="mouseout"&&(d=a.toElement);this.relatedTarget=d,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:Lt[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&gn.aa.h.call(this)}}S(gn,je);var Lt={2:"touch",3:"pen",4:"mouse"};gn.prototype.h=function(){gn.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var N="closure_listenable_"+(1e6*Math.random()|0),X=0;function J(a,d,p,m,x){this.listener=a,this.proxy=null,this.src=d,this.type=p,this.capture=!!m,this.ha=x,this.key=++X,this.da=this.fa=!1}function te(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Ae(a){this.src=a,this.g={},this.h=0}Ae.prototype.add=function(a,d,p,m,x){var O=a.toString();a=this.g[O],a||(a=this.g[O]=[],this.h++);var W=I(a,d,m,x);return-1<W?(d=a[W],p||(d.fa=!1)):(d=new J(d,this.src,O,!!m,x),d.fa=p,a.push(d)),d};function E(a,d){var p=d.type;if(p in a.g){var m=a.g[p],x=Array.prototype.indexOf.call(m,d,void 0),O;(O=0<=x)&&Array.prototype.splice.call(m,x,1),O&&(te(d),a.g[p].length==0&&(delete a.g[p],a.h--))}}function I(a,d,p,m){for(var x=0;x<a.length;++x){var O=a[x];if(!O.da&&O.listener==d&&O.capture==!!p&&O.ha==m)return x}return-1}var P="closure_lm_"+(1e6*Math.random()|0),L={};function $(a,d,p,m,x){if(Array.isArray(d)){for(var O=0;O<d.length;O++)$(a,d[O],p,m,x);return null}return p=ue(p),a&&a[N]?a.K(d,p,u(m)?!!m.capture:!1,x):F(a,d,p,!1,m,x)}function F(a,d,p,m,x,O){if(!d)throw Error("Invalid event type");var W=u(x)?!!x.capture:!!x,Ve=K(a);if(Ve||(a[P]=Ve=new Ae(a)),p=Ve.add(d,p,m,W,O),p.proxy)return p;if(m=Q(),p.proxy=m,m.src=a,m.listener=p,a.addEventListener)er||(x=W),x===void 0&&(x=!1),a.addEventListener(d.toString(),m,x);else if(a.attachEvent)a.attachEvent(q(d.toString()),m);else if(a.addListener&&a.removeListener)a.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return p}function Q(){function a(p){return d.call(a.src,a.listener,p)}const d=oe;return a}function z(a,d,p,m,x){if(Array.isArray(d))for(var O=0;O<d.length;O++)z(a,d[O],p,m,x);else m=u(m)?!!m.capture:!!m,p=ue(p),a&&a[N]?(a=a.i,d=String(d).toString(),d in a.g&&(O=a.g[d],p=I(O,p,m,x),-1<p&&(te(O[p]),Array.prototype.splice.call(O,p,1),O.length==0&&(delete a.g[d],a.h--)))):a&&(a=K(a))&&(d=a.g[d.toString()],a=-1,d&&(a=I(d,p,m,x)),(p=-1<a?d[a]:null)&&H(p))}function H(a){if(typeof a!="number"&&a&&!a.da){var d=a.src;if(d&&d[N])E(d.i,a);else{var p=a.type,m=a.proxy;d.removeEventListener?d.removeEventListener(p,m,a.capture):d.detachEvent?d.detachEvent(q(p),m):d.addListener&&d.removeListener&&d.removeListener(m),(p=K(d))?(E(p,a),p.h==0&&(p.src=null,d[P]=null)):te(a)}}}function q(a){return a in L?L[a]:L[a]="on"+a}function oe(a,d){if(a.da)a=!0;else{d=new gn(d,this);var p=a.listener,m=a.ha||a.src;a.fa&&H(a),a=p.call(m,d)}return a}function K(a){return a=a[P],a instanceof Ae?a:null}var ne="__closure_events_fn_"+(1e9*Math.random()>>>0);function ue(a){return typeof a=="function"?a:(a[ne]||(a[ne]=function(d){return a.handleEvent(d)}),a[ne])}function ae(){$e.call(this),this.i=new Ae(this),this.M=this,this.F=null}S(ae,$e),ae.prototype[N]=!0,ae.prototype.removeEventListener=function(a,d,p,m){z(this,a,d,p,m)};function ge(a,d){var p,m=a.F;if(m)for(p=[];m;m=m.F)p.push(m);if(a=a.M,m=d.type||d,typeof d=="string")d=new je(d,a);else if(d instanceof je)d.target=d.target||a;else{var x=d;d=new je(m,a),T(d,x)}if(x=!0,p)for(var O=p.length-1;0<=O;O--){var W=d.g=p[O];x=Ee(W,m,!0,d)&&x}if(W=d.g=a,x=Ee(W,m,!0,d)&&x,x=Ee(W,m,!1,d)&&x,p)for(O=0;O<p.length;O++)W=d.g=p[O],x=Ee(W,m,!1,d)&&x}ae.prototype.N=function(){if(ae.aa.N.call(this),this.i){var a=this.i,d;for(d in a.g){for(var p=a.g[d],m=0;m<p.length;m++)te(p[m]);delete a.g[d],a.h--}}this.F=null},ae.prototype.K=function(a,d,p,m){return this.i.add(String(a),d,!1,p,m)},ae.prototype.L=function(a,d,p,m){return this.i.add(String(a),d,!0,p,m)};function Ee(a,d,p,m){if(d=a.i.g[String(d)],!d)return!0;d=d.concat();for(var x=!0,O=0;O<d.length;++O){var W=d[O];if(W&&!W.da&&W.capture==p){var Ve=W.listener,ut=W.ha||W.src;W.fa&&E(a.i,W),x=Ve.call(ut,m)!==!1&&x}}return x&&!m.defaultPrevented}function mt(a,d,p){if(typeof a=="function")p&&(a=g(a,p));else if(a&&typeof a.handleEvent=="function")a=g(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(d)?-1:l.setTimeout(a,d||0)}function lt(a){a.g=mt(()=>{a.g=null,a.i&&(a.i=!1,lt(a))},a.l);const d=a.h;a.h=null,a.m.apply(null,d)}class Gt extends $e{constructor(d,p){super(),this.m=d,this.l=p,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:lt(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function _t(a){$e.call(this),this.h=a,this.g={}}S(_t,$e);var tr=[];function si(a){ie(a.g,function(d,p){this.g.hasOwnProperty(p)&&H(d)},a),a.g={}}_t.prototype.N=function(){_t.aa.N.call(this),si(this)},_t.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ct=l.JSON.stringify,Qt=l.JSON.parse,xo=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function Ql(){}Ql.prototype.h=null;function td(a){return a.h||(a.h=a.i())}function nd(){}var ii={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Yl(){je.call(this,"d")}S(Yl,je);function Jl(){je.call(this,"c")}S(Jl,je);var qr={},rd=null;function Oo(){return rd=rd||new ae}qr.La="serverreachability";function sd(a){je.call(this,qr.La,a)}S(sd,je);function oi(a){const d=Oo();ge(d,new sd(d))}qr.STAT_EVENT="statevent";function id(a,d){je.call(this,qr.STAT_EVENT,a),this.stat=d}S(id,je);function St(a){const d=Oo();ge(d,new id(d,a))}qr.Ma="timingevent";function od(a,d){je.call(this,qr.Ma,a),this.size=d}S(od,je);function ai(a,d){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},d)}function li(){this.g=!0}li.prototype.xa=function(){this.g=!1};function mw(a,d,p,m,x,O){a.info(function(){if(a.g)if(O)for(var W="",Ve=O.split("&"),ut=0;ut<Ve.length;ut++){var be=Ve[ut].split("=");if(1<be.length){var yt=be[0];be=be[1];var vt=yt.split("_");W=2<=vt.length&&vt[1]=="type"?W+(yt+"="+be+"&"):W+(yt+"=redacted&")}}else W=null;else W=O;return"XMLHTTP REQ ("+m+") [attempt "+x+"]: "+d+`
`+p+`
`+W})}function _w(a,d,p,m,x,O,W){a.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+x+"]: "+d+`
`+p+`
`+O+" "+W})}function ws(a,d,p,m){a.info(function(){return"XMLHTTP TEXT ("+d+"): "+vw(a,p)+(m?" "+m:"")})}function yw(a,d){a.info(function(){return"TIMEOUT: "+d})}li.prototype.info=function(){};function vw(a,d){if(!a.g)return d;if(!d)return null;try{var p=JSON.parse(d);if(p){for(a=0;a<p.length;a++)if(Array.isArray(p[a])){var m=p[a];if(!(2>m.length)){var x=m[1];if(Array.isArray(x)&&!(1>x.length)){var O=x[0];if(O!="noop"&&O!="stop"&&O!="close")for(var W=1;W<x.length;W++)x[W]=""}}}}return ct(p)}catch{return d}}var Do={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ad={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Xl;function Vo(){}S(Vo,Ql),Vo.prototype.g=function(){return new XMLHttpRequest},Vo.prototype.i=function(){return{}},Xl=new Vo;function nr(a,d,p,m){this.j=a,this.i=d,this.l=p,this.R=m||1,this.U=new _t(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new ld}function ld(){this.i=null,this.g="",this.h=!1}var cd={},Zl={};function ec(a,d,p){a.L=1,a.v=Uo(xn(d)),a.m=p,a.P=!0,ud(a,null)}function ud(a,d){a.F=Date.now(),No(a),a.A=xn(a.v);var p=a.A,m=a.R;Array.isArray(m)||(m=[String(m)]),Ad(p.i,"t",m),a.C=0,p=a.j.J,a.h=new ld,a.g=jd(a.j,p?d:null,!a.m),0<a.O&&(a.M=new Gt(g(a.Y,a,a.g),a.O)),d=a.U,p=a.g,m=a.ca;var x="readystatechange";Array.isArray(x)||(x&&(tr[0]=x.toString()),x=tr);for(var O=0;O<x.length;O++){var W=$(p,x[O],m||d.handleEvent,!1,d.h||d);if(!W)break;d.g[W.key]=W}d=a.H?v(a.H):{},a.m?(a.u||(a.u="POST"),d["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,d)):(a.u="GET",a.g.ea(a.A,a.u,null,d)),oi(),mw(a.i,a.u,a.A,a.l,a.R,a.m)}nr.prototype.ca=function(a){a=a.target;const d=this.M;d&&On(a)==3?d.j():this.Y(a)},nr.prototype.Y=function(a){try{if(a==this.g)e:{const vt=On(this.g);var d=this.g.Ba();const Is=this.g.Z();if(!(3>vt)&&(vt!=3||this.g&&(this.h.h||this.g.oa()||xd(this.g)))){this.J||vt!=4||d==7||(d==8||0>=Is?oi(3):oi(2)),tc(this);var p=this.g.Z();this.X=p;t:if(hd(this)){var m=xd(this.g);a="";var x=m.length,O=On(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Hr(this),ci(this);var W="";break t}this.h.i=new l.TextDecoder}for(d=0;d<x;d++)this.h.h=!0,a+=this.h.i.decode(m[d],{stream:!(O&&d==x-1)});m.length=0,this.h.g+=a,this.C=0,W=this.h.g}else W=this.g.oa();if(this.o=p==200,_w(this.i,this.u,this.A,this.l,this.R,vt,p),this.o){if(this.T&&!this.K){t:{if(this.g){var Ve,ut=this.g;if((Ve=ut.g?ut.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!D(Ve)){var be=Ve;break t}}be=null}if(p=be)ws(this.i,this.l,p,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,nc(this,p);else{this.o=!1,this.s=3,St(12),Hr(this),ci(this);break e}}if(this.P){p=!0;let an;for(;!this.J&&this.C<W.length;)if(an=ww(this,W),an==Zl){vt==4&&(this.s=4,St(14),p=!1),ws(this.i,this.l,null,"[Incomplete Response]");break}else if(an==cd){this.s=4,St(15),ws(this.i,this.l,W,"[Invalid Chunk]"),p=!1;break}else ws(this.i,this.l,an,null),nc(this,an);if(hd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),vt!=4||W.length!=0||this.h.h||(this.s=1,St(16),p=!1),this.o=this.o&&p,!p)ws(this.i,this.l,W,"[Invalid Chunked Response]"),Hr(this),ci(this);else if(0<W.length&&!this.W){this.W=!0;var yt=this.j;yt.g==this&&yt.ba&&!yt.M&&(yt.j.info("Great, no buffering proxy detected. Bytes received: "+W.length),lc(yt),yt.M=!0,St(11))}}else ws(this.i,this.l,W,null),nc(this,W);vt==4&&Hr(this),this.o&&!this.J&&(vt==4?Ud(this.j,this):(this.o=!1,No(this)))}else Mw(this.g),p==400&&0<W.indexOf("Unknown SID")?(this.s=3,St(12)):(this.s=0,St(13)),Hr(this),ci(this)}}}catch{}finally{}};function hd(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function ww(a,d){var p=a.C,m=d.indexOf(`
`,p);return m==-1?Zl:(p=Number(d.substring(p,m)),isNaN(p)?cd:(m+=1,m+p>d.length?Zl:(d=d.slice(m,m+p),a.C=m+p,d)))}nr.prototype.cancel=function(){this.J=!0,Hr(this)};function No(a){a.S=Date.now()+a.I,dd(a,a.I)}function dd(a,d){if(a.B!=null)throw Error("WatchDog timer not null");a.B=ai(g(a.ba,a),d)}function tc(a){a.B&&(l.clearTimeout(a.B),a.B=null)}nr.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(yw(this.i,this.A),this.L!=2&&(oi(),St(17)),Hr(this),this.s=2,ci(this)):dd(this,this.S-a)};function ci(a){a.j.G==0||a.J||Ud(a.j,a)}function Hr(a){tc(a);var d=a.M;d&&typeof d.ma=="function"&&d.ma(),a.M=null,si(a.U),a.g&&(d=a.g,a.g=null,d.abort(),d.ma())}function nc(a,d){try{var p=a.j;if(p.G!=0&&(p.g==a||rc(p.h,a))){if(!a.K&&rc(p.h,a)&&p.G==3){try{var m=p.Da.g.parse(d)}catch{m=null}if(Array.isArray(m)&&m.length==3){var x=m;if(x[0]==0){e:if(!p.u){if(p.g)if(p.g.F+3e3<a.F)Ho(p),jo(p);else break e;ac(p),St(18)}}else p.za=x[1],0<p.za-p.T&&37500>x[2]&&p.F&&p.v==0&&!p.C&&(p.C=ai(g(p.Za,p),6e3));if(1>=gd(p.h)&&p.ca){try{p.ca()}catch{}p.ca=void 0}}else Wr(p,11)}else if((a.K||p.g==a)&&Ho(p),!D(d))for(x=p.Da.g.parse(d),d=0;d<x.length;d++){let be=x[d];if(p.T=be[0],be=be[1],p.G==2)if(be[0]=="c"){p.K=be[1],p.ia=be[2];const yt=be[3];yt!=null&&(p.la=yt,p.j.info("VER="+p.la));const vt=be[4];vt!=null&&(p.Aa=vt,p.j.info("SVER="+p.Aa));const Is=be[5];Is!=null&&typeof Is=="number"&&0<Is&&(m=1.5*Is,p.L=m,p.j.info("backChannelRequestTimeoutMs_="+m)),m=p;const an=a.g;if(an){const Wo=an.g?an.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Wo){var O=m.h;O.g||Wo.indexOf("spdy")==-1&&Wo.indexOf("quic")==-1&&Wo.indexOf("h2")==-1||(O.j=O.l,O.g=new Set,O.h&&(sc(O,O.h),O.h=null))}if(m.D){const cc=an.g?an.g.getResponseHeader("X-HTTP-Session-Id"):null;cc&&(m.ya=cc,Be(m.I,m.D,cc))}}p.G=3,p.l&&p.l.ua(),p.ba&&(p.R=Date.now()-a.F,p.j.info("Handshake RTT: "+p.R+"ms")),m=p;var W=a;if(m.qa=$d(m,m.J?m.ia:null,m.W),W.K){md(m.h,W);var Ve=W,ut=m.L;ut&&(Ve.I=ut),Ve.B&&(tc(Ve),No(Ve)),m.g=W}else Ld(m);0<p.i.length&&qo(p)}else be[0]!="stop"&&be[0]!="close"||Wr(p,7);else p.G==3&&(be[0]=="stop"||be[0]=="close"?be[0]=="stop"?Wr(p,7):oc(p):be[0]!="noop"&&p.l&&p.l.ta(be),p.v=0)}}oi(4)}catch{}}var Ew=class{constructor(a,d){this.g=a,this.map=d}};function fd(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function pd(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function gd(a){return a.h?1:a.g?a.g.size:0}function rc(a,d){return a.h?a.h==d:a.g?a.g.has(d):!1}function sc(a,d){a.g?a.g.add(d):a.h=d}function md(a,d){a.h&&a.h==d?a.h=null:a.g&&a.g.has(d)&&a.g.delete(d)}fd.prototype.cancel=function(){if(this.i=_d(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function _d(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let d=a.i;for(const p of a.g.values())d=d.concat(p.D);return d}return k(a.i)}function Tw(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(c(a)){for(var d=[],p=a.length,m=0;m<p;m++)d.push(a[m]);return d}d=[],p=0;for(m in a)d[p++]=a[m];return d}function Iw(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(c(a)||typeof a=="string"){var d=[];a=a.length;for(var p=0;p<a;p++)d.push(p);return d}d=[],p=0;for(const m in a)d[p++]=m;return d}}}function yd(a,d){if(a.forEach&&typeof a.forEach=="function")a.forEach(d,void 0);else if(c(a)||typeof a=="string")Array.prototype.forEach.call(a,d,void 0);else for(var p=Iw(a),m=Tw(a),x=m.length,O=0;O<x;O++)d.call(void 0,m[O],p&&p[O],a)}var vd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Aw(a,d){if(a){a=a.split("&");for(var p=0;p<a.length;p++){var m=a[p].indexOf("="),x=null;if(0<=m){var O=a[p].substring(0,m);x=a[p].substring(m+1)}else O=a[p];d(O,x?decodeURIComponent(x.replace(/\+/g," ")):"")}}}function zr(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof zr){this.h=a.h,Lo(this,a.j),this.o=a.o,this.g=a.g,Mo(this,a.s),this.l=a.l;var d=a.i,p=new di;p.i=d.i,d.g&&(p.g=new Map(d.g),p.h=d.h),wd(this,p),this.m=a.m}else a&&(d=String(a).match(vd))?(this.h=!1,Lo(this,d[1]||"",!0),this.o=ui(d[2]||""),this.g=ui(d[3]||"",!0),Mo(this,d[4]),this.l=ui(d[5]||"",!0),wd(this,d[6]||"",!0),this.m=ui(d[7]||"")):(this.h=!1,this.i=new di(null,this.h))}zr.prototype.toString=function(){var a=[],d=this.j;d&&a.push(hi(d,Ed,!0),":");var p=this.g;return(p||d=="file")&&(a.push("//"),(d=this.o)&&a.push(hi(d,Ed,!0),"@"),a.push(encodeURIComponent(String(p)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.s,p!=null&&a.push(":",String(p))),(p=this.l)&&(this.g&&p.charAt(0)!="/"&&a.push("/"),a.push(hi(p,p.charAt(0)=="/"?Sw:Rw,!0))),(p=this.i.toString())&&a.push("?",p),(p=this.m)&&a.push("#",hi(p,Pw)),a.join("")};function xn(a){return new zr(a)}function Lo(a,d,p){a.j=p?ui(d,!0):d,a.j&&(a.j=a.j.replace(/:$/,""))}function Mo(a,d){if(d){if(d=Number(d),isNaN(d)||0>d)throw Error("Bad port number "+d);a.s=d}else a.s=null}function wd(a,d,p){d instanceof di?(a.i=d,kw(a.i,a.h)):(p||(d=hi(d,Cw)),a.i=new di(d,a.h))}function Be(a,d,p){a.i.set(d,p)}function Uo(a){return Be(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function ui(a,d){return a?d?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function hi(a,d,p){return typeof a=="string"?(a=encodeURI(a).replace(d,bw),p&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function bw(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Ed=/[#\/\?@]/g,Rw=/[#\?:]/g,Sw=/[#\?]/g,Cw=/[#\?@]/g,Pw=/#/g;function di(a,d){this.h=this.g=null,this.i=a||null,this.j=!!d}function rr(a){a.g||(a.g=new Map,a.h=0,a.i&&Aw(a.i,function(d,p){a.add(decodeURIComponent(d.replace(/\+/g," ")),p)}))}t=di.prototype,t.add=function(a,d){rr(this),this.i=null,a=Es(this,a);var p=this.g.get(a);return p||this.g.set(a,p=[]),p.push(d),this.h+=1,this};function Td(a,d){rr(a),d=Es(a,d),a.g.has(d)&&(a.i=null,a.h-=a.g.get(d).length,a.g.delete(d))}function Id(a,d){return rr(a),d=Es(a,d),a.g.has(d)}t.forEach=function(a,d){rr(this),this.g.forEach(function(p,m){p.forEach(function(x){a.call(d,x,m,this)},this)},this)},t.na=function(){rr(this);const a=Array.from(this.g.values()),d=Array.from(this.g.keys()),p=[];for(let m=0;m<d.length;m++){const x=a[m];for(let O=0;O<x.length;O++)p.push(d[m])}return p},t.V=function(a){rr(this);let d=[];if(typeof a=="string")Id(this,a)&&(d=d.concat(this.g.get(Es(this,a))));else{a=Array.from(this.g.values());for(let p=0;p<a.length;p++)d=d.concat(a[p])}return d},t.set=function(a,d){return rr(this),this.i=null,a=Es(this,a),Id(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[d]),this.h+=1,this},t.get=function(a,d){return a?(a=this.V(a),0<a.length?String(a[0]):d):d};function Ad(a,d,p){Td(a,d),0<p.length&&(a.i=null,a.g.set(Es(a,d),k(p)),a.h+=p.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],d=Array.from(this.g.keys());for(var p=0;p<d.length;p++){var m=d[p];const O=encodeURIComponent(String(m)),W=this.V(m);for(m=0;m<W.length;m++){var x=O;W[m]!==""&&(x+="="+encodeURIComponent(String(W[m]))),a.push(x)}}return this.i=a.join("&")};function Es(a,d){return d=String(d),a.j&&(d=d.toLowerCase()),d}function kw(a,d){d&&!a.j&&(rr(a),a.i=null,a.g.forEach(function(p,m){var x=m.toLowerCase();m!=x&&(Td(this,m),Ad(this,x,p))},a)),a.j=d}function xw(a,d){const p=new li;if(l.Image){const m=new Image;m.onload=_(sr,p,"TestLoadImage: loaded",!0,d,m),m.onerror=_(sr,p,"TestLoadImage: error",!1,d,m),m.onabort=_(sr,p,"TestLoadImage: abort",!1,d,m),m.ontimeout=_(sr,p,"TestLoadImage: timeout",!1,d,m),l.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=a}else d(!1)}function Ow(a,d){const p=new li,m=new AbortController,x=setTimeout(()=>{m.abort(),sr(p,"TestPingServer: timeout",!1,d)},1e4);fetch(a,{signal:m.signal}).then(O=>{clearTimeout(x),O.ok?sr(p,"TestPingServer: ok",!0,d):sr(p,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(x),sr(p,"TestPingServer: error",!1,d)})}function sr(a,d,p,m,x){try{x&&(x.onload=null,x.onerror=null,x.onabort=null,x.ontimeout=null),m(p)}catch{}}function Dw(){this.g=new xo}function Vw(a,d,p){const m=p||"";try{yd(a,function(x,O){let W=x;u(x)&&(W=ct(x)),d.push(m+O+"="+encodeURIComponent(W))})}catch(x){throw d.push(m+"type="+encodeURIComponent("_badmap")),x}}function Fo(a){this.l=a.Ub||null,this.j=a.eb||!1}S(Fo,Ql),Fo.prototype.g=function(){return new Bo(this.l,this.j)},Fo.prototype.i=function(a){return function(){return a}}({});function Bo(a,d){ae.call(this),this.D=a,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}S(Bo,ae),t=Bo.prototype,t.open=function(a,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=d,this.readyState=1,pi(this)},t.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const d={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(d.body=a),(this.D||l).fetch(new Request(this.A,d)).then(this.Sa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,fi(this)),this.readyState=0},t.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,pi(this)),this.g&&(this.readyState=3,pi(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;bd(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function bd(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}t.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var d=a.value?a.value:new Uint8Array(0);(d=this.v.decode(d,{stream:!a.done}))&&(this.response=this.responseText+=d)}a.done?fi(this):pi(this),this.readyState==3&&bd(this)}},t.Ra=function(a){this.g&&(this.response=this.responseText=a,fi(this))},t.Qa=function(a){this.g&&(this.response=a,fi(this))},t.ga=function(){this.g&&fi(this)};function fi(a){a.readyState=4,a.l=null,a.j=null,a.v=null,pi(a)}t.setRequestHeader=function(a,d){this.u.append(a,d)},t.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],d=this.h.entries();for(var p=d.next();!p.done;)p=p.value,a.push(p[0]+": "+p[1]),p=d.next();return a.join(`\r
`)};function pi(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Bo.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Rd(a){let d="";return ie(a,function(p,m){d+=m,d+=":",d+=p,d+=`\r
`}),d}function ic(a,d,p){e:{for(m in p){var m=!1;break e}m=!0}m||(p=Rd(p),typeof a=="string"?p!=null&&encodeURIComponent(String(p)):Be(a,d,p))}function He(a){ae.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}S(He,ae);var Nw=/^https?$/i,Lw=["POST","PUT"];t=He.prototype,t.Ha=function(a){this.J=a},t.ea=function(a,d,p,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);d=d?d.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Xl.g(),this.v=this.o?td(this.o):td(Xl),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(d,String(a),!0),this.B=!1}catch(O){Sd(this,O);return}if(a=p||"",p=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var x in m)p.set(x,m[x]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(const O of m.keys())p.set(O,m.get(O));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(p.keys()).find(O=>O.toLowerCase()=="content-type"),x=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Lw,d,void 0))||m||x||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[O,W]of p)this.g.setRequestHeader(O,W);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{kd(this),this.u=!0,this.g.send(a),this.u=!1}catch(O){Sd(this,O)}};function Sd(a,d){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=d,a.m=5,Cd(a),$o(a)}function Cd(a){a.A||(a.A=!0,ge(a,"complete"),ge(a,"error"))}t.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,ge(this,"complete"),ge(this,"abort"),$o(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),$o(this,!0)),He.aa.N.call(this)},t.Ea=function(){this.s||(this.B||this.u||this.j?Pd(this):this.bb())},t.bb=function(){Pd(this)};function Pd(a){if(a.h&&typeof o<"u"&&(!a.v[1]||On(a)!=4||a.Z()!=2)){if(a.u&&On(a)==4)mt(a.Ea,0,a);else if(ge(a,"readystatechange"),On(a)==4){a.h=!1;try{const W=a.Z();e:switch(W){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var p;if(!(p=d)){var m;if(m=W===0){var x=String(a.D).match(vd)[1]||null;!x&&l.self&&l.self.location&&(x=l.self.location.protocol.slice(0,-1)),m=!Nw.test(x?x.toLowerCase():"")}p=m}if(p)ge(a,"complete"),ge(a,"success");else{a.m=6;try{var O=2<On(a)?a.g.statusText:""}catch{O=""}a.l=O+" ["+a.Z()+"]",Cd(a)}}finally{$o(a)}}}}function $o(a,d){if(a.g){kd(a);const p=a.g,m=a.v[0]?()=>{}:null;a.g=null,a.v=null,d||ge(a,"ready");try{p.onreadystatechange=m}catch{}}}function kd(a){a.I&&(l.clearTimeout(a.I),a.I=null)}t.isActive=function(){return!!this.g};function On(a){return a.g?a.g.readyState:0}t.Z=function(){try{return 2<On(this)?this.g.status:-1}catch{return-1}},t.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.Oa=function(a){if(this.g){var d=this.g.responseText;return a&&d.indexOf(a)==0&&(d=d.substring(a.length)),Qt(d)}};function xd(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Mw(a){const d={};a=(a.g&&2<=On(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<a.length;m++){if(D(a[m]))continue;var p=R(a[m]);const x=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();const O=d[x]||[];d[x]=O,O.push(p)}b(d,function(m){return m.join(", ")})}t.Ba=function(){return this.m},t.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function gi(a,d,p){return p&&p.internalChannelParams&&p.internalChannelParams[a]||d}function Od(a){this.Aa=0,this.i=[],this.j=new li,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=gi("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=gi("baseRetryDelayMs",5e3,a),this.cb=gi("retryDelaySeedMs",1e4,a),this.Wa=gi("forwardChannelMaxRetries",2,a),this.wa=gi("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new fd(a&&a.concurrentRequestLimit),this.Da=new Dw,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}t=Od.prototype,t.la=8,t.G=1,t.connect=function(a,d,p,m){St(0),this.W=a,this.H=d||{},p&&m!==void 0&&(this.H.OSID=p,this.H.OAID=m),this.F=this.X,this.I=$d(this,null,this.W),qo(this)};function oc(a){if(Dd(a),a.G==3){var d=a.U++,p=xn(a.I);if(Be(p,"SID",a.K),Be(p,"RID",d),Be(p,"TYPE","terminate"),mi(a,p),d=new nr(a,a.j,d),d.L=2,d.v=Uo(xn(p)),p=!1,l.navigator&&l.navigator.sendBeacon)try{p=l.navigator.sendBeacon(d.v.toString(),"")}catch{}!p&&l.Image&&(new Image().src=d.v,p=!0),p||(d.g=jd(d.j,null),d.g.ea(d.v)),d.F=Date.now(),No(d)}Bd(a)}function jo(a){a.g&&(lc(a),a.g.cancel(),a.g=null)}function Dd(a){jo(a),a.u&&(l.clearTimeout(a.u),a.u=null),Ho(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function qo(a){if(!pd(a.h)&&!a.s){a.s=!0;var d=a.Ga;he||on(),_e||(he(),_e=!0),Bt.add(d,a),a.B=0}}function Uw(a,d){return gd(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=d.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=ai(g(a.Ga,a,d),Fd(a,a.B)),a.B++,!0)}t.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const x=new nr(this,this.j,a);let O=this.o;if(this.S&&(O?(O=v(O),T(O,this.S)):O=this.S),this.m!==null||this.O||(x.H=O,O=null),this.P)e:{for(var d=0,p=0;p<this.i.length;p++){t:{var m=this.i[p];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(d+=m,4096<d){d=p;break e}if(d===4096||p===this.i.length-1){d=p+1;break e}}d=1e3}else d=1e3;d=Nd(this,x,d),p=xn(this.I),Be(p,"RID",a),Be(p,"CVER",22),this.D&&Be(p,"X-HTTP-Session-Id",this.D),mi(this,p),O&&(this.O?d="headers="+encodeURIComponent(String(Rd(O)))+"&"+d:this.m&&ic(p,this.m,O)),sc(this.h,x),this.Ua&&Be(p,"TYPE","init"),this.P?(Be(p,"$req",d),Be(p,"SID","null"),x.T=!0,ec(x,p,null)):ec(x,p,d),this.G=2}}else this.G==3&&(a?Vd(this,a):this.i.length==0||pd(this.h)||Vd(this))};function Vd(a,d){var p;d?p=d.l:p=a.U++;const m=xn(a.I);Be(m,"SID",a.K),Be(m,"RID",p),Be(m,"AID",a.T),mi(a,m),a.m&&a.o&&ic(m,a.m,a.o),p=new nr(a,a.j,p,a.B+1),a.m===null&&(p.H=a.o),d&&(a.i=d.D.concat(a.i)),d=Nd(a,p,1e3),p.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),sc(a.h,p),ec(p,m,d)}function mi(a,d){a.H&&ie(a.H,function(p,m){Be(d,m,p)}),a.l&&yd({},function(p,m){Be(d,m,p)})}function Nd(a,d,p){p=Math.min(a.i.length,p);var m=a.l?g(a.l.Na,a.l,a):null;e:{var x=a.i;let O=-1;for(;;){const W=["count="+p];O==-1?0<p?(O=x[0].g,W.push("ofs="+O)):O=0:W.push("ofs="+O);let Ve=!0;for(let ut=0;ut<p;ut++){let be=x[ut].g;const yt=x[ut].map;if(be-=O,0>be)O=Math.max(0,x[ut].g-100),Ve=!1;else try{Vw(yt,W,"req"+be+"_")}catch{m&&m(yt)}}if(Ve){m=W.join("&");break e}}}return a=a.i.splice(0,p),d.D=a,m}function Ld(a){if(!a.g&&!a.u){a.Y=1;var d=a.Fa;he||on(),_e||(he(),_e=!0),Bt.add(d,a),a.v=0}}function ac(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=ai(g(a.Fa,a),Fd(a,a.v)),a.v++,!0)}t.Fa=function(){if(this.u=null,Md(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=ai(g(this.ab,this),a)}},t.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,St(10),jo(this),Md(this))};function lc(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function Md(a){a.g=new nr(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var d=xn(a.qa);Be(d,"RID","rpc"),Be(d,"SID",a.K),Be(d,"AID",a.T),Be(d,"CI",a.F?"0":"1"),!a.F&&a.ja&&Be(d,"TO",a.ja),Be(d,"TYPE","xmlhttp"),mi(a,d),a.m&&a.o&&ic(d,a.m,a.o),a.L&&(a.g.I=a.L);var p=a.g;a=a.ia,p.L=1,p.v=Uo(xn(d)),p.m=null,p.P=!0,ud(p,a)}t.Za=function(){this.C!=null&&(this.C=null,jo(this),ac(this),St(19))};function Ho(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function Ud(a,d){var p=null;if(a.g==d){Ho(a),lc(a),a.g=null;var m=2}else if(rc(a.h,d))p=d.D,md(a.h,d),m=1;else return;if(a.G!=0){if(d.o)if(m==1){p=d.m?d.m.length:0,d=Date.now()-d.F;var x=a.B;m=Oo(),ge(m,new od(m,p)),qo(a)}else Ld(a);else if(x=d.s,x==3||x==0&&0<d.X||!(m==1&&Uw(a,d)||m==2&&ac(a)))switch(p&&0<p.length&&(d=a.h,d.i=d.i.concat(p)),x){case 1:Wr(a,5);break;case 4:Wr(a,10);break;case 3:Wr(a,6);break;default:Wr(a,2)}}}function Fd(a,d){let p=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(p*=2),p*d}function Wr(a,d){if(a.j.info("Error code "+d),d==2){var p=g(a.fb,a),m=a.Xa;const x=!m;m=new zr(m||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Lo(m,"https"),Uo(m),x?xw(m.toString(),p):Ow(m.toString(),p)}else St(2);a.G=0,a.l&&a.l.sa(d),Bd(a),Dd(a)}t.fb=function(a){a?(this.j.info("Successfully pinged google.com"),St(2)):(this.j.info("Failed to ping google.com"),St(1))};function Bd(a){if(a.G=0,a.ka=[],a.l){const d=_d(a.h);(d.length!=0||a.i.length!=0)&&(C(a.ka,d),C(a.ka,a.i),a.h.i.length=0,k(a.i),a.i.length=0),a.l.ra()}}function $d(a,d,p){var m=p instanceof zr?xn(p):new zr(p);if(m.g!="")d&&(m.g=d+"."+m.g),Mo(m,m.s);else{var x=l.location;m=x.protocol,d=d?d+"."+x.hostname:x.hostname,x=+x.port;var O=new zr(null);m&&Lo(O,m),d&&(O.g=d),x&&Mo(O,x),p&&(O.l=p),m=O}return p=a.D,d=a.ya,p&&d&&Be(m,p,d),Be(m,"VER",a.la),mi(a,m),m}function jd(a,d,p){if(d&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return d=a.Ca&&!a.pa?new He(new Fo({eb:p})):new He(a.pa),d.Ha(a.J),d}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function qd(){}t=qd.prototype,t.ua=function(){},t.ta=function(){},t.sa=function(){},t.ra=function(){},t.isActive=function(){return!0},t.Na=function(){};function zo(){}zo.prototype.g=function(a,d){return new $t(a,d)};function $t(a,d){ae.call(this),this.g=new Od(d),this.l=a,this.h=d&&d.messageUrlParams||null,a=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(a?a["X-WebChannel-Content-Type"]=d.messageContentType:a={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.va&&(a?a["X-WebChannel-Client-Profile"]=d.va:a={"X-WebChannel-Client-Profile":d.va}),this.g.S=a,(a=d&&d.Sb)&&!D(a)&&(this.g.m=a),this.v=d&&d.supportsCrossDomainXhr||!1,this.u=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!D(d)&&(this.g.D=d,a=this.h,a!==null&&d in a&&(a=this.h,d in a&&delete a[d])),this.j=new Ts(this)}S($t,ae),$t.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},$t.prototype.close=function(){oc(this.g)},$t.prototype.o=function(a){var d=this.g;if(typeof a=="string"){var p={};p.__data__=a,a=p}else this.u&&(p={},p.__data__=ct(a),a=p);d.i.push(new Ew(d.Ya++,a)),d.G==3&&qo(d)},$t.prototype.N=function(){this.g.l=null,delete this.j,oc(this.g),delete this.g,$t.aa.N.call(this)};function Hd(a){Yl.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var d=a.__sm__;if(d){e:{for(const p in d){a=p;break e}a=void 0}(this.i=a)&&(a=this.i,d=d!==null&&a in d?d[a]:void 0),this.data=d}else this.data=a}S(Hd,Yl);function zd(){Jl.call(this),this.status=1}S(zd,Jl);function Ts(a){this.g=a}S(Ts,qd),Ts.prototype.ua=function(){ge(this.g,"a")},Ts.prototype.ta=function(a){ge(this.g,new Hd(a))},Ts.prototype.sa=function(a){ge(this.g,new zd)},Ts.prototype.ra=function(){ge(this.g,"b")},zo.prototype.createWebChannel=zo.prototype.g,$t.prototype.send=$t.prototype.o,$t.prototype.open=$t.prototype.m,$t.prototype.close=$t.prototype.close,yy=function(){return new zo},_y=function(){return Oo()},my=qr,uu={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Do.NO_ERROR=0,Do.TIMEOUT=8,Do.HTTP_ERROR=6,ya=Do,ad.COMPLETE="complete",gy=ad,nd.EventType=ii,ii.OPEN="a",ii.CLOSE="b",ii.ERROR="c",ii.MESSAGE="d",ae.prototype.listen=ae.prototype.K,Si=nd,He.prototype.listenOnce=He.prototype.L,He.prototype.getLastError=He.prototype.Ka,He.prototype.getLastErrorCode=He.prototype.Ba,He.prototype.getStatus=He.prototype.Z,He.prototype.getResponseJson=He.prototype.Oa,He.prototype.getResponseText=He.prototype.oa,He.prototype.send=He.prototype.ea,He.prototype.setWithCredentials=He.prototype.Ha,py=He}).apply(typeof Zo<"u"?Zo:typeof self<"u"?self:typeof window<"u"?window:{});const Op="@firebase/firestore",Dp="4.7.16";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}It.UNAUTHENTICATED=new It(null),It.GOOGLE_CREDENTIALS=new It("google-credentials-uid"),It.FIRST_PARTY=new It("first-party-uid"),It.MOCK_USER=new It("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ei="11.8.1";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hs=new Xu("@firebase/firestore");function Ps(){return hs.logLevel}function Z(t,...e){if(hs.logLevel<=ye.DEBUG){const n=e.map(ch);hs.debug(`Firestore (${ei}): ${t}`,...n)}}function Qn(t,...e){if(hs.logLevel<=ye.ERROR){const n=e.map(ch);hs.error(`Firestore (${ei}): ${t}`,...n)}}function Hs(t,...e){if(hs.logLevel<=ye.WARN){const n=e.map(ch);hs.warn(`Firestore (${ei}): ${t}`,...n)}}function ch(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ce(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,vy(t,r,n)}function vy(t,e,n){let r=`FIRESTORE (${ei}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw Qn(r),new Error(r)}function Re(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||vy(e,s,r)}function de(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class G extends kn{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wy{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class G1{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(It.UNAUTHENTICATED))}shutdown(){}}class Q1{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class Y1{constructor(e){this.t=e,this.currentUser=It.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){Re(this.o===void 0,42304);let r=this.i;const s=c=>this.i!==r?(r=this.i,n(c)):Promise.resolve();let i=new bn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new bn,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},l=c=>{Z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(c=>l(c)),setTimeout(()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?l(c):(Z("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new bn)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(Z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Re(typeof r.accessToken=="string",31837,{l:r}),new wy(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return Re(e===null||typeof e=="string",2055,{h:e}),new It(e)}}class J1{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=It.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class X1{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new J1(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(It.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Vp{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Z1{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ut(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){Re(this.o===void 0,3512);const r=i=>{i.error!=null&&Z("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,Z("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{Z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):Z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Vp(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(Re(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new Vp(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eS(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ey(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ty{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=eS(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function me(t,e){return t<e?-1:t>e?1:0}function hu(t,e){let n=0;for(;n<t.length&&n<e.length;){const r=t.codePointAt(n),s=e.codePointAt(n);if(r!==s){if(r<128&&s<128)return me(r,s);{const i=Ey(),o=tS(i.encode(Np(t,n)),i.encode(Np(e,n)));return o!==0?o:me(r,s)}}n+=r>65535?2:1}return me(t.length,e.length)}function Np(t,e){return t.codePointAt(e)>65535?t.substring(e,e+2):t.substring(e,e+1)}function tS(t,e){for(let n=0;n<t.length&&n<e.length;++n)if(t[n]!==e[n])return me(t[n],e[n]);return me(t.length,e.length)}function zs(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lp=-62135596800,Mp=1e6;class Ze{static now(){return Ze.fromMillis(Date.now())}static fromDate(e){return Ze.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*Mp);return new Ze(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new G(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new G(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<Lp)throw new G(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new G(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Mp}_compareTo(e){return this.seconds===e.seconds?me(this.nanoseconds,e.nanoseconds):me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds-Lp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fe{static fromTimestamp(e){return new fe(e)}static min(){return new fe(new Ze(0,0))}static max(){return new fe(new Ze(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Up="__name__";class yn{constructor(e,n,r){n===void 0?n=0:n>e.length&&ce(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ce(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return yn.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof yn?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=yn.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return me(e.length,n.length)}static compareSegments(e,n){const r=yn.isNumericId(e),s=yn.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?yn.extractNumericId(e).compare(yn.extractNumericId(n)):hu(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Rr.fromString(e.substring(4,e.length-2))}}class Fe extends yn{construct(e,n,r){return new Fe(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new G(V.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new Fe(n)}static emptyPath(){return new Fe([])}}const nS=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class pt extends yn{construct(e,n,r){return new pt(e,n,r)}static isValidIdentifier(e){return nS.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),pt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Up}static keyField(){return new pt([Up])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new G(V.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const l=e[s];if(l==="\\"){if(s+1===e.length)throw new G(V.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new G(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,s+=2}else l==="`"?(o=!o,s++):l!=="."||o?(r+=l,s++):(i(),s++)}if(i(),o)throw new G(V.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new pt(n)}static emptyPath(){return new pt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class re{constructor(e){this.path=e}static fromPath(e){return new re(Fe.fromString(e))}static fromName(e){return new re(Fe.fromString(e).popFirst(5))}static empty(){return new re(Fe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Fe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Fe.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new re(new Fe(e.slice()))}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const so=-1;function rS(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=fe.fromTimestamp(r===1e9?new Ze(n+1,0):new Ze(n,r));return new Or(s,re.empty(),e)}function sS(t){return new Or(t.readTime,t.key,so)}class Or{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Or(fe.min(),re.empty(),so)}static max(){return new Or(fe.max(),re.empty(),so)}}function iS(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=re.comparator(t.documentKey,e.documentKey),n!==0?n:me(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oS="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class aS{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ti(t){if(t.code!==V.FAILED_PRECONDITION||t.message!==oS)throw t;Z("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ce(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new B((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof B?n:B.resolve(n)}catch(n){return B.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):B.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):B.reject(n)}static resolve(e){return new B((n,r)=>{n(e)})}static reject(e){return new B((n,r)=>{r(e)})}static waitFor(e){return new B((n,r)=>{let s=0,i=0,o=!1;e.forEach(l=>{++s,l.next(()=>{++i,o&&i===s&&n()},c=>r(c))}),o=!0,i===s&&n()})}static or(e){let n=B.resolve(!1);for(const r of e)n=n.next(s=>s?B.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new B((r,s)=>{const i=e.length,o=new Array(i);let l=0;for(let c=0;c<i;c++){const u=c;n(e[u]).next(h=>{o[u]=h,++l,l===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new B((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}function lS(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function ni(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rl{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ue(r),this.ce=r=>n.writeSequenceNumber(r))}ue(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ce&&this.ce(e),e}}Rl.le=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uh=-1;function Sl(t){return t==null}function Ha(t){return t===0&&1/t==-1/0}function cS(t){return typeof t=="number"&&Number.isInteger(t)&&!Ha(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Iy="";function uS(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=Fp(e)),e=hS(t.get(n),e);return Fp(e)}function hS(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case Iy:n+="";break;default:n+=i}}return n}function Fp(t){return t+Iy+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bp(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Br(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function dS(t,e){const n=[];for(const r in t)Object.prototype.hasOwnProperty.call(t,r)&&n.push(e(t[r],r,t));return n}function Ay(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qe{constructor(e,n){this.comparator=e,this.root=n||ht.EMPTY}insert(e,n){return new qe(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,ht.BLACK,null,null))}remove(e){return new qe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ht.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ea(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ea(this.root,e,this.comparator,!1)}getReverseIterator(){return new ea(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ea(this.root,e,this.comparator,!0)}}class ea{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class ht{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??ht.RED,this.left=s??ht.EMPTY,this.right=i??ht.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new ht(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return ht.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return ht.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,ht.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,ht.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ce(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ce(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ce(27949);return e+(this.isRed()?0:1)}}ht.EMPTY=null,ht.RED=!0,ht.BLACK=!1;ht.EMPTY=new class{constructor(){this.size=0}get key(){throw ce(57766)}get value(){throw ce(16141)}get color(){throw ce(16727)}get left(){throw ce(29726)}get right(){throw ce(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new ht(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(e){this.comparator=e,this.data=new qe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new $p(this.data.getIterator())}getIteratorFrom(e){return new $p(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof rt)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new rt(this.comparator);return n.data=e,n}}class $p{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zt{constructor(e){this.fields=e,e.sort(pt.comparator)}static empty(){return new zt([])}unionWith(e){let n=new rt(pt.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new zt(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return zs(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class by extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new by("Invalid base64 string: "+i):i}}(e);return new gt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new gt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}gt.EMPTY_BYTE_STRING=new gt("");const fS=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Dr(t){if(Re(!!t,39018),typeof t=="string"){let e=0;const n=fS.exec(t);if(Re(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ge(t.seconds),nanos:Ge(t.nanos)}}function Ge(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function Vr(t){return typeof t=="string"?gt.fromBase64String(t):gt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ry="server_timestamp",Sy="__type__",Cy="__previous_value__",Py="__local_write_time__";function Cl(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{})[Sy])===null||n===void 0?void 0:n.stringValue)===Ry}function Pl(t){const e=t.mapValue.fields[Cy];return Cl(e)?Pl(e):e}function io(t){const e=Dr(t.mapValue.fields[Py].timestampValue);return new Ze(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pS{constructor(e,n,r,s,i,o,l,c,u,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=c,this.useFetchStreams=u,this.isUsingEmulator=h}}const za="(default)";class oo{constructor(e,n){this.projectId=e,this.database=n||za}static empty(){return new oo("","")}get isDefaultDatabase(){return this.database===za}isEqual(e){return e instanceof oo&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ky="__type__",gS="__max__",ta={mapValue:{}},xy="__vector__",Wa="value";function Nr(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?Cl(t)?4:_S(t)?9007199254740991:mS(t)?10:11:ce(28295,{value:t})}function Pn(t,e){if(t===e)return!0;const n=Nr(t);if(n!==Nr(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return io(t).isEqual(io(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=Dr(s.timestampValue),l=Dr(i.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return Vr(s.bytesValue).isEqual(Vr(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return Ge(s.geoPointValue.latitude)===Ge(i.geoPointValue.latitude)&&Ge(s.geoPointValue.longitude)===Ge(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Ge(s.integerValue)===Ge(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=Ge(s.doubleValue),l=Ge(i.doubleValue);return o===l?Ha(o)===Ha(l):isNaN(o)&&isNaN(l)}return!1}(t,e);case 9:return zs(t.arrayValue.values||[],e.arrayValue.values||[],Pn);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},l=i.mapValue.fields||{};if(Bp(o)!==Bp(l))return!1;for(const c in o)if(o.hasOwnProperty(c)&&(l[c]===void 0||!Pn(o[c],l[c])))return!1;return!0}(t,e);default:return ce(52216,{left:t})}}function ao(t,e){return(t.values||[]).find(n=>Pn(n,e))!==void 0}function Ws(t,e){if(t===e)return 0;const n=Nr(t),r=Nr(e);if(n!==r)return me(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return me(t.booleanValue,e.booleanValue);case 2:return function(i,o){const l=Ge(i.integerValue||i.doubleValue),c=Ge(o.integerValue||o.doubleValue);return l<c?-1:l>c?1:l===c?0:isNaN(l)?isNaN(c)?0:-1:1}(t,e);case 3:return jp(t.timestampValue,e.timestampValue);case 4:return jp(io(t),io(e));case 5:return hu(t.stringValue,e.stringValue);case 6:return function(i,o){const l=Vr(i),c=Vr(o);return l.compareTo(c)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const l=i.split("/"),c=o.split("/");for(let u=0;u<l.length&&u<c.length;u++){const h=me(l[u],c[u]);if(h!==0)return h}return me(l.length,c.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const l=me(Ge(i.latitude),Ge(o.latitude));return l!==0?l:me(Ge(i.longitude),Ge(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return qp(t.arrayValue,e.arrayValue);case 10:return function(i,o){var l,c,u,h;const f=i.fields||{},g=o.fields||{},_=(l=f[Wa])===null||l===void 0?void 0:l.arrayValue,S=(c=g[Wa])===null||c===void 0?void 0:c.arrayValue,k=me(((u=_==null?void 0:_.values)===null||u===void 0?void 0:u.length)||0,((h=S==null?void 0:S.values)===null||h===void 0?void 0:h.length)||0);return k!==0?k:qp(_,S)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===ta.mapValue&&o===ta.mapValue)return 0;if(i===ta.mapValue)return 1;if(o===ta.mapValue)return-1;const l=i.fields||{},c=Object.keys(l),u=o.fields||{},h=Object.keys(u);c.sort(),h.sort();for(let f=0;f<c.length&&f<h.length;++f){const g=hu(c[f],h[f]);if(g!==0)return g;const _=Ws(l[c[f]],u[h[f]]);if(_!==0)return _}return me(c.length,h.length)}(t.mapValue,e.mapValue);default:throw ce(23264,{Pe:n})}}function jp(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return me(t,e);const n=Dr(t),r=Dr(e),s=me(n.seconds,r.seconds);return s!==0?s:me(n.nanos,r.nanos)}function qp(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=Ws(n[s],r[s]);if(i)return i}return me(n.length,r.length)}function Ks(t){return du(t)}function du(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=Dr(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return Vr(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return re.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=du(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${du(n.fields[o])}`;return s+"}"}(t.mapValue):ce(61005,{value:t})}function va(t){switch(Nr(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Pl(t);return e?16+va(e):16;case 5:return 2*t.stringValue.length;case 6:return Vr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+va(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return Br(r.fields,(i,o)=>{s+=i.length+va(o)}),s}(t.mapValue);default:throw ce(13486,{value:t})}}function Ka(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function fu(t){return!!t&&"integerValue"in t}function hh(t){return!!t&&"arrayValue"in t}function Hp(t){return!!t&&"nullValue"in t}function zp(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function wa(t){return!!t&&"mapValue"in t}function mS(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{})[ky])===null||n===void 0?void 0:n.stringValue)===xy}function qi(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return Br(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=qi(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=qi(t.arrayValue.values[n]);return e}return Object.assign({},t)}function _S(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===gS}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ft{constructor(e){this.value=e}static empty(){return new Ft({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!wa(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=qi(n)}setAll(e){let n=pt.emptyPath(),r={},s=[];e.forEach((o,l)=>{if(!n.isImmediateParentOf(l)){const c=this.getFieldsMap(n);this.applyChanges(c,r,s),r={},s=[],n=l.popLast()}o?r[l.lastSegment()]=qi(o):s.push(l.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());wa(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Pn(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];wa(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){Br(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Ft(qi(this.value))}}function Oy(t){const e=[];return Br(t.fields,(n,r)=>{const s=new pt([n]);if(wa(r)){const i=Oy(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new zt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bt{constructor(e,n,r,s,i,o,l){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new bt(e,0,fe.min(),fe.min(),fe.min(),Ft.empty(),0)}static newFoundDocument(e,n,r,s){return new bt(e,1,n,fe.min(),r,s,0)}static newNoDocument(e,n){return new bt(e,2,n,fe.min(),fe.min(),Ft.empty(),0)}static newUnknownDocument(e,n){return new bt(e,3,n,fe.min(),fe.min(),Ft.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(fe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ft.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ft.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=fe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof bt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new bt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gs{constructor(e,n){this.position=e,this.inclusive=n}}function Wp(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=re.comparator(re.fromName(o.referenceValue),n.key):r=Ws(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Kp(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Pn(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lo{constructor(e,n="asc"){this.field=e,this.dir=n}}function yS(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dy{}class Xe extends Dy{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new wS(e,n,r):n==="array-contains"?new IS(e,r):n==="in"?new AS(e,r):n==="not-in"?new bS(e,r):n==="array-contains-any"?new RS(e,r):new Xe(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new ES(e,r):new TS(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(Ws(n,this.value)):n!==null&&Nr(this.value)===Nr(n)&&this.matchesComparison(Ws(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ce(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class fn extends Dy{constructor(e,n){super(),this.filters=e,this.op=n,this.Te=null}static create(e,n){return new fn(e,n)}matches(e){return Vy(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Te!==null||(this.Te=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Te}getFilters(){return Object.assign([],this.filters)}}function Vy(t){return t.op==="and"}function Ny(t){return vS(t)&&Vy(t)}function vS(t){for(const e of t.filters)if(e instanceof fn)return!1;return!0}function pu(t){if(t instanceof Xe)return t.field.canonicalString()+t.op.toString()+Ks(t.value);if(Ny(t))return t.filters.map(e=>pu(e)).join(",");{const e=t.filters.map(n=>pu(n)).join(",");return`${t.op}(${e})`}}function Ly(t,e){return t instanceof Xe?function(r,s){return s instanceof Xe&&r.op===s.op&&r.field.isEqual(s.field)&&Pn(r.value,s.value)}(t,e):t instanceof fn?function(r,s){return s instanceof fn&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,l)=>i&&Ly(o,s.filters[l]),!0):!1}(t,e):void ce(19439)}function My(t){return t instanceof Xe?function(n){return`${n.field.canonicalString()} ${n.op} ${Ks(n.value)}`}(t):t instanceof fn?function(n){return n.op.toString()+" {"+n.getFilters().map(My).join(" ,")+"}"}(t):"Filter"}class wS extends Xe{constructor(e,n,r){super(e,n,r),this.key=re.fromName(r.referenceValue)}matches(e){const n=re.comparator(e.key,this.key);return this.matchesComparison(n)}}class ES extends Xe{constructor(e,n){super(e,"in",n),this.keys=Uy("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class TS extends Xe{constructor(e,n){super(e,"not-in",n),this.keys=Uy("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function Uy(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(r=>re.fromName(r.referenceValue))}class IS extends Xe{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return hh(n)&&ao(n.arrayValue,this.value)}}class AS extends Xe{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&ao(this.value.arrayValue,n)}}class bS extends Xe{constructor(e,n){super(e,"not-in",n)}matches(e){if(ao(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!ao(this.value.arrayValue,n)}}class RS extends Xe{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!hh(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>ao(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SS{constructor(e,n=null,r=[],s=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=l,this.Ie=null}}function Gp(t,e=null,n=[],r=[],s=null,i=null,o=null){return new SS(t,e,n,r,s,i,o)}function dh(t){const e=de(t);if(e.Ie===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>pu(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Sl(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ks(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ks(r)).join(",")),e.Ie=n}return e.Ie}function fh(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!yS(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Ly(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Kp(t.startAt,e.startAt)&&Kp(t.endAt,e.endAt)}function gu(t){return re.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _s{constructor(e,n=null,r=[],s=[],i=null,o="F",l=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=c,this.Ee=null,this.de=null,this.Ae=null,this.startAt,this.endAt}}function CS(t,e,n,r,s,i,o,l){return new _s(t,e,n,r,s,i,o,l)}function ph(t){return new _s(t)}function Qp(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function gh(t){return t.collectionGroup!==null}function Fs(t){const e=de(t);if(e.Ee===null){e.Ee=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ee.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new rt(pt.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(u=>{u.isInequality()&&(l=l.add(u.field))})}),l})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ee.push(new lo(i,r))}),n.has(pt.keyField().canonicalString())||e.Ee.push(new lo(pt.keyField(),r))}return e.Ee}function Rn(t){const e=de(t);return e.de||(e.de=Fy(e,Fs(t))),e.de}function PS(t){const e=de(t);return e.Ae||(e.Ae=Fy(e,t.explicitOrderBy)),e.Ae}function Fy(t,e){if(t.limitType==="F")return Gp(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new lo(s.field,i)});const n=t.endAt?new Gs(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Gs(t.startAt.position,t.startAt.inclusive):null;return Gp(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function mu(t,e){const n=t.filters.concat([e]);return new _s(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function Ga(t,e,n){return new _s(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function kl(t,e){return fh(Rn(t),Rn(e))&&t.limitType===e.limitType}function By(t){return`${dh(Rn(t))}|lt:${t.limitType}`}function ks(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>My(s)).join(", ")}]`),Sl(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Ks(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Ks(s)).join(",")),`Target(${r})`}(Rn(t))}; limitType=${t.limitType})`}function xl(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):re.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of Fs(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,l,c){const u=Wp(o,l,c);return o.inclusive?u<=0:u<0}(r.startAt,Fs(r),s)||r.endAt&&!function(o,l,c){const u=Wp(o,l,c);return o.inclusive?u>=0:u>0}(r.endAt,Fs(r),s))}(t,e)}function kS(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function $y(t){return(e,n)=>{let r=!1;for(const s of Fs(t)){const i=xS(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function xS(t,e,n){const r=t.field.isKeyField()?re.comparator(e.key,n.key):function(i,o,l){const c=o.data.field(i),u=l.data.field(i);return c!==null&&u!==null?Ws(c,u):ce(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ce(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ys{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Br(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Ay(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OS=new qe(re.comparator);function Yn(){return OS}const jy=new qe(re.comparator);function Ci(...t){let e=jy;for(const n of t)e=e.insert(n.key,n);return e}function qy(t){let e=jy;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function ts(){return Hi()}function Hy(){return Hi()}function Hi(){return new ys(t=>t.toString(),(t,e)=>t.isEqual(e))}const DS=new qe(re.comparator),VS=new rt(re.comparator);function ve(...t){let e=VS;for(const n of t)e=e.add(n);return e}const NS=new rt(me);function LS(){return NS}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mh(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ha(e)?"-0":e}}function zy(t){return{integerValue:""+t}}function MS(t,e){return cS(e)?zy(e):mh(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ol{constructor(){this._=void 0}}function US(t,e,n){return t instanceof co?function(s,i){const o={fields:{[Sy]:{stringValue:Ry},[Py]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Cl(i)&&(i=Pl(i)),i&&(o.fields[Cy]=i),{mapValue:o}}(n,e):t instanceof uo?Ky(t,e):t instanceof ho?Gy(t,e):function(s,i){const o=Wy(s,i),l=Yp(o)+Yp(s.Re);return fu(o)&&fu(s.Re)?zy(l):mh(s.serializer,l)}(t,e)}function FS(t,e,n){return t instanceof uo?Ky(t,e):t instanceof ho?Gy(t,e):n}function Wy(t,e){return t instanceof Qa?function(r){return fu(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class co extends Ol{}class uo extends Ol{constructor(e){super(),this.elements=e}}function Ky(t,e){const n=Qy(e);for(const r of t.elements)n.some(s=>Pn(s,r))||n.push(r);return{arrayValue:{values:n}}}class ho extends Ol{constructor(e){super(),this.elements=e}}function Gy(t,e){let n=Qy(e);for(const r of t.elements)n=n.filter(s=>!Pn(s,r));return{arrayValue:{values:n}}}class Qa extends Ol{constructor(e,n){super(),this.serializer=e,this.Re=n}}function Yp(t){return Ge(t.integerValue||t.doubleValue)}function Qy(t){return hh(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BS{constructor(e,n){this.field=e,this.transform=n}}function $S(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof uo&&s instanceof uo||r instanceof ho&&s instanceof ho?zs(r.elements,s.elements,Pn):r instanceof Qa&&s instanceof Qa?Pn(r.Re,s.Re):r instanceof co&&s instanceof co}(t.transform,e.transform)}class jS{constructor(e,n){this.version=e,this.transformResults=n}}class nn{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new nn}static exists(e){return new nn(void 0,e)}static updateTime(e){return new nn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ea(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class Dl{}function Yy(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new _h(t.key,nn.none()):new Ao(t.key,t.data,nn.none());{const n=t.data,r=Ft.empty();let s=new rt(pt.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new $r(t.key,r,new zt(s.toArray()),nn.none())}}function qS(t,e,n){t instanceof Ao?function(s,i,o){const l=s.value.clone(),c=Xp(s.fieldTransforms,i,o.transformResults);l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):t instanceof $r?function(s,i,o){if(!Ea(s.precondition,i))return void i.convertToUnknownDocument(o.version);const l=Xp(s.fieldTransforms,i,o.transformResults),c=i.data;c.setAll(Jy(s)),c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function zi(t,e,n,r){return t instanceof Ao?function(i,o,l,c){if(!Ea(i.precondition,o))return l;const u=i.value.clone(),h=Zp(i.fieldTransforms,c,o);return u.setAll(h),o.convertToFoundDocument(o.version,u).setHasLocalMutations(),null}(t,e,n,r):t instanceof $r?function(i,o,l,c){if(!Ea(i.precondition,o))return l;const u=Zp(i.fieldTransforms,c,o),h=o.data;return h.setAll(Jy(i)),h.setAll(u),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,l){return Ea(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l}(t,e,n)}function HS(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=Wy(r.transform,s||null);i!=null&&(n===null&&(n=Ft.empty()),n.set(r.field,i))}return n||null}function Jp(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&zs(r,s,(i,o)=>$S(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Ao extends Dl{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class $r extends Dl{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Jy(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function Xp(t,e,n){const r=new Map;Re(t.length===n.length,32656,{Ve:n.length,me:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,l=e.data.field(i.field);r.set(i.field,FS(o,l,n[s]))}return r}function Zp(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,US(i,o,e))}return r}class _h extends Dl{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class zS extends Dl{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WS{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&qS(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=zi(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=zi(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=Hy();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let l=this.applyToLocalView(o,i.mutatedFields);l=n.has(s.key)?null:l;const c=Yy(o,l);c!==null&&r.set(s.key,c),o.isValidDocument()||o.convertToNoDocument(fe.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),ve())}isEqual(e){return this.batchId===e.batchId&&zs(this.mutations,e.mutations,(n,r)=>Jp(n,r))&&zs(this.baseMutations,e.baseMutations,(n,r)=>Jp(n,r))}}class yh{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){Re(e.mutations.length===r.length,58842,{fe:e.mutations.length,ge:r.length});let s=function(){return DS}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new yh(e,n,r,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KS{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GS{constructor(e,n,r){this.alias=e,this.aggregateType=n,this.fieldPath=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QS{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Je,Te;function YS(t){switch(t){case V.OK:return ce(64938);case V.CANCELLED:case V.UNKNOWN:case V.DEADLINE_EXCEEDED:case V.RESOURCE_EXHAUSTED:case V.INTERNAL:case V.UNAVAILABLE:case V.UNAUTHENTICATED:return!1;case V.INVALID_ARGUMENT:case V.NOT_FOUND:case V.ALREADY_EXISTS:case V.PERMISSION_DENIED:case V.FAILED_PRECONDITION:case V.ABORTED:case V.OUT_OF_RANGE:case V.UNIMPLEMENTED:case V.DATA_LOSS:return!0;default:return ce(15467,{code:t})}}function Xy(t){if(t===void 0)return Qn("GRPC error has no .code"),V.UNKNOWN;switch(t){case Je.OK:return V.OK;case Je.CANCELLED:return V.CANCELLED;case Je.UNKNOWN:return V.UNKNOWN;case Je.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case Je.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case Je.INTERNAL:return V.INTERNAL;case Je.UNAVAILABLE:return V.UNAVAILABLE;case Je.UNAUTHENTICATED:return V.UNAUTHENTICATED;case Je.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case Je.NOT_FOUND:return V.NOT_FOUND;case Je.ALREADY_EXISTS:return V.ALREADY_EXISTS;case Je.PERMISSION_DENIED:return V.PERMISSION_DENIED;case Je.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case Je.ABORTED:return V.ABORTED;case Je.OUT_OF_RANGE:return V.OUT_OF_RANGE;case Je.UNIMPLEMENTED:return V.UNIMPLEMENTED;case Je.DATA_LOSS:return V.DATA_LOSS;default:return ce(39323,{code:t})}}(Te=Je||(Je={}))[Te.OK=0]="OK",Te[Te.CANCELLED=1]="CANCELLED",Te[Te.UNKNOWN=2]="UNKNOWN",Te[Te.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Te[Te.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Te[Te.NOT_FOUND=5]="NOT_FOUND",Te[Te.ALREADY_EXISTS=6]="ALREADY_EXISTS",Te[Te.PERMISSION_DENIED=7]="PERMISSION_DENIED",Te[Te.UNAUTHENTICATED=16]="UNAUTHENTICATED",Te[Te.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Te[Te.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Te[Te.ABORTED=10]="ABORTED",Te[Te.OUT_OF_RANGE=11]="OUT_OF_RANGE",Te[Te.UNIMPLEMENTED=12]="UNIMPLEMENTED",Te[Te.INTERNAL=13]="INTERNAL",Te[Te.UNAVAILABLE=14]="UNAVAILABLE",Te[Te.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JS=new Rr([4294967295,4294967295],0);function eg(t){const e=Ey().encode(t),n=new fy;return n.update(e),new Uint8Array(n.digest())}function tg(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Rr([n,r],0),new Rr([s,i],0)]}class vh{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new Pi(`Invalid padding: ${n}`);if(r<0)throw new Pi(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Pi(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new Pi(`Invalid padding when bitmap length is 0: ${n}`);this.pe=8*e.length-n,this.ye=Rr.fromNumber(this.pe)}we(e,n,r){let s=e.add(n.multiply(Rr.fromNumber(r)));return s.compare(JS)===1&&(s=new Rr([s.getBits(0),s.getBits(1)],0)),s.modulo(this.ye).toNumber()}Se(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.pe===0)return!1;const n=eg(e),[r,s]=tg(n);for(let i=0;i<this.hashCount;i++){const o=this.we(r,s,i);if(!this.Se(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new vh(i,s,n);return r.forEach(l=>o.insert(l)),o}insert(e){if(this.pe===0)return;const n=eg(e),[r,s]=tg(n);for(let i=0;i<this.hashCount;i++){const o=this.we(r,s,i);this.be(o)}}be(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class Pi extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vl{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,bo.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Vl(fe.min(),s,new qe(me),Yn(),ve())}}class bo{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new bo(r,n,ve(),ve(),ve())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ta{constructor(e,n,r,s){this.De=e,this.removedTargetIds=n,this.key=r,this.ve=s}}class Zy{constructor(e,n){this.targetId=e,this.Ce=n}}class ev{constructor(e,n,r=gt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class ng{constructor(){this.Fe=0,this.Me=rg(),this.xe=gt.EMPTY_BYTE_STRING,this.Oe=!1,this.Ne=!0}get current(){return this.Oe}get resumeToken(){return this.xe}get Be(){return this.Fe!==0}get Le(){return this.Ne}ke(e){e.approximateByteSize()>0&&(this.Ne=!0,this.xe=e)}qe(){let e=ve(),n=ve(),r=ve();return this.Me.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:ce(38017,{changeType:i})}}),new bo(this.xe,this.Oe,e,n,r)}Qe(){this.Ne=!1,this.Me=rg()}$e(e,n){this.Ne=!0,this.Me=this.Me.insert(e,n)}Ue(e){this.Ne=!0,this.Me=this.Me.remove(e)}Ke(){this.Fe+=1}We(){this.Fe-=1,Re(this.Fe>=0,3241,{Fe:this.Fe})}Ge(){this.Ne=!0,this.Oe=!0}}class XS{constructor(e){this.ze=e,this.je=new Map,this.He=Yn(),this.Je=na(),this.Ye=na(),this.Ze=new qe(me)}Xe(e){for(const n of e.De)e.ve&&e.ve.isFoundDocument()?this.et(n,e.ve):this.tt(n,e.key,e.ve);for(const n of e.removedTargetIds)this.tt(n,e.key,e.ve)}nt(e){this.forEachTarget(e,n=>{const r=this.rt(n);switch(e.state){case 0:this.it(n)&&r.ke(e.resumeToken);break;case 1:r.We(),r.Be||r.Qe(),r.ke(e.resumeToken);break;case 2:r.We(),r.Be||this.removeTarget(n);break;case 3:this.it(n)&&(r.Ge(),r.ke(e.resumeToken));break;case 4:this.it(n)&&(this.st(n),r.ke(e.resumeToken));break;default:ce(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.je.forEach((r,s)=>{this.it(s)&&n(s)})}ot(e){const n=e.targetId,r=e.Ce.count,s=this._t(n);if(s){const i=s.target;if(gu(i))if(r===0){const o=new re(i.path);this.tt(n,o,bt.newNoDocument(o,fe.min()))}else Re(r===1,20013,{expectedCount:r});else{const o=this.ut(n);if(o!==r){const l=this.ct(e),c=l?this.lt(l,e,o):1;if(c!==0){this.st(n);const u=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ze=this.Ze.insert(n,u)}}}}}ct(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,l;try{o=Vr(r).toUint8Array()}catch(c){if(c instanceof by)return Hs("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{l=new vh(o,s,i)}catch(c){return Hs(c instanceof Pi?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return l.pe===0?null:l}lt(e,n,r){return n.Ce.count===r-this.Tt(e,n.targetId)?0:2}Tt(e,n){const r=this.ze.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.ze.Pt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.tt(n,i,null),s++)}),s}It(e){const n=new Map;this.je.forEach((i,o)=>{const l=this._t(o);if(l){if(i.current&&gu(l.target)){const c=new re(l.target.path);this.Et(c).has(o)||this.dt(o,c)||this.tt(o,c,bt.newNoDocument(c,e))}i.Le&&(n.set(o,i.qe()),i.Qe())}});let r=ve();this.Ye.forEach((i,o)=>{let l=!0;o.forEachWhile(c=>{const u=this._t(c);return!u||u.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(i))}),this.He.forEach((i,o)=>o.setReadTime(e));const s=new Vl(e,n,this.Ze,this.He,r);return this.He=Yn(),this.Je=na(),this.Ye=na(),this.Ze=new qe(me),s}et(e,n){if(!this.it(e))return;const r=this.dt(e,n.key)?2:0;this.rt(e).$e(n.key,r),this.He=this.He.insert(n.key,n),this.Je=this.Je.insert(n.key,this.Et(n.key).add(e)),this.Ye=this.Ye.insert(n.key,this.At(n.key).add(e))}tt(e,n,r){if(!this.it(e))return;const s=this.rt(e);this.dt(e,n)?s.$e(n,1):s.Ue(n),this.Ye=this.Ye.insert(n,this.At(n).delete(e)),this.Ye=this.Ye.insert(n,this.At(n).add(e)),r&&(this.He=this.He.insert(n,r))}removeTarget(e){this.je.delete(e)}ut(e){const n=this.rt(e).qe();return this.ze.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ke(e){this.rt(e).Ke()}rt(e){let n=this.je.get(e);return n||(n=new ng,this.je.set(e,n)),n}At(e){let n=this.Ye.get(e);return n||(n=new rt(me),this.Ye=this.Ye.insert(e,n)),n}Et(e){let n=this.Je.get(e);return n||(n=new rt(me),this.Je=this.Je.insert(e,n)),n}it(e){const n=this._t(e)!==null;return n||Z("WatchChangeAggregator","Detected inactive target",e),n}_t(e){const n=this.je.get(e);return n&&n.Be?null:this.ze.Rt(e)}st(e){this.je.set(e,new ng),this.ze.getRemoteKeysForTarget(e).forEach(n=>{this.tt(e,n,null)})}dt(e,n){return this.ze.getRemoteKeysForTarget(e).has(n)}}function na(){return new qe(re.comparator)}function rg(){return new qe(re.comparator)}const ZS={asc:"ASCENDING",desc:"DESCENDING"},eC={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},tC={and:"AND",or:"OR"};class nC{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function _u(t,e){return t.useProto3Json||Sl(e)?e:{value:e}}function Ya(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function tv(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function rC(t,e){return Ya(t,e.toTimestamp())}function Sn(t){return Re(!!t,49232),fe.fromTimestamp(function(n){const r=Dr(n);return new Ze(r.seconds,r.nanos)}(t))}function wh(t,e){return yu(t,e).canonicalString()}function yu(t,e){const n=function(s){return new Fe(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function nv(t){const e=Fe.fromString(t);return Re(lv(e),10190,{key:e.toString()}),e}function vu(t,e){return wh(t.databaseId,e.path)}function Oc(t,e){const n=nv(e);if(n.get(1)!==t.databaseId.projectId)throw new G(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new G(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new re(sv(n))}function rv(t,e){return wh(t.databaseId,e)}function sC(t){const e=nv(t);return e.length===4?Fe.emptyPath():sv(e)}function wu(t){return new Fe(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function sv(t){return Re(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function sg(t,e,n){return{name:vu(t,e),fields:n.value.mapValue.fields}}function iC(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:ce(39313,{state:u})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(u,h){return u.useProto3Json?(Re(h===void 0||typeof h=="string",58123),gt.fromBase64String(h||"")):(Re(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),gt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&function(u){const h=u.code===void 0?V.UNKNOWN:Xy(u.code);return new G(h,u.message||"")}(o);n=new ev(r,s,i,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Oc(t,r.document.name),i=Sn(r.document.updateTime),o=r.document.createTime?Sn(r.document.createTime):fe.min(),l=new Ft({mapValue:{fields:r.document.fields}}),c=bt.newFoundDocument(s,i,o,l),u=r.targetIds||[],h=r.removedTargetIds||[];n=new Ta(u,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Oc(t,r.document),i=r.readTime?Sn(r.readTime):fe.min(),o=bt.newNoDocument(s,i),l=r.removedTargetIds||[];n=new Ta([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Oc(t,r.document),i=r.removedTargetIds||[];n=new Ta([],i,s,null)}else{if(!("filter"in e))return ce(11601,{Vt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new QS(s,i),l=r.targetId;n=new Zy(l,o)}}return n}function oC(t,e){let n;if(e instanceof Ao)n={update:sg(t,e.key,e.value)};else if(e instanceof _h)n={delete:vu(t,e.key)};else if(e instanceof $r)n={update:sg(t,e.key,e.data),updateMask:gC(e.fieldMask)};else{if(!(e instanceof zS))return ce(16599,{ft:e.type});n={verify:vu(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const l=o.transform;if(l instanceof co)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof uo)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof ho)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Qa)return{fieldPath:o.field.canonicalString(),increment:l.Re};throw ce(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:rC(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ce(27497)}(t,e.precondition)),n}function aC(t,e){return t&&t.length>0?(Re(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Sn(s.updateTime):Sn(i);return o.isEqual(fe.min())&&(o=Sn(i)),new jS(o,s.transformResults||[])}(n,e))):[]}function lC(t,e){return{documents:[rv(t,e.path)]}}function iv(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=rv(t,s);const i=function(u){if(u.length!==0)return av(fn.create(u,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(u){if(u.length!==0)return u.map(h=>function(g){return{field:vr(g.field),direction:dC(g.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const l=_u(t,e.limit);return l!==null&&(n.structuredQuery.limit=l),e.startAt&&(n.structuredQuery.startAt=function(u){return{before:u.inclusive,values:u.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(u){return{before:!u.inclusive,values:u.position}}(e.endAt)),{gt:n,parent:s}}function cC(t,e,n,r){const{gt:s,parent:i}=iv(t,e),o={},l=[];let c=0;return n.forEach(u=>{const h="aggregate_"+c++;o[h]=u.alias,u.aggregateType==="count"?l.push({alias:h,count:{}}):u.aggregateType==="avg"?l.push({alias:h,avg:{field:vr(u.fieldPath)}}):u.aggregateType==="sum"&&l.push({alias:h,sum:{field:vr(u.fieldPath)}})}),{request:{structuredAggregationQuery:{aggregations:l,structuredQuery:s.structuredQuery},parent:s.parent},yt:o,parent:i}}function uC(t){let e=sC(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){Re(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const g=ov(f);return g instanceof fn&&Ny(g)?g.getFilters():[g]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(g=>function(S){return new lo(xs(S.field),function(C){switch(C){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(S.direction))}(g))}(n.orderBy));let l=null;n.limit&&(l=function(f){let g;return g=typeof f=="object"?f.value:f,Sl(g)?null:g}(n.limit));let c=null;n.startAt&&(c=function(f){const g=!!f.before,_=f.values||[];return new Gs(_,g)}(n.startAt));let u=null;return n.endAt&&(u=function(f){const g=!f.before,_=f.values||[];return new Gs(_,g)}(n.endAt)),CS(e,s,o,i,l,"F",c,u)}function hC(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ce(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function ov(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=xs(n.unaryFilter.field);return Xe.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=xs(n.unaryFilter.field);return Xe.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=xs(n.unaryFilter.field);return Xe.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=xs(n.unaryFilter.field);return Xe.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ce(61313);default:return ce(60726)}}(t):t.fieldFilter!==void 0?function(n){return Xe.create(xs(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ce(58110);default:return ce(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return fn.create(n.compositeFilter.filters.map(r=>ov(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ce(1026)}}(n.compositeFilter.op))}(t):ce(30097,{filter:t})}function dC(t){return ZS[t]}function fC(t){return eC[t]}function pC(t){return tC[t]}function vr(t){return{fieldPath:t.canonicalString()}}function xs(t){return pt.fromServerFormat(t.fieldPath)}function av(t){return t instanceof Xe?function(n){if(n.op==="=="){if(zp(n.value))return{unaryFilter:{field:vr(n.field),op:"IS_NAN"}};if(Hp(n.value))return{unaryFilter:{field:vr(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(zp(n.value))return{unaryFilter:{field:vr(n.field),op:"IS_NOT_NAN"}};if(Hp(n.value))return{unaryFilter:{field:vr(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:vr(n.field),op:fC(n.op),value:n.value}}}(t):t instanceof fn?function(n){const r=n.getFilters().map(s=>av(s));return r.length===1?r[0]:{compositeFilter:{op:pC(n.op),filters:r}}}(t):ce(54877,{filter:t})}function gC(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function lv(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Er{constructor(e,n,r,s,i=fe.min(),o=fe.min(),l=gt.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=c}withSequenceNumber(e){return new Er(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Er(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Er(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Er(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mC{constructor(e){this.wt=e}}function _C(t){const e=uC({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Ga(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yC{constructor(){this.Cn=new vC}addToCollectionParentIndex(e,n){return this.Cn.add(n),B.resolve()}getCollectionParents(e,n){return B.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return B.resolve()}deleteFieldIndex(e,n){return B.resolve()}deleteAllFieldIndexes(e){return B.resolve()}createTargetIndexes(e,n){return B.resolve()}getDocumentsMatchingTarget(e,n){return B.resolve(null)}getIndexType(e,n){return B.resolve(0)}getFieldIndexes(e,n){return B.resolve([])}getNextCollectionGroupToUpdate(e){return B.resolve(null)}getMinOffset(e,n){return B.resolve(Or.min())}getMinOffsetFromCollectionGroup(e,n){return B.resolve(Or.min())}updateCollectionGroup(e,n,r){return B.resolve()}updateIndexEntries(e,n){return B.resolve()}}class vC{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new rt(Fe.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new rt(Fe.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ig={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},cv=41943040;class Mt{static withCacheSize(e){return new Mt(e,Mt.DEFAULT_COLLECTION_PERCENTILE,Mt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Mt.DEFAULT_COLLECTION_PERCENTILE=10,Mt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Mt.DEFAULT=new Mt(cv,Mt.DEFAULT_COLLECTION_PERCENTILE,Mt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Mt.DISABLED=new Mt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qs{constructor(e){this.ur=e}next(){return this.ur+=2,this.ur}static cr(){return new Qs(0)}static lr(){return new Qs(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const og="LruGarbageCollector",wC=1048576;function ag([t,e],[n,r]){const s=me(t,n);return s===0?me(e,r):s}class EC{constructor(e){this.Er=e,this.buffer=new rt(ag),this.dr=0}Ar(){return++this.dr}Rr(e){const n=[e,this.Ar()];if(this.buffer.size<this.Er)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();ag(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class TC{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Vr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.mr(6e4)}stop(){this.Vr&&(this.Vr.cancel(),this.Vr=null)}get started(){return this.Vr!==null}mr(e){Z(og,`Garbage collection scheduled in ${e}ms`),this.Vr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Vr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){ni(n)?Z(og,"Ignoring IndexedDB error during garbage collection: ",n):await ti(n)}await this.mr(3e5)})}}class IC{constructor(e,n){this.gr=e,this.params=n}calculateTargetCount(e,n){return this.gr.pr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return B.resolve(Rl.le);const r=new EC(n);return this.gr.forEachTarget(e,s=>r.Rr(s.sequenceNumber)).next(()=>this.gr.yr(e,s=>r.Rr(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.gr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.gr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(Z("LruGarbageCollector","Garbage collection skipped; disabled"),B.resolve(ig)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(Z("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),ig):this.wr(e,n))}getCacheSize(e){return this.gr.getCacheSize(e)}wr(e,n){let r,s,i,o,l,c,u;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(Z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,l=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,c=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(u=Date.now(),Ps()<=ye.DEBUG&&Z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(l-o)+`ms
	Removed ${i} targets in `+(c-l)+`ms
	Removed ${f} documents in `+(u-c)+`ms
Total Duration: ${u-h}ms`),B.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function AC(t,e){return new IC(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bC{constructor(){this.changes=new ys(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,bt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?B.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RC{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SC{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&zi(r.mutation,s,zt.empty(),Ze.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,ve()).next(()=>r))}getLocalViewOfDocuments(e,n,r=ve()){const s=ts();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=Ci();return i.forEach((l,c)=>{o=o.insert(l,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=ts();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,ve()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,l)=>{n.set(o,l)})})}computeViews(e,n,r,s){let i=Yn();const o=Hi(),l=function(){return Hi()}();return n.forEach((c,u)=>{const h=r.get(u.key);s.has(u.key)&&(h===void 0||h.mutation instanceof $r)?i=i.insert(u.key,u):h!==void 0?(o.set(u.key,h.mutation.getFieldMask()),zi(h.mutation,u,h.mutation.getFieldMask(),Ze.now())):o.set(u.key,zt.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((u,h)=>o.set(u,h)),n.forEach((u,h)=>{var f;return l.set(u,new RC(h,(f=o.get(u))!==null&&f!==void 0?f:null))}),l))}recalculateAndSaveOverlays(e,n){const r=Hi();let s=new qe((o,l)=>o-l),i=ve();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const l of o)l.keys().forEach(c=>{const u=n.get(c);if(u===null)return;let h=r.get(c)||zt.empty();h=l.applyToLocalView(u,h),r.set(c,h);const f=(s.get(l.batchId)||ve()).add(c);s=s.insert(l.batchId,f)})}).next(()=>{const o=[],l=s.getReverseIterator();for(;l.hasNext();){const c=l.getNext(),u=c.key,h=c.value,f=Hy();h.forEach(g=>{if(!i.has(g)){const _=Yy(n.get(g),r.get(g));_!==null&&f.set(g,_),i=i.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,u,f))}return B.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return re.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):gh(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):B.resolve(ts());let l=so,c=i;return o.next(u=>B.forEach(u,(h,f)=>(l<f.largestBatchId&&(l=f.largestBatchId),i.get(h)?B.resolve():this.remoteDocumentCache.getEntry(e,h).next(g=>{c=c.insert(h,g)}))).next(()=>this.populateOverlays(e,u,i)).next(()=>this.computeViews(e,c,u,ve())).next(h=>({batchId:l,changes:qy(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new re(n)).next(r=>{let s=Ci();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=Ci();return this.indexManager.getCollectionParents(e,i).next(l=>B.forEach(l,c=>{const u=function(f,g){return new _s(g,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,u,r,s).next(h=>{h.forEach((f,g)=>{o=o.insert(f,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((c,u)=>{const h=u.getKey();o.get(h)===null&&(o=o.insert(h,bt.newInvalidDocument(h)))});let l=Ci();return o.forEach((c,u)=>{const h=i.get(c);h!==void 0&&zi(h.mutation,u,zt.empty(),Ze.now()),xl(n,u)&&(l=l.insert(c,u))}),l})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CC{constructor(e){this.serializer=e,this.kr=new Map,this.qr=new Map}getBundleMetadata(e,n){return B.resolve(this.kr.get(n))}saveBundleMetadata(e,n){return this.kr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Sn(s.createTime)}}(n)),B.resolve()}getNamedQuery(e,n){return B.resolve(this.qr.get(n))}saveNamedQuery(e,n){return this.qr.set(n.name,function(s){return{name:s.name,query:_C(s.bundledQuery),readTime:Sn(s.readTime)}}(n)),B.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PC{constructor(){this.overlays=new qe(re.comparator),this.Qr=new Map}getOverlay(e,n){return B.resolve(this.overlays.get(n))}getOverlays(e,n){const r=ts();return B.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.bt(e,n,i)}),B.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.Qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.Qr.delete(r)),B.resolve()}getOverlaysForCollection(e,n,r){const s=ts(),i=n.length+1,o=new re(n.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const c=l.getNext().value,u=c.getKey();if(!n.isPrefixOf(u.path))break;u.path.length===i&&c.largestBatchId>r&&s.set(c.getKey(),c)}return B.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new qe((u,h)=>u-h);const o=this.overlays.getIterator();for(;o.hasNext();){const u=o.getNext().value;if(u.getKey().getCollectionGroup()===n&&u.largestBatchId>r){let h=i.get(u.largestBatchId);h===null&&(h=ts(),i=i.insert(u.largestBatchId,h)),h.set(u.getKey(),u)}}const l=ts(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((u,h)=>l.set(u,h)),!(l.size()>=s)););return B.resolve(l)}bt(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.Qr.get(s.largestBatchId).delete(r.key);this.Qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new KS(n,r));let i=this.Qr.get(n);i===void 0&&(i=ve(),this.Qr.set(n,i)),this.Qr.set(n,i.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kC{constructor(){this.sessionToken=gt.EMPTY_BYTE_STRING}getSessionToken(e){return B.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,B.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eh{constructor(){this.$r=new rt(it.Ur),this.Kr=new rt(it.Wr)}isEmpty(){return this.$r.isEmpty()}addReference(e,n){const r=new it(e,n);this.$r=this.$r.add(r),this.Kr=this.Kr.add(r)}Gr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.zr(new it(e,n))}jr(e,n){e.forEach(r=>this.removeReference(r,n))}Hr(e){const n=new re(new Fe([])),r=new it(n,e),s=new it(n,e+1),i=[];return this.Kr.forEachInRange([r,s],o=>{this.zr(o),i.push(o.key)}),i}Jr(){this.$r.forEach(e=>this.zr(e))}zr(e){this.$r=this.$r.delete(e),this.Kr=this.Kr.delete(e)}Yr(e){const n=new re(new Fe([])),r=new it(n,e),s=new it(n,e+1);let i=ve();return this.Kr.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new it(e,0),r=this.$r.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class it{constructor(e,n){this.key=e,this.Zr=n}static Ur(e,n){return re.comparator(e.key,n.key)||me(e.Zr,n.Zr)}static Wr(e,n){return me(e.Zr,n.Zr)||re.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xC{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.nr=1,this.Xr=new rt(it.Ur)}checkEmpty(e){return B.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.nr;this.nr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new WS(i,n,r,s);this.mutationQueue.push(o);for(const l of s)this.Xr=this.Xr.add(new it(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return B.resolve(o)}lookupMutationBatch(e,n){return B.resolve(this.ei(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ti(r),i=s<0?0:s;return B.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return B.resolve(this.mutationQueue.length===0?uh:this.nr-1)}getAllMutationBatches(e){return B.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new it(n,0),s=new it(n,Number.POSITIVE_INFINITY),i=[];return this.Xr.forEachInRange([r,s],o=>{const l=this.ei(o.Zr);i.push(l)}),B.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new rt(me);return n.forEach(s=>{const i=new it(s,0),o=new it(s,Number.POSITIVE_INFINITY);this.Xr.forEachInRange([i,o],l=>{r=r.add(l.Zr)})}),B.resolve(this.ni(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;re.isDocumentKey(i)||(i=i.child(""));const o=new it(new re(i),0);let l=new rt(me);return this.Xr.forEachWhile(c=>{const u=c.key.path;return!!r.isPrefixOf(u)&&(u.length===s&&(l=l.add(c.Zr)),!0)},o),B.resolve(this.ni(l))}ni(e){const n=[];return e.forEach(r=>{const s=this.ei(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){Re(this.ri(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Xr;return B.forEach(n.mutations,s=>{const i=new it(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Xr=r})}sr(e){}containsKey(e,n){const r=new it(n,0),s=this.Xr.firstAfterOrEqual(r);return B.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,B.resolve()}ri(e,n){return this.ti(e)}ti(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}ei(e){const n=this.ti(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OC{constructor(e){this.ii=e,this.docs=function(){return new qe(re.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ii(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return B.resolve(r?r.document.mutableCopy():bt.newInvalidDocument(n))}getEntries(e,n){let r=Yn();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():bt.newInvalidDocument(s))}),B.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=Yn();const o=n.path,l=new re(o.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){const{key:u,value:{document:h}}=c.getNext();if(!o.isPrefixOf(u.path))break;u.path.length>o.length+1||iS(sS(h),r)<=0||(s.has(h.key)||xl(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return B.resolve(i)}getAllFromCollectionGroup(e,n,r,s){ce(9500)}si(e,n){return B.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new DC(this)}getSize(e){return B.resolve(this.size)}}class DC extends bC{constructor(e){super(),this.Br=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Br.addEntry(e,s)):this.Br.removeEntry(r)}),B.waitFor(n)}getFromCache(e,n){return this.Br.getEntry(e,n)}getAllFromCache(e,n){return this.Br.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VC{constructor(e){this.persistence=e,this.oi=new ys(n=>dh(n),fh),this.lastRemoteSnapshotVersion=fe.min(),this.highestTargetId=0,this._i=0,this.ai=new Eh,this.targetCount=0,this.ui=Qs.cr()}forEachTarget(e,n){return this.oi.forEach((r,s)=>n(s)),B.resolve()}getLastRemoteSnapshotVersion(e){return B.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return B.resolve(this._i)}allocateTargetId(e){return this.highestTargetId=this.ui.next(),B.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this._i&&(this._i=n),B.resolve()}Tr(e){this.oi.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ui=new Qs(n),this.highestTargetId=n),e.sequenceNumber>this._i&&(this._i=e.sequenceNumber)}addTargetData(e,n){return this.Tr(n),this.targetCount+=1,B.resolve()}updateTargetData(e,n){return this.Tr(n),B.resolve()}removeTargetData(e,n){return this.oi.delete(n.target),this.ai.Hr(n.targetId),this.targetCount-=1,B.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.oi.forEach((o,l)=>{l.sequenceNumber<=n&&r.get(l.targetId)===null&&(this.oi.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),s++)}),B.waitFor(i).next(()=>s)}getTargetCount(e){return B.resolve(this.targetCount)}getTargetData(e,n){const r=this.oi.get(n)||null;return B.resolve(r)}addMatchingKeys(e,n,r){return this.ai.Gr(n,r),B.resolve()}removeMatchingKeys(e,n,r){this.ai.jr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),B.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this.ai.Hr(n),B.resolve()}getMatchingKeysForTargetId(e,n){const r=this.ai.Yr(n);return B.resolve(r)}containsKey(e,n){return B.resolve(this.ai.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uv{constructor(e,n){this.ci={},this.overlays={},this.li=new Rl(0),this.hi=!1,this.hi=!0,this.Pi=new kC,this.referenceDelegate=e(this),this.Ti=new VC(this),this.indexManager=new yC,this.remoteDocumentCache=function(s){return new OC(s)}(r=>this.referenceDelegate.Ii(r)),this.serializer=new mC(n),this.Ei=new CC(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.hi=!1,Promise.resolve()}get started(){return this.hi}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new PC,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ci[e.toKey()];return r||(r=new xC(n,this.referenceDelegate),this.ci[e.toKey()]=r),r}getGlobalsCache(){return this.Pi}getTargetCache(){return this.Ti}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ei}runTransaction(e,n,r){Z("MemoryPersistence","Starting transaction:",e);const s=new NC(this.li.next());return this.referenceDelegate.di(),r(s).next(i=>this.referenceDelegate.Ai(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ri(e,n){return B.or(Object.values(this.ci).map(r=>()=>r.containsKey(e,n)))}}class NC extends aS{constructor(e){super(),this.currentSequenceNumber=e}}class Th{constructor(e){this.persistence=e,this.Vi=new Eh,this.mi=null}static fi(e){return new Th(e)}get gi(){if(this.mi)return this.mi;throw ce(60996)}addReference(e,n,r){return this.Vi.addReference(r,n),this.gi.delete(r.toString()),B.resolve()}removeReference(e,n,r){return this.Vi.removeReference(r,n),this.gi.add(r.toString()),B.resolve()}markPotentiallyOrphaned(e,n){return this.gi.add(n.toString()),B.resolve()}removeTarget(e,n){this.Vi.Hr(n.targetId).forEach(s=>this.gi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.gi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}di(){this.mi=new Set}Ai(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return B.forEach(this.gi,r=>{const s=re.fromPath(r);return this.pi(e,s).next(i=>{i||n.removeEntry(s,fe.min())})}).next(()=>(this.mi=null,n.apply(e)))}updateLimboDocument(e,n){return this.pi(e,n).next(r=>{r?this.gi.delete(n.toString()):this.gi.add(n.toString())})}Ii(e){return 0}pi(e,n){return B.or([()=>B.resolve(this.Vi.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ri(e,n)])}}class Ja{constructor(e,n){this.persistence=e,this.yi=new ys(r=>uS(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=AC(this,n)}static fi(e,n){return new Ja(e,n)}di(){}Ai(e){return B.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}pr(e){const n=this.Sr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}Sr(e){let n=0;return this.yr(e,r=>{n++}).next(()=>n)}yr(e,n){return B.forEach(this.yi,(r,s)=>this.Dr(e,r,s).next(i=>i?B.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.si(e,o=>this.Dr(e,o,n).next(l=>{l||(r++,i.removeEntry(o,fe.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.yi.set(n,e.currentSequenceNumber),B.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.yi.set(r,e.currentSequenceNumber),B.resolve()}removeReference(e,n,r){return this.yi.set(r,e.currentSequenceNumber),B.resolve()}updateLimboDocument(e,n){return this.yi.set(n,e.currentSequenceNumber),B.resolve()}Ii(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=va(e.data.value)),n}Dr(e,n,r){return B.or([()=>this.persistence.Ri(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.yi.get(n);return B.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ih{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.ds=r,this.As=s}static Rs(e,n){let r=ve(),s=ve();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Ih(e,n.fromCache,r,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LC{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MC{constructor(){this.Vs=!1,this.fs=!1,this.gs=100,this.ps=function(){return aA()?8:lS(Rt())>0?6:4}()}initialize(e,n){this.ys=e,this.indexManager=n,this.Vs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ws(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ss(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new LC;return this.bs(e,n,o).next(l=>{if(i.result=l,this.fs)return this.Ds(e,n,o,l.size)})}).next(()=>i.result)}Ds(e,n,r,s){return r.documentReadCount<this.gs?(Ps()<=ye.DEBUG&&Z("QueryEngine","SDK will not create cache indexes for query:",ks(n),"since it only creates cache indexes for collection contains","more than or equal to",this.gs,"documents"),B.resolve()):(Ps()<=ye.DEBUG&&Z("QueryEngine","Query:",ks(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.ps*s?(Ps()<=ye.DEBUG&&Z("QueryEngine","The SDK decides to create cache indexes for query:",ks(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Rn(n))):B.resolve())}ws(e,n){if(Qp(n))return B.resolve(null);let r=Rn(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Ga(n,null,"F"),r=Rn(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=ve(...i);return this.ys.getDocuments(e,o).next(l=>this.indexManager.getMinOffset(e,r).next(c=>{const u=this.vs(n,l);return this.Cs(n,u,o,c.readTime)?this.ws(e,Ga(n,null,"F")):this.Fs(e,u,n,c)}))})))}Ss(e,n,r,s){return Qp(n)||s.isEqual(fe.min())?B.resolve(null):this.ys.getDocuments(e,r).next(i=>{const o=this.vs(n,i);return this.Cs(n,o,r,s)?B.resolve(null):(Ps()<=ye.DEBUG&&Z("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),ks(n)),this.Fs(e,o,n,rS(s,so)).next(l=>l))})}vs(e,n){let r=new rt($y(e));return n.forEach((s,i)=>{xl(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}bs(e,n,r){return Ps()<=ye.DEBUG&&Z("QueryEngine","Using full collection scan to execute query:",ks(n)),this.ys.getDocumentsMatchingQuery(e,n,Or.min(),r)}Fs(e,n,r,s){return this.ys.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ah="LocalStore",UC=3e8;class FC{constructor(e,n,r,s){this.persistence=e,this.Ms=n,this.serializer=s,this.xs=new qe(me),this.Os=new ys(i=>dh(i),fh),this.Ns=new Map,this.Bs=e.getRemoteDocumentCache(),this.Ti=e.getTargetCache(),this.Ei=e.getBundleCache(),this.Ls(r)}Ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new SC(this.Bs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Bs.setIndexManager(this.indexManager),this.Ms.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.xs))}}function BC(t,e,n,r){return new FC(t,e,n,r)}async function hv(t,e){const n=de(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Ls(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],l=[];let c=ve();for(const u of s){o.push(u.batchId);for(const h of u.mutations)c=c.add(h.key)}for(const u of i){l.push(u.batchId);for(const h of u.mutations)c=c.add(h.key)}return n.localDocuments.getDocuments(r,c).next(u=>({ks:u,removedBatchIds:o,addedBatchIds:l}))})})}function $C(t,e){const n=de(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Bs.newChangeBuffer({trackRemovals:!0});return function(l,c,u,h){const f=u.batch,g=f.keys();let _=B.resolve();return g.forEach(S=>{_=_.next(()=>h.getEntry(c,S)).next(k=>{const C=u.docVersions.get(S);Re(C!==null,48541),k.version.compareTo(C)<0&&(f.applyToRemoteDocument(k,u),k.isValidDocument()&&(k.setReadTime(u.commitVersion),h.addEntry(k)))})}),_.next(()=>l.mutationQueue.removeMutationBatch(c,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(l){let c=ve();for(let u=0;u<l.mutationResults.length;++u)l.mutationResults[u].transformResults.length>0&&(c=c.add(l.batch.mutations[u].key));return c}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function dv(t){const e=de(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Ti.getLastRemoteSnapshotVersion(n))}function jC(t,e){const n=de(t),r=e.snapshotVersion;let s=n.xs;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Bs.newChangeBuffer({trackRemovals:!0});s=n.xs;const l=[];e.targetChanges.forEach((h,f)=>{const g=s.get(f);if(!g)return;l.push(n.Ti.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Ti.addMatchingKeys(i,h.addedDocuments,f)));let _=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?_=_.withResumeToken(gt.EMPTY_BYTE_STRING,fe.min()).withLastLimboFreeSnapshotVersion(fe.min()):h.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(h.resumeToken,r)),s=s.insert(f,_),function(k,C,U){return k.resumeToken.approximateByteSize()===0||C.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=UC?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0}(g,_,h)&&l.push(n.Ti.updateTargetData(i,_))});let c=Yn(),u=ve();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&l.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),l.push(qC(i,o,e.documentUpdates).next(h=>{c=h.qs,u=h.Qs})),!r.isEqual(fe.min())){const h=n.Ti.getLastRemoteSnapshotVersion(i).next(f=>n.Ti.setTargetsMetadata(i,i.currentSequenceNumber,r));l.push(h)}return B.waitFor(l).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,c,u)).next(()=>c)}).then(i=>(n.xs=s,i))}function qC(t,e,n){let r=ve(),s=ve();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=Yn();return n.forEach((l,c)=>{const u=i.get(l);c.isFoundDocument()!==u.isFoundDocument()&&(s=s.add(l)),c.isNoDocument()&&c.version.isEqual(fe.min())?(e.removeEntry(l,c.readTime),o=o.insert(l,c)):!u.isValidDocument()||c.version.compareTo(u.version)>0||c.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(c),o=o.insert(l,c)):Z(Ah,"Ignoring outdated watch update for ",l,". Current version:",u.version," Watch version:",c.version)}),{qs:o,Qs:s}})}function HC(t,e){const n=de(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=uh),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function zC(t,e){const n=de(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Ti.getTargetData(r,e).next(i=>i?(s=i,B.resolve(s)):n.Ti.allocateTargetId(r).next(o=>(s=new Er(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Ti.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.xs.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.xs=n.xs.insert(r.targetId,r),n.Os.set(e,r.targetId)),r})}async function Eu(t,e,n){const r=de(t),s=r.xs.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!ni(o))throw o;Z(Ah,`Failed to update sequence numbers for target ${e}: ${o}`)}r.xs=r.xs.remove(e),r.Os.delete(s.target)}function lg(t,e,n){const r=de(t);let s=fe.min(),i=ve();return r.persistence.runTransaction("Execute query","readwrite",o=>function(c,u,h){const f=de(c),g=f.Os.get(h);return g!==void 0?B.resolve(f.xs.get(g)):f.Ti.getTargetData(u,h)}(r,o,Rn(e)).next(l=>{if(l)return s=l.lastLimboFreeSnapshotVersion,r.Ti.getMatchingKeysForTargetId(o,l.targetId).next(c=>{i=c})}).next(()=>r.Ms.getDocumentsMatchingQuery(o,e,n?s:fe.min(),n?i:ve())).next(l=>(WC(r,kS(e),l),{documents:l,$s:i})))}function WC(t,e,n){let r=t.Ns.get(e)||fe.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Ns.set(e,r)}class cg{constructor(){this.activeTargetIds=LS()}js(e){this.activeTargetIds=this.activeTargetIds.add(e)}Hs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}zs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class KC{constructor(){this.xo=new cg,this.Oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.xo.js(e),this.Oo[e]||"not-current"}updateQueryState(e,n,r){this.Oo[e]=n}removeLocalQueryTarget(e){this.xo.Hs(e)}isLocalQueryTarget(e){return this.xo.activeTargetIds.has(e)}clearQueryState(e){delete this.Oo[e]}getAllActiveQueryTargets(){return this.xo.activeTargetIds}isActiveQueryTarget(e){return this.xo.activeTargetIds.has(e)}start(){return this.xo=new cg,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GC{No(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ug="ConnectivityMonitor";class hg{constructor(){this.Bo=()=>this.Lo(),this.ko=()=>this.qo(),this.Qo=[],this.$o()}No(e){this.Qo.push(e)}shutdown(){window.removeEventListener("online",this.Bo),window.removeEventListener("offline",this.ko)}$o(){window.addEventListener("online",this.Bo),window.addEventListener("offline",this.ko)}Lo(){Z(ug,"Network connectivity changed: AVAILABLE");for(const e of this.Qo)e(0)}qo(){Z(ug,"Network connectivity changed: UNAVAILABLE");for(const e of this.Qo)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ra=null;function Tu(){return ra===null?ra=function(){return 268435456+Math.round(2147483648*Math.random())}():ra++,"0x"+ra.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dc="RestConnection",QC={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class YC{get Uo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Ko=n+"://"+e.host,this.Wo=`projects/${r}/databases/${s}`,this.Go=this.databaseId.database===za?`project_id=${r}`:`project_id=${r}&database_id=${s}`}zo(e,n,r,s,i){const o=Tu(),l=this.jo(e,n.toUriEncodedString());Z(Dc,`Sending RPC '${e}' ${o}:`,l,r);const c={"google-cloud-resource-prefix":this.Wo,"x-goog-request-params":this.Go};this.Ho(c,s,i);const{host:u}=new URL(l),h=Ur(u);return this.Jo(e,l,c,r,h).then(f=>(Z(Dc,`Received RPC '${e}' ${o}: `,f),f),f=>{throw Hs(Dc,`RPC '${e}' ${o} failed with error: `,f,"url: ",l,"request:",r),f})}Yo(e,n,r,s,i,o){return this.zo(e,n,r,s,i)}Ho(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+ei}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}jo(e,n){const r=QC[e];return`${this.Ko}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JC{constructor(e){this.Zo=e.Zo,this.Xo=e.Xo}e_(e){this.t_=e}n_(e){this.r_=e}i_(e){this.s_=e}onMessage(e){this.o_=e}close(){this.Xo()}send(e){this.Zo(e)}__(){this.t_()}a_(){this.r_()}u_(e){this.s_(e)}c_(e){this.o_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wt="WebChannelConnection";class XC extends YC{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=Tu();return new Promise((l,c)=>{const u=new py;u.setWithCredentials(!0),u.listenOnce(gy.COMPLETE,()=>{try{switch(u.getLastErrorCode()){case ya.NO_ERROR:const f=u.getResponseJson();Z(wt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),l(f);break;case ya.TIMEOUT:Z(wt,`RPC '${e}' ${o} timed out`),c(new G(V.DEADLINE_EXCEEDED,"Request time out"));break;case ya.HTTP_ERROR:const g=u.getStatus();if(Z(wt,`RPC '${e}' ${o} failed with status:`,g,"response text:",u.getResponseText()),g>0){let _=u.getResponseJson();Array.isArray(_)&&(_=_[0]);const S=_==null?void 0:_.error;if(S&&S.status&&S.message){const k=function(U){const D=U.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(D)>=0?D:V.UNKNOWN}(S.status);c(new G(k,S.message))}else c(new G(V.UNKNOWN,"Server responded with status "+u.getStatus()))}else c(new G(V.UNAVAILABLE,"Connection failed."));break;default:ce(9055,{l_:e,streamId:o,h_:u.getLastErrorCode(),P_:u.getLastError()})}}finally{Z(wt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);Z(wt,`RPC '${e}' ${o} sending request:`,s),u.send(n,"POST",h,r,15)})}T_(e,n,r){const s=Tu(),i=[this.Ko,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=yy(),l=_y(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Ho(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const h=i.join("");Z(wt,`Creating RPC '${e}' stream ${s}: ${h}`,c);const f=o.createWebChannel(h,c);let g=!1,_=!1;const S=new JC({Zo:C=>{_?Z(wt,`Not sending because RPC '${e}' stream ${s} is closed:`,C):(g||(Z(wt,`Opening RPC '${e}' stream ${s} transport.`),f.open(),g=!0),Z(wt,`RPC '${e}' stream ${s} sending:`,C),f.send(C))},Xo:()=>f.close()}),k=(C,U,D)=>{C.listen(U,M=>{try{D(M)}catch(j){setTimeout(()=>{throw j},0)}})};return k(f,Si.EventType.OPEN,()=>{_||(Z(wt,`RPC '${e}' stream ${s} transport opened.`),S.__())}),k(f,Si.EventType.CLOSE,()=>{_||(_=!0,Z(wt,`RPC '${e}' stream ${s} transport closed`),S.u_())}),k(f,Si.EventType.ERROR,C=>{_||(_=!0,Hs(wt,`RPC '${e}' stream ${s} transport errored. Name:`,C.name,"Message:",C.message),S.u_(new G(V.UNAVAILABLE,"The operation could not be completed")))}),k(f,Si.EventType.MESSAGE,C=>{var U;if(!_){const D=C.data[0];Re(!!D,16349);const M=D,j=(M==null?void 0:M.error)||((U=M[0])===null||U===void 0?void 0:U.error);if(j){Z(wt,`RPC '${e}' stream ${s} received error:`,j);const ee=j.status;let ie=function(y){const T=Je[y];if(T!==void 0)return Xy(T)}(ee),b=j.message;ie===void 0&&(ie=V.INTERNAL,b="Unknown error status: "+ee+" with message "+j.message),_=!0,S.u_(new G(ie,b)),f.close()}else Z(wt,`RPC '${e}' stream ${s} received:`,D),S.c_(D)}}),k(l,my.STAT_EVENT,C=>{C.stat===uu.PROXY?Z(wt,`RPC '${e}' stream ${s} detected buffering proxy`):C.stat===uu.NOPROXY&&Z(wt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{S.a_()},0),S}}function Vc(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nl(t){return new nC(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fv{constructor(e,n,r=1e3,s=1.5,i=6e4){this.xi=e,this.timerId=n,this.I_=r,this.E_=s,this.d_=i,this.A_=0,this.R_=null,this.V_=Date.now(),this.reset()}reset(){this.A_=0}m_(){this.A_=this.d_}f_(e){this.cancel();const n=Math.floor(this.A_+this.g_()),r=Math.max(0,Date.now()-this.V_),s=Math.max(0,n-r);s>0&&Z("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.A_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.R_=this.xi.enqueueAfterDelay(this.timerId,s,()=>(this.V_=Date.now(),e())),this.A_*=this.E_,this.A_<this.I_&&(this.A_=this.I_),this.A_>this.d_&&(this.A_=this.d_)}p_(){this.R_!==null&&(this.R_.skipDelay(),this.R_=null)}cancel(){this.R_!==null&&(this.R_.cancel(),this.R_=null)}g_(){return(Math.random()-.5)*this.A_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dg="PersistentStream";class pv{constructor(e,n,r,s,i,o,l,c){this.xi=e,this.y_=r,this.w_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=c,this.state=0,this.S_=0,this.b_=null,this.D_=null,this.stream=null,this.v_=0,this.C_=new fv(e,n)}F_(){return this.state===1||this.state===5||this.M_()}M_(){return this.state===2||this.state===3}start(){this.v_=0,this.state!==4?this.auth():this.x_()}async stop(){this.F_()&&await this.close(0)}O_(){this.state=0,this.C_.reset()}N_(){this.M_()&&this.b_===null&&(this.b_=this.xi.enqueueAfterDelay(this.y_,6e4,()=>this.B_()))}L_(e){this.k_(),this.stream.send(e)}async B_(){if(this.M_())return this.close(0)}k_(){this.b_&&(this.b_.cancel(),this.b_=null)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}async close(e,n){this.k_(),this.q_(),this.C_.cancel(),this.S_++,e!==4?this.C_.reset():n&&n.code===V.RESOURCE_EXHAUSTED?(Qn(n.toString()),Qn("Using maximum backoff delay to prevent overloading the backend."),this.C_.m_()):n&&n.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Q_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.i_(n)}Q_(){}auth(){this.state=1;const e=this.U_(this.S_),n=this.S_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.S_===n&&this.K_(r,s)},r=>{e(()=>{const s=new G(V.UNKNOWN,"Fetching auth token failed: "+r.message);return this.W_(s)})})}K_(e,n){const r=this.U_(this.S_);this.stream=this.G_(e,n),this.stream.e_(()=>{r(()=>this.listener.e_())}),this.stream.n_(()=>{r(()=>(this.state=2,this.D_=this.xi.enqueueAfterDelay(this.w_,1e4,()=>(this.M_()&&(this.state=3),Promise.resolve())),this.listener.n_()))}),this.stream.i_(s=>{r(()=>this.W_(s))}),this.stream.onMessage(s=>{r(()=>++this.v_==1?this.z_(s):this.onNext(s))})}x_(){this.state=5,this.C_.f_(async()=>{this.state=0,this.start()})}W_(e){return Z(dg,`close with error: ${e}`),this.stream=null,this.close(4,e)}U_(e){return n=>{this.xi.enqueueAndForget(()=>this.S_===e?n():(Z(dg,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class ZC extends pv{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}G_(e,n){return this.connection.T_("Listen",e,n)}z_(e){return this.onNext(e)}onNext(e){this.C_.reset();const n=iC(this.serializer,e),r=function(i){if(!("targetChange"in i))return fe.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?fe.min():o.readTime?Sn(o.readTime):fe.min()}(e);return this.listener.j_(n,r)}H_(e){const n={};n.database=wu(this.serializer),n.addTarget=function(i,o){let l;const c=o.target;if(l=gu(c)?{documents:lC(i,c)}:{query:iv(i,c).gt},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=tv(i,o.resumeToken);const u=_u(i,o.expectedCount);u!==null&&(l.expectedCount=u)}else if(o.snapshotVersion.compareTo(fe.min())>0){l.readTime=Ya(i,o.snapshotVersion.toTimestamp());const u=_u(i,o.expectedCount);u!==null&&(l.expectedCount=u)}return l}(this.serializer,e);const r=hC(this.serializer,e);r&&(n.labels=r),this.L_(n)}J_(e){const n={};n.database=wu(this.serializer),n.removeTarget=e,this.L_(n)}}class eP extends pv{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get Y_(){return this.v_>0}start(){this.lastStreamToken=void 0,super.start()}Q_(){this.Y_&&this.Z_([])}G_(e,n){return this.connection.T_("Write",e,n)}z_(e){return Re(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Re(!e.writeResults||e.writeResults.length===0,55816),this.listener.X_()}onNext(e){Re(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.C_.reset();const n=aC(e.writeResults,e.commitTime),r=Sn(e.commitTime);return this.listener.ea(r,n)}ta(){const e={};e.database=wu(this.serializer),this.L_(e)}Z_(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>oC(this.serializer,r))};this.L_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tP{}class nP extends tP{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.na=!1}ra(){if(this.na)throw new G(V.FAILED_PRECONDITION,"The client has already been terminated.")}zo(e,n,r,s){return this.ra(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.zo(e,yu(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new G(V.UNKNOWN,i.toString())})}Yo(e,n,r,s,i){return this.ra(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,l])=>this.connection.Yo(e,yu(n,r),s,o,l,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new G(V.UNKNOWN,o.toString())})}terminate(){this.na=!0,this.connection.terminate()}}class rP{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.ia=0,this.sa=null,this.oa=!0}_a(){this.ia===0&&(this.aa("Unknown"),this.sa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.sa=null,this.ua("Backend didn't respond within 10 seconds."),this.aa("Offline"),Promise.resolve())))}ca(e){this.state==="Online"?this.aa("Unknown"):(this.ia++,this.ia>=1&&(this.la(),this.ua(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.aa("Offline")))}set(e){this.la(),this.ia=0,e==="Online"&&(this.oa=!1),this.aa(e)}aa(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ua(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.oa?(Qn(n),this.oa=!1):Z("OnlineStateTracker",n)}la(){this.sa!==null&&(this.sa.cancel(),this.sa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ds="RemoteStore";class sP{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.ha=[],this.Pa=new Map,this.Ta=new Set,this.Ia=[],this.Ea=i,this.Ea.No(o=>{r.enqueueAndForget(async()=>{vs(this)&&(Z(ds,"Restarting streams for network reachability change."),await async function(c){const u=de(c);u.Ta.add(4),await Ro(u),u.da.set("Unknown"),u.Ta.delete(4),await Ll(u)}(this))})}),this.da=new rP(r,s)}}async function Ll(t){if(vs(t))for(const e of t.Ia)await e(!0)}async function Ro(t){for(const e of t.Ia)await e(!1)}function gv(t,e){const n=de(t);n.Pa.has(e.targetId)||(n.Pa.set(e.targetId,e),Ch(n)?Sh(n):ri(n).M_()&&Rh(n,e))}function bh(t,e){const n=de(t),r=ri(n);n.Pa.delete(e),r.M_()&&mv(n,e),n.Pa.size===0&&(r.M_()?r.N_():vs(n)&&n.da.set("Unknown"))}function Rh(t,e){if(t.Aa.Ke(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(fe.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}ri(t).H_(e)}function mv(t,e){t.Aa.Ke(e),ri(t).J_(e)}function Sh(t){t.Aa=new XS({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),Rt:e=>t.Pa.get(e)||null,Pt:()=>t.datastore.serializer.databaseId}),ri(t).start(),t.da._a()}function Ch(t){return vs(t)&&!ri(t).F_()&&t.Pa.size>0}function vs(t){return de(t).Ta.size===0}function _v(t){t.Aa=void 0}async function iP(t){t.da.set("Online")}async function oP(t){t.Pa.forEach((e,n)=>{Rh(t,e)})}async function aP(t,e){_v(t),Ch(t)?(t.da.ca(e),Sh(t)):t.da.set("Unknown")}async function lP(t,e,n){if(t.da.set("Online"),e instanceof ev&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const l of i.targetIds)s.Pa.has(l)&&(await s.remoteSyncer.rejectListen(l,o),s.Pa.delete(l),s.Aa.removeTarget(l))}(t,e)}catch(r){Z(ds,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Xa(t,r)}else if(e instanceof Ta?t.Aa.Xe(e):e instanceof Zy?t.Aa.ot(e):t.Aa.nt(e),!n.isEqual(fe.min()))try{const r=await dv(t.localStore);n.compareTo(r)>=0&&await function(i,o){const l=i.Aa.It(o);return l.targetChanges.forEach((c,u)=>{if(c.resumeToken.approximateByteSize()>0){const h=i.Pa.get(u);h&&i.Pa.set(u,h.withResumeToken(c.resumeToken,o))}}),l.targetMismatches.forEach((c,u)=>{const h=i.Pa.get(c);if(!h)return;i.Pa.set(c,h.withResumeToken(gt.EMPTY_BYTE_STRING,h.snapshotVersion)),mv(i,c);const f=new Er(h.target,c,u,h.sequenceNumber);Rh(i,f)}),i.remoteSyncer.applyRemoteEvent(l)}(t,n)}catch(r){Z(ds,"Failed to raise snapshot:",r),await Xa(t,r)}}async function Xa(t,e,n){if(!ni(e))throw e;t.Ta.add(1),await Ro(t),t.da.set("Offline"),n||(n=()=>dv(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{Z(ds,"Retrying IndexedDB access"),await n(),t.Ta.delete(1),await Ll(t)})}function yv(t,e){return e().catch(n=>Xa(t,n,e))}async function Ml(t){const e=de(t),n=Lr(e);let r=e.ha.length>0?e.ha[e.ha.length-1].batchId:uh;for(;cP(e);)try{const s=await HC(e.localStore,r);if(s===null){e.ha.length===0&&n.N_();break}r=s.batchId,uP(e,s)}catch(s){await Xa(e,s)}vv(e)&&wv(e)}function cP(t){return vs(t)&&t.ha.length<10}function uP(t,e){t.ha.push(e);const n=Lr(t);n.M_()&&n.Y_&&n.Z_(e.mutations)}function vv(t){return vs(t)&&!Lr(t).F_()&&t.ha.length>0}function wv(t){Lr(t).start()}async function hP(t){Lr(t).ta()}async function dP(t){const e=Lr(t);for(const n of t.ha)e.Z_(n.mutations)}async function fP(t,e,n){const r=t.ha.shift(),s=yh.from(r,e,n);await yv(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await Ml(t)}async function pP(t,e){e&&Lr(t).Y_&&await async function(r,s){if(function(o){return YS(o)&&o!==V.ABORTED}(s.code)){const i=r.ha.shift();Lr(r).O_(),await yv(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Ml(r)}}(t,e),vv(t)&&wv(t)}async function fg(t,e){const n=de(t);n.asyncQueue.verifyOperationInProgress(),Z(ds,"RemoteStore received new credentials");const r=vs(n);n.Ta.add(3),await Ro(n),r&&n.da.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ta.delete(3),await Ll(n)}async function gP(t,e){const n=de(t);e?(n.Ta.delete(2),await Ll(n)):e||(n.Ta.add(2),await Ro(n),n.da.set("Unknown"))}function ri(t){return t.Ra||(t.Ra=function(n,r,s){const i=de(n);return i.ra(),new ZC(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{e_:iP.bind(null,t),n_:oP.bind(null,t),i_:aP.bind(null,t),j_:lP.bind(null,t)}),t.Ia.push(async e=>{e?(t.Ra.O_(),Ch(t)?Sh(t):t.da.set("Unknown")):(await t.Ra.stop(),_v(t))})),t.Ra}function Lr(t){return t.Va||(t.Va=function(n,r,s){const i=de(n);return i.ra(),new eP(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{e_:()=>Promise.resolve(),n_:hP.bind(null,t),i_:pP.bind(null,t),X_:dP.bind(null,t),ea:fP.bind(null,t)}),t.Ia.push(async e=>{e?(t.Va.O_(),await Ml(t)):(await t.Va.stop(),t.ha.length>0&&(Z(ds,`Stopping write stream with ${t.ha.length} pending writes`),t.ha=[]))})),t.Va}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ph{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new bn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,l=new Ph(e,n,o,s,i);return l.start(r),l}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new G(V.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function kh(t,e){if(Qn("AsyncQueue",`${e}: ${t}`),ni(t))return new G(V.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bs{static emptySet(e){return new Bs(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||re.comparator(n.key,r.key):(n,r)=>re.comparator(n.key,r.key),this.keyedMap=Ci(),this.sortedSet=new qe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Bs)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new Bs;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pg{constructor(){this.ma=new qe(re.comparator)}track(e){const n=e.doc.key,r=this.ma.get(n);r?e.type!==0&&r.type===3?this.ma=this.ma.insert(n,e):e.type===3&&r.type!==1?this.ma=this.ma.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ma=this.ma.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ma=this.ma.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ma=this.ma.remove(n):e.type===1&&r.type===2?this.ma=this.ma.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ma=this.ma.insert(n,{type:2,doc:e.doc}):ce(63341,{Vt:e,fa:r}):this.ma=this.ma.insert(n,e)}ga(){const e=[];return this.ma.inorderTraversal((n,r)=>{e.push(r)}),e}}class Ys{constructor(e,n,r,s,i,o,l,c,u){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=c,this.hasCachedResults=u}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(l=>{o.push({type:0,doc:l})}),new Ys(e,n,Bs.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&kl(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mP{constructor(){this.pa=void 0,this.ya=[]}wa(){return this.ya.some(e=>e.Sa())}}class _P{constructor(){this.queries=gg(),this.onlineState="Unknown",this.ba=new Set}terminate(){(function(n,r){const s=de(n),i=s.queries;s.queries=gg(),i.forEach((o,l)=>{for(const c of l.ya)c.onError(r)})})(this,new G(V.ABORTED,"Firestore shutting down"))}}function gg(){return new ys(t=>By(t),kl)}async function Ev(t,e){const n=de(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.wa()&&e.Sa()&&(r=2):(i=new mP,r=e.Sa()?0:1);try{switch(r){case 0:i.pa=await n.onListen(s,!0);break;case 1:i.pa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const l=kh(o,`Initialization of query '${ks(e.query)}' failed`);return void e.onError(l)}n.queries.set(s,i),i.ya.push(e),e.Da(n.onlineState),i.pa&&e.va(i.pa)&&xh(n)}async function Tv(t,e){const n=de(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.ya.indexOf(e);o>=0&&(i.ya.splice(o,1),i.ya.length===0?s=e.Sa()?0:1:!i.wa()&&e.Sa()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function yP(t,e){const n=de(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const l of o.ya)l.va(s)&&(r=!0);o.pa=s}}r&&xh(n)}function vP(t,e,n){const r=de(t),s=r.queries.get(e);if(s)for(const i of s.ya)i.onError(n);r.queries.delete(e)}function xh(t){t.ba.forEach(e=>{e.next()})}var Iu,mg;(mg=Iu||(Iu={})).Ca="default",mg.Cache="cache";class Iv{constructor(e,n,r){this.query=e,this.Fa=n,this.Ma=!1,this.xa=null,this.onlineState="Unknown",this.options=r||{}}va(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Ys(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Ma?this.Oa(e)&&(this.Fa.next(e),n=!0):this.Na(e,this.onlineState)&&(this.Ba(e),n=!0),this.xa=e,n}onError(e){this.Fa.error(e)}Da(e){this.onlineState=e;let n=!1;return this.xa&&!this.Ma&&this.Na(this.xa,e)&&(this.Ba(this.xa),n=!0),n}Na(e,n){if(!e.fromCache||!this.Sa())return!0;const r=n!=="Offline";return(!this.options.La||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Oa(e){if(e.docChanges.length>0)return!0;const n=this.xa&&this.xa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}Ba(e){e=Ys.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Ma=!0,this.Fa.next(e)}Sa(){return this.options.source!==Iu.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Av{constructor(e){this.key=e}}class bv{constructor(e){this.key=e}}class wP{constructor(e,n){this.query=e,this.Ga=n,this.za=null,this.hasCachedResults=!1,this.current=!1,this.ja=ve(),this.mutatedKeys=ve(),this.Ha=$y(e),this.Ja=new Bs(this.Ha)}get Ya(){return this.Ga}Za(e,n){const r=n?n.Xa:new pg,s=n?n.Ja:this.Ja;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,l=!1;const c=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,u=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const g=s.get(h),_=xl(this.query,f)?f:null,S=!!g&&this.mutatedKeys.has(g.key),k=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations);let C=!1;g&&_?g.data.isEqual(_.data)?S!==k&&(r.track({type:3,doc:_}),C=!0):this.eu(g,_)||(r.track({type:2,doc:_}),C=!0,(c&&this.Ha(_,c)>0||u&&this.Ha(_,u)<0)&&(l=!0)):!g&&_?(r.track({type:0,doc:_}),C=!0):g&&!_&&(r.track({type:1,doc:g}),C=!0,(c||u)&&(l=!0)),C&&(_?(o=o.add(_),i=k?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{Ja:o,Xa:r,Cs:l,mutatedKeys:i}}eu(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.Ja;this.Ja=e.Ja,this.mutatedKeys=e.mutatedKeys;const o=e.Xa.ga();o.sort((h,f)=>function(_,S){const k=C=>{switch(C){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ce(20277,{Vt:C})}};return k(_)-k(S)}(h.type,f.type)||this.Ha(h.doc,f.doc)),this.tu(r),s=s!=null&&s;const l=n&&!s?this.nu():[],c=this.ja.size===0&&this.current&&!s?1:0,u=c!==this.za;return this.za=c,o.length!==0||u?{snapshot:new Ys(this.query,e.Ja,i,o,e.mutatedKeys,c===0,u,!1,!!r&&r.resumeToken.approximateByteSize()>0),ru:l}:{ru:l}}Da(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ja:this.Ja,Xa:new pg,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{ru:[]}}iu(e){return!this.Ga.has(e)&&!!this.Ja.has(e)&&!this.Ja.get(e).hasLocalMutations}tu(e){e&&(e.addedDocuments.forEach(n=>this.Ga=this.Ga.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ga=this.Ga.delete(n)),this.current=e.current)}nu(){if(!this.current)return[];const e=this.ja;this.ja=ve(),this.Ja.forEach(r=>{this.iu(r.key)&&(this.ja=this.ja.add(r.key))});const n=[];return e.forEach(r=>{this.ja.has(r)||n.push(new bv(r))}),this.ja.forEach(r=>{e.has(r)||n.push(new Av(r))}),n}su(e){this.Ga=e.$s,this.ja=ve();const n=this.Za(e.documents);return this.applyChanges(n,!0)}ou(){return Ys.fromInitialDocuments(this.query,this.Ja,this.mutatedKeys,this.za===0,this.hasCachedResults)}}const Oh="SyncEngine";class EP{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class TP{constructor(e){this.key=e,this._u=!1}}class IP{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.au={},this.uu=new ys(l=>By(l),kl),this.cu=new Map,this.lu=new Set,this.hu=new qe(re.comparator),this.Pu=new Map,this.Tu=new Eh,this.Iu={},this.Eu=new Map,this.du=Qs.lr(),this.onlineState="Unknown",this.Au=void 0}get isPrimaryClient(){return this.Au===!0}}async function AP(t,e,n=!0){const r=xv(t);let s;const i=r.uu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.ou()):s=await Rv(r,e,n,!0),s}async function bP(t,e){const n=xv(t);await Rv(n,e,!0,!1)}async function Rv(t,e,n,r){const s=await zC(t.localStore,Rn(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let l;return r&&(l=await RP(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&gv(t.remoteStore,s),l}async function RP(t,e,n,r,s){t.Ru=(f,g,_)=>async function(k,C,U,D){let M=C.view.Za(U);M.Cs&&(M=await lg(k.localStore,C.query,!1).then(({documents:b})=>C.view.Za(b,M)));const j=D&&D.targetChanges.get(C.targetId),ee=D&&D.targetMismatches.get(C.targetId)!=null,ie=C.view.applyChanges(M,k.isPrimaryClient,j,ee);return yg(k,C.targetId,ie.ru),ie.snapshot}(t,f,g,_);const i=await lg(t.localStore,e,!0),o=new wP(e,i.$s),l=o.Za(i.documents),c=bo.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),u=o.applyChanges(l,t.isPrimaryClient,c);yg(t,n,u.ru);const h=new EP(e,n,o);return t.uu.set(e,h),t.cu.has(n)?t.cu.get(n).push(e):t.cu.set(n,[e]),u.snapshot}async function SP(t,e,n){const r=de(t),s=r.uu.get(e),i=r.cu.get(s.targetId);if(i.length>1)return r.cu.set(s.targetId,i.filter(o=>!kl(o,e))),void r.uu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Eu(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&bh(r.remoteStore,s.targetId),Au(r,s.targetId)}).catch(ti)):(Au(r,s.targetId),await Eu(r.localStore,s.targetId,!0))}async function CP(t,e){const n=de(t),r=n.uu.get(e),s=n.cu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),bh(n.remoteStore,r.targetId))}async function PP(t,e,n){const r=LP(t);try{const s=await function(o,l){const c=de(o),u=Ze.now(),h=l.reduce((_,S)=>_.add(S.key),ve());let f,g;return c.persistence.runTransaction("Locally write mutations","readwrite",_=>{let S=Yn(),k=ve();return c.Bs.getEntries(_,h).next(C=>{S=C,S.forEach((U,D)=>{D.isValidDocument()||(k=k.add(U))})}).next(()=>c.localDocuments.getOverlayedDocuments(_,S)).next(C=>{f=C;const U=[];for(const D of l){const M=HS(D,f.get(D.key).overlayedDocument);M!=null&&U.push(new $r(D.key,M,Oy(M.value.mapValue),nn.exists(!0)))}return c.mutationQueue.addMutationBatch(_,u,U,l)}).next(C=>{g=C;const U=C.applyToLocalDocumentSet(f,k);return c.documentOverlayCache.saveOverlays(_,C.batchId,U)})}).then(()=>({batchId:g.batchId,changes:qy(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,l,c){let u=o.Iu[o.currentUser.toKey()];u||(u=new qe(me)),u=u.insert(l,c),o.Iu[o.currentUser.toKey()]=u}(r,s.batchId,n),await So(r,s.changes),await Ml(r.remoteStore)}catch(s){const i=kh(s,"Failed to persist write");n.reject(i)}}async function Sv(t,e){const n=de(t);try{const r=await jC(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Pu.get(i);o&&(Re(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o._u=!0:s.modifiedDocuments.size>0?Re(o._u,14607):s.removedDocuments.size>0&&(Re(o._u,42227),o._u=!1))}),await So(n,r,e)}catch(r){await ti(r)}}function _g(t,e,n){const r=de(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.uu.forEach((i,o)=>{const l=o.view.Da(e);l.snapshot&&s.push(l.snapshot)}),function(o,l){const c=de(o);c.onlineState=l;let u=!1;c.queries.forEach((h,f)=>{for(const g of f.ya)g.Da(l)&&(u=!0)}),u&&xh(c)}(r.eventManager,e),s.length&&r.au.j_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function kP(t,e,n){const r=de(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Pu.get(e),i=s&&s.key;if(i){let o=new qe(re.comparator);o=o.insert(i,bt.newNoDocument(i,fe.min()));const l=ve().add(i),c=new Vl(fe.min(),new Map,new qe(me),o,l);await Sv(r,c),r.hu=r.hu.remove(i),r.Pu.delete(e),Dh(r)}else await Eu(r.localStore,e,!1).then(()=>Au(r,e,n)).catch(ti)}async function xP(t,e){const n=de(t),r=e.batch.batchId;try{const s=await $C(n.localStore,e);Pv(n,r,null),Cv(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await So(n,s)}catch(s){await ti(s)}}async function OP(t,e,n){const r=de(t);try{const s=await function(o,l){const c=de(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",u=>{let h;return c.mutationQueue.lookupMutationBatch(u,l).next(f=>(Re(f!==null,37113),h=f.keys(),c.mutationQueue.removeMutationBatch(u,f))).next(()=>c.mutationQueue.performConsistencyCheck(u)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(u,h,l)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,h)).next(()=>c.localDocuments.getDocuments(u,h))})}(r.localStore,e);Pv(r,e,n),Cv(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await So(r,s)}catch(s){await ti(s)}}function Cv(t,e){(t.Eu.get(e)||[]).forEach(n=>{n.resolve()}),t.Eu.delete(e)}function Pv(t,e,n){const r=de(t);let s=r.Iu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Iu[r.currentUser.toKey()]=s}}function Au(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.cu.get(e))t.uu.delete(r),n&&t.au.Vu(r,n);t.cu.delete(e),t.isPrimaryClient&&t.Tu.Hr(e).forEach(r=>{t.Tu.containsKey(r)||kv(t,r)})}function kv(t,e){t.lu.delete(e.path.canonicalString());const n=t.hu.get(e);n!==null&&(bh(t.remoteStore,n),t.hu=t.hu.remove(e),t.Pu.delete(n),Dh(t))}function yg(t,e,n){for(const r of n)r instanceof Av?(t.Tu.addReference(r.key,e),DP(t,r)):r instanceof bv?(Z(Oh,"Document no longer in limbo: "+r.key),t.Tu.removeReference(r.key,e),t.Tu.containsKey(r.key)||kv(t,r.key)):ce(19791,{mu:r})}function DP(t,e){const n=e.key,r=n.path.canonicalString();t.hu.get(n)||t.lu.has(r)||(Z(Oh,"New document in limbo: "+n),t.lu.add(r),Dh(t))}function Dh(t){for(;t.lu.size>0&&t.hu.size<t.maxConcurrentLimboResolutions;){const e=t.lu.values().next().value;t.lu.delete(e);const n=new re(Fe.fromString(e)),r=t.du.next();t.Pu.set(r,new TP(n)),t.hu=t.hu.insert(n,r),gv(t.remoteStore,new Er(Rn(ph(n.path)),r,"TargetPurposeLimboResolution",Rl.le))}}async function So(t,e,n){const r=de(t),s=[],i=[],o=[];r.uu.isEmpty()||(r.uu.forEach((l,c)=>{o.push(r.Ru(c,e,n).then(u=>{var h;if((u||n)&&r.isPrimaryClient){const f=u?!u.fromCache:(h=n==null?void 0:n.targetChanges.get(c.targetId))===null||h===void 0?void 0:h.current;r.sharedClientState.updateQueryState(c.targetId,f?"current":"not-current")}if(u){s.push(u);const f=Ih.Rs(c.targetId,u);i.push(f)}}))}),await Promise.all(o),r.au.j_(s),await async function(c,u){const h=de(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>B.forEach(u,g=>B.forEach(g.ds,_=>h.persistence.referenceDelegate.addReference(f,g.targetId,_)).next(()=>B.forEach(g.As,_=>h.persistence.referenceDelegate.removeReference(f,g.targetId,_)))))}catch(f){if(!ni(f))throw f;Z(Ah,"Failed to update sequence numbers: "+f)}for(const f of u){const g=f.targetId;if(!f.fromCache){const _=h.xs.get(g),S=_.snapshotVersion,k=_.withLastLimboFreeSnapshotVersion(S);h.xs=h.xs.insert(g,k)}}}(r.localStore,i))}async function VP(t,e){const n=de(t);if(!n.currentUser.isEqual(e)){Z(Oh,"User change. New user:",e.toKey());const r=await hv(n.localStore,e);n.currentUser=e,function(i,o){i.Eu.forEach(l=>{l.forEach(c=>{c.reject(new G(V.CANCELLED,o))})}),i.Eu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await So(n,r.ks)}}function NP(t,e){const n=de(t),r=n.Pu.get(e);if(r&&r._u)return ve().add(r.key);{let s=ve();const i=n.cu.get(e);if(!i)return s;for(const o of i){const l=n.uu.get(o);s=s.unionWith(l.view.Ya)}return s}}function xv(t){const e=de(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=Sv.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=NP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=kP.bind(null,e),e.au.j_=yP.bind(null,e.eventManager),e.au.Vu=vP.bind(null,e.eventManager),e}function LP(t){const e=de(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=xP.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=OP.bind(null,e),e}class Za{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Nl(e.databaseInfo.databaseId),this.sharedClientState=this.pu(e),this.persistence=this.yu(e),await this.persistence.start(),this.localStore=this.wu(e),this.gcScheduler=this.Su(e,this.localStore),this.indexBackfillerScheduler=this.bu(e,this.localStore)}Su(e,n){return null}bu(e,n){return null}wu(e){return BC(this.persistence,new MC,e.initialUser,this.serializer)}yu(e){return new uv(Th.fi,this.serializer)}pu(e){return new KC}async terminate(){var e,n;(e=this.gcScheduler)===null||e===void 0||e.stop(),(n=this.indexBackfillerScheduler)===null||n===void 0||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Za.provider={build:()=>new Za};class MP extends Za{constructor(e){super(),this.cacheSizeBytes=e}Su(e,n){Re(this.persistence.referenceDelegate instanceof Ja,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new TC(r,e.asyncQueue,n)}yu(e){const n=this.cacheSizeBytes!==void 0?Mt.withCacheSize(this.cacheSizeBytes):Mt.DEFAULT;return new uv(r=>Ja.fi(r,n),this.serializer)}}class bu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>_g(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=VP.bind(null,this.syncEngine),await gP(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new _P}()}createDatastore(e){const n=Nl(e.databaseInfo.databaseId),r=function(i){return new XC(i)}(e.databaseInfo);return function(i,o,l,c){return new nP(i,o,l,c)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,l){return new sP(r,s,i,o,l)}(this.localStore,this.datastore,e.asyncQueue,n=>_g(this.syncEngine,n,0),function(){return hg.C()?new hg:new GC}())}createSyncEngine(e,n){return function(s,i,o,l,c,u,h){const f=new IP(s,i,o,l,c,u);return h&&(f.Au=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=de(s);Z(ds,"RemoteStore shutting down."),i.Ta.add(5),await Ro(i),i.Ea.shutdown(),i.da.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(n=this.eventManager)===null||n===void 0||n.terminate()}}bu.provider={build:()=>new bu};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ov{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.vu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.vu(this.observer.error,e):Qn("Uncaught Error in snapshot listener:",e.toString()))}Cu(){this.muted=!0}vu(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mr="FirestoreClient";class UP{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=It.UNAUTHENTICATED,this.clientId=Ty.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{Z(Mr,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(Z(Mr,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new bn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=kh(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Nc(t,e){t.asyncQueue.verifyOperationInProgress(),Z(Mr,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await hv(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function vg(t,e){t.asyncQueue.verifyOperationInProgress();const n=await FP(t);Z(Mr,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>fg(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>fg(e.remoteStore,s)),t._onlineComponents=e}async function FP(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){Z(Mr,"Using user provided OfflineComponentProvider");try{await Nc(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===V.FAILED_PRECONDITION||s.code===V.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;Hs("Error using user provided cache. Falling back to memory cache: "+n),await Nc(t,new Za)}}else Z(Mr,"Using default OfflineComponentProvider"),await Nc(t,new MP(void 0));return t._offlineComponents}async function Vh(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(Z(Mr,"Using user provided OnlineComponentProvider"),await vg(t,t._uninitializedComponentsProvider._online)):(Z(Mr,"Using default OnlineComponentProvider"),await vg(t,new bu))),t._onlineComponents}function BP(t){return Vh(t).then(e=>e.syncEngine)}function $P(t){return Vh(t).then(e=>e.datastore)}async function Dv(t){const e=await Vh(t),n=e.eventManager;return n.onListen=AP.bind(null,e.syncEngine),n.onUnlisten=SP.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=bP.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=CP.bind(null,e.syncEngine),n}function jP(t,e,n={}){const r=new bn;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,l,c,u){const h=new Ov({next:g=>{h.Cu(),o.enqueueAndForget(()=>Tv(i,f));const _=g.docs.has(l);!_&&g.fromCache?u.reject(new G(V.UNAVAILABLE,"Failed to get document because the client is offline.")):_&&g.fromCache&&c&&c.source==="server"?u.reject(new G(V.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):u.resolve(g)},error:g=>u.reject(g)}),f=new Iv(ph(l.path),h,{includeMetadataChanges:!0,La:!0});return Ev(i,f)}(await Dv(t),t.asyncQueue,e,n,r)),r.promise}function qP(t,e,n={}){const r=new bn;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,l,c,u){const h=new Ov({next:g=>{h.Cu(),o.enqueueAndForget(()=>Tv(i,f)),g.fromCache&&c.source==="server"?u.reject(new G(V.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):u.resolve(g)},error:g=>u.reject(g)}),f=new Iv(l,h,{includeMetadataChanges:!0,La:!0});return Ev(i,f)}(await Dv(t),t.asyncQueue,e,n,r)),r.promise}function HP(t,e,n){const r=new bn;return t.asyncQueue.enqueueAndForget(async()=>{try{const s=await $P(t);r.resolve(async function(o,l,c){var u;const h=de(o),{request:f,yt:g,parent:_}=cC(h.serializer,PS(l),c);h.connection.Uo||delete f.parent;const S=(await h.Yo("RunAggregationQuery",h.serializer.databaseId,_,f,1)).filter(C=>!!C.result);Re(S.length===1,64727);const k=(u=S[0].result)===null||u===void 0?void 0:u.aggregateFields;return Object.keys(k).reduce((C,U)=>(C[g[U]]=k[U],C),{})}(s,e,n))}catch(s){r.reject(s)}}),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vv(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wg=new Map;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nv(t,e,n){if(!n)throw new G(V.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function zP(t,e,n,r){if(e===!0&&r===!0)throw new G(V.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Eg(t){if(!re.isDocumentKey(t))throw new G(V.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Tg(t){if(re.isDocumentKey(t))throw new G(V.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function Ul(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ce(12329,{type:typeof t})}function sn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new G(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Ul(t);throw new G(V.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}function WP(t,e){if(e<=0)throw new G(V.INVALID_ARGUMENT,`Function ${t}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lv="firestore.googleapis.com",Ig=!0;class Ag{constructor(e){var n,r;if(e.host===void 0){if(e.ssl!==void 0)throw new G(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Lv,this.ssl=Ig}else this.host=e.host,this.ssl=(n=e.ssl)!==null&&n!==void 0?n:Ig;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=cv;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<wC)throw new G(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}zP("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Vv((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Fl{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ag({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new G(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new G(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ag(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new G1;switch(r.type){case"firstParty":return new X1(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new G(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=wg.get(n);r&&(Z("ComponentProvider","Removing Datastore"),wg.delete(n),r.terminate())}(this),Promise.resolve()}}function Mv(t,e,n,r={}){var s;t=sn(t,Fl);const i=Ur(e),o=t._getSettings(),l=Object.assign(Object.assign({},o),{emulatorOptions:t._getEmulatorOptions()}),c=`${e}:${n}`;i&&(wl(`https://${c}`),El("Firestore",!0)),o.host!==Lv&&o.host!==c&&Hs("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u=Object.assign(Object.assign({},o),{host:c,ssl:i,emulatorOptions:r});if(!as(u,l)&&(t._setSettings(u),r.mockUserToken)){let h,f;if(typeof r.mockUserToken=="string")h=r.mockUserToken,f=It.MOCK_USER;else{h=I_(r.mockUserToken,(s=t._app)===null||s===void 0?void 0:s.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new G(V.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");f=new It(g)}t._authCredentials=new Q1(new wy(h,f))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zn{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Zn(this.firestore,e,this._query)}}class Nt{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Sr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Nt(this.firestore,e,this._key)}}class Sr extends Zn{constructor(e,n,r){super(e,n,ph(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Nt(this.firestore,null,new re(e))}withConverter(e){return new Sr(this.firestore,e,this._path)}}function ur(t,e,...n){if(t=xe(t),Nv("collection","path",e),t instanceof Fl){const r=Fe.fromString(e,...n);return Tg(r),new Sr(t,null,r)}{if(!(t instanceof Nt||t instanceof Sr))throw new G(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Fe.fromString(e,...n));return Tg(r),new Sr(t.firestore,null,r)}}function Zr(t,e,...n){if(t=xe(t),arguments.length===1&&(e=Ty.newId()),Nv("doc","path",e),t instanceof Fl){const r=Fe.fromString(e,...n);return Eg(r),new Nt(t,null,new re(r))}{if(!(t instanceof Nt||t instanceof Sr))throw new G(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Fe.fromString(e,...n));return Eg(r),new Nt(t.firestore,t instanceof Sr?t.converter:null,new re(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bg="AsyncQueue";class Rg{constructor(e=Promise.resolve()){this.zu=[],this.ju=!1,this.Hu=[],this.Ju=null,this.Yu=!1,this.Zu=!1,this.Xu=[],this.C_=new fv(this,"async_queue_retry"),this.ec=()=>{const r=Vc();r&&Z(bg,"Visibility state changed to "+r.visibilityState),this.C_.p_()},this.tc=e;const n=Vc();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.ec)}get isShuttingDown(){return this.ju}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.nc(),this.rc(e)}enterRestrictedMode(e){if(!this.ju){this.ju=!0,this.Zu=e||!1;const n=Vc();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.ec)}}enqueue(e){if(this.nc(),this.ju)return new Promise(()=>{});const n=new bn;return this.rc(()=>this.ju&&this.Zu?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.zu.push(e),this.sc()))}async sc(){if(this.zu.length!==0){try{await this.zu[0](),this.zu.shift(),this.C_.reset()}catch(e){if(!ni(e))throw e;Z(bg,"Operation failed with retryable error: "+e)}this.zu.length>0&&this.C_.f_(()=>this.sc())}}rc(e){const n=this.tc.then(()=>(this.Yu=!0,e().catch(r=>{throw this.Ju=r,this.Yu=!1,Qn("INTERNAL UNHANDLED ERROR: ",Sg(r)),r}).then(r=>(this.Yu=!1,r))));return this.tc=n,n}enqueueAfterDelay(e,n,r){this.nc(),this.Xu.indexOf(e)>-1&&(n=0);const s=Ph.createAndSchedule(this,e,n,r,i=>this.oc(i));return this.Hu.push(s),s}nc(){this.Ju&&ce(47125,{_c:Sg(this.Ju)})}verifyOperationInProgress(){}async ac(){let e;do e=this.tc,await e;while(e!==this.tc)}uc(e){for(const n of this.Hu)if(n.timerId===e)return!0;return!1}cc(e){return this.ac().then(()=>{this.Hu.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.Hu)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.ac()})}lc(e){this.Xu.push(e)}oc(e){const n=this.Hu.indexOf(e);this.Hu.splice(n,1)}}function Sg(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}class jr extends Fl{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new Rg,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Rg(e),this._firestoreClient=void 0,await e}}}function KP(t,e){const n=typeof t=="object"?t:Tl(),r=typeof t=="string"?t:za,s=vo(n,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=Ju("firestore");i&&Mv(s,...i)}return s}function Bl(t){if(t._terminated)throw new G(V.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||GP(t),t._firestoreClient}function GP(t){var e,n,r;const s=t._freezeSettings(),i=function(l,c,u,h){return new pS(l,c,u,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,Vv(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,s);t._componentsProvider||!((n=s.localCache)===null||n===void 0)&&n._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(t._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),t._firestoreClient=new UP(t._authCredentials,t._appCheckCredentials,t._queue,i,t._componentsProvider&&function(l){const c=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(c),_online:c}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QP{constructor(e="count",n){this._internalFieldPath=n,this.type="AggregateField",this.aggregateType=e}}class YP{constructor(e,n,r){this._userDataWriter=n,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Js{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Js(gt.fromBase64String(e))}catch(n){throw new G(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Js(gt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $l{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new G(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new pt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jl{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nh{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new G(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new G(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return me(this._lat,e._lat)||me(this._long,e._long)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lh{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JP=/^__.*__$/;class XP{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new $r(e,this.data,this.fieldMask,n,this.fieldTransforms):new Ao(e,this.data,n,this.fieldTransforms)}}class Uv{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new $r(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function Fv(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ce(40011,{hc:t})}}class Mh{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Pc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get hc(){return this.settings.hc}Tc(e){return new Mh(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Ic(e){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(e),s=this.Tc({path:r,Ec:!1});return s.dc(e),s}Ac(e){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(e),s=this.Tc({path:r,Ec:!1});return s.Pc(),s}Rc(e){return this.Tc({path:void 0,Ec:!0})}Vc(e){return el(e,this.settings.methodName,this.settings.mc||!1,this.path,this.settings.fc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Pc(){if(this.path)for(let e=0;e<this.path.length;e++)this.dc(this.path.get(e))}dc(e){if(e.length===0)throw this.Vc("Document fields must not be empty");if(Fv(this.hc)&&JP.test(e))throw this.Vc('Document fields cannot begin and end with "__"')}}class ZP{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||Nl(e)}gc(e,n,r,s=!1){return new Mh({hc:e,methodName:n,fc:r,path:pt.emptyPath(),Ec:!1,mc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Co(t){const e=t._freezeSettings(),n=Nl(t._databaseId);return new ZP(t._databaseId,!!e.ignoreUndefinedProperties,n)}function Bv(t,e,n,r,s,i={}){const o=t.gc(i.merge||i.mergeFields?2:0,e,n,s);Fh("Data must be an object, but it was:",o,r);const l=jv(r,o);let c,u;if(i.merge)c=new zt(o.fieldMask),u=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const g=Ru(e,f,n);if(!o.contains(g))throw new G(V.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);Hv(h,g)||h.push(g)}c=new zt(h),u=o.fieldTransforms.filter(f=>c.covers(f.field))}else c=null,u=o.fieldTransforms;return new XP(new Ft(l),c,u)}class ql extends jl{_toFieldTransform(e){if(e.hc!==2)throw e.hc===1?e.Vc(`${this._methodName}() can only appear at the top level of your update data`):e.Vc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof ql}}class Uh extends jl{_toFieldTransform(e){return new BS(e.path,new co)}isEqual(e){return e instanceof Uh}}function ek(t,e,n,r){const s=t.gc(1,e,n);Fh("Data must be an object, but it was:",s,r);const i=[],o=Ft.empty();Br(r,(c,u)=>{const h=Bh(e,c,n);u=xe(u);const f=s.Ac(h);if(u instanceof ql)i.push(h);else{const g=Po(u,f);g!=null&&(i.push(h),o.set(h,g))}});const l=new zt(i);return new Uv(o,l,s.fieldTransforms)}function tk(t,e,n,r,s,i){const o=t.gc(1,e,n),l=[Ru(e,r,n)],c=[s];if(i.length%2!=0)throw new G(V.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)l.push(Ru(e,i[g])),c.push(i[g+1]);const u=[],h=Ft.empty();for(let g=l.length-1;g>=0;--g)if(!Hv(u,l[g])){const _=l[g];let S=c[g];S=xe(S);const k=o.Ac(_);if(S instanceof ql)u.push(_);else{const C=Po(S,k);C!=null&&(u.push(_),h.set(_,C))}}const f=new zt(u);return new Uv(h,f,o.fieldTransforms)}function $v(t,e,n,r=!1){return Po(n,t.gc(r?4:3,e))}function Po(t,e){if(qv(t=xe(t)))return Fh("Unsupported field value:",e,t),jv(t,e);if(t instanceof jl)return function(r,s){if(!Fv(s.hc))throw s.Vc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Vc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.Ec&&e.hc!==4)throw e.Vc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const l of r){let c=Po(l,s.Rc(o));c==null&&(c={nullValue:"NULL_VALUE"}),i.push(c),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=xe(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return MS(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Ze.fromDate(r);return{timestampValue:Ya(s.serializer,i)}}if(r instanceof Ze){const i=new Ze(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Ya(s.serializer,i)}}if(r instanceof Nh)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Js)return{bytesValue:tv(s.serializer,r._byteString)};if(r instanceof Nt){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Vc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:wh(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Lh)return function(o,l){return{mapValue:{fields:{[ky]:{stringValue:xy},[Wa]:{arrayValue:{values:o.toArray().map(u=>{if(typeof u!="number")throw l.Vc("VectorValues must only contain numeric values.");return mh(l.serializer,u)})}}}}}}(r,s);throw s.Vc(`Unsupported field value: ${Ul(r)}`)}(t,e)}function jv(t,e){const n={};return Ay(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Br(t,(r,s)=>{const i=Po(s,e.Ic(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function qv(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Ze||t instanceof Nh||t instanceof Js||t instanceof Nt||t instanceof jl||t instanceof Lh)}function Fh(t,e,n){if(!qv(n)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(n)){const r=Ul(n);throw r==="an object"?e.Vc(t+" a custom object"):e.Vc(t+" "+r)}}function Ru(t,e,n){if((e=xe(e))instanceof $l)return e._internalPath;if(typeof e=="string")return Bh(t,e);throw el("Field path arguments must be of type string or ",t,!1,void 0,n)}const nk=new RegExp("[~\\*/\\[\\]]");function Bh(t,e,n){if(e.search(nk)>=0)throw el(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new $l(...e.split("."))._internalPath}catch{throw el(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function el(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let l=`Function ${e}() called with invalid data`;n&&(l+=" (via `toFirestore()`)"),l+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${r}`),o&&(c+=` in document ${s}`),c+=")"),new G(V.INVALID_ARGUMENT,l+t+c)}function Hv(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $h{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Nt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new rk(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(Hl("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class rk extends $h{data(){return super.data()}}function Hl(t,e){return typeof e=="string"?Bh(t,e):e instanceof $l?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sk(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new G(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class jh{}class zl extends jh{}function Ln(t,e,...n){let r=[];e instanceof jh&&r.push(e),r=r.concat(n),function(i){const o=i.filter(c=>c instanceof qh).length,l=i.filter(c=>c instanceof Wl).length;if(o>1||o>0&&l>0)throw new G(V.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const s of r)t=s._apply(t);return t}class Wl extends zl{constructor(e,n,r){super(),this._field=e,this._op=n,this._value=r,this.type="where"}static _create(e,n,r){return new Wl(e,n,r)}_apply(e){const n=this._parse(e);return zv(e._query,n),new Zn(e.firestore,e.converter,mu(e._query,n))}_parse(e){const n=Co(e.firestore);return function(i,o,l,c,u,h,f){let g;if(u.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new G(V.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){Pg(f,h);const S=[];for(const k of f)S.push(Cg(c,i,k));g={arrayValue:{values:S}}}else g=Cg(c,i,f)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||Pg(f,h),g=$v(l,o,f,h==="in"||h==="not-in");return Xe.create(u,h,g)}(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}function lr(t,e,n){const r=e,s=Hl("where",t);return Wl._create(s,r,n)}class qh extends jh{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new qh(e,n)}_parse(e){const n=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return n.length===1?n[0]:fn.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:(function(s,i){let o=s;const l=i.getFlattenedFilters();for(const c of l)zv(o,c),o=mu(o,c)}(e._query,n),new Zn(e.firestore,e.converter,mu(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Hh extends zl{constructor(e,n){super(),this._field=e,this._direction=n,this.type="orderBy"}static _create(e,n){return new Hh(e,n)}_apply(e){const n=function(s,i,o){if(s.startAt!==null)throw new G(V.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new G(V.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new lo(i,o)}(e._query,this._field,this._direction);return new Zn(e.firestore,e.converter,function(s,i){const o=s.explicitOrderBy.concat([i]);return new _s(s.path,s.collectionGroup,o,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)}(e._query,n))}}function sa(t,e="asc"){const n=e,r=Hl("orderBy",t);return Hh._create(r,n)}class zh extends zl{constructor(e,n,r){super(),this.type=e,this._limit=n,this._limitType=r}static _create(e,n,r){return new zh(e,n,r)}_apply(e){return new Zn(e.firestore,e.converter,Ga(e._query,this._limit,this._limitType))}}function ia(t){return WP("limit",t),zh._create("limit",t,"F")}class Wh extends zl{constructor(e,n,r){super(),this.type=e,this._docOrFields=n,this._inclusive=r}static _create(e,n,r){return new Wh(e,n,r)}_apply(e){const n=ok(e,this.type,this._docOrFields,this._inclusive);return new Zn(e.firestore,e.converter,function(s,i){return new _s(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),s.limit,s.limitType,i,s.endAt)}(e._query,n))}}function ik(...t){return Wh._create("startAfter",t,!1)}function ok(t,e,n,r){if(n[0]=xe(n[0]),n[0]instanceof $h)return function(i,o,l,c,u){if(!c)throw new G(V.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${l}().`);const h=[];for(const f of Fs(i))if(f.field.isKeyField())h.push(Ka(o,c.key));else{const g=c.data.field(f.field);if(Cl(g))throw new G(V.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+f.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(g===null){const _=f.field.canonicalString();throw new G(V.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${_}' (used as the orderBy) does not exist.`)}h.push(g)}return new Gs(h,u)}(t._query,t.firestore._databaseId,e,n[0]._document,r);{const s=Co(t.firestore);return function(o,l,c,u,h,f){const g=o.explicitOrderBy;if(h.length>g.length)throw new G(V.INVALID_ARGUMENT,`Too many arguments provided to ${u}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const _=[];for(let S=0;S<h.length;S++){const k=h[S];if(g[S].field.isKeyField()){if(typeof k!="string")throw new G(V.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${u}(), but got a ${typeof k}`);if(!gh(o)&&k.indexOf("/")!==-1)throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${u}() must be a plain document ID, but '${k}' contains a slash.`);const C=o.path.child(Fe.fromString(k));if(!re.isDocumentKey(C))throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${u}() must result in a valid document path, but '${C}' is not because it contains an odd number of segments.`);const U=new re(C);_.push(Ka(l,U))}else{const C=$v(c,u,k);_.push(C)}}return new Gs(_,f)}(t._query,t.firestore._databaseId,s,e,n,r)}}function Cg(t,e,n){if(typeof(n=xe(n))=="string"){if(n==="")throw new G(V.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!gh(e)&&n.indexOf("/")!==-1)throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const r=e.path.child(Fe.fromString(n));if(!re.isDocumentKey(r))throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Ka(t,new re(r))}if(n instanceof Nt)return Ka(t,n._key);throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ul(n)}.`)}function Pg(t,e){if(!Array.isArray(t)||t.length===0)throw new G(V.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function zv(t,e){const n=function(s,i){for(const o of s)for(const l of o.getFlattenedFilters())if(i.indexOf(l.op)>=0)return l.op;return null}(t.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(n!==null)throw n===e.op?new G(V.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new G(V.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}class ak{convertValue(e,n="none"){switch(Nr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ge(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(Vr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ce(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Br(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var n,r,s;const i=(s=(r=(n=e.fields)===null||n===void 0?void 0:n[Wa].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map(o=>Ge(o.doubleValue));return new Lh(i)}convertGeoPoint(e){return new Nh(Ge(e.latitude),Ge(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=Pl(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(io(e));default:return null}}convertTimestamp(e){const n=Dr(e);return new Ze(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Fe.fromString(e);Re(lv(r),9688,{name:e});const s=new oo(r.get(1),r.get(3)),i=new re(r.popFirst(5));return s.isEqual(n)||Qn(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wv(t,e,n){let r;return r=t?t.toFirestore(e):e,r}function lk(){return new QP("count")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ki{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Kv extends $h{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Ia(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(Hl("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}}class Ia extends Kv{data(e={}){return super.data(e)}}class ck{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new ki(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new Ia(this._firestore,this._userDataWriter,r.key,r,new ki(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new G(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(l=>{const c=new Ia(s._firestore,s._userDataWriter,l.doc.key,l.doc,new ki(s._snapshot.mutatedKeys.has(l.doc.key),s._snapshot.fromCache),s.query.converter);return l.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(l=>i||l.type!==3).map(l=>{const c=new Ia(s._firestore,s._userDataWriter,l.doc.key,l.doc,new ki(s._snapshot.mutatedKeys.has(l.doc.key),s._snapshot.fromCache),s.query.converter);let u=-1,h=-1;return l.type!==0&&(u=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),h=o.indexOf(l.doc.key)),{type:uk(l.type),doc:c,oldIndex:u,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}}function uk(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ce(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kg(t){t=sn(t,Nt);const e=sn(t.firestore,jr);return jP(Bl(e),t._key).then(n=>fk(e,t,n))}class Kh extends ak{constructor(e){super(),this.firestore=e}convertBytes(e){return new Js(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new Nt(this.firestore,null,n)}}function Rs(t){t=sn(t,Zn);const e=sn(t.firestore,jr),n=Bl(e),r=new Kh(e);return sk(t._query),qP(n,t._query).then(s=>new ck(e,r,t,s))}function hk(t,e,n){t=sn(t,Nt);const r=sn(t.firestore,jr),s=Wv(t.converter,e);return Kl(r,[Bv(Co(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,nn.none())])}function Lc(t,e,n,...r){t=sn(t,Nt);const s=sn(t.firestore,jr),i=Co(s);let o;return o=typeof(e=xe(e))=="string"||e instanceof $l?tk(i,"updateDoc",t._key,e,n,r):ek(i,"updateDoc",t._key,e),Kl(s,[o.toMutation(t._key,nn.exists(!0))])}function dk(t){return Kl(sn(t.firestore,jr),[new _h(t._key,nn.none())])}function Gv(t,e){const n=sn(t.firestore,jr),r=Zr(t),s=Wv(t.converter,e);return Kl(n,[Bv(Co(t.firestore),"addDoc",r._key,s,t.converter!==null,{}).toMutation(r._key,nn.exists(!1))]).then(()=>r)}function Kl(t,e){return function(r,s){const i=new bn;return r.asyncQueue.enqueueAndForget(async()=>PP(await BP(r),s,i)),i.promise}(Bl(t),e)}function fk(t,e,n){const r=n.docs.get(e._key),s=new Kh(t);return new Kv(t,s,e._key,r,new ki(n.hasPendingWrites,n.fromCache),e.converter)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mc(t){return pk(t,{count:lk()})}function pk(t,e){const n=sn(t.firestore,jr),r=Bl(n),s=dS(e,(i,o)=>new GS(o,i.aggregateType,i._internalFieldPath));return HP(r,t._query,s).then(i=>function(l,c,u){const h=new Kh(l);return new YP(c,h,u)}(n,t,i))}function H2(){return new Uh("serverTimestamp")}(function(e,n=!0){(function(s){ei=s})(gs),xr(new Wn("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),l=new jr(new Y1(r.getProvider("auth-internal")),new Z1(o,r.getProvider("app-check-internal")),function(u,h){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new G(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new oo(u.options.projectId,h)}(o,s),o);return i=Object.assign({useFetchStreams:n},i),l._setSettings(i),l},"PUBLIC").setMultipleInstances(!0)),tn(Op,Dp,e),tn(Op,Dp,"esm2017")})();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qv="firebasestorage.googleapis.com",Yv="storageBucket",gk=2*60*1e3,mk=10*60*1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class We extends kn{constructor(e,n,r=0){super(Uc(e),`Firebase Storage: ${n} (${Uc(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,We.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return Uc(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var ze;(function(t){t.UNKNOWN="unknown",t.OBJECT_NOT_FOUND="object-not-found",t.BUCKET_NOT_FOUND="bucket-not-found",t.PROJECT_NOT_FOUND="project-not-found",t.QUOTA_EXCEEDED="quota-exceeded",t.UNAUTHENTICATED="unauthenticated",t.UNAUTHORIZED="unauthorized",t.UNAUTHORIZED_APP="unauthorized-app",t.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",t.INVALID_CHECKSUM="invalid-checksum",t.CANCELED="canceled",t.INVALID_EVENT_NAME="invalid-event-name",t.INVALID_URL="invalid-url",t.INVALID_DEFAULT_BUCKET="invalid-default-bucket",t.NO_DEFAULT_BUCKET="no-default-bucket",t.CANNOT_SLICE_BLOB="cannot-slice-blob",t.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",t.NO_DOWNLOAD_URL="no-download-url",t.INVALID_ARGUMENT="invalid-argument",t.INVALID_ARGUMENT_COUNT="invalid-argument-count",t.APP_DELETED="app-deleted",t.INVALID_ROOT_OPERATION="invalid-root-operation",t.INVALID_FORMAT="invalid-format",t.INTERNAL_ERROR="internal-error",t.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(ze||(ze={}));function Uc(t){return"storage/"+t}function Gh(){const t="An unknown error occurred, please check the error payload for server response.";return new We(ze.UNKNOWN,t)}function _k(t){return new We(ze.OBJECT_NOT_FOUND,"Object '"+t+"' does not exist.")}function yk(t){return new We(ze.QUOTA_EXCEEDED,"Quota for bucket '"+t+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function vk(){const t="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new We(ze.UNAUTHENTICATED,t)}function wk(){return new We(ze.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function Ek(t){return new We(ze.UNAUTHORIZED,"User does not have permission to access '"+t+"'.")}function Tk(){return new We(ze.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function Ik(){return new We(ze.CANCELED,"User canceled the upload/download.")}function Ak(t){return new We(ze.INVALID_URL,"Invalid URL '"+t+"'.")}function bk(t){return new We(ze.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+t+"'.")}function Rk(){return new We(ze.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+Yv+"' property when initializing the app?")}function Sk(){return new We(ze.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function Ck(){return new We(ze.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function Pk(t){return new We(ze.UNSUPPORTED_ENVIRONMENT,`${t} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function Su(t){return new We(ze.INVALID_ARGUMENT,t)}function Jv(){return new We(ze.APP_DELETED,"The Firebase app was deleted.")}function kk(t){return new We(ze.INVALID_ROOT_OPERATION,"The operation '"+t+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function Wi(t,e){return new We(ze.INVALID_FORMAT,"String does not match format '"+t+"': "+e)}function Ei(t){throw new We(ze.INTERNAL_ERROR,"Internal error: "+t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wt{constructor(e,n){this.bucket=e,this.path_=n}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,n){let r;try{r=Wt.makeFromUrl(e,n)}catch{return new Wt(e,"")}if(r.path==="")return r;throw bk(e)}static makeFromUrl(e,n){let r=null;const s="([A-Za-z0-9.\\-_]+)";function i(j){j.path.charAt(j.path.length-1)==="/"&&(j.path_=j.path_.slice(0,-1))}const o="(/(.*))?$",l=new RegExp("^gs://"+s+o,"i"),c={bucket:1,path:3};function u(j){j.path_=decodeURIComponent(j.path)}const h="v[A-Za-z0-9_]+",f=n.replace(/[.]/g,"\\."),g="(/([^?#]*).*)?$",_=new RegExp(`^https?://${f}/${h}/b/${s}/o${g}`,"i"),S={bucket:1,path:3},k=n===Qv?"(?:storage.googleapis.com|storage.cloud.google.com)":n,C="([^?#]*)",U=new RegExp(`^https?://${k}/${s}/${C}`,"i"),M=[{regex:l,indices:c,postModify:i},{regex:_,indices:S,postModify:u},{regex:U,indices:{bucket:1,path:2},postModify:u}];for(let j=0;j<M.length;j++){const ee=M[j],ie=ee.regex.exec(e);if(ie){const b=ie[ee.indices.bucket];let v=ie[ee.indices.path];v||(v=""),r=new Wt(b,v),ee.postModify(r);break}}if(r==null)throw Ak(e);return r}}class xk{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ok(t,e,n){let r=1,s=null,i=null,o=!1,l=0;function c(){return l===2}let u=!1;function h(...C){u||(u=!0,e.apply(null,C))}function f(C){s=setTimeout(()=>{s=null,t(_,c())},C)}function g(){i&&clearTimeout(i)}function _(C,...U){if(u){g();return}if(C){g(),h.call(null,C,...U);return}if(c()||o){g(),h.call(null,C,...U);return}r<64&&(r*=2);let M;l===1?(l=2,M=0):M=(r+Math.random())*1e3,f(M)}let S=!1;function k(C){S||(S=!0,g(),!u&&(s!==null?(C||(l=2),clearTimeout(s),f(0)):C||(l=1)))}return f(0),i=setTimeout(()=>{o=!0,k(!0)},n),k}function Dk(t){t(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vk(t){return t!==void 0}function Nk(t){return typeof t=="object"&&!Array.isArray(t)}function Qh(t){return typeof t=="string"||t instanceof String}function xg(t){return Yh()&&t instanceof Blob}function Yh(){return typeof Blob<"u"}function Og(t,e,n,r){if(r<e)throw Su(`Invalid value for '${t}'. Expected ${e} or greater.`);if(r>n)throw Su(`Invalid value for '${t}'. Expected ${n} or less.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jh(t,e,n){let r=e;return n==null&&(r=`https://${e}`),`${n}://${r}/v0${t}`}function Xv(t){const e=encodeURIComponent;let n="?";for(const r in t)if(t.hasOwnProperty(r)){const s=e(r)+"="+e(t[r]);n=n+s+"&"}return n=n.slice(0,-1),n}var is;(function(t){t[t.NO_ERROR=0]="NO_ERROR",t[t.NETWORK_ERROR=1]="NETWORK_ERROR",t[t.ABORT=2]="ABORT"})(is||(is={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lk(t,e){const n=t>=500&&t<600,s=[408,429].indexOf(t)!==-1,i=e.indexOf(t)!==-1;return n||s||i}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mk{constructor(e,n,r,s,i,o,l,c,u,h,f,g=!0,_=!1){this.url_=e,this.method_=n,this.headers_=r,this.body_=s,this.successCodes_=i,this.additionalRetryCodes_=o,this.callback_=l,this.errorCallback_=c,this.timeout_=u,this.progressCallback_=h,this.connectionFactory_=f,this.retry=g,this.isUsingEmulator=_,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((S,k)=>{this.resolve_=S,this.reject_=k,this.start_()})}start_(){const e=(r,s)=>{if(s){r(!1,new oa(!1,null,!0));return}const i=this.connectionFactory_();this.pendingConnection_=i;const o=l=>{const c=l.loaded,u=l.lengthComputable?l.total:-1;this.progressCallback_!==null&&this.progressCallback_(c,u)};this.progressCallback_!==null&&i.addUploadProgressListener(o),i.send(this.url_,this.method_,this.isUsingEmulator,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&i.removeUploadProgressListener(o),this.pendingConnection_=null;const l=i.getErrorCode()===is.NO_ERROR,c=i.getStatus();if(!l||Lk(c,this.additionalRetryCodes_)&&this.retry){const h=i.getErrorCode()===is.ABORT;r(!1,new oa(!1,null,h));return}const u=this.successCodes_.indexOf(c)!==-1;r(!0,new oa(u,i))})},n=(r,s)=>{const i=this.resolve_,o=this.reject_,l=s.connection;if(s.wasSuccessCode)try{const c=this.callback_(l,l.getResponse());Vk(c)?i(c):i()}catch(c){o(c)}else if(l!==null){const c=Gh();c.serverResponse=l.getErrorText(),this.errorCallback_?o(this.errorCallback_(l,c)):o(c)}else if(s.canceled){const c=this.appDelete_?Jv():Ik();o(c)}else{const c=Tk();o(c)}};this.canceled_?n(!1,new oa(!1,null,!0)):this.backoffId_=Ok(e,n,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&Dk(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class oa{constructor(e,n,r){this.wasSuccessCode=e,this.connection=n,this.canceled=!!r}}function Uk(t,e){e!==null&&e.length>0&&(t.Authorization="Firebase "+e)}function Fk(t,e){t["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function Bk(t,e){e&&(t["X-Firebase-GMPID"]=e)}function $k(t,e){e!==null&&(t["X-Firebase-AppCheck"]=e)}function jk(t,e,n,r,s,i,o=!0,l=!1){const c=Xv(t.urlParams),u=t.url+c,h=Object.assign({},t.headers);return Bk(h,e),Uk(h,n),Fk(h,i),$k(h,r),new Mk(u,t.method,h,t.body,t.successCodes,t.additionalRetryCodes,t.handler,t.errorHandler,t.timeout,t.progressCallback,s,o,l)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qk(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function Hk(...t){const e=qk();if(e!==void 0){const n=new e;for(let r=0;r<t.length;r++)n.append(t[r]);return n.getBlob()}else{if(Yh())return new Blob(t);throw new We(ze.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function zk(t,e,n){return t.webkitSlice?t.webkitSlice(e,n):t.mozSlice?t.mozSlice(e,n):t.slice?t.slice(e,n):null}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wk(t){if(typeof atob>"u")throw Pk("base-64");return atob(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const En={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class Fc{constructor(e,n){this.data=e,this.contentType=n||null}}function Kk(t,e){switch(t){case En.RAW:return new Fc(Zv(e));case En.BASE64:case En.BASE64URL:return new Fc(ew(t,e));case En.DATA_URL:return new Fc(Qk(e),Yk(e))}throw Gh()}function Zv(t){const e=[];for(let n=0;n<t.length;n++){let r=t.charCodeAt(n);if(r<=127)e.push(r);else if(r<=2047)e.push(192|r>>6,128|r&63);else if((r&64512)===55296)if(!(n<t.length-1&&(t.charCodeAt(n+1)&64512)===56320))e.push(239,191,189);else{const i=r,o=t.charCodeAt(++n);r=65536|(i&1023)<<10|o&1023,e.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63)}else(r&64512)===56320?e.push(239,191,189):e.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(e)}function Gk(t){let e;try{e=decodeURIComponent(t)}catch{throw Wi(En.DATA_URL,"Malformed data URL.")}return Zv(e)}function ew(t,e){switch(t){case En.BASE64:{const s=e.indexOf("-")!==-1,i=e.indexOf("_")!==-1;if(s||i)throw Wi(t,"Invalid character '"+(s?"-":"_")+"' found: is it base64url encoded?");break}case En.BASE64URL:{const s=e.indexOf("+")!==-1,i=e.indexOf("/")!==-1;if(s||i)throw Wi(t,"Invalid character '"+(s?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let n;try{n=Wk(e)}catch(s){throw s.message.includes("polyfill")?s:Wi(t,"Invalid character found")}const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}class tw{constructor(e){this.base64=!1,this.contentType=null;const n=e.match(/^data:([^,]+)?,/);if(n===null)throw Wi(En.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const r=n[1]||null;r!=null&&(this.base64=Jk(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}}function Qk(t){const e=new tw(t);return e.base64?ew(En.BASE64,e.rest):Gk(e.rest)}function Yk(t){return new tw(t).contentType}function Jk(t,e){return t.length>=e.length?t.substring(t.length-e.length)===e:!1}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wr{constructor(e,n){let r=0,s="";xg(e)?(this.data_=e,r=e.size,s=e.type):e instanceof ArrayBuffer?(n?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),r=this.data_.length):e instanceof Uint8Array&&(n?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),r=e.length),this.size_=r,this.type_=s}size(){return this.size_}type(){return this.type_}slice(e,n){if(xg(this.data_)){const r=this.data_,s=zk(r,e,n);return s===null?null:new wr(s)}else{const r=new Uint8Array(this.data_.buffer,e,n-e);return new wr(r,!0)}}static getBlob(...e){if(Yh()){const n=e.map(r=>r instanceof wr?r.data_:r);return new wr(Hk.apply(null,n))}else{const n=e.map(o=>Qh(o)?Kk(En.RAW,o).data:o.data_);let r=0;n.forEach(o=>{r+=o.byteLength});const s=new Uint8Array(r);let i=0;return n.forEach(o=>{for(let l=0;l<o.length;l++)s[i++]=o[l]}),new wr(s,!0)}}uploadData(){return this.data_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nw(t){let e;try{e=JSON.parse(t)}catch{return null}return Nk(e)?e:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xk(t){if(t.length===0)return null;const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function Zk(t,e){const n=e.split("/").filter(r=>r.length>0).join("/");return t.length===0?n:t+"/"+n}function rw(t){const e=t.lastIndexOf("/",t.length-2);return e===-1?t:t.slice(e+1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ex(t,e){return e}class Ct{constructor(e,n,r,s){this.server=e,this.local=n||e,this.writable=!!r,this.xform=s||ex}}let aa=null;function tx(t){return!Qh(t)||t.length<2?t:rw(t)}function sw(){if(aa)return aa;const t=[];t.push(new Ct("bucket")),t.push(new Ct("generation")),t.push(new Ct("metageneration")),t.push(new Ct("name","fullPath",!0));function e(i,o){return tx(o)}const n=new Ct("name");n.xform=e,t.push(n);function r(i,o){return o!==void 0?Number(o):o}const s=new Ct("size");return s.xform=r,t.push(s),t.push(new Ct("timeCreated")),t.push(new Ct("updated")),t.push(new Ct("md5Hash",null,!0)),t.push(new Ct("cacheControl",null,!0)),t.push(new Ct("contentDisposition",null,!0)),t.push(new Ct("contentEncoding",null,!0)),t.push(new Ct("contentLanguage",null,!0)),t.push(new Ct("contentType",null,!0)),t.push(new Ct("metadata","customMetadata",!0)),aa=t,aa}function nx(t,e){function n(){const r=t.bucket,s=t.fullPath,i=new Wt(r,s);return e._makeStorageReference(i)}Object.defineProperty(t,"ref",{get:n})}function rx(t,e,n){const r={};r.type="file";const s=n.length;for(let i=0;i<s;i++){const o=n[i];r[o.local]=o.xform(r,e[o.server])}return nx(r,t),r}function iw(t,e,n){const r=nw(e);return r===null?null:rx(t,r,n)}function sx(t,e,n,r){const s=nw(e);if(s===null||!Qh(s.downloadTokens))return null;const i=s.downloadTokens;if(i.length===0)return null;const o=encodeURIComponent;return i.split(",").map(u=>{const h=t.bucket,f=t.fullPath,g="/b/"+o(h)+"/o/"+o(f),_=Jh(g,n,r),S=Xv({alt:"media",token:u});return _+S})[0]}function ix(t,e){const n={},r=e.length;for(let s=0;s<r;s++){const i=e[s];i.writable&&(n[i.server]=t[i.local])}return JSON.stringify(n)}class ow{constructor(e,n,r,s){this.url=e,this.method=n,this.handler=r,this.timeout=s,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aw(t){if(!t)throw Gh()}function ox(t,e){function n(r,s){const i=iw(t,s,e);return aw(i!==null),i}return n}function ax(t,e){function n(r,s){const i=iw(t,s,e);return aw(i!==null),sx(i,s,t.host,t._protocol)}return n}function lw(t){function e(n,r){let s;return n.getStatus()===401?n.getErrorText().includes("Firebase App Check token is invalid")?s=wk():s=vk():n.getStatus()===402?s=yk(t.bucket):n.getStatus()===403?s=Ek(t.path):s=r,s.status=n.getStatus(),s.serverResponse=r.serverResponse,s}return e}function lx(t){const e=lw(t);function n(r,s){let i=e(r,s);return r.getStatus()===404&&(i=_k(t.path)),i.serverResponse=s.serverResponse,i}return n}function cx(t,e,n){const r=e.fullServerUrl(),s=Jh(r,t.host,t._protocol),i="GET",o=t.maxOperationRetryTime,l=new ow(s,i,ax(t,n),o);return l.errorHandler=lx(e),l}function ux(t,e){return t&&t.contentType||e&&e.type()||"application/octet-stream"}function hx(t,e,n){const r=Object.assign({},n);return r.fullPath=t.path,r.size=e.size(),r.contentType||(r.contentType=ux(null,e)),r}function dx(t,e,n,r,s){const i=e.bucketOnlyServerUrl(),o={"X-Goog-Upload-Protocol":"multipart"};function l(){let M="";for(let j=0;j<2;j++)M=M+Math.random().toString().slice(2);return M}const c=l();o["Content-Type"]="multipart/related; boundary="+c;const u=hx(e,r,s),h=ix(u,n),f="--"+c+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+h+`\r
--`+c+`\r
Content-Type: `+u.contentType+`\r
\r
`,g=`\r
--`+c+"--",_=wr.getBlob(f,r,g);if(_===null)throw Sk();const S={name:u.fullPath},k=Jh(i,t.host,t._protocol),C="POST",U=t.maxUploadRetryTime,D=new ow(k,C,ox(t,n),U);return D.urlParams=S,D.headers=o,D.body=_.uploadData(),D.errorHandler=lw(e),D}class fx{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=is.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=is.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=is.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,n,r,s,i){if(this.sent_)throw Ei("cannot .send() more than once");if(Ur(e)&&r&&(this.xhr_.withCredentials=!0),this.sent_=!0,this.xhr_.open(n,e,!0),i!==void 0)for(const o in i)i.hasOwnProperty(o)&&this.xhr_.setRequestHeader(o,i[o].toString());return s!==void 0?this.xhr_.send(s):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw Ei("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw Ei("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw Ei("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw Ei("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class px extends fx{initXhr(){this.xhr_.responseType="text"}}function cw(){return new px}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fs{constructor(e,n){this._service=e,n instanceof Wt?this._location=n:this._location=Wt.makeFromUrl(n,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,n){return new fs(e,n)}get root(){const e=new Wt(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return rw(this._location.path)}get storage(){return this._service}get parent(){const e=Xk(this._location.path);if(e===null)return null;const n=new Wt(this._location.bucket,e);return new fs(this._service,n)}_throwIfRoot(e){if(this._location.path==="")throw kk(e)}}function gx(t,e,n){t._throwIfRoot("uploadBytes");const r=dx(t.storage,t._location,sw(),new wr(e,!0),n);return t.storage.makeRequestWithTokens(r,cw).then(s=>({metadata:s,ref:t}))}function mx(t){t._throwIfRoot("getDownloadURL");const e=cx(t.storage,t._location,sw());return t.storage.makeRequestWithTokens(e,cw).then(n=>{if(n===null)throw Ck();return n})}function _x(t,e){const n=Zk(t._location.path,e),r=new Wt(t._location.bucket,n);return new fs(t.storage,r)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yx(t){return/^[A-Za-z]+:\/\//.test(t)}function vx(t,e){return new fs(t,e)}function uw(t,e){if(t instanceof Xh){const n=t;if(n._bucket==null)throw Rk();const r=new fs(n,n._bucket);return e!=null?uw(r,e):r}else return e!==void 0?_x(t,e):t}function wx(t,e){if(e&&yx(e)){if(t instanceof Xh)return vx(t,e);throw Su("To use ref(service, url), the first argument must be a Storage instance.")}else return uw(t,e)}function Dg(t,e){const n=e==null?void 0:e[Yv];return n==null?null:Wt.makeFromBucketSpec(n,t)}function Ex(t,e,n,r={}){t.host=`${e}:${n}`;const s=Ur(e);s&&(wl(`https://${t.host}`),El("Storage",!0)),t._isUsingEmulator=!0,t._protocol=s?"https":"http";const{mockUserToken:i}=r;i&&(t._overrideAuthToken=typeof i=="string"?i:I_(i,t.app.options.projectId))}class Xh{constructor(e,n,r,s,i,o=!1){this.app=e,this._authProvider=n,this._appCheckProvider=r,this._url=s,this._firebaseVersion=i,this._isUsingEmulator=o,this._bucket=null,this._host=Qv,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=gk,this._maxUploadRetryTime=mk,this._requests=new Set,s!=null?this._bucket=Wt.makeFromBucketSpec(s,this._host):this._bucket=Dg(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=Wt.makeFromBucketSpec(this._url,e):this._bucket=Dg(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){Og("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){Og("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const n=await e.getToken();if(n!==null)return n.accessToken}return null}async _getAppCheckToken(){if(Ut(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new fs(this,e)}_makeRequest(e,n,r,s,i=!0){if(this._deleted)return new xk(Jv());{const o=jk(e,this._appId,r,s,n,this._firebaseVersion,i,this._isUsingEmulator);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,n){const[r,s]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,n,r,s).getPromise()}}const Vg="@firebase/storage",Ng="0.13.12";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hw="storage";function z2(t,e,n){return t=xe(t),gx(t,e,n)}function W2(t){return t=xe(t),mx(t)}function K2(t,e){return t=xe(t),wx(t,e)}function Tx(t=Tl(),e){t=xe(t);const r=vo(t,hw).getImmediate({identifier:e}),s=Ju("storage");return s&&dw(r,...s),r}function dw(t,e,n,r={}){Ex(t,e,n,r)}function Ix(t,{instanceIdentifier:e}){const n=t.getProvider("app").getImmediate(),r=t.getProvider("auth-internal"),s=t.getProvider("app-check-internal");return new Xh(n,r,s,e,gs)}function Ax(){xr(new Wn(hw,Ix,"PUBLIC").setMultipleInstances(!0)),tn(Vg,Ng,""),tn(Vg,Ng,"esm2017")}Ax();/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fw="functions";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bx{constructor(e,n,r,s){this.app=e,this.auth=null,this.messaging=null,this.appCheck=null,this.serverAppAppCheckToken=null,Ut(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.auth=n.getImmediate({optional:!0}),this.messaging=r.getImmediate({optional:!0}),this.auth||n.get().then(i=>this.auth=i,()=>{}),this.messaging||r.get().then(i=>this.messaging=i,()=>{}),this.appCheck||s==null||s.get().then(i=>this.appCheck=i,()=>{})}async getAuthToken(){if(this.auth)try{const e=await this.auth.getToken();return e==null?void 0:e.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(e){if(this.serverAppAppCheckToken)return this.serverAppAppCheckToken;if(this.appCheck){const n=e?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return n.error?null:n.token}return null}async getContext(e){const n=await this.getAuthToken(),r=await this.getMessagingToken(),s=await this.getAppCheckToken(e);return{authToken:n,messagingToken:r,appCheckToken:s}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cu="us-central1";class Rx{constructor(e,n,r,s,i=Cu,o=(...l)=>fetch(...l)){this.app=e,this.fetchImpl=o,this.emulatorOrigin=null,this.contextProvider=new bx(e,n,r,s),this.cancelAllRequests=new Promise(l=>{this.deleteService=()=>Promise.resolve(l())});try{const l=new URL(i);this.customDomain=l.origin+(l.pathname==="/"?"":l.pathname),this.region=Cu}catch{this.customDomain=null,this.region=i}}_delete(){return this.deleteService()}_url(e){const n=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${n}/${this.region}/${e}`:this.customDomain!==null?`${this.customDomain}/${e}`:`https://${this.region}-${n}.cloudfunctions.net/${e}`}}function Sx(t,e,n){const r=Ur(e);t.emulatorOrigin=`http${r?"s":""}://${e}:${n}`,r&&(wl(t.emulatorOrigin),El("Functions",!0))}const Lg="@firebase/functions",Mg="0.12.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cx="auth-internal",Px="app-check-internal",kx="messaging-internal";function xx(t){const e=(n,{instanceIdentifier:r})=>{const s=n.getProvider("app").getImmediate(),i=n.getProvider(Cx),o=n.getProvider(kx),l=n.getProvider(Px);return new Rx(s,i,o,l,r)};xr(new Wn(fw,e,"PUBLIC").setMultipleInstances(!0)),tn(Lg,Mg,t),tn(Lg,Mg,"esm2017")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ox(t=Tl(),e=Cu){const r=vo(xe(t),fw).getImmediate({identifier:e}),s=Ju("functions");return s&&pw(r,...s),r}function pw(t,e,n){Sx(xe(t),e,n)}xx();const Dx={apiKey:"AIzaSyAofvEzCMKxSzdD0Ahz65IQTqv9LOSClNE",authDomain:"edupro-writer.firebaseapp.com",databaseURL:"https://edupro-writer-default-rtdb.firebaseio.com",projectId:"edupro-writer",storageBucket:"edupro-writer.appspot.com",messagingSenderId:"214190097975",appId:"1:214190097975:web:773f93578af98c2a0661b2",measurementId:"G-RZSD5BFZ0T"},Gl=R_(Dx),et=H1(Gl),kt=KP(Gl),Vx=Tx(Gl),Nx=Ox(Gl,"us-central1");typeof window<"u"&&window.location.hostname==="localhost"&&(console.log("Running on localhost, connecting to emulators..."),G_(et,"http://localhost:9099",{disableWarnings:!0}),Mv(kt,"localhost",8784),dw(Vx,"localhost",8777),pw(Nx,"localhost",5001));const Ti=t=>{var n;const e=(n=t.currentUser)==null?void 0:n.value;return e?{actorId:e.uid,actorEmail:e.email,actorName:`${e.firstName} ${e.lastName}`,actorType:"client",isAdminAction:!1}:{actorId:"system_generated",actorEmail:"info@eduprowriter.co",actorName:"System",actorType:"System",isAdminAction:!1}},Ii=async(t,e)=>{try{return{success:!0,activityId:(await Gv(ur(kt,"recentActivity"),{type:t.type,description:t.description,actorId:t.actorId||"system_generated",actorEmail:t.actorEmail||"system@yourdomain.com",actorName:t.actorName||"System",actorType:t.actorType||"System",targetId:t.targetId||null,targetType:t.targetType||null,targetName:t.targetName||null,ipAddress:t.ipAddress||null,isAdminAction:t.isAdminAction||!1,timestamp:Ze.now()})).id}}catch(n){return console.error("[Activity Logger] Log error:",n),e.error.value="Failed to log activity",{success:!1,error:n.message}}},la=["clients"];function ko(t,e){return{_checkRole(n){if(!e.currentUser.value||!e.currentUser.value.roles)throw new Error("User not authenticated or roles not defined");if(!e.currentUser.value.roles.includes(n))throw new Error(`User lacks required role: ${n}`)},async fetchInitialPage(n={}){e.loading.value=!0;try{const r=ur(kt,t),s=[],i=n.filters||e[t].value.filters;if(i&&Object.keys(i).length>0)for(const[g,_]of Object.entries(i))_!=null&&_!==""&&s.push(lr(g,"==",_));const o=n.orderBy||e[t].value.orderBy;o&&o.field&&s.push(sa(o.field,o.direction||"asc"));const l=n.pageSize||e[t].value.pageSize;s.push(ia(l));const c=Ln(r,...s),u=await Rs(c);e[t].value={...e[t].value,items:u.docs.map(g=>({id:g.id,...g.data()})),lastVisible:u.docs[u.docs.length-1]||null,hasMore:u.docs.length===l,filters:i||{},orderBy:o||e[t].value.orderBy,pageSize:l};const h=Ln(r,...s.filter(g=>!(g.type==="limit"||g.type==="startAfter"))),f=await Mc(h);e[t].value.total=f.data().count}catch(r){throw e.error.value=r.message,r}finally{e.loading.value=!1}},async fetchNextPage(){if(!(!e[t].value.lastVisible||!e[t].value.hasMore)){e.loading.value=!0;try{const n=ur(kt,t),r=[],s=e[t].value.filters;if(s&&Object.keys(s).length>0)for(const[c,u]of Object.entries(s))u!=null&&u!==""&&r.push(lr(c,"==",u));const i=e[t].value.orderBy;i&&i.field&&r.push(sa(i.field,i.direction||"asc")),r.push(ik(e[t].value.lastVisible)),r.push(ia(e[t].value.pageSize));const o=Ln(n,...r),l=await Rs(o);e[t].value={...e[t].value,items:[...e[t].value.items,...l.docs.map(c=>({id:c.id,...c.data()}))],lastVisible:l.docs[l.docs.length-1]||null,hasMore:l.docs.length===e[t].value.pageSize}}catch(n){throw e.error.value=n.message,n}finally{e.loading.value=!1}}},async get(n){e.loading.value=!0;try{const r=Zr(kt,t,n),s=await kg(r);return s.exists()?{id:s.id,...s.data()}:null}catch(r){throw e.error.value=r.message,r}finally{e.loading.value=!1}},async getWhere(n,r,s){e.loading.value=!0;try{const i=ur(kt,t),o=Ln(i,lr(n,r,s)),l=await Rs(o),c=e[t].value.pageSize;e[t].value={...e[t].value,clientsItems:l.docs.map(u=>({id:u.id,...u.data()})),lastVisible:l.docs[l.docs.length-1]||null,hasMore:l.docs.length===c},console.log(l.docs);return}catch(i){throw e.error.value=i.message,i}finally{e.loading.value=!1}},async applyFilters(n){e.loading.value=!0;try{e[t].value.filters=n;const r=ur(kt,t),s=[];if(n&&Object.keys(n).length>0)for(const[f,g]of Object.entries(n))g!=null&&g!==""&&s.push(lr(f,"==",g));const i=e[t].value.orderBy;i&&i.field&&s.push(sa(i.field,i.direction||"asc"));const o=e[t].value.pageSize;s.push(ia(o));const l=Ln(r,...s),c=await Rs(l);e[t].value={...e[t].value,items:c.docs.map(f=>({id:f.id,...f.data()})),lastVisible:c.docs[c.docs.length-1]||null,hasMore:c.docs.length===o,filters:n};const u=Ln(r,...s.filter(f=>!(f.type==="limit"||f.type==="startAfter"))),h=await Mc(u);e[t].value.total=h.data().count}catch(r){throw e.error.value=r.message,r}finally{e.loading.value=!1}},async changeSorting(n,r="asc"){e.loading.value=!0;try{e[t].value.orderBy={field:n,direction:r};const s=ur(kt,t),i=[],o=e[t].value.filters;if(o&&Object.keys(o).length>0)for(const[_,S]of Object.entries(o))S!=null&&S!==""&&i.push(lr(_,"==",S));const l={field:n,direction:r};i.push(sa(l.field,l.direction||"asc"));const c=e[t].value.pageSize;i.push(ia(c));const u=Ln(s,...i),h=await Rs(u);e[t].value={...e[t].value,items:h.docs.map(_=>({id:_.id,..._.data()})),lastVisible:h.docs[h.docs.length-1]||null,hasMore:h.docs.length===c,orderBy:l};const f=Ln(s,...i.filter(_=>!(_.type==="limit"||_.type==="startAfter"))),g=await Mc(f);e[t].value.total=g.data().count}catch(s){throw e.error.value=s.message,s}finally{e.loading.value=!1}},async add(n){e.loading.value=!0;try{const{actorId:r,actorEmail:s,actorName:i,actorType:o,isAdminAction:l}=Ti(e),c=De(null);return la.includes(t)?c.value=await hk(Zr(kt,t,n.uid),n):c.value=await Gv(ur(kt,t),n),await Ii({type:`${t.toUpperCase()}_CREATED`,description:`${i} created a new ${t} document.`,targetId:(n==null?void 0:n.id)||(n==null?void 0:n.uid)||null,targetType:t,targetName:(n==null?void 0:n.name)||(n==null?void 0:n.title),actorId:r,actorEmail:s,actorName:i,actorType:o,isAdminAction:l},e),c.value}catch(r){throw e.error.value=r.message,r}finally{e.loading.value=!1}},async update(n,r){e.loading.value=!0;try{const{actorId:s,actorEmail:i,actorName:o,actorType:l,isAdminAction:c}=Ti(e);la.includes(t)&&e.currentUser.value&&e.currentUser.value.uid&&(r.updatedBy=e.currentUser.value.uid),await Lc(Zr(kt,t,n),r),await Ii({type:`${t.toUpperCase()}_UPDATED`,description:`${o} updated a ${t} document (${n}).`,targetId:n,targetType:t,targetName:r.name||r.title||n,actorId:s,actorEmail:i,actorName:o,actorType:l,isAdminAction:c},e)}catch(s){throw e.error.value=s.message,s}finally{e.loading.value=!1}},async search(n,r="name"){e.loading.value=!0;try{e[t].value.search={term:n,field:r,isActive:!0};const s=ur(kt,t),i=[];i.push(lr(r,">=",n.toLowerCase()),lr(r,"<=",n.toLowerCase()+""));const o=e[t].value.filters;if(o&&Object.keys(o).length>0)for(const[u,h]of Object.entries(o))h!=null&&h!==""&&i.push(lr(u,"==",h));const l=Ln(s,...i),c=await Rs(l);e[t].value.search.results=c.docs.map(u=>({id:u.id,...u.data()}))}catch(s){throw e.error.value=s.message,s}finally{e.loading.value=!1}},clearSearch(){e[t].value.search={term:"",field:"name",results:[],isActive:!1}},async remove(n){e.loading.value=!0;try{la.includes(t)&&this._checkRole("admin");const{actorId:r,actorEmail:s,actorName:i,actorType:o,isAdminAction:l}=Ti(e);await dk(Zr(kt,t,n)),await Ii({type:`${t.toUpperCase()}_DELETED`,description:`${i} deleted a ${t} document (${n}).`,targetId:n,targetType:t,targetName:n,actorId:r,actorEmail:s,actorName:i,actorType:o,isAdminAction:l},e)}catch(r){throw e.error.value=r.message,r}finally{e.loading.value=!1}},...la.includes(t)?{async assignRoles(n,r){e.loading.value=!0;try{this._checkRole("admin"),await Lc(Zr(kt,t,n),{roles:Array.isArray(r)?r:[r]});{const{actorId:s,actorEmail:i,actorName:o,actorType:l,isAdminAction:c}=Ti(e);await Ii({type:`${t.toUpperCase()}_ROLES_ASSIGNED`,description:`${o} assigned roles to user ${n} in ${t}. New roles: ${Array.isArray(r)?r.join(", "):r}`,targetId:n,targetType:t,actorId:s,actorEmail:i,actorName:o,actorType:l,isAdminAction:c},e)}}catch(s){throw e.error.value=s.message,s}finally{e.loading.value=!1}},async revokeRoles(n,r){e.loading.value=!0;try{this._checkRole("admin");const s=Zr(kt,t,n),i=await kg(s);if(i.exists()){const l=(i.data().roles||[]).filter(c=>!r.includes(c));await Lc(s,{roles:l});{const{actorId:c,actorEmail:u,actorName:h,actorType:f,isAdminAction:g}=Ti(e);await Ii({type:`${t.toUpperCase()}_ROLES_REVOKED`,description:`${h} revoked roles from user ${n} in ${t}. Revoked roles: ${Array.isArray(r)?r.join(", "):r}`,targetId:n,targetType:t,actorId:c,actorEmail:u,actorName:h,actorType:f,isAdminAction:g},e)}}}catch(s){throw e.error.value=s.message,s}finally{e.loading.value=!1}}}:{}}}function Lx(t){let e=null;const n=()=>(e||(e=ko("clients",t)),e);return{fetchInitialPageClients(...r){return n().fetchInitialPage(...r)},fetchNextPageClients(...r){return n().fetchNextPage(...r)},applyClientsFilters(...r){return n().applyFilters(...r)},changeClientsSorting(...r){return n().changeSorting(...r)},addClients(...r){return n().add(...r)},getClients(...r){return n().get(...r)},updateClients(...r){return n().update(...r)},searchClients(...r){return n().search(...r)},clearClientsSearch(...r){return n().clearSearch(...r)},deleteClients(...r){return n().remove(...r)},assignClientsRoles(...r){return n().assignRoles(...r)},revokeClientsRoles(...r){return n().revokeRoles(...r)}}}function Mx(t){let e=null;const n=()=>(e||(e=ko("testmonials",t)),e);return{fetchInitialPageTestmonials(...r){return n().fetchInitialPage(...r)},fetchNextPageTestmonials(...r){return n().fetchNextPage(...r)},applyTestmonialsFilters(...r){return n().applyFilters(...r)},changeTestmonialsSorting(...r){return n().changeSorting(...r)},addTestmonials(...r){return n().add(...r)},getTestmonials(...r){return n().get(...r)},getApprovedTestmonials(){return n().getWhere("status","==","approved")},updateTestmonials(...r){return n().update(...r)},searchTestmonials(...r){return n().search(...r)},clearTestmonialsSearch(...r){return n().clearSearch(...r)},deleteTestmonials(...r){return n().remove(...r)},assignTestmonialsRoles(...r){return n().assignRoles(...r)},revokeTestmonialsRoles(...r){return n().revokeRoles(...r)}}}function Ux(t){let e=null;const n=()=>(e||(e=ko("clientsubmissions",t)),e);return{fetchInitialPageClientsubmissions(...r){return n().fetchInitialPage(...r)},fetchNextPageClientsubmissions(...r){return n().fetchNextPage(...r)},applyClientsubmissionsFilters(...r){return n().applyFilters(...r)},changeClientsubmissionsSorting(...r){return n().changeSorting(...r)},addClientsubmissions(...r){return n().add(...r)},getClientsubmissions(...r){return n().get(...r)},getClientsubmissionsById(r){return n().getWhere("clientId","==",r)},updateClientsubmissions(...r){return n().update(...r)},searchClientsubmissions(...r){return n().search(...r)},clearClientsubmissionsSearch(...r){return n().clearSearch(...r)},deleteClientsubmissions(...r){return n().remove(...r)},assignClientsubmissionsRoles(...r){return n().assignRoles(...r)},revokeClientsubmissionsRoles(...r){return n().revokeRoles(...r)}}}function Fx(t){let e=null;const n=()=>(e||(e=ko("recentActivity",t)),e);return{fetchInitialPageRecentactivity(...r){return n().fetchInitialPage(...r)},fetchNextPageRecentactivity(...r){return n().fetchNextPage(...r)},applyRecentactivityFilters(...r){return n().applyFilters(...r)},changeRecentactivitySorting(...r){return n().changeSorting(...r)},addRecentactivity(...r){return n().add(...r)},getRecentactivity(...r){return n().get(...r)},updateRecentactivity(...r){return n().update(...r)},searchRecentactivity(...r){return n().search(...r)},clearRecentactivitySearch(...r){return n().clearSearch(...r)},deleteRecentactivity(...r){return n().remove(...r)},assignRecentactivityRoles(...r){return n().assignRoles(...r)},revokeRecentactivityRoles(...r){return n().revokeRoles(...r)}}}function Bx(t){let e=null;const n=()=>(e||(e=ko("payments",t)),e);return{fetchInitialPagePayments(...r){return n().fetchInitialPage(...r)},fetchNextPagePayments(...r){return n().fetchNextPage(...r)},applyPaymentsFilters(...r){return n().applyFilters(...r)},changePaymentsSorting(...r){return n().changeSorting(...r)},addPayments(...r){return n().add(...r)},getPayments(...r){return n().get(...r)},updatePayments(...r){return n().update(...r)},searchPayments(...r){return n().search(...r)},clearPaymentsSearch(...r){return n().clearSearch(...r)},deletePayments(...r){return n().remove(...r)},assignPaymentsRoles(...r){return n().assignRoles(...r)},revokePaymentsRoles(...r){return n().revokeRoles(...r)}}}const Zh=C0("appStore",()=>{const t=qI(),e=De(null);t._authListenerUnsubscribe=e;const n=Lx(t),r=Mx(t),s=Ux(t),i=Fx(t),o=Bx(t);return{...t,async login(l,c){t.loading.value=!0,t.error.value=null;try{await xR(et,sy);const u=await RR(et,l,c);let h={uid:u.user.uid,email:u.user.email,emailVerified:u.user.emailVerified,displayName:u.user.displayName,photoURL:u.user.photoURL,metadata:{creationTime:u.user.metadata.creationTime,lastSignInTime:u.user.metadata.lastSignInTime}};if(h.uid&&n)try{const f=await n.getClients(h.uid);f&&(h={...h,...f})}catch(f){console.warn("User profile fetch failed during login:",f.message)}return t.currentUser.value=h,{success:!0,user:t.currentUser.value}}catch(u){let h="Authentication failed";switch(u.code){case"auth/user-not-found":h="No user found with this email.";break;case"auth/wrong-password":h="Incorrect password.";break;case"auth/invalid-credential":h="Invalid email or password.";break;case"auth/too-many-requests":h="Too many failed login attempts. Account temporarily locked.";break;case"auth/user-disabled":h="This account has been disabled.";break;default:h=u.message||"An unknown authentication error occurred."}throw t.error.value=h,{code:u.code,message:h,originalError:u}}finally{t.loading.value=!1}},async signUp(l,c,u={}){t.loading.value=!0,t.error.value=null,Ep(et);try{const f=(await bR(et,l,c)).user;(u.displayName||u.photoURL)&&await wp(f,{displayName:u.displayName,photoURL:u.photoURL});const g={uid:f.uid,email:f.email,emailVerified:f.emailVerified,displayName:f.displayName||u.displayName||null,photoURL:f.photoURL||u.photoURL||null,createdAt:f.metadata.creationTime,lastSignInTime:f.metadata.lastSignInTime,...u};return n&&await n.addClients(g),t.currentUser.value=g,{success:!0,user:t.currentUser.value}}catch(h){let f="Registration failed";switch(h.code){case"auth/email-already-in-use":f="This email address is already registered.";break;case"auth/invalid-email":f="The email address is not valid.";break;case"auth/weak-password":f="The password is too weak. Please choose a stronger password.";break;case"auth/operation-not-allowed":f="Email/password accounts are not enabled. Please contact support.";break;default:f=h.message||"An unknown registration error occurred."}throw t.error.value=f,{code:h.code,message:f,originalError:h}}finally{t.loading.value=!1}},async logout(){var l;t.loading.value=!0,t.error.value=null;try{const c=(l=t.currentUser.value)==null?void 0:l.uid;return await Ep(et),window.location.href="/login",t.currentUser.value=null,t.emailVerificationSent.value=!1,{success:!0}}catch(c){throw t.error.value=c.message,{code:"auth/logout-failed",message:"Logout failed",originalError:c}}finally{t.loading.value=!1}},async sendPasswordReset(l){t.loading.value=!0,t.error.value=null;try{return await AR(et,l),{success:!0}}catch(c){let u="Password reset failed";switch(c.code){case"auth/user-not-found":u="No user found with this email address.";break;case"auth/invalid-email":u="The email address is not valid.";break;default:u=c.message||"An unknown error occurred while sending reset email."}throw t.error.value=u,{code:c.code,message:u,originalError:c}}finally{t.loading.value=!1}},async updateProfile(l){var c;t.loading.value=!0,t.error.value=null;try{if(!et.currentUser)throw new Error("No authenticated user to update profile.");if(await wp(et.currentUser,l),t.currentUser.value={...t.currentUser.value,displayName:et.currentUser.displayName,photoURL:et.currentUser.photoURL},(c=t.currentUser.value)!=null&&c.uid&&n){await n.update(t.currentUser.value.uid,{...l,updatedAt:new Date().toISOString()});const u=await n.getClients(t.currentUser.value.uid);u&&(t.currentUser.value={...t.currentUser.value,...u})}return{success:!0,user:t.currentUser.value}}catch(u){throw t.error.value=u.message,{code:"auth/profile-update-failed",message:"Profile update failed",originalError:u}}finally{t.loading.value=!1}},async changePassword(l,c){t.loading.value=!0,t.error.value=null;try{if(!et.currentUser||!et.currentUser.email)throw new Error("No authenticated user or email not available for reauthentication.");const u=ms.credential(et.currentUser.email,l);return await IR(et.currentUser,u),await PR(et.currentUser,c),{success:!0}}catch(u){let h="Password change failed";switch(u.code){case"auth/wrong-password":h="The current password you entered is incorrect.";break;case"auth/requires-recent-login":h="Your session has expired. Please log in again to change your password.";break;case"auth/weak-password":h="The new password is too weak. Please choose a stronger password.";break;default:h=u.message||"An unknown error occurred while changing password."}throw t.error.value=h,{code:u.code,message:h,originalError:u}}finally{t.loading.value=!1}},async fetchUser(){return new Promise(l=>{t.authInitialized.value?l(t.currentUser.value):VR(et,async c=>{try{if(c)try{const u=await n.getClients(c.uid),h={uid:c.uid,email:c.email,emailVerified:c.emailVerified,displayName:c.displayName,photoURL:c.photoURL,metadata:{creationTime:c.metadata.creationTime,lastSignInTime:c.metadata.lastSignInTime}};t.currentUser.value={...h,...u}}catch(u){console.error("Error fetching user profile from Firestore:",u),t.currentUser.value={uid:c.uid,email:c.email,emailVerified:c.emailVerified,displayName:c.displayName,photoURL:c.photoURL,metadata:{creationTime:c.metadata.creationTime,lastSignInTime:c.metadata.lastSignInTime}}}else t.currentUser.value=null}catch(u){console.error("Error processing auth state change:",u),t.currentUser.value=null,t.error.value=u.message}finally{t.authInitialized.value=!0,l(t.currentUser.value)}})})},async resendVerificationEmail(){t.loading.value=!0,t.error.value=null;try{if(!et.currentUser)throw new Error("No authenticated user to send verification email.");return await SR(et.currentUser),t.emailVerificationSent.value=!0,{success:!0}}catch(l){let c="Failed to send verification email.";switch(l.code){case"auth/too-many-requests":c="Too many requests. Please wait before trying again.";break;default:c=l.message||"An unknown error occurred."}throw t.error.value=c,{code:l.code,message:c,originalError:l}}finally{t.loading.value=!1}},...n,...s,...i,...r,...o}}),$x={key:0,class:"fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4"},jx={class:"container mx-auto px-4 flex flex-col md:flex-row items-center justify-between"},qx={class:"mb-4 md:mb-0 md:mr-6"},Hx={class:"text-gray-600 lora text-sm"},zx={__name:"CookieBanner",setup(t){const e=De(localStorage.getItem("cookieConsent")!==null),n=()=>{localStorage.setItem("cookieConsent","accepted"),e.value=!0},r=()=>{localStorage.setItem("cookieConsent","rejected"),e.value=!0};return(s,i)=>{const o=Sm("router-link");return e.value?Wm("",!0):(ke(),Ne("div",$x,[Y("div",jx,[Y("div",qx,[Y("p",Hx,[i[1]||(i[1]=ft(" We use cookies to enhance your experience. By continuing to visit this site, you agree to our use of cookies. ")),we(o,{to:"/cookie-policy",class:"text-[#825E3F]-color hover:underline"},{default:Tt(()=>i[0]||(i[0]=[ft(" Learn more ")])),_:1,__:[0]})])]),Y("div",{class:"flex space-x-4 border-gray-500"},[Y("button",{onClick:n,class:"bg-primary-color text-[#2d3748] px-6 py-2 rounded-full hover:bg-primary-600 transition-colors"}," Accept "),Y("button",{onClick:r,class:"border border-gray-300 text-gray-600 px-6 py-2 rounded-full hover:bg-gray-50 transition-colors"}," Reject ")])])]))}}},Wx={class:"container mx-auto px-4 py-3 flex items-center justify-between"},Kx={class:"flex items-center"},Gx={class:"hidden md:flex space-x-8 items-center"},Qx={class:"md:hidden"},Yx={class:"container mx-auto px-4 py-3 flex flex-col items-center space-y-3"},Jx={__name:"NavBar",setup(t){const e=OI(),n=De(!1),r=De(!1),s=De([{name:"Home",href:"/"},{name:"Rate Us",href:"/review-rating"},{name:"Contact",href:"/contact"}]),i=()=>{r.value=!r.value},o=()=>{n.value=window.scrollY>80};hl(()=>{window.addEventListener("scroll",o)}),qu(()=>{window.removeEventListener("scroll",o)});const l=Zh(),c=Dt(()=>!!l.user),u=async()=>{await l.logout(),e.push("/")};return(h,f)=>(ke(),Ne("div",null,[we(zx),Y("nav",{class:st(["navbar fixed w-full z-20 transition-all duration-300",{scrolled:n.value}])},[Y("div",Wx,[Y("div",Kx,[we(tt(qt),{to:"/"},{default:Tt(()=>f[5]||(f[5]=[Y("img",{src:m_,alt:"EduPro Logo",class:"w-10 md:w-12 h-auto"},null,-1)])),_:1,__:[5]}),Y("span",{class:st(["logo-text ml-3 text-2xl font-bold",n.value?"text-primary-color":"text-white","playfair"])}," EduPro ",2)]),Y("div",Gx,[(ke(!0),Ne(nt,null,rs(s.value,g=>(ke(),Gc(tt(qt),{key:g.name,to:g.href,class:st(["nav-link text-lg lora",n.value?"text-text-color":"text-white","hover:text-secondary-color transition-colors duration-200"])},{default:Tt(()=>[ft(wn(g.name),1)]),_:2},1032,["to","class"]))),128)),c.value?(ke(),Ne("button",{key:1,onClick:f[0]||(f[0]=g=>u()),class:st(["nav-link text-lg lora px-4 py-2 rounded-full",n.value?"bg-secondary-color text-white":"border border-white text-white","hover:bg-primary-color hover:border-primary-color transition-colors duration-200"])},"Logout",2)):(ke(),Ne(nt,{key:0},[we(tt(qt),{to:"/login",class:st(["nav-link text-lg lora",n.value?"text-text-color":"text-white","hover:text-secondary-color transition-colors duration-200"])},{default:Tt(()=>f[6]||(f[6]=[ft("Login")])),_:1,__:[6]},8,["class"]),we(tt(qt),{to:"/new/signup",class:st(["nav-link text-lg lora px-4 py-2 rounded-full",n.value?"bg-secondary-color text-white":"border border-white text-white","hover:bg-primary-color hover:border-primary-color transition-colors duration-200"])},{default:Tt(()=>f[7]||(f[7]=[ft("Sign Up")])),_:1,__:[7]},8,["class"])],64))]),Y("div",Qx,[Y("button",{onClick:i,class:st(["focus:outline-none",n.value?"text-primary-color":"text-white"])},f[8]||(f[8]=[Y("svg",{class:"w-8 h-8",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg"},[Y("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M4 6h16M4 12h16M4 18h16"})],-1)]),2)])]),we(HT,{name:"slide-down"},{default:Tt(()=>[xE(Y("div",{class:st(["md:hidden absolute w-full shadow-lg",n.value?"bg-white":"bg-primary-color"])},[Y("div",Yx,[(ke(!0),Ne(nt,null,rs(s.value,g=>(ke(),Gc(tt(qt),{key:g.name,to:g.href,onClick:f[1]||(f[1]=_=>r.value=!1),class:st(["block py-2 text-lg lora",n.value?"text-text-color":"text-white","hover:text-secondary-color transition-colors duration-200 w-full text-center"])},{default:Tt(()=>[ft(wn(g.name),1)]),_:2},1032,["to","class"]))),128)),c.value?(ke(),Ne("button",{key:1,onClick:f[4]||(f[4]=g=>{u(),r.value=!1}),class:st(["block py-2 text-lg lora bg-secondary-color text-white rounded-full","hover:bg-primary-color transition-colors duration-200 w-full text-center"])},"Logout")):(ke(),Ne(nt,{key:0},[we(tt(qt),{to:"/login",onClick:f[2]||(f[2]=g=>r.value=!1),class:st(["block py-2 text-lg lora",n.value?"text-text-color":"text-white","hover:text-secondary-color transition-colors duration-200 w-full text-center"])},{default:Tt(()=>f[9]||(f[9]=[ft("Login")])),_:1,__:[9]},8,["class"]),we(tt(qt),{to:"/new/signup",onClick:f[3]||(f[3]=g=>r.value=!1),class:st(["block py-2 text-lg lora bg-secondary-color text-white rounded-full","hover:bg-primary-color transition-colors duration-200 w-full text-center"])},{default:Tt(()=>f[10]||(f[10]=[ft("Sign Up")])),_:1,__:[10]})],64))])],2),[[YT,r.value]])]),_:1})],2)]))}},Xx=Zs(Jx,[["__scopeId","data-v-a5a374f1"]]),Zx={id:"testimonials",class:"py-16 bg-gradient-to-br from-gray-50 to-white"},e2={class:"container mx-auto px-4"},t2={class:"relative"},n2={class:"bg-white rounded-xl shadow-lg p-6 h-full flex flex-col justify-between border border-gray-100 transform transition-transform duration-300 hover:scale-[1.02]"},r2={class:"flex items-center mb-4"},s2={class:"mr-4 flex-shrink-0"},i2={class:"font-semibold text-gray-800 text-lg playfair"},o2={class:"text-gray-600 text-sm lora"},a2={class:"flex mt-1"},l2={class:"text-gray-700 lora text-base"},c2={key:1,class:"text-center py-10"},u2={key:2,class:"flex justify-center mt-8"},h2={class:"flex items-center"},d2=["onClick"],f2=160*60*1e3,p2={__name:"TestmonialSection",setup(t){const e=Zh(),n=Dt(()=>e.testmonials.items),r=De(0),s=De(null);let i;hl(o);async function o(){const k=localStorage.getItem("cachedTestimonials"),C=localStorage.getItem("cacheTimestamp");if(k&&C&&Date.now()-C<f2){l();return}try{e.fetchInitialPageTestmonials(),e.testmonials.total>0?(localStorage.setItem("cachedTestimonials",JSON.stringify(e.testmonials.items)),localStorage.setItem("cacheTimestamp",Date.now())):(localStorage.removeItem("cachedTestimonials"),localStorage.removeItem("cacheTimestamp"))}catch(U){console.error("Error loading testimonials:",U)}finally{l()}}function l(){c(),s.value&&n.value.length>0?g():s.value&&setTimeout(g,100)}function c(){clearInterval(i),n.value.length>1&&(i=setInterval(()=>{f()},5e3))}function u(k){r.value=k,g(),_()}function h(){r.value=r.value===0?n.value.length-1:n.value.length>0?r.value-1:0,g(),_()}function f(){r.value=n.value.length>0?r.value===n.value.length-1?0:r.value+1:0,g(),_()}function g(){if(!s.value||n.value.length===0||!s.value.children[r.value])return;const k=s.value.children[r.value],C=k.offsetLeft-(s.value.offsetWidth-k.offsetWidth)/2;s.value.scrollTo({left:C,behavior:"smooth"})}function _(){clearInterval(i),c()}const S=k=>{const C=["#a2d2ff","#cdb4db","#ffc8dd","#bde0fe","#ffadad","#fdffb6"];let U=0;for(let M=0;M<k.length;M++)U=k.charCodeAt(M)+((U<<5)-U);const D=Math.abs(U)%C.length;return C[D]};return(k,C)=>{const U=Sm("router-link");return ke(),Ne("section",Zx,[Y("div",e2,[C[5]||(C[5]=Y("div",{class:"text-center mb-12"},[Y("h2",{class:"playfair text-4xl md:text-5xl font-extrabold text-primary-color mb-4"},"What Our Students Say"),Y("p",{class:"lora text-gray-600 max-w-2xl mx-auto text-lg"},"Hear from students who have achieved academic excellence and transformed their learning journey with EduPro.")],-1)),Y("div",t2,[n.value.length>0?(ke(),Ne("div",{key:0,ref_key:"slider",ref:s,class:"testimonial-slider flex overflow-x-auto pb-8 -mx-4 px-4 hide-scrollbar snap-x snap-mandatory"},[(ke(!0),Ne(nt,null,rs(n.value,(D,M)=>(ke(),Ne("div",{key:D.id,class:"testimonial-slide flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4 snap-center"},[Y("div",n2,[Y("div",null,[Y("div",r2,[Y("div",s2,[Y("div",{class:"w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold",style:il({backgroundColor:S(D.name)})},wn(D.name.charAt(0)),5)]),Y("div",null,[Y("h4",i2,wn(D.name),1),Y("p",o2,wn(D.field||D.location),1),Y("div",a2,[(ke(),Ne(nt,null,rs(5,j=>Y("svg",{key:j,class:st(["w-5 h-5",[j<=D.rating?"text-gold-default":"text-gray-300"]]),fill:"currentColor",viewBox:"0 0 20 20"},C[0]||(C[0]=[Y("path",{d:"M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.803 2.034a1 1 0 00-.324 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.803-2.034a1 1 0 00-1.175 0l-2.803 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.324-1.118L2.207 8.72a1 1 0 01.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"},null,-1)]),2)),64))])])]),Y("p",l2,'"'+wn(D.text)+'"',1)])])]))),128))],512)):(ke(),Ne("div",c2,[C[2]||(C[2]=Y("p",{class:"lora text-gray-500 text-xl"},"No student testimonials available yet.",-1)),we(U,{to:"/review-rating",class:"lora text-gray-400 text-md mt-2"},{default:Tt(()=>C[1]||(C[1]=[ft("Check back soon or submit your own success story!")])),_:1,__:[1]})])),n.value.length>0?(ke(),Ne("div",u2,[Y("button",{onClick:h,class:"mx-2 p-3 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-secondary-color"},C[3]||(C[3]=[Y("svg",{class:"w-6 h-6 text-primary-color",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg"},[Y("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M15 19l-7-7 7-7"})],-1)])),Y("div",h2,[(ke(!0),Ne(nt,null,rs(n.value,(D,M)=>(ke(),Ne("button",{key:M,class:st(["mx-1 w-3 h-3 rounded-full transition-colors duration-300",r.value===M?"bg-primary-color":"bg-gray-300"]),onClick:j=>u(M)},null,10,d2))),128))]),Y("button",{onClick:f,class:"mx-2 p-3 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-secondary-color"},C[4]||(C[4]=[Y("svg",{class:"w-6 h-6 text-primary-color",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg"},[Y("path",{"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"M9 5l7 7-7 7"})],-1)]))])):Wm("",!0)])])])}}},g2=Zs(p2,[["__scopeId","data-v-d8e00302"]]),m2={class:"bg-gray-50 border-t border-gray-200"},_2={class:"container mx-auto px-4 py-12"},y2={class:"grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"},v2={class:"md:col-span-1"},w2={class:"flex items-center mb-4"},E2={class:"space-y-2"},T2={class:"flex space-x-4"},I2=["href"],A2={class:"sr-only"},b2={class:"pt-8 text-center text-gray-600 text-sm lora"},R2={class:"mb-2"},S2=["href"],C2={class:"mb-2"},P2=["href"],k2={class:"pt-8 text-center text-gray-600 text-sm lora"},x2="264813540304",O2={__name:"Footer",setup(t){const e=De([{name:"Home",href:"/"},{name:"Contact",href:"/contact"}]),n=De([{name:"Facebook",url:"#",icon:""}]),r=encodeURIComponent("I got your number via the EduPro website, I want to talk about your service."),s=Dt(()=>`https://wa.me/${x2}?text=${r}`);return(i,o)=>(ke(),Ne("section",m2,[Y("div",_2,[Y("div",y2,[Y("div",v2,[Y("div",w2,[we(tt(qt),{to:"/"},{default:Tt(()=>o[0]||(o[0]=[Y("img",{src:m_,alt:"Edupro Logo",class:"relative w-38 md:68 h-auto"},null,-1)])),_:1,__:[0]})]),o[1]||(o[1]=Y("p",{class:"text-gray-600 text-sm lora"}," Empowering academic excellence through innovative learning solutions and expert guidance. ",-1))]),Y("div",null,[o[2]||(o[2]=Y("h4",{class:"playfair text-lg font-semibold mb-4 text-primary-color"},"Quick Links",-1)),Y("ul",E2,[(ke(!0),Ne(nt,null,rs(e.value,l=>(ke(),Ne("li",{key:l.name},[we(tt(qt),{to:l.href,class:"text-gray-600 hover:text-secondary-color transition-colors lora text-sm"},{default:Tt(()=>[ft(wn(l.name),1)]),_:2},1032,["to"])]))),128))])]),o[4]||(o[4]=pl('<div data-v-0c8a5aa1><h4 class="playfair text-lg font-semibold mb-4 text-primary-color" data-v-0c8a5aa1>Contact Us</h4><ul class="space-y-2" data-v-0c8a5aa1><li class="flex items-center text-gray-600 lora text-sm" data-v-0c8a5aa1><svg class="w-4 h-4 mr-2 text-secondary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-0c8a5aa1><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" data-v-0c8a5aa1></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" data-v-0c8a5aa1></path></svg> Rundu, Kavango East </li><li class="flex items-center text-gray-600 lora text-sm" data-v-0c8a5aa1><svg class="w-4 h-4 mr-2 text-secondary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-0c8a5aa1><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" data-v-0c8a5aa1></path></svg><a href="tel:+264815661192" class="hover:text-primary-color transition-colors" data-v-0c8a5aa1>+264 81 566 1192</a></li><li class="flex items-center text-gray-600 lora text-sm" data-v-0c8a5aa1><svg class="w-4 h-4 mr-2 text-secondary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-0c8a5aa1><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" data-v-0c8a5aa1></path></svg><a href="tel:+264814489950" class="hover:text-primary-color transition-colors" data-v-0c8a5aa1>+264 81 448 9950</a></li><li class="flex items-center text-gray-600 lora text-sm" data-v-0c8a5aa1><svg class="w-4 h-4 mr-2 text-secondary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-0c8a5aa1><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" data-v-0c8a5aa1></path></svg><a href="mailto:info@eduprowriter.co" class="hover:text-primary-color transition-colors" data-v-0c8a5aa1>info@eduprowriter.co</a></li></ul></div>',1)),Y("div",null,[o[3]||(o[3]=Y("h4",{class:"playfair text-lg font-semibold mb-4 text-primary-color"},"Connect With Us",-1)),Y("div",T2,[(ke(!0),Ne(nt,null,rs(n.value,l=>(ke(),Ne("a",{key:l.name,href:l.url,target:"_blank",class:"text-gray-600 hover:text-secondary-color transition-colors"},[Y("span",A2,wn(l.name),1)],8,I2))),128))])])]),Y("div",b2,[Y("p",R2,[o[5]||(o[5]=ft(" Designed & Developed by ")),Y("a",{href:s.value,target:"_blank",class:"text-secondary-color hover:text-primary-color transition-colors font-medium"}," Totisoft CC. ",8,S2)]),Y("p",C2,[Y("a",{href:s.value,target:"_blank",class:"text-secondary-color hover:text-primary-color transition-colors font-medium"}," Send a message ",8,P2)])]),Y("div",k2,[Y("p",null,[ft(" © "+wn(new Date().getFullYear())+" EduPro Learning & Innovation Center CC. All rights reserved. ",1),we(tt(qt),{to:"/privacy",class:"text-secondary-color hover:text-primary-color transition-colors ml-2"},{default:Tt(()=>o[6]||(o[6]=[ft("Privacy Policy")])),_:1,__:[6]}),o[8]||(o[8]=ft(" | ")),we(tt(qt),{to:"/terms_of_service",class:"text-secondary-color hover:text-primary-color transition-colors"},{default:Tt(()=>o[7]||(o[7]=[ft("Terms of Service")])),_:1,__:[7]})])])])]))}},D2=Zs(O2,[["__scopeId","data-v-0c8a5aa1"]]),V2={class:"relative h-screen parallax-container overflow-hidden"},N2={class:"container mx-auto px-4 relative z-10 h-full flex items-center justify-center text-center"},L2={__name:"LandingPage",setup(t){return De(!1),De(!1),De([{name:"Home",href:"#"},{name:"Services",href:"#services"},{name:"About Us",href:"#about"},{name:"Consultants",href:"#consultants"},{name:"Contact",href:"#contact"}]),De([{title:"Academic Consulting",description:"Get personalized guidance from our expert consultants to improve your academic performance.",icon:"book"}]),(e,n)=>(ke(),Ne("div",null,[we(Xx),Y("div",V2,[n[3]||(n[3]=Y("img",{class:"absolute w-full h-full object-cover parallax-background",src:DI,alt:"Hero Background"},null,-1)),n[4]||(n[4]=Y("div",{class:"hero-overlay absolute inset-0 bg-black opacity-60"},null,-1)),Y("div",N2,[Y("div",{class:st(["hero-content max-w-4xl text-white transform translate-y-0 opacity-100 transition-transform transition-opacity duration-700 ease-out",{"animate-hero-content":!0}])},[n[1]||(n[1]=Y("h1",{class:"playfair text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg"}," Empowering Academic Success ",-1)),n[2]||(n[2]=Y("p",{class:"lora text-lg md:text-xl lg:text-2xl mb-10 opacity-95 drop-shadow"}," Upload your assignments, get expert support, and achieve academic excellence with our elite consultants. ",-1)),we(tt(qt),{to:"/new/signup",class:"cta-button inline-block text-white font-extrabold py-4 px-12 rounded-full text-xl uppercase tracking-wide shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-opacity-75"},{default:Tt(()=>n[0]||(n[0]=[ft(" Upload Your Work Now ")])),_:1,__:[0]})])]),n[5]||(n[5]=Y("div",{class:"absolute bottom-0 left-0 w-full overflow-hidden",style:{height:"70px"}},[Y("svg",{class:"absolute bottom-0 w-full",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 1440 320"},[Y("path",{fill:"#ffffff","fill-opacity":"1",d:"M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"})])],-1))]),we(jI),we(g2),we(D2)]))}},M2=Zs(L2,[["__scopeId","data-v-2c8dfa95"]]),gw=kI({history:aI("/"),routes:[{path:"/",name:"home",component:M2},{path:"/review-rating",name:"Reviews",component:()=>Jt(()=>import("./TestmonialForm-BAU54pn9.js"),__vite__mapDeps([0,1]))},{path:"/login",name:"login",component:()=>Jt(()=>import("./LoginView-BlmPPS0I.js"),__vite__mapDeps([2,3]))},{path:"/reset-password",name:"ResetPassword",component:()=>Jt(()=>import("./ResetPassword-Bdb_Hdem.js"),__vite__mapDeps([4,3]))},{path:"/new/signup",name:"signup",component:()=>Jt(()=>import("./RegisterView-BpPtbcde.js"),__vite__mapDeps([5,6]))},{path:"/users/panel",name:"userPanel",component:()=>Jt(()=>import("./CustomerDashboard-COgeVdiB.js"),__vite__mapDeps([7,8])),meta:{requiresAuth:!0},children:[{path:"",name:"Panel",component:()=>Jt(()=>import("./Dashboard-D5fNPjLz.js"),[])},{path:"/users/panel/rate-us",name:"Leave a testmonial",component:()=>Jt(()=>import("./TestmonialForm-BAU54pn9.js"),__vite__mapDeps([0,1]))},{path:"/users/panel/submit-work",name:"Submit Work",component:()=>Jt(()=>import("./SubmitWork-BBvv7vIp.js"),__vite__mapDeps([9,10,11]))},{path:"/users/panel/my-submissions",name:"Submissions",component:()=>Jt(()=>import("./Submissions--oRFl7Oh.js"),__vite__mapDeps([12,10,11,13]))}]},{path:"/contact",name:"contact",component:()=>Jt(()=>import("./ContactUs-DoEPY0aW.js"),__vite__mapDeps([14,15]))},{path:"/privacy",name:"privacy",component:()=>Jt(()=>import("./PrivacyPolicy-mpNUWFf1.js"),__vite__mapDeps([16,17]))},{path:"/terms_of_service",name:"terms",component:()=>Jt(()=>import("./TermsService-BqP5S-4G.js"),[])}]});gw.beforeEach(async(t,e,n)=>{const r=Zh();r.authInitialized||await r.fetchUser();const s=!!r.currentUser;if(t.path.startsWith("/users")&&!s)return n("/login");if(s&&t.path.startsWith("/login"))return n("/users/panel");n()});const U2={__name:"App",setup(t){return(e,n)=>(ke(),Ne("div",null,[we(tt(g_))]))}},ed=v0(U2);ed.use(T0());ed.use(gw);ed.mount("#app");export{il as A,f0 as B,h0 as C,j2 as D,Rm as E,nt as F,Sm as G,Tx as H,K2 as I,z2 as J,W2 as K,Gv as L,ur as M,kt as N,qt as R,HT as T,Zs as _,De as a,Ne as b,Dt as c,Y as d,we as e,Wm as f,xE as g,ft as h,rs as i,Tt as j,F2 as k,m_ as l,pl as m,st as n,ke as o,tt as p,OI as q,po as r,H2 as s,wn as t,Zh as u,Cf as v,$2 as w,hl as x,Li as y,B2 as z};
