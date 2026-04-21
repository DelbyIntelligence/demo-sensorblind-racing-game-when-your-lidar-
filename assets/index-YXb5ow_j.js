var oy=Object.defineProperty;var ay=(t,e,n)=>e in t?oy(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Fe=(t,e,n)=>ay(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Qs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Rg(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Cg={exports:{}},xu={},bg={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ta=Symbol.for("react.element"),ly=Symbol.for("react.portal"),uy=Symbol.for("react.fragment"),cy=Symbol.for("react.strict_mode"),fy=Symbol.for("react.profiler"),hy=Symbol.for("react.provider"),dy=Symbol.for("react.context"),py=Symbol.for("react.forward_ref"),my=Symbol.for("react.suspense"),gy=Symbol.for("react.memo"),vy=Symbol.for("react.lazy"),zd=Symbol.iterator;function _y(t){return t===null||typeof t!="object"?null:(t=zd&&t[zd]||t["@@iterator"],typeof t=="function"?t:null)}var Pg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Lg=Object.assign,Dg={};function So(t,e,n){this.props=t,this.context=e,this.refs=Dg,this.updater=n||Pg}So.prototype.isReactComponent={};So.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};So.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Ug(){}Ug.prototype=So.prototype;function uh(t,e,n){this.props=t,this.context=e,this.refs=Dg,this.updater=n||Pg}var ch=uh.prototype=new Ug;ch.constructor=uh;Lg(ch,So.prototype);ch.isPureReactComponent=!0;var Bd=Array.isArray,Ig=Object.prototype.hasOwnProperty,fh={current:null},Ng={key:!0,ref:!0,__self:!0,__source:!0};function Fg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Ig.call(e,i)&&!Ng.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var u=Array(a),c=0;c<a;c++)u[c]=arguments[c+2];r.children=u}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ta,type:t,key:s,ref:o,props:r,_owner:fh.current}}function yy(t,e){return{$$typeof:Ta,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function hh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ta}function xy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Hd=/\/+/g;function qu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?xy(""+t.key):e.toString(36)}function Pl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ta:case ly:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+qu(o,0):i,Bd(r)?(n="",t!=null&&(n=t.replace(Hd,"$&/")+"/"),Pl(r,e,n,"",function(c){return c})):r!=null&&(hh(r)&&(r=yy(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Hd,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Bd(t))for(var a=0;a<t.length;a++){s=t[a];var u=i+qu(s,a);o+=Pl(s,e,n,u,r)}else if(u=_y(t),typeof u=="function")for(t=u.call(t),a=0;!(s=t.next()).done;)s=s.value,u=i+qu(s,a++),o+=Pl(s,e,n,u,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Va(t,e,n){if(t==null)return t;var i=[],r=0;return Pl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Sy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Cn={current:null},Ll={transition:null},My={ReactCurrentDispatcher:Cn,ReactCurrentBatchConfig:Ll,ReactCurrentOwner:fh};function Og(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:Va,forEach:function(t,e,n){Va(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Va(t,function(){e++}),e},toArray:function(t){return Va(t,function(e){return e})||[]},only:function(t){if(!hh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};at.Component=So;at.Fragment=uy;at.Profiler=fy;at.PureComponent=uh;at.StrictMode=cy;at.Suspense=my;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=My;at.act=Og;at.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Lg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=fh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(u in e)Ig.call(e,u)&&!Ng.hasOwnProperty(u)&&(i[u]=e[u]===void 0&&a!==void 0?a[u]:e[u])}var u=arguments.length-2;if(u===1)i.children=n;else if(1<u){a=Array(u);for(var c=0;c<u;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ta,type:t.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(t){return t={$$typeof:dy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:hy,_context:t},t.Consumer=t};at.createElement=Fg;at.createFactory=function(t){var e=Fg.bind(null,t);return e.type=t,e};at.createRef=function(){return{current:null}};at.forwardRef=function(t){return{$$typeof:py,render:t}};at.isValidElement=hh;at.lazy=function(t){return{$$typeof:vy,_payload:{_status:-1,_result:t},_init:Sy}};at.memo=function(t,e){return{$$typeof:gy,type:t,compare:e===void 0?null:e}};at.startTransition=function(t){var e=Ll.transition;Ll.transition={};try{t()}finally{Ll.transition=e}};at.unstable_act=Og;at.useCallback=function(t,e){return Cn.current.useCallback(t,e)};at.useContext=function(t){return Cn.current.useContext(t)};at.useDebugValue=function(){};at.useDeferredValue=function(t){return Cn.current.useDeferredValue(t)};at.useEffect=function(t,e){return Cn.current.useEffect(t,e)};at.useId=function(){return Cn.current.useId()};at.useImperativeHandle=function(t,e,n){return Cn.current.useImperativeHandle(t,e,n)};at.useInsertionEffect=function(t,e){return Cn.current.useInsertionEffect(t,e)};at.useLayoutEffect=function(t,e){return Cn.current.useLayoutEffect(t,e)};at.useMemo=function(t,e){return Cn.current.useMemo(t,e)};at.useReducer=function(t,e,n){return Cn.current.useReducer(t,e,n)};at.useRef=function(t){return Cn.current.useRef(t)};at.useState=function(t){return Cn.current.useState(t)};at.useSyncExternalStore=function(t,e,n){return Cn.current.useSyncExternalStore(t,e,n)};at.useTransition=function(){return Cn.current.useTransition()};at.version="18.3.1";bg.exports=at;var At=bg.exports;const kg=Rg(At);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ey=At,wy=Symbol.for("react.element"),Ty=Symbol.for("react.fragment"),Ay=Object.prototype.hasOwnProperty,Ry=Ey.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Cy={key:!0,ref:!0,__self:!0,__source:!0};function zg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Ay.call(e,i)&&!Cy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:wy,type:t,key:s,ref:o,props:r,_owner:Ry.current}}xu.Fragment=Ty;xu.jsx=zg;xu.jsxs=zg;Cg.exports=xu;var ae=Cg.exports,rf={},Bg={exports:{}},Yn={},Hg={exports:{}},Vg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,j){var K=z.length;z.push(j);e:for(;0<K;){var re=K-1>>>1,se=z[re];if(0<r(se,j))z[re]=j,z[K]=se,K=re;else break e}}function n(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var j=z[0],K=z.pop();if(K!==j){z[0]=K;e:for(var re=0,se=z.length,J=se>>>1;re<J;){var oe=2*(re+1)-1,me=z[oe],Ee=oe+1,Ce=z[Ee];if(0>r(me,K))Ee<se&&0>r(Ce,me)?(z[re]=Ce,z[Ee]=K,re=Ee):(z[re]=me,z[oe]=K,re=oe);else if(Ee<se&&0>r(Ce,K))z[re]=Ce,z[Ee]=K,re=Ee;else break e}}return j}function r(z,j){var K=z.sortIndex-j.sortIndex;return K!==0?K:z.id-j.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var u=[],c=[],h=1,p=null,m=3,g=!1,S=!1,E=!1,_=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,y=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(z){for(var j=n(c);j!==null;){if(j.callback===null)i(c);else if(j.startTime<=z)i(c),j.sortIndex=j.expirationTime,e(u,j);else break;j=n(c)}}function T(z){if(E=!1,x(z),!S)if(n(u)!==null)S=!0,k(F);else{var j=n(c);j!==null&&q(T,j.startTime-z)}}function F(z,j){S=!1,E&&(E=!1,f(V),V=-1),g=!0;var K=m;try{for(x(j),p=n(u);p!==null&&(!(p.expirationTime>j)||z&&!I());){var re=p.callback;if(typeof re=="function"){p.callback=null,m=p.priorityLevel;var se=re(p.expirationTime<=j);j=t.unstable_now(),typeof se=="function"?p.callback=se:p===n(u)&&i(u),x(j)}else i(u);p=n(u)}if(p!==null)var J=!0;else{var oe=n(c);oe!==null&&q(T,oe.startTime-j),J=!1}return J}finally{p=null,m=K,g=!1}}var P=!1,b=null,V=-1,R=5,M=-1;function I(){return!(t.unstable_now()-M<R)}function G(){if(b!==null){var z=t.unstable_now();M=z;var j=!0;try{j=b(!0,z)}finally{j?X():(P=!1,b=null)}}else P=!1}var X;if(typeof y=="function")X=function(){y(G)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,W=O.port2;O.port1.onmessage=G,X=function(){W.postMessage(null)}}else X=function(){_(G,0)};function k(z){b=z,P||(P=!0,X())}function q(z,j){V=_(function(){z(t.unstable_now())},j)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_continueExecution=function(){S||g||(S=!0,k(F))},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(u)},t.unstable_next=function(z){switch(m){case 1:case 2:case 3:var j=3;break;default:j=m}var K=m;m=j;try{return z()}finally{m=K}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(z,j){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var K=m;m=z;try{return j()}finally{m=K}},t.unstable_scheduleCallback=function(z,j,K){var re=t.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?re+K:re):K=re,z){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=K+se,z={id:h++,callback:j,priorityLevel:z,startTime:K,expirationTime:se,sortIndex:-1},K>re?(z.sortIndex=K,e(c,z),n(u)===null&&z===n(c)&&(E?(f(V),V=-1):E=!0,q(T,K-re))):(z.sortIndex=se,e(u,z),S||g||(S=!0,k(F))),z},t.unstable_shouldYield=I,t.unstable_wrapCallback=function(z){var j=m;return function(){var K=m;m=j;try{return z.apply(this,arguments)}finally{m=K}}}})(Vg);Hg.exports=Vg;var by=Hg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Py=At,Xn=by;function de(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Gg=new Set,oa={};function us(t,e){lo(t,e),lo(t+"Capture",e)}function lo(t,e){for(oa[t]=e,t=0;t<e.length;t++)Gg.add(e[t])}var Ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sf=Object.prototype.hasOwnProperty,Ly=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Vd={},Gd={};function Dy(t){return sf.call(Gd,t)?!0:sf.call(Vd,t)?!1:Ly.test(t)?Gd[t]=!0:(Vd[t]=!0,!1)}function Uy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Iy(t,e,n,i){if(e===null||typeof e>"u"||Uy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function bn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var dn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){dn[t]=new bn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];dn[e]=new bn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){dn[t]=new bn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){dn[t]=new bn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){dn[t]=new bn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){dn[t]=new bn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){dn[t]=new bn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){dn[t]=new bn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){dn[t]=new bn(t,5,!1,t.toLowerCase(),null,!1,!1)});var dh=/[\-:]([a-z])/g;function ph(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(dh,ph);dn[e]=new bn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(dh,ph);dn[e]=new bn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(dh,ph);dn[e]=new bn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){dn[t]=new bn(t,1,!1,t.toLowerCase(),null,!1,!1)});dn.xlinkHref=new bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){dn[t]=new bn(t,1,!1,t.toLowerCase(),null,!0,!0)});function mh(t,e,n,i){var r=dn.hasOwnProperty(e)?dn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Iy(e,n,r,i)&&(n=null),i||r===null?Dy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var tr=Py.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ga=Symbol.for("react.element"),ks=Symbol.for("react.portal"),zs=Symbol.for("react.fragment"),gh=Symbol.for("react.strict_mode"),of=Symbol.for("react.profiler"),Wg=Symbol.for("react.provider"),jg=Symbol.for("react.context"),vh=Symbol.for("react.forward_ref"),af=Symbol.for("react.suspense"),lf=Symbol.for("react.suspense_list"),_h=Symbol.for("react.memo"),cr=Symbol.for("react.lazy"),Xg=Symbol.for("react.offscreen"),Wd=Symbol.iterator;function Do(t){return t===null||typeof t!="object"?null:(t=Wd&&t[Wd]||t["@@iterator"],typeof t=="function"?t:null)}var Bt=Object.assign,$u;function jo(t){if($u===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);$u=e&&e[1]||""}return`
`+$u+t}var Ku=!1;function Zu(t,e){if(!t||Ku)return"";Ku=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var u=`
`+r[o].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=o&&0<=a);break}}}finally{Ku=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?jo(t):""}function Ny(t){switch(t.tag){case 5:return jo(t.type);case 16:return jo("Lazy");case 13:return jo("Suspense");case 19:return jo("SuspenseList");case 0:case 2:case 15:return t=Zu(t.type,!1),t;case 11:return t=Zu(t.type.render,!1),t;case 1:return t=Zu(t.type,!0),t;default:return""}}function uf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case zs:return"Fragment";case ks:return"Portal";case of:return"Profiler";case gh:return"StrictMode";case af:return"Suspense";case lf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case jg:return(t.displayName||"Context")+".Consumer";case Wg:return(t._context.displayName||"Context")+".Provider";case vh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _h:return e=t.displayName||null,e!==null?e:uf(t.type)||"Memo";case cr:e=t._payload,t=t._init;try{return uf(t(e))}catch{}}return null}function Fy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return uf(e);case 8:return e===gh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Lr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Yg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Oy(t){var e=Yg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Wa(t){t._valueTracker||(t._valueTracker=Oy(t))}function qg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Yg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Gl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function cf(t,e){var n=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function jd(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Lr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function $g(t,e){e=e.checked,e!=null&&mh(t,"checked",e,!1)}function ff(t,e){$g(t,e);var n=Lr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?hf(t,e.type,n):e.hasOwnProperty("defaultValue")&&hf(t,e.type,Lr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Xd(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function hf(t,e,n){(e!=="number"||Gl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Xo=Array.isArray;function Js(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Lr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function df(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(de(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Yd(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(de(92));if(Xo(n)){if(1<n.length)throw Error(de(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Lr(n)}}function Kg(t,e){var n=Lr(e.value),i=Lr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function qd(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Zg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Zg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ja,Qg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(ja=ja||document.createElement("div"),ja.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ja.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function aa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ko={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ky=["Webkit","ms","Moz","O"];Object.keys(Ko).forEach(function(t){ky.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ko[e]=Ko[t]})});function Jg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ko.hasOwnProperty(t)&&Ko[t]?(""+e).trim():e+"px"}function ev(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Jg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var zy=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mf(t,e){if(e){if(zy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(de(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(de(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(de(61))}if(e.style!=null&&typeof e.style!="object")throw Error(de(62))}}function gf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vf=null;function yh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _f=null,eo=null,to=null;function $d(t){if(t=Ca(t)){if(typeof _f!="function")throw Error(de(280));var e=t.stateNode;e&&(e=Tu(e),_f(t.stateNode,t.type,e))}}function tv(t){eo?to?to.push(t):to=[t]:eo=t}function nv(){if(eo){var t=eo,e=to;if(to=eo=null,$d(t),e)for(t=0;t<e.length;t++)$d(e[t])}}function iv(t,e){return t(e)}function rv(){}var Qu=!1;function sv(t,e,n){if(Qu)return t(e,n);Qu=!0;try{return iv(t,e,n)}finally{Qu=!1,(eo!==null||to!==null)&&(rv(),nv())}}function la(t,e){var n=t.stateNode;if(n===null)return null;var i=Tu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(de(231,e,typeof n));return n}var yf=!1;if(Ki)try{var Uo={};Object.defineProperty(Uo,"passive",{get:function(){yf=!0}}),window.addEventListener("test",Uo,Uo),window.removeEventListener("test",Uo,Uo)}catch{yf=!1}function By(t,e,n,i,r,s,o,a,u){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var Zo=!1,Wl=null,jl=!1,xf=null,Hy={onError:function(t){Zo=!0,Wl=t}};function Vy(t,e,n,i,r,s,o,a,u){Zo=!1,Wl=null,By.apply(Hy,arguments)}function Gy(t,e,n,i,r,s,o,a,u){if(Vy.apply(this,arguments),Zo){if(Zo){var c=Wl;Zo=!1,Wl=null}else throw Error(de(198));jl||(jl=!0,xf=c)}}function cs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function ov(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Kd(t){if(cs(t)!==t)throw Error(de(188))}function Wy(t){var e=t.alternate;if(!e){if(e=cs(t),e===null)throw Error(de(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Kd(r),t;if(s===i)return Kd(r),e;s=s.sibling}throw Error(de(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(de(189))}}if(n.alternate!==i)throw Error(de(190))}if(n.tag!==3)throw Error(de(188));return n.stateNode.current===n?t:e}function av(t){return t=Wy(t),t!==null?lv(t):null}function lv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=lv(t);if(e!==null)return e;t=t.sibling}return null}var uv=Xn.unstable_scheduleCallback,Zd=Xn.unstable_cancelCallback,jy=Xn.unstable_shouldYield,Xy=Xn.unstable_requestPaint,Gt=Xn.unstable_now,Yy=Xn.unstable_getCurrentPriorityLevel,xh=Xn.unstable_ImmediatePriority,cv=Xn.unstable_UserBlockingPriority,Xl=Xn.unstable_NormalPriority,qy=Xn.unstable_LowPriority,fv=Xn.unstable_IdlePriority,Su=null,Ui=null;function $y(t){if(Ui&&typeof Ui.onCommitFiberRoot=="function")try{Ui.onCommitFiberRoot(Su,t,void 0,(t.current.flags&128)===128)}catch{}}var Ei=Math.clz32?Math.clz32:Qy,Ky=Math.log,Zy=Math.LN2;function Qy(t){return t>>>=0,t===0?32:31-(Ky(t)/Zy|0)|0}var Xa=64,Ya=4194304;function Yo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Yl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Yo(a):(s&=o,s!==0&&(i=Yo(s)))}else o=n&~r,o!==0?i=Yo(o):s!==0&&(i=Yo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ei(e),r=1<<n,i|=t[n],e&=~r;return i}function Jy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ex(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Ei(s),a=1<<o,u=r[o];u===-1?(!(a&n)||a&i)&&(r[o]=Jy(a,e)):u<=e&&(t.expiredLanes|=a),s&=~a}}function Sf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function hv(){var t=Xa;return Xa<<=1,!(Xa&4194240)&&(Xa=64),t}function Ju(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Aa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ei(e),t[e]=n}function tx(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ei(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Sh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ei(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var vt=0;function dv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var pv,Mh,mv,gv,vv,Mf=!1,qa=[],xr=null,Sr=null,Mr=null,ua=new Map,ca=new Map,hr=[],nx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Qd(t,e){switch(t){case"focusin":case"focusout":xr=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":Mr=null;break;case"pointerover":case"pointerout":ua.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ca.delete(e.pointerId)}}function Io(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ca(e),e!==null&&Mh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function ix(t,e,n,i,r){switch(e){case"focusin":return xr=Io(xr,t,e,n,i,r),!0;case"dragenter":return Sr=Io(Sr,t,e,n,i,r),!0;case"mouseover":return Mr=Io(Mr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ua.set(s,Io(ua.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ca.set(s,Io(ca.get(s)||null,t,e,n,i,r)),!0}return!1}function _v(t){var e=qr(t.target);if(e!==null){var n=cs(e);if(n!==null){if(e=n.tag,e===13){if(e=ov(n),e!==null){t.blockedOn=e,vv(t.priority,function(){mv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Dl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Ef(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);vf=i,n.target.dispatchEvent(i),vf=null}else return e=Ca(n),e!==null&&Mh(e),t.blockedOn=n,!1;e.shift()}return!0}function Jd(t,e,n){Dl(t)&&n.delete(e)}function rx(){Mf=!1,xr!==null&&Dl(xr)&&(xr=null),Sr!==null&&Dl(Sr)&&(Sr=null),Mr!==null&&Dl(Mr)&&(Mr=null),ua.forEach(Jd),ca.forEach(Jd)}function No(t,e){t.blockedOn===e&&(t.blockedOn=null,Mf||(Mf=!0,Xn.unstable_scheduleCallback(Xn.unstable_NormalPriority,rx)))}function fa(t){function e(r){return No(r,t)}if(0<qa.length){No(qa[0],t);for(var n=1;n<qa.length;n++){var i=qa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(xr!==null&&No(xr,t),Sr!==null&&No(Sr,t),Mr!==null&&No(Mr,t),ua.forEach(e),ca.forEach(e),n=0;n<hr.length;n++)i=hr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<hr.length&&(n=hr[0],n.blockedOn===null);)_v(n),n.blockedOn===null&&hr.shift()}var no=tr.ReactCurrentBatchConfig,ql=!0;function sx(t,e,n,i){var r=vt,s=no.transition;no.transition=null;try{vt=1,Eh(t,e,n,i)}finally{vt=r,no.transition=s}}function ox(t,e,n,i){var r=vt,s=no.transition;no.transition=null;try{vt=4,Eh(t,e,n,i)}finally{vt=r,no.transition=s}}function Eh(t,e,n,i){if(ql){var r=Ef(t,e,n,i);if(r===null)uc(t,e,i,$l,n),Qd(t,i);else if(ix(r,t,e,n,i))i.stopPropagation();else if(Qd(t,i),e&4&&-1<nx.indexOf(t)){for(;r!==null;){var s=Ca(r);if(s!==null&&pv(s),s=Ef(t,e,n,i),s===null&&uc(t,e,i,$l,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else uc(t,e,i,null,n)}}var $l=null;function Ef(t,e,n,i){if($l=null,t=yh(i),t=qr(t),t!==null)if(e=cs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=ov(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return $l=t,null}function yv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Yy()){case xh:return 1;case cv:return 4;case Xl:case qy:return 16;case fv:return 536870912;default:return 16}default:return 16}}var pr=null,wh=null,Ul=null;function xv(){if(Ul)return Ul;var t,e=wh,n=e.length,i,r="value"in pr?pr.value:pr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Ul=r.slice(t,1<i?1-i:void 0)}function Il(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function $a(){return!0}function ep(){return!1}function qn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?$a:ep,this.isPropagationStopped=ep,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=$a)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=$a)},persist:function(){},isPersistent:$a}),e}var Mo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Th=qn(Mo),Ra=Bt({},Mo,{view:0,detail:0}),ax=qn(Ra),ec,tc,Fo,Mu=Bt({},Ra,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ah,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Fo&&(Fo&&t.type==="mousemove"?(ec=t.screenX-Fo.screenX,tc=t.screenY-Fo.screenY):tc=ec=0,Fo=t),ec)},movementY:function(t){return"movementY"in t?t.movementY:tc}}),tp=qn(Mu),lx=Bt({},Mu,{dataTransfer:0}),ux=qn(lx),cx=Bt({},Ra,{relatedTarget:0}),nc=qn(cx),fx=Bt({},Mo,{animationName:0,elapsedTime:0,pseudoElement:0}),hx=qn(fx),dx=Bt({},Mo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),px=qn(dx),mx=Bt({},Mo,{data:0}),np=qn(mx),gx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_x={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_x[t])?!!e[t]:!1}function Ah(){return yx}var xx=Bt({},Ra,{key:function(t){if(t.key){var e=gx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Il(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?vx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ah,charCode:function(t){return t.type==="keypress"?Il(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Il(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Sx=qn(xx),Mx=Bt({},Mu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ip=qn(Mx),Ex=Bt({},Ra,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ah}),wx=qn(Ex),Tx=Bt({},Mo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ax=qn(Tx),Rx=Bt({},Mu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Cx=qn(Rx),bx=[9,13,27,32],Rh=Ki&&"CompositionEvent"in window,Qo=null;Ki&&"documentMode"in document&&(Qo=document.documentMode);var Px=Ki&&"TextEvent"in window&&!Qo,Sv=Ki&&(!Rh||Qo&&8<Qo&&11>=Qo),rp=" ",sp=!1;function Mv(t,e){switch(t){case"keyup":return bx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ev(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Bs=!1;function Lx(t,e){switch(t){case"compositionend":return Ev(e);case"keypress":return e.which!==32?null:(sp=!0,rp);case"textInput":return t=e.data,t===rp&&sp?null:t;default:return null}}function Dx(t,e){if(Bs)return t==="compositionend"||!Rh&&Mv(t,e)?(t=xv(),Ul=wh=pr=null,Bs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Sv&&e.locale!=="ko"?null:e.data;default:return null}}var Ux={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function op(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Ux[t.type]:e==="textarea"}function wv(t,e,n,i){tv(i),e=Kl(e,"onChange"),0<e.length&&(n=new Th("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Jo=null,ha=null;function Ix(t){Nv(t,0)}function Eu(t){var e=Gs(t);if(qg(e))return t}function Nx(t,e){if(t==="change")return e}var Tv=!1;if(Ki){var ic;if(Ki){var rc="oninput"in document;if(!rc){var ap=document.createElement("div");ap.setAttribute("oninput","return;"),rc=typeof ap.oninput=="function"}ic=rc}else ic=!1;Tv=ic&&(!document.documentMode||9<document.documentMode)}function lp(){Jo&&(Jo.detachEvent("onpropertychange",Av),ha=Jo=null)}function Av(t){if(t.propertyName==="value"&&Eu(ha)){var e=[];wv(e,ha,t,yh(t)),sv(Ix,e)}}function Fx(t,e,n){t==="focusin"?(lp(),Jo=e,ha=n,Jo.attachEvent("onpropertychange",Av)):t==="focusout"&&lp()}function Ox(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Eu(ha)}function kx(t,e){if(t==="click")return Eu(e)}function zx(t,e){if(t==="input"||t==="change")return Eu(e)}function Bx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ti=typeof Object.is=="function"?Object.is:Bx;function da(t,e){if(Ti(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!sf.call(e,r)||!Ti(t[r],e[r]))return!1}return!0}function up(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function cp(t,e){var n=up(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=up(n)}}function Rv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Rv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Cv(){for(var t=window,e=Gl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Gl(t.document)}return e}function Ch(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Hx(t){var e=Cv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Rv(n.ownerDocument.documentElement,n)){if(i!==null&&Ch(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=cp(n,s);var o=cp(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Vx=Ki&&"documentMode"in document&&11>=document.documentMode,Hs=null,wf=null,ea=null,Tf=!1;function fp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Tf||Hs==null||Hs!==Gl(i)||(i=Hs,"selectionStart"in i&&Ch(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ea&&da(ea,i)||(ea=i,i=Kl(wf,"onSelect"),0<i.length&&(e=new Th("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Hs)))}function Ka(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Vs={animationend:Ka("Animation","AnimationEnd"),animationiteration:Ka("Animation","AnimationIteration"),animationstart:Ka("Animation","AnimationStart"),transitionend:Ka("Transition","TransitionEnd")},sc={},bv={};Ki&&(bv=document.createElement("div").style,"AnimationEvent"in window||(delete Vs.animationend.animation,delete Vs.animationiteration.animation,delete Vs.animationstart.animation),"TransitionEvent"in window||delete Vs.transitionend.transition);function wu(t){if(sc[t])return sc[t];if(!Vs[t])return t;var e=Vs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in bv)return sc[t]=e[n];return t}var Pv=wu("animationend"),Lv=wu("animationiteration"),Dv=wu("animationstart"),Uv=wu("transitionend"),Iv=new Map,hp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ir(t,e){Iv.set(t,e),us(e,[t])}for(var oc=0;oc<hp.length;oc++){var ac=hp[oc],Gx=ac.toLowerCase(),Wx=ac[0].toUpperCase()+ac.slice(1);Ir(Gx,"on"+Wx)}Ir(Pv,"onAnimationEnd");Ir(Lv,"onAnimationIteration");Ir(Dv,"onAnimationStart");Ir("dblclick","onDoubleClick");Ir("focusin","onFocus");Ir("focusout","onBlur");Ir(Uv,"onTransitionEnd");lo("onMouseEnter",["mouseout","mouseover"]);lo("onMouseLeave",["mouseout","mouseover"]);lo("onPointerEnter",["pointerout","pointerover"]);lo("onPointerLeave",["pointerout","pointerover"]);us("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));us("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));us("onBeforeInput",["compositionend","keypress","textInput","paste"]);us("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));us("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));us("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jx=new Set("cancel close invalid load scroll toggle".split(" ").concat(qo));function dp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Gy(i,e,void 0,t),t.currentTarget=null}function Nv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],u=a.instance,c=a.currentTarget;if(a=a.listener,u!==s&&r.isPropagationStopped())break e;dp(r,a,c),s=u}else for(o=0;o<i.length;o++){if(a=i[o],u=a.instance,c=a.currentTarget,a=a.listener,u!==s&&r.isPropagationStopped())break e;dp(r,a,c),s=u}}}if(jl)throw t=xf,jl=!1,xf=null,t}function bt(t,e){var n=e[Pf];n===void 0&&(n=e[Pf]=new Set);var i=t+"__bubble";n.has(i)||(Fv(e,t,2,!1),n.add(i))}function lc(t,e,n){var i=0;e&&(i|=4),Fv(n,t,i,e)}var Za="_reactListening"+Math.random().toString(36).slice(2);function pa(t){if(!t[Za]){t[Za]=!0,Gg.forEach(function(n){n!=="selectionchange"&&(jx.has(n)||lc(n,!1,t),lc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Za]||(e[Za]=!0,lc("selectionchange",!1,e))}}function Fv(t,e,n,i){switch(yv(e)){case 1:var r=sx;break;case 4:r=ox;break;default:r=Eh}n=r.bind(null,e,n,t),r=void 0,!yf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function uc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===r||u.nodeType===8&&u.parentNode===r))return;o=o.return}for(;a!==null;){if(o=qr(a),o===null)return;if(u=o.tag,u===5||u===6){i=s=o;continue e}a=a.parentNode}}i=i.return}sv(function(){var c=s,h=yh(n),p=[];e:{var m=Iv.get(t);if(m!==void 0){var g=Th,S=t;switch(t){case"keypress":if(Il(n)===0)break e;case"keydown":case"keyup":g=Sx;break;case"focusin":S="focus",g=nc;break;case"focusout":S="blur",g=nc;break;case"beforeblur":case"afterblur":g=nc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=tp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=wx;break;case Pv:case Lv:case Dv:g=hx;break;case Uv:g=Ax;break;case"scroll":g=ax;break;case"wheel":g=Cx;break;case"copy":case"cut":case"paste":g=px;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=ip}var E=(e&4)!==0,_=!E&&t==="scroll",f=E?m!==null?m+"Capture":null:m;E=[];for(var y=c,x;y!==null;){x=y;var T=x.stateNode;if(x.tag===5&&T!==null&&(x=T,f!==null&&(T=la(y,f),T!=null&&E.push(ma(y,T,x)))),_)break;y=y.return}0<E.length&&(m=new g(m,S,null,n,h),p.push({event:m,listeners:E}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",m&&n!==vf&&(S=n.relatedTarget||n.fromElement)&&(qr(S)||S[Zi]))break e;if((g||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,g?(S=n.relatedTarget||n.toElement,g=c,S=S?qr(S):null,S!==null&&(_=cs(S),S!==_||S.tag!==5&&S.tag!==6)&&(S=null)):(g=null,S=c),g!==S)){if(E=tp,T="onMouseLeave",f="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(E=ip,T="onPointerLeave",f="onPointerEnter",y="pointer"),_=g==null?m:Gs(g),x=S==null?m:Gs(S),m=new E(T,y+"leave",g,n,h),m.target=_,m.relatedTarget=x,T=null,qr(h)===c&&(E=new E(f,y+"enter",S,n,h),E.target=x,E.relatedTarget=_,T=E),_=T,g&&S)t:{for(E=g,f=S,y=0,x=E;x;x=Ss(x))y++;for(x=0,T=f;T;T=Ss(T))x++;for(;0<y-x;)E=Ss(E),y--;for(;0<x-y;)f=Ss(f),x--;for(;y--;){if(E===f||f!==null&&E===f.alternate)break t;E=Ss(E),f=Ss(f)}E=null}else E=null;g!==null&&pp(p,m,g,E,!1),S!==null&&_!==null&&pp(p,_,S,E,!0)}}e:{if(m=c?Gs(c):window,g=m.nodeName&&m.nodeName.toLowerCase(),g==="select"||g==="input"&&m.type==="file")var F=Nx;else if(op(m))if(Tv)F=zx;else{F=Ox;var P=Fx}else(g=m.nodeName)&&g.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(F=kx);if(F&&(F=F(t,c))){wv(p,F,n,h);break e}P&&P(t,m,c),t==="focusout"&&(P=m._wrapperState)&&P.controlled&&m.type==="number"&&hf(m,"number",m.value)}switch(P=c?Gs(c):window,t){case"focusin":(op(P)||P.contentEditable==="true")&&(Hs=P,wf=c,ea=null);break;case"focusout":ea=wf=Hs=null;break;case"mousedown":Tf=!0;break;case"contextmenu":case"mouseup":case"dragend":Tf=!1,fp(p,n,h);break;case"selectionchange":if(Vx)break;case"keydown":case"keyup":fp(p,n,h)}var b;if(Rh)e:{switch(t){case"compositionstart":var V="onCompositionStart";break e;case"compositionend":V="onCompositionEnd";break e;case"compositionupdate":V="onCompositionUpdate";break e}V=void 0}else Bs?Mv(t,n)&&(V="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(V="onCompositionStart");V&&(Sv&&n.locale!=="ko"&&(Bs||V!=="onCompositionStart"?V==="onCompositionEnd"&&Bs&&(b=xv()):(pr=h,wh="value"in pr?pr.value:pr.textContent,Bs=!0)),P=Kl(c,V),0<P.length&&(V=new np(V,t,null,n,h),p.push({event:V,listeners:P}),b?V.data=b:(b=Ev(n),b!==null&&(V.data=b)))),(b=Px?Lx(t,n):Dx(t,n))&&(c=Kl(c,"onBeforeInput"),0<c.length&&(h=new np("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:c}),h.data=b))}Nv(p,e)})}function ma(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Kl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=la(t,n),s!=null&&i.unshift(ma(t,s,r)),s=la(t,e),s!=null&&i.push(ma(t,s,r))),t=t.return}return i}function Ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function pp(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,u=a.alternate,c=a.stateNode;if(u!==null&&u===i)break;a.tag===5&&c!==null&&(a=c,r?(u=la(n,s),u!=null&&o.unshift(ma(n,u,a))):r||(u=la(n,s),u!=null&&o.push(ma(n,u,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Xx=/\r\n?/g,Yx=/\u0000|\uFFFD/g;function mp(t){return(typeof t=="string"?t:""+t).replace(Xx,`
`).replace(Yx,"")}function Qa(t,e,n){if(e=mp(e),mp(t)!==e&&n)throw Error(de(425))}function Zl(){}var Af=null,Rf=null;function Cf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bf=typeof setTimeout=="function"?setTimeout:void 0,qx=typeof clearTimeout=="function"?clearTimeout:void 0,gp=typeof Promise=="function"?Promise:void 0,$x=typeof queueMicrotask=="function"?queueMicrotask:typeof gp<"u"?function(t){return gp.resolve(null).then(t).catch(Kx)}:bf;function Kx(t){setTimeout(function(){throw t})}function cc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),fa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);fa(e)}function Er(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function vp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Eo=Math.random().toString(36).slice(2),Li="__reactFiber$"+Eo,ga="__reactProps$"+Eo,Zi="__reactContainer$"+Eo,Pf="__reactEvents$"+Eo,Zx="__reactListeners$"+Eo,Qx="__reactHandles$"+Eo;function qr(t){var e=t[Li];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Zi]||n[Li]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=vp(t);t!==null;){if(n=t[Li])return n;t=vp(t)}return e}t=n,n=t.parentNode}return null}function Ca(t){return t=t[Li]||t[Zi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Gs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(de(33))}function Tu(t){return t[ga]||null}var Lf=[],Ws=-1;function Nr(t){return{current:t}}function Lt(t){0>Ws||(t.current=Lf[Ws],Lf[Ws]=null,Ws--)}function Rt(t,e){Ws++,Lf[Ws]=t.current,t.current=e}var Dr={},xn=Nr(Dr),Nn=Nr(!1),ns=Dr;function uo(t,e){var n=t.type.contextTypes;if(!n)return Dr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Fn(t){return t=t.childContextTypes,t!=null}function Ql(){Lt(Nn),Lt(xn)}function _p(t,e,n){if(xn.current!==Dr)throw Error(de(168));Rt(xn,e),Rt(Nn,n)}function Ov(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(de(108,Fy(t)||"Unknown",r));return Bt({},n,i)}function Jl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Dr,ns=xn.current,Rt(xn,t),Rt(Nn,Nn.current),!0}function yp(t,e,n){var i=t.stateNode;if(!i)throw Error(de(169));n?(t=Ov(t,e,ns),i.__reactInternalMemoizedMergedChildContext=t,Lt(Nn),Lt(xn),Rt(xn,t)):Lt(Nn),Rt(Nn,n)}var ji=null,Au=!1,fc=!1;function kv(t){ji===null?ji=[t]:ji.push(t)}function Jx(t){Au=!0,kv(t)}function Fr(){if(!fc&&ji!==null){fc=!0;var t=0,e=vt;try{var n=ji;for(vt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ji=null,Au=!1}catch(r){throw ji!==null&&(ji=ji.slice(t+1)),uv(xh,Fr),r}finally{vt=e,fc=!1}}return null}var js=[],Xs=0,eu=null,tu=0,Jn=[],ei=0,is=null,Xi=1,Yi="";function Vr(t,e){js[Xs++]=tu,js[Xs++]=eu,eu=t,tu=e}function zv(t,e,n){Jn[ei++]=Xi,Jn[ei++]=Yi,Jn[ei++]=is,is=t;var i=Xi;t=Yi;var r=32-Ei(i)-1;i&=~(1<<r),n+=1;var s=32-Ei(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Xi=1<<32-Ei(e)+r|n<<r|i,Yi=s+t}else Xi=1<<s|n<<r|i,Yi=t}function bh(t){t.return!==null&&(Vr(t,1),zv(t,1,0))}function Ph(t){for(;t===eu;)eu=js[--Xs],js[Xs]=null,tu=js[--Xs],js[Xs]=null;for(;t===is;)is=Jn[--ei],Jn[ei]=null,Yi=Jn[--ei],Jn[ei]=null,Xi=Jn[--ei],Jn[ei]=null}var Wn=null,Gn=null,It=!1,_i=null;function Bv(t,e){var n=oi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function xp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Wn=t,Gn=Er(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Wn=t,Gn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=is!==null?{id:Xi,overflow:Yi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=oi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Wn=t,Gn=null,!0):!1;default:return!1}}function Df(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Uf(t){if(It){var e=Gn;if(e){var n=e;if(!xp(t,e)){if(Df(t))throw Error(de(418));e=Er(n.nextSibling);var i=Wn;e&&xp(t,e)?Bv(i,n):(t.flags=t.flags&-4097|2,It=!1,Wn=t)}}else{if(Df(t))throw Error(de(418));t.flags=t.flags&-4097|2,It=!1,Wn=t}}}function Sp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Wn=t}function Ja(t){if(t!==Wn)return!1;if(!It)return Sp(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Cf(t.type,t.memoizedProps)),e&&(e=Gn)){if(Df(t))throw Hv(),Error(de(418));for(;e;)Bv(t,e),e=Er(e.nextSibling)}if(Sp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(de(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Gn=Er(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Gn=null}}else Gn=Wn?Er(t.stateNode.nextSibling):null;return!0}function Hv(){for(var t=Gn;t;)t=Er(t.nextSibling)}function co(){Gn=Wn=null,It=!1}function Lh(t){_i===null?_i=[t]:_i.push(t)}var eS=tr.ReactCurrentBatchConfig;function Oo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(de(309));var i=n.stateNode}if(!i)throw Error(de(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(de(284));if(!n._owner)throw Error(de(290,t))}return t}function el(t,e){throw t=Object.prototype.toString.call(e),Error(de(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Mp(t){var e=t._init;return e(t._payload)}function Vv(t){function e(f,y){if(t){var x=f.deletions;x===null?(f.deletions=[y],f.flags|=16):x.push(y)}}function n(f,y){if(!t)return null;for(;y!==null;)e(f,y),y=y.sibling;return null}function i(f,y){for(f=new Map;y!==null;)y.key!==null?f.set(y.key,y):f.set(y.index,y),y=y.sibling;return f}function r(f,y){return f=Rr(f,y),f.index=0,f.sibling=null,f}function s(f,y,x){return f.index=x,t?(x=f.alternate,x!==null?(x=x.index,x<y?(f.flags|=2,y):x):(f.flags|=2,y)):(f.flags|=1048576,y)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,y,x,T){return y===null||y.tag!==6?(y=_c(x,f.mode,T),y.return=f,y):(y=r(y,x),y.return=f,y)}function u(f,y,x,T){var F=x.type;return F===zs?h(f,y,x.props.children,T,x.key):y!==null&&(y.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===cr&&Mp(F)===y.type)?(T=r(y,x.props),T.ref=Oo(f,y,x),T.return=f,T):(T=Hl(x.type,x.key,x.props,null,f.mode,T),T.ref=Oo(f,y,x),T.return=f,T)}function c(f,y,x,T){return y===null||y.tag!==4||y.stateNode.containerInfo!==x.containerInfo||y.stateNode.implementation!==x.implementation?(y=yc(x,f.mode,T),y.return=f,y):(y=r(y,x.children||[]),y.return=f,y)}function h(f,y,x,T,F){return y===null||y.tag!==7?(y=Qr(x,f.mode,T,F),y.return=f,y):(y=r(y,x),y.return=f,y)}function p(f,y,x){if(typeof y=="string"&&y!==""||typeof y=="number")return y=_c(""+y,f.mode,x),y.return=f,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ga:return x=Hl(y.type,y.key,y.props,null,f.mode,x),x.ref=Oo(f,null,y),x.return=f,x;case ks:return y=yc(y,f.mode,x),y.return=f,y;case cr:var T=y._init;return p(f,T(y._payload),x)}if(Xo(y)||Do(y))return y=Qr(y,f.mode,x,null),y.return=f,y;el(f,y)}return null}function m(f,y,x,T){var F=y!==null?y.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return F!==null?null:a(f,y,""+x,T);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ga:return x.key===F?u(f,y,x,T):null;case ks:return x.key===F?c(f,y,x,T):null;case cr:return F=x._init,m(f,y,F(x._payload),T)}if(Xo(x)||Do(x))return F!==null?null:h(f,y,x,T,null);el(f,x)}return null}function g(f,y,x,T,F){if(typeof T=="string"&&T!==""||typeof T=="number")return f=f.get(x)||null,a(y,f,""+T,F);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Ga:return f=f.get(T.key===null?x:T.key)||null,u(y,f,T,F);case ks:return f=f.get(T.key===null?x:T.key)||null,c(y,f,T,F);case cr:var P=T._init;return g(f,y,x,P(T._payload),F)}if(Xo(T)||Do(T))return f=f.get(x)||null,h(y,f,T,F,null);el(y,T)}return null}function S(f,y,x,T){for(var F=null,P=null,b=y,V=y=0,R=null;b!==null&&V<x.length;V++){b.index>V?(R=b,b=null):R=b.sibling;var M=m(f,b,x[V],T);if(M===null){b===null&&(b=R);break}t&&b&&M.alternate===null&&e(f,b),y=s(M,y,V),P===null?F=M:P.sibling=M,P=M,b=R}if(V===x.length)return n(f,b),It&&Vr(f,V),F;if(b===null){for(;V<x.length;V++)b=p(f,x[V],T),b!==null&&(y=s(b,y,V),P===null?F=b:P.sibling=b,P=b);return It&&Vr(f,V),F}for(b=i(f,b);V<x.length;V++)R=g(b,f,V,x[V],T),R!==null&&(t&&R.alternate!==null&&b.delete(R.key===null?V:R.key),y=s(R,y,V),P===null?F=R:P.sibling=R,P=R);return t&&b.forEach(function(I){return e(f,I)}),It&&Vr(f,V),F}function E(f,y,x,T){var F=Do(x);if(typeof F!="function")throw Error(de(150));if(x=F.call(x),x==null)throw Error(de(151));for(var P=F=null,b=y,V=y=0,R=null,M=x.next();b!==null&&!M.done;V++,M=x.next()){b.index>V?(R=b,b=null):R=b.sibling;var I=m(f,b,M.value,T);if(I===null){b===null&&(b=R);break}t&&b&&I.alternate===null&&e(f,b),y=s(I,y,V),P===null?F=I:P.sibling=I,P=I,b=R}if(M.done)return n(f,b),It&&Vr(f,V),F;if(b===null){for(;!M.done;V++,M=x.next())M=p(f,M.value,T),M!==null&&(y=s(M,y,V),P===null?F=M:P.sibling=M,P=M);return It&&Vr(f,V),F}for(b=i(f,b);!M.done;V++,M=x.next())M=g(b,f,V,M.value,T),M!==null&&(t&&M.alternate!==null&&b.delete(M.key===null?V:M.key),y=s(M,y,V),P===null?F=M:P.sibling=M,P=M);return t&&b.forEach(function(G){return e(f,G)}),It&&Vr(f,V),F}function _(f,y,x,T){if(typeof x=="object"&&x!==null&&x.type===zs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Ga:e:{for(var F=x.key,P=y;P!==null;){if(P.key===F){if(F=x.type,F===zs){if(P.tag===7){n(f,P.sibling),y=r(P,x.props.children),y.return=f,f=y;break e}}else if(P.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===cr&&Mp(F)===P.type){n(f,P.sibling),y=r(P,x.props),y.ref=Oo(f,P,x),y.return=f,f=y;break e}n(f,P);break}else e(f,P);P=P.sibling}x.type===zs?(y=Qr(x.props.children,f.mode,T,x.key),y.return=f,f=y):(T=Hl(x.type,x.key,x.props,null,f.mode,T),T.ref=Oo(f,y,x),T.return=f,f=T)}return o(f);case ks:e:{for(P=x.key;y!==null;){if(y.key===P)if(y.tag===4&&y.stateNode.containerInfo===x.containerInfo&&y.stateNode.implementation===x.implementation){n(f,y.sibling),y=r(y,x.children||[]),y.return=f,f=y;break e}else{n(f,y);break}else e(f,y);y=y.sibling}y=yc(x,f.mode,T),y.return=f,f=y}return o(f);case cr:return P=x._init,_(f,y,P(x._payload),T)}if(Xo(x))return S(f,y,x,T);if(Do(x))return E(f,y,x,T);el(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,y!==null&&y.tag===6?(n(f,y.sibling),y=r(y,x),y.return=f,f=y):(n(f,y),y=_c(x,f.mode,T),y.return=f,f=y),o(f)):n(f,y)}return _}var fo=Vv(!0),Gv=Vv(!1),nu=Nr(null),iu=null,Ys=null,Dh=null;function Uh(){Dh=Ys=iu=null}function Ih(t){var e=nu.current;Lt(nu),t._currentValue=e}function If(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function io(t,e){iu=t,Dh=Ys=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(In=!0),t.firstContext=null)}function ui(t){var e=t._currentValue;if(Dh!==t)if(t={context:t,memoizedValue:e,next:null},Ys===null){if(iu===null)throw Error(de(308));Ys=t,iu.dependencies={lanes:0,firstContext:t}}else Ys=Ys.next=t;return e}var $r=null;function Nh(t){$r===null?$r=[t]:$r.push(t)}function Wv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Nh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Qi(t,i)}function Qi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var fr=!1;function Fh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function jv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function $i(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function wr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ut&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Qi(t,n)}return r=i.interleaved,r===null?(e.next=e,Nh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Qi(t,n)}function Nl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Sh(t,n)}}function Ep(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ru(t,e,n,i){var r=t.updateQueue;fr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var u=a,c=u.next;u.next=null,o===null?s=c:o.next=c,o=u;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=u))}if(s!==null){var p=r.baseState;o=0,h=c=u=null,a=s;do{var m=a.lane,g=a.eventTime;if((i&m)===m){h!==null&&(h=h.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var S=t,E=a;switch(m=e,g=n,E.tag){case 1:if(S=E.payload,typeof S=="function"){p=S.call(g,p,m);break e}p=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=E.payload,m=typeof S=="function"?S.call(g,p,m):S,m==null)break e;p=Bt({},p,m);break e;case 2:fr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=r.effects,m===null?r.effects=[a]:m.push(a))}else g={eventTime:g,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=g,u=p):h=h.next=g,o|=m;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;m=a,a=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(h===null&&(u=p),r.baseState=u,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ss|=o,t.lanes=o,t.memoizedState=p}}function wp(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(de(191,r));r.call(i)}}}var ba={},Ii=Nr(ba),va=Nr(ba),_a=Nr(ba);function Kr(t){if(t===ba)throw Error(de(174));return t}function Oh(t,e){switch(Rt(_a,e),Rt(va,t),Rt(Ii,ba),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:pf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=pf(e,t)}Lt(Ii),Rt(Ii,e)}function ho(){Lt(Ii),Lt(va),Lt(_a)}function Xv(t){Kr(_a.current);var e=Kr(Ii.current),n=pf(e,t.type);e!==n&&(Rt(va,t),Rt(Ii,n))}function kh(t){va.current===t&&(Lt(Ii),Lt(va))}var Ot=Nr(0);function su(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var hc=[];function zh(){for(var t=0;t<hc.length;t++)hc[t]._workInProgressVersionPrimary=null;hc.length=0}var Fl=tr.ReactCurrentDispatcher,dc=tr.ReactCurrentBatchConfig,rs=0,kt=null,Kt=null,nn=null,ou=!1,ta=!1,ya=0,tS=0;function mn(){throw Error(de(321))}function Bh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ti(t[n],e[n]))return!1;return!0}function Hh(t,e,n,i,r,s){if(rs=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Fl.current=t===null||t.memoizedState===null?sS:oS,t=n(i,r),ta){s=0;do{if(ta=!1,ya=0,25<=s)throw Error(de(301));s+=1,nn=Kt=null,e.updateQueue=null,Fl.current=aS,t=n(i,r)}while(ta)}if(Fl.current=au,e=Kt!==null&&Kt.next!==null,rs=0,nn=Kt=kt=null,ou=!1,e)throw Error(de(300));return t}function Vh(){var t=ya!==0;return ya=0,t}function bi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?kt.memoizedState=nn=t:nn=nn.next=t,nn}function ci(){if(Kt===null){var t=kt.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var e=nn===null?kt.memoizedState:nn.next;if(e!==null)nn=e,Kt=t;else{if(t===null)throw Error(de(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},nn===null?kt.memoizedState=nn=t:nn=nn.next=t}return nn}function xa(t,e){return typeof e=="function"?e(t):e}function pc(t){var e=ci(),n=e.queue;if(n===null)throw Error(de(311));n.lastRenderedReducer=t;var i=Kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,u=null,c=s;do{var h=c.lane;if((rs&h)===h)u!==null&&(u=u.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var p={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};u===null?(a=u=p,o=i):u=u.next=p,kt.lanes|=h,ss|=h}c=c.next}while(c!==null&&c!==s);u===null?o=i:u.next=a,Ti(i,e.memoizedState)||(In=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=u,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,kt.lanes|=s,ss|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function mc(t){var e=ci(),n=e.queue;if(n===null)throw Error(de(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Ti(s,e.memoizedState)||(In=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Yv(){}function qv(t,e){var n=kt,i=ci(),r=e(),s=!Ti(i.memoizedState,r);if(s&&(i.memoizedState=r,In=!0),i=i.queue,Gh(Zv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||nn!==null&&nn.memoizedState.tag&1){if(n.flags|=2048,Sa(9,Kv.bind(null,n,i,r,e),void 0,null),sn===null)throw Error(de(349));rs&30||$v(n,e,r)}return r}function $v(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Kv(t,e,n,i){e.value=n,e.getSnapshot=i,Qv(e)&&Jv(t)}function Zv(t,e,n){return n(function(){Qv(e)&&Jv(t)})}function Qv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ti(t,n)}catch{return!0}}function Jv(t){var e=Qi(t,1);e!==null&&wi(e,t,1,-1)}function Tp(t){var e=bi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:t},e.queue=t,t=t.dispatch=rS.bind(null,kt,t),[e.memoizedState,t]}function Sa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function e0(){return ci().memoizedState}function Ol(t,e,n,i){var r=bi();kt.flags|=t,r.memoizedState=Sa(1|e,n,void 0,i===void 0?null:i)}function Ru(t,e,n,i){var r=ci();i=i===void 0?null:i;var s=void 0;if(Kt!==null){var o=Kt.memoizedState;if(s=o.destroy,i!==null&&Bh(i,o.deps)){r.memoizedState=Sa(e,n,s,i);return}}kt.flags|=t,r.memoizedState=Sa(1|e,n,s,i)}function Ap(t,e){return Ol(8390656,8,t,e)}function Gh(t,e){return Ru(2048,8,t,e)}function t0(t,e){return Ru(4,2,t,e)}function n0(t,e){return Ru(4,4,t,e)}function i0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function r0(t,e,n){return n=n!=null?n.concat([t]):null,Ru(4,4,i0.bind(null,e,t),n)}function Wh(){}function s0(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Bh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function o0(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Bh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function a0(t,e,n){return rs&21?(Ti(n,e)||(n=hv(),kt.lanes|=n,ss|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,In=!0),t.memoizedState=n)}function nS(t,e){var n=vt;vt=n!==0&&4>n?n:4,t(!0);var i=dc.transition;dc.transition={};try{t(!1),e()}finally{vt=n,dc.transition=i}}function l0(){return ci().memoizedState}function iS(t,e,n){var i=Ar(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},u0(t))c0(e,n);else if(n=Wv(t,e,n,i),n!==null){var r=Rn();wi(n,t,i,r),f0(n,e,i)}}function rS(t,e,n){var i=Ar(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(u0(t))c0(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Ti(a,o)){var u=e.interleaved;u===null?(r.next=r,Nh(e)):(r.next=u.next,u.next=r),e.interleaved=r;return}}catch{}finally{}n=Wv(t,e,r,i),n!==null&&(r=Rn(),wi(n,t,i,r),f0(n,e,i))}}function u0(t){var e=t.alternate;return t===kt||e!==null&&e===kt}function c0(t,e){ta=ou=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function f0(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Sh(t,n)}}var au={readContext:ui,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},sS={readContext:ui,useCallback:function(t,e){return bi().memoizedState=[t,e===void 0?null:e],t},useContext:ui,useEffect:Ap,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ol(4194308,4,i0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ol(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ol(4,2,t,e)},useMemo:function(t,e){var n=bi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=bi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=iS.bind(null,kt,t),[i.memoizedState,t]},useRef:function(t){var e=bi();return t={current:t},e.memoizedState=t},useState:Tp,useDebugValue:Wh,useDeferredValue:function(t){return bi().memoizedState=t},useTransition:function(){var t=Tp(!1),e=t[0];return t=nS.bind(null,t[1]),bi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=kt,r=bi();if(It){if(n===void 0)throw Error(de(407));n=n()}else{if(n=e(),sn===null)throw Error(de(349));rs&30||$v(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Ap(Zv.bind(null,i,s,t),[t]),i.flags|=2048,Sa(9,Kv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=bi(),e=sn.identifierPrefix;if(It){var n=Yi,i=Xi;n=(i&~(1<<32-Ei(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ya++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=tS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},oS={readContext:ui,useCallback:s0,useContext:ui,useEffect:Gh,useImperativeHandle:r0,useInsertionEffect:t0,useLayoutEffect:n0,useMemo:o0,useReducer:pc,useRef:e0,useState:function(){return pc(xa)},useDebugValue:Wh,useDeferredValue:function(t){var e=ci();return a0(e,Kt.memoizedState,t)},useTransition:function(){var t=pc(xa)[0],e=ci().memoizedState;return[t,e]},useMutableSource:Yv,useSyncExternalStore:qv,useId:l0,unstable_isNewReconciler:!1},aS={readContext:ui,useCallback:s0,useContext:ui,useEffect:Gh,useImperativeHandle:r0,useInsertionEffect:t0,useLayoutEffect:n0,useMemo:o0,useReducer:mc,useRef:e0,useState:function(){return mc(xa)},useDebugValue:Wh,useDeferredValue:function(t){var e=ci();return Kt===null?e.memoizedState=t:a0(e,Kt.memoizedState,t)},useTransition:function(){var t=mc(xa)[0],e=ci().memoizedState;return[t,e]},useMutableSource:Yv,useSyncExternalStore:qv,useId:l0,unstable_isNewReconciler:!1};function gi(t,e){if(t&&t.defaultProps){e=Bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Nf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Cu={isMounted:function(t){return(t=t._reactInternals)?cs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=Ar(t),s=$i(i,r);s.payload=e,n!=null&&(s.callback=n),e=wr(t,s,r),e!==null&&(wi(e,t,r,i),Nl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=Ar(t),s=$i(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=wr(t,s,r),e!==null&&(wi(e,t,r,i),Nl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Rn(),i=Ar(t),r=$i(n,i);r.tag=2,e!=null&&(r.callback=e),e=wr(t,r,i),e!==null&&(wi(e,t,i,n),Nl(e,t,i))}};function Rp(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!da(n,i)||!da(r,s):!0}function h0(t,e,n){var i=!1,r=Dr,s=e.contextType;return typeof s=="object"&&s!==null?s=ui(s):(r=Fn(e)?ns:xn.current,i=e.contextTypes,s=(i=i!=null)?uo(t,r):Dr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Cu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Cp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Cu.enqueueReplaceState(e,e.state,null)}function Ff(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Fh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ui(s):(s=Fn(e)?ns:xn.current,r.context=uo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Nf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Cu.enqueueReplaceState(r,r.state,null),ru(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function po(t,e){try{var n="",i=e;do n+=Ny(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function gc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Of(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var lS=typeof WeakMap=="function"?WeakMap:Map;function d0(t,e,n){n=$i(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){uu||(uu=!0,Yf=i),Of(t,e)},n}function p0(t,e,n){n=$i(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Of(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Of(t,e),typeof i!="function"&&(Tr===null?Tr=new Set([this]):Tr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function bp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new lS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=MS.bind(null,t,e,n),e.then(t,t))}function Pp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Lp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=$i(-1,1),e.tag=2,wr(n,e,1))),n.lanes|=1),t)}var uS=tr.ReactCurrentOwner,In=!1;function Tn(t,e,n,i){e.child=t===null?Gv(e,null,n,i):fo(e,t.child,n,i)}function Dp(t,e,n,i,r){n=n.render;var s=e.ref;return io(e,r),i=Hh(t,e,n,i,s,r),n=Vh(),t!==null&&!In?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(It&&n&&bh(e),e.flags|=1,Tn(t,e,i,r),e.child)}function Up(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Qh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,m0(t,e,s,i,r)):(t=Hl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:da,n(o,i)&&t.ref===e.ref)return Ji(t,e,r)}return e.flags|=1,t=Rr(s,i),t.ref=e.ref,t.return=e,e.child=t}function m0(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(da(s,i)&&t.ref===e.ref)if(In=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(In=!0);else return e.lanes=t.lanes,Ji(t,e,r)}return kf(t,e,n,i,r)}function g0(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt($s,Vn),Vn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Rt($s,Vn),Vn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Rt($s,Vn),Vn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Rt($s,Vn),Vn|=i;return Tn(t,e,r,n),e.child}function v0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function kf(t,e,n,i,r){var s=Fn(n)?ns:xn.current;return s=uo(e,s),io(e,r),n=Hh(t,e,n,i,s,r),i=Vh(),t!==null&&!In?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(It&&i&&bh(e),e.flags|=1,Tn(t,e,n,r),e.child)}function Ip(t,e,n,i,r){if(Fn(n)){var s=!0;Jl(e)}else s=!1;if(io(e,r),e.stateNode===null)kl(t,e),h0(e,n,i),Ff(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var u=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=ui(c):(c=Fn(n)?ns:xn.current,c=uo(e,c));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||u!==c)&&Cp(e,o,i,c),fr=!1;var m=e.memoizedState;o.state=m,ru(e,i,o,r),u=e.memoizedState,a!==i||m!==u||Nn.current||fr?(typeof h=="function"&&(Nf(e,n,h,i),u=e.memoizedState),(a=fr||Rp(e,n,a,i,m,u,c))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=u),o.props=i,o.state=u,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,jv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:gi(e.type,a),o.props=c,p=e.pendingProps,m=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=ui(u):(u=Fn(n)?ns:xn.current,u=uo(e,u));var g=n.getDerivedStateFromProps;(h=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||m!==u)&&Cp(e,o,i,u),fr=!1,m=e.memoizedState,o.state=m,ru(e,i,o,r);var S=e.memoizedState;a!==p||m!==S||Nn.current||fr?(typeof g=="function"&&(Nf(e,n,g,i),S=e.memoizedState),(c=fr||Rp(e,n,c,i,m,S,u)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,S,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,S,u)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=S),o.props=i,o.state=S,o.context=u,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),i=!1)}return zf(t,e,n,i,s,r)}function zf(t,e,n,i,r,s){v0(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&yp(e,n,!1),Ji(t,e,s);i=e.stateNode,uS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=fo(e,t.child,null,s),e.child=fo(e,null,a,s)):Tn(t,e,a,s),e.memoizedState=i.state,r&&yp(e,n,!0),e.child}function _0(t){var e=t.stateNode;e.pendingContext?_p(t,e.pendingContext,e.pendingContext!==e.context):e.context&&_p(t,e.context,!1),Oh(t,e.containerInfo)}function Np(t,e,n,i,r){return co(),Lh(r),e.flags|=256,Tn(t,e,n,i),e.child}var Bf={dehydrated:null,treeContext:null,retryLane:0};function Hf(t){return{baseLanes:t,cachePool:null,transitions:null}}function y0(t,e,n){var i=e.pendingProps,r=Ot.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Rt(Ot,r&1),t===null)return Uf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Lu(o,i,0,null),t=Qr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Hf(n),e.memoizedState=Bf,t):jh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return cS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var u={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=u,e.deletions=null):(i=Rr(r,u),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Rr(a,s):(s=Qr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Hf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Bf,i}return s=t.child,t=s.sibling,i=Rr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function jh(t,e){return e=Lu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function tl(t,e,n,i){return i!==null&&Lh(i),fo(e,t.child,null,n),t=jh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function cS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=gc(Error(de(422))),tl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Lu({mode:"visible",children:i.children},r,0,null),s=Qr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&fo(e,t.child,null,o),e.child.memoizedState=Hf(o),e.memoizedState=Bf,s);if(!(e.mode&1))return tl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(de(419)),i=gc(s,i,void 0),tl(t,e,o,i)}if(a=(o&t.childLanes)!==0,In||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Qi(t,r),wi(i,t,r,-1))}return Zh(),i=gc(Error(de(421))),tl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=ES.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Gn=Er(r.nextSibling),Wn=e,It=!0,_i=null,t!==null&&(Jn[ei++]=Xi,Jn[ei++]=Yi,Jn[ei++]=is,Xi=t.id,Yi=t.overflow,is=e),e=jh(e,i.children),e.flags|=4096,e)}function Fp(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),If(t.return,e,n)}function vc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function x0(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Tn(t,e,i.children,n),i=Ot.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Fp(t,n,e);else if(t.tag===19)Fp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Rt(Ot,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&su(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),vc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&su(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}vc(e,!0,n,null,s);break;case"together":vc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function kl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ji(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ss|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(de(153));if(e.child!==null){for(t=e.child,n=Rr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Rr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function fS(t,e,n){switch(e.tag){case 3:_0(e),co();break;case 5:Xv(e);break;case 1:Fn(e.type)&&Jl(e);break;case 4:Oh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(nu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Ot,Ot.current&1),e.flags|=128,null):n&e.child.childLanes?y0(t,e,n):(Rt(Ot,Ot.current&1),t=Ji(t,e,n),t!==null?t.sibling:null);Rt(Ot,Ot.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return x0(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Ot,Ot.current),i)break;return null;case 22:case 23:return e.lanes=0,g0(t,e,n)}return Ji(t,e,n)}var S0,Vf,M0,E0;S0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Vf=function(){};M0=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Kr(Ii.current);var s=null;switch(n){case"input":r=cf(t,r),i=cf(t,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=df(t,r),i=df(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Zl)}mf(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(oa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var u=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&u!==a&&(u!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&a[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(s||(s=[]),s.push(c,n)),n=u;else c==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,a=a?a.__html:void 0,u!=null&&a!==u&&(s=s||[]).push(c,u)):c==="children"?typeof u!="string"&&typeof u!="number"||(s=s||[]).push(c,""+u):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(oa.hasOwnProperty(c)?(u!=null&&c==="onScroll"&&bt("scroll",t),s||a===u||(s=[])):(s=s||[]).push(c,u))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};E0=function(t,e,n,i){n!==i&&(e.flags|=4)};function ko(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function gn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function hS(t,e,n){var i=e.pendingProps;switch(Ph(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return Fn(e.type)&&Ql(),gn(e),null;case 3:return i=e.stateNode,ho(),Lt(Nn),Lt(xn),zh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ja(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,_i!==null&&(Kf(_i),_i=null))),Vf(t,e),gn(e),null;case 5:kh(e);var r=Kr(_a.current);if(n=e.type,t!==null&&e.stateNode!=null)M0(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(de(166));return gn(e),null}if(t=Kr(Ii.current),Ja(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Li]=e,i[ga]=s,t=(e.mode&1)!==0,n){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<qo.length;r++)bt(qo[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":jd(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":Yd(i,s),bt("invalid",i)}mf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Qa(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Qa(i.textContent,a,t),r=["children",""+a]):oa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&bt("scroll",i)}switch(n){case"input":Wa(i),Xd(i,s,!0);break;case"textarea":Wa(i),qd(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Zl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Zg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Li]=e,t[ga]=i,S0(t,e,!1,!1),e.stateNode=t;e:{switch(o=gf(n,i),n){case"dialog":bt("cancel",t),bt("close",t),r=i;break;case"iframe":case"object":case"embed":bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<qo.length;r++)bt(qo[r],t);r=i;break;case"source":bt("error",t),r=i;break;case"img":case"image":case"link":bt("error",t),bt("load",t),r=i;break;case"details":bt("toggle",t),r=i;break;case"input":jd(t,i),r=cf(t,i),bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),bt("invalid",t);break;case"textarea":Yd(t,i),r=df(t,i),bt("invalid",t);break;default:r=i}mf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var u=a[s];s==="style"?ev(t,u):s==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Qg(t,u)):s==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&aa(t,u):typeof u=="number"&&aa(t,""+u):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(oa.hasOwnProperty(s)?u!=null&&s==="onScroll"&&bt("scroll",t):u!=null&&mh(t,s,u,o))}switch(n){case"input":Wa(t),Xd(t,i,!1);break;case"textarea":Wa(t),qd(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Lr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Js(t,!!i.multiple,s,!1):i.defaultValue!=null&&Js(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Zl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(t&&e.stateNode!=null)E0(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(de(166));if(n=Kr(_a.current),Kr(Ii.current),Ja(e)){if(i=e.stateNode,n=e.memoizedProps,i[Li]=e,(s=i.nodeValue!==n)&&(t=Wn,t!==null))switch(t.tag){case 3:Qa(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Qa(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Li]=e,e.stateNode=i}return gn(e),null;case 13:if(Lt(Ot),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&Gn!==null&&e.mode&1&&!(e.flags&128))Hv(),co(),e.flags|=98560,s=!1;else if(s=Ja(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(de(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(de(317));s[Li]=e}else co(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else _i!==null&&(Kf(_i),_i=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ot.current&1?Zt===0&&(Zt=3):Zh())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return ho(),Vf(t,e),t===null&&pa(e.stateNode.containerInfo),gn(e),null;case 10:return Ih(e.type._context),gn(e),null;case 17:return Fn(e.type)&&Ql(),gn(e),null;case 19:if(Lt(Ot),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ko(s,!1);else{if(Zt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=su(t),o!==null){for(e.flags|=128,ko(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Rt(Ot,Ot.current&1|2),e.child}t=t.sibling}s.tail!==null&&Gt()>mo&&(e.flags|=128,i=!0,ko(s,!1),e.lanes=4194304)}else{if(!i)if(t=su(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ko(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return gn(e),null}else 2*Gt()-s.renderingStartTime>mo&&n!==1073741824&&(e.flags|=128,i=!0,ko(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,n=Ot.current,Rt(Ot,i?n&1|2:n&1),e):(gn(e),null);case 22:case 23:return Kh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Vn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(de(156,e.tag))}function dS(t,e){switch(Ph(e),e.tag){case 1:return Fn(e.type)&&Ql(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ho(),Lt(Nn),Lt(xn),zh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return kh(e),null;case 13:if(Lt(Ot),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(de(340));co()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Lt(Ot),null;case 4:return ho(),null;case 10:return Ih(e.type._context),null;case 22:case 23:return Kh(),null;case 24:return null;default:return null}}var nl=!1,yn=!1,pS=typeof WeakSet=="function"?WeakSet:Set,Te=null;function qs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Vt(t,e,i)}else n.current=null}function Gf(t,e,n){try{n()}catch(i){Vt(t,e,i)}}var Op=!1;function mS(t,e){if(Af=ql,t=Cv(),Ch(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,u=-1,c=0,h=0,p=t,m=null;t:for(;;){for(var g;p!==n||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(u=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(g=p.firstChild)!==null;)m=p,p=g;for(;;){if(p===t)break t;if(m===n&&++c===r&&(a=o),m===s&&++h===i&&(u=o),(g=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=g}n=a===-1||u===-1?null:{start:a,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Rf={focusedElem:t,selectionRange:n},ql=!1,Te=e;Te!==null;)if(e=Te,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Te=t;else for(;Te!==null;){e=Te;try{var S=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var E=S.memoizedProps,_=S.memoizedState,f=e.stateNode,y=f.getSnapshotBeforeUpdate(e.elementType===e.type?E:gi(e.type,E),_);f.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(de(163))}}catch(T){Vt(e,e.return,T)}if(t=e.sibling,t!==null){t.return=e.return,Te=t;break}Te=e.return}return S=Op,Op=!1,S}function na(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Gf(e,n,s)}r=r.next}while(r!==i)}}function bu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Wf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function w0(t){var e=t.alternate;e!==null&&(t.alternate=null,w0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Li],delete e[ga],delete e[Pf],delete e[Zx],delete e[Qx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function T0(t){return t.tag===5||t.tag===3||t.tag===4}function kp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||T0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function jf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Zl));else if(i!==4&&(t=t.child,t!==null))for(jf(t,e,n),t=t.sibling;t!==null;)jf(t,e,n),t=t.sibling}function Xf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Xf(t,e,n),t=t.sibling;t!==null;)Xf(t,e,n),t=t.sibling}var un=null,vi=!1;function rr(t,e,n){for(n=n.child;n!==null;)A0(t,e,n),n=n.sibling}function A0(t,e,n){if(Ui&&typeof Ui.onCommitFiberUnmount=="function")try{Ui.onCommitFiberUnmount(Su,n)}catch{}switch(n.tag){case 5:yn||qs(n,e);case 6:var i=un,r=vi;un=null,rr(t,e,n),un=i,vi=r,un!==null&&(vi?(t=un,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):un.removeChild(n.stateNode));break;case 18:un!==null&&(vi?(t=un,n=n.stateNode,t.nodeType===8?cc(t.parentNode,n):t.nodeType===1&&cc(t,n),fa(t)):cc(un,n.stateNode));break;case 4:i=un,r=vi,un=n.stateNode.containerInfo,vi=!0,rr(t,e,n),un=i,vi=r;break;case 0:case 11:case 14:case 15:if(!yn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Gf(n,e,o),r=r.next}while(r!==i)}rr(t,e,n);break;case 1:if(!yn&&(qs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Vt(n,e,a)}rr(t,e,n);break;case 21:rr(t,e,n);break;case 22:n.mode&1?(yn=(i=yn)||n.memoizedState!==null,rr(t,e,n),yn=i):rr(t,e,n);break;default:rr(t,e,n)}}function zp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new pS),e.forEach(function(i){var r=wS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function hi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:un=a.stateNode,vi=!1;break e;case 3:un=a.stateNode.containerInfo,vi=!0;break e;case 4:un=a.stateNode.containerInfo,vi=!0;break e}a=a.return}if(un===null)throw Error(de(160));A0(s,o,r),un=null,vi=!1;var u=r.alternate;u!==null&&(u.return=null),r.return=null}catch(c){Vt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)R0(e,t),e=e.sibling}function R0(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(hi(e,t),Ri(t),i&4){try{na(3,t,t.return),bu(3,t)}catch(E){Vt(t,t.return,E)}try{na(5,t,t.return)}catch(E){Vt(t,t.return,E)}}break;case 1:hi(e,t),Ri(t),i&512&&n!==null&&qs(n,n.return);break;case 5:if(hi(e,t),Ri(t),i&512&&n!==null&&qs(n,n.return),t.flags&32){var r=t.stateNode;try{aa(r,"")}catch(E){Vt(t,t.return,E)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,u=t.updateQueue;if(t.updateQueue=null,u!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&$g(r,s),gf(a,o);var c=gf(a,s);for(o=0;o<u.length;o+=2){var h=u[o],p=u[o+1];h==="style"?ev(r,p):h==="dangerouslySetInnerHTML"?Qg(r,p):h==="children"?aa(r,p):mh(r,h,p,c)}switch(a){case"input":ff(r,s);break;case"textarea":Kg(r,s);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?Js(r,!!s.multiple,g,!1):m!==!!s.multiple&&(s.defaultValue!=null?Js(r,!!s.multiple,s.defaultValue,!0):Js(r,!!s.multiple,s.multiple?[]:"",!1))}r[ga]=s}catch(E){Vt(t,t.return,E)}}break;case 6:if(hi(e,t),Ri(t),i&4){if(t.stateNode===null)throw Error(de(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(E){Vt(t,t.return,E)}}break;case 3:if(hi(e,t),Ri(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{fa(e.containerInfo)}catch(E){Vt(t,t.return,E)}break;case 4:hi(e,t),Ri(t);break;case 13:hi(e,t),Ri(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(qh=Gt())),i&4&&zp(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(yn=(c=yn)||h,hi(e,t),yn=c):hi(e,t),Ri(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(Te=t,h=t.child;h!==null;){for(p=Te=h;Te!==null;){switch(m=Te,g=m.child,m.tag){case 0:case 11:case 14:case 15:na(4,m,m.return);break;case 1:qs(m,m.return);var S=m.stateNode;if(typeof S.componentWillUnmount=="function"){i=m,n=m.return;try{e=i,S.props=e.memoizedProps,S.state=e.memoizedState,S.componentWillUnmount()}catch(E){Vt(i,n,E)}}break;case 5:qs(m,m.return);break;case 22:if(m.memoizedState!==null){Hp(p);continue}}g!==null?(g.return=m,Te=g):Hp(p)}h=h.sibling}e:for(h=null,p=t;;){if(p.tag===5){if(h===null){h=p;try{r=p.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,u=p.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,a.style.display=Jg("display",o))}catch(E){Vt(t,t.return,E)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(E){Vt(t,t.return,E)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:hi(e,t),Ri(t),i&4&&zp(t);break;case 21:break;default:hi(e,t),Ri(t)}}function Ri(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(T0(n)){var i=n;break e}n=n.return}throw Error(de(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(aa(r,""),i.flags&=-33);var s=kp(t);Xf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=kp(t);jf(t,a,o);break;default:throw Error(de(161))}}catch(u){Vt(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function gS(t,e,n){Te=t,C0(t)}function C0(t,e,n){for(var i=(t.mode&1)!==0;Te!==null;){var r=Te,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||nl;if(!o){var a=r.alternate,u=a!==null&&a.memoizedState!==null||yn;a=nl;var c=yn;if(nl=o,(yn=u)&&!c)for(Te=r;Te!==null;)o=Te,u=o.child,o.tag===22&&o.memoizedState!==null?Vp(r):u!==null?(u.return=o,Te=u):Vp(r);for(;s!==null;)Te=s,C0(s),s=s.sibling;Te=r,nl=a,yn=c}Bp(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Te=s):Bp(t)}}function Bp(t){for(;Te!==null;){var e=Te;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:yn||bu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!yn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:gi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&wp(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}wp(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&fa(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(de(163))}yn||e.flags&512&&Wf(e)}catch(m){Vt(e,e.return,m)}}if(e===t){Te=null;break}if(n=e.sibling,n!==null){n.return=e.return,Te=n;break}Te=e.return}}function Hp(t){for(;Te!==null;){var e=Te;if(e===t){Te=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Te=n;break}Te=e.return}}function Vp(t){for(;Te!==null;){var e=Te;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{bu(4,e)}catch(u){Vt(e,n,u)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(u){Vt(e,r,u)}}var s=e.return;try{Wf(e)}catch(u){Vt(e,s,u)}break;case 5:var o=e.return;try{Wf(e)}catch(u){Vt(e,o,u)}}}catch(u){Vt(e,e.return,u)}if(e===t){Te=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Te=a;break}Te=e.return}}var vS=Math.ceil,lu=tr.ReactCurrentDispatcher,Xh=tr.ReactCurrentOwner,ai=tr.ReactCurrentBatchConfig,ut=0,sn=null,qt=null,hn=0,Vn=0,$s=Nr(0),Zt=0,Ma=null,ss=0,Pu=0,Yh=0,ia=null,Dn=null,qh=0,mo=1/0,Wi=null,uu=!1,Yf=null,Tr=null,il=!1,mr=null,cu=0,ra=0,qf=null,zl=-1,Bl=0;function Rn(){return ut&6?Gt():zl!==-1?zl:zl=Gt()}function Ar(t){return t.mode&1?ut&2&&hn!==0?hn&-hn:eS.transition!==null?(Bl===0&&(Bl=hv()),Bl):(t=vt,t!==0||(t=window.event,t=t===void 0?16:yv(t.type)),t):1}function wi(t,e,n,i){if(50<ra)throw ra=0,qf=null,Error(de(185));Aa(t,n,i),(!(ut&2)||t!==sn)&&(t===sn&&(!(ut&2)&&(Pu|=n),Zt===4&&dr(t,hn)),On(t,i),n===1&&ut===0&&!(e.mode&1)&&(mo=Gt()+500,Au&&Fr()))}function On(t,e){var n=t.callbackNode;ex(t,e);var i=Yl(t,t===sn?hn:0);if(i===0)n!==null&&Zd(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Zd(n),e===1)t.tag===0?Jx(Gp.bind(null,t)):kv(Gp.bind(null,t)),$x(function(){!(ut&6)&&Fr()}),n=null;else{switch(dv(i)){case 1:n=xh;break;case 4:n=cv;break;case 16:n=Xl;break;case 536870912:n=fv;break;default:n=Xl}n=F0(n,b0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function b0(t,e){if(zl=-1,Bl=0,ut&6)throw Error(de(327));var n=t.callbackNode;if(ro()&&t.callbackNode!==n)return null;var i=Yl(t,t===sn?hn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=fu(t,i);else{e=i;var r=ut;ut|=2;var s=L0();(sn!==t||hn!==e)&&(Wi=null,mo=Gt()+500,Zr(t,e));do try{xS();break}catch(a){P0(t,a)}while(!0);Uh(),lu.current=s,ut=r,qt!==null?e=0:(sn=null,hn=0,e=Zt)}if(e!==0){if(e===2&&(r=Sf(t),r!==0&&(i=r,e=$f(t,r))),e===1)throw n=Ma,Zr(t,0),dr(t,i),On(t,Gt()),n;if(e===6)dr(t,i);else{if(r=t.current.alternate,!(i&30)&&!_S(r)&&(e=fu(t,i),e===2&&(s=Sf(t),s!==0&&(i=s,e=$f(t,s))),e===1))throw n=Ma,Zr(t,0),dr(t,i),On(t,Gt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(de(345));case 2:Gr(t,Dn,Wi);break;case 3:if(dr(t,i),(i&130023424)===i&&(e=qh+500-Gt(),10<e)){if(Yl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Rn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=bf(Gr.bind(null,t,Dn,Wi),e);break}Gr(t,Dn,Wi);break;case 4:if(dr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Ei(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*vS(i/1960))-i,10<i){t.timeoutHandle=bf(Gr.bind(null,t,Dn,Wi),i);break}Gr(t,Dn,Wi);break;case 5:Gr(t,Dn,Wi);break;default:throw Error(de(329))}}}return On(t,Gt()),t.callbackNode===n?b0.bind(null,t):null}function $f(t,e){var n=ia;return t.current.memoizedState.isDehydrated&&(Zr(t,e).flags|=256),t=fu(t,e),t!==2&&(e=Dn,Dn=n,e!==null&&Kf(e)),t}function Kf(t){Dn===null?Dn=t:Dn.push.apply(Dn,t)}function _S(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ti(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function dr(t,e){for(e&=~Yh,e&=~Pu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ei(e),i=1<<n;t[n]=-1,e&=~i}}function Gp(t){if(ut&6)throw Error(de(327));ro();var e=Yl(t,0);if(!(e&1))return On(t,Gt()),null;var n=fu(t,e);if(t.tag!==0&&n===2){var i=Sf(t);i!==0&&(e=i,n=$f(t,i))}if(n===1)throw n=Ma,Zr(t,0),dr(t,e),On(t,Gt()),n;if(n===6)throw Error(de(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Gr(t,Dn,Wi),On(t,Gt()),null}function $h(t,e){var n=ut;ut|=1;try{return t(e)}finally{ut=n,ut===0&&(mo=Gt()+500,Au&&Fr())}}function os(t){mr!==null&&mr.tag===0&&!(ut&6)&&ro();var e=ut;ut|=1;var n=ai.transition,i=vt;try{if(ai.transition=null,vt=1,t)return t()}finally{vt=i,ai.transition=n,ut=e,!(ut&6)&&Fr()}}function Kh(){Vn=$s.current,Lt($s)}function Zr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,qx(n)),qt!==null)for(n=qt.return;n!==null;){var i=n;switch(Ph(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ql();break;case 3:ho(),Lt(Nn),Lt(xn),zh();break;case 5:kh(i);break;case 4:ho();break;case 13:Lt(Ot);break;case 19:Lt(Ot);break;case 10:Ih(i.type._context);break;case 22:case 23:Kh()}n=n.return}if(sn=t,qt=t=Rr(t.current,null),hn=Vn=e,Zt=0,Ma=null,Yh=Pu=ss=0,Dn=ia=null,$r!==null){for(e=0;e<$r.length;e++)if(n=$r[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}$r=null}return t}function P0(t,e){do{var n=qt;try{if(Uh(),Fl.current=au,ou){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ou=!1}if(rs=0,nn=Kt=kt=null,ta=!1,ya=0,Xh.current=null,n===null||n.return===null){Zt=1,Ma=e,qt=null;break}e:{var s=t,o=n.return,a=n,u=e;if(e=hn,a.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=u,h=a,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var g=Pp(o);if(g!==null){g.flags&=-257,Lp(g,o,a,s,e),g.mode&1&&bp(s,c,e),e=g,u=c;var S=e.updateQueue;if(S===null){var E=new Set;E.add(u),e.updateQueue=E}else S.add(u);break e}else{if(!(e&1)){bp(s,c,e),Zh();break e}u=Error(de(426))}}else if(It&&a.mode&1){var _=Pp(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Lp(_,o,a,s,e),Lh(po(u,a));break e}}s=u=po(u,a),Zt!==4&&(Zt=2),ia===null?ia=[s]:ia.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=d0(s,u,e);Ep(s,f);break e;case 1:a=u;var y=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof y.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Tr===null||!Tr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var T=p0(s,a,e);Ep(s,T);break e}}s=s.return}while(s!==null)}U0(n)}catch(F){e=F,qt===n&&n!==null&&(qt=n=n.return);continue}break}while(!0)}function L0(){var t=lu.current;return lu.current=au,t===null?au:t}function Zh(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),sn===null||!(ss&268435455)&&!(Pu&268435455)||dr(sn,hn)}function fu(t,e){var n=ut;ut|=2;var i=L0();(sn!==t||hn!==e)&&(Wi=null,Zr(t,e));do try{yS();break}catch(r){P0(t,r)}while(!0);if(Uh(),ut=n,lu.current=i,qt!==null)throw Error(de(261));return sn=null,hn=0,Zt}function yS(){for(;qt!==null;)D0(qt)}function xS(){for(;qt!==null&&!jy();)D0(qt)}function D0(t){var e=N0(t.alternate,t,Vn);t.memoizedProps=t.pendingProps,e===null?U0(t):qt=e,Xh.current=null}function U0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=dS(n,e),n!==null){n.flags&=32767,qt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,qt=null;return}}else if(n=hS(n,e,Vn),n!==null){qt=n;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=t}while(e!==null);Zt===0&&(Zt=5)}function Gr(t,e,n){var i=vt,r=ai.transition;try{ai.transition=null,vt=1,SS(t,e,n,i)}finally{ai.transition=r,vt=i}return null}function SS(t,e,n,i){do ro();while(mr!==null);if(ut&6)throw Error(de(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(de(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(tx(t,s),t===sn&&(qt=sn=null,hn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||il||(il=!0,F0(Xl,function(){return ro(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ai.transition,ai.transition=null;var o=vt;vt=1;var a=ut;ut|=4,Xh.current=null,mS(t,n),R0(n,t),Hx(Rf),ql=!!Af,Rf=Af=null,t.current=n,gS(n),Xy(),ut=a,vt=o,ai.transition=s}else t.current=n;if(il&&(il=!1,mr=t,cu=r),s=t.pendingLanes,s===0&&(Tr=null),$y(n.stateNode),On(t,Gt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(uu)throw uu=!1,t=Yf,Yf=null,t;return cu&1&&t.tag!==0&&ro(),s=t.pendingLanes,s&1?t===qf?ra++:(ra=0,qf=t):ra=0,Fr(),null}function ro(){if(mr!==null){var t=dv(cu),e=ai.transition,n=vt;try{if(ai.transition=null,vt=16>t?16:t,mr===null)var i=!1;else{if(t=mr,mr=null,cu=0,ut&6)throw Error(de(331));var r=ut;for(ut|=4,Te=t.current;Te!==null;){var s=Te,o=s.child;if(Te.flags&16){var a=s.deletions;if(a!==null){for(var u=0;u<a.length;u++){var c=a[u];for(Te=c;Te!==null;){var h=Te;switch(h.tag){case 0:case 11:case 15:na(8,h,s)}var p=h.child;if(p!==null)p.return=h,Te=p;else for(;Te!==null;){h=Te;var m=h.sibling,g=h.return;if(w0(h),h===c){Te=null;break}if(m!==null){m.return=g,Te=m;break}Te=g}}}var S=s.alternate;if(S!==null){var E=S.child;if(E!==null){S.child=null;do{var _=E.sibling;E.sibling=null,E=_}while(E!==null)}}Te=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Te=o;else e:for(;Te!==null;){if(s=Te,s.flags&2048)switch(s.tag){case 0:case 11:case 15:na(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Te=f;break e}Te=s.return}}var y=t.current;for(Te=y;Te!==null;){o=Te;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Te=x;else e:for(o=y;Te!==null;){if(a=Te,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:bu(9,a)}}catch(F){Vt(a,a.return,F)}if(a===o){Te=null;break e}var T=a.sibling;if(T!==null){T.return=a.return,Te=T;break e}Te=a.return}}if(ut=r,Fr(),Ui&&typeof Ui.onPostCommitFiberRoot=="function")try{Ui.onPostCommitFiberRoot(Su,t)}catch{}i=!0}return i}finally{vt=n,ai.transition=e}}return!1}function Wp(t,e,n){e=po(n,e),e=d0(t,e,1),t=wr(t,e,1),e=Rn(),t!==null&&(Aa(t,1,e),On(t,e))}function Vt(t,e,n){if(t.tag===3)Wp(t,t,n);else for(;e!==null;){if(e.tag===3){Wp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Tr===null||!Tr.has(i))){t=po(n,t),t=p0(e,t,1),e=wr(e,t,1),t=Rn(),e!==null&&(Aa(e,1,t),On(e,t));break}}e=e.return}}function MS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Rn(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(hn&n)===n&&(Zt===4||Zt===3&&(hn&130023424)===hn&&500>Gt()-qh?Zr(t,0):Yh|=n),On(t,e)}function I0(t,e){e===0&&(t.mode&1?(e=Ya,Ya<<=1,!(Ya&130023424)&&(Ya=4194304)):e=1);var n=Rn();t=Qi(t,e),t!==null&&(Aa(t,e,n),On(t,n))}function ES(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),I0(t,n)}function wS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(de(314))}i!==null&&i.delete(e),I0(t,n)}var N0;N0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Nn.current)In=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return In=!1,fS(t,e,n);In=!!(t.flags&131072)}else In=!1,It&&e.flags&1048576&&zv(e,tu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;kl(t,e),t=e.pendingProps;var r=uo(e,xn.current);io(e,n),r=Hh(null,e,i,t,r,n);var s=Vh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Fn(i)?(s=!0,Jl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Fh(e),r.updater=Cu,e.stateNode=r,r._reactInternals=e,Ff(e,i,t,n),e=zf(null,e,i,!0,s,n)):(e.tag=0,It&&s&&bh(e),Tn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(kl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=AS(i),t=gi(i,t),r){case 0:e=kf(null,e,i,t,n);break e;case 1:e=Ip(null,e,i,t,n);break e;case 11:e=Dp(null,e,i,t,n);break e;case 14:e=Up(null,e,i,gi(i.type,t),n);break e}throw Error(de(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),kf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),Ip(t,e,i,r,n);case 3:e:{if(_0(e),t===null)throw Error(de(387));i=e.pendingProps,s=e.memoizedState,r=s.element,jv(t,e),ru(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=po(Error(de(423)),e),e=Np(t,e,i,n,r);break e}else if(i!==r){r=po(Error(de(424)),e),e=Np(t,e,i,n,r);break e}else for(Gn=Er(e.stateNode.containerInfo.firstChild),Wn=e,It=!0,_i=null,n=Gv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(co(),i===r){e=Ji(t,e,n);break e}Tn(t,e,i,n)}e=e.child}return e;case 5:return Xv(e),t===null&&Uf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Cf(i,r)?o=null:s!==null&&Cf(i,s)&&(e.flags|=32),v0(t,e),Tn(t,e,o,n),e.child;case 6:return t===null&&Uf(e),null;case 13:return y0(t,e,n);case 4:return Oh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=fo(e,null,i,n):Tn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),Dp(t,e,i,r,n);case 7:return Tn(t,e,e.pendingProps,n),e.child;case 8:return Tn(t,e,e.pendingProps.children,n),e.child;case 12:return Tn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt(nu,i._currentValue),i._currentValue=o,s!==null)if(Ti(s.value,o)){if(s.children===r.children&&!Nn.current){e=Ji(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var u=a.firstContext;u!==null;){if(u.context===i){if(s.tag===1){u=$i(-1,n&-n),u.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?u.next=u:(u.next=h.next,h.next=u),c.pending=u}}s.lanes|=n,u=s.alternate,u!==null&&(u.lanes|=n),If(s.return,n,e),a.lanes|=n;break}u=u.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(de(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),If(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Tn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,io(e,n),r=ui(r),i=i(r),e.flags|=1,Tn(t,e,i,n),e.child;case 14:return i=e.type,r=gi(i,e.pendingProps),r=gi(i.type,r),Up(t,e,i,r,n);case 15:return m0(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),kl(t,e),e.tag=1,Fn(i)?(t=!0,Jl(e)):t=!1,io(e,n),h0(e,i,r),Ff(e,i,r,n),zf(null,e,i,!0,t,n);case 19:return x0(t,e,n);case 22:return g0(t,e,n)}throw Error(de(156,e.tag))};function F0(t,e){return uv(t,e)}function TS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(t,e,n,i){return new TS(t,e,n,i)}function Qh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function AS(t){if(typeof t=="function")return Qh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===vh)return 11;if(t===_h)return 14}return 2}function Rr(t,e){var n=t.alternate;return n===null?(n=oi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Hl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Qh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case zs:return Qr(n.children,r,s,e);case gh:o=8,r|=8;break;case of:return t=oi(12,n,e,r|2),t.elementType=of,t.lanes=s,t;case af:return t=oi(13,n,e,r),t.elementType=af,t.lanes=s,t;case lf:return t=oi(19,n,e,r),t.elementType=lf,t.lanes=s,t;case Xg:return Lu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Wg:o=10;break e;case jg:o=9;break e;case vh:o=11;break e;case _h:o=14;break e;case cr:o=16,i=null;break e}throw Error(de(130,t==null?t:typeof t,""))}return e=oi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Qr(t,e,n,i){return t=oi(7,t,i,e),t.lanes=n,t}function Lu(t,e,n,i){return t=oi(22,t,i,e),t.elementType=Xg,t.lanes=n,t.stateNode={isHidden:!1},t}function _c(t,e,n){return t=oi(6,t,null,e),t.lanes=n,t}function yc(t,e,n){return e=oi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function RS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ju(0),this.expirationTimes=Ju(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ju(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Jh(t,e,n,i,r,s,o,a,u){return t=new RS(t,e,n,a,u),e===1?(e=1,s===!0&&(e|=8)):e=0,s=oi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Fh(s),t}function CS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ks,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function O0(t){if(!t)return Dr;t=t._reactInternals;e:{if(cs(t)!==t||t.tag!==1)throw Error(de(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(de(171))}if(t.tag===1){var n=t.type;if(Fn(n))return Ov(t,n,e)}return e}function k0(t,e,n,i,r,s,o,a,u){return t=Jh(n,i,!0,t,r,s,o,a,u),t.context=O0(null),n=t.current,i=Rn(),r=Ar(n),s=$i(i,r),s.callback=e??null,wr(n,s,r),t.current.lanes=r,Aa(t,r,i),On(t,i),t}function Du(t,e,n,i){var r=e.current,s=Rn(),o=Ar(r);return n=O0(n),e.context===null?e.context=n:e.pendingContext=n,e=$i(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=wr(r,e,o),t!==null&&(wi(t,r,o,s),Nl(t,r,o)),o}function hu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function jp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function ed(t,e){jp(t,e),(t=t.alternate)&&jp(t,e)}function bS(){return null}var z0=typeof reportError=="function"?reportError:function(t){console.error(t)};function td(t){this._internalRoot=t}Uu.prototype.render=td.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(de(409));Du(t,e,null,null)};Uu.prototype.unmount=td.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;os(function(){Du(null,t,null,null)}),e[Zi]=null}};function Uu(t){this._internalRoot=t}Uu.prototype.unstable_scheduleHydration=function(t){if(t){var e=gv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<hr.length&&e!==0&&e<hr[n].priority;n++);hr.splice(n,0,t),n===0&&_v(t)}};function nd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Iu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Xp(){}function PS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=hu(o);s.call(c)}}var o=k0(e,i,t,0,null,!1,!1,"",Xp);return t._reactRootContainer=o,t[Zi]=o.current,pa(t.nodeType===8?t.parentNode:t),os(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=hu(u);a.call(c)}}var u=Jh(t,0,!1,null,null,!1,!1,"",Xp);return t._reactRootContainer=u,t[Zi]=u.current,pa(t.nodeType===8?t.parentNode:t),os(function(){Du(e,u,n,i)}),u}function Nu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var u=hu(o);a.call(u)}}Du(e,o,t,r)}else o=PS(n,e,t,r,i);return hu(o)}pv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Yo(e.pendingLanes);n!==0&&(Sh(e,n|1),On(e,Gt()),!(ut&6)&&(mo=Gt()+500,Fr()))}break;case 13:os(function(){var i=Qi(t,1);if(i!==null){var r=Rn();wi(i,t,1,r)}}),ed(t,1)}};Mh=function(t){if(t.tag===13){var e=Qi(t,134217728);if(e!==null){var n=Rn();wi(e,t,134217728,n)}ed(t,134217728)}};mv=function(t){if(t.tag===13){var e=Ar(t),n=Qi(t,e);if(n!==null){var i=Rn();wi(n,t,e,i)}ed(t,e)}};gv=function(){return vt};vv=function(t,e){var n=vt;try{return vt=t,e()}finally{vt=n}};_f=function(t,e,n){switch(e){case"input":if(ff(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Tu(i);if(!r)throw Error(de(90));qg(i),ff(i,r)}}}break;case"textarea":Kg(t,n);break;case"select":e=n.value,e!=null&&Js(t,!!n.multiple,e,!1)}};iv=$h;rv=os;var LS={usingClientEntryPoint:!1,Events:[Ca,Gs,Tu,tv,nv,$h]},zo={findFiberByHostInstance:qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},DS={bundleType:zo.bundleType,version:zo.version,rendererPackageName:zo.rendererPackageName,rendererConfig:zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:tr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=av(t),t===null?null:t.stateNode},findFiberByHostInstance:zo.findFiberByHostInstance||bS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rl.isDisabled&&rl.supportsFiber)try{Su=rl.inject(DS),Ui=rl}catch{}}Yn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=LS;Yn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!nd(e))throw Error(de(200));return CS(t,e,null,n)};Yn.createRoot=function(t,e){if(!nd(t))throw Error(de(299));var n=!1,i="",r=z0;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Jh(t,1,!1,null,null,n,!1,i,r),t[Zi]=e.current,pa(t.nodeType===8?t.parentNode:t),new td(e)};Yn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(de(188)):(t=Object.keys(t).join(","),Error(de(268,t)));return t=av(e),t=t===null?null:t.stateNode,t};Yn.flushSync=function(t){return os(t)};Yn.hydrate=function(t,e,n){if(!Iu(e))throw Error(de(200));return Nu(null,t,e,!0,n)};Yn.hydrateRoot=function(t,e,n){if(!nd(t))throw Error(de(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=z0;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=k0(e,null,t,1,n??null,r,!1,s,o),t[Zi]=e.current,pa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Uu(e)};Yn.render=function(t,e,n){if(!Iu(e))throw Error(de(200));return Nu(null,t,e,!1,n)};Yn.unmountComponentAtNode=function(t){if(!Iu(t))throw Error(de(40));return t._reactRootContainer?(os(function(){Nu(null,null,t,!1,function(){t._reactRootContainer=null,t[Zi]=null})}),!0):!1};Yn.unstable_batchedUpdates=$h;Yn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Iu(n))throw Error(de(200));if(t==null||t._reactInternals===void 0)throw Error(de(38));return Nu(t,e,n,!1,i)};Yn.version="18.3.1-next-f1338f8080-20240426";function B0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(B0)}catch(t){console.error(t)}}B0(),Bg.exports=Yn;var US=Bg.exports,Yp=US;rf.createRoot=Yp.createRoot,rf.hydrateRoot=Yp.hydrateRoot;const IS={},qp=t=>{let e;const n=new Set,i=(h,p)=>{const m=typeof h=="function"?h(e):h;if(!Object.is(m,e)){const g=e;e=p??(typeof m!="object"||m===null)?m:Object.assign({},e,m),n.forEach(S=>S(e,g))}},r=()=>e,u={setState:i,getState:r,getInitialState:()=>c,subscribe:h=>(n.add(h),()=>n.delete(h)),destroy:()=>{(IS?"production":void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=e=t(i,r,u);return u},NS=t=>t?qp(t):qp;var H0={exports:{}},V0={},G0={exports:{}},W0={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var go=At;function FS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var OS=typeof Object.is=="function"?Object.is:FS,kS=go.useState,zS=go.useEffect,BS=go.useLayoutEffect,HS=go.useDebugValue;function VS(t,e){var n=e(),i=kS({inst:{value:n,getSnapshot:e}}),r=i[0].inst,s=i[1];return BS(function(){r.value=n,r.getSnapshot=e,xc(r)&&s({inst:r})},[t,n,e]),zS(function(){return xc(r)&&s({inst:r}),t(function(){xc(r)&&s({inst:r})})},[t]),HS(n),n}function xc(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!OS(t,n)}catch{return!0}}function GS(t,e){return e()}var WS=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?GS:VS;W0.useSyncExternalStore=go.useSyncExternalStore!==void 0?go.useSyncExternalStore:WS;G0.exports=W0;var jS=G0.exports;/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fu=At,XS=jS;function YS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var qS=typeof Object.is=="function"?Object.is:YS,$S=XS.useSyncExternalStore,KS=Fu.useRef,ZS=Fu.useEffect,QS=Fu.useMemo,JS=Fu.useDebugValue;V0.useSyncExternalStoreWithSelector=function(t,e,n,i,r){var s=KS(null);if(s.current===null){var o={hasValue:!1,value:null};s.current=o}else o=s.current;s=QS(function(){function u(g){if(!c){if(c=!0,h=g,g=i(g),r!==void 0&&o.hasValue){var S=o.value;if(r(S,g))return p=S}return p=g}if(S=p,qS(h,g))return S;var E=i(g);return r!==void 0&&r(S,E)?(h=g,S):(h=g,p=E)}var c=!1,h,p,m=n===void 0?null:n;return[function(){return u(e())},m===null?void 0:function(){return u(m())}]},[e,n,i,r]);var a=$S(t,s[0],s[1]);return ZS(function(){o.hasValue=!0,o.value=a},[a]),JS(a),a};H0.exports=V0;var eM=H0.exports;const tM=Rg(eM),j0={},{useDebugValue:nM}=kg,{useSyncExternalStoreWithSelector:iM}=tM;let $p=!1;const rM=t=>t;function sM(t,e=rM,n){(j0?"production":void 0)!=="production"&&n&&!$p&&(console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"),$p=!0);const i=iM(t.subscribe,t.getState,t.getServerState||t.getInitialState,e,n);return nM(i),i}const Kp=t=>{(j0?"production":void 0)!=="production"&&typeof t!="function"&&console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");const e=typeof t=="function"?NS(t):t,n=(i,r)=>sM(e,i,r);return Object.assign(n,e),n},oM=t=>t?Kp(t):Kp,Sc={lidar:{active:!0,health:1},camera:{active:!0,health:1},radar:{active:!0,health:1}},Oi={position:{x:0,y:0},velocity:{x:0,y:0},heading:0,speed:15},Ut=oM((t,e)=>({gamePhase:"menu",currentScenario:null,scenarioTime:0,score:null,trueVehicleState:{...Oi},agentVehicleState:{...Oi},mathVehicleState:{...Oi},agentEmotion:{type:"confident",intensity:1},agentDecisionText:"All systems operational!",agentCrashes:0,mathCrashes:0,mathUncertainty:.5,sensorStatus:{...Sc},activeSensorFailures:[],detectedObjects:[],targetSpeed:15,steeringInput:0,handTrackingActive:!1,startScenario:n=>{t({gamePhase:"playing",currentScenario:n,scenarioTime:0,agentCrashes:0,mathCrashes:0,score:null,sensorStatus:{...Sc},activeSensorFailures:[],trueVehicleState:{...Oi},agentVehicleState:{...Oi},mathVehicleState:{...Oi},agentEmotion:{type:"confident",intensity:1},agentDecisionText:"Ready to navigate!",mathUncertainty:.5})},updateTime:n=>{const i=e(),r=i.scenarioTime+n;t({scenarioTime:r}),i.currentScenario&&(i.currentScenario.sensorFailures.forEach(s=>{const o=s.time,a=s.time+s.duration;r>=o&&r<a?i.activeSensorFailures.includes(s.sensor)||e().triggerSensorFailure(s.sensor):r>=a&&i.activeSensorFailures.includes(s.sensor)&&e().restoreSensor(s.sensor)}),r>=i.currentScenario.duration&&e().finishScenario())},updateVehicleState:(n,i,r)=>{t({agentVehicleState:n,mathVehicleState:i,trueVehicleState:r})},triggerSensorFailure:n=>{t(i=>{const r={...i.sensorStatus};r[n]={active:!1,health:0,failureTime:i.scenarioTime};const s=[...i.activeSensorFailures];s.includes(n)||s.push(n);let o,a;return n==="lidar"?(o={type:"panicking",intensity:1},a="LIDAR DOWN! I CAN'T SEE ANYTHING!!"):s.length>=2?(o={type:"nervous",intensity:.8},a="Multiple sensors failing... this is bad!"):(o={type:"nervous",intensity:.6},a=`${n.toUpperCase()} offline. Stay calm...`),{sensorStatus:r,activeSensorFailures:s,agentEmotion:o,agentDecisionText:a}})},restoreSensor:n=>{t(i=>{const r={...i.sensorStatus};r[n]={active:!0,health:1};const s=i.activeSensorFailures.filter(u=>u!==n);let o,a;return s.length===0?(o={type:"confident",intensity:1},a="All systems back online! Phew!"):(o={type:"nervous",intensity:.5},a=`${n.toUpperCase()} restored. Still watching other sensors...`),{sensorStatus:r,activeSensorFailures:s,agentEmotion:o,agentDecisionText:a}})},setAgentEmotion:n=>{t({agentEmotion:n})},recordCrash:n=>{t(i=>n==="agent"?{agentCrashes:i.agentCrashes+1,agentEmotion:{type:"crashed",intensity:1},agentDecisionText:"💥 CRASH! I MESSED UP!"}:{mathCrashes:i.mathCrashes+1})},updateDetectedObjects:n=>{t({detectedObjects:n})},finishScenario:()=>{const n=e();if(!n.currentScenario)return;const i={scenarioId:n.currentScenario.id,agentCrashes:n.agentCrashes,mathCrashes:n.mathCrashes,agentSuccessful:n.agentCrashes<=n.currentScenario.successCriteria.maxCrashes,mathSuccessful:n.mathCrashes<=n.currentScenario.successCriteria.maxCrashes,completionTime:n.scenarioTime};t({gamePhase:"finished",score:i})},resetGame:()=>{t({gamePhase:"menu",currentScenario:null,scenarioTime:0,score:null,agentCrashes:0,mathCrashes:0,sensorStatus:{...Sc},activeSensorFailures:[],trueVehicleState:{...Oi},agentVehicleState:{...Oi},mathVehicleState:{...Oi},agentEmotion:{type:"confident",intensity:1},agentDecisionText:"All systems operational!",detectedObjects:[]})},setSteeringInput:n=>{t({steeringInput:n})},setTargetSpeed:n=>{t({targetSpeed:n})},toggleHandTracking:()=>{t(n=>({handTrackingActive:!n.handTrackingActive}))}})),aM=[{id:"pedestrian-crossing",name:"Pedestrian Crossing",description:"Navigate through a crosswalk as your LiDAR fails mid-intersection. Camera and radar must compensate.",duration:20,sensorFailures:[{time:8,sensor:"lidar",duration:6}],obstacles:[{position:{x:30,y:-2},velocity:{x:-1.5,y:0},type:"pedestrian",spawnTime:7},{position:{x:35,y:2},velocity:{x:-1.2,y:0},type:"pedestrian",spawnTime:8},{position:{x:32,y:-1},velocity:{x:-1.8,y:0},type:"pedestrian",spawnTime:9}],successCriteria:{maxCrashes:0,minSpeed:5}},{id:"construction-zone",name:"Construction Zone",description:"Merge around construction while camera and radar fail simultaneously. LiDAR-only navigation.",duration:25,sensorFailures:[{time:10,sensor:"camera",duration:8},{time:12,sensor:"radar",duration:6}],obstacles:[{position:{x:40,y:-3},velocity:{x:0,y:0},type:"construction",spawnTime:0},{position:{x:50,y:-2},velocity:{x:0,y:0},type:"construction",spawnTime:0},{position:{x:60,y:-3},velocity:{x:0,y:0},type:"construction",spawnTime:0},{position:{x:45,y:4},velocity:{x:-8,y:0},type:"vehicle",spawnTime:8}],successCriteria:{maxCrashes:0,minSpeed:8}},{id:"highway-merge",name:"Highway Merge at 60mph",description:"Merge into highway traffic at high speed when ALL sensors fail sequentially. Maximum stress test.",duration:30,sensorFailures:[{time:8,sensor:"camera",duration:10},{time:12,sensor:"lidar",duration:8},{time:16,sensor:"radar",duration:6}],obstacles:[{position:{x:50,y:3},velocity:{x:-18,y:0},type:"vehicle",spawnTime:5},{position:{x:70,y:3},velocity:{x:-15,y:0},type:"vehicle",spawnTime:6},{position:{x:90,y:3},velocity:{x:-20,y:0},type:"vehicle",spawnTime:7},{position:{x:110,y:3},velocity:{x:-16,y:0},type:"vehicle",spawnTime:8},{position:{x:130,y:3},velocity:{x:-19,y:0},type:"vehicle",spawnTime:9}],successCriteria:{maxCrashes:1,minSpeed:12}},{id:"sensor-cascade",name:"Cascading Sensor Failure",description:'All three sensors fail in rapid succession. Watch the "cute AI" panic while the math gracefully degrades.',duration:20,sensorFailures:[{time:5,sensor:"radar",duration:12},{time:7,sensor:"camera",duration:10},{time:9,sensor:"lidar",duration:8}],obstacles:[{position:{x:25,y:0},velocity:{x:-1,y:0},type:"pedestrian",spawnTime:8},{position:{x:40,y:-2},velocity:{x:0,y:0},type:"construction",spawnTime:0},{position:{x:50,y:2},velocity:{x:-10,y:0},type:"vehicle",spawnTime:10}],successCriteria:{maxCrashes:0,minSpeed:6}}],lM={id:"tutorial",name:"Tutorial: All Sensors Working",description:"Learn the controls with all sensors operational. No failures.",duration:15,sensorFailures:[],obstacles:[{position:{x:30,y:0},velocity:{x:-2,y:0},type:"pedestrian",spawnTime:5}],successCriteria:{maxCrashes:0,minSpeed:5}};function uM(){return[lM,...aM]}const cM=({onSelectScenario:t})=>{const e=uM();return ae.jsxs("div",{className:"menu-screen",children:[ae.jsx("h1",{className:"menu-title",children:"SensorBlind Racing"}),ae.jsx("p",{className:"menu-subtitle",children:"When Your LiDAR Dies at 60mph"}),ae.jsx("div",{className:"scenario-list",children:e.map(n=>ae.jsxs("div",{className:"scenario-card",onClick:()=>t(n),children:[ae.jsx("div",{className:"scenario-name",children:n.name}),ae.jsx("div",{className:"scenario-description",children:n.description}),ae.jsxs("div",{className:"scenario-meta",children:[ae.jsxs("span",{children:["⏱️ ",n.duration,"s"]}),ae.jsxs("span",{children:["⚠️ ",n.sensorFailures.length," failures"]}),ae.jsxs("span",{children:["🚧 ",n.obstacles.length," obstacles"]})]})]},n.id))}),ae.jsxs("div",{className:"branding",children:[ae.jsx("div",{className:"delby-logo",children:"DELBY AI"}),ae.jsx("div",{className:"delby-tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]})},fM=({score:t,onRestart:e})=>{const n=t.agentSuccessful&&t.agentCrashes<=t.mathCrashes,i=t.mathSuccessful&&t.mathCrashes<t.agentCrashes,r=()=>i&&!n?"The 'boring math' kept you safe while the cute AI avatar crashed. Real autonomous vehicles need probabilistic sensor fusion, not overconfident agents.":!i&&!n?"Both approaches struggled, but notice how the math-based system degrades gracefully while the agent panics. Uncertainty quantification saves lives.":i&&n?"Both survived! But check the crash counts - probabilistic methods handle sensor failures better than rule-based agents.":"The agent got lucky this time, but in real-world deployments, graceful degradation beats overconfidence every time.";return ae.jsxs("div",{className:"results-screen",children:[ae.jsx("h1",{className:"results-title",children:"Scenario Complete"}),ae.jsxs("div",{className:"results-comparison",children:[ae.jsxs("div",{className:"result-column agent",children:[ae.jsx("div",{className:"result-label",style:{color:"#ff6b6b"},children:'"Cute" AI Agent'}),ae.jsx("div",{className:"result-crashes",style:{color:"#ff6b6b"},children:t.agentCrashes}),ae.jsx("div",{style:{fontSize:"14px",color:"#aaa"},children:"crashes"}),ae.jsx("div",{className:`result-verdict ${t.agentSuccessful?"success":"failure"}`,children:t.agentSuccessful?"✓ Survived":"✗ Failed"})]}),ae.jsxs("div",{className:"result-column math",children:[ae.jsx("div",{className:"result-label",style:{color:"#4a90e2"},children:"Probabilistic Math"}),ae.jsx("div",{className:"result-crashes",style:{color:"#4a90e2"},children:t.mathCrashes}),ae.jsx("div",{style:{fontSize:"14px",color:"#aaa"},children:"crashes"}),ae.jsx("div",{className:`result-verdict ${t.mathSuccessful?"success":"failure"}`,children:t.mathSuccessful?"✓ Survived":"✗ Failed"})]})]}),ae.jsx("div",{className:"reveal-message",children:r()}),ae.jsxs("div",{style:{fontSize:"14px",color:"#666",marginBottom:"30px"},children:["Time: ",t.completionTime.toFixed(1),"s"]}),ae.jsx("button",{className:"btn btn-primary",onClick:e,children:"Back to Menu"}),ae.jsxs("div",{className:"branding",style:{position:"relative",marginTop:"40px"},children:[ae.jsx("div",{className:"delby-logo",children:"DELBY AI"}),ae.jsxs("div",{className:"delby-tagline",children:["This demo uses real Extended Kalman Filters, covariance intersection, and uncertainty propagation.",ae.jsx("br",{}),"No fake data. Just math."]})]})]})};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const id="160",hM=0,Zp=1,dM=2,X0=1,pM=2,Gi=3,Ur=0,kn=1,ii=2,Cr=0,so=1,Zf=2,Qp=3,Jp=4,mM=5,Xr=100,gM=101,vM=102,em=103,tm=104,_M=200,yM=201,xM=202,SM=203,Qf=204,Jf=205,MM=206,EM=207,wM=208,TM=209,AM=210,RM=211,CM=212,bM=213,PM=214,LM=0,DM=1,UM=2,du=3,IM=4,NM=5,FM=6,OM=7,rd=0,kM=1,zM=2,br=0,BM=1,HM=2,VM=3,GM=4,WM=5,jM=6,Y0=300,vo=301,_o=302,eh=303,th=304,Ou=306,nh=1e3,xi=1001,ih=1002,An=1003,nm=1004,Mc=1005,ti=1006,XM=1007,Ea=1008,Pr=1009,YM=1010,qM=1011,sd=1012,q0=1013,gr=1014,vr=1015,wa=1016,$0=1017,K0=1018,Jr=1020,$M=1021,Si=1023,KM=1024,ZM=1025,es=1026,yo=1027,QM=1028,Z0=1029,JM=1030,Q0=1031,J0=1033,Ec=33776,wc=33777,Tc=33778,Ac=33779,im=35840,rm=35841,sm=35842,om=35843,e_=36196,am=37492,lm=37496,um=37808,cm=37809,fm=37810,hm=37811,dm=37812,pm=37813,mm=37814,gm=37815,vm=37816,_m=37817,ym=37818,xm=37819,Sm=37820,Mm=37821,Rc=36492,Em=36494,wm=36495,eE=36283,Tm=36284,Am=36285,Rm=36286,t_=3e3,ts=3001,tE=3200,nE=3201,n_=0,iE=1,ri="",fn="srgb",er="srgb-linear",od="display-p3",ku="display-p3-linear",pu="linear",Pt="srgb",mu="rec709",gu="p3",Ms=7680,Cm=519,rE=512,sE=513,oE=514,i_=515,aE=516,lE=517,uE=518,cE=519,bm=35044,Pm="300 es",rh=1035,qi=2e3,vu=2001;class wo{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cc=Math.PI/180,sh=180/Math.PI;function Pa(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[t&255]+vn[t>>8&255]+vn[t>>16&255]+vn[t>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function Un(t,e,n){return Math.max(e,Math.min(n,t))}function fE(t,e){return(t%e+e)%e}function bc(t,e,n){return(1-n)*t+n*e}function Lm(t){return(t&t-1)===0&&t!==0}function oh(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Bo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ln(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class ct{constructor(e=0,n=0){ct.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,n,i,r,s,o,a,u,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,u,c)}set(e,n,i,r,s,o,a,u,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=u,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],u=i[6],c=i[1],h=i[4],p=i[7],m=i[2],g=i[5],S=i[8],E=r[0],_=r[3],f=r[6],y=r[1],x=r[4],T=r[7],F=r[2],P=r[5],b=r[8];return s[0]=o*E+a*y+u*F,s[3]=o*_+a*x+u*P,s[6]=o*f+a*T+u*b,s[1]=c*E+h*y+p*F,s[4]=c*_+h*x+p*P,s[7]=c*f+h*T+p*b,s[2]=m*E+g*y+S*F,s[5]=m*_+g*x+S*P,s[8]=m*f+g*T+S*b,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*s*h+i*a*u+r*s*c-r*o*u}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],c=e[7],h=e[8],p=h*o-a*c,m=a*u-h*s,g=c*s-o*u,S=n*p+i*m+r*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=p*E,e[1]=(r*c-h*i)*E,e[2]=(a*i-r*o)*E,e[3]=m*E,e[4]=(h*n-r*u)*E,e[5]=(r*s-a*n)*E,e[6]=g*E,e[7]=(i*u-c*n)*E,e[8]=(o*n-i*s)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const u=Math.cos(s),c=Math.sin(s);return this.set(i*u,i*c,-i*(u*o+c*a)+o+e,-r*c,r*u,-r*(-c*o+u*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Pc.makeScale(e,n)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,n){return this.premultiply(Pc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pc=new st;function r_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function _u(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function hE(){const t=_u("canvas");return t.style.display="block",t}const Dm={};function sa(t){t in Dm||(Dm[t]=!0,console.warn(t))}const Um=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Im=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),sl={[er]:{transfer:pu,primaries:mu,toReference:t=>t,fromReference:t=>t},[fn]:{transfer:Pt,primaries:mu,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[ku]:{transfer:pu,primaries:gu,toReference:t=>t.applyMatrix3(Im),fromReference:t=>t.applyMatrix3(Um)},[od]:{transfer:Pt,primaries:gu,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Im),fromReference:t=>t.applyMatrix3(Um).convertLinearToSRGB()}},dE=new Set([er,ku]),xt={enabled:!0,_workingColorSpace:er,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!dE.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=sl[e].toReference,r=sl[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return sl[t].primaries},getTransfer:function(t){return t===ri?pu:sl[t].transfer}};function oo(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Lc(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Es;class s_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=_u("canvas")),Es.width=e.width,Es.height=e.height;const i=Es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Es}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=_u("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=oo(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(oo(n[i]/255)*255):n[i]=oo(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pE=0;class o_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pE++}),this.uuid=Pa(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Dc(r[o].image)):s.push(Dc(r[o]))}else s=Dc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Dc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?s_.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mE=0;class zn extends wo{constructor(e=zn.DEFAULT_IMAGE,n=zn.DEFAULT_MAPPING,i=xi,r=xi,s=ti,o=Ea,a=Si,u=Pr,c=zn.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=Pa(),this.name="",this.source=new o_(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=u,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ts?fn:ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Y0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nh:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nh:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===fn?ts:t_}set encoding(e){sa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ts?fn:ri}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Y0;zn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,n=0,i=0,r=1){rn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const u=e.elements,c=u[0],h=u[4],p=u[8],m=u[1],g=u[5],S=u[9],E=u[2],_=u[6],f=u[10];if(Math.abs(h-m)<.01&&Math.abs(p-E)<.01&&Math.abs(S-_)<.01){if(Math.abs(h+m)<.1&&Math.abs(p+E)<.1&&Math.abs(S+_)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,T=(g+1)/2,F=(f+1)/2,P=(h+m)/4,b=(p+E)/4,V=(S+_)/4;return x>T&&x>F?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=P/i,s=b/i):T>F?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=P/r,s=V/r):F<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),i=b/s,r=V/s),this.set(i,r,s,n),this}let y=Math.sqrt((_-S)*(_-S)+(p-E)*(p-E)+(m-h)*(m-h));return Math.abs(y)<.001&&(y=1),this.x=(_-S)/y,this.y=(p-E)/y,this.z=(m-h)/y,this.w=Math.acos((c+g+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gE extends wo{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new rn(0,0,e,n),this.scissorTest=!1,this.viewport=new rn(0,0,e,n);const r={width:e,height:n,depth:1};i.encoding!==void 0&&(sa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ts?fn:ri),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new zn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new o_(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends gE{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class a_ extends zn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vE extends zn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class La{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let u=i[r+0],c=i[r+1],h=i[r+2],p=i[r+3];const m=s[o+0],g=s[o+1],S=s[o+2],E=s[o+3];if(a===0){e[n+0]=u,e[n+1]=c,e[n+2]=h,e[n+3]=p;return}if(a===1){e[n+0]=m,e[n+1]=g,e[n+2]=S,e[n+3]=E;return}if(p!==E||u!==m||c!==g||h!==S){let _=1-a;const f=u*m+c*g+h*S+p*E,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const F=Math.sqrt(x),P=Math.atan2(F,f*y);_=Math.sin(_*P)/F,a=Math.sin(a*P)/F}const T=a*y;if(u=u*_+m*T,c=c*_+g*T,h=h*_+S*T,p=p*_+E*T,_===1-a){const F=1/Math.sqrt(u*u+c*c+h*h+p*p);u*=F,c*=F,h*=F,p*=F}}e[n]=u,e[n+1]=c,e[n+2]=h,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],u=i[r+1],c=i[r+2],h=i[r+3],p=s[o],m=s[o+1],g=s[o+2],S=s[o+3];return e[n]=a*S+h*p+u*g-c*m,e[n+1]=u*S+h*m+c*p-a*g,e[n+2]=c*S+h*g+a*m-u*p,e[n+3]=h*S-a*p-u*m-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,u=Math.sin,c=a(i/2),h=a(r/2),p=a(s/2),m=u(i/2),g=u(r/2),S=u(s/2);switch(o){case"XYZ":this._x=m*h*p+c*g*S,this._y=c*g*p-m*h*S,this._z=c*h*S+m*g*p,this._w=c*h*p-m*g*S;break;case"YXZ":this._x=m*h*p+c*g*S,this._y=c*g*p-m*h*S,this._z=c*h*S-m*g*p,this._w=c*h*p+m*g*S;break;case"ZXY":this._x=m*h*p-c*g*S,this._y=c*g*p+m*h*S,this._z=c*h*S+m*g*p,this._w=c*h*p-m*g*S;break;case"ZYX":this._x=m*h*p-c*g*S,this._y=c*g*p+m*h*S,this._z=c*h*S-m*g*p,this._w=c*h*p+m*g*S;break;case"YZX":this._x=m*h*p+c*g*S,this._y=c*g*p+m*h*S,this._z=c*h*S-m*g*p,this._w=c*h*p-m*g*S;break;case"XZY":this._x=m*h*p-c*g*S,this._y=c*g*p-m*h*S,this._z=c*h*S+m*g*p,this._w=c*h*p+m*g*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],u=n[9],c=n[2],h=n[6],p=n[10],m=i+a+p;if(m>0){const g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(h-u)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(i>a&&i>p){const g=2*Math.sqrt(1+i-a-p);this._w=(h-u)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>p){const g=2*Math.sqrt(1+a-i-p);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(u+h)/g}else{const g=2*Math.sqrt(1+p-i-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(u+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Un(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,u=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*u,this._y=r*h+o*u+s*a-i*c,this._z=s*h+o*c+i*u-r*a,this._w=o*h-i*a-r*u-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const u=1-a*a;if(u<=Number.EPSILON){const g=1-n;return this._w=g*o+n*this._w,this._x=g*i+n*this._x,this._y=g*r+n*this._y,this._z=g*s+n*this._z,this.normalize(),this}const c=Math.sqrt(u),h=Math.atan2(c,a),p=Math.sin((1-n)*h)/c,m=Math.sin(n*h)/c;return this._w=o*p+this._w*m,this._x=i*p+this._x*m,this._y=r*p+this._y*m,this._z=s*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,n=0,i=0){$.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Nm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Nm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,u=e.w,c=2*(o*r-a*i),h=2*(a*n-s*r),p=2*(s*i-o*n);return this.x=n+u*c+o*p-a*h,this.y=i+u*h+a*c-s*p,this.z=r+u*p+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,u=n.z;return this.x=r*u-s*a,this.y=s*o-i*u,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uc=new $,Nm=new La;class Da{constructor(e=new $(1/0,1/0,1/0),n=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(di.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(di.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=di.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(s,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),al.subVectors(this.max,Ho),ws.subVectors(e.a,Ho),Ts.subVectors(e.b,Ho),As.subVectors(e.c,Ho),sr.subVectors(Ts,ws),or.subVectors(As,Ts),kr.subVectors(ws,As);let n=[0,-sr.z,sr.y,0,-or.z,or.y,0,-kr.z,kr.y,sr.z,0,-sr.x,or.z,0,-or.x,kr.z,0,-kr.x,-sr.y,sr.x,0,-or.y,or.x,0,-kr.y,kr.x,0];return!Ic(n,ws,Ts,As,al)||(n=[1,0,0,0,1,0,0,0,1],!Ic(n,ws,Ts,As,al))?!1:(ll.crossVectors(sr,or),n=[ll.x,ll.y,ll.z],Ic(n,ws,Ts,As,al))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ki=[new $,new $,new $,new $,new $,new $,new $,new $],di=new $,ol=new Da,ws=new $,Ts=new $,As=new $,sr=new $,or=new $,kr=new $,Ho=new $,al=new $,ll=new $,zr=new $;function Ic(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){zr.fromArray(t,s);const a=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),u=e.dot(zr),c=n.dot(zr),h=i.dot(zr);if(Math.max(-Math.max(u,c,h),Math.min(u,c,h))>a)return!1}return!0}const _E=new Da,Vo=new $,Nc=new $;class Ua{constructor(e=new $,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):_E.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const n=Vo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Nc)),this.expandByPoint(Vo.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zi=new $,Fc=new $,ul=new $,ar=new $,Oc=new $,cl=new $,kc=new $;class ad{constructor(e=new $,n=new $(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=zi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,n),zi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Fc.copy(e).add(n).multiplyScalar(.5),ul.copy(n).sub(e).normalize(),ar.copy(this.origin).sub(Fc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(ul),a=ar.dot(this.direction),u=-ar.dot(ul),c=ar.lengthSq(),h=Math.abs(1-o*o);let p,m,g,S;if(h>0)if(p=o*u-a,m=o*a-u,S=s*h,p>=0)if(m>=-S)if(m<=S){const E=1/h;p*=E,m*=E,g=p*(p+o*m+2*a)+m*(o*p+m+2*u)+c}else m=s,p=Math.max(0,-(o*m+a)),g=-p*p+m*(m+2*u)+c;else m=-s,p=Math.max(0,-(o*m+a)),g=-p*p+m*(m+2*u)+c;else m<=-S?(p=Math.max(0,-(-o*s+a)),m=p>0?-s:Math.min(Math.max(-s,-u),s),g=-p*p+m*(m+2*u)+c):m<=S?(p=0,m=Math.min(Math.max(-s,-u),s),g=m*(m+2*u)+c):(p=Math.max(0,-(o*s+a)),m=p>0?s:Math.min(Math.max(-s,-u),s),g=-p*p+m*(m+2*u)+c);else m=o>0?-s:s,p=Math.max(0,-(o*m+a)),g=-p*p+m*(m+2*u)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Fc).addScaledVector(ul,m),g}intersectSphere(e,n){zi.subVectors(e.center,this.origin);const i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,u=i+o;return u<0?null:a<0?this.at(u,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,u;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),h>=0?(s=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(s=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-m.z)*p,u=(e.max.z-m.z)*p):(a=(e.max.z-m.z)*p,u=(e.min.z-m.z)*p),i>u||a>r)||((a>i||i!==i)&&(i=a),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,n,i,r,s){Oc.subVectors(n,e),cl.subVectors(i,e),kc.crossVectors(Oc,cl);let o=this.direction.dot(kc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ar.subVectors(this.origin,e);const u=a*this.direction.dot(cl.crossVectors(ar,cl));if(u<0)return null;const c=a*this.direction.dot(Oc.cross(ar));if(c<0||u+c>o)return null;const h=-a*ar.dot(kc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(e,n,i,r,s,o,a,u,c,h,p,m,g,S,E,_){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,u,c,h,p,m,g,S,E,_)}set(e,n,i,r,s,o,a,u,c,h,p,m,g,S,E,_){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=u,f[2]=c,f[6]=h,f[10]=p,f[14]=m,f[3]=g,f[7]=S,f[11]=E,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),u=Math.cos(r),c=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const m=o*h,g=o*p,S=a*h,E=a*p;n[0]=u*h,n[4]=-u*p,n[8]=c,n[1]=g+S*c,n[5]=m-E*c,n[9]=-a*u,n[2]=E-m*c,n[6]=S+g*c,n[10]=o*u}else if(e.order==="YXZ"){const m=u*h,g=u*p,S=c*h,E=c*p;n[0]=m+E*a,n[4]=S*a-g,n[8]=o*c,n[1]=o*p,n[5]=o*h,n[9]=-a,n[2]=g*a-S,n[6]=E+m*a,n[10]=o*u}else if(e.order==="ZXY"){const m=u*h,g=u*p,S=c*h,E=c*p;n[0]=m-E*a,n[4]=-o*p,n[8]=S+g*a,n[1]=g+S*a,n[5]=o*h,n[9]=E-m*a,n[2]=-o*c,n[6]=a,n[10]=o*u}else if(e.order==="ZYX"){const m=o*h,g=o*p,S=a*h,E=a*p;n[0]=u*h,n[4]=S*c-g,n[8]=m*c+E,n[1]=u*p,n[5]=E*c+m,n[9]=g*c-S,n[2]=-c,n[6]=a*u,n[10]=o*u}else if(e.order==="YZX"){const m=o*u,g=o*c,S=a*u,E=a*c;n[0]=u*h,n[4]=E-m*p,n[8]=S*p+g,n[1]=p,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=g*p+S,n[10]=m-E*p}else if(e.order==="XZY"){const m=o*u,g=o*c,S=a*u,E=a*c;n[0]=u*h,n[4]=-p,n[8]=c*h,n[1]=m*p+E,n[5]=o*h,n[9]=g*p-S,n[2]=S*p-g,n[6]=a*h,n[10]=E*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yE,e,xE)}lookAt(e,n,i){const r=this.elements;return Bn.subVectors(e,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),lr.crossVectors(i,Bn),lr.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),lr.crossVectors(i,Bn)),lr.normalize(),fl.crossVectors(Bn,lr),r[0]=lr.x,r[4]=fl.x,r[8]=Bn.x,r[1]=lr.y,r[5]=fl.y,r[9]=Bn.y,r[2]=lr.z,r[6]=fl.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],u=i[8],c=i[12],h=i[1],p=i[5],m=i[9],g=i[13],S=i[2],E=i[6],_=i[10],f=i[14],y=i[3],x=i[7],T=i[11],F=i[15],P=r[0],b=r[4],V=r[8],R=r[12],M=r[1],I=r[5],G=r[9],X=r[13],O=r[2],W=r[6],k=r[10],q=r[14],z=r[3],j=r[7],K=r[11],re=r[15];return s[0]=o*P+a*M+u*O+c*z,s[4]=o*b+a*I+u*W+c*j,s[8]=o*V+a*G+u*k+c*K,s[12]=o*R+a*X+u*q+c*re,s[1]=h*P+p*M+m*O+g*z,s[5]=h*b+p*I+m*W+g*j,s[9]=h*V+p*G+m*k+g*K,s[13]=h*R+p*X+m*q+g*re,s[2]=S*P+E*M+_*O+f*z,s[6]=S*b+E*I+_*W+f*j,s[10]=S*V+E*G+_*k+f*K,s[14]=S*R+E*X+_*q+f*re,s[3]=y*P+x*M+T*O+F*z,s[7]=y*b+x*I+T*W+F*j,s[11]=y*V+x*G+T*k+F*K,s[15]=y*R+x*X+T*q+F*re,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],u=e[9],c=e[13],h=e[2],p=e[6],m=e[10],g=e[14],S=e[3],E=e[7],_=e[11],f=e[15];return S*(+s*u*p-r*c*p-s*a*m+i*c*m+r*a*g-i*u*g)+E*(+n*u*g-n*c*m+s*o*m-r*o*g+r*c*h-s*u*h)+_*(+n*c*p-n*a*g-s*o*p+i*o*g+s*a*h-i*c*h)+f*(-r*a*h-n*u*p+n*a*m+r*o*p-i*o*m+i*u*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],c=e[7],h=e[8],p=e[9],m=e[10],g=e[11],S=e[12],E=e[13],_=e[14],f=e[15],y=p*_*c-E*m*c+E*u*g-a*_*g-p*u*f+a*m*f,x=S*m*c-h*_*c-S*u*g+o*_*g+h*u*f-o*m*f,T=h*E*c-S*p*c+S*a*g-o*E*g-h*a*f+o*p*f,F=S*p*u-h*E*u-S*a*m+o*E*m+h*a*_-o*p*_,P=n*y+i*x+r*T+s*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/P;return e[0]=y*b,e[1]=(E*m*s-p*_*s-E*r*g+i*_*g+p*r*f-i*m*f)*b,e[2]=(a*_*s-E*u*s+E*r*c-i*_*c-a*r*f+i*u*f)*b,e[3]=(p*u*s-a*m*s-p*r*c+i*m*c+a*r*g-i*u*g)*b,e[4]=x*b,e[5]=(h*_*s-S*m*s+S*r*g-n*_*g-h*r*f+n*m*f)*b,e[6]=(S*u*s-o*_*s-S*r*c+n*_*c+o*r*f-n*u*f)*b,e[7]=(o*m*s-h*u*s+h*r*c-n*m*c-o*r*g+n*u*g)*b,e[8]=T*b,e[9]=(S*p*s-h*E*s-S*i*g+n*E*g+h*i*f-n*p*f)*b,e[10]=(o*E*s-S*a*s+S*i*c-n*E*c-o*i*f+n*a*f)*b,e[11]=(h*a*s-o*p*s-h*i*c+n*p*c+o*i*g-n*a*g)*b,e[12]=F*b,e[13]=(h*E*r-S*p*r+S*i*m-n*E*m-h*i*_+n*p*_)*b,e[14]=(S*a*r-o*E*r-S*i*u+n*E*u+o*i*_-n*a*_)*b,e[15]=(o*p*r-h*a*r+h*i*u-n*p*u-o*i*m+n*a*m)*b,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,u=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*u,c*u+r*a,0,c*a+r*u,h*a+i,h*u-r*o,0,c*u-r*a,h*u+r*o,s*u*u+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,u=n._w,c=s+s,h=o+o,p=a+a,m=s*c,g=s*h,S=s*p,E=o*h,_=o*p,f=a*p,y=u*c,x=u*h,T=u*p,F=i.x,P=i.y,b=i.z;return r[0]=(1-(E+f))*F,r[1]=(g+T)*F,r[2]=(S-x)*F,r[3]=0,r[4]=(g-T)*P,r[5]=(1-(m+f))*P,r[6]=(_+y)*P,r[7]=0,r[8]=(S+x)*b,r[9]=(_-y)*b,r[10]=(1-(m+E))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=Rs.set(r[0],r[1],r[2]).length();const o=Rs.set(r[4],r[5],r[6]).length(),a=Rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],pi.copy(this);const c=1/s,h=1/o,p=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=p,pi.elements[9]*=p,pi.elements[10]*=p,n.setFromRotationMatrix(pi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=qi){const u=this.elements,c=2*s/(n-e),h=2*s/(i-r),p=(n+e)/(n-e),m=(i+r)/(i-r);let g,S;if(a===qi)g=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===vu)g=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=h,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=qi){const u=this.elements,c=1/(n-e),h=1/(i-r),p=1/(o-s),m=(n+e)*c,g=(i+r)*h;let S,E;if(a===qi)S=(o+s)*p,E=-2*p;else if(a===vu)S=s*p,E=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-m,u[1]=0,u[5]=2*h,u[9]=0,u[13]=-g,u[2]=0,u[6]=0,u[10]=E,u[14]=-S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Rs=new $,pi=new Wt,yE=new $(0,0,0),xE=new $(1,1,1),lr=new $,fl=new $,Bn=new $,Fm=new Wt,Om=new La;class zu{constructor(e=0,n=0,i=0,r=zu.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],u=r[1],c=r[5],h=r[9],p=r[2],m=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Un(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Un(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Fm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Om.setFromEuler(this),this.setFromQuaternion(Om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zu.DEFAULT_ORDER="XYZ";class l_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let SE=0;const km=new $,Cs=new La,Bi=new Wt,hl=new $,Go=new $,ME=new $,EE=new La,zm=new $(1,0,0),Bm=new $(0,1,0),Hm=new $(0,0,1),wE={type:"added"},TE={type:"removed"};class on extends wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:SE++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new $,n=new zu,i=new La,r=new $(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Wt},normalMatrix:{value:new st}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new l_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Cs.setFromAxisAngle(e,n),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,n){return Cs.setFromAxisAngle(e,n),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(zm,e)}rotateY(e){return this.rotateOnAxis(Bm,e)}rotateZ(e){return this.rotateOnAxis(Hm,e)}translateOnAxis(e,n){return km.copy(e).applyQuaternion(this.quaternion),this.position.add(km.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(zm,e)}translateY(e){return this.translateOnAxis(Bm,e)}translateZ(e){return this.translateOnAxis(Hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?hl.copy(e):hl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Go,hl,this.up):Bi.lookAt(hl,Go,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),Cs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wE)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(TE)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,ME),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,EE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let c=0,h=u.length;c<h;c++){const p=u[c];s(e.shapes,p)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,c=this.material.length;u<c;u++)a.push(s(e.materials,this.material[u]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];r.animations.push(s(e.animations,u))}}if(n){const a=o(e.geometries),u=o(e.materials),c=o(e.textures),h=o(e.images),p=o(e.shapes),m=o(e.skeletons),g=o(e.animations),S=o(e.nodes);a.length>0&&(i.geometries=a),u.length>0&&(i.materials=u),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),g.length>0&&(i.animations=g),S.length>0&&(i.nodes=S)}return i.object=r,i;function o(a){const u=[];for(const c in a){const h=a[c];delete h.metadata,u.push(h)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}on.DEFAULT_UP=new $(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new $,Hi=new $,zc=new $,Vi=new $,bs=new $,Ps=new $,Vm=new $,Bc=new $,Hc=new $,Vc=new $;let dl=!1;class yi{constructor(e=new $,n=new $,i=new $){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),mi.subVectors(e,n),r.cross(mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){mi.subVectors(r,n),Hi.subVectors(i,n),zc.subVectors(e,n);const o=mi.dot(mi),a=mi.dot(Hi),u=mi.dot(zc),c=Hi.dot(Hi),h=Hi.dot(zc),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;const m=1/p,g=(c*u-a*h)*m,S=(o*h-a*u)*m;return s.set(1-g-S,S,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getUV(e,n,i,r,s,o,a,u){return dl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),dl=!0),this.getInterpolation(e,n,i,r,s,o,a,u)}static getInterpolation(e,n,i,r,s,o,a,u){return this.getBarycoord(e,n,i,r,Vi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Vi.x),u.addScaledVector(o,Vi.y),u.addScaledVector(a,Vi.z),u)}static isFrontFacing(e,n,i,r){return mi.subVectors(i,n),Hi.subVectors(e,n),mi.cross(Hi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),mi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return yi.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return dl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),dl=!0),yi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return yi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;bs.subVectors(r,i),Ps.subVectors(s,i),Bc.subVectors(e,i);const u=bs.dot(Bc),c=Ps.dot(Bc);if(u<=0&&c<=0)return n.copy(i);Hc.subVectors(e,r);const h=bs.dot(Hc),p=Ps.dot(Hc);if(h>=0&&p<=h)return n.copy(r);const m=u*p-h*c;if(m<=0&&u>=0&&h<=0)return o=u/(u-h),n.copy(i).addScaledVector(bs,o);Vc.subVectors(e,s);const g=bs.dot(Vc),S=Ps.dot(Vc);if(S>=0&&g<=S)return n.copy(s);const E=g*c-u*S;if(E<=0&&c>=0&&S<=0)return a=c/(c-S),n.copy(i).addScaledVector(Ps,a);const _=h*S-g*p;if(_<=0&&p-h>=0&&g-S>=0)return Vm.subVectors(s,r),a=(p-h)/(p-h+(g-S)),n.copy(r).addScaledVector(Vm,a);const f=1/(_+E+m);return o=E*f,a=m*f,n.copy(i).addScaledVector(bs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const u_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},pl={h:0,s:0,l:0};function Gc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ot{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=xt.workingColorSpace){return this.r=e,this.g=n,this.b=i,xt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=xt.workingColorSpace){if(e=fE(e,1),n=Un(n,0,1),i=Un(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Gc(o,s,e+1/3),this.g=Gc(o,s,e),this.b=Gc(o,s,e-1/3)}return xt.toWorkingColorSpace(this,r),this}setStyle(e,n=fn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=fn){const i=u_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}copyLinearToSRGB(e){return this.r=Lc(e.r),this.g=Lc(e.g),this.b=Lc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return xt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Un(_n.r*255,0,255))*65536+Math.round(Un(_n.g*255,0,255))*256+Math.round(Un(_n.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=xt.workingColorSpace){xt.fromWorkingColorSpace(_n.copy(this),n);const i=_n.r,r=_n.g,s=_n.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let u,c;const h=(a+o)/2;if(a===o)u=0,c=0;else{const p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:u=(r-s)/p+(r<s?6:0);break;case r:u=(s-i)/p+2;break;case s:u=(i-r)/p+4;break}u/=6}return e.h=u,e.s=c,e.l=h,e}getRGB(e,n=xt.workingColorSpace){return xt.fromWorkingColorSpace(_n.copy(this),n),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=fn){xt.fromWorkingColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,r=_n.b;return e!==fn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+n,ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ur),e.getHSL(pl);const i=bc(ur.h,pl.h,n),r=bc(ur.s,pl.s,n),s=bc(ur.l,pl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new ot;ot.NAMES=u_;let AE=0;class fs extends wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AE++}),this.uuid=Pa(),this.name="",this.type="Material",this.blending=so,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qf,this.blendDst=Jf,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=du,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(i.blending=this.blending),this.side!==Ur&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qf&&(i.blendSrc=this.blendSrc),this.blendDst!==Jf&&(i.blendDst=this.blendDst),this.blendEquation!==Xr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==du&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const u=s[a];delete u.metadata,o.push(u)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Mi extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new $,ml=new ct;class jn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=bm,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=vr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ml.fromBufferAttribute(this,n),ml.applyMatrix3(e),this.setXY(n,ml.x,ml.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Bo(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Bo(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Bo(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Bo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Bo(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),i=Ln(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),i=Ln(i,this.array),r=Ln(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),i=Ln(i,this.array),r=Ln(r,this.array),s=Ln(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bm&&(e.usage=this.usage),e}}class c_ extends jn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class f_ extends jn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class zt extends jn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let RE=0;const Qn=new Wt,Wc=new on,Ls=new $,Hn=new Da,Wo=new Da,tn=new $;class Sn extends wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(r_(e)?f_:c_)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new zt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Da);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ua);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Hn.min,Wo.min),Hn.expandByPoint(tn),tn.addVectors(Hn.max,Wo.max),Hn.expandByPoint(tn)):(Hn.expandByPoint(Wo.min),Hn.expandByPoint(Wo.max))}Hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],u=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),u&&(Ls.fromBufferAttribute(e,c),tn.add(Ls)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*a),4));const u=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<a;M++)c[M]=new $,h[M]=new $;const p=new $,m=new $,g=new $,S=new ct,E=new ct,_=new ct,f=new $,y=new $;function x(M,I,G){p.fromArray(r,M*3),m.fromArray(r,I*3),g.fromArray(r,G*3),S.fromArray(o,M*2),E.fromArray(o,I*2),_.fromArray(o,G*2),m.sub(p),g.sub(p),E.sub(S),_.sub(S);const X=1/(E.x*_.y-_.x*E.y);isFinite(X)&&(f.copy(m).multiplyScalar(_.y).addScaledVector(g,-E.y).multiplyScalar(X),y.copy(g).multiplyScalar(E.x).addScaledVector(m,-_.x).multiplyScalar(X),c[M].add(f),c[I].add(f),c[G].add(f),h[M].add(y),h[I].add(y),h[G].add(y))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let M=0,I=T.length;M<I;++M){const G=T[M],X=G.start,O=G.count;for(let W=X,k=X+O;W<k;W+=3)x(i[W+0],i[W+1],i[W+2])}const F=new $,P=new $,b=new $,V=new $;function R(M){b.fromArray(s,M*3),V.copy(b);const I=c[M];F.copy(I),F.sub(b.multiplyScalar(b.dot(I))).normalize(),P.crossVectors(V,I);const X=P.dot(h[M])<0?-1:1;u[M*4]=F.x,u[M*4+1]=F.y,u[M*4+2]=F.z,u[M*4+3]=X}for(let M=0,I=T.length;M<I;++M){const G=T[M],X=G.start,O=G.count;for(let W=X,k=X+O;W<k;W+=3)R(i[W+0]),R(i[W+1]),R(i[W+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,g=i.count;m<g;m++)i.setXYZ(m,0,0,0);const r=new $,s=new $,o=new $,a=new $,u=new $,c=new $,h=new $,p=new $;if(e)for(let m=0,g=e.count;m<g;m+=3){const S=e.getX(m+0),E=e.getX(m+1),_=e.getX(m+2);r.fromBufferAttribute(n,S),s.fromBufferAttribute(n,E),o.fromBufferAttribute(n,_),h.subVectors(o,s),p.subVectors(r,s),h.cross(p),a.fromBufferAttribute(i,S),u.fromBufferAttribute(i,E),c.fromBufferAttribute(i,_),a.add(h),u.add(h),c.add(h),i.setXYZ(S,a.x,a.y,a.z),i.setXYZ(E,u.x,u.y,u.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let m=0,g=n.count;m<g;m+=3)r.fromBufferAttribute(n,m+0),s.fromBufferAttribute(n,m+1),o.fromBufferAttribute(n,m+2),h.subVectors(o,s),p.subVectors(r,s),h.cross(p),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,u){const c=a.array,h=a.itemSize,p=a.normalized,m=new c.constructor(u.length*h);let g=0,S=0;for(let E=0,_=u.length;E<_;E++){a.isInterleavedBufferAttribute?g=u[E]*a.data.stride+a.offset:g=u[E]*h;for(let f=0;f<h;f++)m[S++]=c[g++]}return new jn(m,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Sn,i=this.index.array,r=this.attributes;for(const a in r){const u=r[a],c=e(u,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const u=[],c=s[a];for(let h=0,p=c.length;h<p;h++){const m=c[h],g=e(m,i);u.push(g)}n.morphAttributes[a]=u}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const u in i){const c=i[u];e.data.attributes[u]=c.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],h=[];for(let p=0,m=c.length;p<m;p++){const g=c[p];h.push(g.toJSON(e.data))}h.length>0&&(r[u]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],p=s[c];for(let m=0,g=p.length;m<g;m++)h.push(p[m].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gm=new Wt,Br=new ad,gl=new Ua,Wm=new $,Ds=new $,Us=new $,Is=new $,jc=new $,vl=new $,_l=new ct,yl=new ct,xl=new ct,jm=new $,Xm=new $,Ym=new $,Sl=new $,Ml=new $;class St extends on{constructor(e=new Sn,n=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){vl.set(0,0,0);for(let u=0,c=s.length;u<c;u++){const h=a[u],p=s[u];h!==0&&(jc.fromBufferAttribute(p,e),o?vl.addScaledVector(jc,h):vl.addScaledVector(jc.sub(n),h))}n.add(vl)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(gl.containsPoint(Br.origin)===!1&&(Br.intersectSphere(gl,Wm)===null||Br.origin.distanceToSquared(Wm)>(e.far-e.near)**2))&&(Gm.copy(s).invert(),Br.copy(e.ray).applyMatrix4(Gm),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Br)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,m=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let S=0,E=m.length;S<E;S++){const _=m[S],f=o[_.materialIndex],y=Math.max(_.start,g.start),x=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let T=y,F=x;T<F;T+=3){const P=a.getX(T),b=a.getX(T+1),V=a.getX(T+2);r=El(this,f,e,i,c,h,p,P,b,V),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const S=Math.max(0,g.start),E=Math.min(a.count,g.start+g.count);for(let _=S,f=E;_<f;_+=3){const y=a.getX(_),x=a.getX(_+1),T=a.getX(_+2);r=El(this,o,e,i,c,h,p,y,x,T),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let S=0,E=m.length;S<E;S++){const _=m[S],f=o[_.materialIndex],y=Math.max(_.start,g.start),x=Math.min(u.count,Math.min(_.start+_.count,g.start+g.count));for(let T=y,F=x;T<F;T+=3){const P=T,b=T+1,V=T+2;r=El(this,f,e,i,c,h,p,P,b,V),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const S=Math.max(0,g.start),E=Math.min(u.count,g.start+g.count);for(let _=S,f=E;_<f;_+=3){const y=_,x=_+1,T=_+2;r=El(this,o,e,i,c,h,p,y,x,T),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function CE(t,e,n,i,r,s,o,a){let u;if(e.side===kn?u=i.intersectTriangle(o,s,r,!0,a):u=i.intersectTriangle(r,s,o,e.side===Ur,a),u===null)return null;Ml.copy(a),Ml.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Ml);return c<n.near||c>n.far?null:{distance:c,point:Ml.clone(),object:t}}function El(t,e,n,i,r,s,o,a,u,c){t.getVertexPosition(a,Ds),t.getVertexPosition(u,Us),t.getVertexPosition(c,Is);const h=CE(t,e,n,i,Ds,Us,Is,Sl);if(h){r&&(_l.fromBufferAttribute(r,a),yl.fromBufferAttribute(r,u),xl.fromBufferAttribute(r,c),h.uv=yi.getInterpolation(Sl,Ds,Us,Is,_l,yl,xl,new ct)),s&&(_l.fromBufferAttribute(s,a),yl.fromBufferAttribute(s,u),xl.fromBufferAttribute(s,c),h.uv1=yi.getInterpolation(Sl,Ds,Us,Is,_l,yl,xl,new ct),h.uv2=h.uv1),o&&(jm.fromBufferAttribute(o,a),Xm.fromBufferAttribute(o,u),Ym.fromBufferAttribute(o,c),h.normal=yi.getInterpolation(Sl,Ds,Us,Is,jm,Xm,Ym,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:u,c,normal:new $,materialIndex:0};yi.getNormal(Ds,Us,Is,p.normal),h.face=p}return h}class li extends Sn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const u=[],c=[],h=[],p=[];let m=0,g=0;S("z","y","x",-1,-1,i,n,e,o,s,0),S("z","y","x",1,-1,i,n,-e,o,s,1),S("x","z","y",1,1,e,i,n,r,o,2),S("x","z","y",1,-1,e,i,-n,r,o,3),S("x","y","z",1,-1,e,n,i,r,s,4),S("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(u),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(p,2));function S(E,_,f,y,x,T,F,P,b,V,R){const M=T/b,I=F/V,G=T/2,X=F/2,O=P/2,W=b+1,k=V+1;let q=0,z=0;const j=new $;for(let K=0;K<k;K++){const re=K*I-X;for(let se=0;se<W;se++){const J=se*M-G;j[E]=J*y,j[_]=re*x,j[f]=O,c.push(j.x,j.y,j.z),j[E]=0,j[_]=0,j[f]=P>0?1:-1,h.push(j.x,j.y,j.z),p.push(se/b),p.push(1-K/V),q+=1}}for(let K=0;K<V;K++)for(let re=0;re<b;re++){const se=m+re+W*K,J=m+re+W*(K+1),oe=m+(re+1)+W*(K+1),me=m+(re+1)+W*K;u.push(se,J,me),u.push(J,oe,me),z+=6}a.addGroup(g,z,R),g+=z,m+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function wn(t){const e={};for(let n=0;n<t.length;n++){const i=xo(t[n]);for(const r in i)e[r]=i[r]}return e}function bE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function h_(t){return t.getRenderTarget()===null?t.outputColorSpace:xt.workingColorSpace}const PE={clone:xo,merge:wn};var LE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,DE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LE,this.fragmentShader=DE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=bE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class d_ extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=qi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class ni extends d_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=sh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sh*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Cc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/u,n-=o.offsetY*i/c,r*=o.width/u,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ns=-90,Fs=1;class UE extends on{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ni(Ns,Fs,e,n);r.layers=this.layers,this.add(r);const s=new ni(Ns,Fs,e,n);s.layers=this.layers,this.add(s);const o=new ni(Ns,Fs,e,n);o.layers=this.layers,this.add(o);const a=new ni(Ns,Fs,e,n);a.layers=this.layers,this.add(a);const u=new ni(Ns,Fs,e,n);u.layers=this.layers,this.add(u);const c=new ni(Ns,Fs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,u]=n;for(const c of n)this.remove(c);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===vu)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,u,c,h]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,u),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(p,m,g),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}}class p_ extends zn{constructor(e,n,i,r,s,o,a,u,c,h){e=e!==void 0?e:[],n=n!==void 0?n:vo,super(e,n,i,r,s,o,a,u,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class IE extends as{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(sa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ts?fn:ri),this.texture=new p_(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ti}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new li(5,5,5),s=new ls({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:Cr});s.uniforms.tEquirect.value=n;const o=new St(r,s),a=n.minFilter;return n.minFilter===Ea&&(n.minFilter=ti),new UE(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Xc=new $,NE=new $,FE=new st;class Wr{constructor(e=new $(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Xc.subVectors(i,n).cross(NE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Xc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||FE.getNormalMatrix(e),r=this.coplanarPoint(Xc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new Ua,wl=new $;class ld{constructor(e=new Wr,n=new Wr,i=new Wr,r=new Wr,s=new Wr,o=new Wr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=qi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],u=r[3],c=r[4],h=r[5],p=r[6],m=r[7],g=r[8],S=r[9],E=r[10],_=r[11],f=r[12],y=r[13],x=r[14],T=r[15];if(i[0].setComponents(u-s,m-c,_-g,T-f).normalize(),i[1].setComponents(u+s,m+c,_+g,T+f).normalize(),i[2].setComponents(u+o,m+h,_+S,T+y).normalize(),i[3].setComponents(u-o,m-h,_-S,T-y).normalize(),i[4].setComponents(u-a,m-p,_-E,T-x).normalize(),n===qi)i[5].setComponents(u+a,m+p,_+E,T+x).normalize();else if(n===vu)i[5].setComponents(a,p,E,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function m_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function OE(t,e){const n=e.isWebGL2,i=new WeakMap;function r(c,h){const p=c.array,m=c.usage,g=p.byteLength,S=t.createBuffer();t.bindBuffer(h,S),t.bufferData(h,p,m),c.onUploadCallback();let E;if(p instanceof Float32Array)E=t.FLOAT;else if(p instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)E=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else E=t.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=t.SHORT;else if(p instanceof Uint32Array)E=t.UNSIGNED_INT;else if(p instanceof Int32Array)E=t.INT;else if(p instanceof Int8Array)E=t.BYTE;else if(p instanceof Uint8Array)E=t.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:g}}function s(c,h,p){const m=h.array,g=h._updateRange,S=h.updateRanges;if(t.bindBuffer(p,c),g.count===-1&&S.length===0&&t.bufferSubData(p,0,m),S.length!==0){for(let E=0,_=S.length;E<_;E++){const f=S[E];n?t.bufferSubData(p,f.start*m.BYTES_PER_ELEMENT,m,f.start,f.count):t.bufferSubData(p,f.start*m.BYTES_PER_ELEMENT,m.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}g.count!==-1&&(n?t.bufferSubData(p,g.offset*m.BYTES_PER_ELEMENT,m,g.offset,g.count):t.bufferSubData(p,g.offset*m.BYTES_PER_ELEMENT,m.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function u(c,h){if(c.isGLBufferAttribute){const m=i.get(c);(!m||m.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const p=i.get(c);if(p===void 0)i.set(c,r(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,c,h),p.version=c.version}}return{get:o,remove:a,update:u}}class Ia extends Sn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),u=Math.floor(r),c=a+1,h=u+1,p=e/a,m=n/u,g=[],S=[],E=[],_=[];for(let f=0;f<h;f++){const y=f*m-o;for(let x=0;x<c;x++){const T=x*p-s;S.push(T,-y,0),E.push(0,0,1),_.push(x/a),_.push(1-f/u)}}for(let f=0;f<u;f++)for(let y=0;y<a;y++){const x=y+c*f,T=y+c*(f+1),F=y+1+c*(f+1),P=y+1+c*f;g.push(x,T,P),g.push(T,F,P)}this.setIndex(g),this.setAttribute("position",new zt(S,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.width,e.height,e.widthSegments,e.heightSegments)}}var kE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zE=`#ifdef USE_ALPHAHASH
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
#endif`,BE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,HE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VE=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,GE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WE=`#ifdef USE_AOMAP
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
#endif`,jE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XE=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,YE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,qE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$E=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZE=`#ifdef USE_IRIDESCENCE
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
#endif`,QE=`#ifdef USE_BUMPMAP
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
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,ew=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ow=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,aw=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,lw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uw=`vec3 transformedNormal = objectNormal;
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
#endif`,cw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pw="gl_FragColor = linearToOutputTexel( gl_FragColor );",mw=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,gw=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,vw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_w=`#ifdef USE_ENVMAP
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
#endif`,yw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xw=`#ifdef USE_ENVMAP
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
#endif`,Sw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ew=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ww=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tw=`#ifdef USE_GRADIENTMAP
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
}`,Aw=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Rw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pw=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Lw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Dw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fw=`PhysicalMaterial material;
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
#endif`,Ow=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,kw=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,zw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ww=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,jw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qw=`#if defined( USE_POINTS_UV )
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
#endif`,$w=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zw=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Jw=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,e1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,E1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,T1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P1=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,j1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,K1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z1=`#include <common>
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
}`,Q1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,J1=`#define LAMBERT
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
}`,eT=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tT=`#define MATCAP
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
}`,nT=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,iT=`#define NORMAL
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
}`,rT=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sT=`#define PHONG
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
}`,oT=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,aT=`#define STANDARD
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
}`,lT=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,uT=`#define TOON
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
}`,cT=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fT=`uniform float size;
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
}`,hT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,dT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,pT=`uniform vec3 color;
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
}`,mT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,gT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,nt={alphahash_fragment:kE,alphahash_pars_fragment:zE,alphamap_fragment:BE,alphamap_pars_fragment:HE,alphatest_fragment:VE,alphatest_pars_fragment:GE,aomap_fragment:WE,aomap_pars_fragment:jE,batching_pars_vertex:XE,batching_vertex:YE,begin_vertex:qE,beginnormal_vertex:$E,bsdfs:KE,iridescence_fragment:ZE,bumpmap_pars_fragment:QE,clipping_planes_fragment:JE,clipping_planes_pars_fragment:ew,clipping_planes_pars_vertex:tw,clipping_planes_vertex:nw,color_fragment:iw,color_pars_fragment:rw,color_pars_vertex:sw,color_vertex:ow,common:aw,cube_uv_reflection_fragment:lw,defaultnormal_vertex:uw,displacementmap_pars_vertex:cw,displacementmap_vertex:fw,emissivemap_fragment:hw,emissivemap_pars_fragment:dw,colorspace_fragment:pw,colorspace_pars_fragment:mw,envmap_fragment:gw,envmap_common_pars_fragment:vw,envmap_pars_fragment:_w,envmap_pars_vertex:yw,envmap_physical_pars_fragment:Lw,envmap_vertex:xw,fog_vertex:Sw,fog_pars_vertex:Mw,fog_fragment:Ew,fog_pars_fragment:ww,gradientmap_pars_fragment:Tw,lightmap_fragment:Aw,lightmap_pars_fragment:Rw,lights_lambert_fragment:Cw,lights_lambert_pars_fragment:bw,lights_pars_begin:Pw,lights_toon_fragment:Dw,lights_toon_pars_fragment:Uw,lights_phong_fragment:Iw,lights_phong_pars_fragment:Nw,lights_physical_fragment:Fw,lights_physical_pars_fragment:Ow,lights_fragment_begin:kw,lights_fragment_maps:zw,lights_fragment_end:Bw,logdepthbuf_fragment:Hw,logdepthbuf_pars_fragment:Vw,logdepthbuf_pars_vertex:Gw,logdepthbuf_vertex:Ww,map_fragment:jw,map_pars_fragment:Xw,map_particle_fragment:Yw,map_particle_pars_fragment:qw,metalnessmap_fragment:$w,metalnessmap_pars_fragment:Kw,morphcolor_vertex:Zw,morphnormal_vertex:Qw,morphtarget_pars_vertex:Jw,morphtarget_vertex:e1,normal_fragment_begin:t1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:r1,normal_vertex:s1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:l1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:c1,opaque_fragment:f1,packing:h1,premultiplied_alpha_fragment:d1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:x1,shadowmap_vertex:S1,shadowmask_pars_fragment:M1,skinbase_vertex:E1,skinning_pars_vertex:w1,skinning_vertex:T1,skinnormal_vertex:A1,specularmap_fragment:R1,specularmap_pars_fragment:C1,tonemapping_fragment:b1,tonemapping_pars_fragment:P1,transmission_fragment:L1,transmission_pars_fragment:D1,uv_pars_fragment:U1,uv_pars_vertex:I1,uv_vertex:N1,worldpos_vertex:F1,background_vert:O1,background_frag:k1,backgroundCube_vert:z1,backgroundCube_frag:B1,cube_vert:H1,cube_frag:V1,depth_vert:G1,depth_frag:W1,distanceRGBA_vert:j1,distanceRGBA_frag:X1,equirect_vert:Y1,equirect_frag:q1,linedashed_vert:$1,linedashed_frag:K1,meshbasic_vert:Z1,meshbasic_frag:Q1,meshlambert_vert:J1,meshlambert_frag:eT,meshmatcap_vert:tT,meshmatcap_frag:nT,meshnormal_vert:iT,meshnormal_frag:rT,meshphong_vert:sT,meshphong_frag:oT,meshphysical_vert:aT,meshphysical_frag:lT,meshtoon_vert:uT,meshtoon_frag:cT,points_vert:fT,points_frag:hT,shadow_vert:dT,shadow_frag:pT,sprite_vert:mT,sprite_frag:gT},_e={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Pi={basic:{uniforms:wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ot(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:wn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:wn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ot(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:wn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:wn([_e.points,_e.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:wn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:wn([_e.common,_e.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:wn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:wn([_e.sprite,_e.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:wn([_e.common,_e.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:wn([_e.lights,_e.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Pi.physical={uniforms:wn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Tl={r:0,b:0,g:0};function vT(t,e,n,i,r,s,o){const a=new ot(0);let u=s===!0?0:1,c,h,p=null,m=0,g=null;function S(_,f){let y=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?n:e).get(x)),x===null?E(a,u):x&&x.isColor&&(E(x,1),y=!0);const T=t.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||y)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ou)?(h===void 0&&(h=new St(new li(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:xo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,P,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=xt.getTransfer(x.colorSpace)!==Pt,(p!==x||m!==x.version||g!==t.toneMapping)&&(h.material.needsUpdate=!0,p=x,m=x.version,g=t.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new St(new Ia(2,2),new ls({name:"BackgroundMaterial",uniforms:xo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=xt.getTransfer(x.colorSpace)!==Pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(p!==x||m!==x.version||g!==t.toneMapping)&&(c.material.needsUpdate=!0,p=x,m=x.version,g=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function E(_,f){_.getRGB(Tl,h_(t)),i.buffers.color.setClear(Tl.r,Tl.g,Tl.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(_,f=1){a.set(_),u=f,E(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(_){u=_,E(a,u)},render:S}}function _T(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},u=_(null);let c=u,h=!1;function p(O,W,k,q,z){let j=!1;if(o){const K=E(q,k,W);c!==K&&(c=K,g(c.object)),j=f(O,q,k,z),j&&y(O,q,k,z)}else{const K=W.wireframe===!0;(c.geometry!==q.id||c.program!==k.id||c.wireframe!==K)&&(c.geometry=q.id,c.program=k.id,c.wireframe=K,j=!0)}z!==null&&n.update(z,t.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,V(O,W,k,q),z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(z).buffer))}function m(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function g(O){return i.isWebGL2?t.bindVertexArray(O):s.bindVertexArrayOES(O)}function S(O){return i.isWebGL2?t.deleteVertexArray(O):s.deleteVertexArrayOES(O)}function E(O,W,k){const q=k.wireframe===!0;let z=a[O.id];z===void 0&&(z={},a[O.id]=z);let j=z[W.id];j===void 0&&(j={},z[W.id]=j);let K=j[q];return K===void 0&&(K=_(m()),j[q]=K),K}function _(O){const W=[],k=[],q=[];for(let z=0;z<r;z++)W[z]=0,k[z]=0,q[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:k,attributeDivisors:q,object:O,attributes:{},index:null}}function f(O,W,k,q){const z=c.attributes,j=W.attributes;let K=0;const re=k.getAttributes();for(const se in re)if(re[se].location>=0){const oe=z[se];let me=j[se];if(me===void 0&&(se==="instanceMatrix"&&O.instanceMatrix&&(me=O.instanceMatrix),se==="instanceColor"&&O.instanceColor&&(me=O.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;K++}return c.attributesNum!==K||c.index!==q}function y(O,W,k,q){const z={},j=W.attributes;let K=0;const re=k.getAttributes();for(const se in re)if(re[se].location>=0){let oe=j[se];oe===void 0&&(se==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),se==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor));const me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),z[se]=me,K++}c.attributes=z,c.attributesNum=K,c.index=q}function x(){const O=c.newAttributes;for(let W=0,k=O.length;W<k;W++)O[W]=0}function T(O){F(O,0)}function F(O,W){const k=c.newAttributes,q=c.enabledAttributes,z=c.attributeDivisors;k[O]=1,q[O]===0&&(t.enableVertexAttribArray(O),q[O]=1),z[O]!==W&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,W),z[O]=W)}function P(){const O=c.newAttributes,W=c.enabledAttributes;for(let k=0,q=W.length;k<q;k++)W[k]!==O[k]&&(t.disableVertexAttribArray(k),W[k]=0)}function b(O,W,k,q,z,j,K){K===!0?t.vertexAttribIPointer(O,W,k,z,j):t.vertexAttribPointer(O,W,k,q,z,j)}function V(O,W,k,q){if(i.isWebGL2===!1&&(O.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const z=q.attributes,j=k.getAttributes(),K=W.defaultAttributeValues;for(const re in j){const se=j[re];if(se.location>=0){let J=z[re];if(J===void 0&&(re==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),re==="instanceColor"&&O.instanceColor&&(J=O.instanceColor)),J!==void 0){const oe=J.normalized,me=J.itemSize,Ee=n.get(J);if(Ee===void 0)continue;const Ce=Ee.buffer,je=Ee.type,ke=Ee.bytesPerElement,Oe=i.isWebGL2===!0&&(je===t.INT||je===t.UNSIGNED_INT||J.gpuType===q0);if(J.isInterleavedBufferAttribute){const it=J.data,ee=it.stride,lt=J.offset;if(it.isInstancedInterleavedBuffer){for(let Ae=0;Ae<se.locationSize;Ae++)F(se.location+Ae,it.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ae=0;Ae<se.locationSize;Ae++)T(se.location+Ae);t.bindBuffer(t.ARRAY_BUFFER,Ce);for(let Ae=0;Ae<se.locationSize;Ae++)b(se.location+Ae,me/se.locationSize,je,oe,ee*ke,(lt+me/se.locationSize*Ae)*ke,Oe)}else{if(J.isInstancedBufferAttribute){for(let it=0;it<se.locationSize;it++)F(se.location+it,J.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let it=0;it<se.locationSize;it++)T(se.location+it);t.bindBuffer(t.ARRAY_BUFFER,Ce);for(let it=0;it<se.locationSize;it++)b(se.location+it,me/se.locationSize,je,oe,me*ke,me/se.locationSize*it*ke,Oe)}}else if(K!==void 0){const oe=K[re];if(oe!==void 0)switch(oe.length){case 2:t.vertexAttrib2fv(se.location,oe);break;case 3:t.vertexAttrib3fv(se.location,oe);break;case 4:t.vertexAttrib4fv(se.location,oe);break;default:t.vertexAttrib1fv(se.location,oe)}}}}P()}function R(){G();for(const O in a){const W=a[O];for(const k in W){const q=W[k];for(const z in q)S(q[z].object),delete q[z];delete W[k]}delete a[O]}}function M(O){if(a[O.id]===void 0)return;const W=a[O.id];for(const k in W){const q=W[k];for(const z in q)S(q[z].object),delete q[z];delete W[k]}delete a[O.id]}function I(O){for(const W in a){const k=a[W];if(k[O.id]===void 0)continue;const q=k[O.id];for(const z in q)S(q[z].object),delete q[z];delete k[O.id]}}function G(){X(),h=!0,c!==u&&(c=u,g(c.object))}function X(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:p,reset:G,resetDefaultState:X,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:T,disableUnusedAttributes:P}}function yT(t,e,n,i){const r=i.isWebGL2;let s;function o(h){s=h}function a(h,p){t.drawArrays(s,h,p),n.update(p,s,1)}function u(h,p,m){if(m===0)return;let g,S;if(r)g=t,S="drawArraysInstanced";else if(g=e.get("ANGLE_instanced_arrays"),S="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[S](s,h,p,m),n.update(p,s,m)}function c(h,p,m){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let S=0;S<m;S++)this.render(h[S],p[S]);else{g.multiDrawArraysWEBGL(s,h,0,p,0,m);let S=0;for(let E=0;E<m;E++)S+=p[E];n.update(S,s,1)}}this.setMode=o,this.render=a,this.renderInstances=u,this.renderMultiDraw=c}function xT(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext";let a=n.precision!==void 0?n.precision:"highp";const u=s(a);u!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",u,"instead."),a=u);const c=o||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),S=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),E=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),f=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,T=o||e.has("OES_texture_float"),F=x&&T,P=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:S,maxAttributes:E,maxVertexUniforms:_,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:T,floatVertexTextures:F,maxSamples:P}}function ST(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Wr,a=new st,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const g=p.length!==0||m||i!==0||r;return r=m,i=p.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){n=h(p,m,0)},this.setState=function(p,m,g){const S=p.clippingPlanes,E=p.clipIntersection,_=p.clipShadows,f=t.get(p);if(!r||S===null||S.length===0||s&&!_)s?h(null):c();else{const y=s?0:i,x=y*4;let T=f.clippingState||null;u.value=T,T=h(S,m,x,g);for(let F=0;F!==x;++F)T[F]=n[F];f.clippingState=T,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=y}};function c(){u.value!==n&&(u.value=n,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,m,g,S){const E=p!==null?p.length:0;let _=null;if(E!==0){if(_=u.value,S!==!0||_===null){const f=g+E*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(_===null||_.length<f)&&(_=new Float32Array(f));for(let x=0,T=g;x!==E;++x,T+=4)o.copy(p[x]).applyMatrix4(y,a),o.normal.toArray(_,T),_[T+3]=o.constant}u.value=_,u.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,_}}function MT(t){let e=new WeakMap;function n(o,a){return a===eh?o.mapping=vo:a===th&&(o.mapping=_o),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===eh||a===th)if(e.has(o)){const u=e.get(o).texture;return n(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const c=new IE(u.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class g_ extends d_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,u=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,u=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ks=4,qm=[.125,.215,.35,.446,.526,.582],Yr=20,Yc=new g_,$m=new ot;let qc=null,$c=0,Kc=0;const jr=(1+Math.sqrt(5))/2,Os=1/jr,Km=[new $(1,1,1),new $(-1,1,1),new $(1,1,-1),new $(-1,1,-1),new $(0,jr,Os),new $(0,jr,-Os),new $(Os,0,jr),new $(-Os,0,jr),new $(jr,Os,0),new $(-jr,Os,0)];class Zm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){qc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qc,$c,Kc),e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===vo||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel();const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:wa,format:Si,colorSpace:er,depthBuffer:!1},r=Qm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qm(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ET(s)),this._blurMaterial=wT(s,e,n)}return r}_compileMaterial(e){const n=new St(this._lodPlanes[0],e);this._renderer.compile(n,Yc)}_sceneToCubeUV(e,n,i,r){const a=new ni(90,1,n,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor($m),h.toneMapping=br,h.autoClear=!1;const g=new Mi({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),S=new St(new li,g);let E=!1;const _=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,E=!0):(g.color.copy($m),E=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(a.up.set(0,u[f],0),a.lookAt(c[f],0,0)):y===1?(a.up.set(0,0,u[f]),a.lookAt(0,c[f],0)):(a.up.set(0,u[f],0),a.lookAt(0,0,c[f]));const x=this._cubeSize;Al(r,y*x,f>2?x:0,x,x),h.setRenderTarget(r),E&&h.render(S,a),h.render(e,a)}S.geometry.dispose(),S.material.dispose(),h.toneMapping=m,h.autoClear=p,e.background=_}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===vo||e.mapping===_o;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jm());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const u=this._cubeSize;Al(n,0,0,3*u,2*u),i.setRenderTarget(n),i.render(o,Yc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Km[(r-1)%Km.length];this._blur(e,r-1,r,s,o)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const u=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new St(this._lodPlanes[r],c),m=c.uniforms,g=this._sizeLods[i]-1,S=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Yr-1),E=s/S,_=isFinite(s)?1+Math.floor(h*E):Yr;_>Yr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Yr}`);const f=[];let y=0;for(let b=0;b<Yr;++b){const V=b/E,R=Math.exp(-V*V/2);f.push(R),b===0?y+=R:b<_&&(y+=2*R)}for(let b=0;b<f.length;b++)f[b]=f[b]/y;m.envMap.value=e.texture,m.samples.value=_,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:x}=this;m.dTheta.value=S,m.mipInt.value=x-i;const T=this._sizeLods[r],F=3*T*(r>x-Ks?r-x+Ks:0),P=4*(this._cubeSize-T);Al(n,F,P,3*T,2*T),u.setRenderTarget(n),u.render(p,Yc)}}function ET(t){const e=[],n=[],i=[];let r=t;const s=t-Ks+1+qm.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let u=1/a;o>t-Ks?u=qm[o-t+Ks-1]:o===0&&(u=0),i.push(u);const c=1/(a-2),h=-c,p=1+c,m=[h,h,p,h,p,p,h,h,p,p,h,p],g=6,S=6,E=3,_=2,f=1,y=new Float32Array(E*S*g),x=new Float32Array(_*S*g),T=new Float32Array(f*S*g);for(let P=0;P<g;P++){const b=P%3*2/3-1,V=P>2?0:-1,R=[b,V,0,b+2/3,V,0,b+2/3,V+1,0,b,V,0,b+2/3,V+1,0,b,V+1,0];y.set(R,E*S*P),x.set(m,_*S*P);const M=[P,P,P,P,P,P];T.set(M,f*S*P)}const F=new Sn;F.setAttribute("position",new jn(y,E)),F.setAttribute("uv",new jn(x,_)),F.setAttribute("faceIndex",new jn(T,f)),e.push(F),r>Ks&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Qm(t,e,n){const i=new as(t,e,n);return i.texture.mapping=Ou,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Al(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function wT(t,e,n){const i=new Float32Array(Yr),r=new $(0,1,0);return new ls({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ud(),fragmentShader:`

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
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function Jm(){return new ls({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ud(),fragmentShader:`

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
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function eg(){return new ls({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function ud(){return`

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
	`}function TT(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const u=a.mapping,c=u===eh||u===th,h=u===vo||u===_o;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let p=e.get(a);return n===null&&(n=new Zm(t)),p=c?n.fromEquirectangular(a,p):n.fromCubemap(a,p),e.set(a,p),p.texture}else{if(e.has(a))return e.get(a).texture;{const p=a.image;if(c&&p&&p.height>0||h&&p&&r(p)){n===null&&(n=new Zm(t));const m=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,m),a.addEventListener("dispose",s),m.texture}else return null}}}return a}function r(a){let u=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&u++;return u===c}function s(a){const u=a.target;u.removeEventListener("dispose",s);const c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function AT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function RT(t,e,n,i){const r={},s=new WeakMap;function o(p){const m=p.target;m.index!==null&&e.remove(m.index);for(const S in m.attributes)e.remove(m.attributes[S]);for(const S in m.morphAttributes){const E=m.morphAttributes[S];for(let _=0,f=E.length;_<f;_++)e.remove(E[_])}m.removeEventListener("dispose",o),delete r[m.id];const g=s.get(m);g&&(e.remove(g),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function a(p,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,n.memory.geometries++),m}function u(p){const m=p.attributes;for(const S in m)e.update(m[S],t.ARRAY_BUFFER);const g=p.morphAttributes;for(const S in g){const E=g[S];for(let _=0,f=E.length;_<f;_++)e.update(E[_],t.ARRAY_BUFFER)}}function c(p){const m=[],g=p.index,S=p.attributes.position;let E=0;if(g!==null){const y=g.array;E=g.version;for(let x=0,T=y.length;x<T;x+=3){const F=y[x+0],P=y[x+1],b=y[x+2];m.push(F,P,P,b,b,F)}}else if(S!==void 0){const y=S.array;E=S.version;for(let x=0,T=y.length/3-1;x<T;x+=3){const F=x+0,P=x+1,b=x+2;m.push(F,P,P,b,b,F)}}else return;const _=new(r_(m)?f_:c_)(m,1);_.version=E;const f=s.get(p);f&&e.remove(f),s.set(p,_)}function h(p){const m=s.get(p);if(m){const g=p.index;g!==null&&m.version<g.version&&c(p)}else c(p);return s.get(p)}return{get:a,update:u,getWireframeAttribute:h}}function CT(t,e,n,i){const r=i.isWebGL2;let s;function o(g){s=g}let a,u;function c(g){a=g.type,u=g.bytesPerElement}function h(g,S){t.drawElements(s,S,a,g*u),n.update(S,s,1)}function p(g,S,E){if(E===0)return;let _,f;if(r)_=t,f="drawElementsInstanced";else if(_=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",_===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[f](s,S,a,g*u,E),n.update(S,s,E)}function m(g,S,E){if(E===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let f=0;f<E;f++)this.render(g[f]/u,S[f]);else{_.multiDrawElementsWEBGL(s,S,0,a,g,0,E);let f=0;for(let y=0;y<E;y++)f+=S[y];n.update(f,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=p,this.renderMultiDraw=m}function bT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function PT(t,e){return t[0]-e[0]}function LT(t,e){return Math.abs(e[1])-Math.abs(t[1])}function DT(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,o=new rn,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function u(c,h,p){const m=c.morphTargetInfluences;if(e.isWebGL2===!0){const S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,E=S!==void 0?S.length:0;let _=s.get(h);if(_===void 0||_.count!==E){let W=function(){X.dispose(),s.delete(h),h.removeEventListener("dispose",W)};var g=W;_!==void 0&&_.texture.dispose();const x=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,F=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],V=h.morphAttributes.color||[];let R=0;x===!0&&(R=1),T===!0&&(R=2),F===!0&&(R=3);let M=h.attributes.position.count*R,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const G=new Float32Array(M*I*4*E),X=new a_(G,M,I,E);X.type=vr,X.needsUpdate=!0;const O=R*4;for(let k=0;k<E;k++){const q=P[k],z=b[k],j=V[k],K=M*I*4*k;for(let re=0;re<q.count;re++){const se=re*O;x===!0&&(o.fromBufferAttribute(q,re),G[K+se+0]=o.x,G[K+se+1]=o.y,G[K+se+2]=o.z,G[K+se+3]=0),T===!0&&(o.fromBufferAttribute(z,re),G[K+se+4]=o.x,G[K+se+5]=o.y,G[K+se+6]=o.z,G[K+se+7]=0),F===!0&&(o.fromBufferAttribute(j,re),G[K+se+8]=o.x,G[K+se+9]=o.y,G[K+se+10]=o.z,G[K+se+11]=j.itemSize===4?o.w:1)}}_={count:E,texture:X,size:new ct(M,I)},s.set(h,_),h.addEventListener("dispose",W)}let f=0;for(let x=0;x<m.length;x++)f+=m[x];const y=h.morphTargetsRelative?1:1-f;p.getUniforms().setValue(t,"morphTargetBaseInfluence",y),p.getUniforms().setValue(t,"morphTargetInfluences",m),p.getUniforms().setValue(t,"morphTargetsTexture",_.texture,n),p.getUniforms().setValue(t,"morphTargetsTextureSize",_.size)}else{const S=m===void 0?0:m.length;let E=i[h.id];if(E===void 0||E.length!==S){E=[];for(let T=0;T<S;T++)E[T]=[T,0];i[h.id]=E}for(let T=0;T<S;T++){const F=E[T];F[0]=T,F[1]=m[T]}E.sort(LT);for(let T=0;T<8;T++)T<S&&E[T][1]?(a[T][0]=E[T][0],a[T][1]=E[T][1]):(a[T][0]=Number.MAX_SAFE_INTEGER,a[T][1]=0);a.sort(PT);const _=h.morphAttributes.position,f=h.morphAttributes.normal;let y=0;for(let T=0;T<8;T++){const F=a[T],P=F[0],b=F[1];P!==Number.MAX_SAFE_INTEGER&&b?(_&&h.getAttribute("morphTarget"+T)!==_[P]&&h.setAttribute("morphTarget"+T,_[P]),f&&h.getAttribute("morphNormal"+T)!==f[P]&&h.setAttribute("morphNormal"+T,f[P]),r[T]=b,y+=b):(_&&h.hasAttribute("morphTarget"+T)===!0&&h.deleteAttribute("morphTarget"+T),f&&h.hasAttribute("morphNormal"+T)===!0&&h.deleteAttribute("morphNormal"+T),r[T]=0)}const x=h.morphTargetsRelative?1:1-y;p.getUniforms().setValue(t,"morphTargetBaseInfluence",x),p.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:u}}function UT(t,e,n,i){let r=new WeakMap;function s(u){const c=i.render.frame,h=u.geometry,p=e.get(u,h);if(r.get(p)!==c&&(e.update(p),r.set(p,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){const m=u.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return p}function o(){r=new WeakMap}function a(u){const c=u.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}class v_ extends zn{constructor(e,n,i,r,s,o,a,u,c,h){if(h=h!==void 0?h:es,h!==es&&h!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===es&&(i=gr),i===void 0&&h===yo&&(i=Jr),super(null,r,s,o,a,u,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:An,this.minFilter=u!==void 0?u:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const __=new zn,y_=new v_(1,1);y_.compareFunction=i_;const x_=new a_,S_=new vE,M_=new p_,tg=[],ng=[],ig=new Float32Array(16),rg=new Float32Array(9),sg=new Float32Array(4);function To(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=tg[r];if(s===void 0&&(s=new Float32Array(r),tg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Bu(t,e){let n=ng[e];n===void 0&&(n=new Int32Array(e),ng[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function IT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function NT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function OT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function kT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;sg.set(i),t.uniformMatrix2fv(this.addr,!1,sg),Jt(n,i)}}function zT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;rg.set(i),t.uniformMatrix3fv(this.addr,!1,rg),Jt(n,i)}}function BT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;ig.set(i),t.uniformMatrix4fv(this.addr,!1,ig),Jt(n,i)}}function HT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function VT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function GT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function WT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function jT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function XT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function YT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function qT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function $T(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?y_:__;n.setTexture2D(e||s,r)}function KT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||S_,r)}function ZT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||M_,r)}function QT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||x_,r)}function JT(t){switch(t){case 5126:return IT;case 35664:return NT;case 35665:return FT;case 35666:return OT;case 35674:return kT;case 35675:return zT;case 35676:return BT;case 5124:case 35670:return HT;case 35667:case 35671:return VT;case 35668:case 35672:return GT;case 35669:case 35673:return WT;case 5125:return jT;case 36294:return XT;case 36295:return YT;case 36296:return qT;case 35678:case 36198:case 36298:case 36306:case 35682:return $T;case 35679:case 36299:case 36307:return KT;case 35680:case 36300:case 36308:case 36293:return ZT;case 36289:case 36303:case 36311:case 36292:return QT}}function eA(t,e){t.uniform1fv(this.addr,e)}function tA(t,e){const n=To(e,this.size,2);t.uniform2fv(this.addr,n)}function nA(t,e){const n=To(e,this.size,3);t.uniform3fv(this.addr,n)}function iA(t,e){const n=To(e,this.size,4);t.uniform4fv(this.addr,n)}function rA(t,e){const n=To(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function sA(t,e){const n=To(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function oA(t,e){const n=To(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function aA(t,e){t.uniform1iv(this.addr,e)}function lA(t,e){t.uniform2iv(this.addr,e)}function uA(t,e){t.uniform3iv(this.addr,e)}function cA(t,e){t.uniform4iv(this.addr,e)}function fA(t,e){t.uniform1uiv(this.addr,e)}function hA(t,e){t.uniform2uiv(this.addr,e)}function dA(t,e){t.uniform3uiv(this.addr,e)}function pA(t,e){t.uniform4uiv(this.addr,e)}function mA(t,e,n){const i=this.cache,r=e.length,s=Bu(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||__,s[o])}function gA(t,e,n){const i=this.cache,r=e.length,s=Bu(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||S_,s[o])}function vA(t,e,n){const i=this.cache,r=e.length,s=Bu(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||M_,s[o])}function _A(t,e,n){const i=this.cache,r=e.length,s=Bu(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||x_,s[o])}function yA(t){switch(t){case 5126:return eA;case 35664:return tA;case 35665:return nA;case 35666:return iA;case 35674:return rA;case 35675:return sA;case 35676:return oA;case 5124:case 35670:return aA;case 35667:case 35671:return lA;case 35668:case 35672:return uA;case 35669:case 35673:return cA;case 5125:return fA;case 36294:return hA;case 36295:return dA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return _A}}class xA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=JT(n.type)}}class SA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yA(n.type)}}class MA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Zc=/(\w+)(\])?(\[|\.)?/g;function og(t,e){t.seq.push(e),t.map[e.id]=e}function EA(t,e,n){const i=t.name,r=i.length;for(Zc.lastIndex=0;;){const s=Zc.exec(i),o=Zc.lastIndex;let a=s[1];const u=s[2]==="]",c=s[3];if(u&&(a=a|0),c===void 0||c==="["&&o+2===r){og(n,c===void 0?new xA(a,t,e):new SA(a,t,e));break}else{let p=n.map[a];p===void 0&&(p=new MA(a),og(n,p)),n=p}}}class Vl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);EA(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],u=i[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function ag(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const wA=37297;let TA=0;function AA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function RA(t){const e=xt.getPrimaries(xt.workingColorSpace),n=xt.getPrimaries(t);let i;switch(e===n?i="":e===gu&&n===mu?i="LinearDisplayP3ToLinearSRGB":e===mu&&n===gu&&(i="LinearSRGBToLinearDisplayP3"),t){case er:case ku:return[i,"LinearTransferOETF"];case fn:case od:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function lg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+AA(t.getShaderSource(e),o)}else return r}function CA(t,e){const n=RA(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function bA(t,e){let n;switch(e){case BM:n="Linear";break;case HM:n="Reinhard";break;case VM:n="OptimizedCineon";break;case GM:n="ACESFilmic";break;case jM:n="AgX";break;case WM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function PA(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zs).join(`
`)}function LA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zs).join(`
`)}function DA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function UA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Zs(t){return t!==""}function ug(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const IA=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(t){return t.replace(IA,FA)}const NA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function FA(t,e){let n=nt[e];if(n===void 0){const i=NA.get(e);if(i!==void 0)n=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ah(n)}const OA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(t){return t.replace(OA,kA)}function kA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hg(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zA(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===X0?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===pM?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function BA(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case vo:case _o:e="ENVMAP_TYPE_CUBE";break;case Ou:e="ENVMAP_TYPE_CUBE_UV";break}return e}function HA(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function VA(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case rd:e="ENVMAP_BLENDING_MULTIPLY";break;case kM:e="ENVMAP_BLENDING_MIX";break;case zM:e="ENVMAP_BLENDING_ADD";break}return e}function GA(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function WA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const u=zA(n),c=BA(n),h=HA(n),p=VA(n),m=GA(n),g=n.isWebGL2?"":PA(n),S=LA(n),E=DA(s),_=r.createProgram();let f,y,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Zs).join(`
`),f.length>0&&(f+=`
`),y=[g,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Zs).join(`
`),y.length>0&&(y+=`
`)):(f=[hg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),y=[g,hg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==br?"#define TONE_MAPPING":"",n.toneMapping!==br?nt.tonemapping_pars_fragment:"",n.toneMapping!==br?bA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,CA("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Zs).join(`
`)),o=ah(o),o=ug(o,n),o=cg(o,n),a=ah(a),a=ug(a,n),a=cg(a,n),o=fg(o),a=fg(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[S,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Pm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const T=x+f+o,F=x+y+a,P=ag(r,r.VERTEX_SHADER,T),b=ag(r,r.FRAGMENT_SHADER,F);r.attachShader(_,P),r.attachShader(_,b),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function V(G){if(t.debug.checkShaderErrors){const X=r.getProgramInfoLog(_).trim(),O=r.getShaderInfoLog(P).trim(),W=r.getShaderInfoLog(b).trim();let k=!0,q=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,P,b);else{const z=lg(r,P,"vertex"),j=lg(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Program Info Log: `+X+`
`+z+`
`+j)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(O===""||W==="")&&(q=!1);q&&(G.diagnostics={runnable:k,programLog:X,vertexShader:{log:O,prefix:f},fragmentShader:{log:W,prefix:y}})}r.deleteShader(P),r.deleteShader(b),R=new Vl(r,_),M=UA(r,_)}let R;this.getUniforms=function(){return R===void 0&&V(this),R};let M;this.getAttributes=function(){return M===void 0&&V(this),M};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(_,wA)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=b,this}let jA=0;class XA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new YA(e),n.set(e,i)),i}}class YA{constructor(e){this.id=jA++,this.code=e,this.usedTimes=0}}function qA(t,e,n,i,r,s,o){const a=new l_,u=new XA,c=[],h=r.isWebGL2,p=r.logarithmicDepthBuffer,m=r.vertexTextures;let g=r.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(R){return R===0?"uv":`uv${R}`}function _(R,M,I,G,X){const O=G.fog,W=X.geometry,k=R.isMeshStandardMaterial?G.environment:null,q=(R.isMeshStandardMaterial?n:e).get(R.envMap||k),z=q&&q.mapping===Ou?q.image.height:null,j=S[R.type];R.precision!==null&&(g=r.getMaxPrecision(R.precision),g!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",g,"instead."));const K=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=K!==void 0?K.length:0;let se=0;W.morphAttributes.position!==void 0&&(se=1),W.morphAttributes.normal!==void 0&&(se=2),W.morphAttributes.color!==void 0&&(se=3);let J,oe,me,Ee;if(j){const jt=Pi[j];J=jt.vertexShader,oe=jt.fragmentShader}else J=R.vertexShader,oe=R.fragmentShader,u.update(R),me=u.getVertexShaderID(R),Ee=u.getFragmentShaderID(R);const Ce=t.getRenderTarget(),je=X.isInstancedMesh===!0,ke=X.isBatchedMesh===!0,Oe=!!R.map,it=!!R.matcap,ee=!!q,lt=!!R.aoMap,Ae=!!R.lightMap,qe=!!R.bumpMap,Pe=!!R.normalMap,Mt=!!R.displacementMap,Ze=!!R.emissiveMap,L=!!R.metalnessMap,A=!!R.roughnessMap,te=R.anisotropy>0,he=R.clearcoat>0,ce=R.iridescence>0,le=R.sheen>0,Le=R.transmission>0,xe=te&&!!R.anisotropyMap,Re=he&&!!R.clearcoatMap,ze=he&&!!R.clearcoatNormalMap,Qe=he&&!!R.clearcoatRoughnessMap,fe=ce&&!!R.iridescenceMap,pt=ce&&!!R.iridescenceThicknessMap,et=le&&!!R.sheenColorMap,Be=le&&!!R.sheenRoughnessMap,Ie=!!R.specularMap,be=!!R.specularColorMap,Je=!!R.specularIntensityMap,ft=Le&&!!R.transmissionMap,Et=Le&&!!R.thicknessMap,Xe=!!R.gradientMap,pe=!!R.alphaMap,B=R.alphaTest>0,Se=!!R.alphaHash,ye=!!R.extensions,He=!!W.attributes.uv1,De=!!W.attributes.uv2,mt=!!W.attributes.uv3;let gt=br;return R.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(gt=t.toneMapping),{isWebGL2:h,shaderID:j,shaderType:R.type,shaderName:R.name,vertexShader:J,fragmentShader:oe,defines:R.defines,customVertexShaderID:me,customFragmentShaderID:Ee,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:g,batching:ke,instancing:je,instancingColor:je&&X.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:Ce===null?t.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:er,map:Oe,matcap:it,envMap:ee,envMapMode:ee&&q.mapping,envMapCubeUVHeight:z,aoMap:lt,lightMap:Ae,bumpMap:qe,normalMap:Pe,displacementMap:m&&Mt,emissiveMap:Ze,normalMapObjectSpace:Pe&&R.normalMapType===iE,normalMapTangentSpace:Pe&&R.normalMapType===n_,metalnessMap:L,roughnessMap:A,anisotropy:te,anisotropyMap:xe,clearcoat:he,clearcoatMap:Re,clearcoatNormalMap:ze,clearcoatRoughnessMap:Qe,iridescence:ce,iridescenceMap:fe,iridescenceThicknessMap:pt,sheen:le,sheenColorMap:et,sheenRoughnessMap:Be,specularMap:Ie,specularColorMap:be,specularIntensityMap:Je,transmission:Le,transmissionMap:ft,thicknessMap:Et,gradientMap:Xe,opaque:R.transparent===!1&&R.blending===so,alphaMap:pe,alphaTest:B,alphaHash:Se,combine:R.combine,mapUv:Oe&&E(R.map.channel),aoMapUv:lt&&E(R.aoMap.channel),lightMapUv:Ae&&E(R.lightMap.channel),bumpMapUv:qe&&E(R.bumpMap.channel),normalMapUv:Pe&&E(R.normalMap.channel),displacementMapUv:Mt&&E(R.displacementMap.channel),emissiveMapUv:Ze&&E(R.emissiveMap.channel),metalnessMapUv:L&&E(R.metalnessMap.channel),roughnessMapUv:A&&E(R.roughnessMap.channel),anisotropyMapUv:xe&&E(R.anisotropyMap.channel),clearcoatMapUv:Re&&E(R.clearcoatMap.channel),clearcoatNormalMapUv:ze&&E(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qe&&E(R.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&E(R.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&E(R.iridescenceThicknessMap.channel),sheenColorMapUv:et&&E(R.sheenColorMap.channel),sheenRoughnessMapUv:Be&&E(R.sheenRoughnessMap.channel),specularMapUv:Ie&&E(R.specularMap.channel),specularColorMapUv:be&&E(R.specularColorMap.channel),specularIntensityMapUv:Je&&E(R.specularIntensityMap.channel),transmissionMapUv:ft&&E(R.transmissionMap.channel),thicknessMapUv:Et&&E(R.thicknessMap.channel),alphaMapUv:pe&&E(R.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pe||te),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:De,vertexUv3s:mt,pointsUvs:X.isPoints===!0&&!!W.attributes.uv&&(Oe||pe),fog:!!O,useFog:R.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:X.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:gt,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Oe&&R.map.isVideoTexture===!0&&xt.getTransfer(R.map.colorSpace)===Pt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ii,flipSided:R.side===kn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionDerivatives:ye&&R.extensions.derivatives===!0,extensionFragDepth:ye&&R.extensions.fragDepth===!0,extensionDrawBuffers:ye&&R.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&R.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&R.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()}}function f(R){const M=[];if(R.shaderID?M.push(R.shaderID):(M.push(R.customVertexShaderID),M.push(R.customFragmentShaderID)),R.defines!==void 0)for(const I in R.defines)M.push(I),M.push(R.defines[I]);return R.isRawShaderMaterial===!1&&(y(M,R),x(M,R),M.push(t.outputColorSpace)),M.push(R.customProgramCacheKey),M.join()}function y(R,M){R.push(M.precision),R.push(M.outputColorSpace),R.push(M.envMapMode),R.push(M.envMapCubeUVHeight),R.push(M.mapUv),R.push(M.alphaMapUv),R.push(M.lightMapUv),R.push(M.aoMapUv),R.push(M.bumpMapUv),R.push(M.normalMapUv),R.push(M.displacementMapUv),R.push(M.emissiveMapUv),R.push(M.metalnessMapUv),R.push(M.roughnessMapUv),R.push(M.anisotropyMapUv),R.push(M.clearcoatMapUv),R.push(M.clearcoatNormalMapUv),R.push(M.clearcoatRoughnessMapUv),R.push(M.iridescenceMapUv),R.push(M.iridescenceThicknessMapUv),R.push(M.sheenColorMapUv),R.push(M.sheenRoughnessMapUv),R.push(M.specularMapUv),R.push(M.specularColorMapUv),R.push(M.specularIntensityMapUv),R.push(M.transmissionMapUv),R.push(M.thicknessMapUv),R.push(M.combine),R.push(M.fogExp2),R.push(M.sizeAttenuation),R.push(M.morphTargetsCount),R.push(M.morphAttributeCount),R.push(M.numDirLights),R.push(M.numPointLights),R.push(M.numSpotLights),R.push(M.numSpotLightMaps),R.push(M.numHemiLights),R.push(M.numRectAreaLights),R.push(M.numDirLightShadows),R.push(M.numPointLightShadows),R.push(M.numSpotLightShadows),R.push(M.numSpotLightShadowsWithMaps),R.push(M.numLightProbes),R.push(M.shadowMapType),R.push(M.toneMapping),R.push(M.numClippingPlanes),R.push(M.numClipIntersection),R.push(M.depthPacking)}function x(R,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),R.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),R.push(a.mask)}function T(R){const M=S[R.type];let I;if(M){const G=Pi[M];I=PE.clone(G.uniforms)}else I=R.uniforms;return I}function F(R,M){let I;for(let G=0,X=c.length;G<X;G++){const O=c[G];if(O.cacheKey===M){I=O,++I.usedTimes;break}}return I===void 0&&(I=new WA(t,M,R,s),c.push(I)),I}function P(R){if(--R.usedTimes===0){const M=c.indexOf(R);c[M]=c[c.length-1],c.pop(),R.destroy()}}function b(R){u.remove(R)}function V(){u.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:T,acquireProgram:F,releaseProgram:P,releaseShaderCache:b,programs:c,dispose:V}}function $A(){let t=new WeakMap;function e(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,a){t.get(s)[o]=a}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function KA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function dg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function pg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(p,m,g,S,E,_){let f=t[e];return f===void 0?(f={id:p.id,object:p,geometry:m,material:g,groupOrder:S,renderOrder:p.renderOrder,z:E,group:_},t[e]=f):(f.id=p.id,f.object=p,f.geometry=m,f.material=g,f.groupOrder=S,f.renderOrder=p.renderOrder,f.z=E,f.group=_),e++,f}function a(p,m,g,S,E,_){const f=o(p,m,g,S,E,_);g.transmission>0?i.push(f):g.transparent===!0?r.push(f):n.push(f)}function u(p,m,g,S,E,_){const f=o(p,m,g,S,E,_);g.transmission>0?i.unshift(f):g.transparent===!0?r.unshift(f):n.unshift(f)}function c(p,m){n.length>1&&n.sort(p||KA),i.length>1&&i.sort(m||dg),r.length>1&&r.sort(m||dg)}function h(){for(let p=e,m=t.length;p<m;p++){const g=t[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:u,finish:h,sort:c}}function ZA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new pg,t.set(i,[o])):r>=s.length?(o=new pg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function QA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new $,color:new ot};break;case"SpotLight":n={position:new $,direction:new $,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new $,color:new ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new $,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":n={color:new ot,position:new $,halfWidth:new $,halfHeight:new $};break}return t[e.id]=n,n}}}function JA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let eR=0;function tR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function nR(t,e){const n=new QA,i=JA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new $);const s=new $,o=new Wt,a=new Wt;function u(h,p){let m=0,g=0,S=0;for(let G=0;G<9;G++)r.probe[G].set(0,0,0);let E=0,_=0,f=0,y=0,x=0,T=0,F=0,P=0,b=0,V=0,R=0;h.sort(tR);const M=p===!0?Math.PI:1;for(let G=0,X=h.length;G<X;G++){const O=h[G],W=O.color,k=O.intensity,q=O.distance,z=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)m+=W.r*k*M,g+=W.g*k*M,S+=W.b*k*M;else if(O.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(O.sh.coefficients[j],k);R++}else if(O.isDirectionalLight){const j=n.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity*M),O.castShadow){const K=O.shadow,re=i.get(O);re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,r.directionalShadow[E]=re,r.directionalShadowMap[E]=z,r.directionalShadowMatrix[E]=O.shadow.matrix,T++}r.directional[E]=j,E++}else if(O.isSpotLight){const j=n.get(O);j.position.setFromMatrixPosition(O.matrixWorld),j.color.copy(W).multiplyScalar(k*M),j.distance=q,j.coneCos=Math.cos(O.angle),j.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),j.decay=O.decay,r.spot[f]=j;const K=O.shadow;if(O.map&&(r.spotLightMap[b]=O.map,b++,K.updateMatrices(O),O.castShadow&&V++),r.spotLightMatrix[f]=K.matrix,O.castShadow){const re=i.get(O);re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,r.spotShadow[f]=re,r.spotShadowMap[f]=z,P++}f++}else if(O.isRectAreaLight){const j=n.get(O);j.color.copy(W).multiplyScalar(k),j.halfWidth.set(O.width*.5,0,0),j.halfHeight.set(0,O.height*.5,0),r.rectArea[y]=j,y++}else if(O.isPointLight){const j=n.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity*M),j.distance=O.distance,j.decay=O.decay,O.castShadow){const K=O.shadow,re=i.get(O);re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,re.shadowCameraNear=K.camera.near,re.shadowCameraFar=K.camera.far,r.pointShadow[_]=re,r.pointShadowMap[_]=z,r.pointShadowMatrix[_]=O.shadow.matrix,F++}r.point[_]=j,_++}else if(O.isHemisphereLight){const j=n.get(O);j.skyColor.copy(O.color).multiplyScalar(k*M),j.groundColor.copy(O.groundColor).multiplyScalar(k*M),r.hemi[x]=j,x++}}y>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=_e.LTC_FLOAT_1,r.rectAreaLTC2=_e.LTC_FLOAT_2):(r.rectAreaLTC1=_e.LTC_HALF_1,r.rectAreaLTC2=_e.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=_e.LTC_FLOAT_1,r.rectAreaLTC2=_e.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=_e.LTC_HALF_1,r.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=S;const I=r.hash;(I.directionalLength!==E||I.pointLength!==_||I.spotLength!==f||I.rectAreaLength!==y||I.hemiLength!==x||I.numDirectionalShadows!==T||I.numPointShadows!==F||I.numSpotShadows!==P||I.numSpotMaps!==b||I.numLightProbes!==R)&&(r.directional.length=E,r.spot.length=f,r.rectArea.length=y,r.point.length=_,r.hemi.length=x,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.pointShadow.length=F,r.pointShadowMap.length=F,r.spotShadow.length=P,r.spotShadowMap.length=P,r.directionalShadowMatrix.length=T,r.pointShadowMatrix.length=F,r.spotLightMatrix.length=P+b-V,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=V,r.numLightProbes=R,I.directionalLength=E,I.pointLength=_,I.spotLength=f,I.rectAreaLength=y,I.hemiLength=x,I.numDirectionalShadows=T,I.numPointShadows=F,I.numSpotShadows=P,I.numSpotMaps=b,I.numLightProbes=R,r.version=eR++)}function c(h,p){let m=0,g=0,S=0,E=0,_=0;const f=p.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){const T=h[y];if(T.isDirectionalLight){const F=r.directional[m];F.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(f),m++}else if(T.isSpotLight){const F=r.spot[S];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(f),F.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(f),S++}else if(T.isRectAreaLight){const F=r.rectArea[E];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(f),a.identity(),o.copy(T.matrixWorld),o.premultiply(f),a.extractRotation(o),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),E++}else if(T.isPointLight){const F=r.point[g];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(f),g++}else if(T.isHemisphereLight){const F=r.hemi[_];F.direction.setFromMatrixPosition(T.matrixWorld),F.direction.transformDirection(f),_++}}}return{setup:u,setupView:c,state:r}}function mg(t,e){const n=new nR(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(p){i.push(p)}function a(p){r.push(p)}function u(p){n.setup(i,p)}function c(p){n.setupView(i,p)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:u,setupLightsView:c,pushLight:o,pushShadow:a}}function iR(t,e){let n=new WeakMap;function i(s,o=0){const a=n.get(s);let u;return a===void 0?(u=new mg(t,e),n.set(s,[u])):o>=a.length?(u=new mg(t,e),a.push(u)):u=a[o],u}function r(){n=new WeakMap}return{get:i,dispose:r}}class rR extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sR extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const oR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aR=`uniform sampler2D shadow_pass;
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
}`;function lR(t,e,n){let i=new ld;const r=new ct,s=new ct,o=new rn,a=new rR({depthPacking:nE}),u=new sR,c={},h=n.maxTextureSize,p={[Ur]:kn,[kn]:Ur,[ii]:ii},m=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:oR,fragmentShader:aR}),g=m.clone();g.defines.HORIZONTAL_PASS=1;const S=new Sn;S.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new St(S,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=X0;let f=this.type;this.render=function(P,b,V){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||P.length===0)return;const R=t.getRenderTarget(),M=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),G=t.state;G.setBlending(Cr),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const X=f!==Gi&&this.type===Gi,O=f===Gi&&this.type!==Gi;for(let W=0,k=P.length;W<k;W++){const q=P[W],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const j=z.getFrameExtents();if(r.multiply(j),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,z.mapSize.y=s.y)),z.map===null||X===!0||O===!0){const re=this.type!==Gi?{minFilter:An,magFilter:An}:{};z.map!==null&&z.map.dispose(),z.map=new as(r.x,r.y,re),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}t.setRenderTarget(z.map),t.clear();const K=z.getViewportCount();for(let re=0;re<K;re++){const se=z.getViewport(re);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),G.viewport(o),z.updateMatrices(q,re),i=z.getFrustum(),T(b,V,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===Gi&&y(z,V),z.needsUpdate=!1}f=this.type,_.needsUpdate=!1,t.setRenderTarget(R,M,I)};function y(P,b){const V=e.update(E);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new as(r.x,r.y)),m.uniforms.shadow_pass.value=P.map.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,t.setRenderTarget(P.mapPass),t.clear(),t.renderBufferDirect(b,null,V,m,E,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,t.setRenderTarget(P.map),t.clear(),t.renderBufferDirect(b,null,V,g,E,null)}function x(P,b,V,R){let M=null;const I=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)M=I;else if(M=V.isPointLight===!0?u:a,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const G=M.uuid,X=b.uuid;let O=c[G];O===void 0&&(O={},c[G]=O);let W=O[X];W===void 0&&(W=M.clone(),O[X]=W,b.addEventListener("dispose",F)),M=W}if(M.visible=b.visible,M.wireframe=b.wireframe,R===Gi?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:p[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,V.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=t.properties.get(M);G.light=V}return M}function T(P,b,V,R,M){if(P.visible===!1)return;if(P.layers.test(b.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&M===Gi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);const X=e.update(P),O=P.material;if(Array.isArray(O)){const W=X.groups;for(let k=0,q=W.length;k<q;k++){const z=W[k],j=O[z.materialIndex];if(j&&j.visible){const K=x(P,j,R,M);P.onBeforeShadow(t,P,b,V,X,K,z),t.renderBufferDirect(V,null,X,K,P,z),P.onAfterShadow(t,P,b,V,X,K,z)}}}else if(O.visible){const W=x(P,O,R,M);P.onBeforeShadow(t,P,b,V,X,W,null),t.renderBufferDirect(V,null,X,W,P,null),P.onAfterShadow(t,P,b,V,X,W,null)}}const G=P.children;for(let X=0,O=G.length;X<O;X++)T(G[X],b,V,R,M)}function F(P){P.target.removeEventListener("dispose",F);for(const V in c){const R=c[V],M=P.target.uuid;M in R&&(R[M].dispose(),delete R[M])}}}function uR(t,e,n){const i=n.isWebGL2;function r(){let B=!1;const Se=new rn;let ye=null;const He=new rn(0,0,0,0);return{setMask:function(De){ye!==De&&!B&&(t.colorMask(De,De,De,De),ye=De)},setLocked:function(De){B=De},setClear:function(De,mt,gt,Nt,jt){jt===!0&&(De*=Nt,mt*=Nt,gt*=Nt),Se.set(De,mt,gt,Nt),He.equals(Se)===!1&&(t.clearColor(De,mt,gt,Nt),He.copy(Se))},reset:function(){B=!1,ye=null,He.set(-1,0,0,0)}}}function s(){let B=!1,Se=null,ye=null,He=null;return{setTest:function(De){De?ke(t.DEPTH_TEST):Oe(t.DEPTH_TEST)},setMask:function(De){Se!==De&&!B&&(t.depthMask(De),Se=De)},setFunc:function(De){if(ye!==De){switch(De){case LM:t.depthFunc(t.NEVER);break;case DM:t.depthFunc(t.ALWAYS);break;case UM:t.depthFunc(t.LESS);break;case du:t.depthFunc(t.LEQUAL);break;case IM:t.depthFunc(t.EQUAL);break;case NM:t.depthFunc(t.GEQUAL);break;case FM:t.depthFunc(t.GREATER);break;case OM:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ye=De}},setLocked:function(De){B=De},setClear:function(De){He!==De&&(t.clearDepth(De),He=De)},reset:function(){B=!1,Se=null,ye=null,He=null}}}function o(){let B=!1,Se=null,ye=null,He=null,De=null,mt=null,gt=null,Nt=null,jt=null;return{setTest:function(_t){B||(_t?ke(t.STENCIL_TEST):Oe(t.STENCIL_TEST))},setMask:function(_t){Se!==_t&&!B&&(t.stencilMask(_t),Se=_t)},setFunc:function(_t,Ht,$n){(ye!==_t||He!==Ht||De!==$n)&&(t.stencilFunc(_t,Ht,$n),ye=_t,He=Ht,De=$n)},setOp:function(_t,Ht,$n){(mt!==_t||gt!==Ht||Nt!==$n)&&(t.stencilOp(_t,Ht,$n),mt=_t,gt=Ht,Nt=$n)},setLocked:function(_t){B=_t},setClear:function(_t){jt!==_t&&(t.clearStencil(_t),jt=_t)},reset:function(){B=!1,Se=null,ye=null,He=null,De=null,mt=null,gt=null,Nt=null,jt=null}}}const a=new r,u=new s,c=new o,h=new WeakMap,p=new WeakMap;let m={},g={},S=new WeakMap,E=[],_=null,f=!1,y=null,x=null,T=null,F=null,P=null,b=null,V=null,R=new ot(0,0,0),M=0,I=!1,G=null,X=null,O=null,W=null,k=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const K=t.getParameter(t.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=j>=2);let re=null,se={};const J=t.getParameter(t.SCISSOR_BOX),oe=t.getParameter(t.VIEWPORT),me=new rn().fromArray(J),Ee=new rn().fromArray(oe);function Ce(B,Se,ye,He){const De=new Uint8Array(4),mt=t.createTexture();t.bindTexture(B,mt),t.texParameteri(B,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(B,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let gt=0;gt<ye;gt++)i&&(B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY)?t.texImage3D(Se,0,t.RGBA,1,1,He,0,t.RGBA,t.UNSIGNED_BYTE,De):t.texImage2D(Se+gt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,De);return mt}const je={};je[t.TEXTURE_2D]=Ce(t.TEXTURE_2D,t.TEXTURE_2D,1),je[t.TEXTURE_CUBE_MAP]=Ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(je[t.TEXTURE_2D_ARRAY]=Ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),je[t.TEXTURE_3D]=Ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),u.setClear(1),c.setClear(0),ke(t.DEPTH_TEST),u.setFunc(du),Ze(!1),L(Zp),ke(t.CULL_FACE),Pe(Cr);function ke(B){m[B]!==!0&&(t.enable(B),m[B]=!0)}function Oe(B){m[B]!==!1&&(t.disable(B),m[B]=!1)}function it(B,Se){return g[B]!==Se?(t.bindFramebuffer(B,Se),g[B]=Se,i&&(B===t.DRAW_FRAMEBUFFER&&(g[t.FRAMEBUFFER]=Se),B===t.FRAMEBUFFER&&(g[t.DRAW_FRAMEBUFFER]=Se)),!0):!1}function ee(B,Se){let ye=E,He=!1;if(B)if(ye=S.get(Se),ye===void 0&&(ye=[],S.set(Se,ye)),B.isWebGLMultipleRenderTargets){const De=B.texture;if(ye.length!==De.length||ye[0]!==t.COLOR_ATTACHMENT0){for(let mt=0,gt=De.length;mt<gt;mt++)ye[mt]=t.COLOR_ATTACHMENT0+mt;ye.length=De.length,He=!0}}else ye[0]!==t.COLOR_ATTACHMENT0&&(ye[0]=t.COLOR_ATTACHMENT0,He=!0);else ye[0]!==t.BACK&&(ye[0]=t.BACK,He=!0);He&&(n.isWebGL2?t.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function lt(B){return _!==B?(t.useProgram(B),_=B,!0):!1}const Ae={[Xr]:t.FUNC_ADD,[gM]:t.FUNC_SUBTRACT,[vM]:t.FUNC_REVERSE_SUBTRACT};if(i)Ae[em]=t.MIN,Ae[tm]=t.MAX;else{const B=e.get("EXT_blend_minmax");B!==null&&(Ae[em]=B.MIN_EXT,Ae[tm]=B.MAX_EXT)}const qe={[_M]:t.ZERO,[yM]:t.ONE,[xM]:t.SRC_COLOR,[Qf]:t.SRC_ALPHA,[AM]:t.SRC_ALPHA_SATURATE,[wM]:t.DST_COLOR,[MM]:t.DST_ALPHA,[SM]:t.ONE_MINUS_SRC_COLOR,[Jf]:t.ONE_MINUS_SRC_ALPHA,[TM]:t.ONE_MINUS_DST_COLOR,[EM]:t.ONE_MINUS_DST_ALPHA,[RM]:t.CONSTANT_COLOR,[CM]:t.ONE_MINUS_CONSTANT_COLOR,[bM]:t.CONSTANT_ALPHA,[PM]:t.ONE_MINUS_CONSTANT_ALPHA};function Pe(B,Se,ye,He,De,mt,gt,Nt,jt,_t){if(B===Cr){f===!0&&(Oe(t.BLEND),f=!1);return}if(f===!1&&(ke(t.BLEND),f=!0),B!==mM){if(B!==y||_t!==I){if((x!==Xr||P!==Xr)&&(t.blendEquation(t.FUNC_ADD),x=Xr,P=Xr),_t)switch(B){case so:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Zf:t.blendFunc(t.ONE,t.ONE);break;case Qp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Jp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case so:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Zf:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Qp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Jp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}T=null,F=null,b=null,V=null,R.set(0,0,0),M=0,y=B,I=_t}return}De=De||Se,mt=mt||ye,gt=gt||He,(Se!==x||De!==P)&&(t.blendEquationSeparate(Ae[Se],Ae[De]),x=Se,P=De),(ye!==T||He!==F||mt!==b||gt!==V)&&(t.blendFuncSeparate(qe[ye],qe[He],qe[mt],qe[gt]),T=ye,F=He,b=mt,V=gt),(Nt.equals(R)===!1||jt!==M)&&(t.blendColor(Nt.r,Nt.g,Nt.b,jt),R.copy(Nt),M=jt),y=B,I=!1}function Mt(B,Se){B.side===ii?Oe(t.CULL_FACE):ke(t.CULL_FACE);let ye=B.side===kn;Se&&(ye=!ye),Ze(ye),B.blending===so&&B.transparent===!1?Pe(Cr):Pe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),a.setMask(B.colorWrite);const He=B.stencilWrite;c.setTest(He),He&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),te(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ke(t.SAMPLE_ALPHA_TO_COVERAGE):Oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(B){G!==B&&(B?t.frontFace(t.CW):t.frontFace(t.CCW),G=B)}function L(B){B!==hM?(ke(t.CULL_FACE),B!==X&&(B===Zp?t.cullFace(t.BACK):B===dM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Oe(t.CULL_FACE),X=B}function A(B){B!==O&&(z&&t.lineWidth(B),O=B)}function te(B,Se,ye){B?(ke(t.POLYGON_OFFSET_FILL),(W!==Se||k!==ye)&&(t.polygonOffset(Se,ye),W=Se,k=ye)):Oe(t.POLYGON_OFFSET_FILL)}function he(B){B?ke(t.SCISSOR_TEST):Oe(t.SCISSOR_TEST)}function ce(B){B===void 0&&(B=t.TEXTURE0+q-1),re!==B&&(t.activeTexture(B),re=B)}function le(B,Se,ye){ye===void 0&&(re===null?ye=t.TEXTURE0+q-1:ye=re);let He=se[ye];He===void 0&&(He={type:void 0,texture:void 0},se[ye]=He),(He.type!==B||He.texture!==Se)&&(re!==ye&&(t.activeTexture(ye),re=ye),t.bindTexture(B,Se||je[B]),He.type=B,He.texture=Se)}function Le(){const B=se[re];B!==void 0&&B.type!==void 0&&(t.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function xe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{t.compressedTexImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ze(){try{t.texSubImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qe(){try{t.texSubImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{t.texStorage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{t.texStorage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{t.texImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{t.texImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Je(B){me.equals(B)===!1&&(t.scissor(B.x,B.y,B.z,B.w),me.copy(B))}function ft(B){Ee.equals(B)===!1&&(t.viewport(B.x,B.y,B.z,B.w),Ee.copy(B))}function Et(B,Se){let ye=p.get(Se);ye===void 0&&(ye=new WeakMap,p.set(Se,ye));let He=ye.get(B);He===void 0&&(He=t.getUniformBlockIndex(Se,B.name),ye.set(B,He))}function Xe(B,Se){const He=p.get(Se).get(B);h.get(Se)!==He&&(t.uniformBlockBinding(Se,He,B.__bindingPointIndex),h.set(Se,He))}function pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),m={},re=null,se={},g={},S=new WeakMap,E=[],_=null,f=!1,y=null,x=null,T=null,F=null,P=null,b=null,V=null,R=new ot(0,0,0),M=0,I=!1,G=null,X=null,O=null,W=null,k=null,me.set(0,0,t.canvas.width,t.canvas.height),Ee.set(0,0,t.canvas.width,t.canvas.height),a.reset(),u.reset(),c.reset()}return{buffers:{color:a,depth:u,stencil:c},enable:ke,disable:Oe,bindFramebuffer:it,drawBuffers:ee,useProgram:lt,setBlending:Pe,setMaterial:Mt,setFlipSided:Ze,setCullFace:L,setLineWidth:A,setPolygonOffset:te,setScissorTest:he,activeTexture:ce,bindTexture:le,unbindTexture:Le,compressedTexImage2D:xe,compressedTexImage3D:Re,texImage2D:Ie,texImage3D:be,updateUBOMapping:Et,uniformBlockBinding:Xe,texStorage2D:et,texStorage3D:Be,texSubImage2D:ze,texSubImage3D:Qe,compressedTexSubImage2D:fe,compressedTexSubImage3D:pt,scissor:Je,viewport:ft,reset:pe}}function cR(t,e,n,i,r,s,o){const a=r.isWebGL2,u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let p;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(L,A){return g?new OffscreenCanvas(L,A):_u("canvas")}function E(L,A,te,he){let ce=1;if((L.width>he||L.height>he)&&(ce=he/Math.max(L.width,L.height)),ce<1||A===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const le=A?oh:Math.floor,Le=le(ce*L.width),xe=le(ce*L.height);p===void 0&&(p=S(Le,xe));const Re=te?S(Le,xe):p;return Re.width=Le,Re.height=xe,Re.getContext("2d").drawImage(L,0,0,Le,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Le+"x"+xe+")."),Re}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function _(L){return Lm(L.width)&&Lm(L.height)}function f(L){return a?!1:L.wrapS!==xi||L.wrapT!==xi||L.minFilter!==An&&L.minFilter!==ti}function y(L,A){return L.generateMipmaps&&A&&L.minFilter!==An&&L.minFilter!==ti}function x(L){t.generateMipmap(L)}function T(L,A,te,he,ce=!1){if(a===!1)return A;if(L!==null){if(t[L]!==void 0)return t[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let le=A;if(A===t.RED&&(te===t.FLOAT&&(le=t.R32F),te===t.HALF_FLOAT&&(le=t.R16F),te===t.UNSIGNED_BYTE&&(le=t.R8)),A===t.RED_INTEGER&&(te===t.UNSIGNED_BYTE&&(le=t.R8UI),te===t.UNSIGNED_SHORT&&(le=t.R16UI),te===t.UNSIGNED_INT&&(le=t.R32UI),te===t.BYTE&&(le=t.R8I),te===t.SHORT&&(le=t.R16I),te===t.INT&&(le=t.R32I)),A===t.RG&&(te===t.FLOAT&&(le=t.RG32F),te===t.HALF_FLOAT&&(le=t.RG16F),te===t.UNSIGNED_BYTE&&(le=t.RG8)),A===t.RGBA){const Le=ce?pu:xt.getTransfer(he);te===t.FLOAT&&(le=t.RGBA32F),te===t.HALF_FLOAT&&(le=t.RGBA16F),te===t.UNSIGNED_BYTE&&(le=Le===Pt?t.SRGB8_ALPHA8:t.RGBA8),te===t.UNSIGNED_SHORT_4_4_4_4&&(le=t.RGBA4),te===t.UNSIGNED_SHORT_5_5_5_1&&(le=t.RGB5_A1)}return(le===t.R16F||le===t.R32F||le===t.RG16F||le===t.RG32F||le===t.RGBA16F||le===t.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function F(L,A,te){return y(L,te)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==ti?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function P(L){return L===An||L===nm||L===Mc?t.NEAREST:t.LINEAR}function b(L){const A=L.target;A.removeEventListener("dispose",b),R(A),A.isVideoTexture&&h.delete(A)}function V(L){const A=L.target;A.removeEventListener("dispose",V),I(A)}function R(L){const A=i.get(L);if(A.__webglInit===void 0)return;const te=L.source,he=m.get(te);if(he){const ce=he[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&M(L),Object.keys(he).length===0&&m.delete(te)}i.remove(L)}function M(L){const A=i.get(L);t.deleteTexture(A.__webglTexture);const te=L.source,he=m.get(te);delete he[A.__cacheKey],o.memory.textures--}function I(L){const A=L.texture,te=i.get(L),he=i.get(A);if(he.__webglTexture!==void 0&&(t.deleteTexture(he.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(te.__webglFramebuffer[ce]))for(let le=0;le<te.__webglFramebuffer[ce].length;le++)t.deleteFramebuffer(te.__webglFramebuffer[ce][le]);else t.deleteFramebuffer(te.__webglFramebuffer[ce]);te.__webglDepthbuffer&&t.deleteRenderbuffer(te.__webglDepthbuffer[ce])}else{if(Array.isArray(te.__webglFramebuffer))for(let ce=0;ce<te.__webglFramebuffer.length;ce++)t.deleteFramebuffer(te.__webglFramebuffer[ce]);else t.deleteFramebuffer(te.__webglFramebuffer);if(te.__webglDepthbuffer&&t.deleteRenderbuffer(te.__webglDepthbuffer),te.__webglMultisampledFramebuffer&&t.deleteFramebuffer(te.__webglMultisampledFramebuffer),te.__webglColorRenderbuffer)for(let ce=0;ce<te.__webglColorRenderbuffer.length;ce++)te.__webglColorRenderbuffer[ce]&&t.deleteRenderbuffer(te.__webglColorRenderbuffer[ce]);te.__webglDepthRenderbuffer&&t.deleteRenderbuffer(te.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let ce=0,le=A.length;ce<le;ce++){const Le=i.get(A[ce]);Le.__webglTexture&&(t.deleteTexture(Le.__webglTexture),o.memory.textures--),i.remove(A[ce])}i.remove(A),i.remove(L)}let G=0;function X(){G=0}function O(){const L=G;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),G+=1,L}function W(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function k(L,A){const te=i.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){const he=L.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(te,L,A);return}}n.bindTexture(t.TEXTURE_2D,te.__webglTexture,t.TEXTURE0+A)}function q(L,A){const te=i.get(L);if(L.version>0&&te.__version!==L.version){me(te,L,A);return}n.bindTexture(t.TEXTURE_2D_ARRAY,te.__webglTexture,t.TEXTURE0+A)}function z(L,A){const te=i.get(L);if(L.version>0&&te.__version!==L.version){me(te,L,A);return}n.bindTexture(t.TEXTURE_3D,te.__webglTexture,t.TEXTURE0+A)}function j(L,A){const te=i.get(L);if(L.version>0&&te.__version!==L.version){Ee(te,L,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture,t.TEXTURE0+A)}const K={[nh]:t.REPEAT,[xi]:t.CLAMP_TO_EDGE,[ih]:t.MIRRORED_REPEAT},re={[An]:t.NEAREST,[nm]:t.NEAREST_MIPMAP_NEAREST,[Mc]:t.NEAREST_MIPMAP_LINEAR,[ti]:t.LINEAR,[XM]:t.LINEAR_MIPMAP_NEAREST,[Ea]:t.LINEAR_MIPMAP_LINEAR},se={[rE]:t.NEVER,[cE]:t.ALWAYS,[sE]:t.LESS,[i_]:t.LEQUAL,[oE]:t.EQUAL,[uE]:t.GEQUAL,[aE]:t.GREATER,[lE]:t.NOTEQUAL};function J(L,A,te){if(te?(t.texParameteri(L,t.TEXTURE_WRAP_S,K[A.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,K[A.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,K[A.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,re[A.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,re[A.minFilter])):(t.texParameteri(L,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(L,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(A.wrapS!==xi||A.wrapT!==xi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(L,t.TEXTURE_MAG_FILTER,P(A.magFilter)),t.texParameteri(L,t.TEXTURE_MIN_FILTER,P(A.minFilter)),A.minFilter!==An&&A.minFilter!==ti&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,se[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const he=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===An||A.minFilter!==Mc&&A.minFilter!==Ea||A.type===vr&&e.has("OES_texture_float_linear")===!1||a===!1&&A.type===wa&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(t.texParameterf(L,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function oe(L,A){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",b));const he=A.source;let ce=m.get(he);ce===void 0&&(ce={},m.set(he,ce));const le=W(A);if(le!==L.__cacheKey){ce[le]===void 0&&(ce[le]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ce[le].usedTimes++;const Le=ce[L.__cacheKey];Le!==void 0&&(ce[L.__cacheKey].usedTimes--,Le.usedTimes===0&&M(A)),L.__cacheKey=le,L.__webglTexture=ce[le].texture}return te}function me(L,A,te){let he=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(he=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(he=t.TEXTURE_3D);const ce=oe(L,A),le=A.source;n.bindTexture(he,L.__webglTexture,t.TEXTURE0+te);const Le=i.get(le);if(le.version!==Le.__version||ce===!0){n.activeTexture(t.TEXTURE0+te);const xe=xt.getPrimaries(xt.workingColorSpace),Re=A.colorSpace===ri?null:xt.getPrimaries(A.colorSpace),ze=A.colorSpace===ri||xe===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const Qe=f(A)&&_(A.image)===!1;let fe=E(A.image,Qe,!1,r.maxTextureSize);fe=Ze(A,fe);const pt=_(fe)||a,et=s.convert(A.format,A.colorSpace);let Be=s.convert(A.type),Ie=T(A.internalFormat,et,Be,A.colorSpace,A.isVideoTexture);J(he,A,pt);let be;const Je=A.mipmaps,ft=a&&A.isVideoTexture!==!0&&Ie!==e_,Et=Le.__version===void 0||ce===!0,Xe=F(A,fe,pt);if(A.isDepthTexture)Ie=t.DEPTH_COMPONENT,a?A.type===vr?Ie=t.DEPTH_COMPONENT32F:A.type===gr?Ie=t.DEPTH_COMPONENT24:A.type===Jr?Ie=t.DEPTH24_STENCIL8:Ie=t.DEPTH_COMPONENT16:A.type===vr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===es&&Ie===t.DEPTH_COMPONENT&&A.type!==sd&&A.type!==gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=gr,Be=s.convert(A.type)),A.format===yo&&Ie===t.DEPTH_COMPONENT&&(Ie=t.DEPTH_STENCIL,A.type!==Jr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Jr,Be=s.convert(A.type))),Et&&(ft?n.texStorage2D(t.TEXTURE_2D,1,Ie,fe.width,fe.height):n.texImage2D(t.TEXTURE_2D,0,Ie,fe.width,fe.height,0,et,Be,null));else if(A.isDataTexture)if(Je.length>0&&pt){ft&&Et&&n.texStorage2D(t.TEXTURE_2D,Xe,Ie,Je[0].width,Je[0].height);for(let pe=0,B=Je.length;pe<B;pe++)be=Je[pe],ft?n.texSubImage2D(t.TEXTURE_2D,pe,0,0,be.width,be.height,et,Be,be.data):n.texImage2D(t.TEXTURE_2D,pe,Ie,be.width,be.height,0,et,Be,be.data);A.generateMipmaps=!1}else ft?(Et&&n.texStorage2D(t.TEXTURE_2D,Xe,Ie,fe.width,fe.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,fe.width,fe.height,et,Be,fe.data)):n.texImage2D(t.TEXTURE_2D,0,Ie,fe.width,fe.height,0,et,Be,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ft&&Et&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,Ie,Je[0].width,Je[0].height,fe.depth);for(let pe=0,B=Je.length;pe<B;pe++)be=Je[pe],A.format!==Si?et!==null?ft?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,0,be.width,be.height,fe.depth,et,be.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,pe,Ie,be.width,be.height,fe.depth,0,be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?n.texSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,0,be.width,be.height,fe.depth,et,Be,be.data):n.texImage3D(t.TEXTURE_2D_ARRAY,pe,Ie,be.width,be.height,fe.depth,0,et,Be,be.data)}else{ft&&Et&&n.texStorage2D(t.TEXTURE_2D,Xe,Ie,Je[0].width,Je[0].height);for(let pe=0,B=Je.length;pe<B;pe++)be=Je[pe],A.format!==Si?et!==null?ft?n.compressedTexSubImage2D(t.TEXTURE_2D,pe,0,0,be.width,be.height,et,be.data):n.compressedTexImage2D(t.TEXTURE_2D,pe,Ie,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?n.texSubImage2D(t.TEXTURE_2D,pe,0,0,be.width,be.height,et,Be,be.data):n.texImage2D(t.TEXTURE_2D,pe,Ie,be.width,be.height,0,et,Be,be.data)}else if(A.isDataArrayTexture)ft?(Et&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,Ie,fe.width,fe.height,fe.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,et,Be,fe.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ie,fe.width,fe.height,fe.depth,0,et,Be,fe.data);else if(A.isData3DTexture)ft?(Et&&n.texStorage3D(t.TEXTURE_3D,Xe,Ie,fe.width,fe.height,fe.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,et,Be,fe.data)):n.texImage3D(t.TEXTURE_3D,0,Ie,fe.width,fe.height,fe.depth,0,et,Be,fe.data);else if(A.isFramebufferTexture){if(Et)if(ft)n.texStorage2D(t.TEXTURE_2D,Xe,Ie,fe.width,fe.height);else{let pe=fe.width,B=fe.height;for(let Se=0;Se<Xe;Se++)n.texImage2D(t.TEXTURE_2D,Se,Ie,pe,B,0,et,Be,null),pe>>=1,B>>=1}}else if(Je.length>0&&pt){ft&&Et&&n.texStorage2D(t.TEXTURE_2D,Xe,Ie,Je[0].width,Je[0].height);for(let pe=0,B=Je.length;pe<B;pe++)be=Je[pe],ft?n.texSubImage2D(t.TEXTURE_2D,pe,0,0,et,Be,be):n.texImage2D(t.TEXTURE_2D,pe,Ie,et,Be,be);A.generateMipmaps=!1}else ft?(Et&&n.texStorage2D(t.TEXTURE_2D,Xe,Ie,fe.width,fe.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,et,Be,fe)):n.texImage2D(t.TEXTURE_2D,0,Ie,et,Be,fe);y(A,pt)&&x(he),Le.__version=le.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ee(L,A,te){if(A.image.length!==6)return;const he=oe(L,A),ce=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+te);const le=i.get(ce);if(ce.version!==le.__version||he===!0){n.activeTexture(t.TEXTURE0+te);const Le=xt.getPrimaries(xt.workingColorSpace),xe=A.colorSpace===ri?null:xt.getPrimaries(A.colorSpace),Re=A.colorSpace===ri||Le===xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const ze=A.isCompressedTexture||A.image[0].isCompressedTexture,Qe=A.image[0]&&A.image[0].isDataTexture,fe=[];for(let pe=0;pe<6;pe++)!ze&&!Qe?fe[pe]=E(A.image[pe],!1,!0,r.maxCubemapSize):fe[pe]=Qe?A.image[pe].image:A.image[pe],fe[pe]=Ze(A,fe[pe]);const pt=fe[0],et=_(pt)||a,Be=s.convert(A.format,A.colorSpace),Ie=s.convert(A.type),be=T(A.internalFormat,Be,Ie,A.colorSpace),Je=a&&A.isVideoTexture!==!0,ft=le.__version===void 0||he===!0;let Et=F(A,pt,et);J(t.TEXTURE_CUBE_MAP,A,et);let Xe;if(ze){Je&&ft&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Et,be,pt.width,pt.height);for(let pe=0;pe<6;pe++){Xe=fe[pe].mipmaps;for(let B=0;B<Xe.length;B++){const Se=Xe[B];A.format!==Si?Be!==null?Je?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,B,0,0,Se.width,Se.height,Be,Se.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,B,be,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,B,0,0,Se.width,Se.height,Be,Ie,Se.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,B,be,Se.width,Se.height,0,Be,Ie,Se.data)}}}else{Xe=A.mipmaps,Je&&ft&&(Xe.length>0&&Et++,n.texStorage2D(t.TEXTURE_CUBE_MAP,Et,be,fe[0].width,fe[0].height));for(let pe=0;pe<6;pe++)if(Qe){Je?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,fe[pe].width,fe[pe].height,Be,Ie,fe[pe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,be,fe[pe].width,fe[pe].height,0,Be,Ie,fe[pe].data);for(let B=0;B<Xe.length;B++){const ye=Xe[B].image[pe].image;Je?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,B+1,0,0,ye.width,ye.height,Be,Ie,ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,B+1,be,ye.width,ye.height,0,Be,Ie,ye.data)}}else{Je?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be,Ie,fe[pe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,be,Be,Ie,fe[pe]);for(let B=0;B<Xe.length;B++){const Se=Xe[B];Je?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,B+1,0,0,Be,Ie,Se.image[pe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,B+1,be,Be,Ie,Se.image[pe])}}}y(A,et)&&x(t.TEXTURE_CUBE_MAP),le.__version=ce.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ce(L,A,te,he,ce,le){const Le=s.convert(te.format,te.colorSpace),xe=s.convert(te.type),Re=T(te.internalFormat,Le,xe,te.colorSpace);if(!i.get(A).__hasExternalTextures){const Qe=Math.max(1,A.width>>le),fe=Math.max(1,A.height>>le);ce===t.TEXTURE_3D||ce===t.TEXTURE_2D_ARRAY?n.texImage3D(ce,le,Re,Qe,fe,A.depth,0,Le,xe,null):n.texImage2D(ce,le,Re,Qe,fe,0,Le,xe,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),Pe(A)?u.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,ce,i.get(te).__webglTexture,0,qe(A)):(ce===t.TEXTURE_2D||ce>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,he,ce,i.get(te).__webglTexture,le),n.bindFramebuffer(t.FRAMEBUFFER,null)}function je(L,A,te){if(t.bindRenderbuffer(t.RENDERBUFFER,L),A.depthBuffer&&!A.stencilBuffer){let he=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(te||Pe(A)){const ce=A.depthTexture;ce&&ce.isDepthTexture&&(ce.type===vr?he=t.DEPTH_COMPONENT32F:ce.type===gr&&(he=t.DEPTH_COMPONENT24));const le=qe(A);Pe(A)?u.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,le,he,A.width,A.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,le,he,A.width,A.height)}else t.renderbufferStorage(t.RENDERBUFFER,he,A.width,A.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,L)}else if(A.depthBuffer&&A.stencilBuffer){const he=qe(A);te&&Pe(A)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,he,t.DEPTH24_STENCIL8,A.width,A.height):Pe(A)?u.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,he,t.DEPTH24_STENCIL8,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,L)}else{const he=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ce=0;ce<he.length;ce++){const le=he[ce],Le=s.convert(le.format,le.colorSpace),xe=s.convert(le.type),Re=T(le.internalFormat,Le,xe,le.colorSpace),ze=qe(A);te&&Pe(A)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ze,Re,A.width,A.height):Pe(A)?u.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ze,Re,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,Re,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ke(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);const he=i.get(A.depthTexture).__webglTexture,ce=qe(A);if(A.depthTexture.format===es)Pe(A)?u.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,he,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,he,0);else if(A.depthTexture.format===yo)Pe(A)?u.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,he,0,ce):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Oe(L){const A=i.get(L),te=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");ke(A.__webglFramebuffer,L)}else if(te){A.__webglDepthbuffer=[];for(let he=0;he<6;he++)n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[he]),A.__webglDepthbuffer[he]=t.createRenderbuffer(),je(A.__webglDepthbuffer[he],L,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=t.createRenderbuffer(),je(A.__webglDepthbuffer,L,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function it(L,A,te){const he=i.get(L);A!==void 0&&Ce(he.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),te!==void 0&&Oe(L)}function ee(L){const A=L.texture,te=i.get(L),he=i.get(A);L.addEventListener("dispose",V),L.isWebGLMultipleRenderTargets!==!0&&(he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture()),he.__version=A.version,o.memory.textures++);const ce=L.isWebGLCubeRenderTarget===!0,le=L.isWebGLMultipleRenderTargets===!0,Le=_(L)||a;if(ce){te.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(a&&A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer[xe]=[];for(let Re=0;Re<A.mipmaps.length;Re++)te.__webglFramebuffer[xe][Re]=t.createFramebuffer()}else te.__webglFramebuffer[xe]=t.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer=[];for(let xe=0;xe<A.mipmaps.length;xe++)te.__webglFramebuffer[xe]=t.createFramebuffer()}else te.__webglFramebuffer=t.createFramebuffer();if(le)if(r.drawBuffers){const xe=L.texture;for(let Re=0,ze=xe.length;Re<ze;Re++){const Qe=i.get(xe[Re]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&Pe(L)===!1){const xe=le?A:[A];te.__webglMultisampledFramebuffer=t.createFramebuffer(),te.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Re=0;Re<xe.length;Re++){const ze=xe[Re];te.__webglColorRenderbuffer[Re]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,te.__webglColorRenderbuffer[Re]);const Qe=s.convert(ze.format,ze.colorSpace),fe=s.convert(ze.type),pt=T(ze.internalFormat,Qe,fe,ze.colorSpace,L.isXRRenderTarget===!0),et=qe(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,et,pt,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Re,t.RENDERBUFFER,te.__webglColorRenderbuffer[Re])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=t.createRenderbuffer(),je(te.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ce){n.bindTexture(t.TEXTURE_CUBE_MAP,he.__webglTexture),J(t.TEXTURE_CUBE_MAP,A,Le);for(let xe=0;xe<6;xe++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)Ce(te.__webglFramebuffer[xe][Re],L,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re);else Ce(te.__webglFramebuffer[xe],L,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);y(A,Le)&&x(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(le){const xe=L.texture;for(let Re=0,ze=xe.length;Re<ze;Re++){const Qe=xe[Re],fe=i.get(Qe);n.bindTexture(t.TEXTURE_2D,fe.__webglTexture),J(t.TEXTURE_2D,Qe,Le),Ce(te.__webglFramebuffer,L,Qe,t.COLOR_ATTACHMENT0+Re,t.TEXTURE_2D,0),y(Qe,Le)&&x(t.TEXTURE_2D)}n.unbindTexture()}else{let xe=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?xe=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(xe,he.__webglTexture),J(xe,A,Le),a&&A.mipmaps&&A.mipmaps.length>0)for(let Re=0;Re<A.mipmaps.length;Re++)Ce(te.__webglFramebuffer[Re],L,A,t.COLOR_ATTACHMENT0,xe,Re);else Ce(te.__webglFramebuffer,L,A,t.COLOR_ATTACHMENT0,xe,0);y(A,Le)&&x(xe),n.unbindTexture()}L.depthBuffer&&Oe(L)}function lt(L){const A=_(L)||a,te=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let he=0,ce=te.length;he<ce;he++){const le=te[he];if(y(le,A)){const Le=L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,xe=i.get(le).__webglTexture;n.bindTexture(Le,xe),x(Le),n.unbindTexture()}}}function Ae(L){if(a&&L.samples>0&&Pe(L)===!1){const A=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],te=L.width,he=L.height;let ce=t.COLOR_BUFFER_BIT;const le=[],Le=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=i.get(L),Re=L.isWebGLMultipleRenderTargets===!0;if(Re)for(let ze=0;ze<A.length;ze++)n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ze=0;ze<A.length;ze++){le.push(t.COLOR_ATTACHMENT0+ze),L.depthBuffer&&le.push(Le);const Qe=xe.__ignoreDepthValues!==void 0?xe.__ignoreDepthValues:!1;if(Qe===!1&&(L.depthBuffer&&(ce|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&(ce|=t.STENCIL_BUFFER_BIT)),Re&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xe.__webglColorRenderbuffer[ze]),Qe===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[Le]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[Le])),Re){const fe=i.get(A[ze]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,fe,0)}t.blitFramebuffer(0,0,te,he,0,0,te,he,ce,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,le)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Re)for(let ze=0;ze<A.length;ze++){n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.RENDERBUFFER,xe.__webglColorRenderbuffer[ze]);const Qe=i.get(A[ze]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.TEXTURE_2D,Qe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}}function qe(L){return Math.min(r.maxSamples,L.samples)}function Pe(L){const A=i.get(L);return a&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Mt(L){const A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Ze(L,A){const te=L.colorSpace,he=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===rh||te!==er&&te!==ri&&(xt.getTransfer(te)===Pt?a===!1?e.has("EXT_sRGB")===!0&&he===Si?(L.format=rh,L.minFilter=ti,L.generateMipmaps=!1):A=s_.sRGBToLinear(A):(he!==Si||ce!==Pr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),A}this.allocateTextureUnit=O,this.resetTextureUnits=X,this.setTexture2D=k,this.setTexture2DArray=q,this.setTexture3D=z,this.setTextureCube=j,this.rebindTextures=it,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Pe}function fR(t,e,n){const i=n.isWebGL2;function r(s,o=ri){let a;const u=xt.getTransfer(o);if(s===Pr)return t.UNSIGNED_BYTE;if(s===$0)return t.UNSIGNED_SHORT_4_4_4_4;if(s===K0)return t.UNSIGNED_SHORT_5_5_5_1;if(s===YM)return t.BYTE;if(s===qM)return t.SHORT;if(s===sd)return t.UNSIGNED_SHORT;if(s===q0)return t.INT;if(s===gr)return t.UNSIGNED_INT;if(s===vr)return t.FLOAT;if(s===wa)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===$M)return t.ALPHA;if(s===Si)return t.RGBA;if(s===KM)return t.LUMINANCE;if(s===ZM)return t.LUMINANCE_ALPHA;if(s===es)return t.DEPTH_COMPONENT;if(s===yo)return t.DEPTH_STENCIL;if(s===rh)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===QM)return t.RED;if(s===Z0)return t.RED_INTEGER;if(s===JM)return t.RG;if(s===Q0)return t.RG_INTEGER;if(s===J0)return t.RGBA_INTEGER;if(s===Ec||s===wc||s===Tc||s===Ac)if(u===Pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Ec)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Ec)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===wc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ac)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===im||s===rm||s===sm||s===om)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===im)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===rm)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===sm)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===om)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===e_)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===am||s===lm)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===am)return u===Pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===lm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===um||s===cm||s===fm||s===hm||s===dm||s===pm||s===mm||s===gm||s===vm||s===_m||s===ym||s===xm||s===Sm||s===Mm)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===um)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===cm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===fm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===hm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===dm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===pm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===mm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===gm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===vm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===_m)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ym)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===xm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Sm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Mm)return u===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Rc||s===Em||s===wm)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Rc)return u===Pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Em)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===wm)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===eE||s===Tm||s===Am||s===Rm)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Rc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Tm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Am)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Rm)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Jr?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}class hR extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _r extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dR={type:"move"};class Qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _r,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _r,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _r,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,u=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const E of e.hand.values()){const _=n.getJointPose(E,i),f=this._getHandJoint(c,E);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],m=h.position.distanceTo(p.position),g=.02,S=.005;c.inputState.pinching&&m>g+S?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=g-S&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dR)))}return a!==null&&(a.visible=r!==null),u!==null&&(u.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new _r;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class pR extends wo{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",u=1,c=null,h=null,p=null,m=null,g=null,S=null;const E=n.getContextAttributes();let _=null,f=null;const y=[],x=[],T=new ct;let F=null;const P=new ni;P.layers.enable(1),P.viewport=new rn;const b=new ni;b.layers.enable(2),b.viewport=new rn;const V=[P,b],R=new hR;R.layers.enable(1),R.layers.enable(2);let M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=y[J];return oe===void 0&&(oe=new Qc,y[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=y[J];return oe===void 0&&(oe=new Qc,y[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=y[J];return oe===void 0&&(oe=new Qc,y[J]=oe),oe.getHandSpace()};function G(J){const oe=x.indexOf(J.inputSource);if(oe===-1)return;const me=y[oe];me!==void 0&&(me.update(J.inputSource,J.frame,c||o),me.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",O);for(let J=0;J<y.length;J++){const oe=x[J];oe!==null&&(x[J]=null,y[J].disconnect(oe))}M=null,I=null,e.setRenderTarget(_),g=null,m=null,p=null,r=null,f=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",X),r.addEventListener("inputsourceschange",O),E.xrCompatible!==!0&&await n.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const oe={antialias:r.renderState.layers===void 0?E.antialias:!0,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,oe),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),f=new as(g.framebufferWidth,g.framebufferHeight,{format:Si,type:Pr,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let oe=null,me=null,Ee=null;E.depth&&(Ee=E.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,oe=E.stencil?yo:es,me=E.stencil?Jr:gr);const Ce={colorFormat:n.RGBA8,depthFormat:Ee,scaleFactor:s};p=new XRWebGLBinding(r,n),m=p.createProjectionLayer(Ce),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),f=new as(m.textureWidth,m.textureHeight,{format:Si,type:Pr,depthTexture:new v_(m.textureWidth,m.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0});const je=e.properties.get(f);je.__ignoreDepthValues=m.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(u),c=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function O(J){for(let oe=0;oe<J.removed.length;oe++){const me=J.removed[oe],Ee=x.indexOf(me);Ee>=0&&(x[Ee]=null,y[Ee].disconnect(me))}for(let oe=0;oe<J.added.length;oe++){const me=J.added[oe];let Ee=x.indexOf(me);if(Ee===-1){for(let je=0;je<y.length;je++)if(je>=x.length){x.push(me),Ee=je;break}else if(x[je]===null){x[je]=me,Ee=je;break}if(Ee===-1)break}const Ce=y[Ee];Ce&&Ce.connect(me)}}const W=new $,k=new $;function q(J,oe,me){W.setFromMatrixPosition(oe.matrixWorld),k.setFromMatrixPosition(me.matrixWorld);const Ee=W.distanceTo(k),Ce=oe.projectionMatrix.elements,je=me.projectionMatrix.elements,ke=Ce[14]/(Ce[10]-1),Oe=Ce[14]/(Ce[10]+1),it=(Ce[9]+1)/Ce[5],ee=(Ce[9]-1)/Ce[5],lt=(Ce[8]-1)/Ce[0],Ae=(je[8]+1)/je[0],qe=ke*lt,Pe=ke*Ae,Mt=Ee/(-lt+Ae),Ze=Mt*-lt;oe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ze),J.translateZ(Mt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();const L=ke+Mt,A=Oe+Mt,te=qe-Ze,he=Pe+(Ee-Ze),ce=it*Oe/A*L,le=ee*Oe/A*L;J.projectionMatrix.makePerspective(te,he,ce,le,L,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function z(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;R.near=b.near=P.near=J.near,R.far=b.far=P.far=J.far,(M!==R.near||I!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),M=R.near,I=R.far);const oe=J.parent,me=R.cameras;z(R,oe);for(let Ee=0;Ee<me.length;Ee++)z(me[Ee],oe);me.length===2?q(R,P,b):R.projectionMatrix.copy(P.projectionMatrix),j(J,R,oe)};function j(J,oe,me){me===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=sh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(m===null&&g===null))return u},this.setFoveation=function(J){u=J,m!==null&&(m.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)};let K=null;function re(J,oe){if(h=oe.getViewerPose(c||o),S=oe,h!==null){const me=h.views;g!==null&&(e.setRenderTargetFramebuffer(f,g.framebuffer),e.setRenderTarget(f));let Ee=!1;me.length!==R.cameras.length&&(R.cameras.length=0,Ee=!0);for(let Ce=0;Ce<me.length;Ce++){const je=me[Ce];let ke=null;if(g!==null)ke=g.getViewport(je);else{const it=p.getViewSubImage(m,je);ke=it.viewport,Ce===0&&(e.setRenderTargetTextures(f,it.colorTexture,m.ignoreDepthValues?void 0:it.depthStencilTexture),e.setRenderTarget(f))}let Oe=V[Ce];Oe===void 0&&(Oe=new ni,Oe.layers.enable(Ce),Oe.viewport=new rn,V[Ce]=Oe),Oe.matrix.fromArray(je.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(je.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ke.x,ke.y,ke.width,ke.height),Ce===0&&(R.matrix.copy(Oe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ee===!0&&R.cameras.push(Oe)}}for(let me=0;me<y.length;me++){const Ee=x[me],Ce=y[me];Ee!==null&&Ce!==void 0&&Ce.update(Ee,oe,c||o)}K&&K(J,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),S=null}const se=new m_;se.setAnimationLoop(re),this.setAnimationLoop=function(J){K=J},this.dispose=function(){}}}function mR(t,e){function n(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,h_(t)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,y,x,T){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(_,f):f.isMeshToonMaterial?(s(_,f),p(_,f)):f.isMeshPhongMaterial?(s(_,f),h(_,f)):f.isMeshStandardMaterial?(s(_,f),m(_,f),f.isMeshPhysicalMaterial&&g(_,f,T)):f.isMeshMatcapMaterial?(s(_,f),S(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),E(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(o(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?u(_,f,y,x):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,n(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===kn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,n(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===kn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,n(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,n(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const y=e.get(f).envMap;if(y&&(_.envMap.value=y,_.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap){_.lightMap.value=f.lightMap;const x=t._useLegacyLights===!0?Math.PI:1;_.lightMapIntensity.value=f.lightMapIntensity*x,n(f.lightMap,_.lightMapTransform)}f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,_.aoMapTransform))}function o(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function u(_,f,y,x){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*y,_.scale.value=x*.5,f.map&&(_.map.value=f.map,n(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function p(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function m(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,_.roughnessMapTransform)),e.get(f).envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function g(_,f,y){_.ior.value=f.ior,f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===kn&&_.clearcoatNormalScale.value.negate())),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,_.specularIntensityMapTransform))}function S(_,f){f.matcap&&(_.matcap.value=f.matcap)}function E(_,f){const y=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function gR(t,e,n,i){let r={},s={},o=[];const a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function u(y,x){const T=x.program;i.uniformBlockBinding(y,T)}function c(y,x){let T=r[y.id];T===void 0&&(S(y),T=h(y),r[y.id]=T,y.addEventListener("dispose",_));const F=x.program;i.updateUBOMapping(y,F);const P=e.render.frame;s[y.id]!==P&&(m(y),s[y.id]=P)}function h(y){const x=p();y.__bindingPointIndex=x;const T=t.createBuffer(),F=y.__size,P=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,F,P),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,T),T}function p(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){const x=r[y.id],T=y.uniforms,F=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let P=0,b=T.length;P<b;P++){const V=Array.isArray(T[P])?T[P]:[T[P]];for(let R=0,M=V.length;R<M;R++){const I=V[R];if(g(I,P,R,F)===!0){const G=I.__offset,X=Array.isArray(I.value)?I.value:[I.value];let O=0;for(let W=0;W<X.length;W++){const k=X[W],q=E(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,t.bufferSubData(t.UNIFORM_BUFFER,G+O,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,G,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function g(y,x,T,F){const P=y.value,b=x+"_"+T;if(F[b]===void 0)return typeof P=="number"||typeof P=="boolean"?F[b]=P:F[b]=P.clone(),!0;{const V=F[b];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return F[b]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function S(y){const x=y.uniforms;let T=0;const F=16;for(let b=0,V=x.length;b<V;b++){const R=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,I=R.length;M<I;M++){const G=R[M],X=Array.isArray(G.value)?G.value:[G.value];for(let O=0,W=X.length;O<W;O++){const k=X[O],q=E(k),z=T%F;z!==0&&F-z<q.boundary&&(T+=F-z),G.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=T,T+=q.storage}}}const P=T%F;return P>0&&(T+=F-P),y.__size=T,y.__cache={},this}function E(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function _(y){const x=y.target;x.removeEventListener("dispose",_);const T=o.indexOf(x.__bindingPointIndex);o.splice(T,1),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function f(){for(const y in r)t.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:u,update:c,dispose:f}}class E_{constructor(e={}){const{canvas:n=hE(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let m;i!==null?m=i.getContextAttributes().alpha:m=o;const g=new Uint32Array(4),S=new Int32Array(4);let E=null,_=null;const f=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this._useLegacyLights=!1,this.toneMapping=br,this.toneMappingExposure=1;const x=this;let T=!1,F=0,P=0,b=null,V=-1,R=null;const M=new rn,I=new rn;let G=null;const X=new ot(0);let O=0,W=n.width,k=n.height,q=1,z=null,j=null;const K=new rn(0,0,W,k),re=new rn(0,0,W,k);let se=!1;const J=new ld;let oe=!1,me=!1,Ee=null;const Ce=new Wt,je=new ct,ke=new $,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function it(){return b===null?q:1}let ee=i;function lt(C,Y){for(let ne=0;ne<C.length;ne++){const ie=C[ne],Q=n.getContext(ie,Y);if(Q!==null)return Q}return null}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${id}`),n.addEventListener("webglcontextlost",pe,!1),n.addEventListener("webglcontextrestored",B,!1),n.addEventListener("webglcontextcreationerror",Se,!1),ee===null){const Y=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&Y.shift(),ee=lt(Y,C),ee===null)throw lt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ee instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ee.getShaderPrecisionFormat===void 0&&(ee.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ae,qe,Pe,Mt,Ze,L,A,te,he,ce,le,Le,xe,Re,ze,Qe,fe,pt,et,Be,Ie,be,Je,ft;function Et(){Ae=new AT(ee),qe=new xT(ee,Ae,e),Ae.init(qe),be=new fR(ee,Ae,qe),Pe=new uR(ee,Ae,qe),Mt=new bT(ee),Ze=new $A,L=new cR(ee,Ae,Pe,Ze,qe,be,Mt),A=new MT(x),te=new TT(x),he=new OE(ee,qe),Je=new _T(ee,Ae,he,qe),ce=new RT(ee,he,Mt,Je),le=new UT(ee,ce,he,Mt),et=new DT(ee,qe,L),Qe=new ST(Ze),Le=new qA(x,A,te,Ae,qe,Je,Qe),xe=new mR(x,Ze),Re=new ZA,ze=new iR(Ae,qe),pt=new vT(x,A,te,Pe,le,m,u),fe=new lR(x,le,qe),ft=new gR(ee,Mt,qe,Pe),Be=new yT(ee,Ae,Mt,qe),Ie=new CT(ee,Ae,Mt,qe),Mt.programs=Le.programs,x.capabilities=qe,x.extensions=Ae,x.properties=Ze,x.renderLists=Re,x.shadowMap=fe,x.state=Pe,x.info=Mt}Et();const Xe=new pR(x,ee);this.xr=Xe,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){const C=Ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(W,k,!1))},this.getSize=function(C){return C.set(W,k)},this.setSize=function(C,Y,ne=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,k=Y,n.width=Math.floor(C*q),n.height=Math.floor(Y*q),ne===!0&&(n.style.width=C+"px",n.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(W*q,k*q).floor()},this.setDrawingBufferSize=function(C,Y,ne){W=C,k=Y,q=ne,n.width=Math.floor(C*ne),n.height=Math.floor(Y*ne),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(M)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,Y,ne,ie){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,Y,ne,ie),Pe.viewport(M.copy(K).multiplyScalar(q).floor())},this.getScissor=function(C){return C.copy(re)},this.setScissor=function(C,Y,ne,ie){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,Y,ne,ie),Pe.scissor(I.copy(re).multiplyScalar(q).floor())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){Pe.setScissorTest(se=C)},this.setOpaqueSort=function(C){z=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(C=!0,Y=!0,ne=!0){let ie=0;if(C){let Q=!1;if(b!==null){const ve=b.texture.format;Q=ve===J0||ve===Q0||ve===Z0}if(Q){const ve=b.texture.type,we=ve===Pr||ve===gr||ve===sd||ve===Jr||ve===$0||ve===K0,Ne=pt.getClearColor(),Ve=pt.getClearAlpha(),Ke=Ne.r,$e=Ne.g,Ye=Ne.b;we?(g[0]=Ke,g[1]=$e,g[2]=Ye,g[3]=Ve,ee.clearBufferuiv(ee.COLOR,0,g)):(S[0]=Ke,S[1]=$e,S[2]=Ye,S[3]=Ve,ee.clearBufferiv(ee.COLOR,0,S))}else ie|=ee.COLOR_BUFFER_BIT}Y&&(ie|=ee.DEPTH_BUFFER_BIT),ne&&(ie|=ee.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",pe,!1),n.removeEventListener("webglcontextrestored",B,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),Re.dispose(),ze.dispose(),Ze.dispose(),A.dispose(),te.dispose(),le.dispose(),Je.dispose(),ft.dispose(),Le.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",jt),Xe.removeEventListener("sessionend",_t),Ee&&(Ee.dispose(),Ee=null),Ht.stop()};function pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=Mt.autoReset,Y=fe.enabled,ne=fe.autoUpdate,ie=fe.needsUpdate,Q=fe.type;Et(),Mt.autoReset=C,fe.enabled=Y,fe.autoUpdate=ne,fe.needsUpdate=ie,fe.type=Q}function Se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ye(C){const Y=C.target;Y.removeEventListener("dispose",ye),He(Y)}function He(C){De(C),Ze.remove(C)}function De(C){const Y=Ze.get(C).programs;Y!==void 0&&(Y.forEach(function(ne){Le.releaseProgram(ne)}),C.isShaderMaterial&&Le.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ne,ie,Q,ve){Y===null&&(Y=Oe);const we=Q.isMesh&&Q.matrixWorld.determinant()<0,Ne=ds(C,Y,ne,ie,Q);Pe.setMaterial(ie,we);let Ve=ne.index,Ke=1;if(ie.wireframe===!0){if(Ve=ce.getWireframeAttribute(ne),Ve===void 0)return;Ke=2}const $e=ne.drawRange,Ye=ne.attributes.position;let ht=$e.start*Ke,pn=($e.start+$e.count)*Ke;ve!==null&&(ht=Math.max(ht,ve.start*Ke),pn=Math.min(pn,(ve.start+ve.count)*Ke)),Ve!==null?(ht=Math.max(ht,0),pn=Math.min(pn,Ve.count)):Ye!=null&&(ht=Math.max(ht,0),pn=Math.min(pn,Ye.count));const Ft=pn-ht;if(Ft<0||Ft===1/0)return;Je.setup(Q,ie,Ne,ne,Ve);let Xt,yt=Be;if(Ve!==null&&(Xt=he.get(Ve),yt=Ie,yt.setIndex(Xt)),Q.isMesh)ie.wireframe===!0?(Pe.setLineWidth(ie.wireframeLinewidth*it()),yt.setMode(ee.LINES)):yt.setMode(ee.TRIANGLES);else if(Q.isLine){let tt=ie.linewidth;tt===void 0&&(tt=1),Pe.setLineWidth(tt*it()),Q.isLineSegments?yt.setMode(ee.LINES):Q.isLineLoop?yt.setMode(ee.LINE_LOOP):yt.setMode(ee.LINE_STRIP)}else Q.isPoints?yt.setMode(ee.POINTS):Q.isSprite&&yt.setMode(ee.TRIANGLES);if(Q.isBatchedMesh)yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)yt.renderInstances(ht,Ft,Q.count);else if(ne.isInstancedBufferGeometry){const tt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ms=Math.min(ne.instanceCount,tt);yt.renderInstances(ht,Ft,ms)}else yt.render(ht,Ft)};function mt(C,Y,ne){C.transparent===!0&&C.side===ii&&C.forceSinglePass===!1?(C.side=kn,C.needsUpdate=!0,Mn(C,Y,ne),C.side=Ur,C.needsUpdate=!0,Mn(C,Y,ne),C.side=ii):Mn(C,Y,ne)}this.compile=function(C,Y,ne=null){ne===null&&(ne=C),_=ze.get(ne),_.init(),y.push(_),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(_.pushLight(Q),Q.castShadow&&_.pushShadow(Q))}),C!==ne&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(_.pushLight(Q),Q.castShadow&&_.pushShadow(Q))}),_.setupLights(x._useLegacyLights);const ie=new Set;return C.traverse(function(Q){const ve=Q.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){const Ne=ve[we];mt(Ne,ne,Q),ie.add(Ne)}else mt(ve,ne,Q),ie.add(ve)}),y.pop(),_=null,ie},this.compileAsync=function(C,Y,ne=null){const ie=this.compile(C,Y,ne);return new Promise(Q=>{function ve(){if(ie.forEach(function(we){Ze.get(we).currentProgram.isReady()&&ie.delete(we)}),ie.size===0){Q(C);return}setTimeout(ve,10)}Ae.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let gt=null;function Nt(C){gt&&gt(C)}function jt(){Ht.stop()}function _t(){Ht.start()}const Ht=new m_;Ht.setAnimationLoop(Nt),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(C){gt=C,Xe.setAnimationLoop(C),C===null?Ht.stop():Ht.start()},Xe.addEventListener("sessionstart",jt),Xe.addEventListener("sessionend",_t),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(Y),Y=Xe.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,Y,b),_=ze.get(C,y.length),_.init(),y.push(_),Ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(Ce),me=this.localClippingEnabled,oe=Qe.init(this.clippingPlanes,me),E=Re.get(C,f.length),E.init(),f.push(E),$n(C,Y,0,x.sortObjects),E.finish(),x.sortObjects===!0&&E.sort(z,j),this.info.render.frame++,oe===!0&&Qe.beginShadows();const ne=_.state.shadowsArray;if(fe.render(ne,C,Y),oe===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),pt.render(E,C),_.setupLights(x._useLegacyLights),Y.isArrayCamera){const ie=Y.cameras;for(let Q=0,ve=ie.length;Q<ve;Q++){const we=ie[Q];Kn(E,C,we,we.viewport)}}else Kn(E,C,Y);b!==null&&(L.updateMultisampleRenderTarget(b),L.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(x,C,Y),Je.resetDefaultState(),V=-1,R=null,y.pop(),y.length>0?_=y[y.length-1]:_=null,f.pop(),f.length>0?E=f[f.length-1]:E=null};function $n(C,Y,ne,ie){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){ie&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ce);const we=le.update(C),Ne=C.material;Ne.visible&&E.push(C,we,Ne,ne,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){const we=le.update(C),Ne=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ke.copy(we.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ne)){const Ve=we.groups;for(let Ke=0,$e=Ve.length;Ke<$e;Ke++){const Ye=Ve[Ke],ht=Ne[Ye.materialIndex];ht&&ht.visible&&E.push(C,we,ht,ne,ke.z,Ye)}}else Ne.visible&&E.push(C,we,Ne,ne,ke.z,null)}}const ve=C.children;for(let we=0,Ne=ve.length;we<Ne;we++)$n(ve[we],Y,ne,ie)}function Kn(C,Y,ne,ie){const Q=C.opaque,ve=C.transmissive,we=C.transparent;_.setupLightsView(ne),oe===!0&&Qe.setGlobalState(x.clippingPlanes,ne),ve.length>0&&Ni(Q,ve,Y,ne),ie&&Pe.viewport(M.copy(ie)),Q.length>0&&Or(Q,Y,ne),ve.length>0&&Or(ve,Y,ne),we.length>0&&Or(we,Y,ne),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Ni(C,Y,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;const ve=qe.isWebGL2;Ee===null&&(Ee=new as(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")?wa:Pr,minFilter:Ea,samples:ve?4:0})),x.getDrawingBufferSize(je),ve?Ee.setSize(je.x,je.y):Ee.setSize(oh(je.x),oh(je.y));const we=x.getRenderTarget();x.setRenderTarget(Ee),x.getClearColor(X),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear();const Ne=x.toneMapping;x.toneMapping=br,Or(C,ne,ie),L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee);let Ve=!1;for(let Ke=0,$e=Y.length;Ke<$e;Ke++){const Ye=Y[Ke],ht=Ye.object,pn=Ye.geometry,Ft=Ye.material,Xt=Ye.group;if(Ft.side===ii&&ht.layers.test(ie.layers)){const yt=Ft.side;Ft.side=kn,Ft.needsUpdate=!0,Dt(ht,ne,ie,pn,Ft,Xt),Ft.side=yt,Ft.needsUpdate=!0,Ve=!0}}Ve===!0&&(L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee)),x.setRenderTarget(we),x.setClearColor(X,O),x.toneMapping=Ne}function Or(C,Y,ne){const ie=Y.isScene===!0?Y.overrideMaterial:null;for(let Q=0,ve=C.length;Q<ve;Q++){const we=C[Q],Ne=we.object,Ve=we.geometry,Ke=ie===null?we.material:ie,$e=we.group;Ne.layers.test(ne.layers)&&Dt(Ne,Y,ne,Ve,Ke,$e)}}function Dt(C,Y,ne,ie,Q,ve){C.onBeforeRender(x,Y,ne,ie,Q,ve),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(x,Y,ne,ie,C,ve),Q.transparent===!0&&Q.side===ii&&Q.forceSinglePass===!1?(Q.side=kn,Q.needsUpdate=!0,x.renderBufferDirect(ne,Y,ie,Q,C,ve),Q.side=Ur,Q.needsUpdate=!0,x.renderBufferDirect(ne,Y,ie,Q,C,ve),Q.side=ii):x.renderBufferDirect(ne,Y,ie,Q,C,ve),C.onAfterRender(x,Y,ne,ie,Q,ve)}function Mn(C,Y,ne){Y.isScene!==!0&&(Y=Oe);const ie=Ze.get(C),Q=_.state.lights,ve=_.state.shadowsArray,we=Q.state.version,Ne=Le.getParameters(C,Q.state,ve,Y,ne),Ve=Le.getProgramCacheKey(Ne);let Ke=ie.programs;ie.environment=C.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(C.isMeshStandardMaterial?te:A).get(C.envMap||ie.environment),Ke===void 0&&(C.addEventListener("dispose",ye),Ke=new Map,ie.programs=Ke);let $e=Ke.get(Ve);if($e!==void 0){if(ie.currentProgram===$e&&ie.lightsStateVersion===we)return Fa(C,Ne),$e}else Ne.uniforms=Le.getUniforms(C),C.onBuild(ne,Ne,x),C.onBeforeCompile(Ne,x),$e=Le.acquireProgram(Ne,Ve),Ke.set(Ve,$e),ie.uniforms=Ne.uniforms;const Ye=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=Qe.uniform),Fa(C,Ne),ie.needsLights=ps(C),ie.lightsStateVersion=we,ie.needsLights&&(Ye.ambientLightColor.value=Q.state.ambient,Ye.lightProbe.value=Q.state.probe,Ye.directionalLights.value=Q.state.directional,Ye.directionalLightShadows.value=Q.state.directionalShadow,Ye.spotLights.value=Q.state.spot,Ye.spotLightShadows.value=Q.state.spotShadow,Ye.rectAreaLights.value=Q.state.rectArea,Ye.ltc_1.value=Q.state.rectAreaLTC1,Ye.ltc_2.value=Q.state.rectAreaLTC2,Ye.pointLights.value=Q.state.point,Ye.pointLightShadows.value=Q.state.pointShadow,Ye.hemisphereLights.value=Q.state.hemi,Ye.directionalShadowMap.value=Q.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ye.spotShadowMap.value=Q.state.spotShadowMap,Ye.spotLightMatrix.value=Q.state.spotLightMatrix,Ye.spotLightMap.value=Q.state.spotLightMap,Ye.pointShadowMap.value=Q.state.pointShadowMap,Ye.pointShadowMatrix.value=Q.state.pointShadowMatrix),ie.currentProgram=$e,ie.uniformsList=null,$e}function hs(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Vl.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Fa(C,Y){const ne=Ze.get(C);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}function ds(C,Y,ne,ie,Q){Y.isScene!==!0&&(Y=Oe),L.resetTextureUnits();const ve=Y.fog,we=ie.isMeshStandardMaterial?Y.environment:null,Ne=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:er,Ve=(ie.isMeshStandardMaterial?te:A).get(ie.envMap||we),Ke=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,$e=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!ne.morphAttributes.position,ht=!!ne.morphAttributes.normal,pn=!!ne.morphAttributes.color;let Ft=br;ie.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ft=x.toneMapping);const Xt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,yt=Xt!==void 0?Xt.length:0,tt=Ze.get(ie),ms=_.state.lights;if(oe===!0&&(me===!0||C!==R)){const En=C===R&&ie.id===V;Qe.setState(ie,C,En)}let wt=!1;ie.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==ms.state.version||tt.outputColorSpace!==Ne||Q.isBatchedMesh&&tt.batching===!1||!Q.isBatchedMesh&&tt.batching===!0||Q.isInstancedMesh&&tt.instancing===!1||!Q.isInstancedMesh&&tt.instancing===!0||Q.isSkinnedMesh&&tt.skinning===!1||!Q.isSkinnedMesh&&tt.skinning===!0||Q.isInstancedMesh&&tt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&tt.instancingColor===!1&&Q.instanceColor!==null||tt.envMap!==Ve||ie.fog===!0&&tt.fog!==ve||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Qe.numPlanes||tt.numIntersection!==Qe.numIntersection)||tt.vertexAlphas!==Ke||tt.vertexTangents!==$e||tt.morphTargets!==Ye||tt.morphNormals!==ht||tt.morphColors!==pn||tt.toneMapping!==Ft||qe.isWebGL2===!0&&tt.morphTargetsCount!==yt)&&(wt=!0):(wt=!0,tt.__version=ie.version);let Fi=tt.currentProgram;wt===!0&&(Fi=Mn(ie,Y,Q));let Oa=!1,nr=!1,gs=!1;const $t=Fi.getUniforms(),Ai=tt.uniforms;if(Pe.useProgram(Fi.program)&&(Oa=!0,nr=!0,gs=!0),ie.id!==V&&(V=ie.id,nr=!0),Oa||R!==C){$t.setValue(ee,"projectionMatrix",C.projectionMatrix),$t.setValue(ee,"viewMatrix",C.matrixWorldInverse);const En=$t.map.cameraPosition;En!==void 0&&En.setValue(ee,ke.setFromMatrixPosition(C.matrixWorld)),qe.logarithmicDepthBuffer&&$t.setValue(ee,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&$t.setValue(ee,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,nr=!0,gs=!0)}if(Q.isSkinnedMesh){$t.setOptional(ee,Q,"bindMatrix"),$t.setOptional(ee,Q,"bindMatrixInverse");const En=Q.skeleton;En&&(qe.floatVertexTextures?(En.boneTexture===null&&En.computeBoneTexture(),$t.setValue(ee,"boneTexture",En.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Q.isBatchedMesh&&($t.setOptional(ee,Q,"batchingTexture"),$t.setValue(ee,"batchingTexture",Q._matricesTexture,L));const en=ne.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0&&qe.isWebGL2===!0)&&et.update(Q,ne,Fi),(nr||tt.receiveShadow!==Q.receiveShadow)&&(tt.receiveShadow=Q.receiveShadow,$t.setValue(ee,"receiveShadow",Q.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Ai.envMap.value=Ve,Ai.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),nr&&($t.setValue(ee,"toneMappingExposure",x.toneMappingExposure),tt.needsLights&&Ro(Ai,gs),ve&&ie.fog===!0&&xe.refreshFogUniforms(Ai,ve),xe.refreshMaterialUniforms(Ai,ie,q,k,Ee),Vl.upload(ee,hs(tt),Ai,L)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Vl.upload(ee,hs(tt),Ai,L),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&$t.setValue(ee,"center",Q.center),$t.setValue(ee,"modelViewMatrix",Q.modelViewMatrix),$t.setValue(ee,"normalMatrix",Q.normalMatrix),$t.setValue(ee,"modelMatrix",Q.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const En=ie.uniformsGroups;for(let vs=0,_s=En.length;vs<_s;vs++)if(qe.isWebGL2){const Co=En[vs];ft.update(Co,Fi),ft.bind(Co,Fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Fi}function Ro(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function ps(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,Y,ne){Ze.get(C.texture).__webglTexture=Y,Ze.get(C.depthTexture).__webglTexture=ne;const ie=Ze.get(C);ie.__hasExternalTextures=!0,ie.__hasExternalTextures&&(ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Y){const ne=Ze.get(C);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,ne=0){b=C,F=Y,P=ne;let ie=!0,Q=null,ve=!1,we=!1;if(C){const Ve=Ze.get(C);Ve.__useDefaultFramebuffer!==void 0?(Pe.bindFramebuffer(ee.FRAMEBUFFER,null),ie=!1):Ve.__webglFramebuffer===void 0?L.setupRenderTarget(C):Ve.__hasExternalTextures&&L.rebindTextures(C,Ze.get(C.texture).__webglTexture,Ze.get(C.depthTexture).__webglTexture);const Ke=C.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(we=!0);const $e=Ze.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[Y])?Q=$e[Y][ne]:Q=$e[Y],ve=!0):qe.isWebGL2&&C.samples>0&&L.useMultisampledRTT(C)===!1?Q=Ze.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?Q=$e[ne]:Q=$e,M.copy(C.viewport),I.copy(C.scissor),G=C.scissorTest}else M.copy(K).multiplyScalar(q).floor(),I.copy(re).multiplyScalar(q).floor(),G=se;if(Pe.bindFramebuffer(ee.FRAMEBUFFER,Q)&&qe.drawBuffers&&ie&&Pe.drawBuffers(C,Q),Pe.viewport(M),Pe.scissor(I),Pe.setScissorTest(G),ve){const Ve=Ze.get(C.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ve.__webglTexture,ne)}else if(we){const Ve=Ze.get(C.texture),Ke=Y||0;ee.framebufferTextureLayer(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,Ve.__webglTexture,ne||0,Ke)}V=-1},this.readRenderTargetPixels=function(C,Y,ne,ie,Q,ve,we){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Ne=Ne[we]),Ne){Pe.bindFramebuffer(ee.FRAMEBUFFER,Ne);try{const Ve=C.texture,Ke=Ve.format,$e=Ve.type;if(Ke!==Si&&be.convert(Ke)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ye=$e===wa&&(Ae.has("EXT_color_buffer_half_float")||qe.isWebGL2&&Ae.has("EXT_color_buffer_float"));if($e!==Pr&&be.convert($e)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_TYPE)&&!($e===vr&&(qe.isWebGL2||Ae.has("OES_texture_float")||Ae.has("WEBGL_color_buffer_float")))&&!Ye){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ie&&ne>=0&&ne<=C.height-Q&&ee.readPixels(Y,ne,ie,Q,be.convert(Ke),be.convert($e),ve)}finally{const Ve=b!==null?Ze.get(b).__webglFramebuffer:null;Pe.bindFramebuffer(ee.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(C,Y,ne=0){const ie=Math.pow(2,-ne),Q=Math.floor(Y.image.width*ie),ve=Math.floor(Y.image.height*ie);L.setTexture2D(Y,0),ee.copyTexSubImage2D(ee.TEXTURE_2D,ne,0,0,C.x,C.y,Q,ve),Pe.unbindTexture()},this.copyTextureToTexture=function(C,Y,ne,ie=0){const Q=Y.image.width,ve=Y.image.height,we=be.convert(ne.format),Ne=be.convert(ne.type);L.setTexture2D(ne,0),ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,ne.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,ne.unpackAlignment),Y.isDataTexture?ee.texSubImage2D(ee.TEXTURE_2D,ie,C.x,C.y,Q,ve,we,Ne,Y.image.data):Y.isCompressedTexture?ee.compressedTexSubImage2D(ee.TEXTURE_2D,ie,C.x,C.y,Y.mipmaps[0].width,Y.mipmaps[0].height,we,Y.mipmaps[0].data):ee.texSubImage2D(ee.TEXTURE_2D,ie,C.x,C.y,we,Ne,Y.image),ie===0&&ne.generateMipmaps&&ee.generateMipmap(ee.TEXTURE_2D),Pe.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,ne,ie,Q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ve=C.max.x-C.min.x+1,we=C.max.y-C.min.y+1,Ne=C.max.z-C.min.z+1,Ve=be.convert(ie.format),Ke=be.convert(ie.type);let $e;if(ie.isData3DTexture)L.setTexture3D(ie,0),$e=ee.TEXTURE_3D;else if(ie.isDataArrayTexture||ie.isCompressedArrayTexture)L.setTexture2DArray(ie,0),$e=ee.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,ie.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,ie.unpackAlignment);const Ye=ee.getParameter(ee.UNPACK_ROW_LENGTH),ht=ee.getParameter(ee.UNPACK_IMAGE_HEIGHT),pn=ee.getParameter(ee.UNPACK_SKIP_PIXELS),Ft=ee.getParameter(ee.UNPACK_SKIP_ROWS),Xt=ee.getParameter(ee.UNPACK_SKIP_IMAGES),yt=ne.isCompressedTexture?ne.mipmaps[Q]:ne.image;ee.pixelStorei(ee.UNPACK_ROW_LENGTH,yt.width),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,yt.height),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,C.min.x),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,C.min.y),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,C.min.z),ne.isDataTexture||ne.isData3DTexture?ee.texSubImage3D($e,Q,Y.x,Y.y,Y.z,ve,we,Ne,Ve,Ke,yt.data):ne.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ee.compressedTexSubImage3D($e,Q,Y.x,Y.y,Y.z,ve,we,Ne,Ve,yt.data)):ee.texSubImage3D($e,Q,Y.x,Y.y,Y.z,ve,we,Ne,Ve,Ke,yt),ee.pixelStorei(ee.UNPACK_ROW_LENGTH,Ye),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,ht),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,pn),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,Ft),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,Xt),Q===0&&ie.generateMipmaps&&ee.generateMipmap($e),Pe.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){F=0,P=0,b=null,Pe.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===od?"display-p3":"srgb",n.unpackColorSpace=xt.workingColorSpace===ku?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===fn?ts:t_}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ts?fn:er}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class vR extends E_{}vR.prototype.isWebGL1Renderer=!0;class cd{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new ot(e),this.near=n,this.far=i}clone(){return new cd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _R extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}}class w_ extends fs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gg=new $,vg=new $,_g=new Wt,Jc=new ad,Rl=new Ua;class yR extends on{constructor(e=new Sn,n=new w_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)gg.fromBufferAttribute(n,r-1),vg.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=gg.distanceTo(vg);e.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(r),Rl.radius+=s,e.ray.intersectsSphere(Rl)===!1)return;_g.copy(r).invert(),Jc.copy(e.ray).applyMatrix4(_g);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,c=new $,h=new $,p=new $,m=new $,g=this.isLineSegments?2:1,S=i.index,_=i.attributes.position;if(S!==null){const f=Math.max(0,o.start),y=Math.min(S.count,o.start+o.count);for(let x=f,T=y-1;x<T;x+=g){const F=S.getX(x),P=S.getX(x+1);if(c.fromBufferAttribute(_,F),h.fromBufferAttribute(_,P),Jc.distanceSqToSegment(c,h,m,p)>u)continue;m.applyMatrix4(this.matrixWorld);const V=e.ray.origin.distanceTo(m);V<e.near||V>e.far||n.push({distance:V,point:p.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const f=Math.max(0,o.start),y=Math.min(_.count,o.start+o.count);for(let x=f,T=y-1;x<T;x+=g){if(c.fromBufferAttribute(_,x),h.fromBufferAttribute(_,x+1),Jc.distanceSqToSegment(c,h,m,p)>u)continue;m.applyMatrix4(this.matrixWorld);const P=e.ray.origin.distanceTo(m);P<e.near||P>e.far||n.push({distance:P,point:p.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}const yg=new $,xg=new $;class xR extends yR{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)yg.fromBufferAttribute(n,r),xg.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+yg.distanceTo(xg);e.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fd extends fs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sg=new Wt,lh=new ad,Cl=new Ua,bl=new $;class T_ extends on{constructor(e=new Sn,n=new fd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;Sg.copy(r).invert(),lh.copy(e.ray).applyMatrix4(Sg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,c=i.index,p=i.attributes.position;if(c!==null){const m=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let S=m,E=g;S<E;S++){const _=c.getX(S);bl.fromBufferAttribute(p,_),Mg(bl,_,u,r,e,n,this)}}else{const m=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let S=m,E=g;S<E;S++)bl.fromBufferAttribute(p,S),Mg(bl,S,u,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Mg(t,e,n,i,r,s,o){const a=lh.distanceSqToPoint(t);if(a<n){const u=new $;lh.closestPointToPoint(t,u),u.applyMatrix4(i);const c=r.ray.origin.distanceTo(u);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:u,index:e,face:null,object:o})}}class Ao extends Sn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:u};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],p=[],m=[],g=[];let S=0;const E=[],_=i/2;let f=0;y(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(m,3)),this.setAttribute("uv",new zt(g,2));function y(){const T=new $,F=new $;let P=0;const b=(n-e)/i;for(let V=0;V<=s;V++){const R=[],M=V/s,I=M*(n-e)+e;for(let G=0;G<=r;G++){const X=G/r,O=X*u+a,W=Math.sin(O),k=Math.cos(O);F.x=I*W,F.y=-M*i+_,F.z=I*k,p.push(F.x,F.y,F.z),T.set(W,b,k).normalize(),m.push(T.x,T.y,T.z),g.push(X,1-M),R.push(S++)}E.push(R)}for(let V=0;V<r;V++)for(let R=0;R<s;R++){const M=E[R][V],I=E[R+1][V],G=E[R+1][V+1],X=E[R][V+1];h.push(M,I,X),h.push(I,G,X),P+=6}c.addGroup(f,P,0),f+=P}function x(T){const F=S,P=new ct,b=new $;let V=0;const R=T===!0?e:n,M=T===!0?1:-1;for(let G=1;G<=r;G++)p.push(0,_*M,0),m.push(0,M,0),g.push(.5,.5),S++;const I=S;for(let G=0;G<=r;G++){const O=G/r*u+a,W=Math.cos(O),k=Math.sin(O);b.x=R*k,b.y=_*M,b.z=R*W,p.push(b.x,b.y,b.z),m.push(0,M,0),P.x=W*.5+.5,P.y=k*.5*M+.5,g.push(P.x,P.y),S++}for(let G=0;G<r;G++){const X=F+G,O=I+G;T===!0?h.push(O,O+1,X):h.push(O+1,O,X),V+=3}c.addGroup(f,V,T===!0?1:2),f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Na extends Ao{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Na(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hd extends Sn{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],u=[],c=[],h=[];let p=e;const m=(n-e)/r,g=new $,S=new ct;for(let E=0;E<=r;E++){for(let _=0;_<=i;_++){const f=s+_/i*o;g.x=p*Math.cos(f),g.y=p*Math.sin(f),u.push(g.x,g.y,g.z),c.push(0,0,1),S.x=(g.x/n+1)/2,S.y=(g.y/n+1)/2,h.push(S.x,S.y)}p+=m}for(let E=0;E<r;E++){const _=E*(i+1);for(let f=0;f<i;f++){const y=f+_,x=y,T=y+i+1,F=y+i+2,P=y+1;a.push(x,T,P),a.push(T,F,P)}}this.setIndex(a),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hd(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dd extends Sn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const u=Math.min(o+a,Math.PI);let c=0;const h=[],p=new $,m=new $,g=[],S=[],E=[],_=[];for(let f=0;f<=i;f++){const y=[],x=f/i;let T=0;f===0&&o===0?T=.5/n:f===i&&u===Math.PI&&(T=-.5/n);for(let F=0;F<=n;F++){const P=F/n;p.x=-e*Math.cos(r+P*s)*Math.sin(o+x*a),p.y=e*Math.cos(o+x*a),p.z=e*Math.sin(r+P*s)*Math.sin(o+x*a),S.push(p.x,p.y,p.z),m.copy(p).normalize(),E.push(m.x,m.y,m.z),_.push(P+T,1-x),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<n;y++){const x=h[f][y+1],T=h[f][y],F=h[f+1][y],P=h[f+1][y+1];(f!==0||o>0)&&g.push(x,T,P),(f!==i-1||u<Math.PI)&&g.push(T,F,P)}this.setIndex(g),this.setAttribute("position",new zt(S,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pd extends Sn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],u=[],c=[],h=new $,p=new $,m=new $;for(let g=0;g<=i;g++)for(let S=0;S<=r;S++){const E=S/r*s,_=g/i*Math.PI*2;p.x=(e+n*Math.cos(_))*Math.cos(E),p.y=(e+n*Math.cos(_))*Math.sin(E),p.z=n*Math.sin(_),a.push(p.x,p.y,p.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),m.subVectors(p,h).normalize(),u.push(m.x,m.y,m.z),c.push(S/r),c.push(g/i)}for(let g=1;g<=i;g++)for(let S=1;S<=r;S++){const E=(r+1)*g+S-1,_=(r+1)*(g-1)+S-1,f=(r+1)*(g-1)+S,y=(r+1)*g+S;o.push(E,_,y),o.push(_,f,y)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class si extends fs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=n_,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class A_ extends on{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}}const ef=new Wt,Eg=new $,wg=new $;class SR{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ld,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Eg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eg),wg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(wg),n.updateMatrixWorld(),ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class MR extends SR{constructor(){super(new g_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ER extends A_{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new MR}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class wR extends A_{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class TR extends xR{constructor(e=10,n=10,i=4473924,r=8947848){i=new ot(i),r=new ot(r);const s=n/2,o=e/n,a=e/2,u=[],c=[];for(let m=0,g=0,S=-a;m<=n;m++,S+=o){u.push(-a,0,S,a,0,S),u.push(S,0,-a,S,0,a);const E=m===s?i:r;E.toArray(c,g),g+=3,E.toArray(c,g),g+=3,E.toArray(c,g),g+=3,E.toArray(c,g),g+=3}const h=new Sn;h.setAttribute("position",new zt(u,3)),h.setAttribute("color",new zt(c,3));const p=new w_({vertexColors:!0,toneMapped:!1});super(h,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:id}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=id);class tf{constructor(e){Fe(this,"mesh");Fe(this,"bodyMesh");Fe(this,"wheelMeshes",[]);this.mesh=new _r;const n=new li(4,2,1.5);let i;switch(e){case"agent":i=new si({color:16739179,shininess:100,emissive:3342336});break;case"math":i=new si({color:4886754,wireframe:!1,transparent:!0,opacity:.7});break;case"truth":i=new Mi({color:65280,wireframe:!0,transparent:!0,opacity:.3});break}this.bodyMesh=new St(n,i),this.mesh.add(this.bodyMesh);const r=new Ao(.4,.4,.3,16),s=new si({color:2236962});[{x:1.2,y:-1.2,z:-.8},{x:1.2,y:1.2,z:-.8},{x:-1.2,y:-1.2,z:-.8},{x:-1.2,y:1.2,z:-.8}].forEach(h=>{const p=new St(r,s);p.rotation.z=Math.PI/2,p.position.set(h.x,h.y,h.z),this.mesh.add(p),this.wheelMeshes.push(p)});const a=new Na(.3,1,8),u=new Mi({color:e==="agent"?16776960:16777215}),c=new St(a,u);c.rotation.z=-Math.PI/2,c.position.set(2.5,0,.5),this.mesh.add(c)}updateState(e){this.mesh.position.set(e.position.x,0,-e.position.y),this.mesh.rotation.y=-e.heading;const n=e.speed*.1%(Math.PI*2);this.wheelMeshes.forEach(i=>{i.rotation.x=n})}getMesh(){return this.mesh}setVisible(e){this.mesh.visible=e}flashRed(){const e=this.bodyMesh.material,n=e.color.clone();e.color.setHex(16711680),e.emissive.setHex(16711680),setTimeout(()=>{e.color.copy(n),e.emissive.setHex(0)},200)}}class AR{constructor(){Fe(this,"mesh");this.mesh=new _r;const e=new Ia(200,20),n=new Mi({color:3355443,side:ii}),i=new St(e,n);i.rotation.x=-Math.PI/2,this.mesh.add(i);const r=new li(200,.1,.2),s=new Mi({color:16777215}),o=new St(r,s);o.position.set(0,.05,0),this.mesh.add(o);const a=new St(r,s);a.position.set(0,.05,-5),this.mesh.add(a);const u=new St(r,s);u.position.set(0,.05,5),this.mesh.add(u);for(let c=-50;c<150;c+=10){const h=new St(new li(4,.1,.15),new Mi({color:16776960}));h.position.set(c,.05,-2.5),this.mesh.add(h);const p=new St(new li(4,.1,.15),new Mi({color:16776960}));p.position.set(c,.05,2.5),this.mesh.add(p)}}getMesh(){return this.mesh}}class RR{constructor(e){Fe(this,"mesh");switch(this.mesh=new _r,e){case"pedestrian":this.createPedestrian();break;case"vehicle":this.createVehicle();break;case"construction":this.createConstruction();break}}createPedestrian(){const e=new Ao(.3,.3,1.5,8),n=new si({color:3447003}),i=new St(e,n);i.position.y=.75,this.mesh.add(i);const r=new dd(.25,8,8),s=new St(r,n);s.position.y=1.7,this.mesh.add(s)}createVehicle(){const e=new li(3,1.8,1.2),n=new si({color:10181046}),i=new St(e,n);i.position.y=.6,this.mesh.add(i);const r=new li(1.5,.8,1.1),s=new si({color:68,transparent:!0,opacity:.6}),o=new St(r,s);o.position.set(0,1.3,0),this.mesh.add(o)}createConstruction(){const e=new Na(.5,1.5,8),n=new si({color:16737792}),i=new St(e,n);i.position.y=.75,this.mesh.add(i);const r=new pd(.4,.05,8,16),s=new Mi({color:16777215}),o=new St(r,s);o.rotation.x=Math.PI/2,o.position.y=.6,this.mesh.add(o)}updatePosition(e,n){this.mesh.position.set(e,0,-n)}getMesh(){return this.mesh}}function cn(t,e,n){if(n)return{data:n,rows:t,cols:e};const i=[];for(let r=0;r<t;r++)i.push(new Array(e).fill(0));return{data:i,rows:t,cols:e}}function yr(t){const e=[];for(let n=0;n<t;n++){const i=[];for(let r=0;r<t;r++)i.push(n===r?1:0);e.push(i)}return{data:e,rows:t,cols:t}}function Ci(t,e){if(t.cols!==e.rows)throw new Error(`Cannot multiply ${t.rows}x${t.cols} with ${e.rows}x${e.cols}`);const n=cn(t.rows,e.cols);for(let i=0;i<t.rows;i++)for(let r=0;r<e.cols;r++){let s=0;for(let o=0;o<t.cols;o++)s+=t.data[i][o]*e.data[o][r];n.data[i][r]=s}return n}function ao(t,e){if(t.rows!==e.rows||t.cols!==e.cols)throw new Error("Matrix dimensions must match");const n=cn(t.rows,t.cols);for(let i=0;i<t.rows;i++)for(let r=0;r<t.cols;r++)n.data[i][r]=t.data[i][r]+e.data[i][r];return n}function Tg(t,e){if(t.rows!==e.rows||t.cols!==e.cols)throw new Error("Matrix dimensions must match");const n=cn(t.rows,t.cols);for(let i=0;i<t.rows;i++)for(let r=0;r<t.cols;r++)n.data[i][r]=t.data[i][r]-e.data[i][r];return n}function nf(t){const e=cn(t.cols,t.rows);for(let n=0;n<t.rows;n++)for(let i=0;i<t.cols;i++)e.data[i][n]=t.data[n][i];return e}function yu(t){if(t.rows!==t.cols)throw new Error("Matrix must be square");const e=t.rows,n=t.data.map((r,s)=>[...r,...Array(e).fill(0).map((o,a)=>s===a?1:0)]);for(let r=0;r<e;r++){let s=r;for(let a=r+1;a<e;a++)Math.abs(n[a][r])>Math.abs(n[s][r])&&(s=a);[n[r],n[s]]=[n[s],n[r]];const o=n[r][r];if(Math.abs(o)<1e-10)throw new Error("Matrix is singular");for(let a=0;a<2*e;a++)n[r][a]/=o;for(let a=0;a<e;a++)if(a!==r){const u=n[a][r];for(let c=0;c<2*e;c++)n[a][c]-=u*n[r][c]}}const i=cn(e,e);for(let r=0;r<e;r++)for(let s=0;s<e;s++)i.data[r][s]=n[r][s+e];return i}function Di(t,e){const n=cn(t.rows,t.cols);for(let i=0;i<t.rows;i++)for(let r=0;r<t.cols;r++)n.data[i][r]=t.data[i][r]*e;return n}function R_(t){if(t.rows!==t.cols)throw new Error("Matrix must be square");let e=0;for(let n=0;n<t.rows;n++)e+=t.data[n][n];return e}function CR(t){return{data:t.data.map(e=>[...e]),rows:t.rows,cols:t.cols}}class md{static computeUncertaintyEllipse(e,n=2){const i=e.data,r=i[0][0],s=i[1][1],o=i[0][1],a=r+s,u=r*s-o*o,c=a/2+Math.sqrt(a*a/4-u),h=a/2-Math.sqrt(a*a/4-u),p=Math.sqrt(Math.abs(c))*n,m=Math.sqrt(Math.abs(h))*n,g=Math.atan2(c-r,o);return{rx:p,ry:m,angle:g}}static propagateDeadReckoning(e,n,i,r){const s=Di(n,i*i),o=ao(e,s),a=Math.sqrt(r.x*r.x+r.y*r.y)*.01,u=Di(yr(2),a*i);return ao(o,u)}static uncertaintyGrowthRate(e){let n=0;return!e.lidar.active&&!e.camera.active&&!e.radar.active?5:(e.lidar.active||(n+=2),e.camera.active||(n+=1),e.radar.active||(n+=.8),n)}static generateUncertaintyCloud(e,n,i){const r=this.computeUncertaintyEllipse(n,2),s=Math.sqrt(R_(n));let o=Math.max(0,1-s/10);return i.lidar.active||(o*=.7),i.camera.active||(o*=.8),i.radar.active||(o*=.9),{center:e,covariance:n,ellipse:r,confidence:o}}static generateParticleCloud(e,n,i=200){const r=[],s=this.choleskyDecomposition(n);for(let o=0;o<i;o++){const a=this.randn(),u=this.randn(),c=s.data[0][0]*a+s.data[0][1]*u,h=s.data[1][0]*a+s.data[1][1]*u;r.push({x:e.x+c,y:e.y+h})}return r}static choleskyDecomposition(e){const n=e.data[0][0],i=e.data[0][1],r=e.data[1][1],s=Math.sqrt(n),o=i/s,a=Math.sqrt(r-o*o);return cn(2,2,[[s,0],[o,a]])}static randn(){const e=Math.random(),n=Math.random();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*n)}static generateBayesianGrid(e,n,i=50,r=.5){const s=[],o=i*r/2,a=yu(n);for(let u=0;u<i;u++){const c=[];for(let h=0;h<i;h++){const p=e.x-o+h*r,m=e.y-o+u*r,g=p-e.x,S=m-e.y,E=g*a.data[0][0]*g+2*g*a.data[0][1]*S+S*a.data[1][1]*S,_=Math.exp(-.5*E);c.push(_)}s.push(c)}return{grid:s,offset:{x:e.x-o,y:e.y-o}}}static mahalanobisDistance(e,n,i){const r=e.x-n.x,s=e.y-n.y,o=yu(i),a=r*o.data[0][0]*r+2*r*o.data[0][1]*s+s*o.data[1][1]*s;return Math.sqrt(a)}static sensorHealthCovariance(e,n){let i=1;return n.lidar.active?i*=1+(1-n.lidar.health)*2:i*=3,n.camera.active?i*=1+(1-n.camera.health)*1.5:i*=2,n.radar.active?i*=1+(1-n.radar.health)*1.2:i*=1.5,Di(e,i)}}class bR{constructor(){Fe(this,"points");Fe(this,"geometry");Fe(this,"material");Fe(this,"maxPoints",5e3);this.geometry=new Sn;const e=new Float32Array(this.maxPoints*3),n=new Float32Array(this.maxPoints*3);this.geometry.setAttribute("position",new jn(e,3)),this.geometry.setAttribute("color",new jn(n,3)),this.material=new fd({size:.1,vertexColors:!0,transparent:!0,opacity:.8}),this.points=new T_(this.geometry,this.material)}update(e,n,i){if(!i){this.geometry.setDrawRange(0,0);return}const r=this.geometry.attributes.position.array,s=this.geometry.attributes.color.array;let o=0;e.forEach(u=>{const h=this.getObjectRadius(u.type);for(let p=0;p<50&&!(o>=this.maxPoints);p++){const m=p/50*Math.PI*2,g=h+(Math.random()-.5)*.2,S=u.position.x+Math.cos(m)*g,E=.5+Math.random()*1,_=-u.position.y+Math.sin(m)*g;r[o*3]=S,r[o*3+1]=E,r[o*3+2]=_;const f=this.getObjectColor(u.type);s[o*3]=f.r,s[o*3+1]=f.g,s[o*3+2]=f.b,o++}});const a=200;for(let u=0;u<a&&o<this.maxPoints;u++){const c=n.x+(Math.random()-.5)*40,h=-n.y+(Math.random()-.5)*20,p=0;r[o*3]=c,r[o*3+1]=p,r[o*3+2]=h,s[o*3]=.3,s[o*3+1]=.3,s[o*3+2]=.3,o++}this.geometry.setDrawRange(0,o),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}getObjectRadius(e){switch(e){case"pedestrian":return .5;case"vehicle":return 2;case"construction":return 1;default:return 1}}getObjectColor(e){switch(e){case"pedestrian":return{r:.2,g:.6,b:1};case"vehicle":return{r:1,g:.3,b:.3};case"construction":return{r:1,g:.6,b:0};default:return{r:1,g:1,b:1}}}getMesh(){return this.points}}class PR{constructor(){Fe(this,"mesh");Fe(this,"geometry");Fe(this,"material");this.geometry=new hd(.5,1.5,32),this.material=new Mi({color:16711680,transparent:!0,opacity:.3,side:ii}),this.mesh=new St(this.geometry,this.material),this.mesh.rotation.x=-Math.PI/2,this.mesh.position.y=.1}update(e,n){const i=md.computeUncertaintyEllipse(n,2);this.mesh.position.set(e.x,.1,-e.y),this.mesh.scale.set(i.rx,1,i.ry),this.mesh.rotation.z=i.angle;const r=Math.sqrt(n.data[0][0]+n.data[1][1]);this.material.opacity=Math.min(.6,r*.1)}getMesh(){return this.mesh}setVisible(e){this.mesh.visible=e}}class LR{constructor(){Fe(this,"points");Fe(this,"geometry");Fe(this,"material");Fe(this,"numParticles",500);this.geometry=new Sn;const e=new Float32Array(this.numParticles*3);this.geometry.setAttribute("position",new jn(e,3)),this.material=new fd({color:16739179,size:.08,transparent:!0,opacity:.4,blending:Zf}),this.points=new T_(this.geometry,this.material)}update(e,n){const i=md.generateParticleCloud(e,n,this.numParticles),r=this.geometry.attributes.position.array;i.forEach((s,o)=>{r[o*3]=s.x,r[o*3+1]=.2+Math.random()*.5,r[o*3+2]=-s.y}),this.geometry.attributes.position.needsUpdate=!0}getMesh(){return this.points}setVisible(e){this.points.visible=e}}class DR{constructor(){Fe(this,"mesh");Fe(this,"canvas");Fe(this,"ctx");Fe(this,"texture");this.canvas=document.createElement("canvas"),this.canvas.width=256,this.canvas.height=256,this.ctx=this.canvas.getContext("2d"),this.texture=new zn(this.canvas),this.texture.needsUpdate=!0;const e=new Ia(50,20),n=new Mi({map:this.texture,transparent:!0,opacity:.6,side:ii});this.mesh=new St(e,n),this.mesh.rotation.x=-Math.PI/2,this.mesh.position.y=.05}update(e,n){const i=md.generateBayesianGrid(e,n,50,.5);this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);const r=this.canvas.width/i.grid[0].length,s=this.canvas.height/i.grid.length;for(let o=0;o<i.grid.length;o++)for(let a=0;a<i.grid[o].length;a++){const u=i.grid[o][a],c=Math.min(255,u*255),h=Math.floor(u*255),p=Math.floor(u*u*255),m=0;this.ctx.fillStyle=`rgba(${h}, ${p}, ${m}, ${c/255})`,this.ctx.fillRect(a*r,o*s,r,s)}this.texture.needsUpdate=!0,this.mesh.position.set(e.x,.05,-e.y)}getMesh(){return this.mesh}setVisible(e){this.mesh.visible=e}}class UR{constructor(){Fe(this,"group");Fe(this,"lidarIndicator");Fe(this,"cameraIndicator");Fe(this,"radarIndicator");this.group=new _r;const e=new Ao(.3,.3,.5,16),n=new si({color:65280});this.lidarIndicator=new St(e,n),this.lidarIndicator.position.set(0,2,-3),this.group.add(this.lidarIndicator);const i=new li(.4,.3,.3),r=new si({color:65280});this.cameraIndicator=new St(i,r),this.cameraIndicator.position.set(0,2,0),this.group.add(this.cameraIndicator);const s=new Na(.3,.6,4),o=new si({color:65280});this.radarIndicator=new St(s,o),this.radarIndicator.position.set(0,2,3),this.group.add(this.radarIndicator)}updateStatus(e,n,i){const r=new si({color:65280,emissive:65280,emissiveIntensity:.5}),s=new si({color:16711680,emissive:16711680,emissiveIntensity:.8});this.lidarIndicator.material=e?r:s,this.cameraIndicator.material=n?r:s,this.radarIndicator.material=i?r:s,e||this.pulseIndicator(this.lidarIndicator),n||this.pulseIndicator(this.cameraIndicator),i||this.pulseIndicator(this.radarIndicator)}pulseIndicator(e){const n=Date.now()*.003;e.scale.setScalar(1+Math.sin(n)*.2)}getMesh(){return this.group}}class Ag{constructor(e,n,i){Fe(this,"scene");Fe(this,"camera");Fe(this,"renderer");Fe(this,"agentVehicle");Fe(this,"mathVehicle");Fe(this,"truthVehicle");Fe(this,"road");Fe(this,"objects",new Map);Fe(this,"lidarCloud");Fe(this,"uncertaintyEllipse");Fe(this,"uncertaintyParticles");Fe(this,"uncertaintyHeatmap");Fe(this,"sensorIndicators");Fe(this,"lights",[]);this.scene=new _R,this.scene.background=new ot(1710638),this.scene.fog=new cd(1710638,50,150),this.camera=new ni(60,n/i,.1,500),this.camera.position.set(-15,12,0),this.camera.lookAt(0,0,0),this.renderer=new E_({canvas:e,antialias:!0,alpha:!1}),this.renderer.setSize(n,i),this.renderer.setPixelRatio(window.devicePixelRatio);const r=new wR(16777215,.5);this.scene.add(r),this.lights.push(r);const s=new ER(16777215,.8);s.position.set(10,20,10),this.scene.add(s),this.lights.push(s),this.agentVehicle=new tf("agent"),this.scene.add(this.agentVehicle.getMesh()),this.mathVehicle=new tf("math"),this.scene.add(this.mathVehicle.getMesh()),this.truthVehicle=new tf("truth"),this.scene.add(this.truthVehicle.getMesh()),this.road=new AR,this.scene.add(this.road.getMesh()),this.lidarCloud=new bR,this.scene.add(this.lidarCloud.getMesh()),this.uncertaintyEllipse=new PR,this.scene.add(this.uncertaintyEllipse.getMesh()),this.uncertaintyParticles=new LR,this.scene.add(this.uncertaintyParticles.getMesh()),this.uncertaintyHeatmap=new DR,this.scene.add(this.uncertaintyHeatmap.getMesh()),this.sensorIndicators=new UR,this.scene.add(this.sensorIndicators.getMesh());const o=new TR(200,40,4473924,2236962);this.scene.add(o)}updateSplitScreen(e,n,i,r,s,o,a){this.agentVehicle.updateState(n),this.mathVehicle.updateState(i),this.truthVehicle.updateState(r),e==="left"?(this.agentVehicle.setVisible(!0),this.mathVehicle.setVisible(!1),this.truthVehicle.setVisible(!0),this.uncertaintyEllipse.setVisible(!1),this.uncertaintyParticles.setVisible(!1),this.uncertaintyHeatmap.setVisible(!1),this.lidarCloud.update(s,n.position,o.lidar.active)):(this.agentVehicle.setVisible(!1),this.mathVehicle.setVisible(!0),this.truthVehicle.setVisible(!0),a&&(this.uncertaintyEllipse.setVisible(!0),this.uncertaintyEllipse.update(i.position,a),this.uncertaintyParticles.setVisible(!0),this.uncertaintyParticles.update(i.position,a),this.uncertaintyHeatmap.setVisible(!0),this.uncertaintyHeatmap.update(i.position,a)),this.lidarCloud.update(s,i.position,o.lidar.active)),this.updateObjects(s),this.sensorIndicators.updateStatus(o.lidar.active,o.camera.active,o.radar.active);const u=e==="left"?n:i;this.camera.position.x=u.position.x-15,this.camera.position.z=-u.position.y,this.camera.lookAt(u.position.x,0,-u.position.y)}updateObjects(e){const n=new Set(e.map(i=>i.id));this.objects.forEach((i,r)=>{n.has(r)||(this.scene.remove(i.getMesh()),this.objects.delete(r))}),e.forEach(i=>{let r=this.objects.get(i.id);r||(r=new RR(i.type),this.scene.add(r.getMesh()),this.objects.set(i.id,r)),r.updatePosition(i.position.x,i.position.y)})}render(){this.renderer.render(this.scene,this.camera)}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n)}flashVehicle(e){e==="agent"?this.agentVehicle.flashRed():this.mathVehicle.flashRed()}dispose(){this.renderer.dispose(),this.objects.forEach(e=>{this.scene.remove(e.getMesh())}),this.objects.clear()}}const IR=()=>{const t=Ut(e=>e.sensorStatus);return ae.jsxs("div",{className:"sensor-status",children:[ae.jsx("h3",{style:{marginBottom:"10px",fontSize:"16px"},children:"Sensors"}),ae.jsxs("div",{className:"sensor-item",children:[ae.jsx("span",{children:"LiDAR"}),ae.jsx("div",{className:`sensor-dot ${t.lidar.active?"active":"inactive"}`})]}),ae.jsxs("div",{className:"sensor-item",children:[ae.jsx("span",{children:"Camera"}),ae.jsx("div",{className:`sensor-dot ${t.camera.active?"active":"inactive"}`})]}),ae.jsxs("div",{className:"sensor-item",children:[ae.jsx("span",{children:"Radar"}),ae.jsx("div",{className:`sensor-dot ${t.radar.active?"active":"inactive"}`})]})]})},NR=()=>{const t=Ut(i=>i.agentEmotion),e=Ut(i=>i.agentDecisionText),n=()=>{switch(t.type){case"confident":return"😎";case"nervous":return"😰";case"panicking":return"😱";case"crashed":return"💥";case"confused":return"😵";default:return"🤖"}};return ae.jsxs("div",{className:"agent-emotion",children:[ae.jsx("div",{className:"emotion-avatar",children:n()}),ae.jsx("div",{className:"emotion-text",children:e})]})},FR=()=>{const t=Ut(s=>s.mathVehicleState),e=Ut(s=>s.mathUncertainty),n=Ut(s=>s.sensorStatus),i=[n.lidar.active,n.camera.active,n.radar.active].filter(Boolean).length,r=Math.max(0,Math.min(1,1-e/10));return ae.jsxs("div",{className:"math-stats",children:[ae.jsx("h3",{style:{marginBottom:"15px",fontSize:"16px",color:"#4a90e2"},children:"Probabilistic State"}),ae.jsxs("div",{className:"stat-row",children:[ae.jsx("span",{className:"stat-label",children:"Position:"}),ae.jsxs("span",{className:"stat-value",children:["(",t.position.x.toFixed(1),", ",t.position.y.toFixed(1),")"]})]}),ae.jsxs("div",{className:"stat-row",children:[ae.jsx("span",{className:"stat-label",children:"Speed:"}),ae.jsxs("span",{className:"stat-value",children:[t.speed.toFixed(1)," m/s"]})]}),ae.jsxs("div",{className:"stat-row",children:[ae.jsx("span",{className:"stat-label",children:"Heading:"}),ae.jsxs("span",{className:"stat-value",children:[(t.heading*180/Math.PI).toFixed(1),"°"]})]}),ae.jsxs("div",{className:"stat-row",children:[ae.jsx("span",{className:"stat-label",children:"Uncertainty:"}),ae.jsxs("span",{className:"stat-value",children:[e.toFixed(2)," σ"]})]}),ae.jsxs("div",{className:"stat-row",children:[ae.jsx("span",{className:"stat-label",children:"Active Sensors:"}),ae.jsxs("span",{className:"stat-value",children:[i,"/3"]})]}),ae.jsxs("div",{style:{marginTop:"15px"},children:[ae.jsxs("div",{style:{fontSize:"11px",color:"#888",marginBottom:"5px"},children:["Confidence: ",(r*100).toFixed(0),"%"]}),ae.jsx("div",{className:"confidence-bar",children:ae.jsx("div",{className:"confidence-fill",style:{width:`${r*100}%`}})})]})]})},OR=()=>{const t=Ut(i=>i.agentCrashes),e=Ut(i=>i.mathCrashes),n=Ut(i=>i.scenarioTime);return ae.jsxs("div",{className:"score-display",children:[ae.jsxs("span",{className:"crash-count agent",children:["AI Agent: ",t," crashes"]}),ae.jsx("span",{style:{color:"#666"},children:"|"}),ae.jsxs("span",{className:"crash-count math",children:["Math: ",e," crashes"]}),ae.jsxs("span",{style:{color:"#666",marginLeft:"20px"},children:[n.toFixed(1),"s"]})]})},kR=({active:t,onToggle:e})=>ae.jsxs("div",{className:`hand-tracking-indicator ${t?"active":""}`,onClick:e,title:"Toggle hand tracking",children:[ae.jsx("div",{className:`tracking-dot ${t?"active":""}`}),ae.jsx("span",{children:"Hand Tracking"}),ae.jsx("span",{style:{fontSize:"12px",color:"#666"},children:t?"(Fist=LiDAR, Thumbs Down=Camera, Point=Radar)":"(Click to enable)"})]}),zR=({mathCovariance:t})=>{const e=At.useRef(null),n=At.useRef(null),i=At.useRef(null),r=At.useRef(null),s=Ut(h=>h.agentVehicleState),o=Ut(h=>h.mathVehicleState),a=Ut(h=>h.trueVehicleState),u=Ut(h=>h.detectedObjects),c=Ut(h=>h.sensorStatus);return At.useEffect(()=>{if(!e.current||!n.current)return;const h=e.current,p=n.current,m=h.clientWidth,g=h.clientHeight;i.current=new Ag(h,m,g),r.current=new Ag(p,m,g);const S=()=>{i.current&&r.current&&(i.current.updateSplitScreen("left",s,o,a,u,c),r.current.updateSplitScreen("right",s,o,a,u,c,t),i.current.render(),r.current.render()),requestAnimationFrame(S)};S();const E=()=>{var y,x;const _=h.clientWidth,f=h.clientHeight;(y=i.current)==null||y.resize(_,f),(x=r.current)==null||x.resize(_,f)};return window.addEventListener("resize",E),()=>{var _,f;window.removeEventListener("resize",E),(_=i.current)==null||_.dispose(),(f=r.current)==null||f.dispose()}},[]),ae.jsxs("div",{className:"split-container",children:[ae.jsxs("div",{className:"split-pane left",children:[ae.jsx("div",{className:"pane-label agent",children:'"Cute" AI Agent'}),ae.jsx("canvas",{ref:e}),ae.jsx("div",{className:"hud-overlay",children:ae.jsx(NR,{})})]}),ae.jsxs("div",{className:"split-pane right",children:[ae.jsx("div",{className:"pane-label math",children:"Probabilistic Math"}),ae.jsx("canvas",{ref:n}),ae.jsx("div",{className:"hud-overlay",children:ae.jsx(FR,{})})]}),ae.jsx("div",{style:{position:"absolute",top:0,right:0,zIndex:10},children:ae.jsx(IR,{})}),ae.jsx(OR,{})]})};class $o{constructor(e,n=.016){Fe(this,"state");Fe(this,"dt");this.dt=n,this.state={x:cn(5,1,[[e.position.x],[e.position.y],[e.velocity.x],[e.velocity.y],[e.heading]]),P:Di(yr(5),1),Q:cn(5,5,[[.1,0,0,0,0],[0,.1,0,0,0],[0,0,.5,0,0],[0,0,0,.5,0],[0,0,0,0,.05]]),R:cn(3,3,[[.5,0,0],[0,.5,0],[0,0,.1]])}}predict(e){const n=this.state.x.data[0][0],i=this.state.x.data[1][0],r=this.state.x.data[2][0],s=this.state.x.data[3][0],o=this.state.x.data[4][0];let a=0,u=0,c=0;e&&(a=e.acceleration*Math.cos(o),u=e.acceleration*Math.sin(o),c=e.steeringAngle);const h=n+r*this.dt+.5*a*this.dt*this.dt,p=i+s*this.dt+.5*u*this.dt*this.dt,m=r+a*this.dt,g=s+u*this.dt,S=this.normalizeAngle(o+c*this.dt);this.state.x=cn(5,1,[[h],[p],[m],[g],[S]]);const E=cn(5,5,[[1,0,this.dt,0,0],[0,1,0,this.dt,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]),_=Ci(E,this.state.P),f=Ci(_,nf(E));this.state.P=ao(f,this.state.Q)}update(e){const n=this.extractMeasurement(e);if(!n)return;const i=cn(3,5,[[1,0,0,0,0],[0,1,0,0,0],[0,0,0,0,1]]),r=Ci(i,this.state.x),s=Tg(n,r);s.data[2][0]=this.normalizeAngle(s.data[2][0]);const o=Ci(i,this.state.P),a=Ci(o,nf(i)),u=Di(this.state.R,e.uncertainty),c=ao(a,u),h=Ci(this.state.P,nf(i)),p=yu(c),m=Ci(h,p),g=Ci(m,s);this.state.x=ao(this.state.x,g),this.state.x.data[4][0]=this.normalizeAngle(this.state.x.data[4][0]);const S=yr(5),E=Ci(m,i),_=Tg(S,E);this.state.P=Ci(_,this.state.P)}extractMeasurement(e){switch(e.type){case"lidar":if(e.data.position)return cn(3,1,[[e.data.position.x],[e.data.position.y],[e.data.heading||0]]);break;case"camera":if(e.data.estimatedPosition)return cn(3,1,[[e.data.estimatedPosition.x],[e.data.estimatedPosition.y],[e.data.heading||0]]);break;case"radar":if(e.data.position)return cn(3,1,[[e.data.position.x],[e.data.position.y],[e.data.heading||0]]);break}return null}normalizeAngle(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}getState(){const e=this.state.x.data[0][0],n=this.state.x.data[1][0],i=this.state.x.data[2][0],r=this.state.x.data[3][0],s=this.state.x.data[4][0];return{position:{x:e,y:n},velocity:{x:i,y:r},heading:s,speed:Math.sqrt(i*i+r*r)}}getUncertainty(){return CR(this.state.P)}getPositionCovariance(){return cn(2,2,[[this.state.P.data[0][0],this.state.P.data[0][1]],[this.state.P.data[1][0],this.state.P.data[1][1]]])}getUncertaintyMagnitude(){const e=this.getPositionCovariance();return Math.sqrt(R_(e))}}class BR{constructor(e){Fe(this,"mainFilter");Fe(this,"sensorFilters",new Map);this.mainFilter=new $o(e),this.sensorFilters.set("lidar",new $o(e)),this.sensorFilters.set("camera",new $o(e)),this.sensorFilters.set("radar",new $o(e))}fuse(e){if(e.length===0)return this.mainFilter.predict(),this.mainFilter.getState();if(this.mainFilter.predict(),e.forEach(n=>{const i=this.sensorFilters.get(n.type);i&&i.predict()}),e.forEach(n=>{const i=this.sensorFilters.get(n.type);i&&i.update(n),this.mainFilter.update(n)}),e.length>1){const n=e.map(i=>this.sensorFilters.get(i.type)).filter(i=>i!==void 0);if(n.length>1)return this.covarianceIntersection(n)}return this.mainFilter.getState()}covarianceIntersection(e){const n=e.map(()=>1/e.length),i=[],r=[];if(e.forEach((p,m)=>{const g=p.getPositionCovariance();try{const S=yu(g),E=Di(S,n[m]);i.push(E);const _=p.getState();r.push({x:_.position.x*n[m],y:_.position.y*n[m]})}catch{}}),i.length===0)return e[0].getState();let s=i[0];for(let p=1;p<i.length;p++)s=ao(s,i[p]);let o=0,a=0;r.forEach(p=>{o+=p.x,a+=p.y});let u=0,c=0,h=0;return e.forEach(p=>{const m=p.getState();u+=m.velocity.x/e.length,c+=m.velocity.y/e.length,h+=m.heading/e.length}),{position:{x:o,y:a},velocity:{x:u,y:c},heading:h,speed:Math.sqrt(u*u+c*c)}}getState(){return this.mainFilter.getState()}getUncertainty(){return this.mainFilter.getUncertaintyMagnitude()}getCovariance(){return this.mainFilter.getPositionCovariance()}degradedEstimate(e){const n=e.map(s=>this.sensorFilters.get(s)).filter(s=>s!==void 0);if(n.length===0)return this.mainFilter.predict(),{state:this.mainFilter.getState(),confidence:.1};if(n.length===1)return{state:n[0].getState(),confidence:.5};const i=this.covarianceIntersection(n),r=Math.min(.9,n.length/3);return{state:i,confidence:r}}detectObjects(e){const n=[];return e.forEach(i=>{i.type==="lidar"&&i.data.objects&&i.data.objects.forEach(r=>{n.push({id:r.id,position:r.position,velocity:r.velocity||{x:0,y:0},type:r.type,confidence:i.confidence,uncertainty:Di(yr(2),i.uncertainty)})}),i.type==="camera"&&i.data.detections&&i.data.detections.forEach(r=>{n.push({id:r.id,position:r.position,velocity:{x:0,y:0},type:r.type,confidence:i.confidence*r.confidence,uncertainty:Di(yr(2),i.uncertainty*2)})}),i.type==="radar"&&i.data.targets&&i.data.targets.forEach(r=>{n.push({id:r.id,position:r.position,velocity:r.velocity,type:"vehicle",confidence:i.confidence,uncertainty:Di(yr(2),i.uncertainty*1.5)})})}),this.associateObjects(n)}associateObjects(e){if(e.length<=1)return e;const n=[],i=new Set;for(let r=0;r<e.length;r++){if(i.has(r))continue;const s=[e[r]];i.add(r);for(let o=r+1;o<e.length;o++){if(i.has(o))continue;Math.sqrt(Math.pow(e[r].position.x-e[o].position.x,2)+Math.pow(e[r].position.y-e[o].position.y,2))<2&&(s.push(e[o]),i.add(o))}if(s.length===1)n.push(s[0]);else{const o=this.fuseObjectDetections(s);n.push(o)}}return n}fuseObjectDetections(e){let n=0,i=0,r=0,s=0,o=0;e.forEach(u=>{const c=u.confidence;n+=c,i+=u.position.x*c,r+=u.position.y*c,s+=u.velocity.x*c,o+=u.velocity.y*c}),i/=n,r/=n,s/=n,o/=n;const a=[...e].sort((u,c)=>c.confidence-u.confidence);return{id:e[0].id,position:{x:i,y:r},velocity:{x:s,y:o},type:a[0].type,confidence:n/e.length,uncertainty:Di(yr(2),.3)}}}class HR{constructor(){Fe(this,"maxAcceleration",3);Fe(this,"maxDeceleration",8);Fe(this,"maxSteeringAngle",.5);Fe(this,"wheelbase",2.7)}simulate(e,n,i,r){const s={...e},o=n-e.speed;let a;o>0?a=Math.min(o/r,this.maxAcceleration):a=Math.max(o/r,-this.maxDeceleration),s.speed=e.speed+a*r,s.speed=Math.max(0,s.speed);const u=i*this.maxSteeringAngle,c=s.speed/this.wheelbase*Math.tan(u);return s.heading=this.normalizeAngle(e.heading+c*r),s.velocity.x=s.speed*Math.cos(s.heading),s.velocity.y=s.speed*Math.sin(s.heading),s.position.x=e.position.x+s.velocity.x*r,s.position.y=e.position.y+s.velocity.y*r,s}simulateWithNoise(e,n,i,r,s){const o=this.simulate(e,n,i,r),a=(1-s)*.5,u=(1-s)*.1;return o.position.x+=(Math.random()-.5)*a,o.position.y+=(Math.random()-.5)*a,o.heading+=(Math.random()-.5)*u,o.heading=this.normalizeAngle(o.heading),o}checkCollision(e,n,i=1.5){const r=e.position.x-n.position.x,s=e.position.y-n.position.y,o=Math.sqrt(r*r+s*s),a=this.getObjectRadius(n.type),u=i+a;return o<u}getObjectRadius(e){switch(e){case"pedestrian":return .5;case"vehicle":return 2;case"construction":return 1.5;default:return 1}}isInBounds(e,n=10){return Math.abs(e.y)<=n/2}normalizeAngle(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}}class VR{constructor(){Fe(this,"spawnedObjects",new Map);Fe(this,"nextObjectId",0)}updateObstacles(e){const n=[];return this.spawnedObjects.forEach((i,r)=>{i.position.x+=i.velocity.x*e,i.position.y+=i.velocity.y*e,i.position.x<-50||i.position.x>200?this.spawnedObjects.delete(r):n.push(i)}),n}spawnObstacle(e,n,i){const r=`obj_${this.nextObjectId++}`,s={id:r,position:{...e},velocity:{...n},type:i,confidence:1,uncertainty:{data:[[.2,0],[0,.2]],rows:2,cols:2}};return this.spawnedObjects.set(r,s),s}clearAll(){this.spawnedObjects.clear(),this.nextObjectId=0}getAll(){return Array.from(this.spawnedObjects.values())}}class GR{makeDecision(e,n,i){if(i===0)return{targetSpeed:5,steering:(Math.random()-.5)*.5,confidence:.1};if(i<2)return{targetSpeed:10,steering:0,confidence:.4};const r=n.filter(s=>{const o=s.position.x-e.position.x,a=Math.abs(s.position.y-e.position.y);return o>0&&o<15&&a<3});return r.length>0?{targetSpeed:8,steering:r[0].position.y-e.position.y>0?-.3:.3,confidence:.7}:{targetSpeed:15,steering:0,confidence:1}}}class WR{makeDecision(e,n,i){const r=Math.max(.2,1-i/10),s=15,o=i*2;let a=Math.max(5,s-o);const u=n.filter(h=>{const p=h.position.x-e.position.x,m=Math.abs(h.position.y-e.position.y),g=1+i;return p>0&&p<15+g*5&&m<3+g});let c=0;if(u.length>0){const p=u[0].position.y-e.position.y,m=.2*(1+i*.5);c=p>0?-m:m,a=Math.max(5,a*(1-i/5))}return{targetSpeed:a,steering:c,confidence:r}}}var jR={};(function(){var t;function e(l){var d=0;return function(){return d<l.length?{done:!1,value:l[d++]}:{done:!0}}}var n=typeof Object.defineProperties=="function"?Object.defineProperty:function(l,d,v){return l==Array.prototype||l==Object.prototype||(l[d]=v.value),l};function i(l){l=[typeof globalThis=="object"&&globalThis,l,typeof window=="object"&&window,typeof self=="object"&&self,typeof Qs=="object"&&Qs];for(var d=0;d<l.length;++d){var v=l[d];if(v&&v.Math==Math)return v}throw Error("Cannot find global object")}var r=i(this);function s(l,d){if(d)e:{var v=r;l=l.split(".");for(var w=0;w<l.length-1;w++){var D=l[w];if(!(D in v))break e;v=v[D]}l=l[l.length-1],w=v[l],d=d(w),d!=w&&d!=null&&n(v,l,{configurable:!0,writable:!0,value:d})}}s("Symbol",function(l){function d(N){if(this instanceof d)throw new TypeError("Symbol is not a constructor");return new v(w+(N||"")+"_"+D++,N)}function v(N,U){this.h=N,n(this,"description",{configurable:!0,writable:!0,value:U})}if(l)return l;v.prototype.toString=function(){return this.h};var w="jscomp_symbol_"+(1e9*Math.random()>>>0)+"_",D=0;return d}),s("Symbol.iterator",function(l){if(l)return l;l=Symbol("Symbol.iterator");for(var d="Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "),v=0;v<d.length;v++){var w=r[d[v]];typeof w=="function"&&typeof w.prototype[l]!="function"&&n(w.prototype,l,{configurable:!0,writable:!0,value:function(){return o(e(this))}})}return l});function o(l){return l={next:l},l[Symbol.iterator]=function(){return this},l}function a(l){var d=typeof Symbol<"u"&&Symbol.iterator&&l[Symbol.iterator];return d?d.call(l):{next:e(l)}}function u(l){if(!(l instanceof Array)){l=a(l);for(var d,v=[];!(d=l.next()).done;)v.push(d.value);l=v}return l}var c=typeof Object.assign=="function"?Object.assign:function(l,d){for(var v=1;v<arguments.length;v++){var w=arguments[v];if(w)for(var D in w)Object.prototype.hasOwnProperty.call(w,D)&&(l[D]=w[D])}return l};s("Object.assign",function(l){return l||c});var h=typeof Object.create=="function"?Object.create:function(l){function d(){}return d.prototype=l,new d},p;if(typeof Object.setPrototypeOf=="function")p=Object.setPrototypeOf;else{var m;e:{var g={a:!0},S={};try{S.__proto__=g,m=S.a;break e}catch{}m=!1}p=m?function(l,d){if(l.__proto__=d,l.__proto__!==d)throw new TypeError(l+" is not extensible");return l}:null}var E=p;function _(l,d){if(l.prototype=h(d.prototype),l.prototype.constructor=l,E)E(l,d);else for(var v in d)if(v!="prototype")if(Object.defineProperties){var w=Object.getOwnPropertyDescriptor(d,v);w&&Object.defineProperty(l,v,w)}else l[v]=d[v];l.ya=d.prototype}function f(){this.m=!1,this.j=null,this.i=void 0,this.h=1,this.v=this.s=0,this.l=null}function y(l){if(l.m)throw new TypeError("Generator is already running");l.m=!0}f.prototype.u=function(l){this.i=l};function x(l,d){l.l={ma:d,na:!0},l.h=l.s||l.v}f.prototype.return=function(l){this.l={return:l},this.h=this.v};function T(l,d,v){return l.h=v,{value:d}}function F(l){this.h=new f,this.i=l}function P(l,d){y(l.h);var v=l.h.j;return v?b(l,"return"in v?v.return:function(w){return{value:w,done:!0}},d,l.h.return):(l.h.return(d),V(l))}function b(l,d,v,w){try{var D=d.call(l.h.j,v);if(!(D instanceof Object))throw new TypeError("Iterator result "+D+" is not an object");if(!D.done)return l.h.m=!1,D;var N=D.value}catch(U){return l.h.j=null,x(l.h,U),V(l)}return l.h.j=null,w.call(l.h,N),V(l)}function V(l){for(;l.h.h;)try{var d=l.i(l.h);if(d)return l.h.m=!1,{value:d.value,done:!1}}catch(v){l.h.i=void 0,x(l.h,v)}if(l.h.m=!1,l.h.l){if(d=l.h.l,l.h.l=null,d.na)throw d.ma;return{value:d.return,done:!0}}return{value:void 0,done:!0}}function R(l){this.next=function(d){return y(l.h),l.h.j?d=b(l,l.h.j.next,d,l.h.u):(l.h.u(d),d=V(l)),d},this.throw=function(d){return y(l.h),l.h.j?d=b(l,l.h.j.throw,d,l.h.u):(x(l.h,d),d=V(l)),d},this.return=function(d){return P(l,d)},this[Symbol.iterator]=function(){return this}}function M(l){function d(w){return l.next(w)}function v(w){return l.throw(w)}return new Promise(function(w,D){function N(U){U.done?w(U.value):Promise.resolve(U.value).then(d,v).then(N,D)}N(l.next())})}function I(l){return M(new R(new F(l)))}s("Promise",function(l){function d(U){this.i=0,this.j=void 0,this.h=[],this.u=!1;var H=this.l();try{U(H.resolve,H.reject)}catch(Z){H.reject(Z)}}function v(){this.h=null}function w(U){return U instanceof d?U:new d(function(H){H(U)})}if(l)return l;v.prototype.i=function(U){if(this.h==null){this.h=[];var H=this;this.j(function(){H.m()})}this.h.push(U)};var D=r.setTimeout;v.prototype.j=function(U){D(U,0)},v.prototype.m=function(){for(;this.h&&this.h.length;){var U=this.h;this.h=[];for(var H=0;H<U.length;++H){var Z=U[H];U[H]=null;try{Z()}catch(ue){this.l(ue)}}}this.h=null},v.prototype.l=function(U){this.j(function(){throw U})},d.prototype.l=function(){function U(ue){return function(ge){Z||(Z=!0,ue.call(H,ge))}}var H=this,Z=!1;return{resolve:U(this.I),reject:U(this.m)}},d.prototype.I=function(U){if(U===this)this.m(new TypeError("A Promise cannot resolve to itself"));else if(U instanceof d)this.L(U);else{e:switch(typeof U){case"object":var H=U!=null;break e;case"function":H=!0;break e;default:H=!1}H?this.F(U):this.s(U)}},d.prototype.F=function(U){var H=void 0;try{H=U.then}catch(Z){this.m(Z);return}typeof H=="function"?this.M(H,U):this.s(U)},d.prototype.m=function(U){this.v(2,U)},d.prototype.s=function(U){this.v(1,U)},d.prototype.v=function(U,H){if(this.i!=0)throw Error("Cannot settle("+U+", "+H+"): Promise already settled in state"+this.i);this.i=U,this.j=H,this.i===2&&this.K(),this.H()},d.prototype.K=function(){var U=this;D(function(){if(U.D()){var H=r.console;typeof H<"u"&&H.error(U.j)}},1)},d.prototype.D=function(){if(this.u)return!1;var U=r.CustomEvent,H=r.Event,Z=r.dispatchEvent;return typeof Z>"u"?!0:(typeof U=="function"?U=new U("unhandledrejection",{cancelable:!0}):typeof H=="function"?U=new H("unhandledrejection",{cancelable:!0}):(U=r.document.createEvent("CustomEvent"),U.initCustomEvent("unhandledrejection",!1,!0,U)),U.promise=this,U.reason=this.j,Z(U))},d.prototype.H=function(){if(this.h!=null){for(var U=0;U<this.h.length;++U)N.i(this.h[U]);this.h=null}};var N=new v;return d.prototype.L=function(U){var H=this.l();U.T(H.resolve,H.reject)},d.prototype.M=function(U,H){var Z=this.l();try{U.call(H,Z.resolve,Z.reject)}catch(ue){Z.reject(ue)}},d.prototype.then=function(U,H){function Z(Ue,Me){return typeof Ue=="function"?function(We){try{ue(Ue(We))}catch(rt){ge(rt)}}:Me}var ue,ge,Ge=new d(function(Ue,Me){ue=Ue,ge=Me});return this.T(Z(U,ue),Z(H,ge)),Ge},d.prototype.catch=function(U){return this.then(void 0,U)},d.prototype.T=function(U,H){function Z(){switch(ue.i){case 1:U(ue.j);break;case 2:H(ue.j);break;default:throw Error("Unexpected state: "+ue.i)}}var ue=this;this.h==null?N.i(Z):this.h.push(Z),this.u=!0},d.resolve=w,d.reject=function(U){return new d(function(H,Z){Z(U)})},d.race=function(U){return new d(function(H,Z){for(var ue=a(U),ge=ue.next();!ge.done;ge=ue.next())w(ge.value).T(H,Z)})},d.all=function(U){var H=a(U),Z=H.next();return Z.done?w([]):new d(function(ue,ge){function Ge(We){return function(rt){Ue[We]=rt,Me--,Me==0&&ue(Ue)}}var Ue=[],Me=0;do Ue.push(void 0),Me++,w(Z.value).T(Ge(Ue.length-1),ge),Z=H.next();while(!Z.done)})},d});function G(l,d){l instanceof String&&(l+="");var v=0,w=!1,D={next:function(){if(!w&&v<l.length){var N=v++;return{value:d(N,l[N]),done:!1}}return w=!0,{done:!0,value:void 0}}};return D[Symbol.iterator]=function(){return D},D}s("Array.prototype.keys",function(l){return l||function(){return G(this,function(d){return d})}}),s("Array.prototype.fill",function(l){return l||function(d,v,w){var D=this.length||0;for(0>v&&(v=Math.max(0,D+v)),(w==null||w>D)&&(w=D),w=Number(w),0>w&&(w=Math.max(0,D+w)),v=Number(v||0);v<w;v++)this[v]=d;return this}});function X(l){return l||Array.prototype.fill}s("Int8Array.prototype.fill",X),s("Uint8Array.prototype.fill",X),s("Uint8ClampedArray.prototype.fill",X),s("Int16Array.prototype.fill",X),s("Uint16Array.prototype.fill",X),s("Int32Array.prototype.fill",X),s("Uint32Array.prototype.fill",X),s("Float32Array.prototype.fill",X),s("Float64Array.prototype.fill",X),s("Object.is",function(l){return l||function(d,v){return d===v?d!==0||1/d===1/v:d!==d&&v!==v}}),s("Array.prototype.includes",function(l){return l||function(d,v){var w=this;w instanceof String&&(w=String(w));var D=w.length;for(v=v||0,0>v&&(v=Math.max(v+D,0));v<D;v++){var N=w[v];if(N===d||Object.is(N,d))return!0}return!1}}),s("String.prototype.includes",function(l){return l||function(d,v){if(this==null)throw new TypeError("The 'this' value for String.prototype.includes must not be null or undefined");if(d instanceof RegExp)throw new TypeError("First argument to String.prototype.includes must not be a regular expression");return this.indexOf(d,v||0)!==-1}});var O=this||self;function W(l,d){l=l.split(".");var v=O;l[0]in v||typeof v.execScript>"u"||v.execScript("var "+l[0]);for(var w;l.length&&(w=l.shift());)l.length||d===void 0?v[w]&&v[w]!==Object.prototype[w]?v=v[w]:v=v[w]={}:v[w]=d}function k(l){var d;e:{if((d=O.navigator)&&(d=d.userAgent))break e;d=""}return d.indexOf(l)!=-1}var q=Array.prototype.map?function(l,d){return Array.prototype.map.call(l,d,void 0)}:function(l,d){for(var v=l.length,w=Array(v),D=typeof l=="string"?l.split(""):l,N=0;N<v;N++)N in D&&(w[N]=d.call(void 0,D[N],N,l));return w},z={},j=null;function K(l){var d=l.length,v=3*d/4;v%3?v=Math.floor(v):"=.".indexOf(l[d-1])!=-1&&(v="=.".indexOf(l[d-2])!=-1?v-2:v-1);var w=new Uint8Array(v),D=0;return re(l,function(N){w[D++]=N}),D!==v?w.subarray(0,D):w}function re(l,d){function v(Z){for(;w<l.length;){var ue=l.charAt(w++),ge=j[ue];if(ge!=null)return ge;if(!/^[\s\xa0]*$/.test(ue))throw Error("Unknown base64 encoding at char: "+ue)}return Z}se();for(var w=0;;){var D=v(-1),N=v(0),U=v(64),H=v(64);if(H===64&&D===-1)break;d(D<<2|N>>4),U!=64&&(d(N<<4&240|U>>2),H!=64&&d(U<<6&192|H))}}function se(){if(!j){j={};for(var l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),d=["+/=","+/","-_=","-_.","-_"],v=0;5>v;v++){var w=l.concat(d[v].split(""));z[v]=w;for(var D=0;D<w.length;D++){var N=w[D];j[N]===void 0&&(j[N]=D)}}}}var J=typeof Uint8Array<"u",oe=!(k("Trident")||k("MSIE"))&&typeof O.btoa=="function";function me(l){if(!oe){var d;d===void 0&&(d=0),se(),d=z[d];for(var v=Array(Math.floor(l.length/3)),w=d[64]||"",D=0,N=0;D<l.length-2;D+=3){var U=l[D],H=l[D+1],Z=l[D+2],ue=d[U>>2];U=d[(U&3)<<4|H>>4],H=d[(H&15)<<2|Z>>6],Z=d[Z&63],v[N++]=ue+U+H+Z}switch(ue=0,Z=w,l.length-D){case 2:ue=l[D+1],Z=d[(ue&15)<<2]||w;case 1:l=l[D],v[N]=d[l>>2]+d[(l&3)<<4|ue>>4]+Z+w}return v.join("")}for(d="";10240<l.length;)d+=String.fromCharCode.apply(null,l.subarray(0,10240)),l=l.subarray(10240);return d+=String.fromCharCode.apply(null,l),btoa(d)}var Ee=RegExp("[-_.]","g");function Ce(l){switch(l){case"-":return"+";case"_":return"/";case".":return"=";default:return""}}function je(l){if(!oe)return K(l);Ee.test(l)&&(l=l.replace(Ee,Ce)),l=atob(l);for(var d=new Uint8Array(l.length),v=0;v<l.length;v++)d[v]=l.charCodeAt(v);return d}var ke;function Oe(){return ke||(ke=new Uint8Array(0))}var it={},ee=typeof Uint8Array.prototype.slice=="function",lt=0,Ae=0;function qe(l){var d=0>l;l=Math.abs(l);var v=l>>>0;l=Math.floor((l-v)/4294967296),d&&(v=a(Mt(v,l)),d=v.next().value,l=v.next().value,v=d),lt=v>>>0,Ae=l>>>0}var Pe=typeof BigInt=="function";function Mt(l,d){return d=~d,l?l=~l+1:d+=1,[l,d]}function Ze(l,d){this.i=l>>>0,this.h=d>>>0}function L(l){if(!l)return A||(A=new Ze(0,0));if(!/^-?\d+$/.test(l))return null;if(16>l.length)qe(Number(l));else if(Pe)l=BigInt(l),lt=Number(l&BigInt(4294967295))>>>0,Ae=Number(l>>BigInt(32)&BigInt(4294967295));else{var d=+(l[0]==="-");Ae=lt=0;for(var v=l.length,w=d,D=(v-d)%6+d;D<=v;w=D,D+=6)w=Number(l.slice(w,D)),Ae*=1e6,lt=1e6*lt+w,4294967296<=lt&&(Ae+=lt/4294967296|0,lt%=4294967296);d&&(d=a(Mt(lt,Ae)),l=d.next().value,d=d.next().value,lt=l,Ae=d)}return new Ze(lt,Ae)}var A;function te(l,d){return Error("Invalid wire type: "+l+" (at position "+d+")")}function he(){return Error("Failed to read varint, encoding is invalid.")}function ce(l,d){return Error("Tried to read past the end of the data "+d+" > "+l)}function le(){throw Error("Invalid UTF8")}function Le(l,d){return d=String.fromCharCode.apply(null,d),l==null?d:l+d}var xe=void 0,Re,ze=typeof TextDecoder<"u",Qe,fe=typeof TextEncoder<"u",pt;function et(l){if(l!==it)throw Error("illegal external caller")}function Be(l,d){if(et(d),this.V=l,l!=null&&l.length===0)throw Error("ByteString should be constructed with non-empty values")}function Ie(){return pt||(pt=new Be(null,it))}function be(l){et(it);var d=l.V;return d=d==null||J&&d!=null&&d instanceof Uint8Array?d:typeof d=="string"?je(d):null,d==null?d:l.V=d}function Je(l){if(typeof l=="string")return{buffer:je(l),C:!1};if(Array.isArray(l))return{buffer:new Uint8Array(l),C:!1};if(l.constructor===Uint8Array)return{buffer:l,C:!1};if(l.constructor===ArrayBuffer)return{buffer:new Uint8Array(l),C:!1};if(l.constructor===Be)return{buffer:be(l)||Oe(),C:!0};if(l instanceof Uint8Array)return{buffer:new Uint8Array(l.buffer,l.byteOffset,l.byteLength),C:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function ft(l,d){this.i=null,this.m=!1,this.h=this.j=this.l=0,Et(this,l,d)}function Et(l,d,v){v=v===void 0?{}:v,l.S=v.S===void 0?!1:v.S,d&&(d=Je(d),l.i=d.buffer,l.m=d.C,l.l=0,l.j=l.i.length,l.h=l.l)}ft.prototype.reset=function(){this.h=this.l};function Xe(l,d){if(l.h=d,d>l.j)throw ce(l.j,d)}function pe(l){var d=l.i,v=l.h,w=d[v++],D=w&127;if(w&128&&(w=d[v++],D|=(w&127)<<7,w&128&&(w=d[v++],D|=(w&127)<<14,w&128&&(w=d[v++],D|=(w&127)<<21,w&128&&(w=d[v++],D|=w<<28,w&128&&d[v++]&128&&d[v++]&128&&d[v++]&128&&d[v++]&128&&d[v++]&128)))))throw he();return Xe(l,v),D}function B(l,d){if(0>d)throw Error("Tried to read a negative byte length: "+d);var v=l.h,w=v+d;if(w>l.j)throw ce(d,l.j-v);return l.h=w,v}var Se=[];function ye(){this.h=[]}ye.prototype.length=function(){return this.h.length},ye.prototype.end=function(){var l=this.h;return this.h=[],l};function He(l,d,v){for(;0<v||127<d;)l.h.push(d&127|128),d=(d>>>7|v<<25)>>>0,v>>>=7;l.h.push(d)}function De(l,d){for(;127<d;)l.h.push(d&127|128),d>>>=7;l.h.push(d)}function mt(l,d){if(Se.length){var v=Se.pop();Et(v,l,d),l=v}else l=new ft(l,d);this.h=l,this.j=this.h.h,this.i=this.l=-1,this.setOptions(d)}mt.prototype.setOptions=function(l){l=l===void 0?{}:l,this.ca=l.ca===void 0?!1:l.ca},mt.prototype.reset=function(){this.h.reset(),this.j=this.h.h,this.i=this.l=-1};function gt(l){var d=l.h;if(d.h==d.j)return!1;l.j=l.h.h;var v=pe(l.h)>>>0;if(d=v>>>3,v&=7,!(0<=v&&5>=v))throw te(v,l.j);if(1>d)throw Error("Invalid field number: "+d+" (at position "+l.j+")");return l.l=d,l.i=v,!0}function Nt(l){switch(l.i){case 0:if(l.i!=0)Nt(l);else e:{l=l.h;for(var d=l.h,v=d+10,w=l.i;d<v;)if(!(w[d++]&128)){Xe(l,d);break e}throw he()}break;case 1:l=l.h,Xe(l,l.h+8);break;case 2:l.i!=2?Nt(l):(d=pe(l.h)>>>0,l=l.h,Xe(l,l.h+d));break;case 5:l=l.h,Xe(l,l.h+4);break;case 3:d=l.l;do{if(!gt(l))throw Error("Unmatched start-group tag: stream EOF");if(l.i==4){if(l.l!=d)throw Error("Unmatched end-group tag");break}Nt(l)}while(!0);break;default:throw te(l.i,l.j)}}var jt=[];function _t(){this.j=[],this.i=0,this.h=new ye}function Ht(l,d){d.length!==0&&(l.j.push(d),l.i+=d.length)}function $n(l,d){if(d=d.R){Ht(l,l.h.end());for(var v=0;v<d.length;v++)Ht(l,be(d[v])||Oe())}}var Kn=typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():void 0;function Ni(l,d){return Kn?l[Kn]|=d:l.A!==void 0?l.A|=d:(Object.defineProperties(l,{A:{value:d,configurable:!0,writable:!0,enumerable:!1}}),d)}function Or(l,d){Kn?l[Kn]&&(l[Kn]&=~d):l.A!==void 0&&(l.A&=~d)}function Dt(l){var d;return Kn?d=l[Kn]:d=l.A,d??0}function Mn(l,d){Kn?l[Kn]=d:l.A!==void 0?l.A=d:Object.defineProperties(l,{A:{value:d,configurable:!0,writable:!0,enumerable:!1}})}function hs(l){return Ni(l,1),l}function Fa(l,d){Mn(d,(l|0)&-51)}function ds(l,d){Mn(d,(l|18)&-41)}var Ro={};function ps(l){return l!==null&&typeof l=="object"&&!Array.isArray(l)&&l.constructor===Object}var C,Y=[];Mn(Y,23),C=Object.freeze(Y);function ne(l){if(Dt(l.o)&2)throw Error("Cannot mutate an immutable Message")}function ie(l){var d=l.length;(d=d?l[d-1]:void 0)&&ps(d)?d.g=1:(d={},l.push((d.g=1,d)))}function Q(l){var d=l.i+l.G;return l.B||(l.B=l.o[d]={})}function ve(l,d){return d===-1?null:d>=l.i?l.B?l.B[d]:void 0:l.o[d+l.G]}function we(l,d,v,w){ne(l),Ne(l,d,v,w)}function Ne(l,d,v,w){l.j&&(l.j=void 0),d>=l.i||w?Q(l)[d]=v:(l.o[d+l.G]=v,(l=l.B)&&d in l&&delete l[d])}function Ve(l,d,v,w){var D=ve(l,d);Array.isArray(D)||(D=C);var N=Dt(D);if(N&1||hs(D),w)N&2||Ni(D,2),v&1||Object.freeze(D);else{w=!(v&2);var U=N&2;v&1||!U?w&&N&16&&!U&&Or(D,16):(D=hs(Array.prototype.slice.call(D)),Ne(l,d,D))}return D}function Ke(l,d){var v=ve(l,d),w=v==null?v:typeof v=="number"||v==="NaN"||v==="Infinity"||v==="-Infinity"?Number(v):void 0;return w!=null&&w!==v&&Ne(l,d,w),w}function $e(l,d,v,w,D){l.h||(l.h={});var N=l.h[v],U=Ve(l,v,3,D);if(!N){var H=U;N=[];var Z=!!(Dt(l.o)&16);U=!!(Dt(H)&2);var ue=H;!D&&U&&(H=Array.prototype.slice.call(H));for(var ge=U,Ge=0;Ge<H.length;Ge++){var Ue=H[Ge],Me=d,We=!1;if(We=We===void 0?!1:We,Ue=Array.isArray(Ue)?new Me(Ue):We?new Me:void 0,Ue!==void 0){Me=Ue.o;var rt=We=Dt(Me);U&&(rt|=2),Z&&(rt|=16),rt!=We&&Mn(Me,rt),Me=rt,ge=ge||!!(2&Me),N.push(Ue)}}return l.h[v]=N,Z=Dt(H),d=Z|33,d=ge?d&-9:d|8,Z!=d&&(ge=H,Object.isFrozen(ge)&&(ge=Array.prototype.slice.call(ge)),Mn(ge,d),H=ge),ue!==H&&Ne(l,v,H),(D||w&&U)&&Ni(N,2),w&&Object.freeze(N),N}return D||(D=Object.isFrozen(N),w&&!D?Object.freeze(N):!w&&D&&(N=Array.prototype.slice.call(N),l.h[v]=N)),N}function Ye(l,d,v){var w=!!(Dt(l.o)&2);if(d=$e(l,d,v,w,w),l=Ve(l,v,3,w),!(w||Dt(l)&8)){for(w=0;w<d.length;w++){if(v=d[w],Dt(v.o)&2){var D=Ai(v,!1);D.j=v}else D=v;v!==D&&(d[w]=D,l[w]=D.o)}Ni(l,8)}return d}function ht(l,d,v){if(v!=null&&typeof v!="number")throw Error("Value of float/double field must be a number|null|undefined, found "+typeof v+": "+v);we(l,d,v)}function pn(l,d,v,w,D){ne(l);var N=$e(l,v,d,!1,!1);return v=w??new v,l=Ve(l,d,2,!1),D!=null?(N.splice(D,0,v),l.splice(D,0,v.o)):(N.push(v),l.push(v.o)),v.C()&&Or(l,8),v}function Ft(l,d){return l??d}function Xt(l,d,v){return v=v===void 0?0:v,Ft(Ke(l,d),v)}var yt;function tt(l){switch(typeof l){case"number":return isFinite(l)?l:String(l);case"object":if(l)if(Array.isArray(l)){if(Dt(l)&128)return l=Array.prototype.slice.call(l),ie(l),l}else{if(J&&l!=null&&l instanceof Uint8Array)return me(l);if(l instanceof Be){var d=l.V;return d==null?"":typeof d=="string"?d:l.V=me(d)}}}return l}function ms(l,d,v,w){if(l!=null){if(Array.isArray(l))l=wt(l,d,v,w!==void 0);else if(ps(l)){var D={},N;for(N in l)D[N]=ms(l[N],d,v,w);l=D}else l=d(l,w);return l}}function wt(l,d,v,w){var D=Dt(l);w=w?!!(D&16):void 0,l=Array.prototype.slice.call(l);for(var N=0;N<l.length;N++)l[N]=ms(l[N],d,v,w);return v(D,l),l}function Fi(l){return l.ja===Ro?l.toJSON():tt(l)}function Oa(l,d){l&128&&ie(d)}function nr(l,d,v){if(v=v===void 0?ds:v,l!=null){if(J&&l instanceof Uint8Array)return l.length?new Be(new Uint8Array(l),it):Ie();if(Array.isArray(l)){var w=Dt(l);return w&2?l:d&&!(w&32)&&(w&16||w===0)?(Mn(l,w|2),l):(l=wt(l,nr,w&4?ds:v,!0),d=Dt(l),d&4&&d&2&&Object.freeze(l),l)}return l.ja===Ro?$t(l):l}}function gs(l,d,v,w,D,N,U){if(l=l.h&&l.h[v]){if(w=Dt(l),w&2?w=l:(N=q(l,$t),ds(w,N),Object.freeze(N),w=N),ne(d),U=w==null?C:hs([]),w!=null){for(N=!!w.length,l=0;l<w.length;l++){var H=w[l];N=N&&!(Dt(H.o)&2),U[l]=H.o}N=(N?8:0)|1,l=Dt(U),(l&N)!==N&&(Object.isFrozen(U)&&(U=Array.prototype.slice.call(U)),Mn(U,l|N)),d.h||(d.h={}),d.h[v]=w}else d.h&&(d.h[v]=void 0);Ne(d,v,U,D)}else we(d,v,nr(w,N,U),D)}function $t(l){return Dt(l.o)&2||(l=Ai(l,!0),Ni(l.o,2)),l}function Ai(l,d){var v=l.o,w=[];Ni(w,16);var D=l.constructor.h;if(D&&w.push(D),D=l.B,D){w.length=v.length,w.fill(void 0,w.length,v.length);var N={};w[w.length-1]=N}Dt(v)&128&&ie(w),d=d||l.C()?ds:Fa,N=l.constructor,yt=w,w=new N(w),yt=void 0,l.R&&(w.R=l.R.slice()),N=!!(Dt(v)&16);for(var U=D?v.length-1:v.length,H=0;H<U;H++)gs(l,w,H-l.G,v[H],!1,N,d);if(D)for(var Z in D)gs(l,w,+Z,D[Z],!0,N,d);return w}function en(l,d,v){l==null&&(l=yt),yt=void 0;var w=this.constructor.i||0,D=0<w,N=this.constructor.h,U=!1;if(l==null){l=N?[N]:[];var H=48,Z=!0;D&&(w=0,H|=128),Mn(l,H)}else{if(!Array.isArray(l)||N&&N!==l[0])throw Error();var ue=H=Ni(l,0);if((Z=(16&ue)!==0)&&((U=(32&ue)!==0)||(ue|=32)),D){if(128&ue)w=0;else if(0<l.length){var ge=l[l.length-1];if(ps(ge)&&"g"in ge){w=0,ue|=128,delete ge.g;var Ge=!0,Ue;for(Ue in ge){Ge=!1;break}Ge&&l.pop()}}}else if(128&ue)throw Error();H!==ue&&Mn(l,ue)}this.G=(N?0:-1)-w,this.h=void 0,this.o=l;e:{if(N=this.o.length,w=N-1,N&&(N=this.o[w],ps(N))){this.B=N,this.i=w-this.G;break e}d!==void 0&&-1<d?(this.i=Math.max(d,w+1-this.G),this.B=void 0):this.i=Number.MAX_VALUE}if(!D&&this.B&&"g"in this.B)throw Error('Unexpected "g" flag in sparse object of message that is not a group type.');if(v){d=Z&&!U&&!0,D=this.i;var Me;for(Z=0;Z<v.length;Z++)U=v[Z],U<D?(U+=this.G,(w=l[U])?En(w,d):l[U]=C):(Me||(Me=Q(this)),(w=Me[U])?En(w,d):Me[U]=C)}}en.prototype.toJSON=function(){return wt(this.o,Fi,Oa)},en.prototype.C=function(){return!!(Dt(this.o)&2)};function En(l,d){if(Array.isArray(l)){var v=Dt(l),w=1;!d||v&2||(w|=16),(v&w)!==w&&Mn(l,v|w)}}en.prototype.ja=Ro,en.prototype.toString=function(){return this.o.toString()};function vs(l,d,v){if(v){var w={},D;for(D in v){var N=v[D],U=N.qa;U||(w.J=N.wa||N.oa.W,N.ia?(w.aa=yd(N.ia),U=function(H){return function(Z,ue,ge){return H.J(Z,ue,ge,H.aa)}}(w)):N.ka?(w.Z=xd(N.da.P,N.ka),U=function(H){return function(Z,ue,ge){return H.J(Z,ue,ge,H.Z)}}(w)):U=w.J,N.qa=U),U(d,l,N.da),w={J:w.J,aa:w.aa,Z:w.Z}}}$n(d,l)}var _s=Symbol();function Co(l,d,v){return l[_s]||(l[_s]=function(w,D){return d(w,D,v)})}function gd(l){var d=l[_s];if(!d){var v=Vu(l);d=function(w,D){return Sd(w,D,v)},l[_s]=d}return d}function C_(l){var d=l.ia;if(d)return gd(d);if(d=l.va)return Co(l.da.P,d,l.ka)}function b_(l){var d=C_(l),v=l.da,w=l.oa.U;return d?function(D,N){return w(D,N,v,d)}:function(D,N){return w(D,N,v)}}function vd(l,d){var v=l[d];return typeof v=="function"&&v.length===0&&(v=v(),l[d]=v),Array.isArray(v)&&(Po in v||bo in v||0<v.length&&typeof v[0]=="function")?v:void 0}function _d(l,d,v,w,D,N){d.P=l[0];var U=1;if(l.length>U&&typeof l[U]!="number"){var H=l[U++];v(d,H)}for(;U<l.length;){v=l[U++];for(var Z=U+1;Z<l.length&&typeof l[Z]!="number";)Z++;switch(H=l[U++],Z-=U,Z){case 0:w(d,v,H);break;case 1:(Z=vd(l,U))?(U++,D(d,v,H,Z)):w(d,v,H,l[U++]);break;case 2:Z=U++,Z=vd(l,Z),D(d,v,H,Z,l[U++]);break;case 3:N(d,v,H,l[U++],l[U++],l[U++]);break;case 4:N(d,v,H,l[U++],l[U++],l[U++],l[U++]);break;default:throw Error("unexpected number of binary field arguments: "+Z)}}return d}var ka=Symbol();function yd(l){var d=l[ka];if(!d){var v=Hu(l);d=function(w,D){return Md(w,D,v)},l[ka]=d}return d}function xd(l,d){var v=l[ka];return v||(v=function(w,D){return vs(w,D,d)},l[ka]=v),v}var bo=Symbol();function P_(l,d){l.push(d)}function L_(l,d,v){l.push(d,v.W)}function D_(l,d,v,w){var D=yd(w),N=Hu(w).P,U=v.W;l.push(d,function(H,Z,ue){return U(H,Z,ue,N,D)})}function U_(l,d,v,w,D,N){var U=xd(w,N),H=v.W;l.push(d,function(Z,ue,ge){return H(Z,ue,ge,w,U)})}function Hu(l){var d=l[bo];return d||(d=_d(l,l[bo]=[],P_,L_,D_,U_),Po in l&&bo in l&&(l.length=0),d)}var Po=Symbol();function I_(l,d){l[0]=d}function N_(l,d,v,w){var D=v.U;l[d]=w?function(N,U,H){return D(N,U,H,w)}:D}function F_(l,d,v,w,D){var N=v.U,U=gd(w),H=Vu(w).P;l[d]=function(Z,ue,ge){return N(Z,ue,ge,H,U,D)}}function O_(l,d,v,w,D,N,U){var H=v.U,Z=Co(w,D,N);l[d]=function(ue,ge,Ge){return H(ue,ge,Ge,w,Z,U)}}function Vu(l){var d=l[Po];return d||(d=_d(l,l[Po]={},I_,N_,F_,O_),Po in l&&bo in l&&(l.length=0),d)}function Sd(l,d,v){for(;gt(d)&&d.i!=4;){var w=d.l,D=v[w];if(!D){var N=v[0];N&&(N=N[w])&&(D=v[w]=b_(N))}if(!D||!D(d,l,w)){D=d,w=l,N=D.j,Nt(D);var U=D;if(!U.ca){if(D=U.h.h-N,U.h.h=N,U=U.h,D==0)D=Ie();else{if(N=B(U,D),U.S&&U.m)D=U.i.subarray(N,N+D);else{U=U.i;var H=N;D=N+D,D=H===D?Oe():ee?U.slice(H,D):new Uint8Array(U.subarray(H,D))}D=D.length==0?Ie():new Be(D,it)}(N=w.R)?N.push(D):w.R=[D]}}}return l}function Md(l,d,v){for(var w=v.length,D=w%2==1,N=D?1:0;N<w;N+=2)(0,v[N+1])(d,l,v[N]);vs(l,d,D?v[0]:void 0)}function Lo(l,d){return{U:l,W:d}}var fi=Lo(function(l,d,v){if(l.i!==5)return!1;l=l.h;var w=l.i,D=l.h,N=w[D],U=w[D+1],H=w[D+2];return w=w[D+3],Xe(l,l.h+4),U=(N<<0|U<<8|H<<16|w<<24)>>>0,l=2*(U>>31)+1,N=U>>>23&255,U&=8388607,we(d,v,N==255?U?NaN:1/0*l:N==0?l*Math.pow(2,-149)*U:l*Math.pow(2,N-150)*(U+Math.pow(2,23))),!0},function(l,d,v){if(d=Ke(d,v),d!=null){De(l.h,8*v+5),l=l.h;var w=+d;w===0?0<1/w?lt=Ae=0:(Ae=0,lt=2147483648):isNaN(w)?(Ae=0,lt=2147483647):(w=(v=0>w?-2147483648:0)?-w:w,34028234663852886e22<w?(Ae=0,lt=(v|2139095040)>>>0):11754943508222875e-54>w?(w=Math.round(w/Math.pow(2,-149)),Ae=0,lt=(v|w)>>>0):(d=Math.floor(Math.log(w)/Math.LN2),w*=Math.pow(2,-d),w=Math.round(8388608*w),16777216<=w&&++d,Ae=0,lt=(v|d+127<<23|w&8388607)>>>0)),v=lt,l.h.push(v>>>0&255),l.h.push(v>>>8&255),l.h.push(v>>>16&255),l.h.push(v>>>24&255)}}),k_=Lo(function(l,d,v){if(l.i!==0)return!1;var w=l.h,D=0,N=l=0,U=w.i,H=w.h;do{var Z=U[H++];D|=(Z&127)<<N,N+=7}while(32>N&&Z&128);for(32<N&&(l|=(Z&127)>>4),N=3;32>N&&Z&128;N+=7)Z=U[H++],l|=(Z&127)<<N;if(Xe(w,H),128>Z)w=D>>>0,Z=l>>>0,(l=Z&2147483648)&&(w=~w+1>>>0,Z=~Z>>>0,w==0&&(Z=Z+1>>>0)),w=4294967296*Z+(w>>>0);else throw he();return we(d,v,l?-w:w),!0},function(l,d,v){d=ve(d,v),d!=null&&(typeof d=="string"&&L(d),d!=null&&(De(l.h,8*v),typeof d=="number"?(l=l.h,qe(d),He(l,lt,Ae)):(v=L(d),He(l.h,v.i,v.h))))}),z_=Lo(function(l,d,v){return l.i!==0?!1:(we(d,v,pe(l.h)),!0)},function(l,d,v){if(d=ve(d,v),d!=null&&d!=null)if(De(l.h,8*v),l=l.h,v=d,0<=v)De(l,v);else{for(d=0;9>d;d++)l.h.push(v&127|128),v>>=7;l.h.push(1)}}),Ed=Lo(function(l,d,v){if(l.i!==2)return!1;var w=pe(l.h)>>>0;l=l.h;var D=B(l,w);if(l=l.i,ze){var N=l,U;(U=Re)||(U=Re=new TextDecoder("utf-8",{fatal:!0})),l=D+w,N=D===0&&l===N.length?N:N.subarray(D,l);try{var H=U.decode(N)}catch(Ge){if(xe===void 0){try{U.decode(new Uint8Array([128]))}catch{}try{U.decode(new Uint8Array([97])),xe=!0}catch{xe=!1}}throw!xe&&(Re=void 0),Ge}}else{H=D,w=H+w,D=[];for(var Z=null,ue,ge;H<w;)ue=l[H++],128>ue?D.push(ue):224>ue?H>=w?le():(ge=l[H++],194>ue||(ge&192)!==128?(H--,le()):D.push((ue&31)<<6|ge&63)):240>ue?H>=w-1?le():(ge=l[H++],(ge&192)!==128||ue===224&&160>ge||ue===237&&160<=ge||((N=l[H++])&192)!==128?(H--,le()):D.push((ue&15)<<12|(ge&63)<<6|N&63)):244>=ue?H>=w-2?le():(ge=l[H++],(ge&192)!==128||(ue<<28)+(ge-144)>>30||((N=l[H++])&192)!==128||((U=l[H++])&192)!==128?(H--,le()):(ue=(ue&7)<<18|(ge&63)<<12|(N&63)<<6|U&63,ue-=65536,D.push((ue>>10&1023)+55296,(ue&1023)+56320))):le(),8192<=D.length&&(Z=Le(Z,D),D.length=0);H=Le(Z,D)}return we(d,v,H),!0},function(l,d,v){if(d=ve(d,v),d!=null){var w=!1;if(w=w===void 0?!1:w,fe){if(w&&/(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])/.test(d))throw Error("Found an unpaired surrogate");d=(Qe||(Qe=new TextEncoder)).encode(d)}else{for(var D=0,N=new Uint8Array(3*d.length),U=0;U<d.length;U++){var H=d.charCodeAt(U);if(128>H)N[D++]=H;else{if(2048>H)N[D++]=H>>6|192;else{if(55296<=H&&57343>=H){if(56319>=H&&U<d.length){var Z=d.charCodeAt(++U);if(56320<=Z&&57343>=Z){H=1024*(H-55296)+Z-56320+65536,N[D++]=H>>18|240,N[D++]=H>>12&63|128,N[D++]=H>>6&63|128,N[D++]=H&63|128;continue}else U--}if(w)throw Error("Found an unpaired surrogate");H=65533}N[D++]=H>>12|224,N[D++]=H>>6&63|128}N[D++]=H&63|128}}d=D===N.length?N:N.subarray(0,D)}De(l.h,8*v+2),De(l.h,d.length),Ht(l,l.h.end()),Ht(l,d)}}),wd=Lo(function(l,d,v,w,D){if(l.i!==2)return!1;d=pn(d,v,w),v=l.h.j,w=pe(l.h)>>>0;var N=l.h.h+w,U=N-v;if(0>=U&&(l.h.j=N,D(d,l,void 0,void 0,void 0),U=N-l.h.h),U)throw Error("Message parsing ended unexpectedly. Expected to read "+(w+" bytes, instead read "+(w-U)+" bytes, either the data ended unexpectedly or the message misreported its own length"));return l.h.h=N,l.h.j=v,!0},function(l,d,v,w,D){if(d=Ye(d,w,v),d!=null)for(w=0;w<d.length;w++){var N=l;De(N.h,8*v+2);var U=N.h.end();Ht(N,U),U.push(N.i),N=U,D(d[w],l),U=l;var H=N.pop();for(H=U.i+U.h.length()-H;127<H;)N.push(H&127|128),H>>>=7,U.i++;N.push(H),U.i++}});function Gu(l){return function(d,v){e:{if(jt.length){var w=jt.pop();w.setOptions(v),Et(w.h,d,v),d=w}else d=new mt(d,v);try{var D=Vu(l),N=Sd(new D.P,d,D);break e}finally{D=d.h,D.i=null,D.m=!1,D.l=0,D.j=0,D.h=0,D.S=!1,d.l=-1,d.i=-1,100>jt.length&&jt.push(d)}N=void 0}return N}}function Wu(l){return function(){var d=new _t;Md(this,d,Hu(l)),Ht(d,d.h.end());for(var v=new Uint8Array(d.i),w=d.j,D=w.length,N=0,U=0;U<D;U++){var H=w[U];v.set(H,N),N+=H.length}return d.j=[v],v}}function ys(l){en.call(this,l)}_(ys,en);var Td=[ys,1,z_,2,fi,3,Ed,4,Ed];ys.prototype.l=Wu(Td);function ju(l){en.call(this,l,-1,B_)}_(ju,en),ju.prototype.addClassification=function(l,d){return pn(this,1,ys,l,d),this};var B_=[1],Ad=Gu([ju,1,wd,Td]);function xs(l){en.call(this,l)}_(xs,en);var Rd=[xs,1,fi,2,fi,3,fi,4,fi,5,fi];xs.prototype.l=Wu(Rd);function Cd(l){en.call(this,l,-1,H_)}_(Cd,en);var H_=[1],bd=Gu([Cd,1,wd,Rd]);function za(l){en.call(this,l)}_(za,en);var Pd=[za,1,fi,2,fi,3,fi,4,fi,5,fi,6,k_],V_=Gu(Pd);za.prototype.l=Wu(Pd);function Ld(l,d,v){if(v=l.createShader(v===0?l.VERTEX_SHADER:l.FRAGMENT_SHADER),l.shaderSource(v,d),l.compileShader(v),!l.getShaderParameter(v,l.COMPILE_STATUS))throw Error(`Could not compile WebGL shader.

`+l.getShaderInfoLog(v));return v}function Dd(l){return Ye(l,ys,1).map(function(d){var v=ve(d,1);return{index:v??0,score:Xt(d,2),label:ve(d,3)!=null?Ft(ve(d,3),""):void 0,displayName:ve(d,4)!=null?Ft(ve(d,4),""):void 0}})}function Ud(l){return{x:Xt(l,1),y:Xt(l,2),z:Xt(l,3),visibility:Ke(l,4)!=null?Xt(l,4):void 0}}function Id(l){return l.map(function(d){return Ye(bd(d),xs,1).map(Ud)})}function Xu(l,d){this.i=l,this.h=d,this.m=0}function Nd(l,d,v){return G_(l,d),typeof l.h.canvas.transferToImageBitmap=="function"?Promise.resolve(l.h.canvas.transferToImageBitmap()):v?Promise.resolve(l.h.canvas):typeof createImageBitmap=="function"?createImageBitmap(l.h.canvas):(l.j===void 0&&(l.j=document.createElement("canvas")),new Promise(function(w){l.j.height=l.h.canvas.height,l.j.width=l.h.canvas.width,l.j.getContext("2d",{}).drawImage(l.h.canvas,0,0,l.h.canvas.width,l.h.canvas.height),w(l.j)}))}function G_(l,d){var v=l.h;if(l.s===void 0){var w=Ld(v,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,0),D=Ld(v,`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D sampler0;
  void main(){
    gl_FragColor = texture2D(sampler0, vTex);
  }`,1),N=v.createProgram();if(v.attachShader(N,w),v.attachShader(N,D),v.linkProgram(N),!v.getProgramParameter(N,v.LINK_STATUS))throw Error(`Could not compile WebGL program.

`+v.getProgramInfoLog(N));w=l.s=N,v.useProgram(w),D=v.getUniformLocation(w,"sampler0"),l.l={O:v.getAttribLocation(w,"aVertex"),N:v.getAttribLocation(w,"aTex"),xa:D},l.v=v.createBuffer(),v.bindBuffer(v.ARRAY_BUFFER,l.v),v.enableVertexAttribArray(l.l.O),v.vertexAttribPointer(l.l.O,2,v.FLOAT,!1,0,0),v.bufferData(v.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),v.STATIC_DRAW),v.bindBuffer(v.ARRAY_BUFFER,null),l.u=v.createBuffer(),v.bindBuffer(v.ARRAY_BUFFER,l.u),v.enableVertexAttribArray(l.l.N),v.vertexAttribPointer(l.l.N,2,v.FLOAT,!1,0,0),v.bufferData(v.ARRAY_BUFFER,new Float32Array([0,1,0,0,1,0,1,1]),v.STATIC_DRAW),v.bindBuffer(v.ARRAY_BUFFER,null),v.uniform1i(D,0)}w=l.l,v.useProgram(l.s),v.canvas.width=d.width,v.canvas.height=d.height,v.viewport(0,0,d.width,d.height),v.activeTexture(v.TEXTURE0),l.i.bindTexture2d(d.glName),v.enableVertexAttribArray(w.O),v.bindBuffer(v.ARRAY_BUFFER,l.v),v.vertexAttribPointer(w.O,2,v.FLOAT,!1,0,0),v.enableVertexAttribArray(w.N),v.bindBuffer(v.ARRAY_BUFFER,l.u),v.vertexAttribPointer(w.N,2,v.FLOAT,!1,0,0),v.bindFramebuffer(v.DRAW_FRAMEBUFFER?v.DRAW_FRAMEBUFFER:v.FRAMEBUFFER,null),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),v.colorMask(!0,!0,!0,!0),v.drawArrays(v.TRIANGLE_FAN,0,4),v.disableVertexAttribArray(w.O),v.disableVertexAttribArray(w.N),v.bindBuffer(v.ARRAY_BUFFER,null),l.i.bindTexture2d(0)}function W_(l){this.h=l}var j_=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]);function X_(l,d){return d+l}function Fd(l,d){window[l]=d}function Y_(l){var d=document.createElement("script");return d.setAttribute("src",l),d.setAttribute("crossorigin","anonymous"),new Promise(function(v){d.addEventListener("load",function(){v()},!1),d.addEventListener("error",function(){v()},!1),document.body.appendChild(d)})}function q_(){return I(function(l){switch(l.h){case 1:return l.s=2,T(l,WebAssembly.instantiate(j_),4);case 4:l.h=3,l.s=0;break;case 2:return l.s=0,l.l=null,l.return(!1);case 3:return l.return(!0)}})}function Yu(l){if(this.h=l,this.listeners={},this.l={},this.L={},this.s={},this.v={},this.M=this.u=this.ga=!0,this.I=Promise.resolve(),this.fa="",this.D={},this.locateFile=l&&l.locateFile||X_,typeof window=="object")var d=window.location.pathname.toString().substring(0,window.location.pathname.toString().lastIndexOf("/"))+"/";else if(typeof location<"u")d=location.pathname.toString().substring(0,location.pathname.toString().lastIndexOf("/"))+"/";else throw Error("solutions can only be loaded on a web page or in a web worker");if(this.ha=d,l.options){d=a(Object.keys(l.options));for(var v=d.next();!v.done;v=d.next()){v=v.value;var w=l.options[v].default;w!==void 0&&(this.l[v]=typeof w=="function"?w():w)}}}t=Yu.prototype,t.close=function(){return this.j&&this.j.delete(),Promise.resolve()};function $_(l){var d,v,w,D,N,U,H,Z,ue,ge,Ge;return I(function(Ue){switch(Ue.h){case 1:return l.ga?(d=l.h.files===void 0?[]:typeof l.h.files=="function"?l.h.files(l.l):l.h.files,T(Ue,q_(),2)):Ue.return();case 2:if(v=Ue.i,typeof window=="object")return Fd("createMediapipeSolutionsWasm",{locateFile:l.locateFile}),Fd("createMediapipeSolutionsPackedAssets",{locateFile:l.locateFile}),U=d.filter(function(Me){return Me.data!==void 0}),H=d.filter(function(Me){return Me.data===void 0}),Z=Promise.all(U.map(function(Me){var We=Ba(l,Me.url);if(Me.path!==void 0){var rt=Me.path;We=We.then(function(Ct){return l.overrideFile(rt,Ct),Promise.resolve(Ct)})}return We})),ue=Promise.all(H.map(function(Me){return Me.simd===void 0||Me.simd&&v||!Me.simd&&!v?Y_(l.locateFile(Me.url,l.ha)):Promise.resolve()})).then(function(){var Me,We,rt;return I(function(Ct){if(Ct.h==1)return Me=window.createMediapipeSolutionsWasm,We=window.createMediapipeSolutionsPackedAssets,rt=l,T(Ct,Me(We),2);rt.i=Ct.i,Ct.h=0})}),ge=function(){return I(function(Me){return l.h.graph&&l.h.graph.url?Me=T(Me,Ba(l,l.h.graph.url),0):(Me.h=0,Me=void 0),Me})}(),T(Ue,Promise.all([ue,Z,ge]),7);if(typeof importScripts!="function")throw Error("solutions can only be loaded on a web page or in a web worker");return w=d.filter(function(Me){return Me.simd===void 0||Me.simd&&v||!Me.simd&&!v}).map(function(Me){return l.locateFile(Me.url,l.ha)}),importScripts.apply(null,u(w)),D=l,T(Ue,createMediapipeSolutionsWasm(Module),6);case 6:D.i=Ue.i,l.m=new OffscreenCanvas(1,1),l.i.canvas=l.m,N=l.i.GL.createContext(l.m,{antialias:!1,alpha:!1,ua:typeof WebGL2RenderingContext<"u"?2:1}),l.i.GL.makeContextCurrent(N),Ue.h=4;break;case 7:if(l.m=document.createElement("canvas"),Ge=l.m.getContext("webgl2",{}),!Ge&&(Ge=l.m.getContext("webgl",{}),!Ge))return alert("Failed to create WebGL canvas context when passing video frame."),Ue.return();l.K=Ge,l.i.canvas=l.m,l.i.createContext(l.m,!0,!0,{});case 4:l.j=new l.i.SolutionWasm,l.ga=!1,Ue.h=0}})}function K_(l){var d,v,w,D,N,U,H,Z;return I(function(ue){if(ue.h==1){if(l.h.graph&&l.h.graph.url&&l.fa===l.h.graph.url)return ue.return();if(l.u=!0,!l.h.graph||!l.h.graph.url){ue.h=2;return}return l.fa=l.h.graph.url,T(ue,Ba(l,l.h.graph.url),3)}for(ue.h!=2&&(d=ue.i,l.j.loadGraph(d)),v=a(Object.keys(l.D)),w=v.next();!w.done;w=v.next())D=w.value,l.j.overrideFile(D,l.D[D]);if(l.D={},l.h.listeners)for(N=a(l.h.listeners),U=N.next();!U.done;U=N.next())H=U.value,ey(l,H);Z=l.l,l.l={},l.setOptions(Z),ue.h=0})}t.reset=function(){var l=this;return I(function(d){l.j&&(l.j.reset(),l.s={},l.v={}),d.h=0})},t.setOptions=function(l,d){var v=this;if(d=d||this.h.options){for(var w=[],D=[],N={},U=a(Object.keys(l)),H=U.next();!H.done;N={X:N.X,Y:N.Y},H=U.next())if(H=H.value,!(H in this.l&&this.l[H]===l[H])){this.l[H]=l[H];var Z=d[H];Z!==void 0&&(Z.onChange&&(N.X=Z.onChange,N.Y=l[H],w.push(function(ue){return function(){var ge;return I(function(Ge){if(Ge.h==1)return T(Ge,ue.X(ue.Y),2);ge=Ge.i,ge===!0&&(v.u=!0),Ge.h=0})}}(N))),Z.graphOptionXref&&(H=Object.assign({},{calculatorName:"",calculatorIndex:0},Z.graphOptionXref,{valueNumber:Z.type===1?l[H]:0,valueBoolean:Z.type===0?l[H]:!1,valueString:Z.type===2?l[H]:""}),D.push(H)))}(w.length!==0||D.length!==0)&&(this.u=!0,this.H=(this.H===void 0?[]:this.H).concat(D),this.F=(this.F===void 0?[]:this.F).concat(w))}};function Z_(l){var d,v,w,D,N,U,H;return I(function(Z){switch(Z.h){case 1:if(!l.u)return Z.return();if(!l.F){Z.h=2;break}d=a(l.F),v=d.next();case 3:if(v.done){Z.h=5;break}return w=v.value,T(Z,w(),4);case 4:v=d.next(),Z.h=3;break;case 5:l.F=void 0;case 2:if(l.H){for(D=new l.i.GraphOptionChangeRequestList,N=a(l.H),U=N.next();!U.done;U=N.next())H=U.value,D.push_back(H);l.j.changeOptions(D),D.delete(),l.H=void 0}l.u=!1,Z.h=0}})}t.initialize=function(){var l=this;return I(function(d){return d.h==1?T(d,$_(l),2):d.h!=3?T(d,K_(l),3):T(d,Z_(l),0)})};function Ba(l,d){var v,w;return I(function(D){return d in l.L?D.return(l.L[d]):(v=l.locateFile(d,""),w=fetch(v).then(function(N){return N.arrayBuffer()}),l.L[d]=w,D.return(w))})}t.overrideFile=function(l,d){this.j?this.j.overrideFile(l,d):this.D[l]=d},t.clearOverriddenFiles=function(){this.D={},this.j&&this.j.clearOverriddenFiles()},t.send=function(l,d){var v=this,w,D,N,U,H,Z,ue,ge,Ge;return I(function(Ue){switch(Ue.h){case 1:return v.h.inputs?(w=1e3*(d??performance.now()),T(Ue,v.I,2)):Ue.return();case 2:return T(Ue,v.initialize(),3);case 3:for(D=new v.i.PacketDataList,N=a(Object.keys(l)),U=N.next();!U.done;U=N.next())if(H=U.value,Z=v.h.inputs[H]){e:{var Me=l[H];switch(Z.type){case"video":var We=v.s[Z.stream];if(We||(We=new Xu(v.i,v.K),v.s[Z.stream]=We),We.m===0&&(We.m=We.i.createTexture()),typeof HTMLVideoElement<"u"&&Me instanceof HTMLVideoElement)var rt=Me.videoWidth,Ct=Me.videoHeight;else typeof HTMLImageElement<"u"&&Me instanceof HTMLImageElement?(rt=Me.naturalWidth,Ct=Me.naturalHeight):(rt=Me.width,Ct=Me.height);Ct={glName:We.m,width:rt,height:Ct},rt=We.h,rt.canvas.width=Ct.width,rt.canvas.height=Ct.height,rt.activeTexture(rt.TEXTURE0),We.i.bindTexture2d(We.m),rt.texImage2D(rt.TEXTURE_2D,0,rt.RGBA,rt.RGBA,rt.UNSIGNED_BYTE,Me),We.i.bindTexture2d(0),We=Ct;break e;case"detections":for(We=v.s[Z.stream],We||(We=new W_(v.i),v.s[Z.stream]=We),We.data||(We.data=new We.h.DetectionListData),We.data.reset(Me.length),Ct=0;Ct<Me.length;++Ct){rt=Me[Ct];var Tt=We.data,an=Tt.setBoundingBox,Zn=Ct,Pn=rt.la,dt=new za;if(ht(dt,1,Pn.ra),ht(dt,2,Pn.sa),ht(dt,3,Pn.height),ht(dt,4,Pn.width),ht(dt,5,Pn.rotation),we(dt,6,Pn.pa),Pn=dt.l(),an.call(Tt,Zn,Pn),rt.ea)for(Tt=0;Tt<rt.ea.length;++Tt){dt=rt.ea[Tt],an=We.data,Zn=an.addNormalizedLandmark,Pn=Ct,dt=Object.assign({},dt,{visibility:dt.visibility?dt.visibility:0});var ln=new xs;ht(ln,1,dt.x),ht(ln,2,dt.y),ht(ln,3,dt.z),dt.visibility&&ht(ln,4,dt.visibility),dt=ln.l(),Zn.call(an,Pn,dt)}if(rt.ba)for(Tt=0;Tt<rt.ba.length;++Tt)an=We.data,Zn=an.addClassification,Pn=Ct,dt=rt.ba[Tt],ln=new ys,ht(ln,2,dt.score),dt.index&&we(ln,1,dt.index),dt.label&&we(ln,3,dt.label),dt.displayName&&we(ln,4,dt.displayName),dt=ln.l(),Zn.call(an,Pn,dt)}We=We.data;break e;default:We={}}}switch(ue=We,ge=Z.stream,Z.type){case"video":D.pushTexture2d(Object.assign({},ue,{stream:ge,timestamp:w}));break;case"detections":Ge=ue,Ge.stream=ge,Ge.timestamp=w,D.pushDetectionList(Ge);break;default:throw Error("Unknown input config type: '"+Z.type+"'")}}return v.j.send(D),T(Ue,v.I,4);case 4:D.delete(),Ue.h=0}})};function Q_(l,d,v){var w,D,N,U,H,Z,ue,ge,Ge,Ue,Me,We,rt,Ct;return I(function(Tt){switch(Tt.h){case 1:if(!v)return Tt.return(d);for(w={},D=0,N=a(Object.keys(v)),U=N.next();!U.done;U=N.next())H=U.value,Z=v[H],typeof Z!="string"&&Z.type==="texture"&&d[Z.stream]!==void 0&&++D;1<D&&(l.M=!1),ue=a(Object.keys(v)),U=ue.next();case 2:if(U.done){Tt.h=4;break}if(ge=U.value,Ge=v[ge],typeof Ge=="string")return rt=w,Ct=ge,T(Tt,J_(l,ge,d[Ge]),14);if(Ue=d[Ge.stream],Ge.type==="detection_list"){if(Ue){for(var an=Ue.getRectList(),Zn=Ue.getLandmarksList(),Pn=Ue.getClassificationsList(),dt=[],ln=0;ln<an.size();++ln){var ir=V_(an.get(ln)),ty=Xt(ir,1),ny=Xt(ir,2),iy=Xt(ir,3),ry=Xt(ir,4),sy=Xt(ir,5,0),Ha=void 0;Ha=Ha===void 0?0:Ha,ir={la:{ra:ty,sa:ny,height:iy,width:ry,rotation:sy,pa:Ft(ve(ir,6),Ha)},ea:Ye(bd(Zn.get(ln)),xs,1).map(Ud),ba:Dd(Ad(Pn.get(ln)))},dt.push(ir)}an=dt}else an=[];w[ge]=an,Tt.h=7;break}if(Ge.type==="proto_list"){if(Ue){for(an=Array(Ue.size()),Zn=0;Zn<Ue.size();Zn++)an[Zn]=Ue.get(Zn);Ue.delete()}else an=[];w[ge]=an,Tt.h=7;break}if(Ue===void 0){Tt.h=3;break}if(Ge.type==="float_list"){w[ge]=Ue,Tt.h=7;break}if(Ge.type==="proto"){w[ge]=Ue,Tt.h=7;break}if(Ge.type!=="texture")throw Error("Unknown output config type: '"+Ge.type+"'");return Me=l.v[ge],Me||(Me=new Xu(l.i,l.K),l.v[ge]=Me),T(Tt,Nd(Me,Ue,l.M),13);case 13:We=Tt.i,w[ge]=We;case 7:Ge.transform&&w[ge]&&(w[ge]=Ge.transform(w[ge])),Tt.h=3;break;case 14:rt[Ct]=Tt.i;case 3:U=ue.next(),Tt.h=2;break;case 4:return Tt.return(w)}})}function J_(l,d,v){var w;return I(function(D){return typeof v=="number"||v instanceof Uint8Array||v instanceof l.i.Uint8BlobList?D.return(v):v instanceof l.i.Texture2dDataOut?(w=l.v[d],w||(w=new Xu(l.i,l.K),l.v[d]=w),D.return(Nd(w,v,l.M))):D.return(void 0)})}function ey(l,d){for(var v=d.name||"$",w=[].concat(u(d.wants)),D=new l.i.StringList,N=a(d.wants),U=N.next();!U.done;U=N.next())D.push_back(U.value);N=l.i.PacketListener.implement({onResults:function(H){for(var Z={},ue=0;ue<d.wants.length;++ue)Z[w[ue]]=H.get(ue);var ge=l.listeners[v];ge&&(l.I=Q_(l,Z,d.outs).then(function(Ge){Ge=ge(Ge);for(var Ue=0;Ue<d.wants.length;++Ue){var Me=Z[w[Ue]];typeof Me=="object"&&Me.hasOwnProperty&&Me.hasOwnProperty("delete")&&Me.delete()}Ge&&(l.I=Ge)}))}}),l.j.attachMultiListener(D,N),D.delete()}t.onResults=function(l,d){this.listeners[d||"$"]=l},W("Solution",Yu),W("OptionType",{BOOL:0,NUMBER:1,ta:2,0:"BOOL",1:"NUMBER",2:"STRING"});function Od(l){return l===void 0&&(l=0),l===1?"hand_landmark_full.tflite":"hand_landmark_lite.tflite"}function kd(l){var d=this;l=l||{},this.h=new Yu({locateFile:l.locateFile,files:function(v){return[{url:"hands_solution_packed_assets_loader.js"},{simd:!1,url:"hands_solution_wasm_bin.js"},{simd:!0,url:"hands_solution_simd_wasm_bin.js"},{data:!0,url:Od(v.modelComplexity)}]},graph:{url:"hands.binarypb"},inputs:{image:{type:"video",stream:"input_frames_gpu"}},listeners:[{wants:["multi_hand_landmarks","multi_hand_world_landmarks","image_transformed","multi_handedness"],outs:{image:"image_transformed",multiHandLandmarks:{type:"proto_list",stream:"multi_hand_landmarks",transform:Id},multiHandWorldLandmarks:{type:"proto_list",stream:"multi_hand_world_landmarks",transform:Id},multiHandedness:{type:"proto_list",stream:"multi_handedness",transform:function(v){return v.map(function(w){return Dd(Ad(w))[0]})}}}}],options:{useCpuInference:{type:0,graphOptionXref:{calculatorType:"InferenceCalculator",fieldName:"use_cpu_inference"},default:typeof window!="object"||window.navigator===void 0?!1:"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in document},selfieMode:{type:0,graphOptionXref:{calculatorType:"GlScalerCalculator",calculatorIndex:1,fieldName:"flip_horizontal"}},maxNumHands:{type:1,graphOptionXref:{calculatorType:"ConstantSidePacketCalculator",calculatorName:"ConstantSidePacketCalculator",fieldName:"int_value"}},modelComplexity:{type:1,graphOptionXref:{calculatorType:"ConstantSidePacketCalculator",calculatorName:"ConstantSidePacketCalculatorModelComplexity",fieldName:"int_value"},onChange:function(v){var w,D,N;return I(function(U){return U.h==1?(w=Od(v),D="third_party/mediapipe/modules/hand_landmark/"+w,T(U,Ba(d.h,w),2)):(N=U.i,d.h.overrideFile(D,N),U.return(!0))})}},minDetectionConfidence:{type:1,graphOptionXref:{calculatorType:"TensorsToDetectionsCalculator",calculatorName:"handlandmarktrackinggpu__palmdetectiongpu__TensorsToDetectionsCalculator",fieldName:"min_score_thresh"}},minTrackingConfidence:{type:1,graphOptionXref:{calculatorType:"ThresholdingCalculator",calculatorName:"handlandmarktrackinggpu__handlandmarkgpu__ThresholdingCalculator",fieldName:"threshold"}}}})}t=kd.prototype,t.close=function(){return this.h.close(),Promise.resolve()},t.onResults=function(l){this.h.onResults(l)},t.initialize=function(){var l=this;return I(function(d){return T(d,l.h.initialize(),0)})},t.reset=function(){this.h.reset()},t.send=function(l){var d=this;return I(function(v){return T(v,d.h.send(l),0)})},t.setOptions=function(l){this.h.setOptions(l)},W("Hands",kd),W("HAND_CONNECTIONS",[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]]),W("VERSION","0.4.1675469240")}).call(Qs);var XR={};(function(){function t(M){var I=0;return function(){return I<M.length?{done:!1,value:M[I++]}:{done:!0}}}var e=typeof Object.defineProperties=="function"?Object.defineProperty:function(M,I,G){return M==Array.prototype||M==Object.prototype||(M[I]=G.value),M};function n(M){M=[typeof globalThis=="object"&&globalThis,M,typeof window=="object"&&window,typeof self=="object"&&self,typeof Qs=="object"&&Qs];for(var I=0;I<M.length;++I){var G=M[I];if(G&&G.Math==Math)return G}throw Error("Cannot find global object")}var i=n(this);function r(M,I){if(I)e:{var G=i;M=M.split(".");for(var X=0;X<M.length-1;X++){var O=M[X];if(!(O in G))break e;G=G[O]}M=M[M.length-1],X=G[M],I=I(X),I!=X&&I!=null&&e(G,M,{configurable:!0,writable:!0,value:I})}}r("Symbol",function(M){function I(W){if(this instanceof I)throw new TypeError("Symbol is not a constructor");return new G(X+(W||"")+"_"+O++,W)}function G(W,k){this.g=W,e(this,"description",{configurable:!0,writable:!0,value:k})}if(M)return M;G.prototype.toString=function(){return this.g};var X="jscomp_symbol_"+(1e9*Math.random()>>>0)+"_",O=0;return I}),r("Symbol.iterator",function(M){if(M)return M;M=Symbol("Symbol.iterator");for(var I="Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "),G=0;G<I.length;G++){var X=i[I[G]];typeof X=="function"&&typeof X.prototype[M]!="function"&&e(X.prototype,M,{configurable:!0,writable:!0,value:function(){return s(t(this))}})}return M});function s(M){return M={next:M},M[Symbol.iterator]=function(){return this},M}function o(M){var I=typeof Symbol<"u"&&Symbol.iterator&&M[Symbol.iterator];return I?I.call(M):{next:t(M)}}function a(){this.i=!1,this.g=null,this.o=void 0,this.j=1,this.m=0,this.h=null}function u(M){if(M.i)throw new TypeError("Generator is already running");M.i=!0}a.prototype.l=function(M){this.o=M};function c(M,I){M.h={F:I,G:!0},M.j=M.m}a.prototype.return=function(M){this.h={return:M},this.j=this.m};function h(M){this.g=new a,this.h=M}function p(M,I){u(M.g);var G=M.g.g;return G?m(M,"return"in G?G.return:function(X){return{value:X,done:!0}},I,M.g.return):(M.g.return(I),g(M))}function m(M,I,G,X){try{var O=I.call(M.g.g,G);if(!(O instanceof Object))throw new TypeError("Iterator result "+O+" is not an object");if(!O.done)return M.g.i=!1,O;var W=O.value}catch(k){return M.g.g=null,c(M.g,k),g(M)}return M.g.g=null,X.call(M.g,W),g(M)}function g(M){for(;M.g.j;)try{var I=M.h(M.g);if(I)return M.g.i=!1,{value:I.value,done:!1}}catch(G){M.g.o=void 0,c(M.g,G)}if(M.g.i=!1,M.g.h){if(I=M.g.h,M.g.h=null,I.G)throw I.F;return{value:I.return,done:!0}}return{value:void 0,done:!0}}function S(M){this.next=function(I){return u(M.g),M.g.g?I=m(M,M.g.g.next,I,M.g.l):(M.g.l(I),I=g(M)),I},this.throw=function(I){return u(M.g),M.g.g?I=m(M,M.g.g.throw,I,M.g.l):(c(M.g,I),I=g(M)),I},this.return=function(I){return p(M,I)},this[Symbol.iterator]=function(){return this}}function E(M){function I(X){return M.next(X)}function G(X){return M.throw(X)}return new Promise(function(X,O){function W(k){k.done?X(k.value):Promise.resolve(k.value).then(I,G).then(W,O)}W(M.next())})}r("Promise",function(M){function I(k){this.h=0,this.i=void 0,this.g=[],this.o=!1;var q=this.j();try{k(q.resolve,q.reject)}catch(z){q.reject(z)}}function G(){this.g=null}function X(k){return k instanceof I?k:new I(function(q){q(k)})}if(M)return M;G.prototype.h=function(k){if(this.g==null){this.g=[];var q=this;this.i(function(){q.l()})}this.g.push(k)};var O=i.setTimeout;G.prototype.i=function(k){O(k,0)},G.prototype.l=function(){for(;this.g&&this.g.length;){var k=this.g;this.g=[];for(var q=0;q<k.length;++q){var z=k[q];k[q]=null;try{z()}catch(j){this.j(j)}}}this.g=null},G.prototype.j=function(k){this.i(function(){throw k})},I.prototype.j=function(){function k(j){return function(K){z||(z=!0,j.call(q,K))}}var q=this,z=!1;return{resolve:k(this.A),reject:k(this.l)}},I.prototype.A=function(k){if(k===this)this.l(new TypeError("A Promise cannot resolve to itself"));else if(k instanceof I)this.C(k);else{e:switch(typeof k){case"object":var q=k!=null;break e;case"function":q=!0;break e;default:q=!1}q?this.v(k):this.m(k)}},I.prototype.v=function(k){var q=void 0;try{q=k.then}catch(z){this.l(z);return}typeof q=="function"?this.D(q,k):this.m(k)},I.prototype.l=function(k){this.u(2,k)},I.prototype.m=function(k){this.u(1,k)},I.prototype.u=function(k,q){if(this.h!=0)throw Error("Cannot settle("+k+", "+q+"): Promise already settled in state"+this.h);this.h=k,this.i=q,this.h===2&&this.B(),this.H()},I.prototype.B=function(){var k=this;O(function(){if(k.I()){var q=i.console;typeof q<"u"&&q.error(k.i)}},1)},I.prototype.I=function(){if(this.o)return!1;var k=i.CustomEvent,q=i.Event,z=i.dispatchEvent;return typeof z>"u"?!0:(typeof k=="function"?k=new k("unhandledrejection",{cancelable:!0}):typeof q=="function"?k=new q("unhandledrejection",{cancelable:!0}):(k=i.document.createEvent("CustomEvent"),k.initCustomEvent("unhandledrejection",!1,!0,k)),k.promise=this,k.reason=this.i,z(k))},I.prototype.H=function(){if(this.g!=null){for(var k=0;k<this.g.length;++k)W.h(this.g[k]);this.g=null}};var W=new G;return I.prototype.C=function(k){var q=this.j();k.s(q.resolve,q.reject)},I.prototype.D=function(k,q){var z=this.j();try{k.call(q,z.resolve,z.reject)}catch(j){z.reject(j)}},I.prototype.then=function(k,q){function z(se,J){return typeof se=="function"?function(oe){try{j(se(oe))}catch(me){K(me)}}:J}var j,K,re=new I(function(se,J){j=se,K=J});return this.s(z(k,j),z(q,K)),re},I.prototype.catch=function(k){return this.then(void 0,k)},I.prototype.s=function(k,q){function z(){switch(j.h){case 1:k(j.i);break;case 2:q(j.i);break;default:throw Error("Unexpected state: "+j.h)}}var j=this;this.g==null?W.h(z):this.g.push(z),this.o=!0},I.resolve=X,I.reject=function(k){return new I(function(q,z){z(k)})},I.race=function(k){return new I(function(q,z){for(var j=o(k),K=j.next();!K.done;K=j.next())X(K.value).s(q,z)})},I.all=function(k){var q=o(k),z=q.next();return z.done?X([]):new I(function(j,K){function re(oe){return function(me){se[oe]=me,J--,J==0&&j(se)}}var se=[],J=0;do se.push(void 0),J++,X(z.value).s(re(se.length-1),K),z=q.next();while(!z.done)})},I});var _=typeof Object.assign=="function"?Object.assign:function(M,I){for(var G=1;G<arguments.length;G++){var X=arguments[G];if(X)for(var O in X)Object.prototype.hasOwnProperty.call(X,O)&&(M[O]=X[O])}return M};r("Object.assign",function(M){return M||_});var f=this||self,y={facingMode:"user",width:640,height:480};function x(M,I){this.video=M,this.i=0,this.h=Object.assign(Object.assign({},y),I)}x.prototype.stop=function(){var M=this,I,G,X,O;return E(new S(new h(function(W){if(M.g){for(I=M.g.getTracks(),G=o(I),X=G.next();!X.done;X=G.next())O=X.value,O.stop();M.g=void 0}W.j=0})))},x.prototype.start=function(){var M=this,I;return E(new S(new h(function(G){return navigator.mediaDevices&&navigator.mediaDevices.getUserMedia||alert("No navigator.mediaDevices.getUserMedia exists."),I=M.h,G.return(navigator.mediaDevices.getUserMedia({video:{facingMode:I.facingMode,width:I.width,height:I.height}}).then(function(X){F(M,X)}).catch(function(X){var O="Failed to acquire camera feed: "+X;throw console.error(O),alert(O),X}))})))};function T(M){window.requestAnimationFrame(function(){P(M)})}function F(M,I){M.g=I,M.video.srcObject=I,M.video.onloadedmetadata=function(){M.video.play(),T(M)}}function P(M){var I=null;M.video.paused||M.video.currentTime===M.i||(M.i=M.video.currentTime,I=M.h.onFrame()),I?I.then(function(){T(M)}):T(M)}var b=["Camera"],V=f;b[0]in V||typeof V.execScript>"u"||V.execScript("var "+b[0]);for(var R;b.length&&(R=b.shift());)b.length||x===void 0?V[R]&&V[R]!==Object.prototype[R]?V=V[R]:V=V[R]={}:V[R]=x}).call(Qs);class YR{constructor(){Fe(this,"hands",null);Fe(this,"camera",null);Fe(this,"videoElement",null);Fe(this,"onResultCallback");Fe(this,"isInitialized",!1)}async initialize(e,n){this.videoElement=e,this.onResultCallback=n;try{this.hands=new jR.Hands({locateFile:i=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands/${i}`}),this.hands.setOptions({maxNumHands:1,modelComplexity:1,minDetectionConfidence:.5,minTrackingConfidence:.5}),this.hands.onResults(i=>this.processResults(i)),this.camera=new XR.Camera(this.videoElement,{onFrame:async()=>{this.hands&&this.videoElement&&await this.hands.send({image:this.videoElement})},width:320,height:240}),await this.camera.start(),this.isInitialized=!0}catch(i){console.error("Failed to initialize hand tracking:",i),this.isInitialized=!1}}processResults(e){var r,s;if(!e.multiHandLandmarks||e.multiHandLandmarks.length===0){(r=this.onResultCallback)==null||r.call(this,{gesture:"none",confidence:0});return}const n=e.multiHandLandmarks[0],i=this.detectGesture(n);(s=this.onResultCallback)==null||s.call(this,{gesture:i.type,confidence:i.confidence,landmarks:n})}detectGesture(e){const h=this.isFingerExtended(e,4,2,0),p=this.isFingerExtended(e,8,5,0),m=this.isFingerExtended(e,12,9,0),g=this.isFingerExtended(e,16,13,0),S=this.isFingerExtended(e,20,17,0),E=[p,m,g,S].filter(_=>_).length;if(!h&&E===0){const _=e[4].y,f=e[0].y;if(_>f+.1)return{type:"thumbs_down",confidence:.8}}return!h&&E===0?{type:"fist",confidence:.9}:h&&E>=3?{type:"open_palm",confidence:.9}:p&&!m&&!g&&!S?{type:"pointing",confidence:.85}:{type:"none",confidence:0}}isFingerExtended(e,n,i,r){const s=e[n],o=e[i],a=e[r],u=Math.sqrt(Math.pow(s.x-a.x,2)+Math.pow(s.y-a.y,2)),c=Math.sqrt(Math.pow(o.x-a.x,2)+Math.pow(o.y-a.y,2));return u>c*1.2}stop(){this.camera&&this.camera.stop(),this.isInitialized=!1}getIsInitialized(){return this.isInitialized}}function qR(t){switch(t){case"fist":return"lidar";case"thumbs_down":return"camera";case"pointing":return"radar";default:return null}}function $R(){const t=Ut(X=>X.gamePhase),e=Ut(X=>X.currentScenario),n=Ut(X=>X.score),i=Ut(X=>X.sensorStatus),r=Ut(X=>X.handTrackingActive),{startScenario:s,updateTime:o,updateVehicleState:a,triggerSensorFailure:u,recordCrash:c,updateDetectedObjects:h,resetGame:p,toggleHandTracking:m}=Ut(),g=At.useRef(new HR),S=At.useRef(new VR),E=At.useRef(new GR),_=At.useRef(new WR),f=At.useRef(null),y=At.useRef(null),[x,T]=At.useState(yr(2)),F=At.useRef(null),P=At.useRef(null),b=At.useRef("none"),V=At.useRef(0),R=At.useRef(Date.now()),M=At.useRef(0);At.useEffect(()=>{if(t==="playing"&&e){const X={position:{x:0,y:0},velocity:{x:15,y:0},heading:0,speed:15};f.current=new $o(X),y.current=new BR(X),S.current.clearAll(),e.obstacles.forEach(O=>{setTimeout(()=>{S.current.spawnObstacle(O.position,O.velocity,O.type)},O.spawnTime*1e3)})}},[t,e]),At.useEffect(()=>{if(r&&!F.current){const X=document.createElement("video");X.style.display="none",document.body.appendChild(X),P.current=X;const O=new YR;F.current=O,O.initialize(X,W=>{if(W.gesture!=="none"&&W.gesture!==b.current){const k=qR(W.gesture);if(k&&t==="playing"){const q=Date.now();q-V.current>1e3&&(u(k),V.current=q,b.current=W.gesture)}}else W.gesture==="none"&&(b.current="none")})}else!r&&F.current&&(F.current.stop(),F.current=null,P.current&&(document.body.removeChild(P.current),P.current=null))},[r,t,u]),At.useEffect(()=>{if(t!=="playing"||!e)return;const X=()=>{var je;const O=Date.now(),W=Math.min((O-R.current)/1e3,.1);R.current=O,o(W);const k=S.current.updateObstacles(W);h(k);const q=Ut.getState().agentVehicleState,z=Ut.getState().mathVehicleState,j=Ut.getState().trueVehicleState,K=[i.lidar.active,i.camera.active,i.radar.active].filter(Boolean).length,re=E.current.makeDecision(q,k,K),se=((je=y.current)==null?void 0:je.getUncertainty())||0,J=_.current.makeDecision(z,k,se),oe=g.current.simulateWithNoise(q,re.targetSpeed,re.steering,W,re.confidence),me=g.current.simulate(z,J.targetSpeed,J.steering,W),Ee=g.current.simulate(j,15,0,W),Ce=KR(Ee,i);if(f.current&&(f.current.predict({acceleration:(re.targetSpeed-q.speed)/W,steeringAngle:re.steering}),Ce.forEach(ke=>{f.current.update(ke)})),y.current){const ke=y.current.fuse(Ce),Oe=y.current.getCovariance();Object.assign(me,ke),T(Oe),Ut.setState({mathUncertainty:y.current.getUncertainty()})}k.forEach(ke=>{g.current.checkCollision(oe,ke)&&c("agent"),g.current.checkCollision(me,ke)&&c("math")}),a(oe,me,Ee),M.current=requestAnimationFrame(X)};return M.current=requestAnimationFrame(X),()=>{M.current&&cancelAnimationFrame(M.current)}},[t,e,i,o,a,c,h]);const I=X=>{s(X)},G=()=>{p()};return ae.jsxs("div",{className:"app-container",children:[t==="menu"&&ae.jsx(cM,{onSelectScenario:I}),t==="playing"&&ae.jsxs(ae.Fragment,{children:[ae.jsx(zR,{mathCovariance:x}),ae.jsx("div",{style:{position:"absolute",top:"20px",right:"20px",zIndex:20},children:ae.jsx(kR,{active:r,onToggle:m})})]}),t==="finished"&&n&&ae.jsx(fM,{score:n,onRestart:G})]})}function KR(t,e){const n=[];return e.lidar.active&&n.push({type:"lidar",timestamp:Date.now(),data:{position:{...t.position},heading:t.heading},confidence:.95,uncertainty:.3}),e.camera.active&&n.push({type:"camera",timestamp:Date.now(),data:{estimatedPosition:{x:t.position.x+(Math.random()-.5)*1,y:t.position.y+(Math.random()-.5)*1},heading:t.heading+(Math.random()-.5)*.2},confidence:.75,uncertainty:1}),e.radar.active&&n.push({type:"radar",timestamp:Date.now(),data:{position:{x:t.position.x+(Math.random()-.5)*.8,y:t.position.y+(Math.random()-.5)*.8},heading:t.heading},confidence:.85,uncertainty:.7}),n}rf.createRoot(document.getElementById("root")).render(ae.jsx(kg.StrictMode,{children:ae.jsx($R,{})}));
