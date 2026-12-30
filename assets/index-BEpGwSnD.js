import{e as pE,K as Px,p as zx,r as Ix,_ as Bx}from"./cubing-BjFJW6N1.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();const Fx="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='none'%3e%3ctitle%3eRubik%20Timer%3c/title%3e%3cpath%20d='M27%205h10M32%206v6M51%2015l4-4'%20stroke='%23ffd13b'%20stroke-width='6'%20stroke-linecap='round'/%3e%3crect%20x='5'%20y='10'%20width='54'%20height='53'%20rx='13'%20fill='%2310131b'/%3e%3cg%20stroke='%2310131b'%20stroke-width='1'%3e%3crect%20x='8'%20y='13'%20width='15'%20height='15'%20rx='4'%20fill='%23f75950'/%3e%3crect%20x='24.5'%20y='13'%20width='15'%20height='15'%20rx='4'%20fill='%23ffd13b'/%3e%3crect%20x='41'%20y='13'%20width='15'%20height='15'%20rx='4'%20fill='%23f4f7ff'/%3e%3crect%20x='8'%20y='29.5'%20width='15'%20height='15'%20rx='4'%20fill='%23ff913c'/%3e%3crect%20x='41'%20y='29.5'%20width='15'%20height='15'%20rx='4'%20fill='%23438fff'/%3e%3crect%20x='8'%20y='46'%20width='15'%20height='14'%20rx='4'%20fill='%23f4f7ff'/%3e%3crect%20x='24.5'%20y='46'%20width='15'%20height='14'%20rx='4'%20fill='%23438fff'/%3e%3crect%20x='41'%20y='46'%20width='15'%20height='14'%20rx='4'%20fill='%2343c781'/%3e%3c/g%3e%3ccircle%20cx='32'%20cy='37'%20r='14'%20fill='%2310131b'/%3e%3cpath%20d='M32%2028v9l7%204'%20stroke='%23fff'%20stroke-width='4'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";function mE(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var sd={exports:{}},se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bv;function Hx(){if(bv)return se;bv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function x(N){return N===null||typeof N!="object"?null:(N=S&&N[S]||N["@@iterator"],typeof N=="function"?N:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function I(N,j,gt){this.props=N,this.context=j,this.refs=E,this.updater=gt||R}I.prototype.isReactComponent={},I.prototype.setState=function(N,j){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,j,"setState")},I.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function U(){}U.prototype=I.prototype;function w(N,j,gt){this.props=N,this.context=j,this.refs=E,this.updater=gt||R}var et=w.prototype=new U;et.constructor=w,M(et,I.prototype),et.isPureReactComponent=!0;var B=Array.isArray;function O(){}var P={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function T(N,j,gt){var dt=gt.ref;return{$$typeof:o,type:N,key:j,ref:dt!==void 0?dt:null,props:gt}}function z(N,j){return T(N.type,j,N.props)}function W(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function G(N){var j={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(gt){return j[gt]})}var it=/\/+/g;function pt(N,j){return typeof N=="object"&&N!==null&&N.key!=null?G(""+N.key):j.toString(36)}function X(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(O,O):(N.status="pending",N.then(function(j){N.status==="pending"&&(N.status="fulfilled",N.value=j)},function(j){N.status==="pending"&&(N.status="rejected",N.reason=j)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function ht(N,j,gt,dt,bt){var wt=typeof N;(wt==="undefined"||wt==="boolean")&&(N=null);var nt=!1;if(N===null)nt=!0;else switch(wt){case"bigint":case"string":case"number":nt=!0;break;case"object":switch(N.$$typeof){case o:case e:nt=!0;break;case v:return nt=N._init,ht(nt(N._payload),j,gt,dt,bt)}}if(nt)return bt=bt(N),nt=dt===""?"."+pt(N,0):dt,B(bt)?(gt="",nt!=null&&(gt=nt.replace(it,"$&/")+"/"),ht(bt,j,gt,"",function(Nt){return Nt})):bt!=null&&(W(bt)&&(bt=z(bt,gt+(bt.key==null||N&&N.key===bt.key?"":(""+bt.key).replace(it,"$&/")+"/")+nt)),j.push(bt)),1;nt=0;var k=dt===""?".":dt+":";if(B(N))for(var st=0;st<N.length;st++)dt=N[st],wt=k+pt(dt,st),nt+=ht(dt,j,gt,wt,bt);else if(st=x(N),typeof st=="function")for(N=st.call(N),st=0;!(dt=N.next()).done;)dt=dt.value,wt=k+pt(dt,st++),nt+=ht(dt,j,gt,wt,bt);else if(wt==="object"){if(typeof N.then=="function")return ht(X(N),j,gt,dt,bt);throw j=String(N),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return nt}function J(N,j,gt){if(N==null)return N;var dt=[],bt=0;return ht(N,dt,"","",function(wt){return j.call(gt,wt,bt++)}),dt}function Mt(N){if(N._status===-1){var j=N._result,gt=j();gt.then(function(dt){(N._status===0||N._status===-1)&&(N._status=1,N._result=dt,gt.status===void 0&&(gt.status="fulfilled",gt.value=dt))},function(dt){(N._status===0||N._status===-1)&&(N._status=2,N._result=dt,gt.status===void 0&&(gt.status="rejected",gt.reason=dt))}),N._status===-1&&(N._status=0,N._result=gt)}if(N._status===1)return N._result.default;throw N._result}var Et=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Lt(N){var j=P.T,gt={};gt.types=j!==null?j.types:null,P.T=gt;try{var dt=N(),bt=P.S;bt!==null&&bt(gt,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(O,Et)}catch(wt){Et(wt)}finally{j!==null&&gt.types!==null&&(j.types=gt.types),P.T=j}}function Jt(N){var j=P.T;if(j!==null){var gt=j.types;gt===null?j.types=[N]:gt.indexOf(N)===-1&&gt.push(N)}else Lt(Jt.bind(null,N))}var oe={map:J,forEach:function(N,j,gt){J(N,function(){j.apply(this,arguments)},gt)},count:function(N){var j=0;return J(N,function(){j++}),j},toArray:function(N){return J(N,function(j){return j})||[]},only:function(N){if(!W(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return se.Activity=g,se.Children=oe,se.Component=I,se.Fragment=i,se.Profiler=l,se.PureComponent=w,se.StrictMode=r,se.Suspense=p,se.ViewTransition=y,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,se.__COMPILER_RUNTIME={__proto__:null,c:function(N){return P.H.useMemoCache(N)}},se.addTransitionType=Jt,se.cache=function(N){return function(){return N.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(N,j,gt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var dt=M({},N.props),bt=N.key;if(j!=null)for(wt in j.key!==void 0&&(bt=""+j.key),j)!A.call(j,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&j.ref===void 0||(dt[wt]=j[wt]);var wt=arguments.length-2;if(wt===1)dt.children=gt;else if(1<wt){for(var nt=Array(wt),k=0;k<wt;k++)nt[k]=arguments[k+2];dt.children=nt}return T(N.type,bt,dt)},se.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:c,_context:N},N},se.createElement=function(N,j,gt){var dt,bt={},wt=null;if(j!=null)for(dt in j.key!==void 0&&(wt=""+j.key),j)A.call(j,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(bt[dt]=j[dt]);var nt=arguments.length-2;if(nt===1)bt.children=gt;else if(1<nt){for(var k=Array(nt),st=0;st<nt;st++)k[st]=arguments[st+2];bt.children=k}if(N&&N.defaultProps)for(dt in nt=N.defaultProps,nt)bt[dt]===void 0&&(bt[dt]=nt[dt]);return T(N,wt,bt)},se.createRef=function(){return{current:null}},se.forwardRef=function(N){return{$$typeof:d,render:N}},se.isValidElement=W,se.lazy=function(N){return{$$typeof:v,_payload:{_status:-1,_result:N},_init:Mt}},se.memo=function(N,j){return{$$typeof:m,type:N,compare:j===void 0?null:j}},se.startTransition=Lt,se.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},se.use=function(N){return P.H.use(N)},se.useActionState=function(N,j,gt){return P.H.useActionState(N,j,gt)},se.useCallback=function(N,j){return P.H.useCallback(N,j)},se.useContext=function(N){return P.H.useContext(N)},se.useDebugValue=function(){},se.useDeferredValue=function(N,j){return P.H.useDeferredValue(N,j)},se.useEffect=function(N,j){return P.H.useEffect(N,j)},se.useEffectEvent=function(N){return P.H.useEffectEvent(N)},se.useId=function(){return P.H.useId()},se.useImperativeHandle=function(N,j,gt){return P.H.useImperativeHandle(N,j,gt)},se.useInsertionEffect=function(N,j){return P.H.useInsertionEffect(N,j)},se.useLayoutEffect=function(N,j){return P.H.useLayoutEffect(N,j)},se.useMemo=function(N,j){return P.H.useMemo(N,j)},se.useOptimistic=function(N,j){return P.H.useOptimistic(N,j)},se.useReducer=function(N,j,gt){return P.H.useReducer(N,j,gt)},se.useRef=function(N){return P.H.useRef(N)},se.useState=function(N){return P.H.useState(N)},se.useSyncExternalStore=function(N,j,gt){return P.H.useSyncExternalStore(N,j,gt)},se.useTransition=function(){return P.H.useTransition()},se.version="19.3.1",se}var Av;function im(){return Av||(Av=1,sd.exports=Hx()),sd.exports}var Yt=im();const L=mE(Yt);var od={exports:{}},cl={},ld={exports:{}},ud={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rv;function Gx(){return Rv||(Rv=1,(function(o){function e(X,ht){var J=X.length;X.push(ht);t:for(;0<J;){var Mt=J-1>>>1,Et=X[Mt];if(0<l(Et,ht))X[Mt]=ht,X[J]=Et,J=Mt;else break t}}function i(X){return X.length===0?null:X[0]}function r(X){if(X.length===0)return null;var ht=X[0],J=X.pop();if(J!==ht){X[0]=J;t:for(var Mt=0,Et=X.length,Lt=Et>>>1;Mt<Lt;){var Jt=2*(Mt+1)-1,oe=X[Jt],N=Jt+1,j=X[N];if(0>l(oe,J))N<Et&&0>l(j,oe)?(X[Mt]=j,X[N]=J,Mt=N):(X[Mt]=oe,X[Jt]=J,Mt=Jt);else if(N<Et&&0>l(j,J))X[Mt]=j,X[N]=J,Mt=N;else break t}}return ht}function l(X,ht){var J=X.sortIndex-ht.sortIndex;return J!==0?J:X.id-ht.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,g=null,y=3,S=!1,x=!1,R=!1,M=!1,E=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function w(X){for(var ht=i(m);ht!==null;){if(ht.callback===null)r(m);else if(ht.startTime<=X)r(m),ht.sortIndex=ht.expirationTime,e(p,ht);else break;ht=i(m)}}function et(X){if(R=!1,w(X),!x)if(i(p)!==null)x=!0,B||(B=!0,W());else{var ht=i(m);ht!==null&&pt(et,ht.startTime-X)}}var B=!1,O=-1,P=5,A=-1;function T(){return M?!0:!(o.unstable_now()-A<P)}function z(){if(M=!1,B){var X=o.unstable_now();A=X;var ht=!0;try{t:{x=!1,R&&(R=!1,I(O),O=-1),S=!0;var J=y;try{e:{for(w(X),g=i(p);g!==null&&!(g.expirationTime>X&&T());){var Mt=g.callback;if(typeof Mt=="function"){g.callback=null,y=g.priorityLevel;var Et=Mt(g.expirationTime<=X);if(X=o.unstable_now(),typeof Et=="function"){g.callback=Et,w(X),ht=!0;break e}g===i(p)&&r(p),w(X)}else r(p);g=i(p)}if(g!==null)ht=!0;else{var Lt=i(m);Lt!==null&&pt(et,Lt.startTime-X),ht=!1}}break t}finally{g=null,y=J,S=!1}ht=void 0}}finally{ht?W():B=!1}}}var W;if(typeof U=="function")W=function(){U(z)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,it=G.port2;G.port1.onmessage=z,W=function(){it.postMessage(null)}}else W=function(){E(z,0)};function pt(X,ht){O=E(function(){X(o.unstable_now())},ht)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(X){switch(y){case 1:case 2:case 3:var ht=3;break;default:ht=y}var J=y;y=ht;try{return X()}finally{y=J}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(X,ht){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var J=y;y=X;try{return ht()}finally{y=J}},o.unstable_scheduleCallback=function(X,ht,J){var Mt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?Mt+J:Mt):J=Mt,X){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=J+Et,X={id:v++,callback:ht,priorityLevel:X,startTime:J,expirationTime:Et,sortIndex:-1},J>Mt?(X.sortIndex=J,e(m,X),i(p)===null&&X===i(m)&&(R?(I(O),O=-1):R=!0,pt(et,J-Mt))):(X.sortIndex=Et,e(p,X),x||S||(x=!0,B||(B=!0,W()))),X},o.unstable_shouldYield=T,o.unstable_wrapCallback=function(X){var ht=y;return function(){var J=y;y=ht;try{return X.apply(this,arguments)}finally{y=J}}}})(ud)),ud}var Cv;function Vx(){return Cv||(Cv=1,ld.exports=Gx()),ld.exports}var cd={exports:{}},bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wv;function kx(){if(wv)return bn;wv=1;var o=im();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)g+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:v,containerInfo:g,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,bn.browser=function(v){return{$$typeof:c,_reason:v}},bn.createPortal=function(v,g){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(v,g,null,y)},bn.flushSync=function(v){var g=p.T,y=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=g,r.p=y,r.d.f()}},bn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(v,g))},bn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},bn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var y=g.as,S=m(y,g.crossOrigin),x=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;y==="style"?r.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:x,fetchPriority:R}):y==="script"&&r.d.X(v,{crossOrigin:S,integrity:x,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},bn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var y=m(g.as,g.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(v)},bn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var y=g.as,S=m(y,g.crossOrigin);r.d.L(v,y,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},bn.preloadModule=function(v,g){if(typeof v=="string")if(g){var y=m(g.as,g.crossOrigin);r.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(v)},bn.requestFormReset=function(v){r.d.r(v)},bn.unstable_batchedUpdates=function(v,g){return v(g)},bn.useFormState=function(v,g,y){return p.H.useFormState(v,g,y)},bn.useFormStatus=function(){return p.H.useHostTransitionStatus()},bn.version="19.3.1",bn}var Dv;function Xx(){if(Dv)return cd.exports;Dv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),cd.exports=kx(),cd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nv;function qx(){if(Nv)return cl;Nv=1;var o=Vx(),e=im(),i=Xx();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===s)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var _=!1,b=u.child;b;){if(b===a){_=!0,a=u,s=f;break}if(b===s){_=!0,s=u,a=f;break}b=b.sibling}if(!_){for(b=f.child;b;){if(b===a){_=!0,a=f,s=u;break}if(b===s){_=!0,s=f,a=u;break}b=b.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,s,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,s,u,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function x(t){var n=[null,null],a=y(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var E=null,I=null;function U(t,n,a){return t===a?!0:t===n?(E=t,!0):!1}function w(t,n,a){return t===a?(I=t,!1):t===n?(I!==null&&(E=t),!0):!1}function et(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,P=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),G=Symbol.for("react.profiler"),it=Symbol.for("react.consumer"),pt=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),ht=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Lt=Symbol.for("react.activity"),Jt=Symbol.for("react.legacy_hidden"),oe=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),gt=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function wt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case z:return"Fragment";case G:return"Profiler";case W:return"StrictMode";case ht:return"Suspense";case J:return"SuspenseList";case Lt:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case pt:return t.displayName||"Context";case it:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:wt(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return wt(t(n))}catch{}}return null}var nt=Array.isArray,k=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,st=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt={pending:!1,data:null,method:null,action:null},q=[],Ce=-1;function re(t){return{current:t}}function Ut(t){0>Ce||(t.current=q[Ce],q[Ce]=null,Ce--)}function At(t,n){Ce++,q[Ce]=t.current,t.current=n}var Me=re(null),te=re(null),F=re(null),C=re(null);function ot(t,n){switch(At(F,n),At(te,t),At(Me,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?O0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=O0(n),t=P0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ut(Me),At(Me,t)}function St(){Ut(Me),Ut(te),Ut(F)}function Tt(t){var n=t.memoizedState;n!==null&&(Fs._currentValue=n.memoizedState,At(C,t)),n=Me.current;var a=P0(n,t.type);n!==a&&(At(te,t),At(Me,a))}function yt(t){te.current===t&&(Ut(Me),Ut(te)),C.current===t&&(Ut(C),Fs._currentValue=Nt)}var Kt,Pt;function Ft(t){if(Kt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Kt=n&&n[1]||"",Pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Kt+t+Pt}var ye=!1;function Rt(t,n){if(!t||ye)return"";ye=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Dt){var Z=Dt}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Dt){Z=Dt}vt=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){Z=Dt}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Dt){if(Dt&&Z&&typeof Dt.stack=="string")return[Dt.stack,Z.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),_=f[0],b=f[1];if(_&&b){var H=_.split(`
`),Q=b.split(`
`);for(u=s=0;s<H.length&&!H[s].includes("DetermineComponentFrameRoot");)s++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(s===H.length||u===Q.length)for(s=H.length-1,u=Q.length-1;1<=s&&0<=u&&H[s]!==Q[u];)u--;for(;1<=s&&0<=u;s--,u--)if(H[s]!==Q[u]){if(s!==1||u!==1)do if(s--,u--,0>u||H[s]!==Q[u]){var lt=`
`+H[s].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=s&&0<=u);break}}}finally{ye=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ft(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return Ft(t.type);case 16:return Ft("Lazy");case 13:return t.child!==n&&n!==null?Ft("Suspense Fallback"):Ft("Suspense");case 19:return Ft("SuspenseList");case 0:case 15:return Rt(t.type,!1);case 11:return Rt(t.type.render,!1);case 1:return Rt(t.type,!0);case 31:return Ft("Activity");case 30:return Ft("ViewTransition");default:return""}}function ne(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ae=Object.prototype.hasOwnProperty,kt=o.unstable_scheduleCallback,ve=o.unstable_cancelCallback,ce=o.unstable_shouldYield,Be=o.unstable_requestPaint,Y=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,mt=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,It=o.unstable_NormalPriority,Gt=o.unstable_LowPriority,le=o.unstable_IdlePriority,je=o.log,pn=o.unstable_setDisableYieldValue,be=null,We=null;function mn(t){if(typeof je=="function"&&pn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(be,t)}catch{}}var An=Math.clz32?Math.clz32:yo,bl=Math.log,Qi=Math.LN2;function yo(t){return t>>>=0,t===0?32:31-(bl(t)/Qi|0)|0}var mr=256,gr=262144,Ji=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function $i(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~f,s!==0?u=Pi(s):(_&=b,_!==0?u=Pi(_):a||(a=b&~t,a!==0&&(u=Pi(a))))):(b=s&~f,b!==0?u=Pi(b):_!==0?u=Pi(_):a||(a=s&~t,a!==0&&(u=Pi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ra(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Eo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-An(a),u=1<<s;n|=t[s],a&=~u}return n}function Oc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Al(){var t=Ji;return Ji<<=1,(Ji&62914560)===0&&(Ji=4194304),t}function So(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function D(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function $(t,n,a,s,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,H=t.expirationTimes,Q=t.hiddenUpdates;for(a=_&~a;0<a;){var lt=31-An(a),vt=1<<lt;b[lt]=0,H[lt]=-1;var Z=Q[lt];if(Z!==null)for(Q[lt]=null,lt=0;lt<Z.length;lt++){var rt=Z[lt];rt!==null&&(rt.lane&=-536870913)}a&=~vt}s!==0&&ct(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function ct(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-An(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function ft(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-An(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function tt(t,n){var a=n&-n;return a=(a&42)!==0?1:Ct(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ct(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Bt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function jt(){var t=st.p;return t!==0?t:(t=window.event,t===void 0?32:vv(t.type))}function Zt(t,n){var a=st.p;try{return st.p=t,n()}finally{st.p=a}}var ee=Math.random().toString(36).slice(2),Qt="__reactFiber$"+ee,Ht="__reactProps$"+ee,me="__reactContainer$"+ee,Oe="__reactEvents$"+ee,ke="__reactListeners$"+ee,Rn="__reactHandles$"+ee,we="__reactResources$"+ee,Wt="__reactMarker$"+ee,Hn="__reactLoad$"+ee;function Ae(t){delete t[Qt],delete t[Ht],delete t[ke],delete t[Rn]}function ln(t){var n;if(n=t[Qt])return n;for(var a=t.parentNode;a;){if(n=a[me]||a[Qt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=J0(t);t!==null;){if(a=t[Qt])return a;t=J0(t)}return n}t=a,a=t.parentNode}return null}function Kn(t){if(t=t[Qt]||t[me]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function un(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ci(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ue(t){t[Wt]=!0}function Qn(t){t[Hn]=void 0}var Ca=new Set,Un={};function Cn(t,n){Ln(t,n),Ln(t+"Capture",n)}function Ln(t,n){for(Un[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var Rl=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vm={},ym={};function tS(t){return ae.call(ym,t)?!0:ae.call(vm,t)?!1:Rl.test(t)?ym[t]=!0:(vm[t]=!0,!1)}var Ne=!1;function Em(){var t=Ne;return Ne=!1,t}function Cl(t,n,a){if(tS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function wl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ta(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function Jn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Sm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function eS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Pc(t){if(!t._valueTracker){var n=Sm(t)?"checked":"value";t._valueTracker=eS(t,n,""+t[n])}}function Mm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Sm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var nS=/[\n"\\]/g;function fi(t){return t.replace(nS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function zc(t,n,a,s,u,f,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Jn(n)):t.value!==""+Jn(n)&&(t.value=""+Jn(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Ic(t,Jn(t.value)):Ic(t,Jn(n)):a!=null?Ic(t,Jn(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Jn(b):t.removeAttribute("name")}function xm(t,n,a,s,u,f,_,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Pc(t);return}a=a!=null?""+Jn(a):"",n=n!=null?""+Jn(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Pc(t)}function Ic(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function is(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+Jn(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Tm(t,n,a){if(n!=null&&(n=""+Jn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Jn(a):""}function bm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(nt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Jn(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Pc(t)}function as(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var iS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Am(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||iS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Rm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ne=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(Am(t,u,s),Ne=!0)}else for(var f in n)n.hasOwnProperty(f)&&Am(t,f,n[f])}function Bc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var aS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),rS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dl(t){return rS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Fc=null;function Hc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rs=null,ss=null;function Cm(t){var n=Kn(t);if(n&&(t=n.stateNode)){var a=t[Ht]||null;t:switch(t=n.stateNode,n.type){case"input":if(zc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Ht]||null;if(!u)throw Error(r(90));zc(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Mm(s)}break t;case"textarea":Tm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&is(t,!!a.multiple,n,!1)}}}var Gc=!1;function wm(t,n,a){if(Gc)return t(n,a);Gc=!0;try{var s=t(n);return s}finally{if(Gc=!1,(rs!==null||ss!==null)&&(Du(),rs&&(n=rs,t=ss,ss=rs=null,Cm(n),t)))for(n=0;n<t.length;n++)Cm(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ht]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vc=!1;if(ea)try{var xo={};Object.defineProperty(xo,"passive",{get:function(){Vc=!0}}),window.addEventListener("test",xo,xo),window.removeEventListener("test",xo,xo)}catch{Vc=!1}var wa=null,kc=null,Nl=null;function Dm(){if(Nl)return Nl;var t,n=kc,a=n.length,s,u="value"in wa?wa.value:wa.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===u[f-s];s++);return Nl=u.slice(t,1<s?1-s:void 0)}function Ul(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ll(){return!0}function Nm(){return!1}function On(t){function n(a,s,u,f,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Ll:Nm,this.isPropagationStopped=Nm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ol=On(Da),To=O({},Da,{view:0,detail:0}),sS=On(To),Xc,qc,bo,Pl=O({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bo&&(bo&&t.type==="mousemove"?(Xc=t.screenX-bo.screenX,qc=t.screenY-bo.screenY):qc=Xc=0,bo=t),Xc)},movementY:function(t){return"movementY"in t?t.movementY:qc}}),Um=On(Pl),oS=O({},Pl,{dataTransfer:0}),lS=On(oS),uS=O({},To,{relatedTarget:0}),Yc=On(uS),cS=O({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),fS=On(cS),hS=O({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),dS=On(hS),pS=O({},Da,{data:0}),Lm=On(pS),mS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_S={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=_S[t])?!!n[t]:!1}function Wc(){return vS}var yS=O({},To,{key:function(t){if(t.key){var n=mS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ul(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?gS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(t){return t.type==="keypress"?Ul(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ul(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ES=On(yS),SS=O({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Om=On(SS),MS=O({},Da,{submitter:0}),xS=On(MS),TS=O({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),bS=On(TS),AS=O({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),RS=On(AS),CS=O({},Pl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),wS=On(CS),DS=O({},Da,{newState:0,oldState:0,source:0}),NS=On(DS),US=[9,13,27,32],jc=ea&&"CompositionEvent"in window,Ao=null;ea&&"documentMode"in document&&(Ao=document.documentMode);var LS=ea&&"TextEvent"in window&&!Ao,Pm=ea&&(!jc||Ao&&8<Ao&&11>=Ao),zm=" ",Im=!1;function Bm(t,n){switch(t){case"keyup":return US.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var os=!1;function OS(t,n){switch(t){case"compositionend":return Fm(n);case"keypress":return n.which!==32?null:(Im=!0,zm);case"textInput":return t=n.data,t===zm&&Im?null:t;default:return null}}function PS(t,n){if(os)return t==="compositionend"||!jc&&Bm(t,n)?(t=Dm(),Nl=kc=wa=null,os=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Pm&&n.locale!=="ko"?null:n.data;default:return null}}var zS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!zS[t.type]:n==="textarea"}function Gm(t,n,a,s){rs?ss?ss.push(s):ss=[s]:rs=s,n=zu(n,"onChange"),0<n.length&&(a=new Ol("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Ro=null,Co=null;function IS(t){C0(t,0)}function zl(t){var n=un(t);if(Mm(n))return t}function Vm(t,n){if(t==="change")return n}var km=!1;if(ea){var Zc;if(ea){var Kc="oninput"in document;if(!Kc){var Xm=document.createElement("div");Xm.setAttribute("oninput","return;"),Kc=typeof Xm.oninput=="function"}Zc=Kc}else Zc=!1;km=Zc&&(!document.documentMode||9<document.documentMode)}function qm(){Ro&&(Ro.detachEvent("onpropertychange",Ym),Co=Ro=null)}function Ym(t){if(t.propertyName==="value"&&zl(Co)){var n=[];Gm(n,Co,t,Hc(t)),wm(IS,n)}}function BS(t,n,a){t==="focusin"?(qm(),Ro=n,Co=a,Ro.attachEvent("onpropertychange",Ym)):t==="focusout"&&qm()}function FS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zl(Co)}function HS(t,n){if(t==="click")return zl(n)}function GS(t,n){if(t==="input"||t==="change")return zl(n)}function VS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var $n=typeof Object.is=="function"?Object.is:VS;function wo(t,n){if($n(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!ae.call(n,u)||!$n(t[u],n[u]))return!1}return!0}function Qc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Wm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function jm(t,n){var a=Wm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Wm(a)}}function Zm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Zm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Km(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Qc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Qc(t.document)}return n}function Jc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var kS=ea&&"documentMode"in document&&11>=document.documentMode,ls=null,$c=null,Do=null,tf=!1;function Qm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tf||ls==null||ls!==Qc(s)||(s=ls,"selectionStart"in s&&Jc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Do&&wo(Do,s)||(Do=s,s=zu($c,"onSelect"),0<s.length&&(n=new Ol("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ls)))}function _r(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var us={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},ef={},Jm={};ea&&(Jm=document.createElement("div").style,"AnimationEvent"in window||(delete us.animationend.animation,delete us.animationiteration.animation,delete us.animationstart.animation),"TransitionEvent"in window||delete us.transitionend.transition);function vr(t){if(ef[t])return ef[t];if(!us[t])return t;var n=us[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Jm)return ef[t]=n[a];return t}var $m=vr("animationend"),tg=vr("animationiteration"),eg=vr("animationstart"),XS=vr("transitionrun"),qS=vr("transitionstart"),YS=vr("transitioncancel"),ng=vr("transitionend"),ig=new Map,nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nf.push("scrollEnd");function Mi(t,n){ig.set(t,n),Cn(n,[t])}var WS=0;function na(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ai.identifierPrefix;var a=WS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function ag(t){if(t==null||typeof t=="string")return t;var n=null,a=ws;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ia(t,n){return t=ag(t),n=ag(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Il=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],cs=0,af=0;function Bl(){for(var t=cs,n=af=cs=0;n<t;){var a=hi[n];hi[n++]=null;var s=hi[n];hi[n++]=null;var u=hi[n];hi[n++]=null;var f=hi[n];if(hi[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}f!==0&&rg(a,u,f)}}function Fl(t,n,a,s){hi[cs++]=t,hi[cs++]=n,hi[cs++]=a,hi[cs++]=s,af|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function rf(t,n,a,s){return Fl(t,n,a,s),Hl(t)}function yr(t,n){return Fl(t,null,null,n),Hl(t)}function rg(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-An(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function Hl(t){if(50<Jo)throw Jo=0,wu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var fs={};function jS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,n,a,s){return new jS(t,n,a,s)}function sf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function aa(t,n){var a=t.alternate;return a===null?(a=Gn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function sg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Gl(t,n,a,s,u,f){var _=0;if(s=t,typeof s=="function")sf(s)&&(_=1);else if(typeof s=="string")_=Mx(t,a,Me.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Lt:return t=Gn(31,a,n,u),t.elementType=Lt,t.lanes=f,t;case z:return Er(a.children,u,f,n);case W:_=8,u|=24;break;case G:return t=Gn(12,a,n,u|2),t.elementType=G,t.lanes=f,t;case ht:return t=Gn(13,a,n,u),t.elementType=ht,t.lanes=f,t;case J:return t=Gn(19,a,n,u),t.elementType=J,t.lanes=f,t;case Jt:case N:return t=u|32,t=Gn(30,a,n,t),t.elementType=N,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case pt:_=10;break t;case it:_=9;break t;case X:_=11;break t;case Mt:_=14;break t;case Et:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Gn(_,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function Er(t,n,a,s){return t=Gn(7,t,s,n),t.lanes=a,t}function of(t,n,a){return t=Gn(6,t,null,n),t.lanes=a,t}function og(t){var n=Gn(18,null,null,0);return n.stateNode=t,n}function lf(t,n,a){return n=Gn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var lg=new WeakMap;function di(t,n){if(typeof t=="object"&&t!==null){var a=lg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ne(n)},lg.set(t,n),n)}return{value:t,source:n,stack:ne(n)}}var hs=[],ds=0,Vl=null,No=0,pi=[],mi=0,Na=null,Ii=1,Bi="";function ra(t,n){hs[ds++]=No,hs[ds++]=Vl,Vl=t,No=n}function ug(t,n,a){pi[mi++]=Ii,pi[mi++]=Bi,pi[mi++]=Na,Na=t;var s=Ii;t=Bi;var u=32-An(s)-1;s&=~(1<<u),a+=1;var f=32-An(n)+u;if(30<f){var _=u-u%5;f=(s&(1<<_)-1).toString(32),s>>=_,u-=_,Ii=1<<32-An(n)+u|a<<u|s,Bi=f+t}else Ii=1<<f|a<<u|s,Bi=t}function kl(t){t.return!==null&&(ra(t,1),ug(t,1,0))}function uf(t){for(;t===Vl;)Vl=hs[--ds],hs[ds]=null,No=hs[--ds],hs[ds]=null;for(;t===Na;)Na=pi[--mi],pi[mi]=null,Bi=pi[--mi],pi[mi]=null,Ii=pi[--mi],pi[mi]=null}function cg(t,n){pi[mi++]=Ii,pi[mi++]=Bi,pi[mi++]=Na,Ii=n.id,Bi=n.overflow,Na=t}var gn=null,qe=null,ge=!1,Ua=null,gi=!1,cf=Error(r(519));function La(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(di(n,t)),cf}function fg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Qt]=t,n[Ht]=s,a){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)Se(tl[a],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),xm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),bm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||U0(n.textContent,a)?(s.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),s.onScroll!=null&&Se("scroll",n),s.onScrollEnd!=null&&Se("scrollend",n),s.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||La(t,!0)}function Xl(t){for(gn=t.return;gn;)switch(gn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:gn=gn.return}}function ps(t){if(t!==gn)return!1;if(!ge)return Xl(t),ge=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Hh(t.type,t.memoizedProps)),a=!a),a&&qe&&La(t),Xl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=Q0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=Q0(t)}else n===27?(n=qe,Za(t.type)?(t=Zh,Zh=null,qe=t):qe=n):qe=gn?vi(t.stateNode.nextSibling):null;return!0}function Sr(){qe=gn=null,ge=!1}function ff(){var t=Ua;return t!==null&&(Xn===null?Xn=t:Xn.push.apply(Xn,t),Ua=null),t}function Uo(t){Ua===null?Ua=[t]:Ua.push(t)}var hf=re(null),Mr=null,sa=null;function Oa(t,n,a){At(hf,n._currentValue),n._currentValue=a}function oa(t){t._currentValue=hf.current,Ut(hf)}function ql(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function df(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var H=0;H<n.length;H++)if(b.context===n[H]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),ql(f.return,a,t),s||(_=null);break t}f=b.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),ql(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),ql(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function xr(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var b=u.type;$n(u.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(u===C.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Fs):t=[Fs])}u=u.return}return t!==null&&df(n,t,a,s),n.flags|=262144,t!==null}function Yl(t){for(t=t.firstContext;t!==null;){if(!$n(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Mr=t,sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return hg(Mr,t)}function Wl(t,n){return Mr===null&&Tr(t),hg(t,n)}function hg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},sa===null){if(t===null)throw Error(r(308));sa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else sa=sa.next=n;return a}var ZS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},KS=o.unstable_scheduleCallback,QS=o.unstable_NormalPriority,nn={$$typeof:pt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pf(){return{controller:new ZS,data:new Map,refCount:0}}function Lo(t){t.refCount--,t.refCount===0&&KS(QS,function(){t.controller.abort()})}function dg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Oo=null;function JS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Po=null,mf=0,br=0,ms=null;function $S(t,n){if(Po===null){var a=Po=[];mf=0,br=Nh(),ms={status:"pending",value:void 0,then:function(s){a.push(s)}}}return mf++,n.then(pg,pg),n}function pg(){if(--mf===0&&(Oo=null,Po!==null)){ms!==null&&(ms.status="fulfilled");var t=Po;Po=null,br=0,ms=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function tM(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var mg=k.S;k.S=function(t,n){if(o0=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&$S(t,n),Oo!==null)for(var a=Ls;a!==null;)dg(a,Oo),a=a.next;if(a=t.types,a!==null){for(var s=Ls;s!==null;)dg(s,a),s=s.next;if(br!==0){s=Oo,s===null&&(s=Oo=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}mg!==null&&mg(t,n)};var Ar=re(null);function gf(){var t=Ar.current;return t!==null?t:Xe.pooledCache}function jl(t,n){n===null?At(Ar,Ar.current):At(Ar,n.pool)}function gg(){var t=gf();return t===null?null:{parent:nn._currentValue,pool:t}}var gs=Error(r(460)),_f=Error(r(474)),Zl=Error(r(542)),Kl={then:function(){}};function _g(t){return t=t.status,t==="fulfilled"||t==="rejected"}function vg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Eg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Eg(t),t}throw Cr=n,gs}}function Rr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cr=a,gs):a}}var Cr=null;function yg(){if(Cr===null)throw Error(r(459));var t=Cr;return Cr=null,t}function Eg(t){if(t===gs||t===Zl)throw Error(r(483))}var _s=null,zo=0;function Ql(t){var n=zo;return zo+=1,_s===null&&(_s=[]),vg(_s,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Jl(t,n){throw n.$$typeof===P?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Sg(t){function n(K,V){if(t){var at=K.deletions;at===null?(K.deletions=[V],K.flags|=16):at.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function s(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function u(K,V){return K=aa(K,V),K.index=0,K.sibling=null,K}function f(K,V,at){return K.index=at,t?(at=K.alternate,at!==null?(at=at.index,at<V?(K.flags|=2,V):at):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function _(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,V,at,_t){return V===null||V.tag!==6?(V=of(at,K.mode,_t),V.return=K,V):(V=u(V,at),V.return=K,V)}function H(K,V,at,_t){var Vt=at.type;return Vt===z?(K=lt(K,V,at.props.children,_t,at.key),Pa(K,at),K):V!==null&&(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===Et&&Rr(Vt)===V.type)?(V=u(V,at.props),Pa(V,at),V.return=K,V):(V=Gl(at.type,at.key,at.props,null,K.mode,_t),Pa(V,at),V.return=K,V)}function Q(K,V,at,_t){return V===null||V.tag!==4||V.stateNode.containerInfo!==at.containerInfo||V.stateNode.implementation!==at.implementation?(V=lf(at,K.mode,_t),V.return=K,V):(V=u(V,at.children||[]),V.return=K,V)}function lt(K,V,at,_t,Vt){return V===null||V.tag!==7?(V=Er(at,K.mode,_t,Vt),V.return=K,V):(V=u(V,at),V.return=K,V)}function vt(K,V,at){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=of(""+V,K.mode,at),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case A:return at=Gl(V.type,V.key,V.props,null,K.mode,at),Pa(at,V),at.return=K,at;case T:return V=lf(V,K.mode,at),V.return=K,V;case Et:return V=Rr(V),vt(K,V,at)}if(nt(V)||dt(V))return V=Er(V,K.mode,at,null),V.return=K,V;if(typeof V.then=="function")return vt(K,Ql(V),at);if(V.$$typeof===pt)return vt(K,Wl(K,V),at);Jl(K,V)}return null}function Z(K,V,at,_t){var Vt=V!==null?V.key:null;if(typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint")return Vt!==null?null:b(K,V,""+at,_t);if(typeof at=="object"&&at!==null){switch(at.$$typeof){case A:return at.key===Vt?H(K,V,at,_t):null;case T:return at.key===Vt?Q(K,V,at,_t):null;case Et:return at=Rr(at),Z(K,V,at,_t)}if(nt(at)||dt(at))return Vt!==null?null:lt(K,V,at,_t,null);if(typeof at.then=="function")return Z(K,V,Ql(at),_t);if(at.$$typeof===pt)return Z(K,V,Wl(K,at),_t);Jl(K,at)}return null}function rt(K,V,at,_t,Vt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return K=K.get(at)||null,b(V,K,""+_t,Vt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case A:return K=K.get(_t.key===null?at:_t.key)||null,H(V,K,_t,Vt);case T:return K=K.get(_t.key===null?at:_t.key)||null,Q(V,K,_t,Vt);case Et:return _t=Rr(_t),rt(K,V,at,_t,Vt)}if(nt(_t)||dt(_t))return K=K.get(at)||null,lt(V,K,_t,Vt,null);if(typeof _t.then=="function")return rt(K,V,at,Ql(_t),Vt);if(_t.$$typeof===pt)return rt(K,V,at,Wl(V,_t),Vt);Jl(V,_t)}return null}function Dt(K,V,at,_t){for(var Vt=null,Te=null,$t=V,ie=V=0,sn=null;$t!==null&&ie<at.length;ie++){$t.index>ie?(sn=$t,$t=null):sn=$t.sibling;var Re=Z(K,$t,at[ie],_t);if(Re===null){$t===null&&($t=sn);break}t&&$t&&Re.alternate===null&&n(K,$t),V=f(Re,V,ie),Te===null?Vt=Re:Te.sibling=Re,Te=Re,$t=sn}if(ie===at.length)return a(K,$t),ge&&ra(K,ie),Vt;if($t===null){for(;ie<at.length;ie++)$t=vt(K,at[ie],_t),$t!==null&&(V=f($t,V,ie),Te===null?Vt=$t:Te.sibling=$t,Te=$t);return ge&&ra(K,ie),Vt}for($t=s($t);ie<at.length;ie++)sn=rt($t,K,ie,at[ie],_t),sn!==null&&(t&&(Re=sn.alternate,Re!==null&&$t.delete(Re.key===null?ie:Re.key)),V=f(sn,V,ie),Te===null?Vt=sn:Te.sibling=sn,Te=sn);return t&&$t.forEach(function(tr){return n(K,tr)}),ge&&ra(K,ie),Vt}function qt(K,V,at,_t){if(at==null)throw Error(r(151));for(var Vt=null,Te=null,$t=V,ie=V=0,sn=null,Re=at.next();$t!==null&&!Re.done;ie++,Re=at.next()){$t.index>ie?(sn=$t,$t=null):sn=$t.sibling;var tr=Z(K,$t,Re.value,_t);if(tr===null){$t===null&&($t=sn);break}t&&$t&&tr.alternate===null&&n(K,$t),V=f(tr,V,ie),Te===null?Vt=tr:Te.sibling=tr,Te=tr,$t=sn}if(Re.done)return a(K,$t),ge&&ra(K,ie),Vt;if($t===null){for(;!Re.done;ie++,Re=at.next())Re=vt(K,Re.value,_t),Re!==null&&(V=f(Re,V,ie),Te===null?Vt=Re:Te.sibling=Re,Te=Re);return ge&&ra(K,ie),Vt}for($t=s($t);!Re.done;ie++,Re=at.next())Re=rt($t,K,ie,Re.value,_t),Re!==null&&(t&&(sn=Re.alternate,sn!==null&&$t.delete(sn.key===null?ie:sn.key)),V=f(Re,V,ie),Te===null?Vt=Re:Te.sibling=Re,Te=Re);return t&&$t.forEach(function(Ox){return n(K,Ox)}),ge&&ra(K,ie),Vt}function he(K,V,at,_t){if(typeof at=="object"&&at!==null&&at.type===z&&at.key===null&&at.props.ref===void 0&&(at=at.props.children),typeof at=="object"&&at!==null){switch(at.$$typeof){case A:t:{for(var Vt=at.key;V!==null;){if(V.key===Vt){if(Vt=at.type,Vt===z){if(V.tag===7){a(K,V.sibling),_t=u(V,at.props.children),Pa(_t,at),_t.return=K,K=_t;break t}}else if(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===Et&&Rr(Vt)===V.type){a(K,V.sibling),_t=u(V,at.props),Pa(_t,at),_t.return=K,K=_t;break t}a(K,V);break}else n(K,V);V=V.sibling}at.type===z?(_t=Er(at.props.children,K.mode,_t,at.key),Pa(_t,at),_t.return=K,K=_t):(_t=Gl(at.type,at.key,at.props,null,K.mode,_t),Pa(_t,at),_t.return=K,K=_t)}return _(K);case T:t:{for(Vt=at.key;V!==null;){if(V.key===Vt)if(V.tag===4&&V.stateNode.containerInfo===at.containerInfo&&V.stateNode.implementation===at.implementation){a(K,V.sibling),_t=u(V,at.children||[]),_t.return=K,K=_t;break t}else{a(K,V);break}else n(K,V);V=V.sibling}_t=lf(at,K.mode,_t),_t.return=K,K=_t}return _(K);case Et:return at=Rr(at),he(K,V,at,_t)}if(nt(at))return Dt(K,V,at,_t);if(dt(at)){if(Vt=dt(at),typeof Vt!="function")throw Error(r(150));return at=Vt.call(at),qt(K,V,at,_t)}if(typeof at.then=="function")return he(K,V,Ql(at),_t);if(at.$$typeof===pt)return he(K,V,Wl(K,at),_t);Jl(K,at)}return typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint"?(at=""+at,V!==null&&V.tag===6?(a(K,V.sibling),_t=u(V,at),_t.return=K,K=_t):(a(K,V),_t=of(at,K.mode,_t),_t.return=K,K=_t),_(K)):a(K,V)}return function(K,V,at,_t){try{zo=0;var Vt=he(K,V,at,_t);return _s=null,Vt}catch($t){if($t===gs||$t===Zl)throw $t;var Te=Gn(29,$t,null,K.mode);return Te.lanes=_t,Te.return=K,Te}finally{}}}var wr=Sg(!0),Mg=Sg(!1),za=!1;function vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ue&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=Hl(t),rg(t,null,a),n}return Fl(t,s,n,a),Hl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,ft(t,a)}}function Ef(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Sf=!1;function Bo(){if(Sf){var t=ms;if(t!==null)throw t}}function Fo(t,n,a,s){Sf=!1;var u=t.updateQueue;za=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var H=b,Q=H.next;H.next=null,_===null?f=Q:_.next=Q,_=H;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,b=lt.lastBaseUpdate,b!==_&&(b===null?lt.firstBaseUpdate=Q:b.next=Q,lt.lastBaseUpdate=H))}if(f!==null){var vt=u.baseState;_=0,lt=Q=H=null,b=f;do{var Z=b.lane&-536870913,rt=Z!==b.lane;if(rt?(xe&Z)===Z:(s&Z)===Z){Z!==0&&Z===br&&(Sf=!0),lt!==null&&(lt=lt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Dt=t,qt=b;Z=n;var he=a;switch(qt.tag){case 1:if(Dt=qt.payload,typeof Dt=="function"){vt=Dt.call(he,vt,Z);break t}vt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=qt.payload,Z=typeof Dt=="function"?Dt.call(he,vt,Z):Dt,Z==null)break t;vt=O({},vt,Z);break t;case 2:za=!0}}Z=b.callback,Z!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[Z]:rt.push(Z))}else rt={lane:Z,tag:b.tag,payload:b.payload,callback:b.callback,next:null},lt===null?(Q=lt=rt,H=vt):lt=lt.next=rt,_|=Z;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;rt=b,b=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);lt===null&&(H=vt),u.baseState=H,u.firstBaseUpdate=Q,u.lastBaseUpdate=lt,f===null&&(u.shared.lanes=0),qa|=_,t.lanes=_,t.memoizedState=vt}}function xg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Tg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)xg(a[t],n)}var Fa=re(null),$l=re(0);function bg(t,n){t=ha,At($l,t),At(Fa,n),ha=t|n.baseLanes}function Mf(){At($l,ha),At(Fa,Fa.current)}function xf(){ha=$l.current,Ut(Fa),Ut($l)}var Sn=re(null),wn=null;function Ha(t){var n=t.alternate;At(Mn,Mn.current&1),At(Sn,t),wn===null&&(n===null||Fa.current!==null||n.memoizedState!==null)&&(wn=t)}function Tf(t){At(Mn,Mn.current),At(Sn,t),wn===null&&(wn=t)}function Ag(t){t.tag===22?(At(Mn,Mn.current),At(Sn,t),wn===null&&(wn=t)):Ga()}function Ga(){At(Mn,Mn.current),At(Sn,Sn.current)}function ti(t){Ut(Sn),wn===t&&(wn=null),Ut(Mn)}var Mn=re(0);function Ho(t,n){At(Sn,Sn.current),At(Mn,n)}function bf(t){Ut(Mn),Ut(Sn),wn===t&&(wn=null)}function tu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Wh(a)||jh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var la=0,fe=null,Fe=null,an=null,eu=!1,vs=!1,Dr=!1,nu=0,Go=0,ys=null,eM=0;function Qe(){throw Error(r(321))}function Af(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!$n(t[a],n[a]))return!1;return!0}function Rf(t,n,a,s,u,f){return la=f,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,k.H=t===null||t.memoizedState===null?u_:c_,Dr=!1,f=a(s,u),Dr=!1,vs&&(f=Cg(n,a,s,u)),Rg(t),f}function Rg(t){k.H=uu;var n=Fe!==null&&Fe.next!==null;if(la=0,an=Fe=fe=null,eu=!1,Go=0,ys=null,n)throw Error(r(300));t===null||rn||(t=t.dependencies,t!==null&&Yl(t)&&(rn=!0))}function Cg(t,n,a,s){fe=t;var u=0;do{if(vs&&(ys=null),Go=0,vs=!1,25<=u)throw Error(r(301));if(u+=1,an=Fe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}k.H=uM,f=n(a,s)}while(vs);return f}function nM(){var t=k.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(fe.flags|=1024),n}function Cf(){var t=nu!==0;return nu=0,t}function wf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Df(t){if(eu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}eu=!1}la=0,an=Fe=fe=null,vs=!1,Go=nu=0,ys=null}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?fe.memoizedState=an=t:an=an.next=t,an}function $e(){if(Fe===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=an===null?fe.memoizedState:an.next;if(n!==null)an=n,Fe=t;else{if(t===null)throw fe.alternate===null?Error(r(467)):Error(r(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},an===null?fe.memoizedState=an=t:an=an.next=t}return an}function iu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Go;return Go+=1,ys===null&&(ys=[]),t=vg(ys,t,n),n=fe,(an===null?n.memoizedState:an.next)===null&&(n=n.alternate,k.H=n===null||n.memoizedState===null?u_:c_),t}function au(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===j)return;if(t.$$typeof===pt)return En(t)}throw Error(r(438,String(t)))}function Nf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=fe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=iu(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=oe;return n.index++,a}function ua(t,n){return typeof n=="function"?n(t):n}function ru(t){var n=$e();return Uf(n,Fe,t)}function Uf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=_=null,H=null,Q=n,lt=!1;do{var vt=Q.lane&-536870913;if(vt!==Q.lane?(xe&vt)===vt:(la&vt)===vt){var Z=Q.revertLane;if(Z===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),vt===br&&(lt=!0);else if((la&Z)===Z){Q=Q.next,Z===br&&(lt=!0);continue}else vt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},H===null?(b=H=vt,_=f):H=H.next=vt,fe.lanes|=Z,qa|=Z;vt=Q.action,Dr&&a(f,vt),f=Q.hasEagerState?Q.eagerState:a(f,vt)}else Z={lane:vt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},H===null?(b=H=Z,_=f):H=H.next=Z,fe.lanes|=vt,qa|=vt;Q=Q.next}while(Q!==null&&Q!==n);if(H===null?_=f:H.next=b,!$n(f,t.memoizedState)&&(rn=!0,lt&&(a=ms,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=H,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Lf(t){var n=$e(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);$n(f,n.memoizedState)||(rn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function wg(t,n,a){var s=fe,u=$e(),f=ge;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!$n((Fe||u).memoizedState,a);if(_&&(u.memoizedState=a,rn=!0),u=u.queue,zf(Ug.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||_||an!==null&&(an.memoizedState.tag&1)!==0,Es(t?9:8,{destroy:void 0},Ng.bind(null,s,u,a,n),null),t){if(s.flags|=2048,Xe===null)throw Error(r(349));f||(la&127)!==0||Dg(s,n,a)}return a}function Dg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=iu(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Ng(t,n,a,s){n.value=a,n.getSnapshot=s,Lg(n)&&Og(t)}function Ug(t,n,a){return a(function(){Lg(n)&&Og(t)})}function Lg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!$n(t,a)}catch{return!0}}function Og(t){var n=yr(t,2);n!==null&&qn(n,t,2)}function Of(t){var n=Pn();if(typeof t=="function"){var a=t;if(t=a(),Dr){mn(!0);try{a()}finally{mn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:t},n}function Pg(t,n,a,s){return t.baseState=a,Uf(t,Fe,typeof s=="function"?s:ua)}function iM(t,n,a,s,u){if(lu(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};k.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,zg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function zg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=k.T,_={};_.types=f!==null?f.types:null,k.T=_;try{var b=a(u,s),H=k.S;H!==null&&H(_,b),Ig(t,n,b)}catch(Q){Pf(t,n,Q)}finally{f!==null&&_.types!==null&&(f.types=_.types),k.T=f}}else try{f=a(u,s),Ig(t,n,f)}catch(Q){Pf(t,n,Q)}}function Ig(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Bg(t,n,s)},function(s){return Pf(t,n,s)}):Bg(t,n,a)}function Bg(t,n,a){n.status="fulfilled",n.value=a,Fg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,zg(t,a)))}function Pf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Fg(n),n=n.next;while(n!==s)}t.action=null}function Fg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Hg(t,n){return n}function Gg(t,n){if(ge){var a=Xe.formState;if(a!==null){t:{var s=fe;if(ge){if(qe){e:{for(var u=qe,f=gi;u.nodeType!==8;){if(!f){u=null;break e}if(u=vi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){qe=vi(u.nextSibling),s=u.data==="F!";break t}}La(s)}s=!1}s&&(n=a[0])}}return a=Pn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hg,lastRenderedState:n},a.queue=s,a=s_.bind(null,fe,s),s.dispatch=a,s=Of(!1),f=Gf.bind(null,fe,!1,s.queue),s=Pn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=iM.bind(null,fe,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function Vg(t){var n=$e();return kg(n,Fe,t)}function kg(t,n,a){if(n=Uf(t,n,Hg)[0],t=ru(ua)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Vo(n)}catch(_){throw _===gs?Zl:_}else s=n;n=$e();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,Es(9,{destroy:void 0},aM.bind(null,u,a),null)),[s,f,t]}function aM(t,n){t.action=n}function Xg(t){var n=$e(),a=Fe;if(a!==null)return kg(n,a,t);$e(),n=n.memoizedState,a=$e();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Es(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=fe.updateQueue,n===null&&(n=iu(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function qg(){return $e().memoizedState}function su(t,n,a,s){var u=Pn();fe.flags|=t,u.memoizedState=Es(1|n,{destroy:void 0},a,s===void 0?null:s)}function ou(t,n,a,s){var u=$e();s=s===void 0?null:s;var f=u.memoizedState.inst;Fe!==null&&s!==null&&Af(s,Fe.memoizedState.deps)?u.memoizedState=Es(n,f,a,s):(fe.flags|=t,u.memoizedState=Es(1|n,f,a,s))}function Yg(t,n){su(8390656,8,t,n)}function zf(t,n){ou(2048,8,t,n)}function rM(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=iu(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Wg(t){var n=$e().memoizedState;return rM({ref:n,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function jg(t,n){return ou(4,2,t,n)}function Zg(t,n){return ou(4,4,t,n)}function Kg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Qg(t,n,a){a=a!=null?a.concat([t]):null,ou(4,4,Kg.bind(null,n,t),a)}function If(){}function Jg(t,n){var a=$e();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Af(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function $g(t,n){var a=$e();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Af(n,s[1]))return s[0];if(s=t(),Dr){mn(!0);try{t()}finally{mn(!1)}}return a.memoizedState=[s,n],s}function Bf(t,n,a){return a===void 0||(la&1073741824)!==0&&(xe&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=u0(),fe.lanes|=t,qa|=t,a)}function t_(t,n,a,s){return $n(a,n)?a:Fa.current!==null?(t=Bf(t,a,s),$n(t,n)||(rn=!0),t):(la&106)===0||(la&1073741824)!==0&&(xe&261930)===0?(rn=!0,t.memoizedState=a):(t=u0(),fe.lanes|=t,qa|=t,n)}function e_(t,n,a,s,u){var f=st.p;st.p=f!==0&&8>f?f:8;var _=k.T,b={};b.types=_!==null?_.types:null,k.T=b,Gf(t,!1,n,a);try{var H=u(),Q=k.S;if(Q!==null&&Q(b,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var lt=tM(H,s);ko(t,n,lt,ai(t))}else ko(t,n,s,ai(t))}catch(vt){ko(t,n,{then:function(){},status:"rejected",reason:vt},ai())}finally{st.p=f,_!==null&&b.types!==null&&(_.types=b.types),k.T=_}}function sM(){}function Ff(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=n_(t).queue;e_(t,u,n,Nt,a===null?sM:function(){return i_(t),a(s)})}function n_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Nt,baseState:Nt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:Nt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function i_(t){var n=n_(t);n.next===null&&(n=t.alternate.memoizedState),ko(t,n.next.queue,{},ai())}function Hf(){return En(Fs)}function a_(){return $e().memoizedState}function r_(){return $e().memoizedState}function oM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ai();t=Ia(a);var s=Ba(n,t,a);s!==null&&(qn(s,n,a),Io(s,n,a)),n={cache:pf()},t.payload=n;return}n=n.return}}function lM(t,n,a){var s=ai();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lu(t)?o_(n,a):(a=rf(t,n,a,s),a!==null&&(qn(a,t,s),l_(a,n,s)))}function s_(t,n,a){var s=ai();ko(t,n,a,s)}function ko(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lu(t))o_(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,b=f(_,a);if(u.hasEagerState=!0,u.eagerState=b,$n(b,_))return Fl(t,n,u,0),Xe===null&&Bl(),!1}catch{}finally{}if(a=rf(t,n,u,s),a!==null)return qn(a,t,s),l_(a,n,s),!0}return!1}function Gf(t,n,a,s){if(s={lane:2,revertLane:Nh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},lu(t)){if(n)throw Error(r(479))}else n=rf(t,a,s,2),n!==null&&qn(n,t,2)}function lu(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function o_(t,n){vs=eu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function l_(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,ft(t,a)}}var uu={readContext:En,use:au,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe,useEffectEvent:Qe},u_={readContext:En,use:au,useCallback:function(t,n){return Pn().memoizedState=[t,n===void 0?null:n],t},useContext:En,useEffect:Yg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,su(4194308,4,Kg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return su(4194308,4,t,n)},useInsertionEffect:function(t,n){su(4,2,t,n)},useMemo:function(t,n){var a=Pn();n=n===void 0?null:n;var s=t();if(Dr){mn(!0);try{t()}finally{mn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Pn();if(a!==void 0){var u=a(n);if(Dr){mn(!0);try{a(n)}finally{mn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=lM.bind(null,fe,t),[s.memoizedState,t]},useRef:function(t){var n=Pn();return t={current:t},n.memoizedState=t},useState:function(t){t=Of(t);var n=t.queue,a=s_.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:If,useDeferredValue:function(t,n){var a=Pn();return Bf(a,t,n)},useTransition:function(){var t=Of(!1);return t=e_.bind(null,fe,t.queue,!0,!1),Pn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=fe,u=Pn();if(ge){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Xe===null)throw Error(r(349));(xe&127)!==0||Dg(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Yg(Ug.bind(null,s,f,t),[t]),s.flags|=2048,Es(9,{destroy:void 0},Ng.bind(null,s,f,a,n),null),a},useId:function(){var t=Pn(),n=Xe.identifierPrefix;if(ge){var a=Bi,s=Ii;a=(s&~(1<<32-An(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=nu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=eM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Hf,useFormState:Gg,useActionState:Gg,useOptimistic:function(t){var n=Pn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Gf.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Nf,useCacheRefresh:function(){return Pn().memoizedState=oM.bind(null,fe)},useEffectEvent:function(t){var n=Pn(),a={impl:t};return n.memoizedState=a,function(){if((Ue&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},c_={readContext:En,use:au,useCallback:Jg,useContext:En,useEffect:zf,useImperativeHandle:Qg,useInsertionEffect:jg,useLayoutEffect:Zg,useMemo:$g,useReducer:ru,useRef:qg,useState:function(){return ru(ua)},useDebugValue:If,useDeferredValue:function(t,n){var a=$e();return t_(a,Fe.memoizedState,t,n)},useTransition:function(){var t=ru(ua)[0],n=$e().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:wg,useId:a_,useHostTransitionStatus:Hf,useFormState:Vg,useActionState:Vg,useOptimistic:function(t,n){var a=$e();return Pg(a,Fe,t,n)},useMemoCache:Nf,useCacheRefresh:r_,useEffectEvent:Wg},uM={readContext:En,use:au,useCallback:Jg,useContext:En,useEffect:zf,useImperativeHandle:Qg,useInsertionEffect:jg,useLayoutEffect:Zg,useMemo:$g,useReducer:Lf,useRef:qg,useState:function(){return Lf(ua)},useDebugValue:If,useDeferredValue:function(t,n){var a=$e();return Fe===null?Bf(a,t,n):t_(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Lf(ua)[0],n=$e().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:wg,useId:a_,useHostTransitionStatus:Hf,useFormState:Xg,useActionState:Xg,useOptimistic:function(t,n){var a=$e();return Fe!==null?Pg(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Nf,useCacheRefresh:r_,useEffectEvent:Wg};function Vf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ai(),u=Ia(s);u.payload=n,a!=null&&(u.callback=a),n=Ba(t,u,s),n!==null&&(qn(n,t,s),Io(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ai(),u=Ia(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ba(t,u,s),n!==null&&(qn(n,t,s),Io(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ai(),s=Ia(a);s.tag=2,n!=null&&(s.callback=n),n=Ba(t,s,a),n!==null&&(qn(n,t,a),Io(n,t,a))}};function f_(t,n,a,s,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,_):n.prototype&&n.prototype.isPureReactComponent?!wo(a,s)||!wo(u,f):!0}function h_(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&kf.enqueueReplaceState(n,n.state,null)}function Nr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function d_(t){Il(t)}function p_(t){console.error(t)}function m_(t){Il(t)}function cu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function g_(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Xf(t,n,a){return a=Ia(a),a.tag=3,a.payload={element:null},a.callback=function(){cu(t,n)},a}function __(t){return t=Ia(t),t.tag=3,t}function v_(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){g_(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){g_(n,a,s),typeof u!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function cM(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&xr(n,a,u,!0),a=Sn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return wn===null?Nu():a.alternate===null&&Je===0&&(Je=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ch(t,s,u)),!1;case 22:return a.flags|=65536,s===Kl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ch(t,s,u)),!1}throw Error(r(435,a.tag))}return Ch(t,s,u),Nu(),!1}if(ge)return n=Sn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==cf&&(t=Error(r(422),{cause:s}),Uo(di(t,a)))):(s!==cf&&(n=Error(r(423),{cause:s}),Uo(di(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=di(s,a),u=Xf(t.stateNode,s,u),Ef(t,u),Je!==4&&(Je=2)),!1;var f=Error(r(520),{cause:s});if(f=di(f,a),Qo===null?Qo=[f]:Qo.push(f),Je!==4&&(Je=2),n===null)return!0;s=di(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Xf(a.stateNode,s,t),Ef(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ya===null||!Ya.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=__(u),v_(u,t,a,s),Ef(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var qf=Error(r(461)),rn=!1;function cn(t,n,a,s){n.child=t===null?Mg(n,null,a,s):wr(n,t.child,a,s)}function y_(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var _={};for(var b in s)b!=="ref"&&(_[b]=s[b])}else _=s;return Tr(n),s=Rf(t,n,a,_,f,u),b=Cf(),t!==null&&!rn?(wf(t,n,u),ca(t,n,u)):(ge&&b&&kl(n),n.flags|=1,cn(t,n,s,u),n.child)}function E_(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!sf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,S_(t,n,f,s,u)):(t=Gl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!$f(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(_,s)&&t.ref===n.ref)return ca(t,n,u)}return n.flags|=1,t=aa(f,s),t.ref=n.ref,t.return=n,n.child=t}function S_(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(wo(f,s)&&t.ref===n.ref)if(rn=!1,n.pendingProps=s=f,$f(t,u))(t.flags&131072)!==0&&(rn=!0);else return n.lanes=t.lanes,ca(t,n,u)}return Yf(t,n,a,s,u)}function M_(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return x_(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&jl(n,f!==null?f.cachePool:null),f!==null?bg(n,f):Mf(),Ag(n);else return s=n.lanes=536870912,x_(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(jl(n,f.cachePool),bg(n,f),Ga(),n.memoizedState=null):(t!==null&&jl(n,null),Mf(),Ga());return cn(t,n,u,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function x_(t,n,a,s,u){var f=gf();return f=f===null?null:{parent:nn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&jl(n,null),Mf(),Ag(n),t!==null&&xr(t,n,s,!0),n.childLanes=u,null}function fu(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function T_(t,n,a){return wr(n,t.child,null,a),t=fu(n,n.pendingProps),t.flags|=2,ti(n),n.memoizedState=null,t}function fM(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ge){if(s.mode==="hidden")return t=fu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Tf(n),(t=qe)?(t=K0(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=og(t),a.return=n,n.child=a,gn=n,qe=null)):t=null,t===null)throw La(n);return n.lanes=536870912,null}return fu(n,s)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Tf(n),u)if(n.flags&256)n.flags&=-257,n=T_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(rn||xr(t,n,a,!1),u=(a&t.childLanes)!==0,rn||u){if(Fa.current===null){if(s=Xe,s!==null&&(_=tt(s,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,yr(t,_),qn(s,t,_),qf;Nu()}n=T_(t,n,a)}else t=f.treeContext,qe=vi(_.nextSibling),gn=n,ge=!0,Ua=null,gi=!1,t!==null&&cg(n,t),n=fu(n,s),n.flags|=134221824;return n}return t=aa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ss(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Yf(t,n,a,s,u){return Tr(n),a=Rf(t,n,a,s,void 0,u),s=Cf(),t!==null&&!rn?(wf(t,n,u),ca(t,n,u)):(ge&&s&&kl(n),n.flags|=1,cn(t,n,a,u),n.child)}function b_(t,n,a,s,u,f){return Tr(n),n.updateQueue=null,a=Cg(n,s,a,u),Rg(t),s=Cf(),t!==null&&!rn?(wf(t,n,f),ca(t,n,f)):(ge&&s&&kl(n),n.flags|=1,cn(t,n,a,f),n.child)}function A_(t,n,a,s,u){if(Tr(n),n.stateNode===null){var f=fs,_=a.contextType;typeof _=="object"&&_!==null&&(f=En(_)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=kf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},vf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?En(_):fs,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Vf(n,a,_,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&kf.enqueueReplaceState(f,f.state,null),Fo(n,s,f,u),Bo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,H=Nr(a,b);f.props=H;var Q=f.context,lt=a.contextType;_=fs,typeof lt=="object"&&lt!==null&&(_=En(lt));var vt=a.getDerivedStateFromProps;lt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||Q!==_)&&h_(n,f,s,_),za=!1;var Z=n.memoizedState;f.state=Z,Fo(n,s,f,u),Bo(),Q=n.memoizedState,b||Z!==Q||za?(typeof vt=="function"&&(Vf(n,a,vt,s),Q=n.memoizedState),(H=za||f_(n,a,H,s,Z,Q,_))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),f.props=s,f.state=Q,f.context=_,s=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,yf(t,n),_=n.memoizedProps,lt=Nr(a,_),f.props=lt,vt=n.pendingProps,Z=f.context,Q=a.contextType,H=fs,typeof Q=="object"&&Q!==null&&(H=En(Q)),b=a.getDerivedStateFromProps,(Q=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==vt||Z!==H)&&h_(n,f,s,H),za=!1,Z=n.memoizedState,f.state=Z,Fo(n,s,f,u),Bo();var rt=n.memoizedState;_!==vt||Z!==rt||za||t!==null&&t.dependencies!==null&&Yl(t.dependencies)?(typeof b=="function"&&(Vf(n,a,b,s),rt=n.memoizedState),(lt=za||f_(n,a,lt,s,Z,rt,H)||t!==null&&t.dependencies!==null&&Yl(t.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,rt,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,rt,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=rt),f.props=s,f.state=rt,f.context=H,s=lt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Ss(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=wr(n,t.child,null,u),n.child=wr(n,null,a,u)):cn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=ca(t,n,u),t}function R_(t,n,a,s){return Sr(),n.flags|=256,cn(t,n,a,s),n.child}var Wf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function jf(t){return{baseLanes:t,cachePool:gg()}}function Zf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ii),t}function C_(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Mn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ge){if(u?Ha(n):Ga(),(t=qe)?(t=K0(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=og(t),a.return=n,n.child=a,gn=n,qe=null)):t=null,t===null)throw La(n);return jh(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(Ga(),u=n.mode,f=hu({mode:"hidden",children:f},u),s=Er(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=jf(a),s.childLanes=Zf(t,_,a),n.memoizedState=Wf,Xo(null,s)):(Ha(n),Kf(n,f))}var b=t.memoizedState;if(b!==null){var H=b.dehydrated;if(H!==null)return hM(t,n,f,_,s,H,b,a)}return u?(Ga(),u=s.fallback,f=n.mode,b=t.child,H=b.sibling,s=aa(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,H!==null?u=aa(H,u):(u=Er(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,Xo(null,s),s=n.child,u=t.child.memoizedState,u===null?u=jf(a):(f=u.cachePool,f!==null?(b=nn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=gg(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=Zf(t,_,a),n.memoizedState=Wf,Xo(t.child,s)):(Ha(n),a=t.child,t=a.sibling,a=aa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Kf(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=Gn(22,t,null,n),t.lanes=0,t}function du(t,n,a){return wr(n,t.child,null,a),t=Kf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function hM(t,n,a,s,u,f,_,b){if(a)return n.flags&256?(Ha(n),n.flags&=-257,du(t,n,b)):n.memoizedState!==null?(Ga(),n.child=t.child,n.flags|=128,null):(Ga(),f=u.fallback,_=n.mode,u=hu({mode:"visible",children:u.children},_),f=Er(f,_,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,wr(n,t.child,null,b),u=n.child,u.memoizedState=jf(b),u.childLanes=Zf(t,s,b),n.memoizedState=Wf,Xo(null,u));if(Ha(n),jh(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var H=s.dgst;return s=H,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Uo({value:u,source:null,stack:null})),du(t,n,b)}if(rn||xr(t,n,b,!1),s=(b&t.childLanes)!==0,rn||s){if(Fa.current!==null)return du(t,n,b);if(s=Xe,s!==null&&(u=tt(s,b),u!==0&&u!==_.retryLane))throw _.retryLane=u,yr(t,u),qn(s,t,u),qf;return Wh(f)||Nu(),du(t,n,b)}return Wh(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,qe=vi(f.nextSibling),gn=n,ge=!0,Ua=null,gi=!1,t!==null&&cg(n,t),n=Kf(n,u.children),n.flags|=134221824,n)}function w_(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),ql(t.return,n,a)}function D_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&tu(a)===null&&(n=t),t=t.sibling}return n}function pu(t,n,a,s,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function Qf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Jf(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var _=Mn.current;if(n.flags&128)return Ho(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Ho(n,_),u==="backwards"&&t!==null?(Qf(t),cn(t,n,s,a),Qf(t)):cn(t,n,s,a),s=ge?No:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&w_(t,a,n);else if(t.tag===19)w_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=D_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Qf(n)),pu(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&tu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}pu(n,!0,a,null,f,s);break;case"together":pu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=D_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),pu(n,!1,u,a,f,s)}return n.child}function N_(t,n,a){var s=n.pendingProps;return Oa(n,n.type,s.value),cn(t,n,s.children,a),n.child}function ca(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(xr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=aa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=aa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function $f(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Yl(t)))}function dM(t,n,a){switch(n.tag){case 3:ot(n,n.stateNode.containerInfo),Oa(n,nn,t.memoizedState.cache),Sr();break;case 27:case 5:Tt(n);break;case 4:ot(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ha(n),n.flags|=128,null;s=xr(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?C_(t,n,a):(Ha(n),t=ca(t,n,a),t!==null?t.sibling:null)}Ha(n);break;case 19:if(n.flags&128)return Jf(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(xr(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Jf(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ho(n,Mn.current),s)break;return null;case 22:return n.lanes=0,M_(t,n,a,n.pendingProps);case 24:Oa(n,nn,t.memoizedState.cache)}return ca(t,n,a)}function U_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)rn=!0;else{if(!$f(t,a)&&(n.flags&128)===0)return rn=!1,dM(t,n,a);rn=(t.flags&131072)!==0}else rn=!1,ge&&(n.flags&1048576)!==0&&ug(n,No,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Rr(n.elementType),n.type=t,typeof t=="function")sf(t)?(s=Nr(t,s),n.tag=1,n=A_(null,n,t,s,a)):(n.tag=0,n=Yf(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===X){n.tag=11,n=y_(null,n,t,s,a);break t}else if(u===Mt){n.tag=14,n=E_(null,n,t,s,a);break t}else if(u===pt){n.tag=10,n.type=t,n=N_(null,n,a);break t}}throw n=wt(t)||t,Error(r(306,n,""))}}return n;case 0:return Yf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Nr(s,n.pendingProps),A_(t,n,s,u,a);case 3:t:{if(ot(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,yf(t,n),Fo(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Oa(n,nn,s),s!==f.cache&&df(n,[nn],a,!0),Bo(),s=_.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=R_(t,n,s,a);break t}else if(s!==u){u=di(Error(r(424)),n),Uo(u),n=R_(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=vi(t.firstChild),gn=n,ge=!0,Ua=null,gi=!0,a=Mg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Sr(),s===u){n=ca(t,n,a);break t}cn(t,n,s,a)}n=n.child}return n;case 26:return Ss(t,n),t===null?(a=iv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ge||(n.stateNode=z0(n.type,n.pendingProps,F.current,n)):n.memoizedState=iv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Tt(n),t===null&&ge&&(s=n.stateNode=$0(n.type,n.pendingProps,F.current),gn=n,gi=!0,u=qe,Za(n.type)?(Zh=u,qe=vi(s.firstChild)):qe=u),cn(t,n,n.pendingProps.children,a),Ss(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ge&&((u=s=qe)&&(s=ox(s,n.type,n.pendingProps,gi),s!==null?(n.stateNode=s,gn=n,qe=vi(s.firstChild),gi=!1,u=!0):u=!1),u||La(n)),Tt(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,s=f.children,Hh(u,f)?s=null:_!==null&&Hh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Rf(t,n,nM,null,null,a),Fs._currentValue=u),Ss(t,n),cn(t,n,s,a),n.child;case 6:return t===null&&ge&&((t=a=qe)&&(a=lx(a,n.pendingProps,gi),a!==null?(n.stateNode=a,gn=n,qe=null,t=!0):t=!1),t||La(n)),null;case 13:return C_(t,n,a);case 4:return ot(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=wr(n,null,s,a):cn(t,n,s,a),n.child;case 11:return y_(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Ss(t,n),cn(t,n,s,a),n.child;case 8:return cn(t,n,n.pendingProps.children,a),n.child;case 12:return cn(t,n,n.pendingProps.children,a),n.child;case 10:return N_(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Tr(n),u=En(u),s=s(u),n.flags|=1,cn(t,n,s,a),n.child;case 14:return E_(t,n,n.type,n.pendingProps,a);case 15:return S_(t,n,n.type,n.pendingProps,a);case 19:return Jf(t,n,a);case 31:return fM(t,n,a);case 22:return M_(t,n,a,n.pendingProps);case 24:return Tr(n),s=En(nn),t===null?(u=gf(),u===null&&(u=Xe,f=pf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},vf(n),Oa(n,nn,u)):((t.lanes&a)!==0&&(yf(t,n),Fo(n,null,null,a),Bo()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Oa(n,nn,s)):(s=f.cache,Oa(n,nn,s),s!==u.cache&&df(n,[nn],a,!0))),cn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ge&&kl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Ss(t,n),cn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function fa(t){t.flags|=4}function th(t,n,a,s,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?ov(n,s):ov(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(d0())t.flags|=8192;else throw Cr=Kl,_f}else t.flags&=-16777217}function L_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!lv(n))if(d0())t.flags|=8192;else throw Cr=Kl,_f}function mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Al():536870912,t.lanes|=n,As|=n)}function qo(t,n){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ye(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function pM(t,n,a){var s=n.pendingProps;switch(uf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(n),null;case 1:return Ye(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),oa(nn),St(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ps(n)?fa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ff())),Ye(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(fa(n),f!==null?(Ye(n),L_(n,f)):(Ye(n),th(n,u,null,s,a))):f?f!==t.memoizedState?(fa(n),Ye(n),L_(n,f)):(Ye(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&fa(n),Ye(n),th(n,u,t,s,a)),null;case 27:if(yt(n),a=F.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&fa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ye(n),n.subtreeFlags&=-33554433,null}t=Me.current,ps(n)?fg(n):(t=$0(u,s,a),n.stateNode=t,fa(n))}return Ye(n),n.subtreeFlags&=-33554433,null;case 5:if(yt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&fa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ye(n),n.subtreeFlags&=-33554433,null}if(f=Me.current,ps(n))fg(n);else{var _=nl(F.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}f[Qt]=n,f[Ht]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Tn(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&fa(n)}}return Ye(n),n.subtreeFlags&=-33554433,th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&fa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=F.current,ps(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=gn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Qt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||U0(t.nodeValue,a)),t||La(n,!0)}else t=nl(t).createTextNode(s),t[Qt]=n,n.stateNode=t}return Ye(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=ps(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Qt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),t=!1}else a=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ti(n),n):(ti(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ye(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=ps(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Qt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),u=!1}else u=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ti(n),n):(ti(n),null)}return ti(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),mu(n,n.updateQueue),Ye(n),null);case 4:return St(),t===null&&Ph(n.stateNode.containerInfo),n.flags|=67108864,Ye(n),null;case 10:return oa(n.type),Ye(n),null;case 19:if(bf(n),s=n.memoizedState,s===null)return Ye(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)qo(s,!1);else{if(Je!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=tu(t),f!==null){for(n.flags|=128,qo(s,!1),t=f.updateQueue,n.updateQueue=t,mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)sg(a,t),a=a.sibling;return Ho(n,Mn.current&1|2),ge&&ra(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&Y()>Ru&&(n.flags|=128,u=!0,qo(s,!1),n.lanes=4194304)}else{if(!u)if(t=tu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,mu(n,t),qo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!ge)return Ye(n),null}else 2*Y()-s.renderingStartTime>Ru&&a!==536870912&&(n.flags|=128,u=!0,qo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Y(),t.sibling=null,f=Mn.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ge?Ho(n,f):(a=f,At(Sn,n),At(Mn,a),wn===null&&(wn=n)),ge&&ra(n,s.treeForkCount),t}return Ye(n),null;case 22:case 23:return ti(n),xf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ye(n),n.subtreeFlags&6&&(n.flags|=8192)):Ye(n),a=n.updateQueue,a!==null&&mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Ut(Ar),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),oa(nn),Ye(n),null;case 25:return null;case 30:return n.flags|=33554432,Ye(n),null}throw Error(r(156,n.tag))}function mM(t,n){switch(uf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return oa(nn),St(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return yt(n),null;case 31:if(n.memoizedState!==null){if(ti(n),n.alternate===null)throw Error(r(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ti(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return bf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return St(),null;case 10:return oa(n.type),null;case 22:case 23:return ti(n),xf(),t!==null&&Ut(Ar),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return oa(nn),null;case 25:return null;default:return null}}function O_(t,n){switch(uf(n),n.tag){case 3:oa(nn),St();break;case 26:case 27:case 5:yt(n);break;case 4:St();break;case 31:n.memoizedState!==null&&ti(n);break;case 13:ti(n);break;case 19:bf(n);break;case 10:oa(n.type);break;case 22:case 23:ti(n),xf(),t!==null&&Ut(Ar);break;case 24:oa(nn)}}function Yo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,_=a.inst;s=f(),_.destroy=s}a=a.next}while(a!==u)}}catch(b){ze(n,n.return,b)}}function Va(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var _=s.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,u=n;var H=a,Q=b;try{Q()}catch(lt){ze(u,H,lt)}}}s=s.next}while(s!==f)}}catch(lt){ze(n,n.return,lt)}}function P_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Tg(n,a)}catch(s){ze(t,t.return,s)}}}function z_(t,n,a){a.props=Nr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ze(t,n,s)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,f=na(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=k0(f)),s=u.ref;break;case 7:if(t.stateNode===null){var _=new ri(t);g(t.child,!1,rx,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){ze(t,n,b)}}function xn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){ze(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ze(t,n,u)}else a.current=null}function gu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Z0(t.stateNode,n[a])}function I_(t){for(var n=t.return;n!==null&&(nh(n)&&Z0(t.stateNode,n.stateNode),!eh(n));)n=n.return}function Wo(t){for(var n=t.return;n!==null&&(nh(n)&&sx(t.stateNode,n.stateNode),!eh(n));)n=n.return}function eh(t){return t.tag===5||t.tag===3||t.tag===27}function nh(t){return t&&t.tag===7&&t.stateNode!==null}function ih(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){ze(t,t.return,u)}}function ah(t,n,a){try{var s=t.stateNode;GM(s,t.type,a,n),s[Ht]=n}catch(u){ze(t,t.return,u)}}function B_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function rh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||B_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi)),gu(t,s),Ne=!0;else if(u!==4&&(u===27&&(gu(t,s),s=null,Za(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(sh(t,n,a,s),t=t.sibling;t!==null;)sh(t,n,a,s),t=t.sibling}function _u(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),gu(t,s),Ne=!0;else if(u!==4&&(u===27&&(gu(t,s),s=null,Za(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(_u(t,n,a,s),t=t.sibling;t!==null;)_u(t,n,a,s),t=t.sibling}function F_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Tn(n,s,a),n[Qt]=t,n[Ht]=a}catch(f){ze(t,t.return,f)}}var vu=!1,ei=null;function H_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(vu=!0)}var Hi=null;function G_(){var t=Hi;return Hi=null,t}var Vn=0;function Ms(t,n,a,s,u){return Vn=0,V_(t.child,n,a,s,u)}function V_(t,n,a,s,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var b=kh(_);s.push(b),b.view&&(f=!0)}else f||kh(_).view&&(f=!0);vu=!0,G0(_,Vn===0?n:n+"_"+Vn,a),Vn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||V_(t.child,n,a,s,u)&&(f=!0));t=t.sibling}return f}function Gi(t,n){for(;t!==null;)t.tag===5?V0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function yu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(yu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ia(n.default,n.share),n!=="none"&&(Ms(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function oh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=na(s,a),f=ia(s.default,a.paired?s.share:s.enter);f!=="none"?Ms(t,u,f,null,!1)?(yu(t),a.paired||n||Ds(t,s.onEnter)):Gi(t.child,!1):yu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)oh(t,n),t=t.sibling;else yu(t)}function lh(t){if(ei!==null&&ei.size!==0){var n=ei;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=ia(a.default,a.share);if(f!=="none"&&(Ms(t,s,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Ds(t,a.onShare)):Gi(t.child,!1)),n.delete(s),n.size===0)break}}}lh(t)}t=t.sibling}}}function uh(t){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode),s=ei!==null?ei.get(a):void 0,u=ia(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(Ms(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,ei.delete(a),Ds(t,n.onShare)):Ds(t,n.onExit):Gi(t.child,!1)),ei!==null&&lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uh(t),t=t.sibling;else ei!==null&&lh(t)}function k_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=na(n,t.stateNode);n=ia(n.default,n.update),t.flags&=-5,n!=="none"&&Ms(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&k_(t);t=t.sibling}}function ch(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}ch(t)}t=t.sibling}}function Eu(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),ch(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Eu(t),t=t.sibling;else ch(t)}function X_(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&X_(t),t=t.sibling}function fh(t,n,a,s,u,f,_){for(var b=!1;n!==null;){if(n.tag===5){var H=n.stateNode;if(f!==null&&Vn<f.length){var Q=f[Vn],lt=kh(H);(Q.view||lt.view)&&(b=!0);var vt;if(vt=(t.flags&4)===0)if(lt.clip)vt=!0;else{vt=Q.rect;var Z=lt.rect;vt=vt.y!==Z.y||vt.x!==Z.x||vt.height!==Z.height||vt.width!==Z.width}vt&&(t.flags|=4),lt.abs?lt=!Q.abs:(Q=Q.rect,lt=lt.rect,lt=Q.height!==lt.height||Q.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&G0(H,Vn===0?a:a+"_"+Vn,u),b&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(H,Vn===0?s:s+"_"+Vn,n.memoizedProps)),Vn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:fh(t,n.child,a,s,u,f,_)&&(b=!0));n=n.sibling}return b}function q_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=na(a,s),f=ia(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;Vn=0,u=fh(s,b,u,u,f,_,!1),(t.flags&4)!==0&&u&&Ds(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&q_(t);t=t.sibling}}var _n=!1,Le=!1,Vi=!1,hh=!1,Y_=typeof WeakSet=="function"?WeakSet:Set,vn=null,ki=!1,jo=!1,Su=!1,dh=!1;function gM(t,n,a){if(t=t.containerInfo,Bh=Hs,t=Km(t),Jc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var b=0,H=-1,Q=-1,lt=0,vt=0,Z=t,rt=null;e:for(;;){for(var Dt;Z!==s||f!==0&&Z.nodeType!==3||(H=b+f),Z!==_||u!==0&&Z.nodeType!==3||(Q=b+u),Z.nodeType===3&&(b+=Z.nodeValue.length),(Dt=Z.firstChild)!==null;)rt=Z,Z=Dt;for(;;){if(Z===t)break e;if(rt===s&&++lt===f&&(H=b),rt===_&&++vt===u&&(Q=b),(Dt=Z.nextSibling)!==null)break;Z=rt,rt=Z.parentNode}Z=Dt}s=H===-1||Q===-1?null:{start:H,end:Q}}else s=null}s=s||{start:0,end:0}}else s=null;for(Fh={focusedElem:t,selectionRange:s},Hs=!1,a=(a&335544064)===a,vn=n,n=a?9270:1024;vn!==null;){if(t=vn,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&uh(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&H_(t),Mu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&uh(s),Mu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&H_(t),Mu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,vn=s):(a&&k_(t),Mu(a))}}ei=null}function Mu(t){for(;vn!==null;){var n=vn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var _=Nr(n.type,u);a=f.getSnapshotBeforeUpdate(_,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){ze(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Yh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Yh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=na(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=ia(u.default,u.update),u!=="none"&&Ms(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,vn=s;break}vn=n.return}}function W_(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Xi(t,a),s&4&&Yo(5,a);break;case 1:if(Xi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){ze(a,a.return,_)}else{var u=Nr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){ze(a,a.return,_)}}s&64&&P_(a),s&512&&Fi(a,a.return);break;case 3:if(Xi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Tg(t,n)}catch(_){ze(a,a.return,_)}}break;case 27:n===null&&s&4&&F_(a);case 26:case 5:Xi(t,a),n===null&&s&4&&ih(a),s&512&&Fi(a,a.return);break;case 12:Xi(t,a);break;case 31:Xi(t,a),s&4&&Q_(t,a);break;case 13:Xi(t,a),s&4&&J_(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=CM.bind(null,a),ux(t,a))));break;case 22:if(s=a.memoizedState!==null||_n,!s){var f=n!==null&&n.memoizedState!==null||Le;n=_n,u=Le,_n=s,(Le=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),bi(t,a,s)):Xi(t,a),_n=n,Le=u}break;case 30:Xi(t,a),s&512&&Fi(a,a.return);break;case 7:s&512&&Fi(a,a.return);default:Xi(t,a)}}function ph(t,n){for(t=t.child;t!==null;)j_(t,n),t=t.sibling}function j_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(H){ze(t,t.return,H)}mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(H){ze(t,t.return,H)}break;case 18:try{var b=t.stateNode;n?H0(b,!0):H0(t.stateNode,!1)}catch(H){ze(t,t.return,H)}break;case 22:case 23:t.memoizedState===null&&ph(t,n);break;default:ph(t,n)}}function mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:j_(a,s);break t;case 22:a.memoizedState===null&&mh(a,s);break t;default:mh(a,s)}}t=t.sibling}}function Z_(t){var n=t.alternate;n!==null&&(t.alternate=null,Z_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ae(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ze=null,kn=!1;function xi(t,n,a){for(a=a.child;a!==null;)K_(t,n,a),a=a.sibling}function K_(t,n,a){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Le||xn(a,n),xi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Le&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Le||xn(a,n),Wo(a);var s=Ze,u=kn;Za(a.type)&&(Ze=a.stateNode,kn=!1),xi(t,n,a),tv(a.stateNode,a.type,a.memoizedProps),Ze=s,kn=u;break;case 5:Le||xn(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),s=Ze,u=kn,Ze=null,xi(t,n,a),Ze=s,kn=u,Ze!==null)if(kn)try{(Ze.nodeType===9?Ze.body:Ze.nodeName==="HTML"?Ze.ownerDocument.body:Ze).removeChild(a.stateNode),Ne=!0}catch(f){ze(a,n,f)}else try{Ze.removeChild(a.stateNode),Ne=!0}catch(f){ze(a,n,f)}break;case 18:Ze!==null&&(kn?(t=Ze,F0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Gs(t)):F0(Ze,a.stateNode));break;case 4:s=Ze,u=kn,Ze=a.stateNode.containerInfo,kn=!0,xi(t,n,a),Ze=s,kn=u;break;case 0:case 11:case 14:case 15:Va(2,a,n),Le||Va(4,a,n),xi(t,n,a);break;case 1:Le||(xn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&z_(a,n,s)),xi(t,n,a);break;case 21:xi(t,n,a);break;case 22:Le=(s=Le)||a.memoizedState!==null,xi(t,n,a),Le=s;break;case 30:xn(a,n),xi(t,n,a);break;case 7:Le||xn(a,n),xi(t,n,a);break;default:xi(t,n,a)}}function Q_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Gs(t)}catch(a){ze(n,n.return,a)}}}function J_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Gs(t)}catch(a){ze(n,n.return,a)}}function _M(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Y_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Y_),n;default:throw Error(r(435,t.tag))}}function xu(t,n){var a=_M(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=wM.bind(null,t,s);s.then(u,u)}})}function zn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],_=t,b=n,H=b;t:for(;H!==null;){switch(H.tag){case 27:if(Za(H.type)){Ze=H.stateNode,kn=!1;break t}break;case 5:Ze=H.stateNode,kn=!1;break t;case 3:case 4:Ze=H.stateNode.containerInfo,kn=!0;break t}H=H.return}if(Ze===null)throw Error(r(160));K_(_,b,f),Ze=null,kn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)$_(n,t,a),n=n.sibling}var Ti=null;function $_(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var _=s[f];_.ref.impl=_.nextImpl}zn(n,t,a),In(t),u&4&&(Va(3,t,t.return),Yo(3,t),Va(5,t,t.return));break;case 1:zn(n,t,a),In(t),u&512&&(Le||s===null||xn(s,s.return)),u&64&&_n&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ti,zn(n,t,a),In(t),u&512&&(Le||s===null||xn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(_n)t.stateNode=z0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Wt]||s[Qt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Tn(s,n,a),s[Qt]=t,ue(s),n=s;break t;case"link":if(f=sv("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(s=f[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}s=u.createElement(n),Tn(s,n,a),u.head.appendChild(s);break;case"meta":if(f=sv("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(s=f[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}s=u.createElement(n),Tn(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Qt]=t,ue(s),n=s}t.stateNode=n}else _n||$h(f,t.type,t.stateNode);else t.stateNode=rv(f,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Le||n.parentNode.removeChild(n)):u.count--,a===null?_n||$h(f,t.type,t.stateNode):rv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ah(t,t.memoizedProps,s.memoizedProps);break;case 27:zn(n,t,a),In(t),u&512&&(Le||s===null||xn(s,s.return)),s!==null&&u&4&&ah(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=Vi,Vi=!1,zn(n,t,a),Vi=f,In(t),u&512&&(Le||s===null||xn(s,s.return)),t.flags&32){n=t.stateNode;try{as(n,""),Ne=!0}catch(lt){ze(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,ah(t,n,s!==null?s.memoizedProps:n)),u&1024&&(hh=!0);break;case 6:if(zn(n,t,a),In(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(lt){ze(t,t.return,lt)}}break;case 3:if(Ne=!1,Bu=null,f=Ti,Ti=il(n.containerInfo),zn(n,t,a),Ti=f,In(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Gs(n.containerInfo)}catch(lt){ze(t,t.return,lt)}hh&&(hh=!1,t0(t)),Ne=!1;break;case 4:u=Vi,Vi=_n,s=Em(),f=Ti,Ti=il(t.stateNode.containerInfo),zn(n,t,a),In(t),Ti=f,Ne&&jo&&(Su=!0),Ne=s,Vi=u;break;case 12:zn(n,t,a),In(t);break;case 31:zn(n,t,a),In(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 13:zn(n,t,a),In(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Au=Y()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 22:f=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var b=_n,H=Le,Q=Vi;_n=b||f,Vi=Q||f,Le=H||_,zn(n,t,a),Le=H,Vi=Q,_n=b,In(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||_||_n||Le||(n=_||Le,a=_n,s=Le,_n=f||_n,Le=n,ka(t,2),_n=a,Le=s),!f&&Vi||ph(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,xu(t,a))));break;case 19:zn(n,t,a),In(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xu(t,n)));break;case 30:u&512&&(Le||s===null||xn(s,s.return)),u=Em(),f=jo,_=(a&335544064)===a,b=t.memoizedProps,jo=_&&ia(b.default,b.update)!=="none",zn(n,t,a),In(t),_&&s!==null&&Ne&&(t.flags|=4),jo=f,Ne=u;break;case 21:break;case 7:u&512&&(Le||s===null||xn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:zn(n,t,a),In(t)}}function In(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(B_(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(nh(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(eh(u))break;u=u.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,H=rh(t);_u(t,H,b,_);break;case 5:var Q=a.stateNode;a.flags&32&&(as(Q,""),a.flags&=-33);var lt=rh(t);_u(t,lt,Q,_);break;case 3:case 4:var vt=a.stateNode.containerInfo,Z=rh(t);sh(t,Z,vt,_);break;default:throw Error(r(161))}}catch(rt){ze(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function t0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;t0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Hs=!0,n.reset(),Hs=!1),t=t.sibling}}function xs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)e0(n,t),n=n.sibling;else q_(n)}function e0(t,n){var a=t.alternate;if(a===null)oh(t,!1);else switch(t.tag){case 3:if(dh=ki=!1,G_(),xs(n,t),!ki&&!Su){if(t=Hi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];V0(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dh=!0}Hi=null;break;case 5:xs(n,t);break;case 4:s=ki,ki=!1,xs(n,t),ki&&(Su=!0),ki=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?oh(t,!1):xs(n,t));break;case 30:s=ki,u=G_(),ki=!1,xs(n,t),ki&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=na(f,_),_=na(a.memoizedProps,_);var b=ia(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Vn=0,n=fh(t,a,n,_,b,f,!0),Vn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ds(t,t.memoizedProps.onUpdate),Hi=u):u!==null&&(u.push.apply(u,Hi),Hi=u),ki=(t.flags&32)!==0?!0:s;break;default:xs(n,t)}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)W_(t,n.alternate,n),n=n.sibling}function ka(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Va(4,a,a.return),ka(a,s);break;case 1:xn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&z_(a,a.return,u),ka(a,s);break;case 27:(s&2)!==0&&tv(a.stateNode,a.type,a.memoizedProps);case 5:xn(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),ka(a,s);break;case 6:Wo(a);break;case 26:xn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Le||u.parentNode.removeChild(u),ka(a,s);break;case 22:a.memoizedState===null&&ka(a,s);break;case 30:xn(a,a.return),ka(a,s);break;case 7:xn(a,a.return);default:ka(a,s)}t=t.sibling}}function bi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,_=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:bi(u,f,a),Yo(4,f);break;case 1:if(bi(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){ze(s,s.return,lt)}if(s=f,u=s.updateQueue,u!==null){var H=s.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)xg(Q[u],H)}catch(lt){ze(s,s.return,lt)}}b&&_&64&&P_(f),Fi(f,f.return);break;case 27:(a&2)!==0&&F_(f);case 5:f.tag!==5&&f.tag!==27||I_(f),bi(u,f,a),b&&s===null&&_&4&&ih(f),Fi(f,f.return);break;case 6:I_(f);break;case 26:H=f.stateNode,f.memoizedState!==null||H===null||_n||$h(il(H.ownerDocument),f.type,H),bi(u,f,a),b&&s===null&&_&4&&ih(f),Fi(f,f.return);break;case 12:bi(u,f,a);break;case 31:bi(u,f,a),b&&_&4&&Q_(u,f);break;case 13:bi(u,f,a),b&&_&4&&J_(u,f);break;case 22:f.memoizedState===null&&bi(u,f,a),Fi(f,f.return);break;case 30:bi(u,f,a),Fi(f,f.return);break;case 7:Fi(f,f.return);default:bi(u,f,a)}n=n.sibling}}function gh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Lo(a))}function _h(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Lo(t))}function _i(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)n0(t,n,a,s),n=n.sibling;else u&&X_(n)}function n0(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Eu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,a,s),f&2048&&Yo(9,n);break;case 1:_i(t,n,a,s);break;case 3:_i(t,n,a,s),u&&dh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Lo(f)));break;case 12:if(f&2048){_i(t,n,a,s),f=n.stateNode;try{var _=n.memoizedProps,b=_.id,H=_.onPostCommit;typeof H=="function"&&H(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Q){ze(n,n.return,Q)}}else _i(t,n,a,s);break;case 31:_i(t,n,a,s);break;case 13:_i(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Eu(b),_._visibility&2?_i(t,n,a,s):Zo(t,n)):(u&&b!==null&&b.memoizedState!==null&&Eu(n),_._visibility&2?_i(t,n,a,s):(_._visibility|=2,Ts(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&gh(b,n);break;case 24:_i(t,n,a,s),f&2048&&_h(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Gi(f.child,!0),Gi(n.child,!0))),_i(t,n,a,s);break;default:_i(t,n,a,s)}}function Ts(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,b=a,H=s,Q=_.flags;switch(_.tag){case 0:case 11:case 15:Ts(f,_,b,H,u),Yo(8,_);break;case 23:break;case 22:var lt=_.stateNode;_.memoizedState!==null?lt._visibility&2?Ts(f,_,b,H,u):Zo(f,_):(lt._visibility|=2,Ts(f,_,b,H,u)),u&&Q&2048&&gh(_.alternate,_);break;case 24:Ts(f,_,b,H,u),u&&Q&2048&&_h(_.alternate,_);break;default:Ts(f,_,b,H,u)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:Zo(a,s),u&2048&&gh(s.alternate,s);break;case 24:Zo(a,s),u&2048&&_h(s.alternate,s);break;default:Zo(a,s)}n=n.sibling}}var Ur=8192;function Lr(t,n,a){if(t.subtreeFlags&Ur)for(t=t.child;t!==null;)i0(t,n,a),t=t.sibling}function i0(t,n,a){switch(t.tag){case 26:Lr(t,n,a),t.flags&Ur&&(t.memoizedState!==null?xx(a,Ti,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&cv(a,t)));break;case 5:Lr(t,n,a),t.flags&Ur&&(t=t.stateNode,(n&335544128)===n&&cv(a,t));break;case 3:case 4:var s=Ti;Ti=il(t.stateNode.containerInfo),Lr(t,n,a),Ti=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Ur,Ur=16777216,Lr(t,n,a),Ur=s):Lr(t,n,a));break;case 30:if((t.flags&Ur)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,ei===null&&(ei=new Map),ei.set(s,u)}Lr(t,n,a);break;default:Lr(t,n,a)}}function a0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];vn=s,s0(s,t)}a0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)r0(t),t=t.sibling}function r0(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&Va(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Tu(t)):Ko(t);break;default:Ko(t)}}function Tu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];vn=s,s0(s,t)}a0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Va(8,n,n.return),Tu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Tu(n));break;default:Tu(n)}t=t.sibling}}function s0(t,n){for(;vn!==null;){var a=vn;switch(a.tag){case 0:case 11:case 15:Va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,vn=s;else t:for(a=t;vn!==null;){s=vn;var u=s.sibling,f=s.return;if(Z_(s),s===a){vn=null;break t}if(u!==null){u.return=f,vn=u;break t}vn=f}}}var vM={getCacheForType:function(t){var n=En(nn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return En(nn).controller.signal}},yM=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Xe=null,Ee=null,xe=0,Pe=0,ni=null,Xa=!1,bs=!1,vh=!1,ha=0,Je=0,qa=0,Or=0,bu=0,ii=0,As=0,Qo=null,Xn=null,yh=!1,Au=0,o0=0,Ru=1/0,Cu=null,Ya=null,Ke=0,Ai=null,Pr=null,qi=0,Eh=0,Sh=null,l0=null,Rs=null,Cs=null,ws=null,Jo=0,wu=null;function ai(){return(Ue&2)!==0&&xe!==0?xe&-xe:k.T!==null?Nh():jt()}function u0(){if(ii===0)if((xe&536870912)===0||ge){var t=gr;gr<<=1,(gr&3932160)===0&&(gr=262144),ii=t}else ii=536870912;return t=Sn.current,t!==null&&(t.flags|=32),ii}function Ds(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=k0(na(t.memoizedProps,a))),Cs===null&&(Cs=[]),Cs.push(n.bind(null,s))}}function qn(t,n,a){(t===Xe&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Ns(t,0),Wa(t,xe,ii,!1)),D(t,a),((Ue&2)===0||t!==Xe)&&(t===Xe&&((Ue&2)===0&&(Or|=a),Je===4&&Wa(t,xe,ii,!1)),Yi(t))}function c0(t,n,a){if((Ue&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ra(t,n),u=s?MM(t,n):xh(t,n,!0),f=s;do{if(u===0){bs&&!s&&Wa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!EM(a)){u=xh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;u=Qo;var H=b.current.memoizedState.isDehydrated;if(H&&(Ns(b,_).flags|=256),_=xh(b,_,!1),_!==2&&_!==6){if(vh&&!H){b.errorRecoveryDisabledLanes|=f,Or|=f,u=4;break t}f=Xn,Xn=u,f!==null&&(Xn===null?Xn=f:Xn.push.apply(Xn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Ns(t,0),Wa(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Wa(s,n,ii,!Xa);break t;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Au+300-Y(),10<u)){if(Wa(s,n,ii,!Xa),$i(s,0,!0)!==0)break t;qi=n,s.timeoutHandle=Vh(f0.bind(null,s,a,Xn,Cu,yh,n,ii,Or,As,Xa,f,"Throttled",-0,0),u);break t}f0(s,a,Xn,Cu,yh,n,ii,Or,As,Xa,f,null,-0,0)}}break}while(!0);Yi(t)}function f0(t,n,a,s,u,f,_,b,H,Q,lt,vt,Z,rt){t.timeoutHandle=-1;var Dt=n.subtreeFlags,qt=(f&335544064)===f;if(vt=null,(qt||Dt&8192||(Dt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},ei=null,i0(n,f,vt),qt&&(Dt=vt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=sl.bind(Dt),qt.finished.then(Dt,Dt))),Dt=(f&62914560)===f?Au-Y():(f&4194048)===f?o0-Y():0,Dt=Tx(vt,Dt),Dt!==null)){qi=f,t.cancelPendingCommit=Dt(y0.bind(null,t,n,f,a,s,u,_,b,H,Q,lt,vt,null,Z,rt)),Wa(t,f,_,!Q);return}y0(t,n,f,a,s,u,_,b,H,Q,lt,vt)}function EM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!$n(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(t,n,a,s){n=Eo(t,n),n&=~bu,n&=~Or,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-An(u),_=1<<f;s[f]=-1,u&=~_}a!==0&&ct(t,a,n)}function Du(){return(Ue&6)===0?($o(0),!1):!0}function Mh(){if(Ee!==null){if(Pe===0)var t=Ee.return;else t=Ee,sa=Mr=null,Df(t),_s=null,zo=0,t=Ee;for(;t!==null;)O_(t.alternate,t),t=t.return;Ee=null}}function Ns(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,XM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),qi=0,Mh(),Xe=t,Ee=a=aa(t.current,null),xe=n,Pe=0,ni=null,Xa=!1,bs=Ra(t,n),vh=!1,As=ii=bu=Or=qa=Je=0,Xn=Qo=null,yh=!1,ha=Eo(t,n),Bl(),a}function h0(t,n){fe=null,k.H=uu,n===gs||n===Zl?(n=yg(),Pe=3):n===_f?(n=yg(),Pe=4):Pe=n===qf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ni=n,Ee===null&&(Je=1,cu(t,di(n,t.current)))}function d0(){var t=Sn.current;return t===null?!0:(xe&4194048)===xe?wn===null:(xe&62914560)===xe||(xe&536870912)!==0?t===wn:!1}function p0(){var t=k.H;return k.H=uu,t===null?uu:t}function m0(){var t=k.A;return k.A=vM,t}function Nu(){Je=4,Xa||(xe&4194048)!==xe&&Sn.current!==null||(bs=!0),(qa&134217727)===0&&(Or&134217727)===0||Xe===null||Wa(Xe,xe,ii,!1)}function xh(t,n,a){var s=Ue;Ue|=2;var u=p0(),f=m0();(Xe!==t||xe!==n)&&(Cu=null,Ns(t,n)),n=!1;var _=Je;t:do try{if(Pe!==0&&Ee!==null){var b=Ee,H=ni;switch(Pe){case 8:Mh(),_=6;break t;case 3:case 2:case 9:case 6:Sn.current===null&&(n=!0);var Q=Pe;if(Pe=0,ni=null,Us(t,b,H,Q),a&&bs){_=0;break t}break;default:Q=Pe,Pe=0,ni=null,Us(t,b,H,Q)}}SM(),_=Je;break}catch(lt){h0(t,lt)}while(!0);return n&&t.shellSuspendCounter++,sa=Mr=null,Ue=s,k.H=u,k.A=f,Ee===null&&(Xe=null,xe=0,Bl()),_}function SM(){for(;Ee!==null;)g0(Ee)}function MM(t,n){var a=Ue;Ue|=2;var s=p0(),u=m0();Xe!==t||xe!==n?(Cu=null,Ru=Y()+500,Ns(t,n)):bs=Ra(t,n);t:do try{if(Pe!==0&&Ee!==null){n=Ee;var f=ni;e:switch(Pe){case 1:Pe=0,ni=null,Us(t,n,f,1);break;case 2:case 9:if(_g(f)){Pe=0,ni=null,_0(n);break}n=function(){Pe!==2&&Pe!==9||Xe!==t||(Pe=7),Yi(t)},f.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:_g(f)?(Pe=0,ni=null,_0(n)):(Pe=0,ni=null,Us(t,n,f,7));break;case 5:var _=null;switch(Ee.tag){case 26:_=Ee.memoizedState;case 5:case 27:var b=Ee;if(_?lv(_):b.stateNode.complete){Pe=0,ni=null;var H=b.sibling;if(H!==null)Ee=H;else{var Q=b.return;Q!==null?(Ee=Q,Uu(Q)):Ee=null}break e}}Pe=0,ni=null,Us(t,n,f,5);break;case 6:Pe=0,ni=null,Us(t,n,f,6);break;case 8:Mh(),Je=6;break t;default:throw Error(r(462))}}xM();break}catch(lt){h0(t,lt)}while(!0);return sa=Mr=null,k.H=s,k.A=u,Ue=a,Ee!==null?0:(Xe=null,xe=0,Bl(),Je)}function xM(){for(;Ee!==null&&!ce();)g0(Ee)}function g0(t){var n=U_(t.alternate,t,ha);t.memoizedProps=t.pendingProps,n===null?Uu(t):Ee=n}function _0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=b_(a,n,n.pendingProps,n.type,void 0,xe);break;case 11:n=b_(a,n,n.pendingProps,n.type.render,n.ref,xe);break;case 5:Df(n);var s=n;s===gn&&(ge?(Xl(s),s.tag===5&&s.stateNode!=null&&(qe=s.stateNode)):(Xl(s),ge=!0));default:O_(a,n),n=Ee=sg(n,ha),n=U_(a,n,ha)}t.memoizedProps=t.pendingProps,n===null?Uu(t):Ee=n}function Us(t,n,a,s){sa=Mr=null,Df(n),_s=null,zo=0;var u=n.return;try{if(cM(t,u,n,a,xe)){Je=1,cu(t,di(a,t.current)),Ee=null;return}}catch(f){if(u!==null)throw Ee=u,f;Je=1,cu(t,di(a,t.current)),Ee=null;return}n.flags&32768?(ge||s===1?t=!0:bs||(xe&536870912)!==0?t=!1:(Xa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Sn.current,s!==null&&s.tag===13&&(s.flags|=16384))),v0(n,t)):Uu(n)}function Uu(t){var n=t;do{if((n.flags&32768)!==0){v0(n,Xa);return}t=n.return;var a=pM(n.alternate,n,ha);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);Je===0&&(Je=5)}function v0(t,n){do{var a=mM(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);Je=6,Ee=null}function y0(t,n,a,s,u,f,_,b,H,Q,lt,vt){t.cancelPendingCommit=null;do Lu();while(Ke!==0);if((Ue&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Xe&&(Ee=Xe=null,xe=0),Pr=n,Ai=t,qi=a,Sh=u,l0=s,TM(t,n,a,_,b,H,vt)}}function TM(t,n,a,s,u,f,_){var b=n.lanes|n.childLanes;if(Eh=b,b|=af,$(t,a,b,s,u,f),Cs=null,(a&335544064)===a?(ws=JS(t),s=10262):(ws=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,DM(It,function(){return Rh(),null})):(t.callbackNode=null,t.callbackPriority=0),vu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=k.T,k.T=null,u=st.p,st.p=2,f=Ue,Ue|=4;try{gM(t,n,a)}finally{Ue=f,st.p=u,k.T=s}}Ke=1,vu?Rs=KM(_,t.containerInfo,ws,Th,bh,AM,Ah,Rh,bM):(Th(),bh(),Ah())}function bM(t){if(Ke!==0){var n=Ai.onRecoverableError;n(t,{componentStack:null})}}function AM(){Ke===3&&(Ke=0,e0(Pr,Ai),Ke=4)}function Th(){if(Ke===1){Ke=0;var t=Ai,n=Pr,a=qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=k.T,k.T=null;var u=st.p;st.p=2;var f=Ue;Ue|=4;try{jo=Su=!1,$_(n,t,a),a=Fh;var _=Km(t.containerInfo),b=a.focusedElem,H=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&Zm(b.ownerDocument.documentElement,b)){if(H!==null&&Jc(b)){var Q=H.start,lt=H.end;if(lt===void 0&&(lt=Q),"selectionStart"in b)b.selectionStart=Q,b.selectionEnd=Math.min(lt,b.value.length);else{var vt=b.ownerDocument||document,Z=vt&&vt.defaultView||window;if(Z.getSelection){var rt=Z.getSelection(),Dt=b.textContent.length,qt=Math.min(H.start,Dt),he=H.end===void 0?qt:Math.min(H.end,Dt);!rt.extend&&qt>he&&(_=he,he=qt,qt=_);var K=jm(b,qt),V=jm(b,he);if(K&&V&&(rt.rangeCount!==1||rt.anchorNode!==K.node||rt.anchorOffset!==K.offset||rt.focusNode!==V.node||rt.focusOffset!==V.offset)){var at=vt.createRange();at.setStart(K.node,K.offset),rt.removeAllRanges(),qt>he?(rt.addRange(at),rt.extend(V.node,V.offset)):(at.setEnd(V.node,V.offset),rt.addRange(at))}}}}for(vt=[],rt=b;rt=rt.parentNode;)rt.nodeType===1&&vt.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<vt.length;b++){var _t=vt[b];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Hs=!!Bh,Fh=Bh=null}finally{Ue=f,st.p=u,k.T=s}}t.current=n,Ke=2}}function bh(){if(Ke===2){Ke=0;var t=Ai,n=Pr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=k.T,k.T=null;var s=st.p;st.p=2;var u=Ue;Ue|=4;try{W_(t,n.alternate,n)}finally{Ue=u,st.p=s,k.T=a}}Ke=3}}function Ah(){if(Ke===4||Ke===3){Ke=0;var t=Rs;Rs=null,Be();var n=Ai,a=Pr,s=qi,u=l0,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?Ke=5:(Ke=0,Pr=Ai=null,E0(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ya=null),Bt(s),a=a.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=k.T,f=st.p,st.p=2,k.T=null;try{for(var _=n.onRecoverableError,b=0;b<u.length;b++){var H=u[b];_(H.value,{componentStack:H.stack})}}finally{k.T=a,st.p=f}}if(u=Cs,_=ws,ws=null,u!==null&&(Cs=null,_===null&&(_=[]),t!==null))for(H=0;H<u.length;H++)a=(0,u[H])(_),a!==void 0&&t.finished.finally(a);(qi&3)!==0&&Lu(),Yi(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===wu?Jo++:(Jo=0,wu=n):(Jo=0,wu=null),$o(0)}}function E0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Lo(n)))}function Lu(){return Rs!==null&&(Rs.skipTransition(),Rs=null),Th(),bh(),Ah(),Rh()}function Rh(){if(Ke!==5)return!1;var t=Ai,n=Eh;Eh=0;var a=Bt(qi),s=k.T,u=st.p;try{st.p=32>a?32:a,k.T=null,a=Sh,Sh=null;var f=Ai,_=qi;if(Ke=0,Pr=Ai=null,qi=0,(Ue&6)!==0)throw Error(r(331));var b=Ue;if(Ue|=4,r0(f.current),n0(f,f.current,_,a),Ue=b,$o(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(be,f)}catch{}return!0}finally{st.p=u,k.T=s,E0(t,n)}}function S0(t,n,a){n=di(a,n),n=Xf(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(D(t,2),Yi(t))}function ze(t,n,a){if(t.tag===3)S0(t,t,a);else for(;n!==null;){if(n.tag===3){S0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ya===null||!Ya.has(s))){t=di(a,t),a=__(2),s=Ba(n,a,2),s!==null&&(v_(a,s,n,t),D(s,2),Yi(s));break}}n=n.return}}function Ch(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new yM;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(vh=!0,u.add(a),t=RM.bind(null,t,n,a),n.then(t,t))}function RM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(xe&a)===a&&((Je===4||Je===3&&(xe&62914560)===xe&&300>Y()-Au)&&(Ue&2)===0?Ns(t,0):bu|=a,As===xe&&(As=0)),Yi(t)}function M0(t,n){n===0&&(n=Al()),t=yr(t,n),t!==null&&(D(t,n),Yi(t))}function CM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),M0(t,a)}function wM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),M0(t,a)}function DM(t,n){return kt(t,n)}var Ls=null,Os=null,wh=!1,Ou=!1,Dh=!1,ja=0;function Yi(t){t!==Os&&t.next===null&&(Os===null?Ls=Os=t:Os=Os.next=t),Ou=!0,wh||(wh=!0,UM())}function $o(t,n){if(!Dh&&Ou){Dh=!0;do for(var a=!1,s=Ls;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var _=s.suspendedLanes,b=s.pingedLanes;f=(1<<31-An(42|t)+1)-1,f&=u&~(_&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,A0(s,f))}else f=xe,f=$i(s,s===Xe?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Ra(s,f)||(a=!0,A0(s,f));s=s.next}while(a);Dh=!1}}function NM(){x0()}function x0(){Ou=wh=!1;var t=0;ja!==0&&kM()&&(t=ja);for(var n=Y(),a=null,s=Ls;s!==null;){var u=s.next,f=T0(s,n);f===0?(s.next=null,a===null?Ls=u:a.next=u,u===null&&(Os=a)):(a=s,(t!==0||(f&3)!==0)&&(Ou=!0)),s=u}Ke!==0&&Ke!==5||$o(t),ja!==0&&(ja=0)}function T0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-An(f),b=1<<_,H=u[_];H===-1?((b&a)===0||(b&s)!==0)&&(u[_]=Oc(b,n)):H<=n&&(t.expiredLanes|=b),f&=~b}if(n=Xe,a=xe,a=$i(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ve(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ra(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ve(s),Bt(a)){case 2:case 8:a=xt;break;case 32:a=It;break;case 268435456:a=le;break;default:a=It}return s=b0.bind(null,t),a=kt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ve(s),t.callbackPriority=2,t.callbackNode=null,2}function b0(t,n){if(Ke!==0&&Ke!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Lu()&&t.callbackNode!==a)return null;var s=xe;return s=$i(t,t===Xe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(c0(t,s,n),T0(t,Y()),t.callbackNode!=null&&t.callbackNode===a?b0.bind(null,t):null)}function A0(t,n){if(Lu())return null;c0(t,n,!0)}function UM(){qM(function(){(Ue&6)!==0?kt(mt,NM):x0()})}function Nh(){if(ja===0){var t=br;t===0&&(t=mr,mr<<=1,(mr&261888)===0&&(mr=256)),ja=t}return ja}function R0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Dl(t)}function LM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=R0((u[Ht]||null).action),_=s.submitter;_&&(n=(n=_[Ht]||null)?R0(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var b=new Ol("action","action",null,s,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ja!==0){var H=new FormData(u,_);Ff(a,{pending:!0,data:H,method:u.method,action:f},null,H)}}else typeof f=="function"&&(b.preventDefault(),H=new FormData(u,_),Ff(a,{pending:!0,data:H,method:u.method,action:f},f,H))},currentTarget:u}]})}}for(var Uh=0;Uh<nf.length;Uh++){var Lh=nf[Uh],OM=Lh.toLowerCase(),PM=Lh[0].toUpperCase()+Lh.slice(1);Mi(OM,"on"+PM)}Mi($m,"onAnimationEnd"),Mi(tg,"onAnimationIteration"),Mi(eg,"onAnimationStart"),Mi("dblclick","onDoubleClick"),Mi("focusin","onFocus"),Mi("focusout","onBlur"),Mi(XS,"onTransitionRun"),Mi(qS,"onTransitionStart"),Mi(YS,"onTransitionCancel"),Mi(ng,"onTransitionEnd"),Ln("onMouseEnter",["mouseout","mouseover"]),Ln("onMouseLeave",["mouseout","mouseover"]),Ln("onPointerEnter",["pointerout","pointerover"]),Ln("onPointerLeave",["pointerout","pointerover"]),Cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function C0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var _=s.length-1;0<=_;_--){var b=s[_],H=b.instance,Q=b.currentTarget;if(b=b.listener,H!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Q;try{f(u)}catch(lt){Il(lt)}u.currentTarget=null,f=H}else for(_=0;_<s.length;_++){if(b=s[_],H=b.instance,Q=b.currentTarget,b=b.listener,H!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Q;try{f(u)}catch(lt){Il(lt)}u.currentTarget=null,f=H}}}}function Se(t,n){var a=n[Oe];a===void 0&&(a=n[Oe]=new Set);var s=t+"__bubble";a.has(s)||(w0(n,t,2,!1),a.add(s))}function Oh(t,n,a){var s=0;n&&(s|=4),w0(a,t,s,n)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function Ph(t){if(!t[Pu]){t[Pu]=!0,Ca.forEach(function(a){a!=="selectionchange"&&(zM.has(a)||Oh(a,!1,t),Oh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pu]||(n[Pu]=!0,Oh("selectionchange",!1,n))}}function w0(t,n,a,s){switch(vv(n)){case 2:var u=Cx;break;case 8:u=wx;break;default:u=ed}a=u.bind(null,n,a,t),u=void 0,!Vc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function zh(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var b=s.stateNode.containerInfo;if(b===u)break;if(_===4)for(_=s.return;_!==null;){var H=_.tag;if((H===3||H===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;b!==null;){if(_=ln(b),_===null)return;if(H=_.tag,H===5||H===6||H===26||H===27){s=f=_;continue t}b=b.parentNode}}s=s.return}wm(function(){var Q=f,lt=Hc(a),vt=[];t:{var Z=ig.get(t);if(Z!==void 0){var rt=Ol,Dt=t;switch(t){case"keypress":if(Ul(a)===0)break t;case"keydown":case"keyup":rt=ES;break;case"focusin":Dt="focus",rt=Yc;break;case"focusout":Dt="blur",rt=Yc;break;case"beforeblur":case"afterblur":rt=Yc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=lS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=bS;break;case $m:case tg:case eg:rt=fS;break;case ng:rt=RS;break;case"scroll":case"scrollend":rt=sS;break;case"wheel":rt=wS;break;case"copy":case"cut":case"paste":rt=dS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Om;break;case"submit":rt=xS;break;case"toggle":case"beforetoggle":rt=NS}var qt=(n&4)!==0,he=!qt&&(t==="scroll"||t==="scrollend"),K=qt?Z!==null?Z+"Capture":null:Z;qt=[];for(var V=Q,at;V!==null;){var _t=V;if(at=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||at===null||K===null||(_t=Mo(V,K),_t!=null&&qt.push(el(V,_t,at))),he)break;V=V.return}0<qt.length&&(Z=new rt(Z,Dt,null,a,lt),vt.push({event:Z,listeners:qt}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",rt&&a!==Fc&&(Dt=a.relatedTarget||a.fromElement)&&(ln(Dt)||Dt[me]))break t;(Z||rt)&&(Dt=lt.window===lt?lt:(rt=lt.ownerDocument)?rt.defaultView||rt.parentWindow:window,Z?(rt=a.relatedTarget||a.toElement,Z=Q,rt=rt?ln(rt):null,rt!==null&&(he=c(rt),qt=rt.tag,rt!==he||qt!==5&&qt!==27&&qt!==6)&&(rt=null)):(Z=null,rt=Q),Z!==rt&&(qt=Um,_t="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Om,_t="onPointerLeave",K="onPointerEnter",V="pointer"),he=Z==null?Dt:un(Z),at=rt==null?Dt:un(rt),Dt=new qt(_t,V+"leave",Z,a,lt),Dt.target=he,Dt.relatedTarget=at,_t=null,ln(lt)===Q&&(qt=new qt(K,V+"enter",rt,a,lt),qt.target=at,qt.relatedTarget=he,_t=qt),he=_t,qt=Z&&rt?B(Z,rt,IM):null,Z!==null&&D0(vt,Dt,Z,qt,!1),rt!==null&&he!==null&&D0(vt,he,rt,qt,!0)))}t:{if(Z=Q?un(Q):window,rt=Z.nodeName&&Z.nodeName.toLowerCase(),rt==="select"||rt==="input"&&Z.type==="file")var Vt=Vm;else if(Hm(Z))if(km)Vt=GS;else{Vt=FS;var Te=BS}else rt=Z.nodeName,!rt||rt.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&Bc(Q.elementType)&&(Vt=Vm):Vt=HS;if(Vt&&(Vt=Vt(t,Q))){Gm(vt,Vt,a,lt);break t}Te&&Te(t,Z,Q)}switch(Te=Q?un(Q):window,t){case"focusin":(Hm(Te)||Te.contentEditable==="true")&&(ls=Te,$c=Q,Do=null);break;case"focusout":Do=$c=ls=null;break;case"mousedown":tf=!0;break;case"contextmenu":case"mouseup":case"dragend":tf=!1,Qm(vt,a,lt);break;case"selectionchange":if(kS)break;case"keydown":case"keyup":Qm(vt,a,lt)}var $t;if(jc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else os?Bm(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(Pm&&a.locale!=="ko"&&(os||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&os&&($t=Dm()):(wa=lt,kc="value"in wa?wa.value:wa.textContent,os=!0)),Te=zu(Q,ie),0<Te.length&&(ie=new Lm(ie,t,null,a,lt),vt.push({event:ie,listeners:Te}),$t?ie.data=$t:($t=Fm(a),$t!==null&&(ie.data=$t)))),($t=LS?OS(t,a):PS(t,a))&&(ie=zu(Q,"onBeforeInput"),0<ie.length&&(Te=new Lm("onBeforeInput","beforeinput",null,a,lt),vt.push({event:Te,listeners:ie}),Te.data=$t)),LM(vt,t,Q,a,lt)}C0(vt,n)})}function el(t,n,a){return{instance:t,listener:n,currentTarget:a}}function zu(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Mo(t,a),u!=null&&s.unshift(el(t,u,f)),u=Mo(t,n),u!=null&&s.push(el(t,u,f))),t.tag===3)return s;t=t.return}return[]}function IM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function D0(t,n,a,s,u){for(var f=n._reactName,_=[];a!==null&&a!==s;){var b=a,H=b.alternate,Q=b.stateNode;if(b=b.tag,H!==null&&H===s)break;b!==5&&b!==26&&b!==27||Q===null||(H=Q,u?(Q=Mo(a,f),Q!=null&&_.unshift(el(a,Q,H))):u||(Q=Mo(a,f),Q!=null&&_.push(el(a,Q,H)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var BM=/\r\n?/g,FM=/\u0000|\uFFFD/g;function N0(t){return(typeof t=="string"?t:""+t).replace(BM,`
`).replace(FM,"")}function U0(t,n){return n=N0(n),N0(t)===n}function Ie(t,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||as(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&as(t,""+s);else return;break;case"className":wl(t,"class",s);break;case"tabIndex":wl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":wl(t,a,s);break;case"style":Rm(t,s,f);return;case"data":if(n!=="object"){wl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Dl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",u.name,u,null),Ie(t,n,"formEncType",u.formEncType,u,null),Ie(t,n,"formMethod",u.formMethod,u,null),Ie(t,n,"formTarget",u.formTarget,u,null)):(Ie(t,n,"encType",u.encType,u,null),Ie(t,n,"method",u.method,u,null),Ie(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Dl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=zi);return;case"onScroll":s!=null&&Se("scroll",t);return;case"onScrollEnd":s!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Dl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Se("beforetoggle",t),Se("toggle",t),Cl(t,"popover",s);break;case"xlinkActuate":ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ta(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ta(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ta(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ta(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Cl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=aS.get(a)||a,Cl(t,a,s);else return}Ne=!0}function Ih(t,n,a,s,u,f){switch(a){case"style":Rm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")as(t,s);else if(typeof s=="number"||typeof s=="bigint")as(t,""+s);else return;break;case"onScroll":s!=null&&Se("scroll",t);return;case"onScrollEnd":s!=null&&Se("scrollend",t);return;case"onClick":s!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Un.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Ht]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,u);break t}Ne=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Cl(t,a,s)}return}Ne=!0}function Tn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,f,_,a,null)}}u&&Ie(t,n,"srcSet",a.srcSet,a,null),s&&Ie(t,n,"src",a.src,a,null);return;case"input":Se("invalid",t);var b=f=_=u=null,H=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var lt=a[s];if(lt!=null)switch(s){case"name":u=lt;break;case"type":_=lt;break;case"checked":H=lt;break;case"defaultChecked":Q=lt;break;case"value":f=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:Ie(t,n,s,lt,a,null)}}xm(t,f,b,H,Q,_,u,!1);return;case"select":Se("invalid",t),s=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":_=b;break;case"multiple":s=b;default:Ie(t,n,u,b,a,null)}n=f,a=_,t.multiple=!!s,n!=null?is(t,!!s,n,!1):a!=null&&is(t,!!s,a,!0);return;case"textarea":Se("invalid",t),f=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":s=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Ie(t,n,_,b,a,null)}bm(t,s,u,f);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(s=a[H],s!=null))switch(H){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ie(t,n,H,s,a,null)}return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(s=0;s<tl.length;s++)Se(tl[s],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,Q,s,a,null)}return;default:if(Bc(n)){for(lt in a)a.hasOwnProperty(lt)&&(s=a[lt],s!==void 0&&Ih(t,n,lt,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Ie(t,n,b,s,a,null))}var HM={};function GM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,b=null,H=null,Q=null,lt=null;for(rt in a){var vt=a[rt];if(a.hasOwnProperty(rt)&&vt!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":H=vt;default:s.hasOwnProperty(rt)||Ie(t,n,rt,null,s,vt)}}for(var Z in s){var rt=s[Z];if(vt=a[Z],s.hasOwnProperty(Z)&&(rt!=null||vt!=null))switch(Z){case"type":rt!==vt&&(Ne=!0),f=rt;break;case"name":rt!==vt&&(Ne=!0),u=rt;break;case"checked":rt!==vt&&(Ne=!0),Q=rt;break;case"defaultChecked":rt!==vt&&(Ne=!0),lt=rt;break;case"value":rt!==vt&&(Ne=!0),_=rt;break;case"defaultValue":rt!==vt&&(Ne=!0),b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:rt!==vt&&Ie(t,n,Z,rt,s,vt)}}zc(t,_,b,H,Q,lt,f,u);return;case"select":rt=_=b=Z=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":rt=H;default:s.hasOwnProperty(f)||Ie(t,n,f,null,s,H)}for(u in s)if(f=s[u],H=a[u],s.hasOwnProperty(u)&&(f!=null||H!=null))switch(u){case"value":f!==H&&(Ne=!0),Z=f;break;case"defaultValue":f!==H&&(Ne=!0),b=f;break;case"multiple":f!==H&&(Ne=!0),_=f;default:f!==H&&Ie(t,n,u,f,s,H)}n=b,a=_,s=rt,Z!=null?is(t,!!a,Z,!1):!!s!=!!a&&(n!=null?is(t,!!a,n,!0):is(t,!!a,a?[]:"",!1));return;case"textarea":rt=Z=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ie(t,n,b,null,s,u)}for(_ in s)if(u=s[_],f=a[_],s.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Ne=!0),Z=u;break;case"defaultValue":u!==f&&(Ne=!0),rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Ie(t,n,_,u,s,f)}Tm(t,Z,rt);return;case"option":for(var Dt in a)if(Z=a[Dt],a.hasOwnProperty(Dt)&&Z!=null&&!s.hasOwnProperty(Dt))switch(Dt){case"selected":t.selected=!1;break;default:Ie(t,n,Dt,null,s,Z)}for(H in s)if(Z=s[H],rt=a[H],s.hasOwnProperty(H)&&Z!==rt&&(Z!=null||rt!=null))switch(H){case"selected":Z!==rt&&(Ne=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:Ie(t,n,H,Z,s,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)Z=a[qt],a.hasOwnProperty(qt)&&Z!=null&&!s.hasOwnProperty(qt)&&Ie(t,n,qt,null,s,Z);for(Q in s)if(Z=s[Q],rt=a[Q],s.hasOwnProperty(Q)&&Z!==rt&&(Z!=null||rt!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,n));break;default:Ie(t,n,Q,Z,s,rt)}return;default:if(Bc(n)){for(var he in a)Z=a[he],a.hasOwnProperty(he)&&Z!==void 0&&!s.hasOwnProperty(he)&&Ih(t,n,he,void 0,s,Z);for(lt in s)Z=s[lt],rt=a[lt],!s.hasOwnProperty(lt)||Z===rt||Z===void 0&&rt===void 0||Ih(t,n,lt,Z,s,rt);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!s.hasOwnProperty(K)&&Ie(t,n,K,null,s,Z);for(vt in s)Z=s[vt],rt=a[vt],!s.hasOwnProperty(vt)||Z===rt||Z==null&&rt==null||Ie(t,n,vt,Z,s,rt)}function L0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function VM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,_=u.initiatorType,b=u.duration;if(f&&b&&L0(_)){for(_=0,b=u.responseEnd,s+=1;s<a.length;s++){var H=a[s],Q=H.startTime;if(Q>b)break;var lt=H.transferSize,vt=H.initiatorType;lt&&L0(vt)&&(H=H.responseEnd,_+=lt*(H<b?1:(b-Q)/(H-Q)))}if(--s,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Bh=null,Fh=null;function nl(t){return t.nodeType===9?t:t.ownerDocument}function O0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function P0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function z0(t,n,a,s){return a=nl(a).createElement(t),a[Qt]=s,a[Ht]=n,Tn(a,t,n),ue(a),a}function Hh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Gh=null;function kM(){var t=window.event;return t&&t.type==="popstate"?t===Gh?!1:(Gh=t,!0):(Gh=null,!1)}var Vh=typeof setTimeout=="function"?setTimeout:void 0,XM=typeof clearTimeout=="function"?clearTimeout:void 0,I0=typeof Promise=="function"?Promise:void 0,B0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Vh,qM=typeof queueMicrotask=="function"?queueMicrotask:typeof I0<"u"?function(t){return I0.resolve(null).then(t).catch(YM)}:Vh;function YM(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function F0(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Gs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Kh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Kh(a);for(var f=a.firstChild;f;){var _=f.nextSibling,b=f.nodeName;f[Wt]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Kh(t.ownerDocument.body);a=u}while(a);Gs(n)}function H0(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function G0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function V0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function WM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return WM(n,a,t)}function jM(t){return t.documentElement.clientHeight}function ZM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function KM(t,n,a,s,u,f,_,b,H){var Q=n.nodeType===9?n:n.ownerDocument;try{var lt=Q.startViewTransition({update:function(){var Z=Q.defaultView,rt=Z.navigation&&Z.navigation.transition,Dt=Q.fonts.status;s();var qt=[];if(Dt==="loaded"&&(jM(Q),Q.fonts.status==="loading"&&qt.push(Q.fonts.ready)),Dt=qt.length,t!==null)for(var he=t.suspenseyImages,K=0,V=0;V<he.length;V++){var at=he[V];if(!at.complete){var _t=at.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<Z.innerHeight&&_t.left<Z.innerWidth){if(K+=uv(at),K>Fu){qt.length=Dt;break}at=new Promise(ZM.bind(at)),qt.push(at)}}}if(0<qt.length)return Z=Promise.race([Promise.all(qt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(u,u),(rt?Promise.allSettled([rt.finished,Z]):Z).then(f,f);if(u(),rt)return rt.finished.then(f,f);f()},types:a});Q.__reactViewTransition=lt;var vt=[];return lt.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),rt=0;rt<Z.length;rt++){var Dt=Z[rt],qt=Dt.effect,he=qt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){vt.push(Dt),Dt=qt.getKeyframes();for(var K=he=void 0,V=!0,at=0;at<Dt.length;at++){var _t=Dt[at],Vt=_t.width;if(he===void 0)he=Vt;else if(he!==Vt){V=!1;break}if(Vt=_t.height,K===void 0)K=Vt;else if(K!==Vt){V=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}V&&he!==void 0&&K!==void 0&&(qt.setKeyframes(Dt),V=getComputedStyle(qt.target,qt.pseudoElement),V.width!==he||V.height!==K)&&(V=Dt[0],V.width=he,V.height=K,V=Dt[Dt.length-1],V.width=he,V.height=K,qt.setKeyframes(Dt))}}_()},function(Z){Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null);try{if(typeof Z=="object"&&Z!==null)switch(Z.name){case"InvalidStateError":(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null)}Z!==null&&H(Z)}finally{s(),u(),_()}}),lt.finished.finally(function(){for(var Z=0;Z<vt.length;Z++)vt[Z].cancel();Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null),b()}),lt}catch{return s(),u(),_(),null}}function zr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}zr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},zr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[u])}return s},zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function k0(t){return{name:t,group:new zr("group",t),imagePair:new zr("image-pair",t),old:new zr("old",t),new:new zr("new",t)}}function ri(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ri.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(q0(f,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(H){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,H):n.handleEvent(H)}),s!==null&&(u=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Ps(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),g(this._fragmentFiber.child,!1,QM,t,b,s)}this._eventListeners=f}};function QM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}ri.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=q0(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=Ps(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,JM,t,a,u),s.splice(n,1),f!==null&&f()}};function JM(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Ps(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function X0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function q0(t,n,a,s){if(t.length===0)return-1;s=X0(s);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&X0(f.optionsOrUseCapture)===s)return u}return-1}ri.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,Ps(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,Ps(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ri.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Y0,t,void 0,void 0)};function Y0(t,n){return t.tag===6?!1:(t=M(t),cx(t,n))}ri.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,Xh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Y0(n[a],t);a--);};function Xh(t,n){return n.push(t),!1}ri.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=nl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,$M,t,void 0,void 0))};function $M(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ri.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,tx,t,void 0,void 0)};function tx(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ri.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,ex,t,void 0,void 0);for(var a=n=0;a<Ri.length;a++){var s=Ri[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ri[n++]=s}Ri.length=n}};function ex(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ri=[],qh=!1;function nx(t,n,a){Ri.push({fragmentInstance:t,observer:n,instance:a}),qh||(qh=!0,fx(function(){qh=!1;var s=Ri;Ri=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}ri.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,ix,t,void 0,void 0),t};function ix(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ri.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ri.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Xh,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=x(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),H=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&u===t||H||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ax(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ax(t,n,a,s,u){var f=ln(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=B(a,f,et),n===null?n=!1:(g(n,!0,U,f,a),f=E,E=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=B(s,f,et),n===null?n=!1:(g(n,!0,w,f,s),f=E,I=E=null,n=f!==null)),n):!1}function W0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ri.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,Xh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=x(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),W0(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),W0(u,a)):M(u).scrollIntoView(t),s+=a?-1:1}};function rx(t,n){return t=M(t),j0(t,n),!1}function j0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Z0(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Ps(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,b=0;b<Ri.length;b++){var H=Ri[b];(H.fragmentInstance!==n||H.observer!==f||H.instance!==t)&&(Ri[_++]=H)}Ri.length=_,f.observe(t)}),j0(t,n))}function sx(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Ps(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?nx(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Yh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Yh(a),Ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function ox(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Wt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=vi(t.nextSibling),t===null)break}return null}function lx(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=vi(t.nextSibling),t===null))return null;return t}function K0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=vi(t.nextSibling),t===null))return null;return t}function Wh(t){return t.data==="$?"||t.data==="$~"}function jh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function ux(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function vi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Zh=null;function Q0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return vi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function J0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function cx(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function fx(t){B0(function(){B0(function(n){return t(n)})})}function $0(t,n,a){switch(n=nl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function tv(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Ie(t,n,s,null,HM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),Ae(t)}function Kh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ae(t)}var yi=new Map,ev=new Set;function il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var da=st.d;st.d={f:hx,r:dx,D:px,C:mx,L:gx,m:_x,X:yx,S:vx,M:Ex};function hx(){var t=da.f(),n=Du();return t||n}function dx(t){var n=Kn(t);n!==null&&n.tag===5&&n.type==="form"?i_(n):da.r(t)}var zs=typeof document>"u"?null:document;function nv(t,n,a){var s=zs;if(s&&typeof n=="string"&&n){var u=fi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),ev.has(u)||(ev.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Tn(n,"link",t),ue(n),s.head.appendChild(n)))}}function px(t){da.D(t),nv("dns-prefetch",t,null)}function mx(t,n){da.C(t,n),nv("preconnect",t,n)}function gx(t,n,a){da.L(t,n,a);var s=zs;if(s&&t&&n){var u='link[rel="preload"][as="'+fi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fi(a.imageSizes)+'"]')):u+='[href="'+fi(t)+'"]';var f=u;switch(n){case"style":f=Is(t);break;case"script":f=Bs(t)}if(!(yi.has(f)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(al(f))||n==="script"&&s.querySelector(rl(f))))){var _=s.createElement("link");Tn(_,"link",t),n==="style"&&(_[Hn]=!0,_.onload=_.onerror=function(){Qn(_)}),ue(_),s.head.appendChild(_)}}}function _x(t,n){da.m(t,n);var a=zs;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fi(s)+'"][href="'+fi(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Bs(t)}if(!yi.has(f)&&(t=O({rel:"modulepreload",href:t},n),yi.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(f)))return}s=a.createElement("link"),Tn(s,"link",t),ue(s),a.head.appendChild(s)}}}function vx(t,n,a){da.S(t,n,a);var s=zs;if(s&&t){var u=ci(s).hoistableStyles,f=Is(t);n=n||"default";var _=u.get(f);if(!_){var b={loading:0,preload:null};if(_=s.querySelector(al(f)))b.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(f))&&Qh(t,a);var H=_=s.createElement("link");ue(H),Tn(H,"link",t),H._p=new Promise(function(Q,lt){H.onload=Q,H.onerror=lt}),H.addEventListener("load",function(){b.loading|=1}),H.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Iu(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:b},u.set(f,_)}}}function yx(t,n){da.X(t,n);var a=zs;if(a&&t){var s=ci(a).hoistableScripts,u=Bs(t),f=s.get(u);f||(f=a.querySelector(rl(u)),f||(t=O({src:t,async:!0},n),(n=yi.get(u))&&Jh(t,n),f=a.createElement("script"),ue(f),Tn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function Ex(t,n){da.M(t,n);var a=zs;if(a&&t){var s=ci(a).hoistableScripts,u=Bs(t),f=s.get(u);f||(f=a.querySelector(rl(u)),f||(t=O({src:t,async:!0,type:"module"},n),(n=yi.get(u))&&Jh(t,n),f=a.createElement("script"),ue(f),Tn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function iv(t,n,a,s){var u=(u=F.current)?il(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Is(a.href),n=ci(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Is(a.href);var f=ci(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(al(t)))?f._p||(_.instance=f,_.state.loading=5):(f=yi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,f)),Sx(u,t,f,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Bs(a),n=ci(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Is(t){return'href="'+fi(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function av(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function Sx(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Hn]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Hn]=!0,n.onload=n.onerror=Qn.bind(null,n),Tn(n,"link",a),ue(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Bs(t){return'[src="'+fi(t)+'"]'}function rl(t){return"script[async]"+t}function rv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+fi(a.href)+'"]');if(s)return n.instance=s,ue(s),s;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),ue(s),Tn(s,"style",u),Iu(s,a.precedence,t),n.instance=s;case"stylesheet":u=Is(a.href);var f=t.querySelector(al(u));if(f)return n.state.loading|=4,n.instance=f,ue(f),f;s=av(a),(u=yi.get(u))&&Qh(s,u),f=(t.ownerDocument||t).createElement("link"),ue(f);var _=f;return _._p=new Promise(function(b,H){_.onload=b,_.onerror=H}),Tn(f,"link",s),n.state.loading|=4,Iu(f,a.precedence,t),n.instance=f;case"script":return f=Bs(a.src),(u=t.querySelector(rl(f)))?(n.instance=u,ue(u),u):(s=a,(u=yi.get(f))&&(s=O({},a),Jh(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),ue(u),Tn(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Iu(s,a.precedence,t));return n.instance}function Iu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,_=0;_<s.length;_++){var b=s[_];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Qh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Jh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bu=null;function sv(t,n,a){if(Bu===null){var s=new Map,u=Bu=new Map;u.set(a,s)}else u=Bu,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Wt]||f[Qt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var b=s.get(_);b?b.push(f):s.set(_,[f])}}return s}function $h(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Mx(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ov(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function lv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function uv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function cv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=uv(n),t.suspenseyImages.push(n)),t=bx.bind(t),n.decode().then(t,t))}function xx(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Is(s.href),f=n.querySelector(al(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,ue(f);return}f=n.ownerDocument||n,s=av(s),(u=yi.get(u))&&Qh(s,u),f=f.createElement("link"),ue(f);var _=f;_._p=new Promise(function(b,H){_.onload=b,_.onerror=H}),Tn(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Fu=0;function Tx(t,n){return t.stylesheets&&t.count===0&&Gu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Fu===0&&(Fu=62500*VM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Fu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function fv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,fv(this)}function bx(){this.imgCount--,fv(this)}var Hu=null;function Gu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,n.forEach(Ax,t),Hu=null,sl.call(t))}function Ax(t,n){if(!(n.state.loading&4)){var a=Hu.get(t);if(a)var s=a.get(null);else{a=new Map,Hu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||s,f===s&&a.set(null,u),a.set(_,u),this.count++,s=sl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Fs={$$typeof:pt,Provider:null,Consumer:null,_currentValue:Nt,_currentValue2:Nt,_threadCount:0};function Rx(t,n,a,s,u,f,_,b,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=So(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=So(0),this.hiddenUpdates=So(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.transitionTypes=null,this.incompleteTransitions=new Map}function hv(t,n,a,s,u,f,_,b,H,Q,lt,vt){return t=new Rx(t,n,a,_,H,Q,lt,vt,b),n=1,f===!0&&(n|=24),f=Gn(3,null,null,n),t.current=f,f.stateNode=t,n=pf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},vf(f),t}function dv(t){return t?(t=fs,t):fs}function pv(t,n,a,s,u,f){u=dv(u),s.context===null?s.context=u:s.pendingContext=u,s=Ia(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Ba(t,s,n),a!==null&&(qn(a,t,n),Io(a,t,n))}function mv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function td(t,n){mv(t,n),(t=t.alternate)&&mv(t,n)}function gv(t){if(t.tag===13||t.tag===31){var n=yr(t,67108864);n!==null&&qn(n,t,67108864),td(t,67108864)}}function _v(t){if(t.tag===13||t.tag===31){var n=ai();n=Ct(n);var a=yr(t,n);a!==null&&qn(a,t,n),td(t,n)}}var Hs=!0;function Cx(t,n,a,s){var u=k.T;k.T=null;var f=st.p;try{st.p=2,ed(t,n,a,s)}finally{st.p=f,k.T=u}}function wx(t,n,a,s){var u=k.T;k.T=null;var f=st.p;try{st.p=8,ed(t,n,a,s)}finally{st.p=f,k.T=u}}function ed(t,n,a,s){if(Hs){var u=nd(s);if(u===null)zh(t,n,s,Vu,a),yv(t,s);else if(Nx(u,t,n,a,s))s.stopPropagation();else if(yv(t,s),n&4&&-1<Dx.indexOf(t)){for(;u!==null;){var f=Kn(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Pi(f.pendingLanes);if(_!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var H=1<<31-An(_);b.entanglements[1]|=H,_&=~H}Yi(f),(Ue&6)===0&&(Ru=Y()+500,$o(0))}}break;case 31:case 13:b=yr(f,2),b!==null&&qn(b,f,2),Du(),td(f,2)}if(f=nd(s),f===null&&zh(t,n,s,Vu,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else zh(t,n,s,null,a)}}function nd(t){return t=Hc(t),id(t)}var Vu=null;function id(t){if(Vu=null,t=ln(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vu=t,null}function vv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case mt:return 2;case xt:return 8;case It:case Gt:return 32;case le:return 268435456;default:return 32}default:return 32}}var ad=!1,Ka=null,Qa=null,Ja=null,ol=new Map,ll=new Map,$a=[],Dx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function yv(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function ul(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Kn(n),n!==null&&gv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function Nx(t,n,a,s,u){switch(n){case"focusin":return Ka=ul(Ka,t,n,a,s,u),!0;case"dragenter":return Qa=ul(Qa,t,n,a,s,u),!0;case"mouseover":return Ja=ul(Ja,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return ol.set(f,ul(ol.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,ll.set(f,ul(ll.get(f)||null,t,n,a,s,u)),!0}return!1}function Ev(t){var n=ln(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Zt(t.priority,function(){_v(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Zt(t.priority,function(){_v(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=nd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Fc=s,a.target.dispatchEvent(s),Fc=null}else return n=Kn(a),n!==null&&gv(n),t.blockedOn=a,!1;n.shift()}return!0}function Sv(t,n,a){ku(t)&&a.delete(n)}function Ux(){ad=!1,Ka!==null&&ku(Ka)&&(Ka=null),Qa!==null&&ku(Qa)&&(Qa=null),Ja!==null&&ku(Ja)&&(Ja=null),ol.forEach(Sv),ll.forEach(Sv)}function Xu(t,n){t.blockedOn===n&&(t.blockedOn=null,ad||(ad=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ux)))}var qu=null;function Mv(t){qu!==t&&(qu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){qu===t&&(qu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(id(s||a)===null)continue;break}var f=Kn(a);f!==null&&(t.splice(n,3),n-=3,Ff(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Gs(t){function n(H){return Xu(H,t)}Ka!==null&&Xu(Ka,t),Qa!==null&&Xu(Qa,t),Ja!==null&&Xu(Ja,t),ol.forEach(n),ll.forEach(n);for(var a=0;a<$a.length;a++){var s=$a[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<$a.length&&(a=$a[0],a.blockedOn===null);)Ev(a),a.blockedOn===null&&$a.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],_=u[Ht]||null;if(typeof f=="function")_||Mv(a);else if(_){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Ht]||null)b=_.formAction;else if(id(u)!==null)continue}else b=_.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),Mv(a)}}}function xv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function rd(t){this._internalRoot=t}Yu.prototype.render=rd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ai();pv(a,s,t,n,null,null)},Yu.prototype.unmount=rd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;pv(t.current,2,null,t,null,null),Du(),n[me]=null}};function Yu(t){this._internalRoot=t}Yu.prototype.unstable_scheduleHydration=function(t){if(t){var n=jt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<$a.length&&n!==0&&n<$a[a].priority;a++);$a.splice(a,0,t),a===0&&Ev(t)}};var Tv=e.version;if(Tv!=="19.3.1")throw Error(r(527,Tv,"19.3.1"));st.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Lx={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:k,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wu.isDisabled&&Wu.supportsFiber)try{be=Wu.inject(Lx),We=Wu}catch{}}return cl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=d_,f=p_,_=m_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=hv(t,1,!1,null,null,a,s,null,u,f,_,xv),t[me]=n.current,Ph(t),new rd(n)},cl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=d_,_=p_,b=m_,H=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=hv(t,1,!0,n,a??null,s,u,H,f,_,b,xv),n.context=dv(null),a=n.current,s=ai(),s=Ct(s),u=Ia(s),u.callback=null,Ba(a,u,s),a=s,n.current.lanes=a,D(n,a),Yi(n),t[me]=n.current,Ph(t),new Yu(n)},cl.version="19.3.1",cl}var Uv;function Yx(){if(Uv)return od.exports;Uv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),od.exports=qx(),od.exports}var Wx=Yx();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const am="170",ro={ROTATE:0,DOLLY:1,PAN:2},io={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jx=0,Lv=1,Zx=2,gE=1,Kx=2,ya=3,dr=0,jn=1,Ea=2,fr=0,so=1,Ov=2,Pv=3,zv=4,Qx=5,qr=100,Jx=101,$x=102,tT=103,eT=104,nT=200,iT=201,aT=202,rT=203,dp=204,pp=205,sT=206,oT=207,lT=208,uT=209,cT=210,fT=211,hT=212,dT=213,pT=214,mp=0,gp=1,_p=2,uo=3,vp=4,yp=5,Ep=6,Sp=7,_E=0,mT=1,gT=2,hr=0,_T=1,vT=2,yT=3,ET=4,ST=5,MT=6,xT=7,vE=300,co=301,fo=302,Mp=303,xp=304,Dc=306,Tp=1e3,Wr=1001,bp=1002,Oi=1003,TT=1004,ju=1005,Zi=1006,fd=1007,jr=1008,ba=1009,yE=1010,EE=1011,El=1012,rm=1013,Kr=1014,Sa=1015,Sl=1016,sm=1017,om=1018,ho=1020,SE=35902,ME=1021,xE=1022,Ui=1023,TE=1024,bE=1025,oo=1026,po=1027,AE=1028,lm=1029,RE=1030,um=1031,cm=1033,vc=33776,yc=33777,Ec=33778,Sc=33779,Ap=35840,Rp=35841,Cp=35842,wp=35843,Dp=36196,Np=37492,Up=37496,Lp=37808,Op=37809,Pp=37810,zp=37811,Ip=37812,Bp=37813,Fp=37814,Hp=37815,Gp=37816,Vp=37817,kp=37818,Xp=37819,qp=37820,Yp=37821,Mc=36492,Wp=36494,jp=36495,CE=36283,Zp=36284,Kp=36285,Qp=36286,bT=3200,AT=3201,RT=0,CT=1,ur="",li="srgb",go="srgb-linear",Nc="linear",He="srgb",Vs=7680,Iv=519,wT=512,DT=513,NT=514,wE=515,UT=516,LT=517,OT=518,PT=519,Bv=35044,Fv="300 es",Ma=2e3,bc=2001;class $r{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xc=Math.PI/180,Jp=180/Math.PI;function Ml(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dn[o&255]+Dn[o>>8&255]+Dn[o>>16&255]+Dn[o>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[i&63|128]+Dn[i>>8&255]+"-"+Dn[i>>16&255]+Dn[i>>24&255]+Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]).toLowerCase()}function Fn(o,e,i){return Math.max(e,Math.min(i,o))}function zT(o,e){return(o%e+e)%e}function hd(o,e,i){return(1-i)*o+i*e}function fl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const IT={DEG2RAD:xc};class _e{constructor(e=0,i=0){_e.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*l+e.x,this.y=c*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,r,l,c,h,d,p,m){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,p,m)}set(e,i,r,l,c,h,d,p,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=r,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],p=r[6],m=r[1],v=r[4],g=r[7],y=r[2],S=r[5],x=r[8],R=l[0],M=l[3],E=l[6],I=l[1],U=l[4],w=l[7],et=l[2],B=l[5],O=l[8];return c[0]=h*R+d*I+p*et,c[3]=h*M+d*U+p*B,c[6]=h*E+d*w+p*O,c[1]=m*R+v*I+g*et,c[4]=m*M+v*U+g*B,c[7]=m*E+v*w+g*O,c[2]=y*R+S*I+x*et,c[5]=y*M+S*U+x*B,c[8]=y*E+S*w+x*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8];return i*h*v-i*d*m-r*c*v+r*d*p+l*c*m-l*h*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],g=v*h-d*m,y=d*p-v*c,S=m*c-h*p,x=i*g+r*y+l*S;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/x;return e[0]=g*R,e[1]=(l*m-v*r)*R,e[2]=(d*r-l*h)*R,e[3]=y*R,e[4]=(v*i-l*p)*R,e[5]=(l*c-d*i)*R,e[6]=S*R,e[7]=(r*p-m*i)*R,e[8]=(h*i-r*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(dd.makeScale(e,i)),this}rotate(e){return this.premultiply(dd.makeRotation(-e)),this}translate(e,i){return this.premultiply(dd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const dd=new de;function DE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ac(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function BT(){const o=Ac("canvas");return o.style.display="block",o}const Hv={};function _l(o){o in Hv||(Hv[o]=!0,console.warn(o))}function FT(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function HT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function GT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const De={enabled:!0,workingColorSpace:go,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===He&&(o.r=xa(o.r),o.g=xa(o.g),o.b=xa(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===He&&(o.r=lo(o.r),o.g=lo(o.g),o.b=lo(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ur?Nc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function xa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function lo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Gv=[.64,.33,.3,.6,.15,.06],Vv=[.2126,.7152,.0722],kv=[.3127,.329],Xv=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);De.define({[go]:{primaries:Gv,whitePoint:kv,transfer:Nc,toXYZ:Xv,fromXYZ:qv,luminanceCoefficients:Vv,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:Gv,whitePoint:kv,transfer:He,toXYZ:Xv,fromXYZ:qv,luminanceCoefficients:Vv,outputColorSpaceConfig:{drawingBufferColorSpace:li}}});let ks;class VT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=Ac("canvas")),ks.width=e.width,ks.height=e.height;const r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ks}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ac("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=xa(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(xa(i[r]/255)*255):i[r]=xa(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kT=0;class NE{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kT++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(pd(l[h].image)):c.push(pd(l[h]))}else c=pd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function pd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?VT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let XT=0;class Zn extends $r{constructor(e=Zn.DEFAULT_IMAGE,i=Zn.DEFAULT_MAPPING,r=Wr,l=Wr,c=Zi,h=jr,d=Ui,p=ba,m=Zn.DEFAULT_ANISOTROPY,v=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:XT++}),this.uuid=Ml(),this.name="",this.source=new NE(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vE)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tp:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case bp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tp:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case bp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=vE;Zn.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,i=0,r=0,l=1){tn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const p=e.elements,m=p[0],v=p[4],g=p[8],y=p[1],S=p[5],x=p[9],R=p[2],M=p[6],E=p[10];if(Math.abs(v-y)<.01&&Math.abs(g-R)<.01&&Math.abs(x-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(g+R)<.1&&Math.abs(x+M)<.1&&Math.abs(m+S+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(m+1)/2,w=(S+1)/2,et=(E+1)/2,B=(v+y)/4,O=(g+R)/4,P=(x+M)/4;return U>w&&U>et?U<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(U),l=B/r,c=O/r):w>et?w<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),r=B/l,c=P/l):et<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(et),r=O/c,l=P/c),this.set(r,l,c,i),this}let I=Math.sqrt((M-x)*(M-x)+(g-R)*(g-R)+(y-v)*(y-v));return Math.abs(I)<.001&&(I=1),this.x=(M-x)/I,this.y=(g-R)/I,this.z=(y-v)/I,this.w=Math.acos((m+S+E-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qT extends $r{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new tn(0,0,e,i),this.scissorTest=!1,this.viewport=new tn(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Zn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new NE(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends qT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class UE extends Zn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class YT extends Zn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jr{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,h,d){let p=r[l+0],m=r[l+1],v=r[l+2],g=r[l+3];const y=c[h+0],S=c[h+1],x=c[h+2],R=c[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g;return}if(d===1){e[i+0]=y,e[i+1]=S,e[i+2]=x,e[i+3]=R;return}if(g!==R||p!==y||m!==S||v!==x){let M=1-d;const E=p*y+m*S+v*x+g*R,I=E>=0?1:-1,U=1-E*E;if(U>Number.EPSILON){const et=Math.sqrt(U),B=Math.atan2(et,E*I);M=Math.sin(M*B)/et,d=Math.sin(d*B)/et}const w=d*I;if(p=p*M+y*w,m=m*M+S*w,v=v*M+x*w,g=g*M+R*w,M===1-d){const et=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=et,m*=et,v*=et,g*=et}}e[i]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,l,c,h){const d=r[l],p=r[l+1],m=r[l+2],v=r[l+3],g=c[h],y=c[h+1],S=c[h+2],x=c[h+3];return e[i]=d*x+v*g+p*S-m*y,e[i+1]=p*x+v*y+m*g-d*S,e[i+2]=m*x+v*S+d*y-p*g,e[i+3]=v*x-d*g-p*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(r/2),v=d(l/2),g=d(c/2),y=p(r/2),S=p(l/2),x=p(c/2);switch(h){case"XYZ":this._x=y*v*g+m*S*x,this._y=m*S*g-y*v*x,this._z=m*v*x+y*S*g,this._w=m*v*g-y*S*x;break;case"YXZ":this._x=y*v*g+m*S*x,this._y=m*S*g-y*v*x,this._z=m*v*x-y*S*g,this._w=m*v*g+y*S*x;break;case"ZXY":this._x=y*v*g-m*S*x,this._y=m*S*g+y*v*x,this._z=m*v*x+y*S*g,this._w=m*v*g-y*S*x;break;case"ZYX":this._x=y*v*g-m*S*x,this._y=m*S*g+y*v*x,this._z=m*v*x-y*S*g,this._w=m*v*g+y*S*x;break;case"YZX":this._x=y*v*g+m*S*x,this._y=m*S*g+y*v*x,this._z=m*v*x-y*S*g,this._w=m*v*g-y*S*x;break;case"XZY":this._x=y*v*g-m*S*x,this._y=m*S*g-y*v*x,this._z=m*v*x+y*S*g,this._w=m*v*g+y*S*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],y=r+d+g;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-p)*S,this._y=(c-m)*S,this._z=(h-l)*S}else if(r>d&&r>g){const S=2*Math.sqrt(1+r-d-g);this._w=(v-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-r-g);this._w=(c-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+v)/S}else{const S=2*Math.sqrt(1+g-r-d);this._w=(h-l)/S,this._x=(c+m)/S,this._y=(p+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fn(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=r*v+h*d+l*m-c*p,this._y=l*v+h*p+c*d-r*m,this._z=c*v+h*m+r*p-l*d,this._w=h*v-r*d-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*r+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,d),g=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=h*g+this._w*y,this._x=r*g+this._x*y,this._y=l*g+this._y*y,this._z=c*g+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(e=0,i=0,r=0){ut.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Yv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Yv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*r),v=2*(d*i-c*l),g=2*(c*r-h*i);return this.x=i+p*m+h*g-d*v,this.y=r+p*v+d*m-c*g,this.z=l+p*g+c*v-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-r*p,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return md.copy(this).projectOnVector(e),this.sub(md)}reflect(e){return this.sub(md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Fn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const md=new ut,Yv=new Jr;class xl{constructor(e=new ut(1/0,1/0,1/0),i=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ci.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ci.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ci.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ci):Ci.fromBufferAttribute(c,h),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zu.copy(r.boundingBox)),Zu.applyMatrix4(e.matrixWorld),this.union(Zu)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),Ku.subVectors(this.max,hl),Xs.subVectors(e.a,hl),qs.subVectors(e.b,hl),Ys.subVectors(e.c,hl),er.subVectors(qs,Xs),nr.subVectors(Ys,qs),Ir.subVectors(Xs,Ys);let i=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Ir.z,Ir.y,er.z,0,-er.x,nr.z,0,-nr.x,Ir.z,0,-Ir.x,-er.y,er.x,0,-nr.y,nr.x,0,-Ir.y,Ir.x,0];return!gd(i,Xs,qs,Ys,Ku)||(i=[1,0,0,0,1,0,0,0,1],!gd(i,Xs,qs,Ys,Ku))?!1:(Qu.crossVectors(er,nr),i=[Qu.x,Qu.y,Qu.z],gd(i,Xs,qs,Ys,Ku))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pa=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Ci=new ut,Zu=new xl,Xs=new ut,qs=new ut,Ys=new ut,er=new ut,nr=new ut,Ir=new ut,hl=new ut,Ku=new ut,Qu=new ut,Br=new ut;function gd(o,e,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){Br.fromArray(o,c);const d=l.x*Math.abs(Br.x)+l.y*Math.abs(Br.y)+l.z*Math.abs(Br.z),p=e.dot(Br),m=i.dot(Br),v=r.dot(Br);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const WT=new xl,dl=new ut,_d=new ut;class fm{constructor(e=new ut,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):WT.setFromPoints(e).getCenter(r);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);const i=dl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(dl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_d.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(_d)),this.expandByPoint(dl.copy(e.center).sub(_d))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ma=new ut,vd=new ut,Ju=new ut,ir=new ut,yd=new ut,$u=new ut,Ed=new ut;class hm{constructor(e=new ut,i=new ut(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,i),ma.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){vd.copy(e).add(i).multiplyScalar(.5),Ju.copy(i).sub(e).normalize(),ir.copy(this.origin).sub(vd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(Ju),d=ir.dot(this.direction),p=-ir.dot(Ju),m=ir.lengthSq(),v=Math.abs(1-h*h);let g,y,S,x;if(v>0)if(g=h*p-d,y=h*d-p,x=c*v,g>=0)if(y>=-x)if(y<=x){const R=1/v;g*=R,y*=R,S=g*(g+h*y+2*d)+y*(h*g+y+2*p)+m}else y=c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;else y=-c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;else y<=-x?(g=Math.max(0,-(-h*c+d)),y=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+y*(y+2*p)+m):y<=x?(g=0,y=Math.min(Math.max(-c,-p),c),S=y*(y+2*p)+m):(g=Math.max(0,-(h*c+d)),y=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+y*(y+2*p)+m);else y=h>0?-c:c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(vd).addScaledVector(Ju,y),S}intersectSphere(e,i){ma.subVectors(e.center,this.origin);const r=ma.dot(this.direction),l=ma.dot(ma)-r*r,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),v>=0?(c=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-y.z)*g,p=(e.max.z-y.z)*g):(d=(e.max.z-y.z)*g,p=(e.min.z-y.z)*g),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,i,r,l,c){yd.subVectors(i,e),$u.subVectors(r,e),Ed.crossVectors(yd,$u);let h=this.direction.dot(Ed),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ir.subVectors(this.origin,e);const p=d*this.direction.dot($u.crossVectors(ir,$u));if(p<0)return null;const m=d*this.direction.dot(yd.cross(ir));if(m<0||p+m>h)return null;const v=-d*ir.dot(Ed);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(e,i,r,l,c,h,d,p,m,v,g,y,S,x,R,M){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,p,m,v,g,y,S,x,R,M)}set(e,i,r,l,c,h,d,p,m,v,g,y,S,x,R,M){const E=this.elements;return E[0]=e,E[4]=i,E[8]=r,E[12]=l,E[1]=c,E[5]=h,E[9]=d,E[13]=p,E[2]=m,E[6]=v,E[10]=g,E[14]=y,E[3]=S,E[7]=x,E[11]=R,E[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/Ws.setFromMatrixColumn(e,0).length(),c=1/Ws.setFromMatrixColumn(e,1).length(),h=1/Ws.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const y=h*v,S=h*g,x=d*v,R=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=S+x*m,i[5]=y-R*m,i[9]=-d*p,i[2]=R-y*m,i[6]=x+S*m,i[10]=h*p}else if(e.order==="YXZ"){const y=p*v,S=p*g,x=m*v,R=m*g;i[0]=y+R*d,i[4]=x*d-S,i[8]=h*m,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=S*d-x,i[6]=R+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*v,S=p*g,x=m*v,R=m*g;i[0]=y-R*d,i[4]=-h*g,i[8]=x+S*d,i[1]=S+x*d,i[5]=h*v,i[9]=R-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*v,S=h*g,x=d*v,R=d*g;i[0]=p*v,i[4]=x*m-S,i[8]=y*m+R,i[1]=p*g,i[5]=R*m+y,i[9]=S*m-x,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,S=h*m,x=d*p,R=d*m;i[0]=p*v,i[4]=R-y*g,i[8]=x*g+S,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=S*g+x,i[10]=y-R*g}else if(e.order==="XZY"){const y=h*p,S=h*m,x=d*p,R=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=y*g+R,i[5]=h*v,i[9]=S*g-x,i[2]=x*g-S,i[6]=d*v,i[10]=R*g+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jT,e,ZT)}lookAt(e,i,r){const l=this.elements;return si.subVectors(e,i),si.lengthSq()===0&&(si.z=1),si.normalize(),ar.crossVectors(r,si),ar.lengthSq()===0&&(Math.abs(r.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ar.crossVectors(r,si)),ar.normalize(),tc.crossVectors(si,ar),l[0]=ar.x,l[4]=tc.x,l[8]=si.x,l[1]=ar.y,l[5]=tc.y,l[9]=si.y,l[2]=ar.z,l[6]=tc.z,l[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],p=r[8],m=r[12],v=r[1],g=r[5],y=r[9],S=r[13],x=r[2],R=r[6],M=r[10],E=r[14],I=r[3],U=r[7],w=r[11],et=r[15],B=l[0],O=l[4],P=l[8],A=l[12],T=l[1],z=l[5],W=l[9],G=l[13],it=l[2],pt=l[6],X=l[10],ht=l[14],J=l[3],Mt=l[7],Et=l[11],Lt=l[15];return c[0]=h*B+d*T+p*it+m*J,c[4]=h*O+d*z+p*pt+m*Mt,c[8]=h*P+d*W+p*X+m*Et,c[12]=h*A+d*G+p*ht+m*Lt,c[1]=v*B+g*T+y*it+S*J,c[5]=v*O+g*z+y*pt+S*Mt,c[9]=v*P+g*W+y*X+S*Et,c[13]=v*A+g*G+y*ht+S*Lt,c[2]=x*B+R*T+M*it+E*J,c[6]=x*O+R*z+M*pt+E*Mt,c[10]=x*P+R*W+M*X+E*Et,c[14]=x*A+R*G+M*ht+E*Lt,c[3]=I*B+U*T+w*it+et*J,c[7]=I*O+U*z+w*pt+et*Mt,c[11]=I*P+U*W+w*X+et*Et,c[15]=I*A+U*G+w*ht+et*Lt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],m=e[13],v=e[2],g=e[6],y=e[10],S=e[14],x=e[3],R=e[7],M=e[11],E=e[15];return x*(+c*p*g-l*m*g-c*d*y+r*m*y+l*d*S-r*p*S)+R*(+i*p*S-i*m*y+c*h*y-l*h*S+l*m*v-c*p*v)+M*(+i*m*g-i*d*S-c*h*g+r*h*S+c*d*v-r*m*v)+E*(-l*d*v-i*p*g+i*d*y+l*h*g-r*h*y+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],g=e[9],y=e[10],S=e[11],x=e[12],R=e[13],M=e[14],E=e[15],I=g*M*m-R*y*m+R*p*S-d*M*S-g*p*E+d*y*E,U=x*y*m-v*M*m-x*p*S+h*M*S+v*p*E-h*y*E,w=v*R*m-x*g*m+x*d*S-h*R*S-v*d*E+h*g*E,et=x*g*p-v*R*p-x*d*y+h*R*y+v*d*M-h*g*M,B=i*I+r*U+l*w+c*et;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=I*O,e[1]=(R*y*c-g*M*c-R*l*S+r*M*S+g*l*E-r*y*E)*O,e[2]=(d*M*c-R*p*c+R*l*m-r*M*m-d*l*E+r*p*E)*O,e[3]=(g*p*c-d*y*c-g*l*m+r*y*m+d*l*S-r*p*S)*O,e[4]=U*O,e[5]=(v*M*c-x*y*c+x*l*S-i*M*S-v*l*E+i*y*E)*O,e[6]=(x*p*c-h*M*c-x*l*m+i*M*m+h*l*E-i*p*E)*O,e[7]=(h*y*c-v*p*c+v*l*m-i*y*m-h*l*S+i*p*S)*O,e[8]=w*O,e[9]=(x*g*c-v*R*c-x*r*S+i*R*S+v*r*E-i*g*E)*O,e[10]=(h*R*c-x*d*c+x*r*m-i*R*m-h*r*E+i*d*E)*O,e[11]=(v*d*c-h*g*c-v*r*m+i*g*m+h*r*S-i*d*S)*O,e[12]=et*O,e[13]=(v*R*l-x*g*l+x*r*y-i*R*y-v*r*M+i*g*M)*O,e[14]=(x*d*l-h*R*l-x*r*p+i*R*p+h*r*M-i*d*M)*O,e[15]=(h*g*l-v*d*l+v*r*p-i*g*p-h*r*y+i*d*y)*O,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=e.x,d=e.y,p=e.z,m=c*h,v=c*d;return this.set(m*h+r,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+r,v*p-l*h,0,m*p-l*d,v*p+l*h,c*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,h){return this.set(1,r,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,v=h+h,g=d+d,y=c*m,S=c*v,x=c*g,R=h*v,M=h*g,E=d*g,I=p*m,U=p*v,w=p*g,et=r.x,B=r.y,O=r.z;return l[0]=(1-(R+E))*et,l[1]=(S+w)*et,l[2]=(x-U)*et,l[3]=0,l[4]=(S-w)*B,l[5]=(1-(y+E))*B,l[6]=(M+I)*B,l[7]=0,l[8]=(x+U)*O,l[9]=(M-I)*O,l[10]=(1-(y+R))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=Ws.set(l[0],l[1],l[2]).length();const h=Ws.set(l[4],l[5],l[6]).length(),d=Ws.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],wi.copy(this);const m=1/c,v=1/h,g=1/d;return wi.elements[0]*=m,wi.elements[1]*=m,wi.elements[2]*=m,wi.elements[4]*=v,wi.elements[5]*=v,wi.elements[6]*=v,wi.elements[8]*=g,wi.elements[9]*=g,wi.elements[10]*=g,i.setFromRotationMatrix(wi),r.x=c,r.y=h,r.z=d,this}makePerspective(e,i,r,l,c,h,d=Ma){const p=this.elements,m=2*c/(i-e),v=2*c/(r-l),g=(i+e)/(i-e),y=(r+l)/(r-l);let S,x;if(d===Ma)S=-(h+c)/(h-c),x=-2*h*c/(h-c);else if(d===bc)S=-h/(h-c),x=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=x,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,c,h,d=Ma){const p=this.elements,m=1/(i-e),v=1/(r-l),g=1/(h-c),y=(i+e)*m,S=(r+l)*v;let x,R;if(d===Ma)x=(h+c)*g,R=-2*g;else if(d===bc)x=c*g,R=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=R,p[14]=-x,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Ws=new ut,wi=new en,jT=new ut(0,0,0),ZT=new ut(1,1,1),ar=new ut,tc=new ut,si=new ut,Wv=new en,jv=new Jr;class Aa{constructor(e=0,i=0,r=0,l=Aa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Fn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Fn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Wv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return jv.setFromEuler(this),this.setFromQuaternion(jv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Aa.DEFAULT_ORDER="XYZ";class dm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let KT=0;const Zv=new ut,js=new Jr,ga=new en,ec=new ut,pl=new ut,QT=new ut,JT=new Jr,Kv=new ut(1,0,0),Qv=new ut(0,1,0),Jv=new ut(0,0,1),$v={type:"added"},$T={type:"removed"},Zs={type:"childadded",child:null},Sd={type:"childremoved",child:null};class ui extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:KT++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ui.DEFAULT_UP.clone();const e=new ut,i=new Aa,r=new Jr,l=new ut(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new en},normalMatrix:{value:new de}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=ui.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Kv,e)}rotateY(e){return this.rotateOnAxis(Qv,e)}rotateZ(e){return this.rotateOnAxis(Jv,e)}translateOnAxis(e,i){return Zv.copy(e).applyQuaternion(this.quaternion),this.position.add(Zv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Kv,e)}translateY(e){return this.translateOnAxis(Qv,e)}translateZ(e){return this.translateOnAxis(Jv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ec.copy(e):ec.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(pl,ec,this.up):ga.lookAt(ec,pl,this.up),this.quaternion.setFromRotationMatrix(ga),l&&(ga.extractRotation(l.matrixWorld),js.setFromRotationMatrix(ga),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($v),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent($T),Sd.child=e,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($v),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,QT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,JT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),v=h(e.images),g=h(e.shapes),y=h(e.skeletons),S=h(e.animations),x=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),g.length>0&&(r.shapes=g),y.length>0&&(r.skeletons=y),S.length>0&&(r.animations=S),x.length>0&&(r.nodes=x)}return r.object=l,r;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}ui.DEFAULT_UP=new ut(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new ut,_a=new ut,Md=new ut,va=new ut,Ks=new ut,Qs=new ut,ty=new ut,xd=new ut,Td=new ut,bd=new ut,Ad=new tn,Rd=new tn,Cd=new tn;class Ni{constructor(e=new ut,i=new ut,r=new ut){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Di.subVectors(e,i),l.cross(Di);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Di.subVectors(l,i),_a.subVectors(r,i),Md.subVectors(e,i);const h=Di.dot(Di),d=Di.dot(_a),p=Di.dot(Md),m=_a.dot(_a),v=_a.dot(Md),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const y=1/g,S=(m*p-d*v)*y,x=(h*v-d*p)*y;return c.set(1-S-x,x,S)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,va)===null?!1:va.x>=0&&va.y>=0&&va.x+va.y<=1}static getInterpolation(e,i,r,l,c,h,d,p){return this.getBarycoord(e,i,r,l,va)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,va.x),p.addScaledVector(h,va.y),p.addScaledVector(d,va.z),p)}static getInterpolatedAttribute(e,i,r,l,c,h){return Ad.setScalar(0),Rd.setScalar(0),Cd.setScalar(0),Ad.fromBufferAttribute(e,i),Rd.fromBufferAttribute(e,r),Cd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Ad,c.x),h.addScaledVector(Rd,c.y),h.addScaledVector(Cd,c.z),h}static isFrontFacing(e,i,r,l){return Di.subVectors(r,i),_a.subVectors(e,i),Di.cross(_a).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),Di.cross(_a).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ni.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Ni.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let h,d;Ks.subVectors(l,r),Qs.subVectors(c,r),xd.subVectors(e,r);const p=Ks.dot(xd),m=Qs.dot(xd);if(p<=0&&m<=0)return i.copy(r);Td.subVectors(e,l);const v=Ks.dot(Td),g=Qs.dot(Td);if(v>=0&&g<=v)return i.copy(l);const y=p*g-v*m;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(Ks,h);bd.subVectors(e,c);const S=Ks.dot(bd),x=Qs.dot(bd);if(x>=0&&S<=x)return i.copy(c);const R=S*m-p*x;if(R<=0&&m>=0&&x<=0)return d=m/(m-x),i.copy(r).addScaledVector(Qs,d);const M=v*x-S*g;if(M<=0&&g-v>=0&&S-x>=0)return ty.subVectors(c,l),d=(g-v)/(g-v+(S-x)),i.copy(l).addScaledVector(ty,d);const E=1/(M+R+y);return h=R*E,d=y*E,i.copy(r).addScaledVector(Ks,h).addScaledVector(Qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const LE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},nc={h:0,s:0,l:0};function wd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ve{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=De.workingColorSpace){return this.r=e,this.g=i,this.b=r,De.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=De.workingColorSpace){if(e=zT(e,1),i=Fn(i,0,1),r=Fn(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=wd(h,c,e+1/3),this.g=wd(h,c,e),this.b=wd(h,c,e-1/3)}return De.toWorkingColorSpace(this,l),this}setStyle(e,i=li){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=li){const r=LE[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return De.fromWorkingColorSpace(Nn.copy(this),e),Math.round(Fn(Nn.r*255,0,255))*65536+Math.round(Fn(Nn.g*255,0,255))*256+Math.round(Fn(Nn.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=De.workingColorSpace){De.fromWorkingColorSpace(Nn.copy(this),i);const r=Nn.r,l=Nn.g,c=Nn.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=v<=.5?g/(h+d):g/(2-h-d),h){case r:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-r)/g+2;break;case c:p=(r-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,i=De.workingColorSpace){return De.fromWorkingColorSpace(Nn.copy(this),i),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=li){De.fromWorkingColorSpace(Nn.copy(this),e);const i=Nn.r,r=Nn.g,l=Nn.b;return e!==li?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+i,rr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(rr),e.getHSL(nc);const r=hd(rr.h,nc.h,i),l=hd(rr.s,nc.s,i),c=hd(rr.l,nc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Ve;Ve.NAMES=LE;let tb=0;class Uc extends $r{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Ml(),this.name="",this.blending=so,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dp,this.blendDst=pp,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(r.blending=this.blending),this.side!==dr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==dp&&(r.blendSrc=this.blendSrc),this.blendDst!==pp&&(r.blendDst=this.blendDst),this.blendEquation!==qr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rc extends Uc{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Aa,this.combine=_E,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const on=new ut,ic=new _e;class Ki{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=Bv,this.updateRanges=[],this.gpuType=Sa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(e),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)on.fromBufferAttribute(this,i),on.applyMatrix3(e),this.setXYZ(i,on.x,on.y,on.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)on.fromBufferAttribute(this,i),on.applyMatrix4(e),this.setXYZ(i,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)on.fromBufferAttribute(this,i),on.applyNormalMatrix(e),this.setXYZ(i,on.x,on.y,on.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)on.fromBufferAttribute(this,i),on.transformDirection(e),this.setXYZ(i,on.x,on.y,on.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=fl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Yn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=fl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=fl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=fl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=fl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),r=Yn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),r=Yn(r,this.array),l=Yn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Yn(i,this.array),r=Yn(r,this.array),l=Yn(l,this.array),c=Yn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bv&&(e.usage=this.usage),e}}class OE extends Ki{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class PE extends Ki{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Zr extends Ki{constructor(e,i,r){super(new Float32Array(e),i,r)}}let eb=0;const Ei=new en,Dd=new ui,Js=new ut,oi=new xl,ml=new xl,yn=new ut;class ts extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(DE(e)?PE:OE)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new de().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,r){return Ei.makeTranslation(e,i,r),this.applyMatrix4(Ei),this}scale(e,i,r){return Ei.makeScale(e,i,r),this.applyMatrix4(Ei),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Zr(r,3))}else{for(let r=0,l=i.count;r<l;r++){const c=e[r];i.setXYZ(r,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];oi.setFromBufferAttribute(c),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(e){const r=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];ml.setFromBufferAttribute(d),this.morphTargetsRelative?(yn.addVectors(oi.min,ml.min),oi.expandByPoint(yn),yn.addVectors(oi.max,ml.max),oi.expandByPoint(yn)):(oi.expandByPoint(ml.min),oi.expandByPoint(ml.max))}oi.getCenter(r);let l=0;for(let c=0,h=e.count;c<h;c++)yn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(yn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)yn.fromBufferAttribute(d,m),p&&(Js.fromBufferAttribute(e,m),yn.add(Js)),l=Math.max(l,r.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let P=0;P<r.count;P++)d[P]=new ut,p[P]=new ut;const m=new ut,v=new ut,g=new ut,y=new _e,S=new _e,x=new _e,R=new ut,M=new ut;function E(P,A,T){m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,A),g.fromBufferAttribute(r,T),y.fromBufferAttribute(c,P),S.fromBufferAttribute(c,A),x.fromBufferAttribute(c,T),v.sub(m),g.sub(m),S.sub(y),x.sub(y);const z=1/(S.x*x.y-x.x*S.y);isFinite(z)&&(R.copy(v).multiplyScalar(x.y).addScaledVector(g,-S.y).multiplyScalar(z),M.copy(g).multiplyScalar(S.x).addScaledVector(v,-x.x).multiplyScalar(z),d[P].add(R),d[A].add(R),d[T].add(R),p[P].add(M),p[A].add(M),p[T].add(M))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let P=0,A=I.length;P<A;++P){const T=I[P],z=T.start,W=T.count;for(let G=z,it=z+W;G<it;G+=3)E(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const U=new ut,w=new ut,et=new ut,B=new ut;function O(P){et.fromBufferAttribute(l,P),B.copy(et);const A=d[P];U.copy(A),U.sub(et.multiplyScalar(et.dot(A))).normalize(),w.crossVectors(B,A);const z=w.dot(p[P])<0?-1:1;h.setXYZW(P,U.x,U.y,U.z,z)}for(let P=0,A=I.length;P<A;++P){const T=I[P],z=T.start,W=T.count;for(let G=z,it=z+W;G<it;G+=3)O(e.getX(G+0)),O(e.getX(G+1)),O(e.getX(G+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ki(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,S=r.count;y<S;y++)r.setXYZ(y,0,0,0);const l=new ut,c=new ut,h=new ut,d=new ut,p=new ut,m=new ut,v=new ut,g=new ut;if(e)for(let y=0,S=e.count;y<S;y+=3){const x=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),d.fromBufferAttribute(r,x),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,M),d.add(v),p.add(v),m.add(v),r.setXYZ(x,d.x,d.y,d.z),r.setXYZ(R,p.x,p.y,p.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)yn.fromBufferAttribute(e,i),yn.normalize(),e.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function e(d,p){const m=d.array,v=d.itemSize,g=d.normalized,y=new m.constructor(p.length*v);let S=0,x=0;for(let R=0,M=p.length;R<M;R++){d.isInterleavedBufferAttribute?S=p[R]*d.data.stride+d.offset:S=p[R]*v;for(let E=0;E<v;E++)y[x++]=m[S++]}return new Ki(y,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ts,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,r);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,g=m.length;v<g;v++){const y=m[v],S=e(y,r);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,y=m.length;g<y;g++){const S=m[g];v.push(S.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=e.morphAttributes;for(const m in c){const v=[],g=c[m];for(let y=0,S=g.length;y<S;y++)v.push(g[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,v=h.length;m<v;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ey=new en,Fr=new hm,ac=new fm,ny=new ut,rc=new ut,sc=new ut,oc=new ut,Nd=new ut,lc=new ut,iy=new ut,uc=new ut;class Li extends ui{constructor(e=new ts,i=new Rc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){lc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],g=c[p];v!==0&&(Nd.fromBufferAttribute(g,e),h?lc.addScaledVector(Nd,v):lc.addScaledVector(Nd.sub(i),v))}i.add(lc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ac.copy(r.boundingSphere),ac.applyMatrix4(c),Fr.copy(e.ray).recast(e.near),!(ac.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(ac,ny)===null||Fr.origin.distanceToSquared(ny)>(e.far-e.near)**2))&&(ey.copy(c).invert(),Fr.copy(e.ray).applyMatrix4(ey),!(r.boundingBox!==null&&Fr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Fr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let x=0,R=y.length;x<R;x++){const M=y[x],E=h[M.materialIndex],I=Math.max(M.start,S.start),U=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let w=I,et=U;w<et;w+=3){const B=d.getX(w),O=d.getX(w+1),P=d.getX(w+2);l=cc(this,E,e,r,m,v,g,B,O,P),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const x=Math.max(0,S.start),R=Math.min(d.count,S.start+S.count);for(let M=x,E=R;M<E;M+=3){const I=d.getX(M),U=d.getX(M+1),w=d.getX(M+2);l=cc(this,h,e,r,m,v,g,I,U,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let x=0,R=y.length;x<R;x++){const M=y[x],E=h[M.materialIndex],I=Math.max(M.start,S.start),U=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let w=I,et=U;w<et;w+=3){const B=w,O=w+1,P=w+2;l=cc(this,E,e,r,m,v,g,B,O,P),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const x=Math.max(0,S.start),R=Math.min(p.count,S.start+S.count);for(let M=x,E=R;M<E;M+=3){const I=M,U=M+1,w=M+2;l=cc(this,h,e,r,m,v,g,I,U,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function nb(o,e,i,r,l,c,h,d){let p;if(e.side===jn?p=r.intersectTriangle(h,c,l,!0,d):p=r.intersectTriangle(l,c,h,e.side===dr,d),p===null)return null;uc.copy(d),uc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(uc);return m<i.near||m>i.far?null:{distance:m,point:uc.clone(),object:o}}function cc(o,e,i,r,l,c,h,d,p,m){o.getVertexPosition(d,rc),o.getVertexPosition(p,sc),o.getVertexPosition(m,oc);const v=nb(o,e,i,r,rc,sc,oc,iy);if(v){const g=new ut;Ni.getBarycoord(iy,rc,sc,oc,g),l&&(v.uv=Ni.getInterpolatedAttribute(l,d,p,m,g,new _e)),c&&(v.uv1=Ni.getInterpolatedAttribute(c,d,p,m,g,new _e)),h&&(v.normal=Ni.getInterpolatedAttribute(h,d,p,m,g,new ut),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new ut,materialIndex:0};Ni.getNormal(rc,sc,oc,y.normal),v.face=y,v.barycoord=g}return v}class _o extends ts{constructor(e=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],v=[],g=[];let y=0,S=0;x("z","y","x",-1,-1,r,i,e,h,c,0),x("z","y","x",1,-1,r,i,-e,h,c,1),x("x","z","y",1,1,e,r,i,l,h,2),x("x","z","y",1,-1,e,r,-i,l,h,3),x("x","y","z",1,-1,e,i,r,l,c,4),x("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new Zr(m,3)),this.setAttribute("normal",new Zr(v,3)),this.setAttribute("uv",new Zr(g,2));function x(R,M,E,I,U,w,et,B,O,P,A){const T=w/O,z=et/P,W=w/2,G=et/2,it=B/2,pt=O+1,X=P+1;let ht=0,J=0;const Mt=new ut;for(let Et=0;Et<X;Et++){const Lt=Et*z-G;for(let Jt=0;Jt<pt;Jt++){const oe=Jt*T-W;Mt[R]=oe*I,Mt[M]=Lt*U,Mt[E]=it,m.push(Mt.x,Mt.y,Mt.z),Mt[R]=0,Mt[M]=0,Mt[E]=B>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),g.push(Jt/O),g.push(1-Et/P),ht+=1}}for(let Et=0;Et<P;Et++)for(let Lt=0;Lt<O;Lt++){const Jt=y+Lt+pt*Et,oe=y+Lt+pt*(Et+1),N=y+(Lt+1)+pt*(Et+1),j=y+(Lt+1)+pt*Et;p.push(Jt,oe,j),p.push(oe,N,j),J+=6}d.addGroup(S,J,A),S+=J,y+=ht}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Bn(o){const e={};for(let i=0;i<o.length;i++){const r=mo(o[i]);for(const l in r)e[l]=r[l]}return e}function ib(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function zE(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const ab={clone:mo,merge:Bn};var rb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pr extends Uc{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rb,this.fragmentShader=sb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=ib(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class IE extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ma}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new ut,ay=new _e,ry=new _e;class Si extends IE{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Jp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jp*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,i){return this.getViewBounds(e,ay,ry),i.subVectors(ry,ay)}setViewOffset(e,i,r,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(xc*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*r/m,l*=h.width/p,r*=h.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const $s=-90,to=1;class ob extends ui{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Si($s,to,e,i);l.layers=this.layers,this.add(l);const c=new Si($s,to,e,i);c.layers=this.layers,this.add(c);const h=new Si($s,to,e,i);h.layers=this.layers,this.add(h);const d=new Si($s,to,e,i);d.layers=this.layers,this.add(d);const p=new Si($s,to,e,i);p.layers=this.layers,this.add(p);const m=new Si($s,to,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(e===Ma)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===bc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,v]=this.children,g=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,m),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(g,y,S),e.xr.enabled=x,r.texture.needsPMREMUpdate=!0}}class BE extends Zn{constructor(e,i,r,l,c,h,d,p,m,v){e=e!==void 0?e:[],i=i!==void 0?i:co,super(e,i,r,l,c,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lb extends Qr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new BE(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Zi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new _o(5,5,5),c=new pr({name:"CubemapFromEquirect",uniforms:mo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:jn,blending:fr});c.uniforms.tEquirect.value=i;const h=new Li(l,c),d=i.minFilter;return i.minFilter===jr&&(i.minFilter=Zi),new ob(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,r,l){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(c)}}const Ud=new ut,ub=new ut,cb=new de;class lr{constructor(e=new ut(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Ud.subVectors(r,i).cross(ub.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Ud),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||cb.getNormalMatrix(e),l=this.coplanarPoint(Ud).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new fm,fc=new ut;class FE{constructor(e=new lr,i=new lr,r=new lr,l=new lr,c=new lr,h=new lr){this.planes=[e,i,r,l,c,h]}set(e,i,r,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ma){const r=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],v=l[5],g=l[6],y=l[7],S=l[8],x=l[9],R=l[10],M=l[11],E=l[12],I=l[13],U=l[14],w=l[15];if(r[0].setComponents(p-c,y-m,M-S,w-E).normalize(),r[1].setComponents(p+c,y+m,M+S,w+E).normalize(),r[2].setComponents(p+h,y+v,M+x,w+I).normalize(),r[3].setComponents(p-h,y-v,M-x,w-I).normalize(),r[4].setComponents(p-d,y-g,M-R,w-U).normalize(),i===Ma)r[5].setComponents(p+d,y+g,M+R,w+U).normalize();else if(i===bc)r[5].setComponents(d,g,R,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(fc.x=l.normal.x>0?e.max.x:e.min.x,fc.y=l.normal.y>0?e.max.y:e.min.y,fc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function HE(){let o=null,e=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function fb(o){const e=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,m,v),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,p,m){const v=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,v);else{g.sort((S,x)=>S.start-x.start);let y=0;for(let S=1;S<g.length;S++){const x=g[y],R=g[S];R.start<=x.start+x.count+1?x.count=Math.max(x.count,R.start+R.count-x.start):(++y,g[y]=R)}g.length=y+1;for(let S=0,x=g.length;S<x;S++){const R=g[S];o.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}class Tl extends ts{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(r),p=Math.floor(l),m=d+1,v=p+1,g=e/d,y=i/p,S=[],x=[],R=[],M=[];for(let E=0;E<v;E++){const I=E*y-h;for(let U=0;U<m;U++){const w=U*g-c;x.push(w,-I,0),R.push(0,0,1),M.push(U/d),M.push(1-E/p)}}for(let E=0;E<p;E++)for(let I=0;I<d;I++){const U=I+m*E,w=I+m*(E+1),et=I+1+m*(E+1),B=I+1+m*E;S.push(U,w,B),S.push(w,et,B)}this.setIndex(S),this.setAttribute("position",new Zr(x,3)),this.setAttribute("normal",new Zr(R,3)),this.setAttribute("uv",new Zr(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tl(e.width,e.height,e.widthSegments,e.heightSegments)}}var hb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,db=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_b=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ab=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ob=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ib=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vb="gl_FragColor = linearToOutputTexel( gl_FragColor );",kb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$b=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,a1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,c1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,f1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,S1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,K1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,eA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,EA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,SA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,TA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,AA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,DA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,UA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,LA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,OA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,HA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,GA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:hb,alphahash_pars_fragment:db,alphamap_fragment:pb,alphamap_pars_fragment:mb,alphatest_fragment:gb,alphatest_pars_fragment:_b,aomap_fragment:vb,aomap_pars_fragment:yb,batching_pars_vertex:Eb,batching_vertex:Sb,begin_vertex:Mb,beginnormal_vertex:xb,bsdfs:Tb,iridescence_fragment:bb,bumpmap_pars_fragment:Ab,clipping_planes_fragment:Rb,clipping_planes_pars_fragment:Cb,clipping_planes_pars_vertex:wb,clipping_planes_vertex:Db,color_fragment:Nb,color_pars_fragment:Ub,color_pars_vertex:Lb,color_vertex:Ob,common:Pb,cube_uv_reflection_fragment:zb,defaultnormal_vertex:Ib,displacementmap_pars_vertex:Bb,displacementmap_vertex:Fb,emissivemap_fragment:Hb,emissivemap_pars_fragment:Gb,colorspace_fragment:Vb,colorspace_pars_fragment:kb,envmap_fragment:Xb,envmap_common_pars_fragment:qb,envmap_pars_fragment:Yb,envmap_pars_vertex:Wb,envmap_physical_pars_fragment:a1,envmap_vertex:jb,fog_vertex:Zb,fog_pars_vertex:Kb,fog_fragment:Qb,fog_pars_fragment:Jb,gradientmap_pars_fragment:$b,lightmap_pars_fragment:t1,lights_lambert_fragment:e1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:r1,lights_toon_pars_fragment:s1,lights_phong_fragment:o1,lights_phong_pars_fragment:l1,lights_physical_fragment:u1,lights_physical_pars_fragment:c1,lights_fragment_begin:f1,lights_fragment_maps:h1,lights_fragment_end:d1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:_1,map_fragment:v1,map_pars_fragment:y1,map_particle_fragment:E1,map_particle_pars_fragment:S1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:x1,morphinstance_vertex:T1,morphcolor_vertex:b1,morphnormal_vertex:A1,morphtarget_pars_vertex:R1,morphtarget_vertex:C1,normal_fragment_begin:w1,normal_fragment_maps:D1,normal_pars_fragment:N1,normal_pars_vertex:U1,normal_vertex:L1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:B1,opaque_fragment:F1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:V1,dithering_fragment:k1,dithering_pars_fragment:X1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:j1,shadowmap_vertex:Z1,shadowmask_pars_fragment:K1,skinbase_vertex:Q1,skinning_pars_vertex:J1,skinning_vertex:$1,skinnormal_vertex:tA,specularmap_fragment:eA,specularmap_pars_fragment:nA,tonemapping_fragment:iA,tonemapping_pars_fragment:aA,transmission_fragment:rA,transmission_pars_fragment:sA,uv_pars_fragment:oA,uv_pars_vertex:lA,uv_vertex:uA,worldpos_vertex:cA,background_vert:fA,background_frag:hA,backgroundCube_vert:dA,backgroundCube_frag:pA,cube_vert:mA,cube_frag:gA,depth_vert:_A,depth_frag:vA,distanceRGBA_vert:yA,distanceRGBA_frag:EA,equirect_vert:SA,equirect_frag:MA,linedashed_vert:xA,linedashed_frag:TA,meshbasic_vert:bA,meshbasic_frag:AA,meshlambert_vert:RA,meshlambert_frag:CA,meshmatcap_vert:wA,meshmatcap_frag:DA,meshnormal_vert:NA,meshnormal_frag:UA,meshphong_vert:LA,meshphong_frag:OA,meshphysical_vert:PA,meshphysical_frag:zA,meshtoon_vert:IA,meshtoon_frag:BA,points_vert:FA,points_frag:HA,shadow_vert:GA,shadow_frag:VA,sprite_vert:kA,sprite_frag:XA},Ot={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ji={basic:{uniforms:Bn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Bn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ve(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Bn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Bn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Bn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Ve(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Bn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Bn([Ot.points,Ot.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Bn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Bn([Ot.common,Ot.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Bn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Bn([Ot.sprite,Ot.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Bn([Ot.common,Ot.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Bn([Ot.lights,Ot.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ji.physical={uniforms:Bn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const hc={r:0,b:0,g:0},Gr=new Aa,qA=new en;function YA(o,e,i,r,l,c,h){const d=new Ve(0);let p=c===!0?0:1,m,v,g=null,y=0,S=null;function x(I){let U=I.isScene===!0?I.background:null;return U&&U.isTexture&&(U=(I.backgroundBlurriness>0?i:e).get(U)),U}function R(I){let U=!1;const w=x(I);w===null?E(d,p):w&&w.isColor&&(E(w,1),U=!0);const et=o.xr.getEnvironmentBlendMode();et==="additive"?r.buffers.color.setClear(0,0,0,1,h):et==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(I,U){const w=x(U);w&&(w.isCubeTexture||w.mapping===Dc)?(v===void 0&&(v=new Li(new _o(1,1,1),new pr({name:"BackgroundCubeMaterial",uniforms:mo(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(et,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Gr.copy(U.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),v.material.uniforms.envMap.value=w,v.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(qA.makeRotationFromEuler(Gr)),v.material.toneMapped=De.getTransfer(w.colorSpace)!==He,(g!==w||y!==w.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,g=w,y=w.version,S=o.toneMapping),v.layers.enableAll(),I.unshift(v,v.geometry,v.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new Li(new Tl(2,2),new pr({name:"BackgroundMaterial",uniforms:mo(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=De.getTransfer(w.colorSpace)!==He,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(g!==w||y!==w.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,g=w,y=w.version,S=o.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null))}function E(I,U){I.getRGB(hc,zE(o)),r.buffers.color.setClear(hc.r,hc.g,hc.b,U,h)}return{getClearColor:function(){return d},setClearColor:function(I,U=1){d.set(I),p=U,E(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,E(d,p)},render:R,addToRenderList:M}}function WA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let c=l,h=!1;function d(T,z,W,G,it){let pt=!1;const X=g(G,W,z);c!==X&&(c=X,m(c.object)),pt=S(T,G,W,it),pt&&x(T,G,W,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(pt||h)&&(h=!1,w(T,z,W,G),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function p(){return o.createVertexArray()}function m(T){return o.bindVertexArray(T)}function v(T){return o.deleteVertexArray(T)}function g(T,z,W){const G=W.wireframe===!0;let it=r[T.id];it===void 0&&(it={},r[T.id]=it);let pt=it[z.id];pt===void 0&&(pt={},it[z.id]=pt);let X=pt[G];return X===void 0&&(X=y(p()),pt[G]=X),X}function y(T){const z=[],W=[],G=[];for(let it=0;it<i;it++)z[it]=0,W[it]=0,G[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:G,object:T,attributes:{},index:null}}function S(T,z,W,G){const it=c.attributes,pt=z.attributes;let X=0;const ht=W.getAttributes();for(const J in ht)if(ht[J].location>=0){const Et=it[J];let Lt=pt[J];if(Lt===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(Lt=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(Lt=T.instanceColor)),Et===void 0||Et.attribute!==Lt||Lt&&Et.data!==Lt.data)return!0;X++}return c.attributesNum!==X||c.index!==G}function x(T,z,W,G){const it={},pt=z.attributes;let X=0;const ht=W.getAttributes();for(const J in ht)if(ht[J].location>=0){let Et=pt[J];Et===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(Et=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(Et=T.instanceColor));const Lt={};Lt.attribute=Et,Et&&Et.data&&(Lt.data=Et.data),it[J]=Lt,X++}c.attributes=it,c.attributesNum=X,c.index=G}function R(){const T=c.newAttributes;for(let z=0,W=T.length;z<W;z++)T[z]=0}function M(T){E(T,0)}function E(T,z){const W=c.newAttributes,G=c.enabledAttributes,it=c.attributeDivisors;W[T]=1,G[T]===0&&(o.enableVertexAttribArray(T),G[T]=1),it[T]!==z&&(o.vertexAttribDivisor(T,z),it[T]=z)}function I(){const T=c.newAttributes,z=c.enabledAttributes;for(let W=0,G=z.length;W<G;W++)z[W]!==T[W]&&(o.disableVertexAttribArray(W),z[W]=0)}function U(T,z,W,G,it,pt,X){X===!0?o.vertexAttribIPointer(T,z,W,it,pt):o.vertexAttribPointer(T,z,W,G,it,pt)}function w(T,z,W,G){R();const it=G.attributes,pt=W.getAttributes(),X=z.defaultAttributeValues;for(const ht in pt){const J=pt[ht];if(J.location>=0){let Mt=it[ht];if(Mt===void 0&&(ht==="instanceMatrix"&&T.instanceMatrix&&(Mt=T.instanceMatrix),ht==="instanceColor"&&T.instanceColor&&(Mt=T.instanceColor)),Mt!==void 0){const Et=Mt.normalized,Lt=Mt.itemSize,Jt=e.get(Mt);if(Jt===void 0)continue;const oe=Jt.buffer,N=Jt.type,j=Jt.bytesPerElement,gt=N===o.INT||N===o.UNSIGNED_INT||Mt.gpuType===rm;if(Mt.isInterleavedBufferAttribute){const dt=Mt.data,bt=dt.stride,wt=Mt.offset;if(dt.isInstancedInterleavedBuffer){for(let nt=0;nt<J.locationSize;nt++)E(J.location+nt,dt.meshPerAttribute);T.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let nt=0;nt<J.locationSize;nt++)M(J.location+nt);o.bindBuffer(o.ARRAY_BUFFER,oe);for(let nt=0;nt<J.locationSize;nt++)U(J.location+nt,Lt/J.locationSize,N,Et,bt*j,(wt+Lt/J.locationSize*nt)*j,gt)}else{if(Mt.isInstancedBufferAttribute){for(let dt=0;dt<J.locationSize;dt++)E(J.location+dt,Mt.meshPerAttribute);T.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let dt=0;dt<J.locationSize;dt++)M(J.location+dt);o.bindBuffer(o.ARRAY_BUFFER,oe);for(let dt=0;dt<J.locationSize;dt++)U(J.location+dt,Lt/J.locationSize,N,Et,Lt*j,Lt/J.locationSize*dt*j,gt)}}else if(X!==void 0){const Et=X[ht];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(J.location,Et);break;case 3:o.vertexAttrib3fv(J.location,Et);break;case 4:o.vertexAttrib4fv(J.location,Et);break;default:o.vertexAttrib1fv(J.location,Et)}}}}I()}function et(){P();for(const T in r){const z=r[T];for(const W in z){const G=z[W];for(const it in G)v(G[it].object),delete G[it];delete z[W]}delete r[T]}}function B(T){if(r[T.id]===void 0)return;const z=r[T.id];for(const W in z){const G=z[W];for(const it in G)v(G[it].object),delete G[it];delete z[W]}delete r[T.id]}function O(T){for(const z in r){const W=r[z];if(W[T.id]===void 0)continue;const G=W[T.id];for(const it in G)v(G[it].object),delete G[it];delete W[T.id]}}function P(){A(),h=!0,c!==l&&(c=l,m(c.object))}function A(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:P,resetDefaultState:A,dispose:et,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:R,enableAttribute:M,disableUnusedAttributes:I}}function jA(o,e,i){let r;function l(m){r=m}function c(m,v){o.drawArrays(r,m,v),i.update(v,r,1)}function h(m,v,g){g!==0&&(o.drawArraysInstanced(r,m,v,g),i.update(v,r,g))}function d(m,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,g);let S=0;for(let x=0;x<g;x++)S+=v[x];i.update(S,r,1)}function p(m,v,g,y){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<m.length;x++)h(m[x],v[x],y[x]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,v,0,y,0,g);let x=0;for(let R=0;R<g;R++)x+=v[R]*y[R];i.update(x,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function ZA(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Ui&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const P=O===Sl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ba&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Sa&&!P)}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),I=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),et=x>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:x,maxTextureSize:R,maxCubemapSize:M,maxAttributes:E,maxVertexUniforms:I,maxVaryings:U,maxFragmentUniforms:w,vertexTextures:et,maxSamples:B}}function KA(o){const e=this;let i=null,r=0,l=!1,c=!1;const h=new lr,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){const S=g.length!==0||y||r!==0||l;return l=y,r=g.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,y){i=v(g,y,0)},this.setState=function(g,y,S){const x=g.clippingPlanes,R=g.clipIntersection,M=g.clipShadows,E=o.get(g);if(!l||x===null||x.length===0||c&&!M)c?v(null):m();else{const I=c?0:r,U=I*4;let w=E.clippingState||null;p.value=w,w=v(x,y,U,S);for(let et=0;et!==U;++et)w[et]=i[et];E.clippingState=w,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(g,y,S,x){const R=g!==null?g.length:0;let M=null;if(R!==0){if(M=p.value,x!==!0||M===null){const E=S+R*4,I=y.matrixWorldInverse;d.getNormalMatrix(I),(M===null||M.length<E)&&(M=new Float32Array(E));for(let U=0,w=S;U!==R;++U,w+=4)h.copy(g[U]).applyMatrix4(I,d),h.normal.toArray(M,w),M[w+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function QA(o){let e=new WeakMap;function i(h,d){return d===Mp?h.mapping=co:d===xp&&(h.mapping=fo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Mp||d===xp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new lb(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class JA extends IE{constructor(e=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const ao=4,sy=[.125,.215,.35,.446,.526,.582],Yr=20,Ld=new JA,oy=new Ve;let Od=null,Pd=0,zd=0,Id=!1;const kr=(1+Math.sqrt(5))/2,eo=1/kr,ly=[new ut(-kr,eo,0),new ut(kr,eo,0),new ut(-eo,0,kr),new ut(eo,0,kr),new ut(0,kr,-eo),new ut(0,kr,eo),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)];class uy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100){Od=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Od,Pd,zd),this._renderer.xr.enabled=Id,e.scissorTest=!1,dc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Od=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:Sl,format:Ui,colorSpace:go,depthBuffer:!1},l=cy(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cy(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$A(c)),this._blurMaterial=tR(c,e,i)}return l}_compileMaterial(e){const i=new Li(this._lodPlanes[0],e);this._renderer.compile(i,Ld)}_sceneToCubeUV(e,i,r,l){const d=new Si(90,1,i,r),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,y=v.toneMapping;v.getClearColor(oy),v.toneMapping=hr,v.autoClear=!1;const S=new Rc({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),x=new Li(new _o,S);let R=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,R=!0):(S.color.copy(oy),R=!0);for(let E=0;E<6;E++){const I=E%3;I===0?(d.up.set(0,p[E],0),d.lookAt(m[E],0,0)):I===1?(d.up.set(0,0,p[E]),d.lookAt(0,m[E],0)):(d.up.set(0,p[E],0),d.lookAt(0,0,m[E]));const U=this._cubeSize;dc(l,I*U,E>2?U:0,U,U),v.setRenderTarget(l),R&&v.render(x,d),v.render(e,d)}x.geometry.dispose(),x.material.dispose(),v.toneMapping=y,v.autoClear=g,e.background=M}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===co||e.mapping===fo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=hy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fy());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Li(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;dc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,Ld)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=ly[(l-c-1)%ly.length];this._blur(e,c-1,c,h,d)}i.autoClear=r}_blur(e,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",c),this._halfBlur(h,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new Li(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[r]-1,x=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Yr-1),R=c/x,M=isFinite(c)?1+Math.floor(v*R):Yr;M>Yr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Yr}`);const E=[];let I=0;for(let O=0;O<Yr;++O){const P=O/R,A=Math.exp(-P*P/2);E.push(A),O===0?I+=A:O<M&&(I+=2*A)}for(let O=0;O<E.length;O++)E[O]=E[O]/I;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=E,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:U}=this;y.dTheta.value=x,y.mipInt.value=U-r;const w=this._sizeLods[l],et=3*w*(l>U-ao?l-U+ao:0),B=4*(this._cubeSize-w);dc(i,et,B,3*w,2*w),p.setRenderTarget(i),p.render(g,Ld)}}function $A(o){const e=[],i=[],r=[];let l=o;const c=o-ao+1+sy.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-ao?p=sy[h-o+ao-1]:h===0&&(p=0),r.push(p);const m=1/(d-2),v=-m,g=1+m,y=[v,v,g,v,g,g,v,v,g,g,v,g],S=6,x=6,R=3,M=2,E=1,I=new Float32Array(R*x*S),U=new Float32Array(M*x*S),w=new Float32Array(E*x*S);for(let B=0;B<S;B++){const O=B%3*2/3-1,P=B>2?0:-1,A=[O,P,0,O+2/3,P,0,O+2/3,P+1,0,O,P,0,O+2/3,P+1,0,O,P+1,0];I.set(A,R*x*B),U.set(y,M*x*B);const T=[B,B,B,B,B,B];w.set(T,E*x*B)}const et=new ts;et.setAttribute("position",new Ki(I,R)),et.setAttribute("uv",new Ki(U,M)),et.setAttribute("faceIndex",new Ki(w,E)),e.push(et),l>ao&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function cy(o,e,i){const r=new Qr(o,e,i);return r.texture.mapping=Dc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function dc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function tR(o,e,i){const r=new Float32Array(Yr),l=new ut(0,1,0);return new pr({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:pm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function fy(){return new pr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function hy(){return new pr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function pm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function eR(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,m=p===Mp||p===xp,v=p===co||p===fo;if(m||v){let g=e.get(d);const y=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new uy(o)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new uy(o)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function nR(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&_l("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function iR(o,e,i,r){const l={},c=new WeakMap;function h(g){const y=g.target;y.index!==null&&e.remove(y.index);for(const x in y.attributes)e.remove(y.attributes[x]);for(const x in y.morphAttributes){const R=y.morphAttributes[x];for(let M=0,E=R.length;M<E;M++)e.remove(R[M])}y.removeEventListener("dispose",h),delete l[y.id];const S=c.get(y);S&&(e.remove(S),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(g,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(g){const y=g.attributes;for(const x in y)e.update(y[x],o.ARRAY_BUFFER);const S=g.morphAttributes;for(const x in S){const R=S[x];for(let M=0,E=R.length;M<E;M++)e.update(R[M],o.ARRAY_BUFFER)}}function m(g){const y=[],S=g.index,x=g.attributes.position;let R=0;if(S!==null){const I=S.array;R=S.version;for(let U=0,w=I.length;U<w;U+=3){const et=I[U+0],B=I[U+1],O=I[U+2];y.push(et,B,B,O,O,et)}}else if(x!==void 0){const I=x.array;R=x.version;for(let U=0,w=I.length/3-1;U<w;U+=3){const et=U+0,B=U+1,O=U+2;y.push(et,B,B,O,O,et)}}else return;const M=new(DE(y)?PE:OE)(y,1);M.version=R;const E=c.get(g);E&&e.remove(E),c.set(g,M)}function v(g){const y=c.get(g);if(y){const S=g.index;S!==null&&y.version<S.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function aR(o,e,i){let r;function l(y){r=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function p(y,S){o.drawElements(r,S,c,y*h),i.update(S,r,1)}function m(y,S,x){x!==0&&(o.drawElementsInstanced(r,S,c,y*h,x),i.update(S,r,x))}function v(y,S,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,y,0,x);let M=0;for(let E=0;E<x;E++)M+=S[E];i.update(M,r,1)}function g(y,S,x,R){if(x===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<y.length;E++)m(y[E]/h,S[E],R[E]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,c,y,0,R,0,x);let E=0;for(let I=0;I<x;I++)E+=S[I]*R[I];i.update(E,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function rR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function sR(o,e,i){const r=new WeakMap,l=new tn;function c(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==g){let A=function(){O.dispose(),r.delete(d),d.removeEventListener("dispose",A)};y!==void 0&&y.texture.dispose();const S=d.morphAttributes.position!==void 0,x=d.morphAttributes.normal!==void 0,R=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],E=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let U=0;S===!0&&(U=1),x===!0&&(U=2),R===!0&&(U=3);let w=d.attributes.position.count*U,et=1;w>e.maxTextureSize&&(et=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const B=new Float32Array(w*et*4*g),O=new UE(B,w,et,g);O.type=Sa,O.needsUpdate=!0;const P=U*4;for(let T=0;T<g;T++){const z=M[T],W=E[T],G=I[T],it=w*et*4*T;for(let pt=0;pt<z.count;pt++){const X=pt*P;S===!0&&(l.fromBufferAttribute(z,pt),B[it+X+0]=l.x,B[it+X+1]=l.y,B[it+X+2]=l.z,B[it+X+3]=0),x===!0&&(l.fromBufferAttribute(W,pt),B[it+X+4]=l.x,B[it+X+5]=l.y,B[it+X+6]=l.z,B[it+X+7]=0),R===!0&&(l.fromBufferAttribute(G,pt),B[it+X+8]=l.x,B[it+X+9]=l.y,B[it+X+10]=l.z,B[it+X+11]=G.itemSize===4?l.w:1)}}y={count:g,texture:O,size:new _e(w,et)},r.set(d,y),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let S=0;for(let R=0;R<m.length;R++)S+=m[R];const x=d.morphTargetsRelative?1:1-S;p.getUniforms().setValue(o,"morphTargetBaseInfluence",x),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function oR(o,e,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,v=p.geometry,g=e.get(p,v);if(l.get(g)!==m&&(e.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return g}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}class GE extends Zn{constructor(e,i,r,l,c,h,d,p,m,v=oo){if(v!==oo&&v!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===oo&&(r=Kr),r===void 0&&v===po&&(r=ho),super(null,l,c,h,d,p,v,r,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Oi,this.minFilter=p!==void 0?p:Oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const VE=new Zn,dy=new GE(1,1),kE=new UE,XE=new YT,qE=new BE,py=[],my=[],gy=new Float32Array(16),_y=new Float32Array(9),vy=new Float32Array(4);function vo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=py[l];if(c===void 0&&(c=new Float32Array(l),py[l]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function hn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function dn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Lc(o,e){let i=my[e];i===void 0&&(i=new Int32Array(e),my[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function lR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function uR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2fv(this.addr,e),dn(i,e)}}function cR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(hn(i,e))return;o.uniform3fv(this.addr,e),dn(i,e)}}function fR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4fv(this.addr,e),dn(i,e)}}function hR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;vy.set(r),o.uniformMatrix2fv(this.addr,!1,vy),dn(i,r)}}function dR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;_y.set(r),o.uniformMatrix3fv(this.addr,!1,_y),dn(i,r)}}function pR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;gy.set(r),o.uniformMatrix4fv(this.addr,!1,gy),dn(i,r)}}function mR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function gR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2iv(this.addr,e),dn(i,e)}}function _R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(hn(i,e))return;o.uniform3iv(this.addr,e),dn(i,e)}}function vR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4iv(this.addr,e),dn(i,e)}}function yR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function ER(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2uiv(this.addr,e),dn(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(hn(i,e))return;o.uniform3uiv(this.addr,e),dn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4uiv(this.addr,e),dn(i,e)}}function xR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(dy.compareFunction=wE,c=dy):c=VE,i.setTexture2D(e||c,l)}function TR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||XE,l)}function bR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||qE,l)}function AR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||kE,l)}function RR(o){switch(o){case 5126:return lR;case 35664:return uR;case 35665:return cR;case 35666:return fR;case 35674:return hR;case 35675:return dR;case 35676:return pR;case 5124:case 35670:return mR;case 35667:case 35671:return gR;case 35668:case 35672:return _R;case 35669:case 35673:return vR;case 5125:return yR;case 36294:return ER;case 36295:return SR;case 36296:return MR;case 35678:case 36198:case 36298:case 36306:case 35682:return xR;case 35679:case 36299:case 36307:return TR;case 35680:case 36300:case 36308:case 36293:return bR;case 36289:case 36303:case 36311:case 36292:return AR}}function CR(o,e){o.uniform1fv(this.addr,e)}function wR(o,e){const i=vo(e,this.size,2);o.uniform2fv(this.addr,i)}function DR(o,e){const i=vo(e,this.size,3);o.uniform3fv(this.addr,i)}function NR(o,e){const i=vo(e,this.size,4);o.uniform4fv(this.addr,i)}function UR(o,e){const i=vo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function LR(o,e){const i=vo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function OR(o,e){const i=vo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function PR(o,e){o.uniform1iv(this.addr,e)}function zR(o,e){o.uniform2iv(this.addr,e)}function IR(o,e){o.uniform3iv(this.addr,e)}function BR(o,e){o.uniform4iv(this.addr,e)}function FR(o,e){o.uniform1uiv(this.addr,e)}function HR(o,e){o.uniform2uiv(this.addr,e)}function GR(o,e){o.uniform3uiv(this.addr,e)}function VR(o,e){o.uniform4uiv(this.addr,e)}function kR(o,e,i){const r=this.cache,l=e.length,c=Lc(i,l);hn(r,c)||(o.uniform1iv(this.addr,c),dn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||VE,c[h])}function XR(o,e,i){const r=this.cache,l=e.length,c=Lc(i,l);hn(r,c)||(o.uniform1iv(this.addr,c),dn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||XE,c[h])}function qR(o,e,i){const r=this.cache,l=e.length,c=Lc(i,l);hn(r,c)||(o.uniform1iv(this.addr,c),dn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||qE,c[h])}function YR(o,e,i){const r=this.cache,l=e.length,c=Lc(i,l);hn(r,c)||(o.uniform1iv(this.addr,c),dn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||kE,c[h])}function WR(o){switch(o){case 5126:return CR;case 35664:return wR;case 35665:return DR;case 35666:return NR;case 35674:return UR;case 35675:return LR;case 35676:return OR;case 5124:case 35670:return PR;case 35667:case 35671:return zR;case 35668:case 35672:return IR;case 35669:case 35673:return BR;case 5125:return FR;case 36294:return HR;case 36295:return GR;case 36296:return VR;case 35678:case 36198:case 36298:case 36306:case 35682:return kR;case 35679:case 36299:case 36307:return XR;case 35680:case 36300:case 36308:case 36293:return qR;case 36289:case 36303:case 36311:case 36292:return YR}}class jR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=RR(i.type)}}class ZR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=WR(i.type)}}class KR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const Bd=/(\w+)(\])?(\[|\.)?/g;function yy(o,e){o.seq.push(e),o.map[e.id]=e}function QR(o,e,i){const r=o.name,l=r.length;for(Bd.lastIndex=0;;){const c=Bd.exec(r),h=Bd.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){yy(i,m===void 0?new jR(d,o,e):new ZR(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new KR(d),yy(i,g)),i=g}}}class Tc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);QR(c,h,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function Ey(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const JR=37297;let $R=0;function tC(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Sy=new de;function eC(o){De._getMatrix(Sy,De.workingColorSpace,o);const e=`mat3( ${Sy.elements.map(i=>i.toFixed(4))} )`;switch(De.getTransfer(o)){case Nc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function My(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+tC(o.getShaderSource(e),h)}else return l}function nC(o,e){const i=eC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function iC(o,e){let i;switch(e){case _T:i="Linear";break;case vT:i="Reinhard";break;case yT:i="Cineon";break;case ET:i="ACESFilmic";break;case MT:i="AgX";break;case xT:i="Neutral";break;case ST:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const pc=new ut;function aC(){De.getLuminanceCoefficients(pc);const o=pc.x.toFixed(4),e=pc.y.toFixed(4),i=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function sC(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function oC(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function vl(o){return o!==""}function xy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ty(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lC=/^[ \t]*#include +<([\w\d./]+)>/gm;function $p(o){return o.replace(lC,cC)}const uC=new Map;function cC(o,e){let i=pe[e];if(i===void 0){const r=uC.get(e);if(r!==void 0)i=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return $p(i)}const fC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function by(o){return o.replace(fC,hC)}function hC(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Ay(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===gE?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Kx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ya&&(e="SHADOWMAP_TYPE_VSM"),e}function pC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case fo:e="ENVMAP_TYPE_CUBE";break;case Dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case fo:e="ENVMAP_MODE_REFRACTION";break}return e}function gC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case _E:e="ENVMAP_BLENDING_MULTIPLY";break;case mT:e="ENVMAP_BLENDING_MIX";break;case gT:e="ENVMAP_BLENDING_ADD";break}return e}function _C(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function vC(o,e,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=dC(i),m=pC(i),v=mC(i),g=gC(i),y=_C(i),S=rC(i),x=sC(c),R=l.createProgram();let M,E,I=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(vl).join(`
`),M.length>0&&(M+=`
`),E=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(vl).join(`
`),E.length>0&&(E+=`
`)):(M=[Ay(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),E=[Ay(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hr?"#define TONE_MAPPING":"",i.toneMapping!==hr?pe.tonemapping_pars_fragment:"",i.toneMapping!==hr?iC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,nC("linearToOutputTexel",i.outputColorSpace),aC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),h=$p(h),h=xy(h,i),h=Ty(h,i),d=$p(d),d=xy(d,i),d=Ty(d,i),h=by(h),d=by(d),i.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,E=["#define varying in",i.glslVersion===Fv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Fv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);const U=I+M+h,w=I+E+d,et=Ey(l,l.VERTEX_SHADER,U),B=Ey(l,l.FRAGMENT_SHADER,w);l.attachShader(R,et),l.attachShader(R,B),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function O(z){if(o.debug.checkShaderErrors){const W=l.getProgramInfoLog(R).trim(),G=l.getShaderInfoLog(et).trim(),it=l.getShaderInfoLog(B).trim();let pt=!0,X=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(pt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,et,B);else{const ht=My(l,et,"vertex"),J=My(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+W+`
`+ht+`
`+J)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||it==="")&&(X=!1);X&&(z.diagnostics={runnable:pt,programLog:W,vertexShader:{log:G,prefix:M},fragmentShader:{log:it,prefix:E}})}l.deleteShader(et),l.deleteShader(B),P=new Tc(l,R),A=oC(l,R)}let P;this.getUniforms=function(){return P===void 0&&O(this),P};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=l.getProgramParameter(R,JR)),T},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=$R++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=et,this.fragmentShader=B,this}let yC=0;class EC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new SC(e),i.set(e,r)),r}}class SC{constructor(e){this.id=yC++,this.code=e,this.usedTimes=0}}function MC(o,e,i,r,l,c,h){const d=new dm,p=new EC,m=new Set,v=[],g=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(A){return m.add(A),A===0?"uv":`uv${A}`}function M(A,T,z,W,G){const it=W.fog,pt=G.geometry,X=A.isMeshStandardMaterial?W.environment:null,ht=(A.isMeshStandardMaterial?i:e).get(A.envMap||X),J=ht&&ht.mapping===Dc?ht.image.height:null,Mt=x[A.type];A.precision!==null&&(S=l.getMaxPrecision(A.precision),S!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",S,"instead."));const Et=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Lt=Et!==void 0?Et.length:0;let Jt=0;pt.morphAttributes.position!==void 0&&(Jt=1),pt.morphAttributes.normal!==void 0&&(Jt=2),pt.morphAttributes.color!==void 0&&(Jt=3);let oe,N,j,gt;if(Mt){const be=ji[Mt];oe=be.vertexShader,N=be.fragmentShader}else oe=A.vertexShader,N=A.fragmentShader,p.update(A),j=p.getVertexShaderID(A),gt=p.getFragmentShaderID(A);const dt=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),wt=G.isInstancedMesh===!0,nt=G.isBatchedMesh===!0,k=!!A.map,st=!!A.matcap,Nt=!!ht,q=!!A.aoMap,Ce=!!A.lightMap,re=!!A.bumpMap,Ut=!!A.normalMap,At=!!A.displacementMap,Me=!!A.emissiveMap,te=!!A.metalnessMap,F=!!A.roughnessMap,C=A.anisotropy>0,ot=A.clearcoat>0,St=A.dispersion>0,Tt=A.iridescence>0,yt=A.sheen>0,Kt=A.transmission>0,Pt=C&&!!A.anisotropyMap,Ft=ot&&!!A.clearcoatMap,ye=ot&&!!A.clearcoatNormalMap,Rt=ot&&!!A.clearcoatRoughnessMap,Xt=Tt&&!!A.iridescenceMap,ne=Tt&&!!A.iridescenceThicknessMap,ae=yt&&!!A.sheenColorMap,kt=yt&&!!A.sheenRoughnessMap,ve=!!A.specularMap,ce=!!A.specularColorMap,Be=!!A.specularIntensityMap,Y=Kt&&!!A.transmissionMap,zt=Kt&&!!A.thicknessMap,mt=!!A.gradientMap,xt=!!A.alphaMap,It=A.alphaTest>0,Gt=!!A.alphaHash,le=!!A.extensions;let je=hr;A.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(je=o.toneMapping);const pn={shaderID:Mt,shaderType:A.type,shaderName:A.name,vertexShader:oe,fragmentShader:N,defines:A.defines,customVertexShaderID:j,customFragmentShaderID:gt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:S,batching:nt,batchingColor:nt&&G._colorsTexture!==null,instancing:wt,instancingColor:wt&&G.instanceColor!==null,instancingMorph:wt&&G.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:go,alphaToCoverage:!!A.alphaToCoverage,map:k,matcap:st,envMap:Nt,envMapMode:Nt&&ht.mapping,envMapCubeUVHeight:J,aoMap:q,lightMap:Ce,bumpMap:re,normalMap:Ut,displacementMap:y&&At,emissiveMap:Me,normalMapObjectSpace:Ut&&A.normalMapType===CT,normalMapTangentSpace:Ut&&A.normalMapType===RT,metalnessMap:te,roughnessMap:F,anisotropy:C,anisotropyMap:Pt,clearcoat:ot,clearcoatMap:Ft,clearcoatNormalMap:ye,clearcoatRoughnessMap:Rt,dispersion:St,iridescence:Tt,iridescenceMap:Xt,iridescenceThicknessMap:ne,sheen:yt,sheenColorMap:ae,sheenRoughnessMap:kt,specularMap:ve,specularColorMap:ce,specularIntensityMap:Be,transmission:Kt,transmissionMap:Y,thicknessMap:zt,gradientMap:mt,opaque:A.transparent===!1&&A.blending===so&&A.alphaToCoverage===!1,alphaMap:xt,alphaTest:It,alphaHash:Gt,combine:A.combine,mapUv:k&&R(A.map.channel),aoMapUv:q&&R(A.aoMap.channel),lightMapUv:Ce&&R(A.lightMap.channel),bumpMapUv:re&&R(A.bumpMap.channel),normalMapUv:Ut&&R(A.normalMap.channel),displacementMapUv:At&&R(A.displacementMap.channel),emissiveMapUv:Me&&R(A.emissiveMap.channel),metalnessMapUv:te&&R(A.metalnessMap.channel),roughnessMapUv:F&&R(A.roughnessMap.channel),anisotropyMapUv:Pt&&R(A.anisotropyMap.channel),clearcoatMapUv:Ft&&R(A.clearcoatMap.channel),clearcoatNormalMapUv:ye&&R(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&R(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&R(A.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&R(A.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&R(A.sheenColorMap.channel),sheenRoughnessMapUv:kt&&R(A.sheenRoughnessMap.channel),specularMapUv:ve&&R(A.specularMap.channel),specularColorMapUv:ce&&R(A.specularColorMap.channel),specularIntensityMapUv:Be&&R(A.specularIntensityMap.channel),transmissionMapUv:Y&&R(A.transmissionMap.channel),thicknessMapUv:zt&&R(A.thicknessMap.channel),alphaMapUv:xt&&R(A.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(Ut||C),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!pt.attributes.uv&&(k||xt),fog:!!it,useFog:A.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:bt,skinning:G.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Jt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:k&&A.map.isVideoTexture===!0&&De.getTransfer(A.map.colorSpace)===He,decodeVideoTextureEmissive:Me&&A.emissiveMap.isVideoTexture===!0&&De.getTransfer(A.emissiveMap.colorSpace)===He,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ea,flipSided:A.side===jn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:le&&A.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&A.extensions.multiDraw===!0||nt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return pn.vertexUv1s=m.has(1),pn.vertexUv2s=m.has(2),pn.vertexUv3s=m.has(3),m.clear(),pn}function E(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const z in A.defines)T.push(z),T.push(A.defines[z]);return A.isRawShaderMaterial===!1&&(I(T,A),U(T,A),T.push(o.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function I(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function U(A,T){d.disableAll(),T.supportsVertexTextures&&d.enable(0),T.instancing&&d.enable(1),T.instancingColor&&d.enable(2),T.instancingMorph&&d.enable(3),T.matcap&&d.enable(4),T.envMap&&d.enable(5),T.normalMapObjectSpace&&d.enable(6),T.normalMapTangentSpace&&d.enable(7),T.clearcoat&&d.enable(8),T.iridescence&&d.enable(9),T.alphaTest&&d.enable(10),T.vertexColors&&d.enable(11),T.vertexAlphas&&d.enable(12),T.vertexUv1s&&d.enable(13),T.vertexUv2s&&d.enable(14),T.vertexUv3s&&d.enable(15),T.vertexTangents&&d.enable(16),T.anisotropy&&d.enable(17),T.alphaHash&&d.enable(18),T.batching&&d.enable(19),T.dispersion&&d.enable(20),T.batchingColor&&d.enable(21),A.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reverseDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),A.push(d.mask)}function w(A){const T=x[A.type];let z;if(T){const W=ji[T];z=ab.clone(W.uniforms)}else z=A.uniforms;return z}function et(A,T){let z;for(let W=0,G=v.length;W<G;W++){const it=v[W];if(it.cacheKey===T){z=it,++z.usedTimes;break}}return z===void 0&&(z=new vC(o,T,A,c),v.push(z)),z}function B(A){if(--A.usedTimes===0){const T=v.indexOf(A);v[T]=v[v.length-1],v.pop(),A.destroy()}}function O(A){p.remove(A)}function P(){p.dispose()}return{getParameters:M,getProgramCacheKey:E,getUniforms:w,acquireProgram:et,releaseProgram:B,releaseShaderCache:O,programs:v,dispose:P}}function xC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function TC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Ry(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Cy(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function h(g,y,S,x,R,M){let E=o[e];return E===void 0?(E={id:g.id,object:g,geometry:y,material:S,groupOrder:x,renderOrder:g.renderOrder,z:R,group:M},o[e]=E):(E.id=g.id,E.object=g,E.geometry=y,E.material=S,E.groupOrder=x,E.renderOrder=g.renderOrder,E.z=R,E.group=M),e++,E}function d(g,y,S,x,R,M){const E=h(g,y,S,x,R,M);S.transmission>0?r.push(E):S.transparent===!0?l.push(E):i.push(E)}function p(g,y,S,x,R,M){const E=h(g,y,S,x,R,M);S.transmission>0?r.unshift(E):S.transparent===!0?l.unshift(E):i.unshift(E)}function m(g,y){i.length>1&&i.sort(g||TC),r.length>1&&r.sort(y||Ry),l.length>1&&l.sort(y||Ry)}function v(){for(let g=e,y=o.length;g<y;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:p,finish:v,sort:m}}function bC(){let o=new WeakMap;function e(r,l){const c=o.get(r);let h;return c===void 0?(h=new Cy,o.set(r,[h])):l>=c.length?(h=new Cy,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function AC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ut,color:new Ve};break;case"SpotLight":i={position:new ut,direction:new ut,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ut,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ut,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":i={color:new Ve,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[e.id]=i,i}}}function RC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let CC=0;function wC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function DC(o){const e=new AC,i=RC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new ut);const l=new ut,c=new en,h=new en;function d(m){let v=0,g=0,y=0;for(let A=0;A<9;A++)r.probe[A].set(0,0,0);let S=0,x=0,R=0,M=0,E=0,I=0,U=0,w=0,et=0,B=0,O=0;m.sort(wC);for(let A=0,T=m.length;A<T;A++){const z=m[A],W=z.color,G=z.intensity,it=z.distance,pt=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)v+=W.r*G,g+=W.g*G,y+=W.b*G;else if(z.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(z.sh.coefficients[X],G);O++}else if(z.isDirectionalLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ht=z.shadow,J=i.get(z);J.shadowIntensity=ht.intensity,J.shadowBias=ht.bias,J.shadowNormalBias=ht.normalBias,J.shadowRadius=ht.radius,J.shadowMapSize=ht.mapSize,r.directionalShadow[S]=J,r.directionalShadowMap[S]=pt,r.directionalShadowMatrix[S]=z.shadow.matrix,I++}r.directional[S]=X,S++}else if(z.isSpotLight){const X=e.get(z);X.position.setFromMatrixPosition(z.matrixWorld),X.color.copy(W).multiplyScalar(G),X.distance=it,X.coneCos=Math.cos(z.angle),X.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),X.decay=z.decay,r.spot[R]=X;const ht=z.shadow;if(z.map&&(r.spotLightMap[et]=z.map,et++,ht.updateMatrices(z),z.castShadow&&B++),r.spotLightMatrix[R]=ht.matrix,z.castShadow){const J=i.get(z);J.shadowIntensity=ht.intensity,J.shadowBias=ht.bias,J.shadowNormalBias=ht.normalBias,J.shadowRadius=ht.radius,J.shadowMapSize=ht.mapSize,r.spotShadow[R]=J,r.spotShadowMap[R]=pt,w++}R++}else if(z.isRectAreaLight){const X=e.get(z);X.color.copy(W).multiplyScalar(G),X.halfWidth.set(z.width*.5,0,0),X.halfHeight.set(0,z.height*.5,0),r.rectArea[M]=X,M++}else if(z.isPointLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),X.distance=z.distance,X.decay=z.decay,z.castShadow){const ht=z.shadow,J=i.get(z);J.shadowIntensity=ht.intensity,J.shadowBias=ht.bias,J.shadowNormalBias=ht.normalBias,J.shadowRadius=ht.radius,J.shadowMapSize=ht.mapSize,J.shadowCameraNear=ht.camera.near,J.shadowCameraFar=ht.camera.far,r.pointShadow[x]=J,r.pointShadowMap[x]=pt,r.pointShadowMatrix[x]=z.shadow.matrix,U++}r.point[x]=X,x++}else if(z.isHemisphereLight){const X=e.get(z);X.skyColor.copy(z.color).multiplyScalar(G),X.groundColor.copy(z.groundColor).multiplyScalar(G),r.hemi[E]=X,E++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ot.LTC_FLOAT_1,r.rectAreaLTC2=Ot.LTC_FLOAT_2):(r.rectAreaLTC1=Ot.LTC_HALF_1,r.rectAreaLTC2=Ot.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=g,r.ambient[2]=y;const P=r.hash;(P.directionalLength!==S||P.pointLength!==x||P.spotLength!==R||P.rectAreaLength!==M||P.hemiLength!==E||P.numDirectionalShadows!==I||P.numPointShadows!==U||P.numSpotShadows!==w||P.numSpotMaps!==et||P.numLightProbes!==O)&&(r.directional.length=S,r.spot.length=R,r.rectArea.length=M,r.point.length=x,r.hemi.length=E,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=w+et-B,r.spotLightMap.length=et,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=O,P.directionalLength=S,P.pointLength=x,P.spotLength=R,P.rectAreaLength=M,P.hemiLength=E,P.numDirectionalShadows=I,P.numPointShadows=U,P.numSpotShadows=w,P.numSpotMaps=et,P.numLightProbes=O,r.version=CC++)}function p(m,v){let g=0,y=0,S=0,x=0,R=0;const M=v.matrixWorldInverse;for(let E=0,I=m.length;E<I;E++){const U=m[E];if(U.isDirectionalLight){const w=r.directional[g];w.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),g++}else if(U.isSpotLight){const w=r.spot[S];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),S++}else if(U.isRectAreaLight){const w=r.rectArea[x];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(M),h.identity(),c.copy(U.matrixWorld),c.premultiply(M),h.extractRotation(c),w.halfWidth.set(U.width*.5,0,0),w.halfHeight.set(0,U.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),x++}else if(U.isPointLight){const w=r.point[y];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(M),y++}else if(U.isHemisphereLight){const w=r.hemi[R];w.direction.setFromMatrixPosition(U.matrixWorld),w.direction.transformDirection(M),R++}}}return{setup:d,setupView:p,state:r}}function wy(o){const e=new DC(o),i=[],r=[];function l(v){m.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function NC(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new wy(o),e.set(l,[d])):c>=h.length?(d=new wy(o),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}class UC extends Uc{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class LC extends Uc{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const OC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zC(o,e,i){let r=new FE;const l=new _e,c=new _e,h=new tn,d=new UC({depthPacking:AT}),p=new LC,m={},v=i.maxTextureSize,g={[dr]:jn,[jn]:dr,[Ea]:Ea},y=new pr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:OC,fragmentShader:PC}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const x=new ts;x.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Li(x,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gE;let E=this.type;this.render=function(B,O,P){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const A=o.getRenderTarget(),T=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),W=o.state;W.setBlending(fr),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const G=E!==ya&&this.type===ya,it=E===ya&&this.type!==ya;for(let pt=0,X=B.length;pt<X;pt++){const ht=B[pt],J=ht.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;l.copy(J.mapSize);const Mt=J.getFrameExtents();if(l.multiply(Mt),c.copy(J.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/Mt.x),l.x=c.x*Mt.x,J.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/Mt.y),l.y=c.y*Mt.y,J.mapSize.y=c.y)),J.map===null||G===!0||it===!0){const Lt=this.type!==ya?{minFilter:Oi,magFilter:Oi}:{};J.map!==null&&J.map.dispose(),J.map=new Qr(l.x,l.y,Lt),J.map.texture.name=ht.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const Et=J.getViewportCount();for(let Lt=0;Lt<Et;Lt++){const Jt=J.getViewport(Lt);h.set(c.x*Jt.x,c.y*Jt.y,c.x*Jt.z,c.y*Jt.w),W.viewport(h),J.updateMatrices(ht,Lt),r=J.getFrustum(),w(O,P,J.camera,ht,this.type)}J.isPointLightShadow!==!0&&this.type===ya&&I(J,P),J.needsUpdate=!1}E=this.type,M.needsUpdate=!1,o.setRenderTarget(A,T,z)};function I(B,O){const P=e.update(R);y.defines.VSM_SAMPLES!==B.blurSamples&&(y.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Qr(l.x,l.y)),y.uniforms.shadow_pass.value=B.map.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(O,null,P,y,R,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(O,null,P,S,R,null)}function U(B,O,P,A){let T=null;const z=P.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(z!==void 0)T=z;else if(T=P.isPointLight===!0?p:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const W=T.uuid,G=O.uuid;let it=m[W];it===void 0&&(it={},m[W]=it);let pt=it[G];pt===void 0&&(pt=T.clone(),it[G]=pt,O.addEventListener("dispose",et)),T=pt}if(T.visible=O.visible,T.wireframe=O.wireframe,A===ya?T.side=O.shadowSide!==null?O.shadowSide:O.side:T.side=O.shadowSide!==null?O.shadowSide:g[O.side],T.alphaMap=O.alphaMap,T.alphaTest=O.alphaTest,T.map=O.map,T.clipShadows=O.clipShadows,T.clippingPlanes=O.clippingPlanes,T.clipIntersection=O.clipIntersection,T.displacementMap=O.displacementMap,T.displacementScale=O.displacementScale,T.displacementBias=O.displacementBias,T.wireframeLinewidth=O.wireframeLinewidth,T.linewidth=O.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const W=o.properties.get(T);W.light=P}return T}function w(B,O,P,A,T){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&T===ya)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,B.matrixWorld);const G=e.update(B),it=B.material;if(Array.isArray(it)){const pt=G.groups;for(let X=0,ht=pt.length;X<ht;X++){const J=pt[X],Mt=it[J.materialIndex];if(Mt&&Mt.visible){const Et=U(B,Mt,A,T);B.onBeforeShadow(o,B,O,P,G,Et,J),o.renderBufferDirect(P,null,G,Et,B,J),B.onAfterShadow(o,B,O,P,G,Et,J)}}}else if(it.visible){const pt=U(B,it,A,T);B.onBeforeShadow(o,B,O,P,G,pt,null),o.renderBufferDirect(P,null,G,pt,B,null),B.onAfterShadow(o,B,O,P,G,pt,null)}}const W=B.children;for(let G=0,it=W.length;G<it;G++)w(W[G],O,P,A,T)}function et(B){B.target.removeEventListener("dispose",et);for(const P in m){const A=m[P],T=B.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const IC={[mp]:gp,[_p]:Ep,[vp]:Sp,[uo]:yp,[gp]:mp,[Ep]:_p,[Sp]:vp,[yp]:uo};function BC(o,e){function i(){let Y=!1;const zt=new tn;let mt=null;const xt=new tn(0,0,0,0);return{setMask:function(It){mt!==It&&!Y&&(o.colorMask(It,It,It,It),mt=It)},setLocked:function(It){Y=It},setClear:function(It,Gt,le,je,pn){pn===!0&&(It*=je,Gt*=je,le*=je),zt.set(It,Gt,le,je),xt.equals(zt)===!1&&(o.clearColor(It,Gt,le,je),xt.copy(zt))},reset:function(){Y=!1,mt=null,xt.set(-1,0,0,0)}}}function r(){let Y=!1,zt=!1,mt=null,xt=null,It=null;return{setReversed:function(Gt){if(zt!==Gt){const le=e.get("EXT_clip_control");zt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT);const je=It;It=null,this.setClear(je)}zt=Gt},getReversed:function(){return zt},setTest:function(Gt){Gt?dt(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(Gt){mt!==Gt&&!Y&&(o.depthMask(Gt),mt=Gt)},setFunc:function(Gt){if(zt&&(Gt=IC[Gt]),xt!==Gt){switch(Gt){case mp:o.depthFunc(o.NEVER);break;case gp:o.depthFunc(o.ALWAYS);break;case _p:o.depthFunc(o.LESS);break;case uo:o.depthFunc(o.LEQUAL);break;case vp:o.depthFunc(o.EQUAL);break;case yp:o.depthFunc(o.GEQUAL);break;case Ep:o.depthFunc(o.GREATER);break;case Sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Gt}},setLocked:function(Gt){Y=Gt},setClear:function(Gt){It!==Gt&&(zt&&(Gt=1-Gt),o.clearDepth(Gt),It=Gt)},reset:function(){Y=!1,mt=null,xt=null,It=null,zt=!1}}}function l(){let Y=!1,zt=null,mt=null,xt=null,It=null,Gt=null,le=null,je=null,pn=null;return{setTest:function(be){Y||(be?dt(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(be){zt!==be&&!Y&&(o.stencilMask(be),zt=be)},setFunc:function(be,We,mn){(mt!==be||xt!==We||It!==mn)&&(o.stencilFunc(be,We,mn),mt=be,xt=We,It=mn)},setOp:function(be,We,mn){(Gt!==be||le!==We||je!==mn)&&(o.stencilOp(be,We,mn),Gt=be,le=We,je=mn)},setLocked:function(be){Y=be},setClear:function(be){pn!==be&&(o.clearStencil(be),pn=be)},reset:function(){Y=!1,zt=null,mt=null,xt=null,It=null,Gt=null,le=null,je=null,pn=null}}}const c=new i,h=new r,d=new l,p=new WeakMap,m=new WeakMap;let v={},g={},y=new WeakMap,S=[],x=null,R=!1,M=null,E=null,I=null,U=null,w=null,et=null,B=null,O=new Ve(0,0,0),P=0,A=!1,T=null,z=null,W=null,G=null,it=null;const pt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ht=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ht>=1):J.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ht>=2);let Mt=null,Et={};const Lt=o.getParameter(o.SCISSOR_BOX),Jt=o.getParameter(o.VIEWPORT),oe=new tn().fromArray(Lt),N=new tn().fromArray(Jt);function j(Y,zt,mt,xt){const It=new Uint8Array(4),Gt=o.createTexture();o.bindTexture(Y,Gt),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let le=0;le<mt;le++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,It):o.texImage2D(zt+le,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,It);return Gt}const gt={};gt[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),dt(o.DEPTH_TEST),h.setFunc(uo),re(!1),Ut(Lv),dt(o.CULL_FACE),q(fr);function dt(Y){v[Y]!==!0&&(o.enable(Y),v[Y]=!0)}function bt(Y){v[Y]!==!1&&(o.disable(Y),v[Y]=!1)}function wt(Y,zt){return g[Y]!==zt?(o.bindFramebuffer(Y,zt),g[Y]=zt,Y===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=zt),Y===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function nt(Y,zt){let mt=S,xt=!1;if(Y){mt=y.get(zt),mt===void 0&&(mt=[],y.set(zt,mt));const It=Y.textures;if(mt.length!==It.length||mt[0]!==o.COLOR_ATTACHMENT0){for(let Gt=0,le=It.length;Gt<le;Gt++)mt[Gt]=o.COLOR_ATTACHMENT0+Gt;mt.length=It.length,xt=!0}}else mt[0]!==o.BACK&&(mt[0]=o.BACK,xt=!0);xt&&o.drawBuffers(mt)}function k(Y){return x!==Y?(o.useProgram(Y),x=Y,!0):!1}const st={[qr]:o.FUNC_ADD,[Jx]:o.FUNC_SUBTRACT,[$x]:o.FUNC_REVERSE_SUBTRACT};st[tT]=o.MIN,st[eT]=o.MAX;const Nt={[nT]:o.ZERO,[iT]:o.ONE,[aT]:o.SRC_COLOR,[dp]:o.SRC_ALPHA,[cT]:o.SRC_ALPHA_SATURATE,[lT]:o.DST_COLOR,[sT]:o.DST_ALPHA,[rT]:o.ONE_MINUS_SRC_COLOR,[pp]:o.ONE_MINUS_SRC_ALPHA,[uT]:o.ONE_MINUS_DST_COLOR,[oT]:o.ONE_MINUS_DST_ALPHA,[fT]:o.CONSTANT_COLOR,[hT]:o.ONE_MINUS_CONSTANT_COLOR,[dT]:o.CONSTANT_ALPHA,[pT]:o.ONE_MINUS_CONSTANT_ALPHA};function q(Y,zt,mt,xt,It,Gt,le,je,pn,be){if(Y===fr){R===!0&&(bt(o.BLEND),R=!1);return}if(R===!1&&(dt(o.BLEND),R=!0),Y!==Qx){if(Y!==M||be!==A){if((E!==qr||w!==qr)&&(o.blendEquation(o.FUNC_ADD),E=qr,w=qr),be)switch(Y){case so:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ov:o.blendFunc(o.ONE,o.ONE);break;case Pv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case so:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ov:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Pv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}I=null,U=null,et=null,B=null,O.set(0,0,0),P=0,M=Y,A=be}return}It=It||zt,Gt=Gt||mt,le=le||xt,(zt!==E||It!==w)&&(o.blendEquationSeparate(st[zt],st[It]),E=zt,w=It),(mt!==I||xt!==U||Gt!==et||le!==B)&&(o.blendFuncSeparate(Nt[mt],Nt[xt],Nt[Gt],Nt[le]),I=mt,U=xt,et=Gt,B=le),(je.equals(O)===!1||pn!==P)&&(o.blendColor(je.r,je.g,je.b,pn),O.copy(je),P=pn),M=Y,A=!1}function Ce(Y,zt){Y.side===Ea?bt(o.CULL_FACE):dt(o.CULL_FACE);let mt=Y.side===jn;zt&&(mt=!mt),re(mt),Y.blending===so&&Y.transparent===!1?q(fr):q(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),c.setMask(Y.colorWrite);const xt=Y.stencilWrite;d.setTest(xt),xt&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Me(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(Y){T!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),T=Y)}function Ut(Y){Y!==jx?(dt(o.CULL_FACE),Y!==z&&(Y===Lv?o.cullFace(o.BACK):Y===Zx?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),z=Y}function At(Y){Y!==W&&(X&&o.lineWidth(Y),W=Y)}function Me(Y,zt,mt){Y?(dt(o.POLYGON_OFFSET_FILL),(G!==zt||it!==mt)&&(o.polygonOffset(zt,mt),G=zt,it=mt)):bt(o.POLYGON_OFFSET_FILL)}function te(Y){Y?dt(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function F(Y){Y===void 0&&(Y=o.TEXTURE0+pt-1),Mt!==Y&&(o.activeTexture(Y),Mt=Y)}function C(Y,zt,mt){mt===void 0&&(Mt===null?mt=o.TEXTURE0+pt-1:mt=Mt);let xt=Et[mt];xt===void 0&&(xt={type:void 0,texture:void 0},Et[mt]=xt),(xt.type!==Y||xt.texture!==zt)&&(Mt!==mt&&(o.activeTexture(mt),Mt=mt),o.bindTexture(Y,zt||gt[Y]),xt.type=Y,xt.texture=zt)}function ot(){const Y=Et[Mt];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function St(){try{o.compressedTexImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Tt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{o.texSubImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Kt(){try{o.texSubImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ft(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{o.texStorage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Rt(){try{o.texStorage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(){try{o.texImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(){try{o.texImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(Y){oe.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),oe.copy(Y))}function kt(Y){N.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),N.copy(Y))}function ve(Y,zt){let mt=m.get(zt);mt===void 0&&(mt=new WeakMap,m.set(zt,mt));let xt=mt.get(Y);xt===void 0&&(xt=o.getUniformBlockIndex(zt,Y.name),mt.set(Y,xt))}function ce(Y,zt){const xt=m.get(zt).get(Y);p.get(zt)!==xt&&(o.uniformBlockBinding(zt,xt,Y.__bindingPointIndex),p.set(zt,xt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Et={},g={},y=new WeakMap,S=[],x=null,R=!1,M=null,E=null,I=null,U=null,w=null,et=null,B=null,O=new Ve(0,0,0),P=0,A=!1,T=null,z=null,W=null,G=null,it=null,oe.set(0,0,o.canvas.width,o.canvas.height),N.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:dt,disable:bt,bindFramebuffer:wt,drawBuffers:nt,useProgram:k,setBlending:q,setMaterial:Ce,setFlipSided:re,setCullFace:Ut,setLineWidth:At,setPolygonOffset:Me,setScissorTest:te,activeTexture:F,bindTexture:C,unbindTexture:ot,compressedTexImage2D:St,compressedTexImage3D:Tt,texImage2D:Xt,texImage3D:ne,updateUBOMapping:ve,uniformBlockBinding:ce,texStorage2D:ye,texStorage3D:Rt,texSubImage2D:yt,texSubImage3D:Kt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ft,scissor:ae,viewport:kt,reset:Be}}function Dy(o,e,i,r){const l=FC(r);switch(i){case ME:return o*e;case TE:return o*e;case bE:return o*e*2;case AE:return o*e/l.components*l.byteLength;case lm:return o*e/l.components*l.byteLength;case RE:return o*e*2/l.components*l.byteLength;case um:return o*e*2/l.components*l.byteLength;case xE:return o*e*3/l.components*l.byteLength;case Ui:return o*e*4/l.components*l.byteLength;case cm:return o*e*4/l.components*l.byteLength;case vc:case yc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Sc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Rp:case wp:return Math.max(o,16)*Math.max(e,8)/4;case Ap:case Cp:return Math.max(o,8)*Math.max(e,8)/2;case Dp:case Np:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Up:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Lp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Op:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Pp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case zp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ip:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Fp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Hp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Gp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case kp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Xp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case qp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Yp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Wp:case jp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case CE:case Zp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Kp:case Qp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function FC(o){switch(o){case ba:case yE:return{byteLength:1,components:1};case El:case EE:case Sl:return{byteLength:2,components:1};case sm:case om:return{byteLength:2,components:4};case Kr:case rm:case Sa:return{byteLength:4,components:1};case SE:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function HC(o,e,i,r,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new _e,v=new WeakMap;let g;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,C){return S?new OffscreenCanvas(F,C):Ac("canvas")}function R(F,C,ot){let St=1;const Tt=te(F);if((Tt.width>ot||Tt.height>ot)&&(St=ot/Math.max(Tt.width,Tt.height)),St<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const yt=Math.floor(St*Tt.width),Kt=Math.floor(St*Tt.height);g===void 0&&(g=x(yt,Kt));const Pt=C?x(yt,Kt):g;return Pt.width=yt,Pt.height=Kt,Pt.getContext("2d").drawImage(F,0,0,yt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+yt+"x"+Kt+")."),Pt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),F;return F}function M(F){return F.generateMipmaps}function E(F){o.generateMipmap(F)}function I(F){return F.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?o.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(F,C,ot,St,Tt=!1){if(F!==null){if(o[F]!==void 0)return o[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let yt=C;if(C===o.RED&&(ot===o.FLOAT&&(yt=o.R32F),ot===o.HALF_FLOAT&&(yt=o.R16F),ot===o.UNSIGNED_BYTE&&(yt=o.R8)),C===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.R8UI),ot===o.UNSIGNED_SHORT&&(yt=o.R16UI),ot===o.UNSIGNED_INT&&(yt=o.R32UI),ot===o.BYTE&&(yt=o.R8I),ot===o.SHORT&&(yt=o.R16I),ot===o.INT&&(yt=o.R32I)),C===o.RG&&(ot===o.FLOAT&&(yt=o.RG32F),ot===o.HALF_FLOAT&&(yt=o.RG16F),ot===o.UNSIGNED_BYTE&&(yt=o.RG8)),C===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RG16UI),ot===o.UNSIGNED_INT&&(yt=o.RG32UI),ot===o.BYTE&&(yt=o.RG8I),ot===o.SHORT&&(yt=o.RG16I),ot===o.INT&&(yt=o.RG32I)),C===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RGB16UI),ot===o.UNSIGNED_INT&&(yt=o.RGB32UI),ot===o.BYTE&&(yt=o.RGB8I),ot===o.SHORT&&(yt=o.RGB16I),ot===o.INT&&(yt=o.RGB32I)),C===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(yt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(yt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(yt=o.RGBA32UI),ot===o.BYTE&&(yt=o.RGBA8I),ot===o.SHORT&&(yt=o.RGBA16I),ot===o.INT&&(yt=o.RGBA32I)),C===o.RGB&&ot===o.UNSIGNED_INT_5_9_9_9_REV&&(yt=o.RGB9_E5),C===o.RGBA){const Kt=Tt?Nc:De.getTransfer(St);ot===o.FLOAT&&(yt=o.RGBA32F),ot===o.HALF_FLOAT&&(yt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(yt=Kt===He?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(yt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(yt=o.RGB5_A1)}return(yt===o.R16F||yt===o.R32F||yt===o.RG16F||yt===o.RG32F||yt===o.RGBA16F||yt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),yt}function w(F,C){let ot;return F?C===null||C===Kr||C===ho?ot=o.DEPTH24_STENCIL8:C===Sa?ot=o.DEPTH32F_STENCIL8:C===El&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Kr||C===ho?ot=o.DEPTH_COMPONENT24:C===Sa?ot=o.DEPTH_COMPONENT32F:C===El&&(ot=o.DEPTH_COMPONENT16),ot}function et(F,C){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==Oi&&F.minFilter!==Zi?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function B(F){const C=F.target;C.removeEventListener("dispose",B),P(C),C.isVideoTexture&&v.delete(C)}function O(F){const C=F.target;C.removeEventListener("dispose",O),T(C)}function P(F){const C=r.get(F);if(C.__webglInit===void 0)return;const ot=F.source,St=y.get(ot);if(St){const Tt=St[C.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&A(F),Object.keys(St).length===0&&y.delete(ot)}r.remove(F)}function A(F){const C=r.get(F);o.deleteTexture(C.__webglTexture);const ot=F.source,St=y.get(ot);delete St[C.__cacheKey],h.memory.textures--}function T(F){const C=r.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),r.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(C.__webglFramebuffer[St]))for(let Tt=0;Tt<C.__webglFramebuffer[St].length;Tt++)o.deleteFramebuffer(C.__webglFramebuffer[St][Tt]);else o.deleteFramebuffer(C.__webglFramebuffer[St]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[St])}else{if(Array.isArray(C.__webglFramebuffer))for(let St=0;St<C.__webglFramebuffer.length;St++)o.deleteFramebuffer(C.__webglFramebuffer[St]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let St=0;St<C.__webglColorRenderbuffer.length;St++)C.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[St]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ot=F.textures;for(let St=0,Tt=ot.length;St<Tt;St++){const yt=r.get(ot[St]);yt.__webglTexture&&(o.deleteTexture(yt.__webglTexture),h.memory.textures--),r.remove(ot[St])}r.remove(F)}let z=0;function W(){z=0}function G(){const F=z;return F>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+l.maxTextures),z+=1,F}function it(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function pt(F,C){const ot=r.get(F);if(F.isVideoTexture&&At(F),F.isRenderTargetTexture===!1&&F.version>0&&ot.__version!==F.version){const St=F.image;if(St===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(ot,F,C);return}}i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+C)}function X(F,C){const ot=r.get(F);if(F.version>0&&ot.__version!==F.version){N(ot,F,C);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+C)}function ht(F,C){const ot=r.get(F);if(F.version>0&&ot.__version!==F.version){N(ot,F,C);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+C)}function J(F,C){const ot=r.get(F);if(F.version>0&&ot.__version!==F.version){j(ot,F,C);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+C)}const Mt={[Tp]:o.REPEAT,[Wr]:o.CLAMP_TO_EDGE,[bp]:o.MIRRORED_REPEAT},Et={[Oi]:o.NEAREST,[TT]:o.NEAREST_MIPMAP_NEAREST,[ju]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[fd]:o.LINEAR_MIPMAP_NEAREST,[jr]:o.LINEAR_MIPMAP_LINEAR},Lt={[wT]:o.NEVER,[PT]:o.ALWAYS,[DT]:o.LESS,[wE]:o.LEQUAL,[NT]:o.EQUAL,[OT]:o.GEQUAL,[UT]:o.GREATER,[LT]:o.NOTEQUAL};function Jt(F,C){if(C.type===Sa&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Zi||C.magFilter===fd||C.magFilter===ju||C.magFilter===jr||C.minFilter===Zi||C.minFilter===fd||C.minFilter===ju||C.minFilter===jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(F,o.TEXTURE_WRAP_S,Mt[C.wrapS]),o.texParameteri(F,o.TEXTURE_WRAP_T,Mt[C.wrapT]),(F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY)&&o.texParameteri(F,o.TEXTURE_WRAP_R,Mt[C.wrapR]),o.texParameteri(F,o.TEXTURE_MAG_FILTER,Et[C.magFilter]),o.texParameteri(F,o.TEXTURE_MIN_FILTER,Et[C.minFilter]),C.compareFunction&&(o.texParameteri(F,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(F,o.TEXTURE_COMPARE_FUNC,Lt[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Oi||C.minFilter!==ju&&C.minFilter!==jr||C.type===Sa&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||r.get(C).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(F,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,l.getMaxAnisotropy())),r.get(C).__currentAnisotropy=C.anisotropy}}}function oe(F,C){let ot=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",B));const St=C.source;let Tt=y.get(St);Tt===void 0&&(Tt={},y.set(St,Tt));const yt=it(C);if(yt!==F.__cacheKey){Tt[yt]===void 0&&(Tt[yt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Tt[yt].usedTimes++;const Kt=Tt[F.__cacheKey];Kt!==void 0&&(Tt[F.__cacheKey].usedTimes--,Kt.usedTimes===0&&A(C)),F.__cacheKey=yt,F.__webglTexture=Tt[yt].texture}return ot}function N(F,C,ot){let St=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(St=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(St=o.TEXTURE_3D);const Tt=oe(F,C),yt=C.source;i.bindTexture(St,F.__webglTexture,o.TEXTURE0+ot);const Kt=r.get(yt);if(yt.version!==Kt.__version||Tt===!0){i.activeTexture(o.TEXTURE0+ot);const Pt=De.getPrimaries(De.workingColorSpace),Ft=C.colorSpace===ur?null:De.getPrimaries(C.colorSpace),ye=C.colorSpace===ur||Pt===Ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Rt=R(C.image,!1,l.maxTextureSize);Rt=Me(C,Rt);const Xt=c.convert(C.format,C.colorSpace),ne=c.convert(C.type);let ae=U(C.internalFormat,Xt,ne,C.colorSpace,C.isVideoTexture);Jt(St,C);let kt;const ve=C.mipmaps,ce=C.isVideoTexture!==!0,Be=Kt.__version===void 0||Tt===!0,Y=yt.dataReady,zt=et(C,Rt);if(C.isDepthTexture)ae=w(C.format===po,C.type),Be&&(ce?i.texStorage2D(o.TEXTURE_2D,1,ae,Rt.width,Rt.height):i.texImage2D(o.TEXTURE_2D,0,ae,Rt.width,Rt.height,0,Xt,ne,null));else if(C.isDataTexture)if(ve.length>0){ce&&Be&&i.texStorage2D(o.TEXTURE_2D,zt,ae,ve[0].width,ve[0].height);for(let mt=0,xt=ve.length;mt<xt;mt++)kt=ve[mt],ce?Y&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,Xt,ne,kt.data):i.texImage2D(o.TEXTURE_2D,mt,ae,kt.width,kt.height,0,Xt,ne,kt.data);C.generateMipmaps=!1}else ce?(Be&&i.texStorage2D(o.TEXTURE_2D,zt,ae,Rt.width,Rt.height),Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Rt.width,Rt.height,Xt,ne,Rt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,Rt.width,Rt.height,0,Xt,ne,Rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ce&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ae,ve[0].width,ve[0].height,Rt.depth);for(let mt=0,xt=ve.length;mt<xt;mt++)if(kt=ve[mt],C.format!==Ui)if(Xt!==null)if(ce){if(Y)if(C.layerUpdates.size>0){const It=Dy(kt.width,kt.height,C.format,C.type);for(const Gt of C.layerUpdates){const le=kt.data.subarray(Gt*It/kt.data.BYTES_PER_ELEMENT,(Gt+1)*It/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,Gt,kt.width,kt.height,1,Xt,le)}C.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,kt.width,kt.height,Rt.depth,Xt,kt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,mt,ae,kt.width,kt.height,Rt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Y&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,kt.width,kt.height,Rt.depth,Xt,ne,kt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,mt,ae,kt.width,kt.height,Rt.depth,0,Xt,ne,kt.data)}else{ce&&Be&&i.texStorage2D(o.TEXTURE_2D,zt,ae,ve[0].width,ve[0].height);for(let mt=0,xt=ve.length;mt<xt;mt++)kt=ve[mt],C.format!==Ui?Xt!==null?ce?Y&&i.compressedTexSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,Xt,kt.data):i.compressedTexImage2D(o.TEXTURE_2D,mt,ae,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Y&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,Xt,ne,kt.data):i.texImage2D(o.TEXTURE_2D,mt,ae,kt.width,kt.height,0,Xt,ne,kt.data)}else if(C.isDataArrayTexture)if(ce){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ae,Rt.width,Rt.height,Rt.depth),Y)if(C.layerUpdates.size>0){const mt=Dy(Rt.width,Rt.height,C.format,C.type);for(const xt of C.layerUpdates){const It=Rt.data.subarray(xt*mt/Rt.data.BYTES_PER_ELEMENT,(xt+1)*mt/Rt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Rt.width,Rt.height,1,Xt,ne,It)}C.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Xt,ne,Rt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,Rt.width,Rt.height,Rt.depth,0,Xt,ne,Rt.data);else if(C.isData3DTexture)ce?(Be&&i.texStorage3D(o.TEXTURE_3D,zt,ae,Rt.width,Rt.height,Rt.depth),Y&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Xt,ne,Rt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,Rt.width,Rt.height,Rt.depth,0,Xt,ne,Rt.data);else if(C.isFramebufferTexture){if(Be)if(ce)i.texStorage2D(o.TEXTURE_2D,zt,ae,Rt.width,Rt.height);else{let mt=Rt.width,xt=Rt.height;for(let It=0;It<zt;It++)i.texImage2D(o.TEXTURE_2D,It,ae,mt,xt,0,Xt,ne,null),mt>>=1,xt>>=1}}else if(ve.length>0){if(ce&&Be){const mt=te(ve[0]);i.texStorage2D(o.TEXTURE_2D,zt,ae,mt.width,mt.height)}for(let mt=0,xt=ve.length;mt<xt;mt++)kt=ve[mt],ce?Y&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,Xt,ne,kt):i.texImage2D(o.TEXTURE_2D,mt,ae,Xt,ne,kt);C.generateMipmaps=!1}else if(ce){if(Be){const mt=te(Rt);i.texStorage2D(o.TEXTURE_2D,zt,ae,mt.width,mt.height)}Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Xt,ne,Rt)}else i.texImage2D(o.TEXTURE_2D,0,ae,Xt,ne,Rt);M(C)&&E(St),Kt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function j(F,C,ot){if(C.image.length!==6)return;const St=oe(F,C),Tt=C.source;i.bindTexture(o.TEXTURE_CUBE_MAP,F.__webglTexture,o.TEXTURE0+ot);const yt=r.get(Tt);if(Tt.version!==yt.__version||St===!0){i.activeTexture(o.TEXTURE0+ot);const Kt=De.getPrimaries(De.workingColorSpace),Pt=C.colorSpace===ur?null:De.getPrimaries(C.colorSpace),Ft=C.colorSpace===ur||Kt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const ye=C.isCompressedTexture||C.image[0].isCompressedTexture,Rt=C.image[0]&&C.image[0].isDataTexture,Xt=[];for(let xt=0;xt<6;xt++)!ye&&!Rt?Xt[xt]=R(C.image[xt],!0,l.maxCubemapSize):Xt[xt]=Rt?C.image[xt].image:C.image[xt],Xt[xt]=Me(C,Xt[xt]);const ne=Xt[0],ae=c.convert(C.format,C.colorSpace),kt=c.convert(C.type),ve=U(C.internalFormat,ae,kt,C.colorSpace),ce=C.isVideoTexture!==!0,Be=yt.__version===void 0||St===!0,Y=Tt.dataReady;let zt=et(C,ne);Jt(o.TEXTURE_CUBE_MAP,C);let mt;if(ye){ce&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ve,ne.width,ne.height);for(let xt=0;xt<6;xt++){mt=Xt[xt].mipmaps;for(let It=0;It<mt.length;It++){const Gt=mt[It];C.format!==Ui?ae!==null?ce?Y&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,0,0,Gt.width,Gt.height,ae,Gt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,ve,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,0,0,Gt.width,Gt.height,ae,kt,Gt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,ve,Gt.width,Gt.height,0,ae,kt,Gt.data)}}}else{if(mt=C.mipmaps,ce&&Be){mt.length>0&&zt++;const xt=te(Xt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ve,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Rt){ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Xt[xt].width,Xt[xt].height,ae,kt,Xt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ve,Xt[xt].width,Xt[xt].height,0,ae,kt,Xt[xt].data);for(let It=0;It<mt.length;It++){const le=mt[It].image[xt].image;ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,0,0,le.width,le.height,ae,kt,le.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,ve,le.width,le.height,0,ae,kt,le.data)}}else{ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ae,kt,Xt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ve,ae,kt,Xt[xt]);for(let It=0;It<mt.length;It++){const Gt=mt[It];ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,0,0,ae,kt,Gt.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,ve,ae,kt,Gt.image[xt])}}}M(C)&&E(o.TEXTURE_CUBE_MAP),yt.__version=Tt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function gt(F,C,ot,St,Tt,yt){const Kt=c.convert(ot.format,ot.colorSpace),Pt=c.convert(ot.type),Ft=U(ot.internalFormat,Kt,Pt,ot.colorSpace),ye=r.get(C),Rt=r.get(ot);if(Rt.__renderTarget=C,!ye.__hasExternalTextures){const Xt=Math.max(1,C.width>>yt),ne=Math.max(1,C.height>>yt);Tt===o.TEXTURE_3D||Tt===o.TEXTURE_2D_ARRAY?i.texImage3D(Tt,yt,Ft,Xt,ne,C.depth,0,Kt,Pt,null):i.texImage2D(Tt,yt,Ft,Xt,ne,0,Kt,Pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,F),Ut(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,St,Tt,Rt.__webglTexture,0,re(C)):(Tt===o.TEXTURE_2D||Tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,St,Tt,Rt.__webglTexture,yt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(F,C,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,F),C.depthBuffer){const St=C.depthTexture,Tt=St&&St.isDepthTexture?St.type:null,yt=w(C.stencilBuffer,Tt),Kt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=re(C);Ut(C)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Pt,yt,C.width,C.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,yt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,yt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Kt,o.RENDERBUFFER,F)}else{const St=C.textures;for(let Tt=0;Tt<St.length;Tt++){const yt=St[Tt],Kt=c.convert(yt.format,yt.colorSpace),Pt=c.convert(yt.type),Ft=U(yt.internalFormat,Kt,Pt,yt.colorSpace),ye=re(C);ot&&Ut(C)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,Ft,C.width,C.height):Ut(C)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,Ft,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Ft,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const St=r.get(C.depthTexture);St.__renderTarget=C,(!St.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),pt(C.depthTexture,0);const Tt=St.__webglTexture,yt=re(C);if(C.depthTexture.format===oo)Ut(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0,yt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0);else if(C.depthTexture.format===po)Ut(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0,yt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function wt(F){const C=r.get(F),ot=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const St=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),St){const Tt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,St.removeEventListener("dispose",Tt)};St.addEventListener("dispose",Tt),C.__depthDisposeCallback=Tt}C.__boundDepthTexture=St}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");bt(C.__webglFramebuffer,F)}else if(ot){C.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[St]),C.__webglDepthbuffer[St]===void 0)C.__webglDepthbuffer[St]=o.createRenderbuffer(),dt(C.__webglDepthbuffer[St],F,!1);else{const Tt=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer[St];o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,yt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),dt(C.__webglDepthbuffer,F,!1);else{const St=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Tt=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Tt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,Tt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function nt(F,C,ot){const St=r.get(F);C!==void 0&&gt(St.__webglFramebuffer,F,F.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&wt(F)}function k(F){const C=F.texture,ot=r.get(F),St=r.get(C);F.addEventListener("dispose",O);const Tt=F.textures,yt=F.isWebGLCubeRenderTarget===!0,Kt=Tt.length>1;if(Kt||(St.__webglTexture===void 0&&(St.__webglTexture=o.createTexture()),St.__version=C.version,h.memory.textures++),yt){ot.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer[Pt]=[];for(let Ft=0;Ft<C.mipmaps.length;Ft++)ot.__webglFramebuffer[Pt][Ft]=o.createFramebuffer()}else ot.__webglFramebuffer[Pt]=o.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Pt=0;Pt<C.mipmaps.length;Pt++)ot.__webglFramebuffer[Pt]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(Kt)for(let Pt=0,Ft=Tt.length;Pt<Ft;Pt++){const ye=r.get(Tt[Pt]);ye.__webglTexture===void 0&&(ye.__webglTexture=o.createTexture(),h.memory.textures++)}if(F.samples>0&&Ut(F)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Pt=0;Pt<Tt.length;Pt++){const Ft=Tt[Pt];ot.__webglColorRenderbuffer[Pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[Pt]);const ye=c.convert(Ft.format,Ft.colorSpace),Rt=c.convert(Ft.type),Xt=U(Ft.internalFormat,ye,Rt,Ft.colorSpace,F.isXRRenderTarget===!0),ne=re(F);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Xt,F.width,F.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,ot.__webglColorRenderbuffer[Pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),F.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(ot.__webglDepthRenderbuffer,F,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(yt){i.bindTexture(o.TEXTURE_CUBE_MAP,St.__webglTexture),Jt(o.TEXTURE_CUBE_MAP,C);for(let Pt=0;Pt<6;Pt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ft=0;Ft<C.mipmaps.length;Ft++)gt(ot.__webglFramebuffer[Pt][Ft],F,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ft);else gt(ot.__webglFramebuffer[Pt],F,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);M(C)&&E(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Kt){for(let Pt=0,Ft=Tt.length;Pt<Ft;Pt++){const ye=Tt[Pt],Rt=r.get(ye);i.bindTexture(o.TEXTURE_2D,Rt.__webglTexture),Jt(o.TEXTURE_2D,ye),gt(ot.__webglFramebuffer,F,ye,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,0),M(ye)&&E(o.TEXTURE_2D)}i.unbindTexture()}else{let Pt=o.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Pt=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,St.__webglTexture),Jt(Pt,C),C.mipmaps&&C.mipmaps.length>0)for(let Ft=0;Ft<C.mipmaps.length;Ft++)gt(ot.__webglFramebuffer[Ft],F,C,o.COLOR_ATTACHMENT0,Pt,Ft);else gt(ot.__webglFramebuffer,F,C,o.COLOR_ATTACHMENT0,Pt,0);M(C)&&E(Pt),i.unbindTexture()}F.depthBuffer&&wt(F)}function st(F){const C=F.textures;for(let ot=0,St=C.length;ot<St;ot++){const Tt=C[ot];if(M(Tt)){const yt=I(F),Kt=r.get(Tt).__webglTexture;i.bindTexture(yt,Kt),E(yt),i.unbindTexture()}}}const Nt=[],q=[];function Ce(F){if(F.samples>0){if(Ut(F)===!1){const C=F.textures,ot=F.width,St=F.height;let Tt=o.COLOR_BUFFER_BIT;const yt=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Kt=r.get(F),Pt=C.length>1;if(Pt)for(let Ft=0;Ft<C.length;Ft++)i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Ft=0;Ft<C.length;Ft++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Tt|=o.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Tt|=o.STENCIL_BUFFER_BIT)),Pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Kt.__webglColorRenderbuffer[Ft]);const ye=r.get(C[Ft]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ye,0)}o.blitFramebuffer(0,0,ot,St,0,0,ot,St,Tt,o.NEAREST),p===!0&&(Nt.length=0,q.length=0,Nt.push(o.COLOR_ATTACHMENT0+Ft),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Nt.push(yt),q.push(yt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Nt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Pt)for(let Ft=0;Ft<C.length;Ft++){i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,Kt.__webglColorRenderbuffer[Ft]);const ye=r.get(C[Ft]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,ye,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&p){const C=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function re(F){return Math.min(l.maxSamples,F.samples)}function Ut(F){const C=r.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function At(F){const C=h.render.frame;v.get(F)!==C&&(v.set(F,C),F.update())}function Me(F,C){const ot=F.colorSpace,St=F.format,Tt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ot!==go&&ot!==ur&&(De.getTransfer(ot)===He?(St!==Ui||Tt!==ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),C}function te(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(m.width=F.naturalWidth||F.width,m.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(m.width=F.displayWidth,m.height=F.displayHeight):(m.width=F.width,m.height=F.height),m}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=pt,this.setTexture2DArray=X,this.setTexture3D=ht,this.setTextureCube=J,this.rebindTextures=nt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Ut}function GC(o,e){function i(r,l=ur){let c;const h=De.getTransfer(l);if(r===ba)return o.UNSIGNED_BYTE;if(r===sm)return o.UNSIGNED_SHORT_4_4_4_4;if(r===om)return o.UNSIGNED_SHORT_5_5_5_1;if(r===SE)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===yE)return o.BYTE;if(r===EE)return o.SHORT;if(r===El)return o.UNSIGNED_SHORT;if(r===rm)return o.INT;if(r===Kr)return o.UNSIGNED_INT;if(r===Sa)return o.FLOAT;if(r===Sl)return o.HALF_FLOAT;if(r===ME)return o.ALPHA;if(r===xE)return o.RGB;if(r===Ui)return o.RGBA;if(r===TE)return o.LUMINANCE;if(r===bE)return o.LUMINANCE_ALPHA;if(r===oo)return o.DEPTH_COMPONENT;if(r===po)return o.DEPTH_STENCIL;if(r===AE)return o.RED;if(r===lm)return o.RED_INTEGER;if(r===RE)return o.RG;if(r===um)return o.RG_INTEGER;if(r===cm)return o.RGBA_INTEGER;if(r===vc||r===yc||r===Ec||r===Sc)if(h===He)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===vc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ec)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Sc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===vc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ec)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Sc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ap||r===Rp||r===Cp||r===wp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Ap)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Rp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Cp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Dp||r===Np||r===Up)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Dp||r===Np)return h===He?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Up)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Lp||r===Op||r===Pp||r===zp||r===Ip||r===Bp||r===Fp||r===Hp||r===Gp||r===Vp||r===kp||r===Xp||r===qp||r===Yp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Lp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Op)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ip)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Fp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Gp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Vp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Yp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Mc||r===Wp||r===jp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Mc)return h===He?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Wp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===jp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===CE||r===Zp||r===Kp||r===Qp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Mc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Zp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Qp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ho?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}class VC extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class yl extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kC={type:"move"};class Fd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,r),E=this._getHandJoint(m,R);M!==null&&(E.matrix.fromArray(M.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=M.radius),E.visible=M!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],y=v.position.distanceTo(g.position),S=.02,x=.005;m.inputState.pinching&&y>S+x?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-x&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(kC)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new yl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const XC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class YC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Zn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new pr({vertexShader:XC,fragmentShader:qC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Li(new Tl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WC extends $r{constructor(e,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,v=null,g=null,y=null,S=null,x=null;const R=new YC,M=i.getContextAttributes();let E=null,I=null;const U=[],w=[],et=new _e;let B=null;const O=new Si;O.viewport=new tn;const P=new Si;P.viewport=new tn;const A=[O,P],T=new VC;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let j=U[N];return j===void 0&&(j=new Fd,U[N]=j),j.getTargetRaySpace()},this.getControllerGrip=function(N){let j=U[N];return j===void 0&&(j=new Fd,U[N]=j),j.getGripSpace()},this.getHand=function(N){let j=U[N];return j===void 0&&(j=new Fd,U[N]=j),j.getHandSpace()};function G(N){const j=w.indexOf(N.inputSource);if(j===-1)return;const gt=U[j];gt!==void 0&&(gt.update(N.inputSource,N.frame,m||h),gt.dispatchEvent({type:N.type,data:N.inputSource}))}function it(){l.removeEventListener("select",G),l.removeEventListener("selectstart",G),l.removeEventListener("selectend",G),l.removeEventListener("squeeze",G),l.removeEventListener("squeezestart",G),l.removeEventListener("squeezeend",G),l.removeEventListener("end",it),l.removeEventListener("inputsourceschange",pt);for(let N=0;N<U.length;N++){const j=w[N];j!==null&&(w[N]=null,U[N].disconnect(j))}z=null,W=null,R.reset(),e.setRenderTarget(E),S=null,y=null,g=null,l=null,I=null,oe.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(et.width,et.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){c=N,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(N){m=N},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return g},this.getFrame=function(){return x},this.getSession=function(){return l},this.setSession=async function(N){if(l=N,l!==null){if(E=e.getRenderTarget(),l.addEventListener("select",G),l.addEventListener("selectstart",G),l.addEventListener("selectend",G),l.addEventListener("squeeze",G),l.addEventListener("squeezestart",G),l.addEventListener("squeezeend",G),l.addEventListener("end",it),l.addEventListener("inputsourceschange",pt),M.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(et),l.renderState.layers===void 0){const j={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,j),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new Qr(S.framebufferWidth,S.framebufferHeight,{format:Ui,type:ba,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let j=null,gt=null,dt=null;M.depth&&(dt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,j=M.stencil?po:oo,gt=M.stencil?ho:Kr);const bt={colorFormat:i.RGBA8,depthFormat:dt,scaleFactor:c};g=new XRWebGLBinding(l,i),y=g.createProjectionLayer(bt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),I=new Qr(y.textureWidth,y.textureHeight,{format:Ui,type:ba,depthTexture:new GE(y.textureWidth,y.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),oe.setContext(l),oe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function pt(N){for(let j=0;j<N.removed.length;j++){const gt=N.removed[j],dt=w.indexOf(gt);dt>=0&&(w[dt]=null,U[dt].disconnect(gt))}for(let j=0;j<N.added.length;j++){const gt=N.added[j];let dt=w.indexOf(gt);if(dt===-1){for(let wt=0;wt<U.length;wt++)if(wt>=w.length){w.push(gt),dt=wt;break}else if(w[wt]===null){w[wt]=gt,dt=wt;break}if(dt===-1)break}const bt=U[dt];bt&&bt.connect(gt)}}const X=new ut,ht=new ut;function J(N,j,gt){X.setFromMatrixPosition(j.matrixWorld),ht.setFromMatrixPosition(gt.matrixWorld);const dt=X.distanceTo(ht),bt=j.projectionMatrix.elements,wt=gt.projectionMatrix.elements,nt=bt[14]/(bt[10]-1),k=bt[14]/(bt[10]+1),st=(bt[9]+1)/bt[5],Nt=(bt[9]-1)/bt[5],q=(bt[8]-1)/bt[0],Ce=(wt[8]+1)/wt[0],re=nt*q,Ut=nt*Ce,At=dt/(-q+Ce),Me=At*-q;if(j.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Me),N.translateZ(At),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),bt[10]===-1)N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const te=nt+At,F=k+At,C=re-Me,ot=Ut+(dt-Me),St=st*k/F*te,Tt=Nt*k/F*te;N.projectionMatrix.makePerspective(C,ot,St,Tt,te,F),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Mt(N,j){j===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(j.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(l===null)return;let j=N.near,gt=N.far;R.texture!==null&&(R.depthNear>0&&(j=R.depthNear),R.depthFar>0&&(gt=R.depthFar)),T.near=P.near=O.near=j,T.far=P.far=O.far=gt,(z!==T.near||W!==T.far)&&(l.updateRenderState({depthNear:T.near,depthFar:T.far}),z=T.near,W=T.far),O.layers.mask=N.layers.mask|2,P.layers.mask=N.layers.mask|4,T.layers.mask=O.layers.mask|P.layers.mask;const dt=N.parent,bt=T.cameras;Mt(T,dt);for(let wt=0;wt<bt.length;wt++)Mt(bt[wt],dt);bt.length===2?J(T,O,P):T.projectionMatrix.copy(O.projectionMatrix),Et(N,T,dt)};function Et(N,j,gt){gt===null?N.matrix.copy(j.matrixWorld):(N.matrix.copy(gt.matrixWorld),N.matrix.invert(),N.matrix.multiply(j.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Jp*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(y===null&&S===null))return p},this.setFoveation=function(N){p=N,y!==null&&(y.fixedFoveation=N),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=N)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(T)};let Lt=null;function Jt(N,j){if(v=j.getViewerPose(m||h),x=j,v!==null){const gt=v.views;S!==null&&(e.setRenderTargetFramebuffer(I,S.framebuffer),e.setRenderTarget(I));let dt=!1;gt.length!==T.cameras.length&&(T.cameras.length=0,dt=!0);for(let wt=0;wt<gt.length;wt++){const nt=gt[wt];let k=null;if(S!==null)k=S.getViewport(nt);else{const Nt=g.getViewSubImage(y,nt);k=Nt.viewport,wt===0&&(e.setRenderTargetTextures(I,Nt.colorTexture,y.ignoreDepthValues?void 0:Nt.depthStencilTexture),e.setRenderTarget(I))}let st=A[wt];st===void 0&&(st=new Si,st.layers.enable(wt),st.viewport=new tn,A[wt]=st),st.matrix.fromArray(nt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(nt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(k.x,k.y,k.width,k.height),wt===0&&(T.matrix.copy(st.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),dt===!0&&T.cameras.push(st)}const bt=l.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const wt=g.getDepthInformation(gt[0]);wt&&wt.isValid&&wt.texture&&R.init(e,wt,l.renderState)}}for(let gt=0;gt<U.length;gt++){const dt=w[gt],bt=U[gt];dt!==null&&bt!==void 0&&bt.update(dt,j,m||h)}Lt&&Lt(N,j),j.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:j}),x=null}const oe=new HE;oe.setAnimationLoop(Jt),this.setAnimationLoop=function(N){Lt=N},this.dispose=function(){}}}const Vr=new Aa,jC=new en;function ZC(o,e){function i(M,E){M.matrixAutoUpdate===!0&&M.updateMatrix(),E.value.copy(M.matrix)}function r(M,E){E.color.getRGB(M.fogColor.value,zE(o)),E.isFog?(M.fogNear.value=E.near,M.fogFar.value=E.far):E.isFogExp2&&(M.fogDensity.value=E.density)}function l(M,E,I,U,w){E.isMeshBasicMaterial||E.isMeshLambertMaterial?c(M,E):E.isMeshToonMaterial?(c(M,E),g(M,E)):E.isMeshPhongMaterial?(c(M,E),v(M,E)):E.isMeshStandardMaterial?(c(M,E),y(M,E),E.isMeshPhysicalMaterial&&S(M,E,w)):E.isMeshMatcapMaterial?(c(M,E),x(M,E)):E.isMeshDepthMaterial?c(M,E):E.isMeshDistanceMaterial?(c(M,E),R(M,E)):E.isMeshNormalMaterial?c(M,E):E.isLineBasicMaterial?(h(M,E),E.isLineDashedMaterial&&d(M,E)):E.isPointsMaterial?p(M,E,I,U):E.isSpriteMaterial?m(M,E):E.isShadowMaterial?(M.color.value.copy(E.color),M.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function c(M,E){M.opacity.value=E.opacity,E.color&&M.diffuse.value.copy(E.color),E.emissive&&M.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(M.map.value=E.map,i(E.map,M.mapTransform)),E.alphaMap&&(M.alphaMap.value=E.alphaMap,i(E.alphaMap,M.alphaMapTransform)),E.bumpMap&&(M.bumpMap.value=E.bumpMap,i(E.bumpMap,M.bumpMapTransform),M.bumpScale.value=E.bumpScale,E.side===jn&&(M.bumpScale.value*=-1)),E.normalMap&&(M.normalMap.value=E.normalMap,i(E.normalMap,M.normalMapTransform),M.normalScale.value.copy(E.normalScale),E.side===jn&&M.normalScale.value.negate()),E.displacementMap&&(M.displacementMap.value=E.displacementMap,i(E.displacementMap,M.displacementMapTransform),M.displacementScale.value=E.displacementScale,M.displacementBias.value=E.displacementBias),E.emissiveMap&&(M.emissiveMap.value=E.emissiveMap,i(E.emissiveMap,M.emissiveMapTransform)),E.specularMap&&(M.specularMap.value=E.specularMap,i(E.specularMap,M.specularMapTransform)),E.alphaTest>0&&(M.alphaTest.value=E.alphaTest);const I=e.get(E),U=I.envMap,w=I.envMapRotation;U&&(M.envMap.value=U,Vr.copy(w),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),M.envMapRotation.value.setFromMatrix4(jC.makeRotationFromEuler(Vr)),M.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=E.reflectivity,M.ior.value=E.ior,M.refractionRatio.value=E.refractionRatio),E.lightMap&&(M.lightMap.value=E.lightMap,M.lightMapIntensity.value=E.lightMapIntensity,i(E.lightMap,M.lightMapTransform)),E.aoMap&&(M.aoMap.value=E.aoMap,M.aoMapIntensity.value=E.aoMapIntensity,i(E.aoMap,M.aoMapTransform))}function h(M,E){M.diffuse.value.copy(E.color),M.opacity.value=E.opacity,E.map&&(M.map.value=E.map,i(E.map,M.mapTransform))}function d(M,E){M.dashSize.value=E.dashSize,M.totalSize.value=E.dashSize+E.gapSize,M.scale.value=E.scale}function p(M,E,I,U){M.diffuse.value.copy(E.color),M.opacity.value=E.opacity,M.size.value=E.size*I,M.scale.value=U*.5,E.map&&(M.map.value=E.map,i(E.map,M.uvTransform)),E.alphaMap&&(M.alphaMap.value=E.alphaMap,i(E.alphaMap,M.alphaMapTransform)),E.alphaTest>0&&(M.alphaTest.value=E.alphaTest)}function m(M,E){M.diffuse.value.copy(E.color),M.opacity.value=E.opacity,M.rotation.value=E.rotation,E.map&&(M.map.value=E.map,i(E.map,M.mapTransform)),E.alphaMap&&(M.alphaMap.value=E.alphaMap,i(E.alphaMap,M.alphaMapTransform)),E.alphaTest>0&&(M.alphaTest.value=E.alphaTest)}function v(M,E){M.specular.value.copy(E.specular),M.shininess.value=Math.max(E.shininess,1e-4)}function g(M,E){E.gradientMap&&(M.gradientMap.value=E.gradientMap)}function y(M,E){M.metalness.value=E.metalness,E.metalnessMap&&(M.metalnessMap.value=E.metalnessMap,i(E.metalnessMap,M.metalnessMapTransform)),M.roughness.value=E.roughness,E.roughnessMap&&(M.roughnessMap.value=E.roughnessMap,i(E.roughnessMap,M.roughnessMapTransform)),E.envMap&&(M.envMapIntensity.value=E.envMapIntensity)}function S(M,E,I){M.ior.value=E.ior,E.sheen>0&&(M.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),M.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(M.sheenColorMap.value=E.sheenColorMap,i(E.sheenColorMap,M.sheenColorMapTransform)),E.sheenRoughnessMap&&(M.sheenRoughnessMap.value=E.sheenRoughnessMap,i(E.sheenRoughnessMap,M.sheenRoughnessMapTransform))),E.clearcoat>0&&(M.clearcoat.value=E.clearcoat,M.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(M.clearcoatMap.value=E.clearcoatMap,i(E.clearcoatMap,M.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,i(E.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(M.clearcoatNormalMap.value=E.clearcoatNormalMap,i(E.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===jn&&M.clearcoatNormalScale.value.negate())),E.dispersion>0&&(M.dispersion.value=E.dispersion),E.iridescence>0&&(M.iridescence.value=E.iridescence,M.iridescenceIOR.value=E.iridescenceIOR,M.iridescenceThicknessMinimum.value=E.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=E.iridescenceThicknessRange[1],E.iridescenceMap&&(M.iridescenceMap.value=E.iridescenceMap,i(E.iridescenceMap,M.iridescenceMapTransform)),E.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=E.iridescenceThicknessMap,i(E.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),E.transmission>0&&(M.transmission.value=E.transmission,M.transmissionSamplerMap.value=I.texture,M.transmissionSamplerSize.value.set(I.width,I.height),E.transmissionMap&&(M.transmissionMap.value=E.transmissionMap,i(E.transmissionMap,M.transmissionMapTransform)),M.thickness.value=E.thickness,E.thicknessMap&&(M.thicknessMap.value=E.thicknessMap,i(E.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=E.attenuationDistance,M.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(M.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(M.anisotropyMap.value=E.anisotropyMap,i(E.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=E.specularIntensity,M.specularColor.value.copy(E.specularColor),E.specularColorMap&&(M.specularColorMap.value=E.specularColorMap,i(E.specularColorMap,M.specularColorMapTransform)),E.specularIntensityMap&&(M.specularIntensityMap.value=E.specularIntensityMap,i(E.specularIntensityMap,M.specularIntensityMapTransform))}function x(M,E){E.matcap&&(M.matcap.value=E.matcap)}function R(M,E){const I=e.get(E).light;M.referencePosition.value.setFromMatrixPosition(I.matrixWorld),M.nearDistance.value=I.shadow.camera.near,M.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function KC(o,e,i,r){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,U){const w=U.program;r.uniformBlockBinding(I,w)}function m(I,U){let w=l[I.id];w===void 0&&(x(I),w=v(I),l[I.id]=w,I.addEventListener("dispose",M));const et=U.program;r.updateUBOMapping(I,et);const B=e.render.frame;c[I.id]!==B&&(y(I),c[I.id]=B)}function v(I){const U=g();I.__bindingPointIndex=U;const w=o.createBuffer(),et=I.__size,B=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,et,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,w),w}function g(){for(let I=0;I<d;I++)if(h.indexOf(I)===-1)return h.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(I){const U=l[I.id],w=I.uniforms,et=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let B=0,O=w.length;B<O;B++){const P=Array.isArray(w[B])?w[B]:[w[B]];for(let A=0,T=P.length;A<T;A++){const z=P[A];if(S(z,B,A,et)===!0){const W=z.__offset,G=Array.isArray(z.value)?z.value:[z.value];let it=0;for(let pt=0;pt<G.length;pt++){const X=G[pt],ht=R(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,W+it,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,it),it+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,W,z.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(I,U,w,et){const B=I.value,O=U+"_"+w;if(et[O]===void 0)return typeof B=="number"||typeof B=="boolean"?et[O]=B:et[O]=B.clone(),!0;{const P=et[O];if(typeof B=="number"||typeof B=="boolean"){if(P!==B)return et[O]=B,!0}else if(P.equals(B)===!1)return P.copy(B),!0}return!1}function x(I){const U=I.uniforms;let w=0;const et=16;for(let O=0,P=U.length;O<P;O++){const A=Array.isArray(U[O])?U[O]:[U[O]];for(let T=0,z=A.length;T<z;T++){const W=A[T],G=Array.isArray(W.value)?W.value:[W.value];for(let it=0,pt=G.length;it<pt;it++){const X=G[it],ht=R(X),J=w%et,Mt=J%ht.boundary,Et=J+Mt;w+=Mt,Et!==0&&et-Et<ht.storage&&(w+=et-Et),W.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=w,w+=ht.storage}}}const B=w%et;return B>0&&(w+=et-B),I.__size=w,I.__cache={},this}function R(I){const U={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(U.boundary=4,U.storage=4):I.isVector2?(U.boundary=8,U.storage=8):I.isVector3||I.isColor?(U.boundary=16,U.storage=12):I.isVector4?(U.boundary=16,U.storage=16):I.isMatrix3?(U.boundary=48,U.storage=48):I.isMatrix4?(U.boundary=64,U.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),U}function M(I){const U=I.target;U.removeEventListener("dispose",M);const w=h.indexOf(U.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function E(){for(const I in l)o.deleteBuffer(l[I]);h=[],l={},c={}}return{bind:p,update:m,dispose:E}}class QC{constructor(e={}){const{canvas:i=BT(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=h;const x=new Uint32Array(4),R=new Int32Array(4);let M=null,E=null;const I=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=hr,this.toneMappingExposure=1;const w=this;let et=!1,B=0,O=0,P=null,A=-1,T=null;const z=new tn,W=new tn;let G=null;const it=new Ve(0);let pt=0,X=i.width,ht=i.height,J=1,Mt=null,Et=null;const Lt=new tn(0,0,X,ht),Jt=new tn(0,0,X,ht);let oe=!1;const N=new FE;let j=!1,gt=!1;const dt=new en,bt=new en,wt=new ut,nt=new tn,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Nt(){return P===null?J:1}let q=r;function Ce(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${am}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",It,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),q===null){const $="webgl2";if(q=Ce($,D),q===null)throw Ce($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let re,Ut,At,Me,te,F,C,ot,St,Tt,yt,Kt,Pt,Ft,ye,Rt,Xt,ne,ae,kt,ve,ce,Be,Y;function zt(){re=new nR(q),re.init(),ce=new GC(q,re),Ut=new ZA(q,re,e,ce),At=new BC(q,re),Ut.reverseDepthBuffer&&y&&At.buffers.depth.setReversed(!0),Me=new rR(q),te=new xC,F=new HC(q,re,At,te,Ut,ce,Me),C=new QA(w),ot=new eR(w),St=new fb(q),Be=new WA(q,St),Tt=new iR(q,St,Me,Be),yt=new oR(q,Tt,St,Me),ae=new sR(q,Ut,F),Rt=new KA(te),Kt=new MC(w,C,ot,re,Ut,Be,Rt),Pt=new ZC(w,te),Ft=new bC,ye=new NC(re),ne=new YA(w,C,ot,At,yt,S,p),Xt=new zC(w,yt,Ut),Y=new KC(q,Me,Ut,At),kt=new jA(q,re,Me),ve=new aR(q,re,Me),Me.programs=Kt.programs,w.capabilities=Ut,w.extensions=re,w.properties=te,w.renderLists=Ft,w.shadowMap=Xt,w.state=At,w.info=Me}zt();const mt=new WC(w,q);this.xr=mt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=re.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=re.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(D){D!==void 0&&(J=D,this.setSize(X,ht,!1))},this.getSize=function(D){return D.set(X,ht)},this.setSize=function(D,$,ct=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=D,ht=$,i.width=Math.floor(D*J),i.height=Math.floor($*J),ct===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(X*J,ht*J).floor()},this.setDrawingBufferSize=function(D,$,ct){X=D,ht=$,J=ct,i.width=Math.floor(D*ct),i.height=Math.floor($*ct),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(z)},this.getViewport=function(D){return D.copy(Lt)},this.setViewport=function(D,$,ct,ft){D.isVector4?Lt.set(D.x,D.y,D.z,D.w):Lt.set(D,$,ct,ft),At.viewport(z.copy(Lt).multiplyScalar(J).round())},this.getScissor=function(D){return D.copy(Jt)},this.setScissor=function(D,$,ct,ft){D.isVector4?Jt.set(D.x,D.y,D.z,D.w):Jt.set(D,$,ct,ft),At.scissor(W.copy(Jt).multiplyScalar(J).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(D){At.setScissorTest(oe=D)},this.setOpaqueSort=function(D){Mt=D},this.setTransparentSort=function(D){Et=D},this.getClearColor=function(D){return D.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(D=!0,$=!0,ct=!0){let ft=0;if(D){let tt=!1;if(P!==null){const Ct=P.texture.format;tt=Ct===cm||Ct===um||Ct===lm}if(tt){const Ct=P.texture.type,Bt=Ct===ba||Ct===Kr||Ct===El||Ct===ho||Ct===sm||Ct===om,jt=ne.getClearColor(),Zt=ne.getClearAlpha(),ee=jt.r,Qt=jt.g,Ht=jt.b;Bt?(x[0]=ee,x[1]=Qt,x[2]=Ht,x[3]=Zt,q.clearBufferuiv(q.COLOR,0,x)):(R[0]=ee,R[1]=Qt,R[2]=Ht,R[3]=Zt,q.clearBufferiv(q.COLOR,0,R))}else ft|=q.COLOR_BUFFER_BIT}$&&(ft|=q.DEPTH_BUFFER_BIT),ct&&(ft|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",It,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),Ft.dispose(),ye.dispose(),te.dispose(),C.dispose(),ot.dispose(),yt.dispose(),Be.dispose(),Y.dispose(),Kt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",An),mt.removeEventListener("sessionend",bl),Qi.stop()};function xt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),et=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),et=!1;const D=Me.autoReset,$=Xt.enabled,ct=Xt.autoUpdate,ft=Xt.needsUpdate,tt=Xt.type;zt(),Me.autoReset=D,Xt.enabled=$,Xt.autoUpdate=ct,Xt.needsUpdate=ft,Xt.type=tt}function Gt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function le(D){const $=D.target;$.removeEventListener("dispose",le),je($)}function je(D){pn(D),te.remove(D)}function pn(D){const $=te.get(D).programs;$!==void 0&&($.forEach(function(ct){Kt.releaseProgram(ct)}),D.isShaderMaterial&&Kt.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ct,ft,tt,Ct){$===null&&($=k);const Bt=tt.isMesh&&tt.matrixWorld.determinant()<0,jt=Oc(D,$,ct,ft,tt);At.setMaterial(ft,Bt);let Zt=ct.index,ee=1;if(ft.wireframe===!0){if(Zt=Tt.getWireframeAttribute(ct),Zt===void 0)return;ee=2}const Qt=ct.drawRange,Ht=ct.attributes.position;let me=Qt.start*ee,Oe=(Qt.start+Qt.count)*ee;Ct!==null&&(me=Math.max(me,Ct.start*ee),Oe=Math.min(Oe,(Ct.start+Ct.count)*ee)),Zt!==null?(me=Math.max(me,0),Oe=Math.min(Oe,Zt.count)):Ht!=null&&(me=Math.max(me,0),Oe=Math.min(Oe,Ht.count));const ke=Oe-me;if(ke<0||ke===1/0)return;Be.setup(tt,ft,jt,ct,Zt);let Rn,we=kt;if(Zt!==null&&(Rn=St.get(Zt),we=ve,we.setIndex(Rn)),tt.isMesh)ft.wireframe===!0?(At.setLineWidth(ft.wireframeLinewidth*Nt()),we.setMode(q.LINES)):we.setMode(q.TRIANGLES);else if(tt.isLine){let Wt=ft.linewidth;Wt===void 0&&(Wt=1),At.setLineWidth(Wt*Nt()),tt.isLineSegments?we.setMode(q.LINES):tt.isLineLoop?we.setMode(q.LINE_LOOP):we.setMode(q.LINE_STRIP)}else tt.isPoints?we.setMode(q.POINTS):tt.isSprite&&we.setMode(q.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)we.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))we.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Wt=tt._multiDrawStarts,Hn=tt._multiDrawCounts,Ae=tt._multiDrawCount,ln=Zt?St.get(Zt).bytesPerElement:1,Kn=te.get(ft).currentProgram.getUniforms();for(let un=0;un<Ae;un++)Kn.setValue(q,"_gl_DrawID",un),we.render(Wt[un]/ln,Hn[un])}else if(tt.isInstancedMesh)we.renderInstances(me,ke,tt.count);else if(ct.isInstancedBufferGeometry){const Wt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Hn=Math.min(ct.instanceCount,Wt);we.renderInstances(me,ke,Hn)}else we.render(me,ke)};function be(D,$,ct){D.transparent===!0&&D.side===Ea&&D.forceSinglePass===!1?(D.side=jn,D.needsUpdate=!0,$i(D,$,ct),D.side=dr,D.needsUpdate=!0,$i(D,$,ct),D.side=Ea):$i(D,$,ct)}this.compile=function(D,$,ct=null){ct===null&&(ct=D),E=ye.get(ct),E.init($),U.push(E),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),D!==ct&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),E.setupLights();const ft=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Ct=tt.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){const jt=Ct[Bt];be(jt,ct,tt),ft.add(jt)}else be(Ct,ct,tt),ft.add(Ct)}),U.pop(),E=null,ft},this.compileAsync=function(D,$,ct=null){const ft=this.compile(D,$,ct);return new Promise(tt=>{function Ct(){if(ft.forEach(function(Bt){te.get(Bt).currentProgram.isReady()&&ft.delete(Bt)}),ft.size===0){tt(D);return}setTimeout(Ct,10)}re.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let We=null;function mn(D){We&&We(D)}function An(){Qi.stop()}function bl(){Qi.start()}const Qi=new HE;Qi.setAnimationLoop(mn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(D){We=D,mt.setAnimationLoop(D),D===null?Qi.stop():Qi.start()},mt.addEventListener("sessionstart",An),mt.addEventListener("sessionend",bl),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(et===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera($),$=mt.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,$,P),E=ye.get(D,U.length),E.init($),U.push(E),bt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N.setFromProjectionMatrix(bt),gt=this.localClippingEnabled,j=Rt.init(this.clippingPlanes,gt),M=Ft.get(D,I.length),M.init(),I.push(M),mt.enabled===!0&&mt.isPresenting===!0){const Ct=w.xr.getDepthSensingMesh();Ct!==null&&yo(Ct,$,-1/0,w.sortObjects)}yo(D,$,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(Mt,Et),st=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,st&&ne.addToRenderList(M,D),this.info.render.frame++,j===!0&&Rt.beginShadows();const ct=E.state.shadowsArray;Xt.render(ct,D,$),j===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=M.opaque,tt=M.transmissive;if(E.setupLights(),$.isArrayCamera){const Ct=$.cameras;if(tt.length>0)for(let Bt=0,jt=Ct.length;Bt<jt;Bt++){const Zt=Ct[Bt];gr(ft,tt,D,Zt)}st&&ne.render(D);for(let Bt=0,jt=Ct.length;Bt<jt;Bt++){const Zt=Ct[Bt];mr(M,D,Zt,Zt.viewport)}}else tt.length>0&&gr(ft,tt,D,$),st&&ne.render(D),mr(M,D,$);P!==null&&(F.updateMultisampleRenderTarget(P),F.updateRenderTargetMipmap(P)),D.isScene===!0&&D.onAfterRender(w,D,$),Be.resetDefaultState(),A=-1,T=null,U.pop(),U.length>0?(E=U[U.length-1],j===!0&&Rt.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?M=I[I.length-1]:M=null};function yo(D,$,ct,ft){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)E.pushLight(D),D.castShadow&&E.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||N.intersectsSprite(D)){ft&&nt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(bt);const Bt=yt.update(D),jt=D.material;jt.visible&&M.push(D,Bt,jt,ct,nt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||N.intersectsObject(D))){const Bt=yt.update(D),jt=D.material;if(ft&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),nt.copy(D.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),nt.copy(Bt.boundingSphere.center)),nt.applyMatrix4(D.matrixWorld).applyMatrix4(bt)),Array.isArray(jt)){const Zt=Bt.groups;for(let ee=0,Qt=Zt.length;ee<Qt;ee++){const Ht=Zt[ee],me=jt[Ht.materialIndex];me&&me.visible&&M.push(D,Bt,me,ct,nt.z,Ht)}}else jt.visible&&M.push(D,Bt,jt,ct,nt.z,null)}}const Ct=D.children;for(let Bt=0,jt=Ct.length;Bt<jt;Bt++)yo(Ct[Bt],$,ct,ft)}function mr(D,$,ct,ft){const tt=D.opaque,Ct=D.transmissive,Bt=D.transparent;E.setupLightsView(ct),j===!0&&Rt.setGlobalState(w.clippingPlanes,ct),ft&&At.viewport(z.copy(ft)),tt.length>0&&Ji(tt,$,ct),Ct.length>0&&Ji(Ct,$,ct),Bt.length>0&&Ji(Bt,$,ct),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function gr(D,$,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;E.state.transmissionRenderTarget[ft.id]===void 0&&(E.state.transmissionRenderTarget[ft.id]=new Qr(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Sl:ba,minFilter:jr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const Ct=E.state.transmissionRenderTarget[ft.id],Bt=ft.viewport||z;Ct.setSize(Bt.z,Bt.w);const jt=w.getRenderTarget();w.setRenderTarget(Ct),w.getClearColor(it),pt=w.getClearAlpha(),pt<1&&w.setClearColor(16777215,.5),w.clear(),st&&ne.render(ct);const Zt=w.toneMapping;w.toneMapping=hr;const ee=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),E.setupLightsView(ft),j===!0&&Rt.setGlobalState(w.clippingPlanes,ft),Ji(D,ct,ft),F.updateMultisampleRenderTarget(Ct),F.updateRenderTargetMipmap(Ct),re.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ht=0,me=$.length;Ht<me;Ht++){const Oe=$[Ht],ke=Oe.object,Rn=Oe.geometry,we=Oe.material,Wt=Oe.group;if(we.side===Ea&&ke.layers.test(ft.layers)){const Hn=we.side;we.side=jn,we.needsUpdate=!0,Pi(ke,ct,ft,Rn,we,Wt),we.side=Hn,we.needsUpdate=!0,Qt=!0}}Qt===!0&&(F.updateMultisampleRenderTarget(Ct),F.updateRenderTargetMipmap(Ct))}w.setRenderTarget(jt),w.setClearColor(it,pt),ee!==void 0&&(ft.viewport=ee),w.toneMapping=Zt}function Ji(D,$,ct){const ft=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Ct=D.length;tt<Ct;tt++){const Bt=D[tt],jt=Bt.object,Zt=Bt.geometry,ee=ft===null?Bt.material:ft,Qt=Bt.group;jt.layers.test(ct.layers)&&Pi(jt,$,ct,Zt,ee,Qt)}}function Pi(D,$,ct,ft,tt,Ct){D.onBeforeRender(w,$,ct,ft,tt,Ct),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(w,$,ct,ft,D,Ct),tt.transparent===!0&&tt.side===Ea&&tt.forceSinglePass===!1?(tt.side=jn,tt.needsUpdate=!0,w.renderBufferDirect(ct,$,ft,tt,D,Ct),tt.side=dr,tt.needsUpdate=!0,w.renderBufferDirect(ct,$,ft,tt,D,Ct),tt.side=Ea):w.renderBufferDirect(ct,$,ft,tt,D,Ct),D.onAfterRender(w,$,ct,ft,tt,Ct)}function $i(D,$,ct){$.isScene!==!0&&($=k);const ft=te.get(D),tt=E.state.lights,Ct=E.state.shadowsArray,Bt=tt.state.version,jt=Kt.getParameters(D,tt.state,Ct,$,ct),Zt=Kt.getProgramCacheKey(jt);let ee=ft.programs;ft.environment=D.isMeshStandardMaterial?$.environment:null,ft.fog=$.fog,ft.envMap=(D.isMeshStandardMaterial?ot:C).get(D.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,ee===void 0&&(D.addEventListener("dispose",le),ee=new Map,ft.programs=ee);let Qt=ee.get(Zt);if(Qt!==void 0){if(ft.currentProgram===Qt&&ft.lightsStateVersion===Bt)return Eo(D,jt),Qt}else jt.uniforms=Kt.getUniforms(D),D.onBeforeCompile(jt,w),Qt=Kt.acquireProgram(jt,Zt),ee.set(Zt,Qt),ft.uniforms=jt.uniforms;const Ht=ft.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ht.clippingPlanes=Rt.uniform),Eo(D,jt),ft.needsLights=So(D),ft.lightsStateVersion=Bt,ft.needsLights&&(Ht.ambientLightColor.value=tt.state.ambient,Ht.lightProbe.value=tt.state.probe,Ht.directionalLights.value=tt.state.directional,Ht.directionalLightShadows.value=tt.state.directionalShadow,Ht.spotLights.value=tt.state.spot,Ht.spotLightShadows.value=tt.state.spotShadow,Ht.rectAreaLights.value=tt.state.rectArea,Ht.ltc_1.value=tt.state.rectAreaLTC1,Ht.ltc_2.value=tt.state.rectAreaLTC2,Ht.pointLights.value=tt.state.point,Ht.pointLightShadows.value=tt.state.pointShadow,Ht.hemisphereLights.value=tt.state.hemi,Ht.directionalShadowMap.value=tt.state.directionalShadowMap,Ht.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ht.spotShadowMap.value=tt.state.spotShadowMap,Ht.spotLightMatrix.value=tt.state.spotLightMatrix,Ht.spotLightMap.value=tt.state.spotLightMap,Ht.pointShadowMap.value=tt.state.pointShadowMap,Ht.pointShadowMatrix.value=tt.state.pointShadowMatrix),ft.currentProgram=Qt,ft.uniformsList=null,Qt}function Ra(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=Tc.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Eo(D,$){const ct=te.get(D);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function Oc(D,$,ct,ft,tt){$.isScene!==!0&&($=k),F.resetTextureUnits();const Ct=$.fog,Bt=ft.isMeshStandardMaterial?$.environment:null,jt=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:go,Zt=(ft.isMeshStandardMaterial?ot:C).get(ft.envMap||Bt),ee=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Qt=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Ht=!!ct.morphAttributes.position,me=!!ct.morphAttributes.normal,Oe=!!ct.morphAttributes.color;let ke=hr;ft.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ke=w.toneMapping);const Rn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,we=Rn!==void 0?Rn.length:0,Wt=te.get(ft),Hn=E.state.lights;if(j===!0&&(gt===!0||D!==T)){const Un=D===T&&ft.id===A;Rt.setState(ft,D,Un)}let Ae=!1;ft.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Hn.state.version||Wt.outputColorSpace!==jt||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==Zt||ft.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Rt.numPlanes||Wt.numIntersection!==Rt.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==Qt||Wt.morphTargets!==Ht||Wt.morphNormals!==me||Wt.morphColors!==Oe||Wt.toneMapping!==ke||Wt.morphTargetsCount!==we)&&(Ae=!0):(Ae=!0,Wt.__version=ft.version);let ln=Wt.currentProgram;Ae===!0&&(ln=$i(ft,$,tt));let Kn=!1,un=!1,ci=!1;const ue=ln.getUniforms(),Qn=Wt.uniforms;if(At.useProgram(ln.program)&&(Kn=!0,un=!0,ci=!0),ft.id!==A&&(A=ft.id,un=!0),Kn||T!==D){At.buffers.depth.getReversed()?(dt.copy(D.projectionMatrix),HT(dt),GT(dt),ue.setValue(q,"projectionMatrix",dt)):ue.setValue(q,"projectionMatrix",D.projectionMatrix),ue.setValue(q,"viewMatrix",D.matrixWorldInverse);const Cn=ue.map.cameraPosition;Cn!==void 0&&Cn.setValue(q,wt.setFromMatrixPosition(D.matrixWorld)),Ut.logarithmicDepthBuffer&&ue.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&ue.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),T!==D&&(T=D,un=!0,ci=!0)}if(tt.isSkinnedMesh){ue.setOptional(q,tt,"bindMatrix"),ue.setOptional(q,tt,"bindMatrixInverse");const Un=tt.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),ue.setValue(q,"boneTexture",Un.boneTexture,F))}tt.isBatchedMesh&&(ue.setOptional(q,tt,"batchingTexture"),ue.setValue(q,"batchingTexture",tt._matricesTexture,F),ue.setOptional(q,tt,"batchingIdTexture"),ue.setValue(q,"batchingIdTexture",tt._indirectTexture,F),ue.setOptional(q,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ue.setValue(q,"batchingColorTexture",tt._colorsTexture,F));const Ca=ct.morphAttributes;if((Ca.position!==void 0||Ca.normal!==void 0||Ca.color!==void 0)&&ae.update(tt,ct,ln),(un||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,ue.setValue(q,"receiveShadow",tt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Qn.envMap.value=Zt,Qn.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&$.environment!==null&&(Qn.envMapIntensity.value=$.environmentIntensity),un&&(ue.setValue(q,"toneMappingExposure",w.toneMappingExposure),Wt.needsLights&&Al(Qn,ci),Ct&&ft.fog===!0&&Pt.refreshFogUniforms(Qn,Ct),Pt.refreshMaterialUniforms(Qn,ft,J,ht,E.state.transmissionRenderTarget[D.id]),Tc.upload(q,Ra(Wt),Qn,F)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Tc.upload(q,Ra(Wt),Qn,F),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&ue.setValue(q,"center",tt.center),ue.setValue(q,"modelViewMatrix",tt.modelViewMatrix),ue.setValue(q,"normalMatrix",tt.normalMatrix),ue.setValue(q,"modelMatrix",tt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const Un=ft.uniformsGroups;for(let Cn=0,Ln=Un.length;Cn<Ln;Cn++){const Rl=Un[Cn];Y.update(Rl,ln),Y.bind(Rl,ln)}}return ln}function Al(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function So(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(D,$,ct){te.get(D.texture).__webglTexture=$,te.get(D.depthTexture).__webglTexture=ct;const ft=te.get(D);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=ct===void 0,ft.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,$){const ct=te.get(D);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(D,$=0,ct=0){P=D,B=$,O=ct;let ft=!0,tt=null,Ct=!1,Bt=!1;if(D){const Zt=te.get(D);if(Zt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(q.FRAMEBUFFER,null),ft=!1;else if(Zt.__webglFramebuffer===void 0)F.setupRenderTarget(D);else if(Zt.__hasExternalTextures)F.rebindTextures(D,te.get(D.texture).__webglTexture,te.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ht=D.depthTexture;if(Zt.__boundDepthTexture!==Ht){if(Ht!==null&&te.has(Ht)&&(D.width!==Ht.image.width||D.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(D)}}const ee=D.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Bt=!0);const Qt=te.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qt[$])?tt=Qt[$][ct]:tt=Qt[$],Ct=!0):D.samples>0&&F.useMultisampledRTT(D)===!1?tt=te.get(D).__webglMultisampledFramebuffer:Array.isArray(Qt)?tt=Qt[ct]:tt=Qt,z.copy(D.viewport),W.copy(D.scissor),G=D.scissorTest}else z.copy(Lt).multiplyScalar(J).floor(),W.copy(Jt).multiplyScalar(J).floor(),G=oe;if(At.bindFramebuffer(q.FRAMEBUFFER,tt)&&ft&&At.drawBuffers(D,tt),At.viewport(z),At.scissor(W),At.setScissorTest(G),Ct){const Zt=te.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Zt.__webglTexture,ct)}else if(Bt){const Zt=te.get(D.texture),ee=$||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Zt.__webglTexture,ct||0,ee)}A=-1},this.readRenderTargetPixels=function(D,$,ct,ft,tt,Ct,Bt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Bt!==void 0&&(jt=jt[Bt]),jt){At.bindFramebuffer(q.FRAMEBUFFER,jt);try{const Zt=D.texture,ee=Zt.format,Qt=Zt.type;if(!Ut.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ft&&ct>=0&&ct<=D.height-tt&&q.readPixels($,ct,ft,tt,ce.convert(ee),ce.convert(Qt),Ct)}finally{const Zt=P!==null?te.get(P).__webglFramebuffer:null;At.bindFramebuffer(q.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(D,$,ct,ft,tt,Ct,Bt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Bt!==void 0&&(jt=jt[Bt]),jt){const Zt=D.texture,ee=Zt.format,Qt=Zt.type;if(!Ut.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=D.width-ft&&ct>=0&&ct<=D.height-tt){At.bindFramebuffer(q.FRAMEBUFFER,jt);const Ht=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ht),q.bufferData(q.PIXEL_PACK_BUFFER,Ct.byteLength,q.STREAM_READ),q.readPixels($,ct,ft,tt,ce.convert(ee),ce.convert(Qt),0);const me=P!==null?te.get(P).__webglFramebuffer:null;At.bindFramebuffer(q.FRAMEBUFFER,me);const Oe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await FT(q,Oe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ht),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ct),q.deleteBuffer(Ht),q.deleteSync(Oe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,$=null,ct=0){D.isTexture!==!0&&(_l("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,D=arguments[1]);const ft=Math.pow(2,-ct),tt=Math.floor(D.image.width*ft),Ct=Math.floor(D.image.height*ft),Bt=$!==null?$.x:0,jt=$!==null?$.y:0;F.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,ct,0,0,Bt,jt,tt,Ct),At.unbindTexture()},this.copyTextureToTexture=function(D,$,ct=null,ft=null,tt=0){D.isTexture!==!0&&(_l("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,D=arguments[1],$=arguments[2],tt=arguments[3]||0,ct=null);let Ct,Bt,jt,Zt,ee,Qt,Ht,me,Oe;const ke=D.isCompressedTexture?D.mipmaps[tt]:D.image;ct!==null?(Ct=ct.max.x-ct.min.x,Bt=ct.max.y-ct.min.y,jt=ct.isBox3?ct.max.z-ct.min.z:1,Zt=ct.min.x,ee=ct.min.y,Qt=ct.isBox3?ct.min.z:0):(Ct=ke.width,Bt=ke.height,jt=ke.depth||1,Zt=0,ee=0,Qt=0),ft!==null?(Ht=ft.x,me=ft.y,Oe=ft.z):(Ht=0,me=0,Oe=0);const Rn=ce.convert($.format),we=ce.convert($.type);let Wt;$.isData3DTexture?(F.setTexture3D($,0),Wt=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(F.setTexture2DArray($,0),Wt=q.TEXTURE_2D_ARRAY):(F.setTexture2D($,0),Wt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);const Hn=q.getParameter(q.UNPACK_ROW_LENGTH),Ae=q.getParameter(q.UNPACK_IMAGE_HEIGHT),ln=q.getParameter(q.UNPACK_SKIP_PIXELS),Kn=q.getParameter(q.UNPACK_SKIP_ROWS),un=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,ke.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ke.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Zt),q.pixelStorei(q.UNPACK_SKIP_ROWS,ee),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qt);const ci=D.isDataArrayTexture||D.isData3DTexture,ue=$.isDataArrayTexture||$.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const Qn=te.get(D),Ca=te.get($),Un=te.get(Qn.__renderTarget),Cn=te.get(Ca.__renderTarget);At.bindFramebuffer(q.READ_FRAMEBUFFER,Un.__webglFramebuffer),At.bindFramebuffer(q.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let Ln=0;Ln<jt;Ln++)ci&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(D).__webglTexture,tt,Qt+Ln),D.isDepthTexture?(ue&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get($).__webglTexture,tt,Oe+Ln),q.blitFramebuffer(Zt,ee,Ct,Bt,Ht,me,Ct,Bt,q.DEPTH_BUFFER_BIT,q.NEAREST)):ue?q.copyTexSubImage3D(Wt,tt,Ht,me,Oe+Ln,Zt,ee,Ct,Bt):q.copyTexSubImage2D(Wt,tt,Ht,me,Oe+Ln,Zt,ee,Ct,Bt);At.bindFramebuffer(q.READ_FRAMEBUFFER,null),At.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ue?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(Wt,tt,Ht,me,Oe,Ct,Bt,jt,Rn,we,ke.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(Wt,tt,Ht,me,Oe,Ct,Bt,jt,Rn,ke.data):q.texSubImage3D(Wt,tt,Ht,me,Oe,Ct,Bt,jt,Rn,we,ke):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,tt,Ht,me,Ct,Bt,Rn,we,ke.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,tt,Ht,me,ke.width,ke.height,Rn,ke.data):q.texSubImage2D(q.TEXTURE_2D,tt,Ht,me,Ct,Bt,Rn,we,ke);q.pixelStorei(q.UNPACK_ROW_LENGTH,Hn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ae),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ln),q.pixelStorei(q.UNPACK_SKIP_ROWS,Kn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,un),tt===0&&$.generateMipmaps&&q.generateMipmap(Wt),At.unbindTexture()},this.copyTextureToTexture3D=function(D,$,ct=null,ft=null,tt=0){return D.isTexture!==!0&&(_l("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ft=arguments[1]||null,D=arguments[2],$=arguments[3],tt=arguments[4]||0),_l('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,$,ct,ft,tt)},this.initRenderTarget=function(D){te.get(D).__webglFramebuffer===void 0&&F.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?F.setTextureCube(D,0):D.isData3DTexture?F.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?F.setTexture2DArray(D,0):F.setTexture2D(D,0),At.unbindTexture()},this.resetState=function(){B=0,O=0,P=null,At.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ma}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=De._getDrawingBufferColorSpace(e),i.unpackColorSpace=De._getUnpackColorSpace()}}class JC extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Aa,this.environmentIntensity=1,this.environmentRotation=new Aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ny=new en;class $C{constructor(e,i,r=0,l=1/0){this.ray=new hm(e,i),this.near=r,this.far=l,this.camera=null,this.layers=new dm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Ny.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ny),this}intersectObject(e,i=!0,r=[]){return tm(e,this,r,i),r.sort(Uy),r}intersectObjects(e,i=!0,r=[]){for(let l=0,c=e.length;l<c;l++)tm(e[l],this,r,i);return r.sort(Uy),r}}function Uy(o,e){return o.distance-e.distance}function tm(o,e,i,r){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&r===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)tm(c[h],e,i,!0)}}class Ly{constructor(e=1,i=0,r=0){return this.radius=e,this.phi=i,this.theta=r,this}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Fn(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class t2 extends $r{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:am}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=am);const Oy={type:"change"},mm={type:"start"},YE={type:"end"},mc=new hm,Py=new lr,e2=Math.cos(70*IT.DEG2RAD),fn=new ut,Wn=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hd=1e-6;class n2 extends t2{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new ut,this.cursor=new ut,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ro.ROTATE,MIDDLE:ro.DOLLY,RIGHT:ro.PAN},this.touches={ONE:io.ROTATE,TWO:io.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ut,this._lastQuaternion=new Jr,this._lastTargetPosition=new ut,this._quat=new Jr().setFromUnitVectors(e.up,new ut(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ly,this._sphericalDelta=new Ly,this._scale=1,this._panOffset=new ut,this._rotateStart=new _e,this._rotateEnd=new _e,this._rotateDelta=new _e,this._panStart=new _e,this._panEnd=new _e,this._panDelta=new _e,this._dollyStart=new _e,this._dollyEnd=new _e,this._dollyDelta=new _e,this._dollyDirection=new ut,this._mouse=new _e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=a2.bind(this),this._onPointerDown=i2.bind(this),this._onPointerUp=r2.bind(this),this._onContextMenu=h2.bind(this),this._onMouseWheel=l2.bind(this),this._onKeyDown=u2.bind(this),this._onTouchStart=c2.bind(this),this._onTouchMove=f2.bind(this),this._onMouseDown=s2.bind(this),this._onMouseMove=o2.bind(this),this._interceptControlDown=d2.bind(this),this._interceptControlUp=p2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Oy),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;fn.copy(i).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=Wn:r>Math.PI&&(r-=Wn),l<-Math.PI?l+=Wn:l>Math.PI&&(l-=Wn),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),i.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=fn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const d=new ut(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new ut(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(mc.origin.copy(this.object.position),mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mc.direction))<e2?this.object.lookAt(this.target):(Py.setFromNormalAndCoplanarPoint(this.object.up,this.target),mc.intersectPlane(Py,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Hd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hd||this._lastTargetPosition.distanceToSquared(this.target)>Hd?(this.dispatchEvent(Oy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wn/60*this.autoRotateSpeed*e:Wn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){fn.setFromMatrixColumn(i,0),fn.multiplyScalar(-e),this._panOffset.add(fn)}_panUp(e,i){this.screenSpacePanning===!0?fn.setFromMatrixColumn(i,1):(fn.setFromMatrixColumn(i,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(e),this._panOffset.add(fn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;fn.copy(l).sub(this.target);let c=fn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/r.clientHeight,this.object.matrix),this._panUp(2*i*c/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,c=i-r.top,h=r.width,d=r.height;this._mouse.x=l/h*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,c=Math.sqrt(r*r+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),c=.5*(e.pageY+r.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,c=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new _e,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function i2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function a2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function r2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(YE),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function s2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ro.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case ro.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case ro.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(mm)}function o2(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function l2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(mm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(YE))}function u2(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function c2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case io.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case io.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case io.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case io.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(mm)}function f2(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function h2(o){this.enabled!==!1&&o.preventDefault()}function d2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function p2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ta=["U","R","F","D","L","B"],m2={"#ffffff":"U","#ff0000":"R","#44ee00":"F","#f4f400":"D","#ff8000":"L","#2266ff":"B"},em=()=>Object.fromEntries(Ta.map(o=>[o,Array(9).fill(o)]));let Gd;async function WE(){return Gd||(Gd=(async()=>{const o=zx["3x3x3"],[e,i]=await Promise.all([o.kpuzzle(),o.pg()]),r=i.get3d().stickers.filter(l=>!l.isDup).map(l=>{const c=m2[l.color.toLowerCase()];if(!c)throw new Error("Unrecognized cube face color.");const h=[0,0,0];for(let x=0;x<l.coords.length;x+=3)for(let R=0;R<3;R++)h[R]+=l.coords[x+R]/(l.coords.length/3);const[d,p,m]=h,v={U:[d,m],R:[-m,-p],F:[d,-p],D:[d,-m],L:[m,-p],B:[-d,-p]},[g,y]=v[c],S=(y<-.1?0:y>.1?2:1)*3+(g<-.1?0:g>.1?2:1);return{face:c,index:S,orbit:l.orbit,ord:l.ord,ori:l.ori}});return{kpuzzle:e,stickers:r}})()),Gd}const zy=o=>{let e=0;for(let i=0;i<o.length;i++)for(let r=i+1;r<o.length;r++)o[i]>o[r]&&e++;return e%2};async function jE(o){const{kpuzzle:e,stickers:i}=await WE(),r=Object.fromEntries(Ta.map(c=>[c,0]));for(const c of Ta){if(!Array.isArray(o[c])||o[c].length!==9||o[c][4]!==c)throw new Error("The center of each face must remain fixed.");for(const h of o[c]){if(!(h in r))throw new Error("Fill in all stickers.");r[h]++}}if(Ta.some(c=>r[c]!==9))throw new Error("Each color must appear exactly nine times.");const l=structuredClone(e.defaultPattern().patternData);for(const[c,h,d]of[["EDGES",12,2],["CORNERS",8,3]]){const p=i.filter(g=>g.orbit===c),m=[],v=[];for(let g=0;g<h;g++){const y=p.filter(x=>x.ord===g);let S;for(let x=0;x<h;x++)for(let R=0;R<d;R++)if(y.every(E=>{const I=p.find(U=>U.ord===x&&U.ori===(E.ori+d-R)%d);return I&&o[E.face][E.index]===I.face})){if(S)throw new Error("Some pieces have repeated or ambiguous colors.");S={piece:x,twist:R}}if(!S)throw new Error("Some stickers form an impossible edge or corner.");m.push(S.piece),v.push(S.twist)}if(new Set(m).size!==h)throw new Error("The same edge or corner appears more than once.");if(v.reduce((g,y)=>g+y,0)%d!==0)throw new Error("A piece appears to be twisted or flipped incorrectly.");l[c]={pieces:m,orientation:v}}if(zy(l.EDGES.pieces)!==zy(l.CORNERS.pieces))throw new Error("The arrangement has an impossible piece swap.");return new Px(e,l)}async function g2(o){const e=await jE(o);return(await pE(e)).invert().toString()}async function Xr(o){const{stickers:e}=await WE(),i=em();for(const r of e){if(r.orbit==="CENTERS")continue;const l=o.patternData[r.orbit],c=r.orbit==="EDGES"?2:3,h=l.pieces[r.ord],d=l.orientation[r.ord],p=e.find(m=>m.orbit===r.orbit&&m.ord===h&&m.ori===(r.ori+c-d)%c);i[r.face][r.index]=p.face}return i}var no={},Vd,Iy;function _2(){return Iy||(Iy=1,Vd=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Vd}var kd={},or={},By;function es(){if(By)return or;By=1;let o;const e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return or.getSymbolSize=function(r){if(!r)throw new Error('"version" cannot be null or undefined');if(r<1||r>40)throw new Error('"version" should be in range from 1 to 40');return r*4+17},or.getSymbolTotalCodewords=function(r){return e[r]},or.getBCHDigit=function(i){let r=0;for(;i!==0;)r++,i>>>=1;return r},or.setToSJISFunction=function(r){if(typeof r!="function")throw new Error('"toSJISFunc" is not a valid function.');o=r},or.isKanjiModeEnabled=function(){return typeof o<"u"},or.toSJIS=function(r){return o(r)},or}var Xd={},Fy;function gm(){return Fy||(Fy=1,(function(o){o.L={bit:1},o.M={bit:0},o.Q={bit:3},o.H={bit:2};function e(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"l":case"low":return o.L;case"m":case"medium":return o.M;case"q":case"quartile":return o.Q;case"h":case"high":return o.H;default:throw new Error("Unknown EC Level: "+i)}}o.isValid=function(r){return r&&typeof r.bit<"u"&&r.bit>=0&&r.bit<4},o.from=function(r,l){if(o.isValid(r))return r;try{return e(r)}catch{return l}}})(Xd)),Xd}var qd,Hy;function v2(){if(Hy)return qd;Hy=1;function o(){this.buffer=[],this.length=0}return o.prototype={get:function(e){const i=Math.floor(e/8);return(this.buffer[i]>>>7-e%8&1)===1},put:function(e,i){for(let r=0;r<i;r++)this.putBit((e>>>i-r-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const i=Math.floor(this.length/8);this.buffer.length<=i&&this.buffer.push(0),e&&(this.buffer[i]|=128>>>this.length%8),this.length++}},qd=o,qd}var Yd,Gy;function y2(){if(Gy)return Yd;Gy=1;function o(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}return o.prototype.set=function(e,i,r,l){const c=e*this.size+i;this.data[c]=r,l&&(this.reservedBit[c]=!0)},o.prototype.get=function(e,i){return this.data[e*this.size+i]},o.prototype.xor=function(e,i,r){this.data[e*this.size+i]^=r},o.prototype.isReserved=function(e,i){return this.reservedBit[e*this.size+i]},Yd=o,Yd}var Wd={},Vy;function E2(){return Vy||(Vy=1,(function(o){const e=es().getSymbolSize;o.getRowColCoords=function(r){if(r===1)return[];const l=Math.floor(r/7)+2,c=e(r),h=c===145?26:Math.ceil((c-13)/(2*l-2))*2,d=[c-7];for(let p=1;p<l-1;p++)d[p]=d[p-1]-h;return d.push(6),d.reverse()},o.getPositions=function(r){const l=[],c=o.getRowColCoords(r),h=c.length;for(let d=0;d<h;d++)for(let p=0;p<h;p++)d===0&&p===0||d===0&&p===h-1||d===h-1&&p===0||l.push([c[d],c[p]]);return l}})(Wd)),Wd}var jd={},ky;function S2(){if(ky)return jd;ky=1;const o=es().getSymbolSize,e=7;return jd.getPositions=function(r){const l=o(r);return[[0,0],[l-e,0],[0,l-e]]},jd}var Zd={},Xy;function M2(){return Xy||(Xy=1,(function(o){o.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};o.isValid=function(l){return l!=null&&l!==""&&!isNaN(l)&&l>=0&&l<=7},o.from=function(l){return o.isValid(l)?parseInt(l,10):void 0},o.getPenaltyN1=function(l){const c=l.size;let h=0,d=0,p=0,m=null,v=null;for(let g=0;g<c;g++){d=p=0,m=v=null;for(let y=0;y<c;y++){let S=l.get(g,y);S===m?d++:(d>=5&&(h+=e.N1+(d-5)),m=S,d=1),S=l.get(y,g),S===v?p++:(p>=5&&(h+=e.N1+(p-5)),v=S,p=1)}d>=5&&(h+=e.N1+(d-5)),p>=5&&(h+=e.N1+(p-5))}return h},o.getPenaltyN2=function(l){const c=l.size;let h=0;for(let d=0;d<c-1;d++)for(let p=0;p<c-1;p++){const m=l.get(d,p)+l.get(d,p+1)+l.get(d+1,p)+l.get(d+1,p+1);(m===4||m===0)&&h++}return h*e.N2},o.getPenaltyN3=function(l){const c=l.size;let h=0,d=0,p=0;for(let m=0;m<c;m++){d=p=0;for(let v=0;v<c;v++)d=d<<1&2047|l.get(m,v),v>=10&&(d===1488||d===93)&&h++,p=p<<1&2047|l.get(v,m),v>=10&&(p===1488||p===93)&&h++}return h*e.N3},o.getPenaltyN4=function(l){let c=0;const h=l.data.length;for(let p=0;p<h;p++)c+=l.data[p];return Math.abs(Math.ceil(c*100/h/5)-10)*e.N4};function i(r,l,c){switch(r){case o.Patterns.PATTERN000:return(l+c)%2===0;case o.Patterns.PATTERN001:return l%2===0;case o.Patterns.PATTERN010:return c%3===0;case o.Patterns.PATTERN011:return(l+c)%3===0;case o.Patterns.PATTERN100:return(Math.floor(l/2)+Math.floor(c/3))%2===0;case o.Patterns.PATTERN101:return l*c%2+l*c%3===0;case o.Patterns.PATTERN110:return(l*c%2+l*c%3)%2===0;case o.Patterns.PATTERN111:return(l*c%3+(l+c)%2)%2===0;default:throw new Error("bad maskPattern:"+r)}}o.applyMask=function(l,c){const h=c.size;for(let d=0;d<h;d++)for(let p=0;p<h;p++)c.isReserved(p,d)||c.xor(p,d,i(l,p,d))},o.getBestMask=function(l,c){const h=Object.keys(o.Patterns).length;let d=0,p=1/0;for(let m=0;m<h;m++){c(m),o.applyMask(m,l);const v=o.getPenaltyN1(l)+o.getPenaltyN2(l)+o.getPenaltyN3(l)+o.getPenaltyN4(l);o.applyMask(m,l),v<p&&(p=v,d=m)}return d}})(Zd)),Zd}var gc={},qy;function ZE(){if(qy)return gc;qy=1;const o=gm(),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],i=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return gc.getBlocksCount=function(l,c){switch(c){case o.L:return e[(l-1)*4+0];case o.M:return e[(l-1)*4+1];case o.Q:return e[(l-1)*4+2];case o.H:return e[(l-1)*4+3];default:return}},gc.getTotalCodewordsCount=function(l,c){switch(c){case o.L:return i[(l-1)*4+0];case o.M:return i[(l-1)*4+1];case o.Q:return i[(l-1)*4+2];case o.H:return i[(l-1)*4+3];default:return}},gc}var Kd={},gl={},Yy;function x2(){if(Yy)return gl;Yy=1;const o=new Uint8Array(512),e=new Uint8Array(256);return(function(){let r=1;for(let l=0;l<255;l++)o[l]=r,e[r]=l,r<<=1,r&256&&(r^=285);for(let l=255;l<512;l++)o[l]=o[l-255]})(),gl.log=function(r){if(r<1)throw new Error("log("+r+")");return e[r]},gl.exp=function(r){return o[r]},gl.mul=function(r,l){return r===0||l===0?0:o[e[r]+e[l]]},gl}var Wy;function T2(){return Wy||(Wy=1,(function(o){const e=x2();o.mul=function(r,l){const c=new Uint8Array(r.length+l.length-1);for(let h=0;h<r.length;h++)for(let d=0;d<l.length;d++)c[h+d]^=e.mul(r[h],l[d]);return c},o.mod=function(r,l){let c=new Uint8Array(r);for(;c.length-l.length>=0;){const h=c[0];for(let p=0;p<l.length;p++)c[p]^=e.mul(l[p],h);let d=0;for(;d<c.length&&c[d]===0;)d++;c=c.slice(d)}return c},o.generateECPolynomial=function(r){let l=new Uint8Array([1]);for(let c=0;c<r;c++)l=o.mul(l,new Uint8Array([1,e.exp(c)]));return l}})(Kd)),Kd}var Qd,jy;function b2(){if(jy)return Qd;jy=1;const o=T2();function e(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}return e.prototype.initialize=function(r){this.degree=r,this.genPoly=o.generateECPolynomial(this.degree)},e.prototype.encode=function(r){if(!this.genPoly)throw new Error("Encoder not initialized");const l=new Uint8Array(r.length+this.degree);l.set(r);const c=o.mod(l,this.genPoly),h=this.degree-c.length;if(h>0){const d=new Uint8Array(this.degree);return d.set(c,h),d}return c},Qd=e,Qd}var Jd={},$d={},tp={},Zy;function KE(){return Zy||(Zy=1,tp.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}),tp}var Wi={},Ky;function QE(){if(Ky)return Wi;Ky=1;const o="[0-9]+",e="[A-Z $%*+\\-./:]+";let i="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";i=i.replace(/u/g,"\\u");const r="(?:(?![A-Z0-9 $%*+\\-./:]|"+i+`)(?:.|[\r
]))+`;Wi.KANJI=new RegExp(i,"g"),Wi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),Wi.BYTE=new RegExp(r,"g"),Wi.NUMERIC=new RegExp(o,"g"),Wi.ALPHANUMERIC=new RegExp(e,"g");const l=new RegExp("^"+i+"$"),c=new RegExp("^"+o+"$"),h=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return Wi.testKanji=function(p){return l.test(p)},Wi.testNumeric=function(p){return c.test(p)},Wi.testAlphanumeric=function(p){return h.test(p)},Wi}var Qy;function ns(){return Qy||(Qy=1,(function(o){const e=KE(),i=QE();o.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},o.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},o.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},o.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},o.MIXED={bit:-1},o.getCharCountIndicator=function(c,h){if(!c.ccBits)throw new Error("Invalid mode: "+c);if(!e.isValid(h))throw new Error("Invalid version: "+h);return h>=1&&h<10?c.ccBits[0]:h<27?c.ccBits[1]:c.ccBits[2]},o.getBestModeForData=function(c){return i.testNumeric(c)?o.NUMERIC:i.testAlphanumeric(c)?o.ALPHANUMERIC:i.testKanji(c)?o.KANJI:o.BYTE},o.toString=function(c){if(c&&c.id)return c.id;throw new Error("Invalid mode")},o.isValid=function(c){return c&&c.bit&&c.ccBits};function r(l){if(typeof l!="string")throw new Error("Param is not a string");switch(l.toLowerCase()){case"numeric":return o.NUMERIC;case"alphanumeric":return o.ALPHANUMERIC;case"kanji":return o.KANJI;case"byte":return o.BYTE;default:throw new Error("Unknown mode: "+l)}}o.from=function(c,h){if(o.isValid(c))return c;try{return r(c)}catch{return h}}})($d)),$d}var Jy;function A2(){return Jy||(Jy=1,(function(o){const e=es(),i=ZE(),r=gm(),l=ns(),c=KE(),h=7973,d=e.getBCHDigit(h);function p(y,S,x){for(let R=1;R<=40;R++)if(S<=o.getCapacity(R,x,y))return R}function m(y,S){return l.getCharCountIndicator(y,S)+4}function v(y,S){let x=0;return y.forEach(function(R){const M=m(R.mode,S);x+=M+R.getBitsLength()}),x}function g(y,S){for(let x=1;x<=40;x++)if(v(y,x)<=o.getCapacity(x,S,l.MIXED))return x}o.from=function(S,x){return c.isValid(S)?parseInt(S,10):x},o.getCapacity=function(S,x,R){if(!c.isValid(S))throw new Error("Invalid QR Code version");typeof R>"u"&&(R=l.BYTE);const M=e.getSymbolTotalCodewords(S),E=i.getTotalCodewordsCount(S,x),I=(M-E)*8;if(R===l.MIXED)return I;const U=I-m(R,S);switch(R){case l.NUMERIC:return Math.floor(U/10*3);case l.ALPHANUMERIC:return Math.floor(U/11*2);case l.KANJI:return Math.floor(U/13);case l.BYTE:default:return Math.floor(U/8)}},o.getBestVersionForData=function(S,x){let R;const M=r.from(x,r.M);if(Array.isArray(S)){if(S.length>1)return g(S,M);if(S.length===0)return 1;R=S[0]}else R=S;return p(R.mode,R.getLength(),M)},o.getEncodedBits=function(S){if(!c.isValid(S)||S<7)throw new Error("Invalid QR Code version");let x=S<<12;for(;e.getBCHDigit(x)-d>=0;)x^=h<<e.getBCHDigit(x)-d;return S<<12|x}})(Jd)),Jd}var ep={},$y;function R2(){if($y)return ep;$y=1;const o=es(),e=1335,i=21522,r=o.getBCHDigit(e);return ep.getEncodedBits=function(c,h){const d=c.bit<<3|h;let p=d<<10;for(;o.getBCHDigit(p)-r>=0;)p^=e<<o.getBCHDigit(p)-r;return(d<<10|p)^i},ep}var np={},ip,tE;function C2(){if(tE)return ip;tE=1;const o=ns();function e(i){this.mode=o.NUMERIC,this.data=i.toString()}return e.getBitsLength=function(r){return 10*Math.floor(r/3)+(r%3?r%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(r){let l,c,h;for(l=0;l+3<=this.data.length;l+=3)c=this.data.substr(l,3),h=parseInt(c,10),r.put(h,10);const d=this.data.length-l;d>0&&(c=this.data.substr(l),h=parseInt(c,10),r.put(h,d*3+1))},ip=e,ip}var ap,eE;function w2(){if(eE)return ap;eE=1;const o=ns(),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function i(r){this.mode=o.ALPHANUMERIC,this.data=r}return i.getBitsLength=function(l){return 11*Math.floor(l/2)+6*(l%2)},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(l){let c;for(c=0;c+2<=this.data.length;c+=2){let h=e.indexOf(this.data[c])*45;h+=e.indexOf(this.data[c+1]),l.put(h,11)}this.data.length%2&&l.put(e.indexOf(this.data[c]),6)},ap=i,ap}var rp,nE;function D2(){if(nE)return rp;nE=1;const o=ns();function e(i){this.mode=o.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}return e.getBitsLength=function(r){return r*8},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){for(let r=0,l=this.data.length;r<l;r++)i.put(this.data[r],8)},rp=e,rp}var sp,iE;function N2(){if(iE)return sp;iE=1;const o=ns(),e=es();function i(r){this.mode=o.KANJI,this.data=r}return i.getBitsLength=function(l){return l*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(r){let l;for(l=0;l<this.data.length;l++){let c=e.toSJIS(this.data[l]);if(c>=33088&&c<=40956)c-=33088;else if(c>=57408&&c<=60351)c-=49472;else throw new Error("Invalid SJIS character: "+this.data[l]+`
Make sure your charset is UTF-8`);c=(c>>>8&255)*192+(c&255),r.put(c,13)}},sp=i,sp}var op={exports:{}},aE;function U2(){return aE||(aE=1,(function(o){var e={single_source_shortest_paths:function(i,r,l){var c={},h={};h[r]=0;var d=e.PriorityQueue.make();d.push(r,0);for(var p,m,v,g,y,S,x,R,M;!d.empty();){p=d.pop(),m=p.value,g=p.cost,y=i[m]||{};for(v in y)y.hasOwnProperty(v)&&(S=y[v],x=g+S,R=h[v],M=typeof h[v]>"u",(M||R>x)&&(h[v]=x,d.push(v,x),c[v]=m))}if(typeof l<"u"&&typeof h[l]>"u"){var E=["Could not find a path from ",r," to ",l,"."].join("");throw new Error(E)}return c},extract_shortest_path_from_predecessor_list:function(i,r){for(var l=[],c=r;c;)l.push(c),i[c],c=i[c];return l.reverse(),l},find_path:function(i,r,l){var c=e.single_source_shortest_paths(i,r,l);return e.extract_shortest_path_from_predecessor_list(c,l)},PriorityQueue:{make:function(i){var r=e.PriorityQueue,l={},c;i=i||{};for(c in r)r.hasOwnProperty(c)&&(l[c]=r[c]);return l.queue=[],l.sorter=i.sorter||r.default_sorter,l},default_sorter:function(i,r){return i.cost-r.cost},push:function(i,r){var l={value:i,cost:r};this.queue.push(l),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};o.exports=e})(op)),op.exports}var rE;function L2(){return rE||(rE=1,(function(o){const e=ns(),i=C2(),r=w2(),l=D2(),c=N2(),h=QE(),d=es(),p=U2();function m(E){return unescape(encodeURIComponent(E)).length}function v(E,I,U){const w=[];let et;for(;(et=E.exec(U))!==null;)w.push({data:et[0],index:et.index,mode:I,length:et[0].length});return w}function g(E){const I=v(h.NUMERIC,e.NUMERIC,E),U=v(h.ALPHANUMERIC,e.ALPHANUMERIC,E);let w,et;return d.isKanjiModeEnabled()?(w=v(h.BYTE,e.BYTE,E),et=v(h.KANJI,e.KANJI,E)):(w=v(h.BYTE_KANJI,e.BYTE,E),et=[]),I.concat(U,w,et).sort(function(O,P){return O.index-P.index}).map(function(O){return{data:O.data,mode:O.mode,length:O.length}})}function y(E,I){switch(I){case e.NUMERIC:return i.getBitsLength(E);case e.ALPHANUMERIC:return r.getBitsLength(E);case e.KANJI:return c.getBitsLength(E);case e.BYTE:return l.getBitsLength(E)}}function S(E){return E.reduce(function(I,U){const w=I.length-1>=0?I[I.length-1]:null;return w&&w.mode===U.mode?(I[I.length-1].data+=U.data,I):(I.push(U),I)},[])}function x(E){const I=[];for(let U=0;U<E.length;U++){const w=E[U];switch(w.mode){case e.NUMERIC:I.push([w,{data:w.data,mode:e.ALPHANUMERIC,length:w.length},{data:w.data,mode:e.BYTE,length:w.length}]);break;case e.ALPHANUMERIC:I.push([w,{data:w.data,mode:e.BYTE,length:w.length}]);break;case e.KANJI:I.push([w,{data:w.data,mode:e.BYTE,length:m(w.data)}]);break;case e.BYTE:I.push([{data:w.data,mode:e.BYTE,length:m(w.data)}])}}return I}function R(E,I){const U={},w={start:{}};let et=["start"];for(let B=0;B<E.length;B++){const O=E[B],P=[];for(let A=0;A<O.length;A++){const T=O[A],z=""+B+A;P.push(z),U[z]={node:T,lastCount:0},w[z]={};for(let W=0;W<et.length;W++){const G=et[W];U[G]&&U[G].node.mode===T.mode?(w[G][z]=y(U[G].lastCount+T.length,T.mode)-y(U[G].lastCount,T.mode),U[G].lastCount+=T.length):(U[G]&&(U[G].lastCount=T.length),w[G][z]=y(T.length,T.mode)+4+e.getCharCountIndicator(T.mode,I))}}et=P}for(let B=0;B<et.length;B++)w[et[B]].end=0;return{map:w,table:U}}function M(E,I){let U;const w=e.getBestModeForData(E);if(U=e.from(I,w),U!==e.BYTE&&U.bit<w.bit)throw new Error('"'+E+'" cannot be encoded with mode '+e.toString(U)+`.
 Suggested mode is: `+e.toString(w));switch(U===e.KANJI&&!d.isKanjiModeEnabled()&&(U=e.BYTE),U){case e.NUMERIC:return new i(E);case e.ALPHANUMERIC:return new r(E);case e.KANJI:return new c(E);case e.BYTE:return new l(E)}}o.fromArray=function(I){return I.reduce(function(U,w){return typeof w=="string"?U.push(M(w,null)):w.data&&U.push(M(w.data,w.mode)),U},[])},o.fromString=function(I,U){const w=g(I,d.isKanjiModeEnabled()),et=x(w),B=R(et,U),O=p.find_path(B.map,"start","end"),P=[];for(let A=1;A<O.length-1;A++)P.push(B.table[O[A]].node);return o.fromArray(S(P))},o.rawSplit=function(I){return o.fromArray(g(I,d.isKanjiModeEnabled()))}})(np)),np}var sE;function O2(){if(sE)return kd;sE=1;const o=es(),e=gm(),i=v2(),r=y2(),l=E2(),c=S2(),h=M2(),d=ZE(),p=b2(),m=A2(),v=R2(),g=ns(),y=L2();function S(B,O){const P=B.size,A=c.getPositions(O);for(let T=0;T<A.length;T++){const z=A[T][0],W=A[T][1];for(let G=-1;G<=7;G++)if(!(z+G<=-1||P<=z+G))for(let it=-1;it<=7;it++)W+it<=-1||P<=W+it||(G>=0&&G<=6&&(it===0||it===6)||it>=0&&it<=6&&(G===0||G===6)||G>=2&&G<=4&&it>=2&&it<=4?B.set(z+G,W+it,!0,!0):B.set(z+G,W+it,!1,!0))}}function x(B){const O=B.size;for(let P=8;P<O-8;P++){const A=P%2===0;B.set(P,6,A,!0),B.set(6,P,A,!0)}}function R(B,O){const P=l.getPositions(O);for(let A=0;A<P.length;A++){const T=P[A][0],z=P[A][1];for(let W=-2;W<=2;W++)for(let G=-2;G<=2;G++)W===-2||W===2||G===-2||G===2||W===0&&G===0?B.set(T+W,z+G,!0,!0):B.set(T+W,z+G,!1,!0)}}function M(B,O){const P=B.size,A=m.getEncodedBits(O);let T,z,W;for(let G=0;G<18;G++)T=Math.floor(G/3),z=G%3+P-8-3,W=(A>>G&1)===1,B.set(T,z,W,!0),B.set(z,T,W,!0)}function E(B,O,P){const A=B.size,T=v.getEncodedBits(O,P);let z,W;for(z=0;z<15;z++)W=(T>>z&1)===1,z<6?B.set(z,8,W,!0):z<8?B.set(z+1,8,W,!0):B.set(A-15+z,8,W,!0),z<8?B.set(8,A-z-1,W,!0):z<9?B.set(8,15-z-1+1,W,!0):B.set(8,15-z-1,W,!0);B.set(A-8,8,1,!0)}function I(B,O){const P=B.size;let A=-1,T=P-1,z=7,W=0;for(let G=P-1;G>0;G-=2)for(G===6&&G--;;){for(let it=0;it<2;it++)if(!B.isReserved(T,G-it)){let pt=!1;W<O.length&&(pt=(O[W]>>>z&1)===1),B.set(T,G-it,pt),z--,z===-1&&(W++,z=7)}if(T+=A,T<0||P<=T){T-=A,A=-A;break}}}function U(B,O,P){const A=new i;P.forEach(function(it){A.put(it.mode.bit,4),A.put(it.getLength(),g.getCharCountIndicator(it.mode,B)),it.write(A)});const T=o.getSymbolTotalCodewords(B),z=d.getTotalCodewordsCount(B,O),W=(T-z)*8;for(A.getLengthInBits()+4<=W&&A.put(0,4);A.getLengthInBits()%8!==0;)A.putBit(0);const G=(W-A.getLengthInBits())/8;for(let it=0;it<G;it++)A.put(it%2?17:236,8);return w(A,B,O)}function w(B,O,P){const A=o.getSymbolTotalCodewords(O),T=d.getTotalCodewordsCount(O,P),z=A-T,W=d.getBlocksCount(O,P),G=A%W,it=W-G,pt=Math.floor(A/W),X=Math.floor(z/W),ht=X+1,J=pt-X,Mt=new p(J);let Et=0;const Lt=new Array(W),Jt=new Array(W);let oe=0;const N=new Uint8Array(B.buffer);for(let wt=0;wt<W;wt++){const nt=wt<it?X:ht;Lt[wt]=N.slice(Et,Et+nt),Jt[wt]=Mt.encode(Lt[wt]),Et+=nt,oe=Math.max(oe,nt)}const j=new Uint8Array(A);let gt=0,dt,bt;for(dt=0;dt<oe;dt++)for(bt=0;bt<W;bt++)dt<Lt[bt].length&&(j[gt++]=Lt[bt][dt]);for(dt=0;dt<J;dt++)for(bt=0;bt<W;bt++)j[gt++]=Jt[bt][dt];return j}function et(B,O,P,A){let T;if(Array.isArray(B))T=y.fromArray(B);else if(typeof B=="string"){let pt=O;if(!pt){const X=y.rawSplit(B);pt=m.getBestVersionForData(X,P)}T=y.fromString(B,pt||40)}else throw new Error("Invalid data");const z=m.getBestVersionForData(T,P);if(!z)throw new Error("The amount of data is too big to be stored in a QR Code");if(!O)O=z;else if(O<z)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+z+`.
`);const W=U(O,P,T),G=o.getSymbolSize(O),it=new r(G);return S(it,O),x(it),R(it,O),E(it,P,0),O>=7&&M(it,O),I(it,W),isNaN(A)&&(A=h.getBestMask(it,E.bind(null,it,P))),h.applyMask(A,it),E(it,P,A),{modules:it,version:O,errorCorrectionLevel:P,maskPattern:A,segments:T}}return kd.create=function(O,P){if(typeof O>"u"||O==="")throw new Error("No input text");let A=e.M,T,z;return typeof P<"u"&&(A=e.from(P.errorCorrectionLevel,e.M),T=m.from(P.version),z=h.from(P.maskPattern),P.toSJISFunc&&o.setToSJISFunction(P.toSJISFunc)),et(O,T,A,z)},kd}var lp={},up={},oE;function JE(){return oE||(oE=1,(function(o){function e(i){if(typeof i=="number"&&(i=i.toString()),typeof i!="string")throw new Error("Color should be defined as hex string");let r=i.slice().replace("#","").split("");if(r.length<3||r.length===5||r.length>8)throw new Error("Invalid hex color: "+i);(r.length===3||r.length===4)&&(r=Array.prototype.concat.apply([],r.map(function(c){return[c,c]}))),r.length===6&&r.push("F","F");const l=parseInt(r.join(""),16);return{r:l>>24&255,g:l>>16&255,b:l>>8&255,a:l&255,hex:"#"+r.slice(0,6).join("")}}o.getOptions=function(r){r||(r={}),r.color||(r.color={});const l=typeof r.margin>"u"||r.margin===null||r.margin<0?4:r.margin,c=r.width&&r.width>=21?r.width:void 0,h=r.scale||4;return{width:c,scale:c?4:h,margin:l,color:{dark:e(r.color.dark||"#000000ff"),light:e(r.color.light||"#ffffffff")},type:r.type,rendererOpts:r.rendererOpts||{}}},o.getScale=function(r,l){return l.width&&l.width>=r+l.margin*2?l.width/(r+l.margin*2):l.scale},o.getImageWidth=function(r,l){const c=o.getScale(r,l);return Math.floor((r+l.margin*2)*c)},o.qrToImageData=function(r,l,c){const h=l.modules.size,d=l.modules.data,p=o.getScale(h,c),m=Math.floor((h+c.margin*2)*p),v=c.margin*p,g=[c.color.light,c.color.dark];for(let y=0;y<m;y++)for(let S=0;S<m;S++){let x=(y*m+S)*4,R=c.color.light;if(y>=v&&S>=v&&y<m-v&&S<m-v){const M=Math.floor((y-v)/p),E=Math.floor((S-v)/p);R=g[d[M*h+E]?1:0]}r[x++]=R.r,r[x++]=R.g,r[x++]=R.b,r[x]=R.a}}})(up)),up}var lE;function P2(){return lE||(lE=1,(function(o){const e=JE();function i(l,c,h){l.clearRect(0,0,c.width,c.height),c.style||(c.style={}),c.height=h,c.width=h,c.style.height=h+"px",c.style.width=h+"px"}function r(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}o.render=function(c,h,d){let p=d,m=h;typeof p>"u"&&(!h||!h.getContext)&&(p=h,h=void 0),h||(m=r()),p=e.getOptions(p);const v=e.getImageWidth(c.modules.size,p),g=m.getContext("2d"),y=g.createImageData(v,v);return e.qrToImageData(y.data,c,p),i(g,m,v),g.putImageData(y,0,0),m},o.renderToDataURL=function(c,h,d){let p=d;typeof p>"u"&&(!h||!h.getContext)&&(p=h,h=void 0),p||(p={});const m=o.render(c,h,p),v=p.type||"image/png",g=p.rendererOpts||{};return m.toDataURL(v,g.quality)}})(lp)),lp}var cp={},uE;function z2(){if(uE)return cp;uE=1;const o=JE();function e(l,c){const h=l.a/255,d=c+'="'+l.hex+'"';return h<1?d+" "+c+'-opacity="'+h.toFixed(2).slice(1)+'"':d}function i(l,c,h){let d=l+c;return typeof h<"u"&&(d+=" "+h),d}function r(l,c,h){let d="",p=0,m=!1,v=0;for(let g=0;g<l.length;g++){const y=Math.floor(g%c),S=Math.floor(g/c);!y&&!m&&(m=!0),l[g]?(v++,g>0&&y>0&&l[g-1]||(d+=m?i("M",y+h,.5+S+h):i("m",p,0),p=0,m=!1),y+1<c&&l[g+1]||(d+=i("h",v),v=0)):p++}return d}return cp.render=function(c,h,d){const p=o.getOptions(h),m=c.modules.size,v=c.modules.data,g=m+p.margin*2,y=p.color.light.a?"<path "+e(p.color.light,"fill")+' d="M0 0h'+g+"v"+g+'H0z"/>':"",S="<path "+e(p.color.dark,"stroke")+' d="'+r(v,m,p.margin)+'"/>',x='viewBox="0 0 '+g+" "+g+'"',M='<svg xmlns="http://www.w3.org/2000/svg" '+(p.width?'width="'+p.width+'" height="'+p.width+'" ':"")+x+' shape-rendering="crispEdges">'+y+S+`</svg>
`;return typeof d=="function"&&d(null,M),M},cp}var cE;function I2(){if(cE)return no;cE=1;const o=_2(),e=O2(),i=P2(),r=z2();function l(c,h,d,p,m){const v=[].slice.call(arguments,1),g=v.length,y=typeof v[g-1]=="function";if(!y&&!o())throw new Error("Callback required as last argument");if(y){if(g<2)throw new Error("Too few arguments provided");g===2?(m=d,d=h,h=p=void 0):g===3&&(h.getContext&&typeof m>"u"?(m=p,p=void 0):(m=p,p=d,d=h,h=void 0))}else{if(g<1)throw new Error("Too few arguments provided");return g===1?(d=h,h=p=void 0):g===2&&!h.getContext&&(p=d,d=h,h=void 0),new Promise(function(S,x){try{const R=e.create(d,p);S(c(R,h,p))}catch(R){x(R)}})}try{const S=e.create(d,p);m(null,c(S,h,p))}catch(S){m(S)}}return no.create=e.create,no.toCanvas=l.bind(null,i.render),no.toDataURL=l.bind(null,i.renderToDataURL),no.toString=l.bind(null,function(c,h,d){return r.render(c,d)}),no}var B2=I2();const F2=mE(B2),_m=["F","R","B","L"],H2=o=>[1,3,5,7].every(e=>o.U[e]==="U")&&_m.every(e=>o[e][1]===e),fp=o=>o.U.every(e=>e==="U")&&_m.every(e=>o[e].slice(0,3).every(i=>i===e)),G2=o=>o.U.every(e=>e==="U")&&_m.every(e=>o[e].slice(0,6).every(i=>i===e)),V2=o=>o.D.every(e=>e==="D"),fE=o=>Ta.every(e=>o[e].every(i=>i===e));function k2(o,e){return new Promise((i,r)=>{const l=new Worker(new URL(""+new URL("cfop.worker-5kA5Uwrb.js",import.meta.url).href,import.meta.url),{type:"module"});let c=!1;const h=setTimeout(()=>d(new Error("The CFOP solver took too long. Try the quick solver.")),15e3);function d(m,v){c||(c=!0,clearTimeout(h),e==null||e.removeEventListener("abort",p),l.terminate(),m?r(m):i(v))}function p(){d(new DOMException("Solve cancelled","AbortError"))}if(e!=null&&e.aborted)return p();e==null||e.addEventListener("abort",p,{once:!0}),l.onmessage=m=>m.data.error?d(new Error(m.data.error)):d(null,m.data.phases),l.onerror=()=>d(new Error("Could not start the CFOP solver.")),l.postMessage(o)})}async function X2(o,{method:e="cfop",stage:i="all",signal:r}={}){var g;const l=await Xr(o);if(r!=null&&r.aborted)throw new DOMException("Solve cancelled","AbortError");let c;try{c=await pE(o)}catch(y){throw(g=y.message)!=null&&g.includes("non-oriented")?Error("Finish the current slice or wide turn before solving, or reset the cube."):y}if(r!=null&&r.aborted)throw new DOMException("Solve cancelled","AbortError");const h=c.invert().toString();if(e==="quick"){const y=o.applyAlg(c);if(!fE(await Xr(y)))throw Error("The quick solution could not be verified.");return{setup:h,alg:c.toString(),label:"Quick solve"}}const d=await k2(l,r),p=[H2,G2,V2,fE];let m=o;for(let y=0;y<d.length;y++){d[y]&&(m=m.applyAlg(d[y]));const S=await Xr(m);if(!p.slice(0,y+1).every(x=>x(S)))throw Error("The CFOP solution could not be verified. Try the quick solver.")}if(i==="first"){const y=d.slice(0,2).join(" ").split(/\s+/).filter(Boolean);let S=o,x=[];if(!fp(await Xr(S))){for(const R of y)if(x.push(R),S=S.applyAlg(R),fp(await Xr(S)))break}if(!fp(await Xr(S)))throw Error("The first layer solution could not be verified.");return{setup:h,alg:x.join(" "),label:"White layer"}}const v={cross:1,f2l:2,oll:3,all:4};if(!(i in v))throw Error("Unknown solve stage.");return{setup:h,alg:d.slice(0,v[i]).filter(Boolean).join(" "),label:{cross:"White cross",f2l:"First two layers",oll:"Last-layer orientation",all:"CFOP solve"}[i]}}const $E="tempo-data-v1",nm=()=>{var o,e;return((e=(o=globalThis.crypto)==null?void 0:o.randomUUID)==null?void 0:e.call(o))??`local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`},q2=()=>{const o={id:nm(),name:"My first session",created:Date.now(),solves:[]};return{sessions:[o],active:o.id}};function Y2(){var o;try{const e=JSON.parse(localStorage.getItem($E));if((o=e==null?void 0:e.sessions)!=null&&o.length)return e.sessions.some(i=>i.id===e.active)||(e.active=e.sessions[0].id),e}catch{}return q2()}function cr(o){if(!Number.isFinite(o))return"—";const e=Math.floor(o/10),i=Math.floor(e/6e3),r=Math.floor(e/100)%60;return(i?`${i}:${String(r).padStart(2,"0")}`:r)+"."+String(e%100).padStart(2,"0")}const Cc=o=>o.penalty==="DNF"?1/0:o.ms+(o.penalty==="+2"?2e3:0),hp=o=>o.penalty==="DNF"?`DNF (${cr(o.ms)})`:cr(Cc(o))+(o.penalty==="+2"?"+":"");function hE(o,e){if(o.length<e)return"—";const i=o.slice(-e).map(Cc).sort((r,l)=>r-l).slice(1,-1);return i.some(r=>!Number.isFinite(r))?"DNF":cr(i.reduce((r,l)=>r+l,0)/i.length)}const dE=[{name:"Sexy Move",group:"Fundamentals",moves:"R U R' U'"},{name:"Inverse Sexy Move",group:"Fundamentals",moves:"U R U' R'"},{name:"Sledgehammer",group:"Fundamentals",moves:"R' F R F'"},{name:"Sune",group:"OLL",moves:"R U R' U R U2 R'"},{name:"Anti-Sune",group:"OLL",moves:"R U2 R' U' R U' R'"},{name:"T Perm",group:"PLL",moves:"R U R' U' R' F R2 U' R' U' R U R' F'"},{name:"Ua Perm",group:"PLL",moves:"R U' R U R U R U' R' U' R2"},{name:"Ub Perm",group:"PLL",moves:"R2 U R U R' U' R' U' R' U R'"},{name:"H Perm",group:"PLL",moves:"M2 U M2 U2 M2 U M2"}],_c={U:"White",R:"Red",F:"Green",D:"Yellow",L:"Orange",B:"Blue"},wc={U:"#ffffff",R:"#ff0000",F:"#44ee00",D:"#f4f400",L:"#ff8000",B:"#2266ff"};function W2({faces:o,onPaint:e}){const i=Yt.useRef(null),r=Yt.useRef([]),l=Yt.useRef(e),c=Yt.useRef(null);return l.current=e,Yt.useEffect(()=>{const h=i.current,d=new JC,p=new Si(35,1,.1,100);p.position.set(5,4,6);const m=new QC({antialias:!0,alpha:!0});m.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),m.outputColorSpace=li,h.appendChild(m.domElement);const v=new n2(p,m.domElement);v.enablePan=!1,v.enableZoom=!1,v.target.set(0,0,0),v.update();const g=new yl;d.add(g);const y=new _o(.99,.99,.99),S=new Rc({color:592913});for(let P=-1;P<=1;P++)for(let A=-1;A<=1;A++)for(let T=-1;T<=1;T++){const z=new Li(y,S);z.position.set(P,A,T),g.add(z)}const x=new Tl(.97,.97),R=[];for(const P of Ta)for(let A=0;A<9;A++){const T=A%3,z=Math.floor(A/3),W=new Rc({color:wc[P]}),G=new Li(x,W);P==="U"&&(G.position.set(T-1,1.496,z-1),G.rotation.x=-Math.PI/2),P==="D"&&(G.position.set(T-1,-1.496,1-z),G.rotation.x=Math.PI/2),P==="F"&&G.position.set(T-1,1-z,1.496),P==="B"&&(G.position.set(1-T,1-z,-1.496),G.rotation.y=Math.PI),P==="R"&&(G.position.set(1.496,1-z,1-T),G.rotation.y=Math.PI/2),P==="L"&&(G.position.set(-1.496,1-z,T-1),G.rotation.y=-Math.PI/2),G.userData={face:P,index:A},g.add(G),R.push(G)}r.current=R;const M=()=>m.render(d,p);c.current=M,v.addEventListener("change",M);const E=()=>{const P=h.clientWidth,A=h.clientHeight;!P||!A||(p.aspect=P/A,p.updateProjectionMatrix(),m.setSize(P,A,!1),M())},I=new ResizeObserver(E);I.observe(h),E();const U=new $C,w=new _e;let et=null;const B=P=>{P.button===0&&(et={x:P.clientX,y:P.clientY})},O=P=>{if(!et||P.button!==0)return;const A=Math.hypot(P.clientX-et.x,P.clientY-et.y);if(et=null,A>5)return;const T=m.domElement.getBoundingClientRect();w.set((P.clientX-T.left)/T.width*2-1,-((P.clientY-T.top)/T.height)*2+1),U.setFromCamera(w,p);const z=U.intersectObjects(R)[0];z&&z.object.userData.index!==4&&l.current(z.object.userData.face,z.object.userData.index)};return m.domElement.addEventListener("pointerdown",B),m.domElement.addEventListener("pointerup",O),()=>{I.disconnect(),v.removeEventListener("change",M),v.dispose(),m.domElement.removeEventListener("pointerdown",B),m.domElement.removeEventListener("pointerup",O);for(const P of R)P.material.dispose();y.dispose(),S.dispose(),x.dispose(),m.dispose(),m.domElement.remove(),r.current=[],c.current=null}},[]),Yt.useEffect(()=>{var h;for(const d of r.current){const{face:p,index:m}=d.userData;d.material.color.set(wc[o[p][m]])}(h=c.current)==null||h.call(c)},[o]),L.createElement("div",{ref:i,className:"paint-cube",role:"img","aria-label":"Paintable 3D cube. Drag to rotate and click a sticker to paint it. The flat view below offers keyboard-accessible controls."})}function j2({onResult:o}){const[e,i]=Yt.useState("starting"),[r,l]=Yt.useState(""),[c,h]=Yt.useState(""),[d,p]=Yt.useState(""),[m,v]=Yt.useState(0),g=Yt.useRef(o);return g.current=o,Yt.useEffect(()=>{let y=!1,S,x,R;const M="https://rubik-timer-pairing.pages.dev".replace(/\/$/,"");async function E(){i("starting"),p("");try{let U;if(M){if(!M.startsWith("https://"))throw new Error("The scanner relay must use HTTPS.");const B=new URL("scanner/",location.href);if(B.protocol!=="https:")throw new Error("Set VITE_SCANNER_PAGE_URL to the hosted HTTPS scanner page.");if(x=Array.from(crypto.getRandomValues(new Uint8Array(32)),P=>P.toString(16).padStart(2,"0")).join(""),R=M+"/session/"+x,!(await fetch(R,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})).ok)throw new Error("Could not create a phone pairing session.");B.searchParams.set("relay",M),B.hash=x,U={token:x,setupUrl:B.href}}else{if(!["localhost","127.0.0.1"].includes(location.hostname))throw new Error("Phone pairing needs a configured hosted relay.");const B=await fetch("/__tempo/scan/start",{method:"POST"});if(y)return;if(!B.ok){let P;try{P=(await B.json()).error}catch{}throw new Error(P||"Could not start the local scanner.")}const O=await fetch("http://127.0.0.1:18444/api/session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(!O.ok)throw new Error("Could not create a phone pairing session.");U=await O.json(),x=U.token,R="http://127.0.0.1:18444/api/session/"+x}if(y){fetch(R,{method:"DELETE"}).catch(()=>{});return}const w=await F2.toDataURL(U.setupUrl,{width:240,margin:2,errorCorrectionLevel:"M"});if(y)return;h(U.setupUrl),l(w),i("waiting");const et=async()=>{try{const B=await fetch(R);if(!B.ok)throw new Error("The pairing session expired. Please start again.");const O=await B.json();if(y)return;if(O.result){g.current(O.result);return}S=setTimeout(et,1500)}catch(B){y||(p(B.message||"Lost connection to the scanner."),i("error"))}};S=setTimeout(et,1e3)}catch(U){y||(p(U.message||"Could not start the scanner."),i("error"))}}const I=()=>{x&&fetch(R,{method:"DELETE",keepalive:!0}).catch(()=>{})};return window.addEventListener("pagehide",I),E(),()=>{y=!0,clearTimeout(S),window.removeEventListener("pagehide",I),I()}},[m]),L.createElement("div",{className:"phone-pair"},L.createElement("span",{className:"section-label"},"SCAN WITH YOUR PHONE"),L.createElement("h2",null,"Connect your phone."),e==="starting"?L.createElement("p",null,"Connecting your phone scanner…"):e==="error"?L.createElement(L.Fragment,null,L.createElement("p",{className:"editor-error",role:"alert"},d),L.createElement("p",{className:"cube-note"},["localhost","127.0.0.1"].includes(location.hostname)?"Check your internet connection, that cloudflared is installed, and that port 18444 is available.":"The timer and cube remain available; phone pairing will need a hosted relay."),L.createElement("button",{className:"secondary",onClick:()=>v(y=>y+1)},"Try again")):L.createElement(L.Fragment,null,L.createElement("p",null,"Scan this code with your phone. Both devices need an internet connection."),L.createElement("img",{className:"pair-qr",src:r,alt:"QR code to connect your phone"}),L.createElement("p",{className:"cube-note"},"The temporary link uses Cloudflare. Your camera stays on your phone; only the detected colors are sent."),L.createElement("details",null,L.createElement("summary",null,"Can't scan the code?"),L.createElement("p",{className:"pair-url"},c)),L.createElement("p",{className:"pair-wait"},L.createElement("span",{className:"online-dot"}),"Waiting for your scan…")))}function Z2({scramble:o}){const e=Yt.useRef(null),i=Yt.useRef(null),r=Yt.useRef(null),l=Yt.useRef(0),[c,h]=Yt.useState(0),[d,p]=Yt.useState(""),[m,v]=Yt.useState(!1),[g,y]=Yt.useState(!1),[S,x]=Yt.useState(0),[R,M]=Yt.useState(!1),[E,I]=Yt.useState(!1),[U,w]=Yt.useState(em),[et,B]=Yt.useState("U"),[O,P]=Yt.useState([]),[A,T]=Yt.useState(!1),[z,W]=Yt.useState(""),[G,it]=Yt.useState(!1),[pt,X]=Yt.useState("cfop"),[ht,J]=Yt.useState("all"),[Mt,Et]=Yt.useState(""),Lt=dE[S];Yt.useEffect(()=>{let k=!1,st;return y(!1),M(!1),Bx(async()=>{const{TwistyPlayer:Nt}=await import("./cubing-BjFJW6N1.js").then(q=>q.i);return{TwistyPlayer:Nt}},[],import.meta.url).then(({TwistyPlayer:Nt})=>{var q;k||(st=new Nt({puzzle:"3x3x3",background:"none",controlPanel:"none",viewerLink:"none",hintFacelets:"none",experimentalDragInput:"auto",experimentalMovePressInput:"basic",visualization:"PG3D",experimentalFaceletScale:.97,experimentalSetupAlg:m?"":d,alg:m?d:""}),i.current=st,(q=e.current)==null||q.appendChild(st),st.experimentalCurrentThreeJSPuzzleObject().catch(Ce=>console.error("Could not initialize cube:",Ce)).finally(()=>{k||(st.jumpToStart(),d&&m&&st.play(),M(!0))}))}).catch(Nt=>{console.error("Could not load cube:",Nt),k||y(!0)}),()=>{k=!0,i.current===st&&(i.current=null),st==null||st.remove()}},[c]);const Jt=(k,st=!1)=>{Et(""),v(st),p(k),h(Nt=>Nt+1)},oe=()=>{Et(""),i.current&&(i.current.pause(),i.current.experimentalSetupAlg=d,i.current.alg=Lt.moves,i.current.jumpToStart(),i.current.play())},N=async()=>{const k=i.current;if(!k||A)return;const st=++l.current,Nt=new AbortController;r.current=Nt,T(!0),W(""),Et("");try{k.pause();const q=await k.experimentalModel.currentPattern.get(),Ce=await X2(q,{method:pt,stage:ht,signal:Nt.signal});if(Nt.signal.aborted||st!==l.current||i.current!==k)return;if(!Ce.alg.trim()){Et(Ce.label+" is already complete.");return}k.experimentalSetupAlg=Ce.setup,k.alg=Ce.alg,k.jumpToStart(),k.play(),Et(Ce.label+": "+Ce.alg)}catch(q){q.name!=="AbortError"&&st===l.current&&W(q.message||"Could not solve this cube.")}finally{st===l.current&&(r.current=null,T(!1))}},j=()=>{var k,st;l.current++,(k=r.current)==null||k.abort(),r.current=null,T(!1),(st=i.current)==null||st.pause()};Yt.useEffect(()=>()=>{var k;l.current++,(k=r.current)==null||k.abort()},[]);const gt=async()=>{if(i.current){T(!0),W("");try{i.current.pause();const k=await i.current.experimentalModel.currentPattern.get();w(await Xr(k)),P([]),B("U"),I(!0)}catch(k){console.error("Could not read cube state:",k),W("Could not read the current cube. Try resetting it first.")}finally{T(!1)}}},dt=async k=>{it(!1),w(k),P([]),B("U"),I(!0),W("");try{await jE(k)}catch(st){W("Check your scan: "+st.message)}},bt=(k,st)=>{st===4||U[k][st]===et||A||(P(Nt=>[...Nt,U]),w(Nt=>({...Nt,[k]:Nt[k].map((q,Ce)=>Ce===st?et:q)})),W(""))},wt=async()=>{T(!0),W("");try{const k=await g2(U);I(!1),Jt(k)}catch(k){W(k.message||"Could not apply this cube state. Check the colors and try again.")}finally{T(!1)}},nt=Object.fromEntries(Ta.map(k=>[k,Ta.reduce((st,Nt)=>st+U[Nt].filter(q=>q===k).length,0)]));return L.createElement("section",{id:"cube-view",className:"view cube-view"},L.createElement("div",{className:"page-heading"},L.createElement("div",null,L.createElement("div",{className:"eyebrow"},L.createElement("span",null)," VIRTUAL CUBE"),L.createElement("h1",null,E?"Match your cube":G?"Scan your cube":"Explore the cube",L.createElement("span",null,".")),L.createElement("p",null,E?"Choose a color, then click a sticker. Drag to rotate.":G?"Use your phone to capture each face.":"Turn layers and explore from every angle.")),L.createElement("div",{className:"cube-actions"},G?L.createElement("button",{className:"secondary",onClick:()=>it(!1)},"Cancel scan"):E?L.createElement(L.Fragment,null,L.createElement("button",{className:"secondary",disabled:A,onClick:()=>{I(!1),W("")}},"Cancel"),L.createElement("button",{className:"primary",disabled:A,onClick:wt},A?"Checking cube…":"Apply colors")):L.createElement(L.Fragment,null,L.createElement("button",{className:"secondary",disabled:!R||A,onClick:()=>it(!0)},"Scan with phone"),L.createElement("button",{className:"secondary",disabled:!R||A,onClick:gt},"Set cube colors"),L.createElement("button",{className:"secondary",disabled:!R,onClick:j},"■   Stop animation"),L.createElement("button",{className:"secondary",disabled:A,onClick:()=>Jt("")},"Reset cube"),L.createElement("button",{className:"primary",disabled:!o||A,onClick:()=>Jt(o,!0)},"Apply current scramble")))),L.createElement("div",{className:"cube-workspace"},L.createElement("div",{className:"cube-stage"},L.createElement("div",{className:"cube-stage-heading"},L.createElement("span",{className:"section-label"},"3 × 3 × 3"),L.createElement("span",null,E?"CLICK A STICKER TO PAINT":"INTERACTIVE CUBE")),L.createElement("div",{ref:e,className:"cube-canvas"+(A?" cube-busy":""),hidden:E,"aria-label":"Interactive three-dimensional cube"}),E&&L.createElement(W2,{faces:U,onPaint:bt}),g&&L.createElement("p",{className:"cube-error",role:"alert"},"Could not load the 3D cube. Refresh the page to try again.")),L.createElement("div",{className:"cube-controls"},G?L.createElement(j2,{onResult:dt}):E?L.createElement(L.Fragment,null,L.createElement("span",{className:"section-label"},"CUBE COLORS"),L.createElement("h2",null,"Paint your cube."),L.createElement("p",null,"Choose a color and click stickers on the cube. Drag to rotate it. Centers stay fixed."),L.createElement("div",{className:"color-palette","aria-label":"Sticker colors"},Ta.map(k=>L.createElement("button",{key:k,type:"button",className:"color-choice "+(et===k?"selected":""),onClick:()=>B(k),disabled:A,"aria-pressed":et===k},L.createElement("span",{style:{background:wc[k]}}),L.createElement("span",null,_c[k]," ",L.createElement("small",null,nt[k],"/9"))))),L.createElement("div",{className:"editor-actions"},L.createElement("button",{className:"secondary",disabled:A||!O.length,onClick:()=>{w(O.at(-1)),P(k=>k.slice(0,-1)),W("")}},"Undo"),L.createElement("button",{className:"secondary",disabled:A,onClick:()=>{P(k=>[...k,U]),w(em()),W("")}},"Reset colors")),L.createElement("details",{className:"flat-editor"},L.createElement("summary",null,"Use keyboard-accessible flat view"),L.createElement("p",{className:"cube-note"},"Hold white on top and green in front. The faces are unfolded below."),L.createElement("div",{className:"cube-net"},["U","L","F","R","B","D"].map(k=>L.createElement("div",{className:"net-face net-"+k,key:k},L.createElement("span",null,_c[k]," · ",k),L.createElement("div",{className:"net-grid"},U[k].map((st,Nt)=>L.createElement("button",{type:"button",key:Nt,className:"net-sticker",style:{background:wc[st]},onClick:()=>bt(k,Nt),disabled:A||Nt===4,"aria-label":`${_c[k]} face, row ${Math.floor(Nt/3)+1}, column ${Nt%3+1}: ${_c[st]}${Nt===4?", fixed center":""}`}))))))),L.createElement("p",{className:"cube-note"},"Hold your physical cube with white on top and green in front. Keep white on top when checking the back."),z&&L.createElement("p",{className:"editor-error",role:"alert"},z)):L.createElement(L.Fragment,null,L.createElement("div",{className:"solve-panel algorithm-panel"},L.createElement("span",{className:"section-label"},"CUBE SOLVER"),L.createElement("h2",null,"Solve the cube."),L.createElement("label",{className:"field-label",htmlFor:"solve-method"},"METHOD"),L.createElement("select",{id:"solve-method",value:pt,disabled:A,onChange:k=>{X(k.target.value),Et(""),W("")}},L.createElement("option",{value:"cfop"},"CFOP · staged"),L.createElement("option",{value:"quick"},"Quick solve · two-phase")),pt==="cfop"&&L.createElement(L.Fragment,null,L.createElement("label",{className:"field-label",htmlFor:"solve-stage"},"SOLVE THROUGH"),L.createElement("select",{id:"solve-stage",value:ht,disabled:A,onChange:k=>{J(k.target.value),Et(""),W("")}},L.createElement("option",{value:"all"},"Full cube"),L.createElement("option",{value:"cross"},"White cross"),L.createElement("option",{value:"first"},"White layer"),L.createElement("option",{value:"f2l"},"First two layers"),L.createElement("option",{value:"oll"},"Orient last layer"))),L.createElement("button",{className:"primary algorithm-play",disabled:!R||A,onClick:N},A?"Planning solve…":"Solve cube"),L.createElement("p",{className:"cube-note"},"Solves from the current cube. CFOP stages include earlier steps and may solve additional pieces."),Mt&&L.createElement("p",{className:"solve-result",role:"status"},Mt),z&&L.createElement("p",{className:"editor-error",role:"alert"},z)),L.createElement("span",{className:"section-label"},"CUBE CONTROLS"),L.createElement("h2",null,"Make a move."),L.createElement("p",null,"Drag to rotate the view. Click a face near an edge to turn a layer; right-click to turn it the other way. You can also use the buttons below."),L.createElement("div",{className:"cube-move-grid"},["U","D","L","R","F","B"].map(k=>L.createElement("div",{className:"cube-move-group",key:k},L.createElement("button",{type:"button","aria-label":`Turn ${k} clockwise`,disabled:A,onClick:()=>{var st;Et(""),(st=i.current)==null||st.experimentalAddMove(k)}},k),L.createElement("button",{type:"button","aria-label":`Turn ${k} counterclockwise`,disabled:A,onClick:()=>{var st;Et(""),(st=i.current)==null||st.experimentalAddMove(k+"'")}},k,"′")))),L.createElement("p",{className:"cube-note"},"Each button makes a quarter turn. The prime (′) turns in the opposite direction."),L.createElement("div",{className:"algorithm-panel"},L.createElement("span",{className:"section-label"},"ALGORITHM LIBRARY"),L.createElement("h2",null,"Practice an algorithm."),L.createElement("label",{className:"field-label",htmlFor:"algorithm-select"},"CHOOSE AN ALGORITHM"),L.createElement("select",{id:"algorithm-select",value:S,onChange:k=>x(Number(k.target.value))},dE.map((k,st)=>L.createElement("option",{key:k.name,value:st},k.group," · ",k.name))),L.createElement("div",{className:"algorithm-moves","aria-label":"Algorithm notation"},Lt.moves),L.createElement("button",{className:"primary algorithm-play",disabled:!R||A,onClick:oe},"▶   Play algorithm"),L.createElement("p",{className:"cube-note"},"Plays from the last reset, applied scramble, or painted cube, replacing any manual turns."))))))}function K2(){const[o,e]=Yt.useState(Y2),[i,r]=Yt.useState("timer"),[l,c]=Yt.useState(""),[h,d]=Yt.useState(null),[p,m]=Yt.useState(""),[v,g]=Yt.useState(""),[y,S]=Yt.useState("loading"),[x,R]=Yt.useState("idle"),[M,E]=Yt.useState(0),[I,U]=Yt.useState(""),w=Yt.useRef("idle"),et=Yt.useRef(),B=Yt.useRef(0),O=Yt.useRef(),P=Yt.useRef(0),A=Yt.useRef(),T=Yt.useRef(),z=Yt.useRef(null),G=(o.sessions.find(nt=>nt.id===o.active)||o.sessions[0]).solves,it=G.map(Cc).filter(Number.isFinite);Yt.useEffect(()=>{localStorage.setItem($E,JSON.stringify(o))},[o]),Yt.useEffect(()=>{var nt,k;h?(nt=T.current)==null||nt.showModal():(k=T.current)!=null&&k.open&&T.current.close()},[h]);const pt=Yt.useCallback(nt=>{U(nt),clearTimeout(A.current),A.current=setTimeout(()=>U(""),2500)},[]),X=Yt.useCallback(async()=>{const nt=++P.current;g(""),S("loading");try{const k=await Ix("333");nt===P.current&&(g(k.toString()),S("ready"))}catch(k){console.error("Scramble generation failed:",k),nt===P.current&&S("error")}},[]);Yt.useEffect(()=>(X(),()=>{P.current++,clearTimeout(et.current),cancelAnimationFrame(O.current),clearTimeout(A.current)}),[X]);const ht=Yt.useCallback(nt=>e(k=>({...k,sessions:k.sessions.map(st=>st.id===k.active?nt(st):st)})),[]),J=Yt.useCallback(nt=>{ht(k=>({...k,solves:[...k.solves,{id:nm(),ms:nt,penalty:"OK",scramble:v,created:Date.now()}]})),X()},[ht,v,X]),Mt=nt=>{w.current=nt,R(nt)},Et=()=>{clearTimeout(et.current),Mt("idle")},Lt=()=>{if(!(w.current!=="idle"||i!=="timer"||h)){if(y!=="ready"){pt("Wait for a scramble before starting");return}Mt("holding"),et.current=setTimeout(()=>Mt("ready"),400)}},Jt=()=>{if(w.current==="holding"){Et();return}if(w.current!=="ready")return;Mt("running"),B.current=performance.now();const nt=()=>{E(performance.now()-B.current),O.current=requestAnimationFrame(nt)};nt()},oe=()=>{if(w.current!=="running")return;const nt=Math.round(performance.now()-B.current);cancelAnimationFrame(O.current),E(nt),Mt("idle"),J(nt)};Yt.useEffect(()=>{const nt=Ut=>{if(!Ut.repeat){if(w.current==="running"){Ut.preventDefault(),oe();return}h||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)||Ut.code==="Space"&&document.activeElement.tagName!=="BUTTON"&&(Ut.preventDefault(),Lt())}},k=Ut=>{Ut.code==="Space"&&["holding","ready"].includes(w.current)&&!z.current&&(Ut.preventDefault(),Jt())},st=Ut=>{if(!Ut.isPrimary||Ut.button!==0)return;const At=Ut.target instanceof Element?Ut.target:null;if(w.current==="running"){At!=null&&At.closest(".timer-fullscreen")&&(Ut.preventDefault(),oe());return}w.current!=="idle"||!(At!=null&&At.closest("#timer-view"))||At.closest('button,a,input,select,textarea,label,summary,dialog,[role="button"],[contenteditable]:not([contenteditable="false"]),.solves-panel')||(Lt(),w.current==="holding"&&(z.current={id:Ut.pointerId,x:Ut.clientX,y:Ut.clientY}))},Nt=Ut=>{const At=z.current;At&&At.id===Ut.pointerId&&Math.hypot(Ut.clientX-At.x,Ut.clientY-At.y)>12&&(z.current=null,Et())},q=Ut=>{var At;((At=z.current)==null?void 0:At.id)===Ut.pointerId&&(z.current=null,Jt())},Ce=Ut=>{var At;((At=z.current)==null?void 0:At.id)===Ut.pointerId&&(z.current=null,Et())},re=()=>{z.current=null,["holding","ready"].includes(w.current)&&Et()};return window.addEventListener("keydown",nt),window.addEventListener("keyup",k),window.addEventListener("pointerdown",st),window.addEventListener("pointermove",Nt),window.addEventListener("pointerup",q),window.addEventListener("pointercancel",Ce),window.addEventListener("blur",re),()=>{window.removeEventListener("keydown",nt),window.removeEventListener("keyup",k),window.removeEventListener("pointerdown",st),window.removeEventListener("pointermove",Nt),window.removeEventListener("pointerup",q),window.removeEventListener("pointercancel",Ce),window.removeEventListener("blur",re)}},[h,i,y,J]),Yt.useEffect(()=>{if(x!=="running")return;const nt=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=nt}},[x]);const N=nt=>{m((nt==null?void 0:nt.name)||""),d({type:"session",session:nt})},j=nt=>{nt.preventDefault();const k=p.trim();if(k){if(h.session)e(st=>({...st,sessions:st.sessions.map(Nt=>Nt.id===h.session.id?{...Nt,name:k}:Nt)}));else{const st={id:nm(),name:k,created:Date.now(),solves:[]};e(Nt=>({...Nt,sessions:[...Nt.sessions,st],active:st.id}))}d(null)}},gt=(h==null?void 0:h.type)==="solve"?G.find(nt=>nt.id===h.id):null,dt=nt=>ht(k=>({...k,solves:k.solves.map(st=>st.id===h.id?{...st,penalty:nt}:st)})),bt=()=>{const nt=document.createElement("a");nt.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),nt.download="rubik-timer-backup.json",nt.click(),URL.revokeObjectURL(nt.href)},wt=async nt=>{const k=nt.target.files[0];if(k){try{const st=JSON.parse(await k.text());if(!Array.isArray(st.sessions)||!st.sessions.length||!st.sessions.every(Nt=>typeof Nt.id=="string"&&typeof Nt.name=="string"&&Array.isArray(Nt.solves)&&Nt.solves.every(q=>typeof q.id=="string"&&Number.isFinite(q.ms)&&q.ms>=0&&["OK","+2","DNF"].includes(q.penalty))))throw Error();confirm("Replace all current sessions with this backup?")&&(st.sessions.some(Nt=>Nt.id===st.active)||(st.active=st.sessions[0].id),e(st),pt("Backup imported"))}catch{pt("Invalid Rubik Timer backup")}nt.target.value=""}};return L.createElement(L.Fragment,null,L.createElement("div",{className:"app"},L.createElement("aside",{className:"sidebar"},L.createElement("div",{className:"brand"},L.createElement("img",{className:"brand-logo",src:Fx,alt:""}),L.createElement("span",null,"Rubik ",L.createElement("span",{className:"brand-dot"},"Timer"))),L.createElement("div",{className:"nav-label"},"WORKSPACE"),L.createElement("button",{className:"nav "+(i==="timer"?"active":""),onClick:nt=>{r("timer"),nt.detail>0&&nt.currentTarget.blur()}},L.createElement("span",null,"◷")," Timer ",L.createElement("b",null,"⌘")),L.createElement("button",{className:"nav "+(i==="sessions"?"active":""),onClick:()=>r("sessions")},L.createElement("span",null,"▤")," Sessions ",L.createElement("b",null,o.sessions.length)),L.createElement("button",{className:"nav "+(i==="cube"?"active":""),onClick:()=>r("cube")},L.createElement("span",null,"⬡")," 3D Cube"),L.createElement("div",{className:"side-bottom"},L.createElement("div",{className:"side-card"},L.createElement("span",{className:"side-card-icon"},"✳"),L.createElement("strong",null,"Find your rhythm."),L.createElement("p",null,"Every solve is a step forward.")),L.createElement("div",{className:"local-note"},L.createElement("span",{className:"online-dot"})," Saved on this device"))),L.createElement("main",null,L.createElement("header",null,L.createElement("div",{className:"breadcrumb"},"WORKSPACE ",L.createElement("span",null,"/")," ",L.createElement("strong",null,i.toUpperCase())),L.createElement("div",{className:"header-actions"},L.createElement("button",{className:"icon-button",onClick:bt,title:"Export backup","aria-label":"Export backup"},"⇩"),L.createElement("label",{className:"icon-button",title:"Import backup","aria-label":"Import backup"},"⇧",L.createElement("input",{type:"file",accept:"application/json",hidden:!0,onChange:wt})),L.createElement("div",{className:"avatar"},"RT"))),i==="cube"?L.createElement(Z2,{scramble:v}):i==="timer"?L.createElement("section",{id:"timer-view",className:"view"},L.createElement("div",{className:"page-heading"},L.createElement("div",null,L.createElement("div",{className:"eyebrow"},L.createElement("span",null)," READY TO PRACTICE"),L.createElement("h1",null,"Let's get solving",L.createElement("span",null,".")),L.createElement("p",null,"One solve at a time, you're getting better.")),L.createElement("button",{className:"secondary",onClick:()=>r("sessions")},"▤   Manage sessions")),L.createElement("div",{className:"workspace"},L.createElement("div",{className:"main-column"},L.createElement("div",{className:"scramble-card"},L.createElement("div",{className:"card-top"},L.createElement("div",null,L.createElement("span",{className:"section-label"},"SCRAMBLE"),L.createElement("span",{className:"event-pill"},"3 × 3 × 3")),L.createElement("button",{className:"text-button",onClick:()=>w.current==="idle"?X():pt("Finish the current solve first")},"↻ ",L.createElement("span",null,"New scramble"))),L.createElement("div",{className:"scramble"},y==="ready"?v:y==="loading"?"Generating random-state scramble…":"Could not generate a scramble. Select New scramble to retry."),L.createElement("div",{className:"scramble-footer"},L.createElement("span",null,"3×3 RANDOM-STATE SCRAMBLE"),L.createElement("button",{className:"copy-button",onClick:async()=>{try{if(!v)throw Error();await navigator.clipboard.writeText(v),pt("Scramble copied")}catch{pt("Could not copy scramble")}}},"⧉   Copy"))),L.createElement("div",{className:"timer-card"},L.createElement("div",{className:"timer-top"},L.createElement("span",null,L.createElement("i",null)," READY WHEN YOU ARE"),L.createElement("button",{className:"text-button",onClick:()=>{m(""),d({type:"manual"})}},"＋ Add time")),L.createElement("div",{className:"timer-center"},L.createElement("div",{className:"timer "+x},cr(M)),L.createElement("div",{className:"timer-hint"},x==="holding"?"Keep holding…":x==="ready"?"Release to start":x==="running"?"Tap anywhere or press any key to stop":L.createElement(L.Fragment,null,L.createElement("span",{className:"timer-hint-keyboard"},L.createElement("kbd",null,"SPACE")," hold, then release to start"),L.createElement("span",{className:"timer-hint-touch"},"Hold anywhere, then release to start")))),L.createElement("div",{className:"timer-bottom"},L.createElement("span",null,"FOCUS ON THE FLOW"),L.createElement("span",null,"✳"))),L.createElement("div",{className:"stats"},[["SESSION BEST",it.length?cr(Math.min(...it)):"—","Your fastest solve"],["AVERAGE OF 5",hE(G,5),"Last 5 solves"],["AVERAGE OF 12",hE(G,12),"Last 12 solves"]].map(([nt,k,st])=>L.createElement("div",{className:"stat",key:nt},L.createElement("span",null,nt,L.createElement("i",null,"↗")),L.createElement("strong",null,k),L.createElement("small",null,st))))),L.createElement("div",{className:"solves-panel"},L.createElement("div",{className:"solves-header"},L.createElement("div",null,L.createElement("span",{className:"section-label"},"CURRENT SESSION"),L.createElement("select",{"aria-label":"Current session",value:o.active,onChange:nt=>e(k=>({...k,active:nt.target.value}))},o.sessions.map(nt=>L.createElement("option",{key:nt.id,value:nt.id},nt.name)))),L.createElement("button",{className:"add-square",title:"New session",onClick:()=>N()},"＋")),L.createElement("div",{className:"solves-summary"},L.createElement("div",null,L.createElement("strong",null,G.length),L.createElement("span",null,"SOLVES")),L.createElement("div",null,L.createElement("strong",null,it.length?cr(it.reduce((nt,k)=>nt+k,0)/it.length):"—"),L.createElement("span",null,"MEAN")),L.createElement("div",null,L.createElement("strong",null,G.length?hp(G.at(-1)):"—"),L.createElement("span",null,"LATEST"))),L.createElement("div",{className:"list-heading"},L.createElement("span",null,"RECENT SOLVES"),L.createElement("span",null,"TIME")),L.createElement("div",{className:"solve-list"},G.length?[...G].map((nt,k)=>L.createElement("div",{className:"solve-row",key:nt.id},L.createElement("span",{className:"index"},String(k+1).padStart(2,"0")),L.createElement("button",{onClick:()=>d({type:"solve",id:nt.id})},hp(nt),"   ›"))).reverse():L.createElement("div",{className:"empty"},L.createElement("span",{className:"empty-icon"},"◷"),"No solves yet.",L.createElement("br",null),"Your first one is waiting for you.")),L.createElement("div",{className:"panel-footer"},"Your progress, all in one place ",L.createElement("span",null,"↗")))),L.createElement("footer",null,L.createElement("span",null,"MADE FOR THE LOVE OF THE SOLVE"))):L.createElement("section",{id:"sessions-view",className:"view"},L.createElement("div",{className:"page-heading"},L.createElement("div",null,L.createElement("div",{className:"eyebrow"},L.createElement("span",null)," YOUR PROGRESS, ORGANIZED"),L.createElement("h1",null,"My sessions",L.createElement("span",null,".")),L.createElement("p",null,"Give your practice a place to live.")),L.createElement("button",{className:"primary",onClick:()=>N()},"＋   New session")),L.createElement("div",{className:"session-toolbar"},L.createElement("div",null,L.createElement("strong",null,"All sessions"),L.createElement("span",null,o.sessions.length," total")),L.createElement("input",{placeholder:"Search sessions...","aria-label":"Search sessions",value:l,onChange:nt=>c(nt.target.value)})),L.createElement("div",{className:"sessions-list"},o.sessions.filter(nt=>nt.name.toLowerCase().includes(l.toLowerCase())).map(nt=>{const k=nt.solves.map(Cc).filter(Number.isFinite);return L.createElement("div",{className:"session-row",key:nt.id},L.createElement("div",{className:"session-symbol"},"◈"),L.createElement("div",{className:"session-info"},L.createElement("strong",null,nt.name," ",nt.id===o.active&&L.createElement("span",{style:{color:"#91b978"}},"· Active")),L.createElement("small",null,"3 × 3 × 3   ·   Created ",new Date(nt.created).toLocaleDateString())),L.createElement("div",{className:"session-meta"},L.createElement("strong",null,nt.solves.length),"solves"),L.createElement("div",{className:"session-meta"},L.createElement("strong",null,k.length?cr(Math.min(...k)):"—"),"best"),L.createElement("div",{className:"row-actions"},L.createElement("button",{onClick:()=>{e(st=>({...st,active:nt.id})),r("timer")}},"Open"),L.createElement("button",{onClick:()=>N(nt)},"Rename"),L.createElement("button",{className:"danger",onClick:()=>{if(o.sessions.length===1){pt("Keep at least one session");return}confirm(`Delete “${nt.name}” and its ${nt.solves.length} solves?`)&&e(st=>({...st,sessions:st.sessions.filter(Nt=>Nt.id!==nt.id),active:st.active===nt.id?st.sessions.find(Nt=>Nt.id!==nt.id).id:st.active}))}},"Delete")))}))))),["holding","ready"].includes(x)&&L.createElement("div",{className:"timer-arming "+x,role:"status"},x==="holding"?"Keep holding…":"Release to start"),x==="running"&&L.createElement("div",{className:"timer-fullscreen",role:"timer","aria-live":"off"},L.createElement("div",{className:"timer-fullscreen-value"},cr(M)),L.createElement("p",null,"Tap anywhere or press any key to stop")),L.createElement("dialog",{ref:T,onCancel:()=>d(null)},L.createElement("form",{onSubmit:nt=>{if((h==null?void 0:h.type)==="session")return j(nt);if(nt.preventDefault(),(h==null?void 0:h.type)==="manual"){const k=Number(p);if(!Number.isFinite(k)||k<=0)return;J(Math.round(k*1e3))}d(null)}},L.createElement("div",{className:"dialog-top"},L.createElement("div",null,L.createElement("span",{className:"section-label"},(h==null?void 0:h.type)==="solve"?"SOLVE DETAILS":(h==null?void 0:h.type)==="manual"?"MANUAL ENTRY":"SESSION"),L.createElement("h2",null,(h==null?void 0:h.type)==="solve"&&gt?hp(gt):(h==null?void 0:h.type)==="manual"?"Add a solve":h!=null&&h.session?"Rename session":"Create a session")),L.createElement("button",{type:"button",className:"close",onClick:()=>d(null),"aria-label":"Close"},"×")),(h==null?void 0:h.type)==="session"?L.createElement(L.Fragment,null,L.createElement("label",{className:"field-label",htmlFor:"dialog-input"},"SESSION NAME"),L.createElement("input",{id:"dialog-input",className:"field",autoFocus:!0,maxLength:"60",value:p,onChange:nt=>m(nt.target.value),placeholder:"e.g. Morning practice"})):(h==null?void 0:h.type)==="manual"?L.createElement(L.Fragment,null,L.createElement("label",{className:"field-label",htmlFor:"dialog-input"},"TIME IN SECONDS"),L.createElement("input",{id:"dialog-input",className:"field",autoFocus:!0,type:"number",min:"0.01",step:"0.01",value:p,onChange:nt=>m(nt.target.value),placeholder:"e.g. 18.42"})):gt&&L.createElement(L.Fragment,null,L.createElement("div",{className:"detail"},new Date(gt.created).toLocaleString(),L.createElement("br",null),L.createElement("br",null),L.createElement("strong",null,"Scramble"),L.createElement("br",null),gt.scramble||"Not recorded"),L.createElement("div",{className:"penalties"},["OK","+2","DNF"].map(nt=>L.createElement("button",{type:"button",key:nt,className:gt.penalty===nt?"selected":"",onClick:()=>dt(nt)},nt)),L.createElement("button",{type:"button",className:"danger",onClick:()=>{confirm("Delete this solve?")&&(ht(nt=>({...nt,solves:nt.solves.filter(k=>k.id!==h.id)})),d(null))}},"Delete solve"))),L.createElement("div",{className:"dialog-actions"},L.createElement("button",{type:"button",className:"secondary",onClick:()=>d(null)},"Cancel"),L.createElement("button",{className:"primary"},(h==null?void 0:h.type)==="solve"?"Done":(h==null?void 0:h.type)==="manual"?"Add solve":h!=null&&h.session?"Save changes":"Create session")))),L.createElement("div",{id:"toast",role:"status",className:I?"show":""},I))}Wx.createRoot(document.getElementById("root")).render(L.createElement(K2,null));
