(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vo="181",Kh=0,gc=1,Yh=2,$l=1,Ka=2,Hn=3,Ln=0,Kt=1,Ht=2,Wn=0,si=1,vt=2,_c=3,vc=4,$h=5,yi=100,Zh=101,Jh=102,Qh=103,ed=104,td=200,nd=201,id=202,sd=203,Ya=204,$a=205,rd=206,ad=207,od=208,cd=209,ld=210,hd=211,dd=212,ud=213,fd=214,Za=0,Ja=1,Qa=2,is=3,eo=4,to=5,no=6,io=7,Zl=0,pd=1,md=2,ri=0,xd=1,gd=2,_d=3,Jl=4,vd=5,yd=6,bd=7,yc="attached",Md="detached",Ql=300,ss=301,rs=302,so=303,ro=304,Zr=306,wi=1e3,Rn=1001,Vr=1002,Vt=1003,eh=1004,Fs=1005,Gt=1006,Fr=1007,Gn=1008,Pn=1009,th=1010,nh=1011,Vs=1012,Wo=1013,Ai=1014,_n=1015,us=1016,Xo=1017,qo=1018,Ws=1020,ih=35902,sh=35899,rh=1021,ah=1022,dn=1023,Xs=1026,qs=1027,jo=1028,Ko=1029,Yo=1030,$o=1031,Zo=1033,kr=33776,Or=33777,Br=33778,zr=33779,ao=35840,oo=35841,co=35842,lo=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,xo=37810,go=37811,_o=37812,vo=37813,yo=37814,bo=37815,Mo=37816,So=37817,To=37818,Eo=37819,wo=37820,Ao=37821,Ro=36492,Co=36494,Lo=36495,Po=36283,Io=36284,Do=36285,No=36286,js=2300,Ks=2301,oa=2302,bc=2400,Mc=2401,Sc=2402,Sd=2500,Td=0,oh=1,Uo=2,Ed=3200,wd=3201,ch=0,Ad=1,ti="",rt="srgb",Wt="srgb-linear",Wr="linear",lt="srgb",Di=7680,Tc=519,Rd=512,Cd=513,Ld=514,lh=515,Pd=516,Id=517,Dd=518,Nd=519,Fo=35044,Ec="300 es",Cn=2e3,Xr=2001;function hh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ys(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ud(){const s=Ys("canvas");return s.style.display="block",s}const wc={};function qr(...s){const e="THREE."+s.shift();console.log(e,...s)}function ve(...s){const e="THREE."+s.shift();console.warn(e,...s)}function He(...s){const e="THREE."+s.shift();console.error(e,...s)}function $s(...s){const e=s.join(" ");e in wc||(wc[e]=!0,ve(...s))}function Fd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ac=1234567;const Bs=Math.PI/180,as=180/Math.PI;function vn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[s&255]+Ut[s>>8&255]+Ut[s>>16&255]+Ut[s>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ge(s,e,t){return Math.max(e,Math.min(t,s))}function Jo(s,e){return(s%e+e)%e}function kd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Od(s,e,t){return s!==e?(t-s)/(e-s):0}function zs(s,e,t){return(1-t)*s+t*e}function Bd(s,e,t,n){return zs(s,e,1-Math.exp(-t*n))}function zd(s,e=1){return e-Math.abs(Jo(s,e*2)-e)}function Hd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Gd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Vd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Wd(s,e){return s+Math.random()*(e-s)}function Xd(s){return s*(.5-Math.random())}function qd(s){s!==void 0&&(Ac=s);let e=Ac+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jd(s){return s*Bs}function Kd(s){return s*as}function Yd(s){return(s&s-1)===0&&s!==0}function $d(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jd(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":s.set(o*d,c*h,c*u,o*l);break;case"YZY":s.set(c*u,o*d,c*h,o*l);break;case"ZXZ":s.set(c*h,c*u,o*d,o*l);break;case"XZX":s.set(o*d,c*x,c*f,o*l);break;case"YXY":s.set(c*f,o*d,c*x,o*l);break;case"ZYZ":s.set(c*x,c*f,o*d,o*l);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Qd={DEG2RAD:Bs,RAD2DEG:as,generateUUID:vn,clamp:Ge,euclideanModulo:Jo,mapLinear:kd,inverseLerp:Od,lerp:zs,damp:Bd,pingpong:zd,smoothstep:Hd,smootherstep:Gd,randInt:Vd,randFloat:Wd,randFloatSpread:Xd,seededRandom:qd,degToRad:jd,radToDeg:Kd,isPowerOfTwo:Yd,ceilPowerOfTwo:$d,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:Jd,normalize:it,denormalize:gn};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class un{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],d=n[i+2],h=n[i+3],u=r[a+0],f=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o>=1){e[t+0]=u,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(h!==g||c!==u||l!==f||d!==x){let m=c*u+l*f+d*x+h*g;m<0&&(u=-u,f=-f,x=-x,g=-g,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),v=Math.sin(S);p=Math.sin(p*S)/v,o=Math.sin(o*S)/v,c=c*p+u*o,l=l*p+f*o,d=d*p+x*o,h=h*p+g*o}else{c=c*p+u*o,l=l*p+f*o,d=d*p+x*o,h=h*p+g*o;const S=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=S,l*=S,d*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],d=n[i+3],h=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+d*h+c*f-l*u,e[t+1]=c*x+d*u+l*h-o*f,e[t+2]=l*x+d*f+o*u-c*h,e[t+3]=d*x-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(i/2),h=o(r/2),u=c(n/2),f=c(i/2),x=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"YZX":this._x=u*d*h+l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h-u*f*x;break;case"XZY":this._x=u*d*h-l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h+u*f*x;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+i*l-r*c,this._y=i*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-i*o,this._w=a*d-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),d=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=i+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ca.copy(this).projectOnVector(e),this.sub(ca)}reflect(e){return this.sub(ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ca=new N,Rc=new un;class Oe{constructor(e,t,n,i,r,a,o,c,l){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],x=n[8],g=i[0],m=i[3],p=i[6],S=i[1],v=i[4],b=i[7],A=i[2],E=i[5],C=i[8];return r[0]=a*g+o*S+c*A,r[3]=a*m+o*v+c*E,r[6]=a*p+o*b+c*C,r[1]=l*g+d*S+h*A,r[4]=l*m+d*v+h*E,r[7]=l*p+d*b+h*C,r[2]=u*g+f*S+x*A,r[5]=u*m+f*v+x*E,r[8]=u*p+f*b+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*r,f=l*r-a*c,x=t*h+n*u+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=h*g,e[1]=(i*l-d*n)*g,e[2]=(o*n-i*a)*g,e[3]=u*g,e[4]=(d*t-i*c)*g,e[5]=(i*r-o*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(la.makeScale(e,t)),this}rotate(e){return this.premultiply(la.makeRotation(-e)),this}translate(e,t){return this.premultiply(la.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const la=new Oe,Cc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eu(){const s={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?Wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return $s("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return $s("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wt]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:Cc,fromXYZ:Lc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rt},outputColorSpaceConfig:{drawingBufferColorSpace:rt}},[rt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Cc,fromXYZ:Lc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rt}}}),s}const Je=eu();function Xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ni;class tu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Ys("canvas")),Ni.width=e.width,Ni.height=e.height;const i=Ni.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ys("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nu=0;class Qo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ha(i[a].image)):r.push(ha(i[a]))}else r=ha(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ha(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}let iu=0;const da=new N;class Ct extends fs{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=Rn,i=Rn,r=Gt,a=Gn,o=dn,c=Pn,l=Ct.DEFAULT_ANISOTROPY,d=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=vn(),this.name="",this.source=new Qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(da).x}get height(){return this.source.getSize(da).y}get depth(){return this.source.getSize(da).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){ve(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Ql;Ct.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,b=(f+1)/2,A=(p+1)/2,E=(d+u)/4,C=(h+g)/4,U=(x+m)/4;return v>b&&v>A?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=C/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=U/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=C/r,i=U/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(h-g)/S,this.z=(u-d)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class su extends fs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Ct(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class dh extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ru extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),sr.subVectors(this.max,ys),Ui.subVectors(e.a,ys),Fi.subVectors(e.b,ys),ki.subVectors(e.c,ys),jn.subVectors(Fi,Ui),Kn.subVectors(ki,Fi),hi.subVectors(Ui,ki);let t=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-hi.z,hi.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,hi.z,0,-hi.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-hi.y,hi.x,0];return!ua(t,Ui,Fi,ki,sr)||(t=[1,0,0,0,1,0,0,0,1],!ua(t,Ui,Fi,ki,sr))?!1:(rr.crossVectors(jn,Kn),t=[rr.x,rr.y,rr.z],ua(t,Ui,Fi,ki,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Nn=[new N,new N,new N,new N,new N,new N,new N,new N],pn=new N,ir=new bn,Ui=new N,Fi=new N,ki=new N,jn=new N,Kn=new N,hi=new N,ys=new N,sr=new N,rr=new N,di=new N;function ua(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){di.fromArray(s,r);const o=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),c=e.dot(di),l=t.dot(di),d=n.dot(di);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const au=new bn,bs=new N,fa=new N;class In{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):au.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(fa)),this.expandByPoint(bs.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Un=new N,pa=new N,ar=new N,Yn=new N,ma=new N,or=new N,xa=new N;class Jr{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){pa.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(pa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ar),o=Yn.dot(this.direction),c=-Yn.dot(ar),l=Yn.lengthSq(),d=Math.abs(1-a*a);let h,u,f,x;if(d>0)if(h=a*c-o,u=a*o-c,x=r*d,h>=0)if(u>=-x)if(u<=x){const g=1/d;h*=g,u*=g,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(pa).addScaledVector(ar,u),f}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const n=Un.dot(this.direction),i=Un.dot(Un)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,i,r){ma.subVectors(t,e),or.subVectors(n,e),xa.crossVectors(ma,or);let a=this.direction.dot(xa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,e);const c=o*this.direction.dot(or.crossVectors(Yn,or));if(c<0)return null;const l=o*this.direction.dot(ma.cross(Yn));if(l<0||c+l>a)return null;const d=-o*Yn.dot(xa);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(e,t,n,i,r,a,o,c,l,d,h,u,f,x,g,m){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,d,h,u,f,x,g,m)}set(e,t,n,i,r,a,o,c,l,d,h,u,f,x,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*d,f=a*h,x=o*d,g=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+x*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,x=l*d,g=l*h;t[0]=u+g*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-x,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,x=l*d,g=l*h;t[0]=u-g*o,t[4]=-a*h,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*d,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*d,f=a*h,x=o*d,g=o*h;t[0]=c*d,t[4]=x*l-f,t[8]=u*l+g,t[1]=c*h,t[5]=g*l+u,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,x=o*c,g=o*l;t[0]=c*d,t[4]=g-u*h,t[8]=x*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+x,t[10]=u-g*h}else if(e.order==="XZY"){const u=a*c,f=a*l,x=o*c,g=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+g,t[5]=a*d,t[9]=f*h-x,t[2]=x*h-f,t[6]=o*d,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ou,e,cu)}lookAt(e,t,n){const i=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),$n.crossVectors(n,Zt),$n.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),$n.crossVectors(n,Zt)),$n.normalize(),cr.crossVectors(Zt,$n),i[0]=$n.x,i[4]=cr.x,i[8]=Zt.x,i[1]=$n.y,i[5]=cr.y,i[9]=Zt.y,i[2]=$n.z,i[6]=cr.z,i[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],S=n[3],v=n[7],b=n[11],A=n[15],E=i[0],C=i[4],U=i[8],y=i[12],_=i[1],w=i[5],L=i[9],I=i[13],O=i[2],G=i[6],X=i[10],ee=i[14],W=i[3],ie=i[7],ae=i[11],Se=i[15];return r[0]=a*E+o*_+c*O+l*W,r[4]=a*C+o*w+c*G+l*ie,r[8]=a*U+o*L+c*X+l*ae,r[12]=a*y+o*I+c*ee+l*Se,r[1]=d*E+h*_+u*O+f*W,r[5]=d*C+h*w+u*G+f*ie,r[9]=d*U+h*L+u*X+f*ae,r[13]=d*y+h*I+u*ee+f*Se,r[2]=x*E+g*_+m*O+p*W,r[6]=x*C+g*w+m*G+p*ie,r[10]=x*U+g*L+m*X+p*ae,r[14]=x*y+g*I+m*ee+p*Se,r[3]=S*E+v*_+b*O+A*W,r[7]=S*C+v*w+b*G+A*ie,r[11]=S*U+v*L+b*X+A*ae,r[15]=S*y+v*I+b*ee+A*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*h-i*l*h-r*o*u+n*l*u+i*o*f-n*c*f)+g*(+t*c*f-t*l*u+r*a*u-i*a*f+i*l*d-r*c*d)+m*(+t*l*h-t*o*f-r*a*h+n*a*f+r*o*d-n*l*d)+p*(-i*o*d-t*c*h+t*o*u+i*a*h-n*a*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],S=h*m*l-g*u*l+g*c*f-o*m*f-h*c*p+o*u*p,v=x*u*l-d*m*l-x*c*f+a*m*f+d*c*p-a*u*p,b=d*g*l-x*h*l+x*o*f-a*g*f-d*o*p+a*h*p,A=x*h*c-d*g*c-x*o*u+a*g*u+d*o*m-a*h*m,E=t*S+n*v+i*b+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=S*C,e[1]=(g*u*r-h*m*r-g*i*f+n*m*f+h*i*p-n*u*p)*C,e[2]=(o*m*r-g*c*r+g*i*l-n*m*l-o*i*p+n*c*p)*C,e[3]=(h*c*r-o*u*r-h*i*l+n*u*l+o*i*f-n*c*f)*C,e[4]=v*C,e[5]=(d*m*r-x*u*r+x*i*f-t*m*f-d*i*p+t*u*p)*C,e[6]=(x*c*r-a*m*r-x*i*l+t*m*l+a*i*p-t*c*p)*C,e[7]=(a*u*r-d*c*r+d*i*l-t*u*l-a*i*f+t*c*f)*C,e[8]=b*C,e[9]=(x*h*r-d*g*r-x*n*f+t*g*f+d*n*p-t*h*p)*C,e[10]=(a*g*r-x*o*r+x*n*l-t*g*l-a*n*p+t*o*p)*C,e[11]=(d*o*r-a*h*r-d*n*l+t*h*l+a*n*f-t*o*f)*C,e[12]=A*C,e[13]=(d*g*i-x*h*i+x*n*u-t*g*u-d*n*m+t*h*m)*C,e[14]=(x*o*i-a*g*i-x*n*c+t*g*c+a*n*m-t*o*m)*C,e[15]=(a*h*i-d*o*i+d*n*c-t*h*c-a*n*u+t*o*u)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+n,d*c-i*a,0,l*c-i*o,d*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,u=r*l,f=r*d,x=r*h,g=a*d,m=a*h,p=o*h,S=c*l,v=c*d,b=c*h,A=n.x,E=n.y,C=n.z;return i[0]=(1-(g+p))*A,i[1]=(f+b)*A,i[2]=(x-v)*A,i[3]=0,i[4]=(f-b)*E,i[5]=(1-(u+p))*E,i[6]=(m+S)*E,i[7]=0,i[8]=(x+v)*C,i[9]=(m-S)*C,i[10]=(1-(u+g))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Oi.set(i[0],i[1],i[2]).length();const a=Oi.set(i[4],i[5],i[6]).length(),o=Oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],mn.copy(this);const l=1/r,d=1/a,h=1/o;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=d,mn.elements[5]*=d,mn.elements[6]*=d,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,t.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Cn,c=!1){const l=this.elements,d=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let x,g;if(c)x=r/(a-r),g=a*r/(a-r);else if(o===Cn)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Xr)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Cn,c=!1){const l=this.elements,d=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let x,g;if(c)x=1/(a-r),g=a/(a-r);else if(o===Cn)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===Xr)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Oi=new N,mn=new Be,ou=new N(0,0,0),cu=new N(1,1,1),$n=new N,cr=new N,Zt=new N,Pc=new Be,Ic=new un;class Mn{constructor(e=0,t=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lu=0;const Dc=new N,Bi=new un,Fn=new Be,lr=new N,Ms=new N,hu=new N,du=new un,Nc=new N(1,0,0),Uc=new N(0,1,0),Fc=new N(0,0,1),kc={type:"added"},uu={type:"removed"},zi={type:"childadded",child:null},ga={type:"childremoved",child:null};class ht extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ht.DEFAULT_UP.clone();const e=new N,t=new Mn,n=new un,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new Oe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(Fc,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(Fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lr.copy(e):lr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ms,lr,this.up):Fn.lookAt(lr,Ms,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kc),zi.child=e,this.dispatchEvent(zi),zi.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uu),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,hu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,du,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ht.DEFAULT_UP=new N(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new N,kn=new N,_a=new N,On=new N,Hi=new N,Gi=new N,Oc=new N,va=new N,ya=new N,ba=new N,Ma=new tt,Sa=new tt,Ta=new tt;class hn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xn.subVectors(e,t),i.cross(xn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xn.subVectors(i,t),kn.subVectors(n,t),_a.subVectors(e,t);const a=xn.dot(xn),o=xn.dot(kn),c=xn.dot(_a),l=kn.dot(kn),d=kn.dot(_a),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,x=(a*d-o*c)*u;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(a,On.y),c.addScaledVector(o,On.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ma.setScalar(0),Sa.setScalar(0),Ta.setScalar(0),Ma.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),Ta.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ma,r.x),a.addScaledVector(Sa,r.y),a.addScaledVector(Ta,r.z),a}static isFrontFacing(e,t,n,i){return xn.subVectors(n,t),kn.subVectors(e,t),xn.cross(kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),xn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Hi.subVectors(i,n),Gi.subVectors(r,n),va.subVectors(e,n);const c=Hi.dot(va),l=Gi.dot(va);if(c<=0&&l<=0)return t.copy(n);ya.subVectors(e,i);const d=Hi.dot(ya),h=Gi.dot(ya);if(d>=0&&h<=d)return t.copy(i);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Hi,a);ba.subVectors(e,r);const f=Hi.dot(ba),x=Gi.dot(ba);if(x>=0&&f<=x)return t.copy(r);const g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Gi,o);const m=d*x-f*h;if(m<=0&&h-d>=0&&f-x>=0)return Oc.subVectors(r,i),o=(h-d)/(h-d+(f-x)),t.copy(i).addScaledVector(Oc,o);const p=1/(m+g+u);return a=g*p,o=u*p,t.copy(n).addScaledVector(Hi,a).addScaledVector(Gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Ea(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Jo(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ea(a,r,e+1/3),this.g=Ea(a,r,e),this.b=Ea(a,r,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=rt){function n(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){const n=fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return Je.workingToColorSpace(Ft.copy(this),e),Math.round(Ge(Ft.r*255,0,255))*65536+Math.round(Ge(Ft.g*255,0,255))*256+Math.round(Ge(Ft.b*255,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Ft.copy(this),t);const n=Ft.r,i=Ft.g,r=Ft.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=rt){Je.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,i=Ft.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(hr);const n=zs(Zn.h,hr.h,t),i=zs(Zn.s,hr.s,t),r=zs(Zn.l,hr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Ce;Ce.NAMES=fh;let fu=0;class yn extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=si,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=$a,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ve(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class wt extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new N,dr=new Ae;let pu=0;class At{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fo,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fo&&(e.usage=this.usage),e}}class ph extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mh extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}let mu=0;const nn=new Be,wa=new ht,Vi=new N,Jt=new bn,Ss=new bn,It=new N;class ut extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?mh:ph)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(Jt.min,Ss.min),Jt.expandByPoint(It),It.addVectors(Jt.max,Ss.max),Jt.expandByPoint(It)):(Jt.expandByPoint(Ss.min),Jt.expandByPoint(Ss.max))}Jt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)It.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(e,l),It.add(Vi)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new N,c[U]=new N;const l=new N,d=new N,h=new N,u=new Ae,f=new Ae,x=new Ae,g=new N,m=new N;function p(U,y,_){l.fromBufferAttribute(n,U),d.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),u.fromBufferAttribute(r,U),f.fromBufferAttribute(r,y),x.fromBufferAttribute(r,_),d.sub(l),h.sub(l),f.sub(u),x.sub(u);const w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(w),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(w),o[U].add(g),o[y].add(g),o[_].add(g),c[U].add(m),c[y].add(m),c[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,y=S.length;U<y;++U){const _=S[U],w=_.start,L=_.count;for(let I=w,O=w+L;I<O;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const v=new N,b=new N,A=new N,E=new N;function C(U){A.fromBufferAttribute(i,U),E.copy(A);const y=o[U];v.copy(y),v.sub(A.multiplyScalar(A.dot(y))).normalize(),b.crossVectors(E,y);const w=b.dot(c[U])<0?-1:1;a.setXYZW(U,v.x,v.y,v.z,w)}for(let U=0,y=S.length;U<y;++U){const _=S[U],w=_.start,L=_.count;for(let I=w,O=w+L;I<O;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new N,r=new N,a=new N,o=new N,c=new N,l=new N,d=new N,h=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){const x=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),d.subVectors(a,r),h.subVectors(i,r),d.cross(h),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*d;for(let p=0;p<d;p++)u[x++]=l[f++]}return new At(u,d,h)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ut,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(i[c]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const d=i[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bc=new Be,ui=new Jr,ur=new In,zc=new N,fr=new N,pr=new N,mr=new N,Aa=new N,xr=new N,Hc=new N,gr=new N;class $e extends ht{constructor(e=new ut,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],h=r[c];d!==0&&(Aa.fromBufferAttribute(h,e),a?xr.addScaledVector(Aa,d):xr.addScaledVector(Aa.sub(t),d))}t.add(xr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(ur.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ur,zc)===null||ui.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Bc.copy(r).invert(),ui.copy(e.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=u.length;x<g;x++){const m=u[x],p=a[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,A=v;b<A;b+=3){const E=o.getX(b),C=o.getX(b+1),U=o.getX(b+2);i=_r(this,p,e,n,l,d,h,E,C,U),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const S=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);i=_r(this,a,e,n,l,d,h,S,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=u.length;x<g;x++){const m=u[x],p=a[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,A=v;b<A;b+=3){const E=b,C=b+1,U=b+2;i=_r(this,p,e,n,l,d,h,E,C,U),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const S=m,v=m+1,b=m+2;i=_r(this,a,e,n,l,d,h,S,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function xu(s,e,t,n,i,r,a,o){let c;if(e.side===Kt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Ln,o),c===null)return null;gr.copy(o),gr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(gr);return l<t.near||l>t.far?null:{distance:l,point:gr.clone(),object:s}}function _r(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,fr),s.getVertexPosition(c,pr),s.getVertexPosition(l,mr);const d=xu(s,e,t,n,fr,pr,mr,Hc);if(d){const h=new N;hn.getBarycoord(Hc,fr,pr,mr,h),i&&(d.uv=hn.getInterpolatedAttribute(i,o,c,l,h,new Ae)),r&&(d.uv1=hn.getInterpolatedAttribute(r,o,c,l,h,new Ae)),a&&(d.normal=hn.getInterpolatedAttribute(a,o,c,l,h,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new N,materialIndex:0};hn.getNormal(fr,pr,mr,u.normal),d.face=u,d.barycoord=h}return d}class oi extends ut{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],h=[];let u=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(h,2));function x(g,m,p,S,v,b,A,E,C,U,y){const _=b/C,w=A/U,L=b/2,I=A/2,O=E/2,G=C+1,X=U+1;let ee=0,W=0;const ie=new N;for(let ae=0;ae<X;ae++){const Se=ae*w-I;for(let Ze=0;Ze<G;Ze++){const at=Ze*_-L;ie[g]=at*S,ie[m]=Se*v,ie[p]=O,l.push(ie.x,ie.y,ie.z),ie[g]=0,ie[m]=0,ie[p]=E>0?1:-1,d.push(ie.x,ie.y,ie.z),h.push(Ze/C),h.push(1-ae/U),ee+=1}}for(let ae=0;ae<U;ae++)for(let Se=0;Se<C;Se++){const Ze=u+Se+G*ae,at=u+Se+G*(ae+1),ft=u+(Se+1)+G*(ae+1),pt=u+(Se+1)+G*ae;c.push(Ze,at,pt),c.push(at,ft,pt),W+=6}o.addGroup(f,W,y),f+=W,u+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(s){const e={};for(let t=0;t<s.length;t++){const n=os(s[t]);for(const i in n)e[i]=n[i]}return e}function gu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const _u={clone:os,merge:Bt};var vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=gu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class gh extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new N,Gc=new Ae,Vc=new Ae;class zt extends gh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Gc,Vc),t.subVectors(Vc,Gc)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Xi=1;class bu extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new zt(Wi,Xi,e,t);i.layers=this.layers,this.add(i);const r=new zt(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const a=new zt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const o=new zt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const c=new zt(Wi,Xi,e,t);c.layers=this.layers,this.add(c);const l=new zt(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class _h extends Ct{constructor(e=[],t=ss,n,i,r,a,o,c,l,d){super(e,t,n,i,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mu extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _h(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oi(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Wn});r.uniforms.tEquirect.value=t;const a=new $e(i,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Gt),new bu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class ke extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Su={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Su)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ec{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new ec(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tu extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fo,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new N;class Zs{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ni extends yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qi;const Ts=new N,ji=new N,Ki=new N,Yi=new Ae,Es=new Ae,yh=new Be,vr=new N,ws=new N,yr=new N,Wc=new Ae,Ca=new Ae,Xc=new Ae;class bi extends ht{constructor(e=new ni){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vh(t,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new Zs(n,3,0,!1)),qi.setAttribute("uv",new Zs(n,2,3,!1))}this.geometry=qi,this.material=e,this.center=new Ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),yh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Ki.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;br(vr.set(-.5,-.5,0),Ki,a,ji,i,r),br(ws.set(.5,-.5,0),Ki,a,ji,i,r),br(yr.set(.5,.5,0),Ki,a,ji,i,r),Wc.set(0,0),Ca.set(1,0),Xc.set(1,1);let o=e.ray.intersectTriangle(vr,ws,yr,!1,Ts);if(o===null&&(br(ws.set(-.5,.5,0),Ki,a,ji,i,r),Ca.set(0,1),o=e.ray.intersectTriangle(vr,yr,ws,!1,Ts),o===null))return;const c=e.ray.origin.distanceTo(Ts);c<e.near||c>e.far||t.push({distance:c,point:Ts.clone(),uv:hn.getInterpolation(Ts,vr,ws,yr,Wc,Ca,Xc,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function br(s,e,t,n,i,r){Yi.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Es.x=r*Yi.x-i*Yi.y,Es.y=i*Yi.x+r*Yi.y):Es.copy(Yi),s.copy(e),s.x+=Es.x,s.y+=Es.y,s.applyMatrix4(yh)}const qc=new N,jc=new tt,Kc=new tt,Eu=new N,Yc=new Be,Mr=new N,La=new In,$c=new Be,Pa=new Jr;class wu extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yc,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mr),this.boundingBox.expandByPoint(Mr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mr),this.boundingSphere.expandByPoint(Mr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),e.ray.intersectsSphere(La)!==!1&&($c.copy(i).invert(),Pa.copy(e.ray).applyMatrix4($c),!(this.boundingBox!==null&&Pa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Md?this.bindMatrixInverse.copy(this.bindMatrix).invert():ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;jc.fromBufferAttribute(i.attributes.skinIndex,e),Kc.fromBufferAttribute(i.attributes.skinWeight,e),qc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Kc.getComponent(r);if(a!==0){const o=jc.getComponent(r);Yc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Eu.copy(qc).applyMatrix4(Yc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class bh extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}}class tc extends Ct{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Vt,d=Vt,h,u){super(null,a,o,c,l,d,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Zc=new Be,Au=new Be;class nc{constructor(e=[],t=[]){this.uuid=vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Au;Zc.multiplyMatrices(o,t[r]),Zc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new nc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new tc(t,e,e,dn,_n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(ve("Skeleton: No bone found with UUID:",r),a=new bh),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class ko extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $i=new Be,Jc=new Be,Sr=[],Qc=new bn,Ru=new Be,As=new $e,Rs=new In;class cs extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ru)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Qc.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(Qc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Rs.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$i),Jc.multiplyMatrices(n,$i),As.matrixWorld=Jc,As.raycast(e,Sr);for(let a=0,o=Sr.length;a<o;a++){const c=Sr[a];c.instanceId=r,c.object=this,t.push(c)}Sr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tc(new Float32Array(i*this.count),i,this.count,jo,_n));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ia=new N,Cu=new N,Lu=new Oe;class _i{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ia.subVectors(n,t).cross(Cu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Lu.getNormalMatrix(e),i=this.coplanarPoint(Ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new In,Pu=new Ae(.5,.5),Tr=new N;class ic{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,a=new _i){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],S=r[12],v=r[13],b=r[14],A=r[15];if(i[0].setComponents(l-a,f-d,p-x,A-S).normalize(),i[1].setComponents(l+a,f+d,p+x,A+S).normalize(),i[2].setComponents(l+o,f+h,p+g,A+v).normalize(),i[3].setComponents(l-o,f-h,p-g,A-v).normalize(),n)i[4].setComponents(c,u,m,b).normalize(),i[5].setComponents(l-c,f-u,p-m,A-b).normalize();else if(i[4].setComponents(l-c,f-u,p-m,A-b).normalize(),t===Cn)i[5].setComponents(l+c,f+u,p+m,A+b).normalize();else if(t===Xr)i[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=Pu.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Tr.x=i.normal.x>0?e.max.x:e.min.x,Tr.y=i.normal.y>0?e.max.y:e.min.y,Tr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qr extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jr=new N,Kr=new N,el=new Be,Cs=new Jr,Er=new In,Da=new N,tl=new N;class ea extends ht{constructor(e=new ut,t=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jr.fromBufferAttribute(t,i-1),Kr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jr.distanceTo(Kr);e.setAttribute("lineDistance",new nt(n,1))}else ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(i),Er.radius+=r,e.ray.intersectsSphere(Er)===!1)return;el.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(el);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=l){const p=d.getX(g),S=d.getX(g+1),v=wr(this,e,Cs,c,p,S,g);v&&t.push(v)}if(this.isLineLoop){const g=d.getX(x-1),m=d.getX(f),p=wr(this,e,Cs,c,g,m,x-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=l){const p=wr(this,e,Cs,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=wr(this,e,Cs,c,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wr(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(jr.fromBufferAttribute(o,i),Kr.fromBufferAttribute(o,r),t.distanceSqToSegment(jr,Kr,Da,tl)>n)return;Da.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Da);if(!(l<e.near||l>e.far))return{distance:l,point:tl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const nl=new N,il=new N;class Mh extends ea{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)nl.fromBufferAttribute(t,i),il.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nl.distanceTo(il);e.setAttribute("lineDistance",new nt(n,1))}else ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Iu extends ea{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ai extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const sl=new Be,Oo=new Jr,Ar=new In,Rr=new N;class Ti extends ht{constructor(e=new ut,t=new ai){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=r,e.ray.intersectsSphere(Ar)===!1)return;sl.copy(i).invert(),Oo.copy(e.ray).applyMatrix4(sl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let x=u,g=f;x<g;x++){const m=l.getX(x);Rr.fromBufferAttribute(h,m),rl(Rr,m,c,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=u,g=f;x<g;x++)Rr.fromBufferAttribute(h,x),rl(Rr,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function rl(s,e,t,n,i,r,a){const o=Oo.distanceSqToPoint(s);if(o<t){const c=new N;Oo.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Sn extends Ct{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sh extends Ct{constructor(e,t,n=Ai,i,r,a,o=Vt,c=Vt,l,d=Xs,h=1){if(d!==Xs&&d!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,i,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Th extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ei extends ut{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],d=t/2,h=Math.PI/2*e,u=t,f=2*h+u,x=n*2+r,g=i+1,m=new N,p=new N;for(let S=0;S<=x;S++){let v=0,b=0,A=0,E=0;if(S<=n){const y=S/n,_=y*Math.PI/2;b=-d-e*Math.cos(_),A=e*Math.sin(_),E=-e*Math.cos(_),v=y*h}else if(S<=n+r){const y=(S-n)/r;b=-d+y*t,A=e,E=0,v=h+y*u}else{const y=(S-n-r)/n,_=y*Math.PI/2;b=d+e*Math.sin(_),A=e*Math.cos(_),E=e*Math.sin(_),v=h+u+y*h}const C=Math.max(0,Math.min(1,v/f));let U=0;S===0?U=.5/i:S===x&&(U=-.5/i);for(let y=0;y<=i;y++){const _=y/i,w=_*Math.PI*2,L=Math.sin(w),I=Math.cos(w);p.x=-A*I,p.y=b,p.z=A*L,o.push(p.x,p.y,p.z),m.set(-A*I,E,A*L),m.normalize(),c.push(m.x,m.y,m.z),l.push(_+U,C)}if(S>0){const y=(S-1)*g;for(let _=0;_<i;_++){const w=y+_,L=y+_+1,I=S*g+_,O=S*g+_+1;a.push(w,L,I),a.push(L,O,I)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class sc extends ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new N,d=new Ae;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=n+h/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,c.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ci extends ut{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],u=[],f=[];let x=0;const g=[],m=n/2;let p=0;S(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function S(){const b=new N,A=new N;let E=0;const C=(t-e)/n;for(let U=0;U<=r;U++){const y=[],_=U/r,w=_*(t-e)+e;for(let L=0;L<=i;L++){const I=L/i,O=I*c+o,G=Math.sin(O),X=Math.cos(O);A.x=w*G,A.y=-_*n+m,A.z=w*X,h.push(A.x,A.y,A.z),b.set(G,C,X).normalize(),u.push(b.x,b.y,b.z),f.push(I,1-_),y.push(x++)}g.push(y)}for(let U=0;U<i;U++)for(let y=0;y<r;y++){const _=g[y][U],w=g[y+1][U],L=g[y+1][U+1],I=g[y][U+1];(e>0||y!==0)&&(d.push(_,w,I),E+=3),(t>0||y!==r-1)&&(d.push(w,L,I),E+=3)}l.addGroup(p,E,0),p+=E}function v(b){const A=x,E=new Ae,C=new N;let U=0;const y=b===!0?e:t,_=b===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,m*_,0),u.push(0,_,0),f.push(.5,.5),x++;const w=x;for(let L=0;L<=i;L++){const O=L/i*c+o,G=Math.cos(O),X=Math.sin(O);C.x=y*X,C.y=m*_,C.z=y*G,h.push(C.x,C.y,C.z),u.push(0,_,0),E.x=G*.5+.5,E.y=X*.5*_+.5,f.push(E.x,E.y),x++}for(let L=0;L<i;L++){const I=A+L,O=w+L;b===!0?d.push(O,O+1,I):d.push(O+1,O,I),U+=3}l.addGroup(p,U,b===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Js extends Ci{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Js(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rc extends ut{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ge(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],d=1/t,h=new N,u=new Ae,f=new N,x=new N,g=new N;let m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let S=0;S<=t;S++){const v=n+S*d*i,b=Math.sin(v),A=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*b,h.y=e[E].y,h.z=e[E].x*A,a.push(h.x,h.y,h.z),u.x=S/t,u.y=E/(e.length-1),o.push(u.x,u.y);const C=c[3*E+0]*b,U=c[3*E+1],y=c[3*E+0]*A;l.push(C,U,y)}}for(let S=0;S<t;S++)for(let v=0;v<e.length-1;v++){const b=v+S*e.length,A=b,E=b+e.length,C=b+e.length+1,U=b+1;r.push(A,E,U),r.push(C,U,E)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.points,e.segments,e.phiStart,e.phiLength)}}class ps extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,d=c+1,h=e/o,u=t/c,f=[],x=[],g=[],m=[];for(let p=0;p<d;p++){const S=p*u-a;for(let v=0;v<l;v++){const b=v*h-r;x.push(b,-S,0),g.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const v=S+l*p,b=S+l*(p+1),A=S+1+l*(p+1),E=S+1+l*p;f.push(v,b,E),f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new nt(x,3)),this.setAttribute("normal",new nt(g,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.widthSegments,e.heightSegments)}}class ta extends ut{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],d=[];let h=e;const u=(t-e)/i,f=new N,x=new Ae;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,d.push(x.x,x.y)}h+=u}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const S=p+m,v=S,b=S+n+1,A=S+n+2,E=S+1;o.push(v,b,E),o.push(b,A,E)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class en extends ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const d=[],h=new N,u=new N,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){const S=[],v=p/n;let b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){const E=A/t;h.x=-e*Math.cos(i+E*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(i+E*r)*Math.sin(a+v*o),x.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),m.push(E+b,1-v),S.push(l++)}d.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const v=d[p][S+1],b=d[p][S],A=d[p+1][S],E=d[p+1][S+1];(p!==0||a>0)&&f.push(v,b,E),(p!==n-1||c<Math.PI)&&f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new nt(x,3)),this.setAttribute("normal",new nt(g,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qs extends ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],d=new N,h=new N,u=new N;for(let f=0;f<=n;f++)for(let x=0;x<=i;x++){const g=x/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=i;x++){const g=(i+1)*f+x-1,m=(i+1)*(f-1)+x-1,p=(i+1)*(f-1)+x,S=(i+1)*f+x;a.push(g,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nt extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dn extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Du extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nu extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Cr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Uu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fu(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function al(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Eh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class er{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ku extends er{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,o=2*t-n;break;case Sc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mc:a=e,c=2*n-t;break;case Sc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,p=-u*m+2*u*g-u*x,S=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*x+1,v=(-1-f)*m+(1.5+f)*g+.5*x,b=f*m-f*g;for(let A=0;A!==o;++A)r[A]=p*a[d+A]+S*a[l+A]+v*a[c+A]+b*a[h+A];return r}}class Ou extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(i-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*d;return r}}class Bu extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Tn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cr(t,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cr(e.times,Array),values:Cr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ku(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){He("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){He("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Uu(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oa,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(i)c=!0;else{const h=o*n,u=h-n,f=h+n;for(let x=0;x!==n;++x){const g=t[h+x];if(g!==t[u+x]||g!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ks;class ms extends Tn{constructor(e,t,n){super(e,t,n)}}ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=js;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class wh extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}wh.prototype.ValueTypeName="color";class ls extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}ls.prototype.ValueTypeName="number";class zu extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let d=l+o;l!==d;l+=4)un.slerpFlat(r,0,a,l-o,a,l,c);return r}}class hs extends Tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zu(this.times,this.values,this.getValueSize(),e)}}hs.prototype.ValueTypeName="quaternion";hs.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends Tn{constructor(e,t,n){super(e,t,n)}}xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=js;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class ds extends Tn{constructor(e,t,n,i){super(e,t,n,i)}}ds.prototype.ValueTypeName="vector";class Hu{constructor(e="",t=-1,n=[],i=Sd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Vu(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const d=Fu(c);c=al(c,1,d),l=al(l,1,d),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ls(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(r);if(d&&d.length>1){const h=d[1];let u=i[h];u||(i[h]=u=[]),u.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(ve("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return He("AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,x,g){if(f.length!==0){const m=[],p=[];Eh(f,m,p,x),m.length!==0&&g.push(new h(u,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let g=0;g<u[x].morphTargets.length;g++)f[u[x].morphTargets[g]]=-1;for(const g in f){const m=[],p=[];for(let S=0;S!==u[x].morphTargets.length;++S){const v=u[x];m.push(v.time),p.push(v.morphTarget===g?1:0)}i.push(new ls(".morphTargetInfluence["+g+"]",m,p))}c=f.length*a}else{const f=".bones["+t[h].name+"]";n(ds,f+".position",u,"pos",i),n(hs,f+".quaternion",u,"rot",i),n(ds,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Gu(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ls;case"vector":case"vector2":case"vector3":case"vector4":return ds;case"color":return wh;case"quaternion":return hs;case"bool":case"boolean":return ms;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Vu(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Gu(s.type);if(s.times===void 0){const t=[],n=[];Eh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Vn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Wu{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Xu=new Wu;class gs{constructor(e){this.manager=e!==void 0?e:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}gs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bn={};class qu extends Error{constructor(e,t){super(e),this.response=t}}class Ah extends gs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Vn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bn[e]!==void 0){Bn[e].push({onLoad:t,onProgress:n,onError:i});return}Bn[e]=[],Bn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Bn[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,x=f!==0;let g=0;const m=new ReadableStream({start(p){S();function S(){h.read().then(({done:v,value:b})=>{if(v)p.close();else{g+=b.byteLength;const A=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let E=0,C=d.length;E<C;E++){const U=d[E];U.onProgress&&U.onProgress(A)}p.enqueue(b),S()}},v=>{p.error(v)})}}});return new Response(m)}else throw new qu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Vn.add(`file:${e}`,l);const d=Bn[e];delete Bn[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=Bn[e];if(d===void 0)throw this.manager.itemError(e),l;delete Bn[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Zi=new WeakMap;class ju extends gs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Vn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Zi.get(a);h===void 0&&(h=[],Zi.set(a,h)),h.push({onLoad:t,onError:i})}return a}const o=Ys("img");function c(){d(),t&&t(this);const h=Zi.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}Zi.delete(this),r.manager.itemEnd(e)}function l(h){d(),i&&i(h),Vn.remove(`image:${e}`);const u=Zi.get(this)||[];for(let f=0;f<u.length;f++){const x=u[f];x.onError&&x.onError(h)}Zi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Ku extends gs{constructor(e){super(e)}load(e,t,n,i){const r=new Ct,a=new ju(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class na extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Yu extends na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Na=new Be,ol=new N,cl=new N;class ac{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ol.setFromMatrixPosition(e.matrixWorld),t.position.copy(ol),cl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cl),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $u extends ac{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=as*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Rh extends na{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ll=new Be,Ls=new N,Ua=new N;class Zu extends ac{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ls),Ua.copy(n.position),Ua.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ua),n.updateMatrixWorld(),i.makeTranslation(-Ls.x,-Ls.y,-Ls.z),ll.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll,n.coordinateSystem,n.reversedDepth)}}class Yr extends na{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class oc extends gh{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ju extends ac{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bo extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Fa=new WeakMap;class Qu extends gs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Vn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Fa.has(a)===!0)i&&i(Fa.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Vn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Fa.set(c,l),Vn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Vn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class e0 extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const cc="\\[\\]\\.:\\/",t0=new RegExp("["+cc+"]","g"),lc="[^"+cc+"]",n0="[^"+cc.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",lc),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),o0=new RegExp("^"+i0+s0+r0+a0+"$"),c0=["material","materials","bones","map"];class l0{constructor(e,t,n){const i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class st{constructor(e,t,n){this.path=t,this.parsedPath=n||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,n):new st(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(e){const t=o0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);c0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=l0;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function hl(s,e,t,n){const i=h0(n);switch(t){case rh:return s*e;case jo:return s*e/i.components*i.byteLength;case Ko:return s*e/i.components*i.byteLength;case Yo:return s*e*2/i.components*i.byteLength;case $o:return s*e*2/i.components*i.byteLength;case ah:return s*e*3/i.components*i.byteLength;case dn:return s*e*4/i.components*i.byteLength;case Zo:return s*e*4/i.components*i.byteLength;case kr:case Or:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Br:case zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oo:case lo:return Math.max(s,16)*Math.max(e,8)/4;case ao:case co:return Math.max(s,8)*Math.max(e,8)/2;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case go:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case _o:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case yo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case So:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case To:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ro:case Co:case Lo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Po:case Io:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Do:case No:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(s){switch(s){case Pn:case th:return{byteLength:1,components:1};case Vs:case nh:case us:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case Ai:case Wo:case _n:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vo}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ch(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function d0(s){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){const x=h[u],g=h[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,h[u]=g)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){const g=h[f];s.bufferSubData(l,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,F0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#endif`,rf=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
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
#endif`,df=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,uf=`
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zf=`float getShadowMask() {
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
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yp=`#define DISTANCE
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
}`,bp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Np=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,Bp=`#define TOON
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
}`,zp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Vp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:u0,alphahash_pars_fragment:f0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:x0,alphatest_pars_fragment:g0,aomap_fragment:_0,aomap_pars_fragment:v0,batching_pars_vertex:y0,batching_vertex:b0,begin_vertex:M0,beginnormal_vertex:S0,bsdfs:T0,iridescence_fragment:E0,bumpmap_pars_fragment:w0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:L0,color_fragment:P0,color_pars_fragment:I0,color_pars_vertex:D0,color_vertex:N0,common:U0,cube_uv_reflection_fragment:F0,defaultnormal_vertex:k0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:z0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:rf,envmap_vertex:K0,fog_vertex:Y0,fog_pars_vertex:$0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:ef,lights_lambert_fragment:tf,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:af,lights_toon_pars_fragment:of,lights_phong_fragment:cf,lights_phong_pars_fragment:lf,lights_physical_fragment:hf,lights_physical_pars_fragment:df,lights_fragment_begin:uf,lights_fragment_maps:ff,lights_fragment_end:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:xf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:_f,map_fragment:vf,map_pars_fragment:yf,map_particle_fragment:bf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:Tf,morphinstance_vertex:Ef,morphcolor_vertex:wf,morphnormal_vertex:Af,morphtarget_pars_vertex:Rf,morphtarget_vertex:Cf,normal_fragment_begin:Lf,normal_fragment_maps:Pf,normal_pars_fragment:If,normal_pars_vertex:Df,normal_vertex:Nf,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Bf,opaque_fragment:zf,packing:Hf,premultiplied_alpha_fragment:Gf,project_vertex:Vf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:jf,shadowmap_pars_fragment:Kf,shadowmap_pars_vertex:Yf,shadowmap_vertex:$f,shadowmask_pars_fragment:Zf,skinbase_vertex:Jf,skinning_pars_vertex:Qf,skinning_vertex:ep,skinnormal_vertex:tp,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:cp,uv_pars_vertex:lp,uv_vertex:hp,worldpos_vertex:dp,background_vert:up,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:xp,cube_frag:gp,depth_vert:_p,depth_frag:vp,distanceRGBA_vert:yp,distanceRGBA_frag:bp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:Tp,linedashed_frag:Ep,meshbasic_vert:wp,meshbasic_frag:Ap,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Lp,meshmatcap_frag:Pp,meshnormal_vert:Ip,meshnormal_frag:Dp,meshphong_vert:Np,meshphong_frag:Up,meshphysical_vert:Fp,meshphysical_frag:kp,meshtoon_vert:Op,meshtoon_frag:Bp,points_vert:zp,points_frag:Hp,shadow_vert:Gp,shadow_frag:Vp,sprite_vert:Wp,sprite_frag:Xp},oe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},An={basic:{uniforms:Bt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Bt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Bt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Bt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Bt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Bt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Bt([oe.points,oe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Bt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Bt([oe.common,oe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Bt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Bt([oe.sprite,oe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Bt([oe.common,oe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Bt([oe.lights,oe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};An.physical={uniforms:Bt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Lr={r:0,b:0,g:0},pi=new Mn,qp=new Be;function jp(s,e,t,n,i,r,a){const o=new Ce(0);let c=r===!0?0:1,l,d,h=null,u=0,f=null;function x(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function g(v){let b=!1;const A=x(v);A===null?p(o,c):A&&A.isColor&&(p(A,1),b=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,b){const A=x(b);A&&(A.isCubeTexture||A.mapping===Zr)?(d===void 0&&(d=new $e(new oi(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:os(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),pi.copy(b.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(pi)),d.material.toneMapped=Je.getTransfer(A.colorSpace)!==lt,(h!==A||u!==A.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=A,u=A.version,f=s.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new $e(new ps(2,2),new qn({name:"BackgroundMaterial",uniforms:os(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Je.getTransfer(A.colorSpace)!==lt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=A,u=A.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(Lr,xh(s)),n.buffers.color.setClear(Lr.r,Lr.g,Lr.b,b,a)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:g,addToRenderList:m,dispose:S}}function Kp(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(_,w,L,I,O){let G=!1;const X=h(I,L,w);r!==X&&(r=X,l(r.object)),G=f(_,I,L,O),G&&x(_,I,L,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(_,w,L,I),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return s.createVertexArray()}function l(_){return s.bindVertexArray(_)}function d(_){return s.deleteVertexArray(_)}function h(_,w,L){const I=L.wireframe===!0;let O=n[_.id];O===void 0&&(O={},n[_.id]=O);let G=O[w.id];G===void 0&&(G={},O[w.id]=G);let X=G[I];return X===void 0&&(X=u(c()),G[I]=X),X}function u(_){const w=[],L=[],I=[];for(let O=0;O<t;O++)w[O]=0,L[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,w,L,I){const O=r.attributes,G=w.attributes;let X=0;const ee=L.getAttributes();for(const W in ee)if(ee[W].location>=0){const ae=O[W];let Se=G[W];if(Se===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Se=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Se=_.instanceColor)),ae===void 0||ae.attribute!==Se||Se&&ae.data!==Se.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function x(_,w,L,I){const O={},G=w.attributes;let X=0;const ee=L.getAttributes();for(const W in ee)if(ee[W].location>=0){let ae=G[W];ae===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor));const Se={};Se.attribute=ae,ae&&ae.data&&(Se.data=ae.data),O[W]=Se,X++}r.attributes=O,r.attributesNum=X,r.index=I}function g(){const _=r.newAttributes;for(let w=0,L=_.length;w<L;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){const L=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;L[_]=1,I[_]===0&&(s.enableVertexAttribArray(_),I[_]=1),O[_]!==w&&(s.vertexAttribDivisor(_,w),O[_]=w)}function S(){const _=r.newAttributes,w=r.enabledAttributes;for(let L=0,I=w.length;L<I;L++)w[L]!==_[L]&&(s.disableVertexAttribArray(L),w[L]=0)}function v(_,w,L,I,O,G,X){X===!0?s.vertexAttribIPointer(_,w,L,O,G):s.vertexAttribPointer(_,w,L,I,O,G)}function b(_,w,L,I){g();const O=I.attributes,G=L.getAttributes(),X=w.defaultAttributeValues;for(const ee in G){const W=G[ee];if(W.location>=0){let ie=O[ee];if(ie===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor)),ie!==void 0){const ae=ie.normalized,Se=ie.itemSize,Ze=e.get(ie);if(Ze===void 0)continue;const at=Ze.buffer,ft=Ze.type,pt=Ze.bytesPerElement,j=ft===s.INT||ft===s.UNSIGNED_INT||ie.gpuType===Wo;if(ie.isInterleavedBufferAttribute){const $=ie.data,fe=$.stride,Fe=ie.offset;if($.isInstancedInterleavedBuffer){for(let ye=0;ye<W.locationSize;ye++)p(W.location+ye,$.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye);s.bindBuffer(s.ARRAY_BUFFER,at);for(let ye=0;ye<W.locationSize;ye++)v(W.location+ye,Se/W.locationSize,ft,ae,fe*pt,(Fe+Se/W.locationSize*ye)*pt,j)}else{if(ie.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)p(W.location+$,ie.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let $=0;$<W.locationSize;$++)m(W.location+$);s.bindBuffer(s.ARRAY_BUFFER,at);for(let $=0;$<W.locationSize;$++)v(W.location+$,Se/W.locationSize,ft,ae,Se*pt,Se/W.locationSize*$*pt,j)}}else if(X!==void 0){const ae=X[ee];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(W.location,ae);break;case 3:s.vertexAttrib3fv(W.location,ae);break;case 4:s.vertexAttrib4fv(W.location,ae);break;default:s.vertexAttrib1fv(W.location,ae)}}}}S()}function A(){U();for(const _ in n){const w=n[_];for(const L in w){const I=w[L];for(const O in I)d(I[O].object),delete I[O];delete w[L]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;const w=n[_.id];for(const L in w){const I=w[L];for(const O in I)d(I[O].object),delete I[O];delete w[L]}delete n[_.id]}function C(_){for(const w in n){const L=n[w];if(L[_.id]===void 0)continue;const I=L[_.id];for(const O in I)d(I[O].object),delete I[O];delete L[_.id]}}function U(){y(),a=!0,r!==i&&(r=i,l(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Yp(s,e,t){let n;function i(l){n=l}function r(l,d){s.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,h){h!==0&&(s.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let x=0;x<h;x++)f+=d[x];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)a(l[x],d[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let x=0;for(let g=0;g<h;g++)x+=d[g]*u[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function $p(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==dn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const U=C===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Pn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==_n&&!U)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(ve("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:A,maxSamples:E}}function Zp(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new _i,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||x===null||x.length===0||r&&!m)r?d(null):l();else{const S=r?0:n,v=S*4;let b=p.clippingState||null;c.value=b,b=d(x,u,v,f);for(let A=0;A!==v;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,x){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const p=f+g*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=f;v!==g;++v,b+=4)a.copy(h[v]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Jp(s){let e=new WeakMap;function t(a,o){return o===so?a.mapping=ss:o===ro&&(a.mapping=rs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===so||o===ro)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Mu(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ii=4,dl=[.125,.215,.35,.446,.526,.582],Mi=20,Qp=256,Ps=new oc,ul=new Ce;let ka=null,Oa=0,Ba=0,za=!1;const em=new N;class fl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=em}=r;ka=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,Oa,Ba),this._renderer.xr.enabled=za,e.scissorTest=!1,Ji(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:us,format:dn,colorSpace:Wt,depthBuffer:!1},i=pl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pl(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=tm(r)),this._blurMaterial=im(r,e,t)}return i}_compileMaterial(e){const t=new $e(new ut,e);this._renderer.compile(t,Ps)}_sceneToCubeUV(e,t,n,i,r){const c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ul),h.toneMapping=ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new oi,new wt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let p=!1;const S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,p=!0):(m.color.copy(ul),p=!0);for(let v=0;v<6;v++){const b=v%3;b===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[v],r.y,r.z)):b===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[v]));const A=this._cubeSize;Ji(i,b*A,v>2?A:0,A,A),h.setRenderTarget(i),p&&h.render(g,c),h.render(e,c)}h.toneMapping=f,h.autoClear=u,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ss||e.mapping===rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ml());const r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Ji(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ps)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){const S=3*Math.max(this._cubeSize,16),v=4*this._cubeSize;this._ggxMaterial=nm(this._lodMax,S,v)}const a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-d*d),u=.05+l*.95,f=h*u,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-ii?n-x+ii:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=x-t,Ji(r,m,p,3*g,2*g),i.setRenderTarget(r),i.render(o,Ps),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,Ji(e,m,p,3*g,2*g),i.setRenderTarget(e),i.render(o,Ps)}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&He("blur direction must be either latitudinal or longitudinal!");const d=3,h=this._lodMeshes[i];h.material=l;const u=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),g=r/x,m=isFinite(r)?1+Math.floor(d*g):Mi;m>Mi&&ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let S=0;for(let C=0;C<Mi;++C){const U=C/g,y=Math.exp(-U*U/2);p.push(y),C===0?S+=y:C<m&&(S+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-n;const b=this._sizeLods[i],A=3*b*(i>v-ii?i-v+ii:0),E=4*(this._cubeSize-b);Ji(t,A,E,3*b,2*b),c.setRenderTarget(t),c.render(h,Ps)}}function tm(s){const e=[],t=[],n=[];let i=s;const r=s-ii+1+dl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-ii?c=dl[a-s+ii-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,x=6,g=3,m=2,p=1,S=new Float32Array(g*x*f),v=new Float32Array(m*x*f),b=new Float32Array(p*x*f);for(let E=0;E<f;E++){const C=E%3*2/3-1,U=E>2?0:-1,y=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];S.set(y,g*x*E),v.set(u,m*x*E);const _=[E,E,E,E,E,E];b.set(_,p*x*E)}const A=new ut;A.setAttribute("position",new At(S,g)),A.setAttribute("uv",new At(v,m)),A.setAttribute("faceIndex",new At(b,p)),n.push(new $e(A,null)),i>ii&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function pl(s,e,t){const n=new Ri(s,e,t);return n.texture.mapping=Zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ji(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function nm(s,e,t){return new qn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Qp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ia(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function im(s,e,t){const n=new Float32Array(Mi),i=new N(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ia(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ml(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ia(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function xl(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ia(){return`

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
	`}function sm(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===so||c===ro,d=c===ss||c===rs;if(l||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new fl(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&i(f)?(t===null&&(t=new fl(s)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rm(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&$s("WebGLRenderer: "+n+" extension not supported."),i}}}function am(s,e,t,n){const i={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function l(h){const u=[],f=h.index,x=h.attributes.position;let g=0;if(f!==null){const S=f.array;g=f.version;for(let v=0,b=S.length;v<b;v+=3){const A=S[v+0],E=S[v+1],C=S[v+2];u.push(A,E,E,C,C,A)}}else if(x!==void 0){const S=x.array;g=x.version;for(let v=0,b=S.length/3-1;v<b;v+=3){const A=v+0,E=v+1,C=v+2;u.push(A,E,E,C,C,A)}}else return;const m=new(hh(u)?mh:ph)(u,1);m.version=g;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function om(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,x){x!==0&&(s.drawElementsInstanced(n,f,r,u*a,x),t.update(f,n,x))}function d(u,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function h(u,f,x,g){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,g,0,x);let p=0;for(let S=0;S<x;S++)p+=f[S]*g[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function cm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function lm(s,e,t){const n=new WeakMap,i=new tt;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let v=0;f===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let b=o.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const E=new Float32Array(b*A*4*h),C=new dh(E,b,A,h);C.type=_n,C.needsUpdate=!0;const U=v*4;for(let _=0;_<h;_++){const w=m[_],L=p[_],I=S[_],O=b*A*4*_;for(let G=0;G<w.count;G++){const X=G*U;f===!0&&(i.fromBufferAttribute(w,G),E[O+X+0]=i.x,E[O+X+1]=i.y,E[O+X+2]=i.z,E[O+X+3]=0),x===!0&&(i.fromBufferAttribute(L,G),E[O+X+4]=i.x,E[O+X+5]=i.y,E[O+X+6]=i.z,E[O+X+7]=0),g===!0&&(i.fromBufferAttribute(I,G),E[O+X+8]=i.x,E[O+X+9]=i.y,E[O+X+10]=i.z,E[O+X+11]=I.itemSize===4?i.w:1)}}u={count:h,texture:C,size:new Ae(b,A)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];const x=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function hm(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return h}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Lh=new Ct,gl=new Sh(1,1),Ph=new dh,Ih=new ru,Dh=new _h,_l=[],vl=[],yl=new Float32Array(16),bl=new Float32Array(9),Ml=new Float32Array(4);function _s(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=_l[i];if(r===void 0&&(r=new Float32Array(i),_l[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Lt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function sa(s,e){let t=vl[e];t===void 0&&(t=new Int32Array(e),vl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function dm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function um(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function fm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function pm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function mm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;Ml.set(n),s.uniformMatrix2fv(this.addr,!1,Ml),Pt(t,n)}}function xm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;bl.set(n),s.uniformMatrix3fv(this.addr,!1,bl),Pt(t,n)}}function gm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;yl.set(n),s.uniformMatrix4fv(this.addr,!1,yl),Pt(t,n)}}function _m(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function vm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function ym(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function bm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function Mm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Sm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function Tm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function Em(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function wm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(gl.compareFunction=lh,r=gl):r=Lh,t.setTexture2D(e||r,i)}function Am(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ih,i)}function Rm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Dh,i)}function Cm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ph,i)}function Lm(s){switch(s){case 5126:return dm;case 35664:return um;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return xm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return bm;case 5125:return Mm;case 36294:return Sm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}function Pm(s,e){s.uniform1fv(this.addr,e)}function Im(s,e){const t=_s(e,this.size,2);s.uniform2fv(this.addr,t)}function Dm(s,e){const t=_s(e,this.size,3);s.uniform3fv(this.addr,t)}function Nm(s,e){const t=_s(e,this.size,4);s.uniform4fv(this.addr,t)}function Um(s,e){const t=_s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Fm(s,e){const t=_s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function km(s,e){const t=_s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Om(s,e){s.uniform1iv(this.addr,e)}function Bm(s,e){s.uniform2iv(this.addr,e)}function zm(s,e){s.uniform3iv(this.addr,e)}function Hm(s,e){s.uniform4iv(this.addr,e)}function Gm(s,e){s.uniform1uiv(this.addr,e)}function Vm(s,e){s.uniform2uiv(this.addr,e)}function Wm(s,e){s.uniform3uiv(this.addr,e)}function Xm(s,e){s.uniform4uiv(this.addr,e)}function qm(s,e,t){const n=this.cache,i=e.length,r=sa(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Lh,r[a])}function jm(s,e,t){const n=this.cache,i=e.length,r=sa(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ih,r[a])}function Km(s,e,t){const n=this.cache,i=e.length,r=sa(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Dh,r[a])}function Ym(s,e,t){const n=this.cache,i=e.length,r=sa(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ph,r[a])}function $m(s){switch(s){case 5126:return Pm;case 35664:return Im;case 35665:return Dm;case 35666:return Nm;case 35674:return Um;case 35675:return Fm;case 35676:return km;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Vm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Ym}}class Zm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lm(t.type)}}class Jm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$m(t.type)}}class Qm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function Sl(s,e){s.seq.push(e),s.map[e.id]=e}function ex(s,e,t){const n=s.name,i=n.length;for(Ha.lastIndex=0;;){const r=Ha.exec(n),a=Ha.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Sl(t,l===void 0?new Zm(o,s,e):new Jm(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Qm(o),Sl(t,h)),t=h}}}class Hr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);ex(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Tl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const tx=37297;let nx=0;function ix(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const El=new Oe;function sx(s){Je._getMatrix(El,Je.workingColorSpace,s);const e=`mat3( ${El.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case Wr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ix(s.getShaderSource(e),o)}else return r}function rx(s,e){const t=sx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ax(s,e){let t;switch(e){case xd:t="Linear";break;case gd:t="Reinhard";break;case _d:t="Cineon";break;case Jl:t="ACESFilmic";break;case yd:t="AgX";break;case bd:t="Neutral";break;case vd:t="Custom";break;default:ve("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pr=new N;function ox(){Je.getLuminanceCoefficients(Pr);const s=Pr.x.toFixed(4),e=Pr.y.toFixed(4),t=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function lx(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hx(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ks(s){return s!==""}function Al(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(s){return s.replace(dx,fx)}const ux=new Map;function fx(s,e){let t=ze[e];if(t===void 0){const n=ux.get(e);if(n!==void 0)t=ze[n],ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zo(t)}const px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cl(s){return s.replace(px,mx)}function mx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ll(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function gx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ss:case rs:e="ENVMAP_TYPE_CUBE";break;case Zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _x(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function vx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Zl:e="ENVMAP_BLENDING_MULTIPLY";break;case pd:e="ENVMAP_BLENDING_MIX";break;case md:e="ENVMAP_BLENDING_ADD";break}return e}function yx(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bx(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=xx(t),l=gx(t),d=_x(t),h=vx(t),u=yx(t),f=cx(t),x=lx(r),g=i.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ks).join(`
`),p.length>0&&(p+=`
`)):(m=[Ll(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[Ll(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?ze.tonemapping_pars_fragment:"",t.toneMapping!==ri?ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),a=zo(a),a=Al(a,t),a=Rl(a,t),o=zo(o),o=Al(o,t),o=Rl(o,t),a=Cl(a),o=Cl(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=S+m+a,b=S+p+o,A=Tl(i,i.VERTEX_SHADER,v),E=Tl(i,i.FRAGMENT_SHADER,b);i.attachShader(g,A),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function C(w){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(g)||"",I=i.getShaderInfoLog(A)||"",O=i.getShaderInfoLog(E)||"",G=L.trim(),X=I.trim(),ee=O.trim();let W=!0,ie=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,A,E);else{const ae=wl(i,A,"vertex"),Se=wl(i,E,"fragment");He("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+ae+`
`+Se)}else G!==""?ve("WebGLProgram: Program Info Log:",G):(X===""||ee==="")&&(ie=!1);ie&&(w.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:m},fragmentShader:{log:ee,prefix:p}})}i.deleteShader(A),i.deleteShader(E),U=new Hr(i,g),y=hx(i,g)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(g,tx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=E,this}let Mx=0;class Sx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Tx(e),t.set(e,n)),n}}class Tx{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}}function Ex(s,e,t,n,i,r,a){const o=new uh,c=new Sx,l=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,w,L,I){const O=L.fog,G=I.geometry,X=y.isMeshStandardMaterial?L.environment:null,ee=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),W=ee&&ee.mapping===Zr?ee.image.height:null,ie=x[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&ve("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ae=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=ae!==void 0?ae.length:0;let Ze=0;G.morphAttributes.position!==void 0&&(Ze=1),G.morphAttributes.normal!==void 0&&(Ze=2),G.morphAttributes.color!==void 0&&(Ze=3);let at,ft,pt,j;if(ie){const ot=An[ie];at=ot.vertexShader,ft=ot.fragmentShader}else at=y.vertexShader,ft=y.fragmentShader,c.update(y),pt=c.getVertexShaderID(y),j=c.getFragmentShaderID(y);const $=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,Xe=!!y.map,Dt=!!y.matcap,Ve=!!ee,_t=!!y.aoMap,P=!!y.lightMap,qe=!!y.bumpMap,je=!!y.normalMap,mt=!!y.displacementMap,xe=!!y.emissiveMap,yt=!!y.metalnessMap,Me=!!y.roughnessMap,Ue=y.anisotropy>0,R=y.clearcoat>0,M=y.dispersion>0,B=y.iridescence>0,q=y.sheen>0,Y=y.transmission>0,V=Ue&&!!y.anisotropyMap,_e=R&&!!y.clearcoatMap,ce=R&&!!y.clearcoatNormalMap,Te=R&&!!y.clearcoatRoughnessMap,ge=B&&!!y.iridescenceMap,Z=B&&!!y.iridescenceThicknessMap,ne=q&&!!y.sheenColorMap,Le=q&&!!y.sheenRoughnessMap,we=!!y.specularMap,de=!!y.specularColorMap,Ie=!!y.specularIntensityMap,D=Y&&!!y.transmissionMap,le=Y&&!!y.thicknessMap,se=!!y.gradientMap,re=!!y.alphaMap,J=y.alphaTest>0,K=!!y.alphaHash,pe=!!y.extensions;let Ne=ri;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ne=s.toneMapping);const xt={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:ft,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Wt,alphaToCoverage:!!y.alphaToCoverage,map:Xe,matcap:Dt,envMap:Ve,envMapMode:Ve&&ee.mapping,envMapCubeUVHeight:W,aoMap:_t,lightMap:P,bumpMap:qe,normalMap:je,displacementMap:u&&mt,emissiveMap:xe,normalMapObjectSpace:je&&y.normalMapType===Ad,normalMapTangentSpace:je&&y.normalMapType===ch,metalnessMap:yt,roughnessMap:Me,anisotropy:Ue,anisotropyMap:V,clearcoat:R,clearcoatMap:_e,clearcoatNormalMap:ce,clearcoatRoughnessMap:Te,dispersion:M,iridescence:B,iridescenceMap:ge,iridescenceThicknessMap:Z,sheen:q,sheenColorMap:ne,sheenRoughnessMap:Le,specularMap:we,specularColorMap:de,specularIntensityMap:Ie,transmission:Y,transmissionMap:D,thicknessMap:le,gradientMap:se,opaque:y.transparent===!1&&y.blending===si&&y.alphaToCoverage===!1,alphaMap:re,alphaTest:J,alphaHash:K,combine:y.combine,mapUv:Xe&&g(y.map.channel),aoMapUv:_t&&g(y.aoMap.channel),lightMapUv:P&&g(y.lightMap.channel),bumpMapUv:qe&&g(y.bumpMap.channel),normalMapUv:je&&g(y.normalMap.channel),displacementMapUv:mt&&g(y.displacementMap.channel),emissiveMapUv:xe&&g(y.emissiveMap.channel),metalnessMapUv:yt&&g(y.metalnessMap.channel),roughnessMapUv:Me&&g(y.roughnessMap.channel),anisotropyMapUv:V&&g(y.anisotropyMap.channel),clearcoatMapUv:_e&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Le&&g(y.sheenRoughnessMap.channel),specularMapUv:we&&g(y.specularMap.channel),specularColorMapUv:de&&g(y.specularColorMap.channel),specularIntensityMapUv:Ie&&g(y.specularIntensityMap.channel),transmissionMapUv:D&&g(y.transmissionMap.channel),thicknessMapUv:le&&g(y.thicknessMap.channel),alphaMapUv:re&&g(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(je||Ue),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Xe||re),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ze,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Xe&&y.map.isVideoTexture===!0&&Je.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&Je.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ht,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:pe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&y.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function p(y){const _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(const w in y.defines)_.push(w),_.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(S(_,y),v(_,y),_.push(s.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function S(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function v(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){const _=x[y.type];let w;if(_){const L=An[_];w=_u.clone(L.uniforms)}else w=y.uniforms;return w}function A(y,_){let w;for(let L=0,I=d.length;L<I;L++){const O=d[L];if(O.cacheKey===_){w=O,++w.usedTimes;break}}return w===void 0&&(w=new bx(s,_,y,r),d.push(w)),w}function E(y){if(--y.usedTimes===0){const _=d.indexOf(y);d[_]=d[d.length-1],d.pop(),y.destroy()}}function C(y){c.remove(y)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:d,dispose:U}}function wx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ax(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Pl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Il(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,u,f,x,g,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function o(h,u,f,x,g,m){const p=a(h,u,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,u,f,x,g,m){const p=a(h,u,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||Ax),n.length>1&&n.sort(u||Pl),i.length>1&&i.sort(u||Pl)}function d(){for(let h=e,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:d,sort:l}}function Rx(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Il,s.set(n,[a])):i>=r.length?(a=new Il,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Cx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ce};break;case"SpotLight":t={position:new N,direction:new N,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Lx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Px=0;function Ix(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Dx(s){const e=new Cx,t=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,r=new Be,a=new Be;function o(l){let d=0,h=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,S=0,v=0,b=0,A=0,E=0,C=0;l.sort(Ix);for(let y=0,_=l.length;y<_;y++){const w=l[y],L=w.color,I=w.intensity,O=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=L.r*I,h+=L.g*I,u+=L.b*I;else if(w.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(w.sh.coefficients[X],I);C++}else if(w.isDirectionalLight){const X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const ee=w.shadow,W=t.get(w);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=w.shadow.matrix,S++}n.directional[f]=X,f++}else if(w.isSpotLight){const X=e.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(L).multiplyScalar(I),X.distance=O,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,n.spot[g]=X;const ee=w.shadow;if(w.map&&(n.spotLightMap[A]=w.map,A++,ee.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[g]=ee.matrix,w.castShadow){const W=t.get(w);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=G,b++}g++}else if(w.isRectAreaLight){const X=e.get(w);X.color.copy(L).multiplyScalar(I),X.halfWidth.set(w.width*.5,0,0),X.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=X,m++}else if(w.isPointLight){const X=e.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){const ee=w.shadow,W=t.get(w);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=w.shadow.matrix,v++}n.point[x]=X,x++}else if(w.isHemisphereLight){const X=e.get(w);X.skyColor.copy(w.color).multiplyScalar(I),X.groundColor.copy(w.groundColor).multiplyScalar(I),n.hemi[p]=X,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const U=n.hash;(U.directionalLength!==f||U.pointLength!==x||U.spotLength!==g||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==v||U.numSpotShadows!==b||U.numSpotMaps!==A||U.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,U.directionalLength=f,U.pointLength=x,U.spotLength=g,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=v,U.numSpotShadows=b,U.numSpotMaps=A,U.numLightProbes=C,n.version=Px++)}function c(l,d){let h=0,u=0,f=0,x=0,g=0;const m=d.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const v=l[p];if(v.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(v.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Dl(s){const e=new Dx(s),t=[],n=[];function i(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Nx(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Dl(s),e.set(i,[o])):r>=a.length?(o=new Dl(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fx=`uniform sampler2D shadow_pass;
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
}`;function kx(s,e,t){let n=new ic;const i=new Ae,r=new Ae,a=new tt,o=new Du({depthPacking:wd}),c=new Nu,l={},d=t.maxTextureSize,h={[Ln]:Kt,[Kt]:Ln,[Ht]:Ht},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Ux,fragmentShader:Fx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new ut;x.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new $e(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let p=this.type;this.render=function(E,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const y=s.getRenderTarget(),_=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Wn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Hn&&this.type===Hn,O=p===Hn&&this.type!==Hn;for(let G=0,X=E.length;G<X;G++){const ee=E[G],W=ee.shadow;if(W===void 0){ve("WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ie=W.getFrameExtents();if(i.multiply(ie),r.copy(W.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/ie.x),i.x=r.x*ie.x,W.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/ie.y),i.y=r.y*ie.y,W.mapSize.y=r.y)),W.map===null||I===!0||O===!0){const Se=this.type!==Hn?{minFilter:Vt,magFilter:Vt}:{};W.map!==null&&W.map.dispose(),W.map=new Ri(i.x,i.y,Se),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const ae=W.getViewportCount();for(let Se=0;Se<ae;Se++){const Ze=W.getViewport(Se);a.set(r.x*Ze.x,r.y*Ze.y,r.x*Ze.z,r.y*Ze.w),L.viewport(a),W.updateMatrices(ee,Se),n=W.getFrustum(),b(C,U,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Hn&&S(W,U),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,_,w)};function S(E,C){const U=e.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ri(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,U,u,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,U,f,g,null)}function v(E,C,U,y){let _=null;const w=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)_=w;else if(_=U.isPointLight===!0?c:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const L=_.uuid,I=C.uuid;let O=l[L];O===void 0&&(O={},l[L]=O);let G=O[I];G===void 0&&(G=_.clone(),O[I]=G,C.addEventListener("dispose",A)),_=G}if(_.visible=C.visible,_.wireframe=C.wireframe,y===Hn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:h[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const L=s.properties.get(_);L.light=U}return _}function b(E,C,U,y,_){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Hn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);const I=e.update(E),O=E.material;if(Array.isArray(O)){const G=I.groups;for(let X=0,ee=G.length;X<ee;X++){const W=G[X],ie=O[W.materialIndex];if(ie&&ie.visible){const ae=v(E,ie,y,_);E.onBeforeShadow(s,E,C,U,I,ae,W),s.renderBufferDirect(U,null,I,ae,E,W),E.onAfterShadow(s,E,C,U,I,ae,W)}}}else if(O.visible){const G=v(E,O,y,_);E.onBeforeShadow(s,E,C,U,I,G,null),s.renderBufferDirect(U,null,I,G,E,null),E.onAfterShadow(s,E,C,U,I,G,null)}}const L=E.children;for(let I=0,O=L.length;I<O;I++)b(L[I],C,U,y,_)}function A(E){E.target.removeEventListener("dispose",A);for(const U in l){const y=l[U],_=E.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}const Ox={[Za]:Ja,[Qa]:no,[eo]:io,[is]:to,[Ja]:Za,[no]:Qa,[io]:eo,[to]:is};function Bx(s,e){function t(){let D=!1;const le=new tt;let se=null;const re=new tt(0,0,0,0);return{setMask:function(J){se!==J&&!D&&(s.colorMask(J,J,J,J),se=J)},setLocked:function(J){D=J},setClear:function(J,K,pe,Ne,xt){xt===!0&&(J*=Ne,K*=Ne,pe*=Ne),le.set(J,K,pe,Ne),re.equals(le)===!1&&(s.clearColor(J,K,pe,Ne),re.copy(le))},reset:function(){D=!1,se=null,re.set(-1,0,0,0)}}}function n(){let D=!1,le=!1,se=null,re=null,J=null;return{setReversed:function(K){if(le!==K){const pe=e.get("EXT_clip_control");K?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),le=K;const Ne=J;J=null,this.setClear(Ne)}},getReversed:function(){return le},setTest:function(K){K?$(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(K){se!==K&&!D&&(s.depthMask(K),se=K)},setFunc:function(K){if(le&&(K=Ox[K]),re!==K){switch(K){case Za:s.depthFunc(s.NEVER);break;case Ja:s.depthFunc(s.ALWAYS);break;case Qa:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case eo:s.depthFunc(s.EQUAL);break;case to:s.depthFunc(s.GEQUAL);break;case no:s.depthFunc(s.GREATER);break;case io:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=K}},setLocked:function(K){D=K},setClear:function(K){J!==K&&(le&&(K=1-K),s.clearDepth(K),J=K)},reset:function(){D=!1,se=null,re=null,J=null,le=!1}}}function i(){let D=!1,le=null,se=null,re=null,J=null,K=null,pe=null,Ne=null,xt=null;return{setTest:function(ot){D||(ot?$(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(ot){le!==ot&&!D&&(s.stencilMask(ot),le=ot)},setFunc:function(ot,En,fn){(se!==ot||re!==En||J!==fn)&&(s.stencilFunc(ot,En,fn),se=ot,re=En,J=fn)},setOp:function(ot,En,fn){(K!==ot||pe!==En||Ne!==fn)&&(s.stencilOp(ot,En,fn),K=ot,pe=En,Ne=fn)},setLocked:function(ot){D=ot},setClear:function(ot){xt!==ot&&(s.clearStencil(ot),xt=ot)},reset:function(){D=!1,le=null,se=null,re=null,J=null,K=null,pe=null,Ne=null,xt=null}}}const r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],x=null,g=!1,m=null,p=null,S=null,v=null,b=null,A=null,E=null,C=new Ce(0,0,0),U=0,y=!1,_=null,w=null,L=null,I=null,O=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ee=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=ee>=2);let ie=null,ae={};const Se=s.getParameter(s.SCISSOR_BOX),Ze=s.getParameter(s.VIEWPORT),at=new tt().fromArray(Se),ft=new tt().fromArray(Ze);function pt(D,le,se,re){const J=new Uint8Array(4),K=s.createTexture();s.bindTexture(D,K),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pe=0;pe<se;pe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(le+pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return K}const j={};j[s.TEXTURE_2D]=pt(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=pt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=pt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=pt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(s.DEPTH_TEST),a.setFunc(is),qe(!1),je(gc),$(s.CULL_FACE),_t(Wn);function $(D){d[D]!==!0&&(s.enable(D),d[D]=!0)}function fe(D){d[D]!==!1&&(s.disable(D),d[D]=!1)}function Fe(D,le){return h[D]!==le?(s.bindFramebuffer(D,le),h[D]=le,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=le),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=le),!0):!1}function ye(D,le){let se=f,re=!1;if(D){se=u.get(le),se===void 0&&(se=[],u.set(le,se));const J=D.textures;if(se.length!==J.length||se[0]!==s.COLOR_ATTACHMENT0){for(let K=0,pe=J.length;K<pe;K++)se[K]=s.COLOR_ATTACHMENT0+K;se.length=J.length,re=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,re=!0);re&&s.drawBuffers(se)}function Xe(D){return x!==D?(s.useProgram(D),x=D,!0):!1}const Dt={[yi]:s.FUNC_ADD,[Zh]:s.FUNC_SUBTRACT,[Jh]:s.FUNC_REVERSE_SUBTRACT};Dt[Qh]=s.MIN,Dt[ed]=s.MAX;const Ve={[td]:s.ZERO,[nd]:s.ONE,[id]:s.SRC_COLOR,[Ya]:s.SRC_ALPHA,[ld]:s.SRC_ALPHA_SATURATE,[od]:s.DST_COLOR,[rd]:s.DST_ALPHA,[sd]:s.ONE_MINUS_SRC_COLOR,[$a]:s.ONE_MINUS_SRC_ALPHA,[cd]:s.ONE_MINUS_DST_COLOR,[ad]:s.ONE_MINUS_DST_ALPHA,[hd]:s.CONSTANT_COLOR,[dd]:s.ONE_MINUS_CONSTANT_COLOR,[ud]:s.CONSTANT_ALPHA,[fd]:s.ONE_MINUS_CONSTANT_ALPHA};function _t(D,le,se,re,J,K,pe,Ne,xt,ot){if(D===Wn){g===!0&&(fe(s.BLEND),g=!1);return}if(g===!1&&($(s.BLEND),g=!0),D!==$h){if(D!==m||ot!==y){if((p!==yi||b!==yi)&&(s.blendEquation(s.FUNC_ADD),p=yi,b=yi),ot)switch(D){case si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vt:s.blendFunc(s.ONE,s.ONE);break;case _c:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:He("WebGLState: Invalid blending: ",D);break}else switch(D){case si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _c:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",D);break}S=null,v=null,A=null,E=null,C.set(0,0,0),U=0,m=D,y=ot}return}J=J||le,K=K||se,pe=pe||re,(le!==p||J!==b)&&(s.blendEquationSeparate(Dt[le],Dt[J]),p=le,b=J),(se!==S||re!==v||K!==A||pe!==E)&&(s.blendFuncSeparate(Ve[se],Ve[re],Ve[K],Ve[pe]),S=se,v=re,A=K,E=pe),(Ne.equals(C)===!1||xt!==U)&&(s.blendColor(Ne.r,Ne.g,Ne.b,xt),C.copy(Ne),U=xt),m=D,y=!1}function P(D,le){D.side===Ht?fe(s.CULL_FACE):$(s.CULL_FACE);let se=D.side===Kt;le&&(se=!se),qe(se),D.blending===si&&D.transparent===!1?_t(Wn):_t(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const re=D.stencilWrite;o.setTest(re),re&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function qe(D){_!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),_=D)}function je(D){D!==Kh?($(s.CULL_FACE),D!==w&&(D===gc?s.cullFace(s.BACK):D===Yh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),w=D}function mt(D){D!==L&&(X&&s.lineWidth(D),L=D)}function xe(D,le,se){D?($(s.POLYGON_OFFSET_FILL),(I!==le||O!==se)&&(s.polygonOffset(le,se),I=le,O=se)):fe(s.POLYGON_OFFSET_FILL)}function yt(D){D?$(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function Me(D){D===void 0&&(D=s.TEXTURE0+G-1),ie!==D&&(s.activeTexture(D),ie=D)}function Ue(D,le,se){se===void 0&&(ie===null?se=s.TEXTURE0+G-1:se=ie);let re=ae[se];re===void 0&&(re={type:void 0,texture:void 0},ae[se]=re),(re.type!==D||re.texture!==le)&&(ie!==se&&(s.activeTexture(se),ie=se),s.bindTexture(D,le||j[D]),re.type=D,re.texture=le)}function R(){const D=ae[ie];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function q(){try{s.texSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Y(){try{s.texSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function V(){try{s.compressedTexSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function _e(){try{s.compressedTexSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function ce(){try{s.texStorage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Te(){try{s.texStorage3D(...arguments)}catch(D){D("WebGLState:",D)}}function ge(){try{s.texImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Z(){try{s.texImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function ne(D){at.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),at.copy(D))}function Le(D){ft.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function we(D,le){let se=l.get(le);se===void 0&&(se=new WeakMap,l.set(le,se));let re=se.get(D);re===void 0&&(re=s.getUniformBlockIndex(le,D.name),se.set(D,re))}function de(D,le){const re=l.get(le).get(D);c.get(le)!==re&&(s.uniformBlockBinding(le,re,D.__bindingPointIndex),c.set(le,re))}function Ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},ie=null,ae={},h={},u=new WeakMap,f=[],x=null,g=!1,m=null,p=null,S=null,v=null,b=null,A=null,E=null,C=new Ce(0,0,0),U=0,y=!1,_=null,w=null,L=null,I=null,O=null,at.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:fe,bindFramebuffer:Fe,drawBuffers:ye,useProgram:Xe,setBlending:_t,setMaterial:P,setFlipSided:qe,setCullFace:je,setLineWidth:mt,setPolygonOffset:xe,setScissorTest:yt,activeTexture:Me,bindTexture:Ue,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:B,texImage2D:ge,texImage3D:Z,updateUBOMapping:we,uniformBlockBinding:de,texStorage2D:ce,texStorage3D:Te,texSubImage2D:q,texSubImage3D:Y,compressedTexSubImage2D:V,compressedTexSubImage3D:_e,scissor:ne,viewport:Le,reset:Ie}}function zx(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,M){return f?new OffscreenCanvas(R,M):Ys("canvas")}function g(R,M,B){let q=1;const Y=Ue(R);if((Y.width>B||Y.height>B)&&(q=B/Math.max(Y.width,Y.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const V=Math.floor(q*Y.width),_e=Math.floor(q*Y.height);h===void 0&&(h=x(V,_e));const ce=M?x(V,_e):h;return ce.width=V,ce.height=_e,ce.getContext("2d").drawImage(R,0,0,V,_e),ve("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+V+"x"+_e+")."),ce}else return"data"in R&&ve("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,M,B,q,Y=!1){if(R!==null){if(s[R]!==void 0)return s[R];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let V=M;if(M===s.RED&&(B===s.FLOAT&&(V=s.R32F),B===s.HALF_FLOAT&&(V=s.R16F),B===s.UNSIGNED_BYTE&&(V=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(V=s.R8UI),B===s.UNSIGNED_SHORT&&(V=s.R16UI),B===s.UNSIGNED_INT&&(V=s.R32UI),B===s.BYTE&&(V=s.R8I),B===s.SHORT&&(V=s.R16I),B===s.INT&&(V=s.R32I)),M===s.RG&&(B===s.FLOAT&&(V=s.RG32F),B===s.HALF_FLOAT&&(V=s.RG16F),B===s.UNSIGNED_BYTE&&(V=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(V=s.RG8UI),B===s.UNSIGNED_SHORT&&(V=s.RG16UI),B===s.UNSIGNED_INT&&(V=s.RG32UI),B===s.BYTE&&(V=s.RG8I),B===s.SHORT&&(V=s.RG16I),B===s.INT&&(V=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(V=s.RGB8UI),B===s.UNSIGNED_SHORT&&(V=s.RGB16UI),B===s.UNSIGNED_INT&&(V=s.RGB32UI),B===s.BYTE&&(V=s.RGB8I),B===s.SHORT&&(V=s.RGB16I),B===s.INT&&(V=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),B===s.UNSIGNED_INT&&(V=s.RGBA32UI),B===s.BYTE&&(V=s.RGBA8I),B===s.SHORT&&(V=s.RGBA16I),B===s.INT&&(V=s.RGBA32I)),M===s.RGB&&(B===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),M===s.RGBA){const _e=Y?Wr:Je.getTransfer(q);B===s.FLOAT&&(V=s.RGBA32F),B===s.HALF_FLOAT&&(V=s.RGBA16F),B===s.UNSIGNED_BYTE&&(V=_e===lt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function b(R,M){let B;return R?M===null||M===Ai||M===Ws?B=s.DEPTH24_STENCIL8:M===_n?B=s.DEPTH32F_STENCIL8:M===Vs&&(B=s.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===Ws?B=s.DEPTH_COMPONENT24:M===_n?B=s.DEPTH_COMPONENT32F:M===Vs&&(B=s.DEPTH_COMPONENT16),B}function A(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==Gt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function E(R){const M=R.target;M.removeEventListener("dispose",E),U(M),M.isVideoTexture&&d.delete(M)}function C(R){const M=R.target;M.removeEventListener("dispose",C),_(M)}function U(R){const M=n.get(R);if(M.__webglInit===void 0)return;const B=R.source,q=u.get(B);if(q){const Y=q[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&y(R),Object.keys(q).length===0&&u.delete(B)}n.remove(R)}function y(R){const M=n.get(R);s.deleteTexture(M.__webglTexture);const B=R.source,q=u.get(B);delete q[M.__cacheKey],a.memory.textures--}function _(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let Y=0;Y<M.__webglFramebuffer[q].length;Y++)s.deleteFramebuffer(M.__webglFramebuffer[q][Y]);else s.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)s.deleteFramebuffer(M.__webglFramebuffer[q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=R.textures;for(let q=0,Y=B.length;q<Y;q++){const V=n.get(B[q]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(B[q])}n.remove(R)}let w=0;function L(){w=0}function I(){const R=w;return R>=i.maxTextures&&ve("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),w+=1,R}function O(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function G(R,M){const B=n.get(R);if(R.isVideoTexture&&yt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const q=R.image;if(q===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{j(B,R,M);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function X(R,M){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){j(B,R,M);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function ee(R,M){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){j(B,R,M);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function W(R,M){const B=n.get(R);if(R.version>0&&B.__version!==R.version){$(B,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const ie={[wi]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[Vr]:s.MIRRORED_REPEAT},ae={[Vt]:s.NEAREST,[eh]:s.NEAREST_MIPMAP_NEAREST,[Fs]:s.NEAREST_MIPMAP_LINEAR,[Gt]:s.LINEAR,[Fr]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},Se={[Rd]:s.NEVER,[Nd]:s.ALWAYS,[Cd]:s.LESS,[lh]:s.LEQUAL,[Ld]:s.EQUAL,[Dd]:s.GEQUAL,[Pd]:s.GREATER,[Id]:s.NOTEQUAL};function Ze(R,M){if(M.type===_n&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Gt||M.magFilter===Fr||M.magFilter===Fs||M.magFilter===Gn||M.minFilter===Gt||M.minFilter===Fr||M.minFilter===Fs||M.minFilter===Gn)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ie[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ie[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ie[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ae[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ae[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vt||M.minFilter!==Fs&&M.minFilter!==Gn||M.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function at(R,M){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",E));const q=M.source;let Y=u.get(q);Y===void 0&&(Y={},u.set(q,Y));const V=O(M);if(V!==R.__cacheKey){Y[V]===void 0&&(Y[V]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Y[V].usedTimes++;const _e=Y[R.__cacheKey];_e!==void 0&&(Y[R.__cacheKey].usedTimes--,_e.usedTimes===0&&y(M)),R.__cacheKey=V,R.__webglTexture=Y[V].texture}return B}function ft(R,M,B){return Math.floor(Math.floor(R/B)/M)}function pt(R,M,B,q){const V=R.updateRanges;if(V.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,B,q,M.data);else{V.sort((Z,ne)=>Z.start-ne.start);let _e=0;for(let Z=1;Z<V.length;Z++){const ne=V[_e],Le=V[Z],we=ne.start+ne.count,de=ft(Le.start,M.width,4),Ie=ft(ne.start,M.width,4);Le.start<=we+1&&de===Ie&&ft(Le.start+Le.count-1,M.width,4)===de?ne.count=Math.max(ne.count,Le.start+Le.count-ne.start):(++_e,V[_e]=Le)}V.length=_e+1;const ce=s.getParameter(s.UNPACK_ROW_LENGTH),Te=s.getParameter(s.UNPACK_SKIP_PIXELS),ge=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Z=0,ne=V.length;Z<ne;Z++){const Le=V[Z],we=Math.floor(Le.start/4),de=Math.ceil(Le.count/4),Ie=we%M.width,D=Math.floor(we/M.width),le=de,se=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,Ie,D,le,se,B,q,M.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ce),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),s.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function j(R,M,B){let q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=s.TEXTURE_3D);const Y=at(R,M),V=M.source;t.bindTexture(q,R.__webglTexture,s.TEXTURE0+B);const _e=n.get(V);if(V.version!==_e.__version||Y===!0){t.activeTexture(s.TEXTURE0+B);const ce=Je.getPrimaries(Je.workingColorSpace),Te=M.colorSpace===ti?null:Je.getPrimaries(M.colorSpace),ge=M.colorSpace===ti||ce===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Z=g(M.image,!1,i.maxTextureSize);Z=Me(M,Z);const ne=r.convert(M.format,M.colorSpace),Le=r.convert(M.type);let we=v(M.internalFormat,ne,Le,M.colorSpace,M.isVideoTexture);Ze(q,M);let de;const Ie=M.mipmaps,D=M.isVideoTexture!==!0,le=_e.__version===void 0||Y===!0,se=V.dataReady,re=A(M,Z);if(M.isDepthTexture)we=b(M.format===qs,M.type),le&&(D?t.texStorage2D(s.TEXTURE_2D,1,we,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,we,Z.width,Z.height,0,ne,Le,null));else if(M.isDataTexture)if(Ie.length>0){D&&le&&t.texStorage2D(s.TEXTURE_2D,re,we,Ie[0].width,Ie[0].height);for(let J=0,K=Ie.length;J<K;J++)de=Ie[J],D?se&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,de.width,de.height,ne,Le,de.data):t.texImage2D(s.TEXTURE_2D,J,we,de.width,de.height,0,ne,Le,de.data);M.generateMipmaps=!1}else D?(le&&t.texStorage2D(s.TEXTURE_2D,re,we,Z.width,Z.height),se&&pt(M,Z,ne,Le)):t.texImage2D(s.TEXTURE_2D,0,we,Z.width,Z.height,0,ne,Le,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,we,Ie[0].width,Ie[0].height,Z.depth);for(let J=0,K=Ie.length;J<K;J++)if(de=Ie[J],M.format!==dn)if(ne!==null)if(D){if(se)if(M.layerUpdates.size>0){const pe=hl(de.width,de.height,M.format,M.type);for(const Ne of M.layerUpdates){const xt=de.data.subarray(Ne*pe/de.data.BYTES_PER_ELEMENT,(Ne+1)*pe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,Ne,de.width,de.height,1,ne,xt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,de.width,de.height,Z.depth,ne,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,we,de.width,de.height,Z.depth,0,de.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,de.width,de.height,Z.depth,ne,Le,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,we,de.width,de.height,Z.depth,0,ne,Le,de.data)}else{D&&le&&t.texStorage2D(s.TEXTURE_2D,re,we,Ie[0].width,Ie[0].height);for(let J=0,K=Ie.length;J<K;J++)de=Ie[J],M.format!==dn?ne!==null?D?se&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,de.width,de.height,ne,de.data):t.compressedTexImage2D(s.TEXTURE_2D,J,we,de.width,de.height,0,de.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?se&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,de.width,de.height,ne,Le,de.data):t.texImage2D(s.TEXTURE_2D,J,we,de.width,de.height,0,ne,Le,de.data)}else if(M.isDataArrayTexture)if(D){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,we,Z.width,Z.height,Z.depth),se)if(M.layerUpdates.size>0){const J=hl(Z.width,Z.height,M.format,M.type);for(const K of M.layerUpdates){const pe=Z.data.subarray(K*J/Z.data.BYTES_PER_ELEMENT,(K+1)*J/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,Z.width,Z.height,1,ne,Le,pe)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ne,Le,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,Z.width,Z.height,Z.depth,0,ne,Le,Z.data);else if(M.isData3DTexture)D?(le&&t.texStorage3D(s.TEXTURE_3D,re,we,Z.width,Z.height,Z.depth),se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ne,Le,Z.data)):t.texImage3D(s.TEXTURE_3D,0,we,Z.width,Z.height,Z.depth,0,ne,Le,Z.data);else if(M.isFramebufferTexture){if(le)if(D)t.texStorage2D(s.TEXTURE_2D,re,we,Z.width,Z.height);else{let J=Z.width,K=Z.height;for(let pe=0;pe<re;pe++)t.texImage2D(s.TEXTURE_2D,pe,we,J,K,0,ne,Le,null),J>>=1,K>>=1}}else if(Ie.length>0){if(D&&le){const J=Ue(Ie[0]);t.texStorage2D(s.TEXTURE_2D,re,we,J.width,J.height)}for(let J=0,K=Ie.length;J<K;J++)de=Ie[J],D?se&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ne,Le,de):t.texImage2D(s.TEXTURE_2D,J,we,ne,Le,de);M.generateMipmaps=!1}else if(D){if(le){const J=Ue(Z);t.texStorage2D(s.TEXTURE_2D,re,we,J.width,J.height)}se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne,Le,Z)}else t.texImage2D(s.TEXTURE_2D,0,we,ne,Le,Z);m(M)&&p(q),_e.__version=V.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function $(R,M,B){if(M.image.length!==6)return;const q=at(R,M),Y=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);const V=n.get(Y);if(Y.version!==V.__version||q===!0){t.activeTexture(s.TEXTURE0+B);const _e=Je.getPrimaries(Je.workingColorSpace),ce=M.colorSpace===ti?null:Je.getPrimaries(M.colorSpace),Te=M.colorSpace===ti||_e===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const ge=M.isCompressedTexture||M.image[0].isCompressedTexture,Z=M.image[0]&&M.image[0].isDataTexture,ne=[];for(let K=0;K<6;K++)!ge&&!Z?ne[K]=g(M.image[K],!0,i.maxCubemapSize):ne[K]=Z?M.image[K].image:M.image[K],ne[K]=Me(M,ne[K]);const Le=ne[0],we=r.convert(M.format,M.colorSpace),de=r.convert(M.type),Ie=v(M.internalFormat,we,de,M.colorSpace),D=M.isVideoTexture!==!0,le=V.__version===void 0||q===!0,se=Y.dataReady;let re=A(M,Le);Ze(s.TEXTURE_CUBE_MAP,M);let J;if(ge){D&&le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Ie,Le.width,Le.height);for(let K=0;K<6;K++){J=ne[K].mipmaps;for(let pe=0;pe<J.length;pe++){const Ne=J[pe];M.format!==dn?we!==null?D?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,0,0,Ne.width,Ne.height,we,Ne.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,Ie,Ne.width,Ne.height,0,Ne.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,0,0,Ne.width,Ne.height,we,de,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,Ie,Ne.width,Ne.height,0,we,de,Ne.data)}}}else{if(J=M.mipmaps,D&&le){J.length>0&&re++;const K=Ue(ne[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Ie,K.width,K.height)}for(let K=0;K<6;K++)if(Z){D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ne[K].width,ne[K].height,we,de,ne[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ie,ne[K].width,ne[K].height,0,we,de,ne[K].data);for(let pe=0;pe<J.length;pe++){const xt=J[pe].image[K].image;D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,0,0,xt.width,xt.height,we,de,xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,Ie,xt.width,xt.height,0,we,de,xt.data)}}else{D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,we,de,ne[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ie,we,de,ne[K]);for(let pe=0;pe<J.length;pe++){const Ne=J[pe];D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,0,0,we,de,Ne.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,Ie,we,de,Ne.image[K])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),V.__version=Y.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function fe(R,M,B,q,Y,V){const _e=r.convert(B.format,B.colorSpace),ce=r.convert(B.type),Te=v(B.internalFormat,_e,ce,B.colorSpace),ge=n.get(M),Z=n.get(B);if(Z.__renderTarget=M,!ge.__hasExternalTextures){const ne=Math.max(1,M.width>>V),Le=Math.max(1,M.height>>V);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?t.texImage3D(Y,V,Te,ne,Le,M.depth,0,_e,ce,null):t.texImage2D(Y,V,Te,ne,Le,0,_e,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,Y,Z.__webglTexture,0,mt(M)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,Y,Z.__webglTexture,V),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(R,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const q=M.depthTexture,Y=q&&q.isDepthTexture?q.type:null,V=b(M.stencilBuffer,Y),_e=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=mt(M);xe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,V,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,V,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,V,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,R)}else{const q=M.textures;for(let Y=0;Y<q.length;Y++){const V=q[Y],_e=r.convert(V.format,V.colorSpace),ce=r.convert(V.type),Te=v(V.internalFormat,_e,ce,V.colorSpace),ge=mt(M);B&&xe(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,Te,M.width,M.height):xe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,Te,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Te,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(M.depthTexture);q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const Y=q.__webglTexture,V=mt(M);if(M.depthTexture.format===Xs)xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0);else if(M.depthTexture.format===qs)xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Xe(R){const M=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){const Y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",Y)};q.addEventListener("dispose",Y),M.__depthDisposeCallback=Y}M.__boundDepthTexture=q}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?ye(M.__webglFramebuffer[0],R):ye(M.__webglFramebuffer,R)}else if(B){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=s.createRenderbuffer(),Fe(M.__webglDepthbuffer[q],R,!1);else{const Y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,V)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Fe(M.__webglDepthbuffer,R,!1);else{const Y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,V)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(R,M,B){const q=n.get(R);M!==void 0&&fe(q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Xe(R)}function Ve(R){const M=R.texture,B=n.get(R),q=n.get(M);R.addEventListener("dispose",C);const Y=R.textures,V=R.isWebGLCubeRenderTarget===!0,_e=Y.length>1;if(_e||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=M.version,a.memory.textures++),V){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let Te=0;Te<M.mipmaps.length;Te++)B.__webglFramebuffer[ce][Te]=s.createFramebuffer()}else B.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)B.__webglFramebuffer[ce]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(_e)for(let ce=0,Te=Y.length;ce<Te;ce++){const ge=n.get(Y[ce]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&xe(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ce=0;ce<Y.length;ce++){const Te=Y[ce];B.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ce]);const ge=r.convert(Te.format,Te.colorSpace),Z=r.convert(Te.type),ne=v(Te.internalFormat,ge,Z,Te.colorSpace,R.isXRRenderTarget===!0),Le=mt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,ne,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,B.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Fe(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Ze(s.TEXTURE_CUBE_MAP,M);for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)fe(B.__webglFramebuffer[ce][Te],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te);else fe(B.__webglFramebuffer[ce],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ce=0,Te=Y.length;ce<Te;ce++){const ge=Y[ce],Z=n.get(ge);let ne=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,Z.__webglTexture),Ze(ne,ge),fe(B.__webglFramebuffer,R,ge,s.COLOR_ATTACHMENT0+ce,ne,0),m(ge)&&p(ne)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,q.__webglTexture),Ze(ce,M),M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)fe(B.__webglFramebuffer[Te],R,M,s.COLOR_ATTACHMENT0,ce,Te);else fe(B.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,ce,0);m(M)&&p(ce),t.unbindTexture()}R.depthBuffer&&Xe(R)}function _t(R){const M=R.textures;for(let B=0,q=M.length;B<q;B++){const Y=M[B];if(m(Y)){const V=S(R),_e=n.get(Y).__webglTexture;t.bindTexture(V,_e),p(V),t.unbindTexture()}}}const P=[],qe=[];function je(R){if(R.samples>0){if(xe(R)===!1){const M=R.textures,B=R.width,q=R.height;let Y=s.COLOR_BUFFER_BIT;const V=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=n.get(R),ce=M.length>1;if(ce)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const Te=R.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);const Z=n.get(M[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Z,0)}s.blitFramebuffer(0,0,B,q,0,0,B,q,Y,s.NEAREST),c===!0&&(P.length=0,qe.length=0,P.push(s.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.resolveDepthBuffer===!1&&(P.push(V),qe.push(V),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,qe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,P))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);const Z=n.get(M[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,Z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function mt(R){return Math.min(i.maxSamples,R.samples)}function xe(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(R){const M=a.render.frame;d.get(R)!==M&&(d.set(R,M),R.update())}function Me(R,M){const B=R.colorSpace,q=R.format,Y=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Wt&&B!==ti&&(Je.getTransfer(B)===lt?(q!==dn||Y!==Pn)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",B)),M}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=Dt,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xe}function Hx(s,e){function t(n,i=ti){let r;const a=Je.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===Xo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return s.BYTE;if(n===nh)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===Wo)return s.INT;if(n===Ai)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===us)return s.HALF_FLOAT;if(n===rh)return s.ALPHA;if(n===ah)return s.RGB;if(n===dn)return s.RGBA;if(n===Xs)return s.DEPTH_COMPONENT;if(n===qs)return s.DEPTH_STENCIL;if(n===jo)return s.RED;if(n===Ko)return s.RED_INTEGER;if(n===Yo)return s.RG;if(n===$o)return s.RG_INTEGER;if(n===Zo)return s.RGBA_INTEGER;if(n===kr||n===Or||n===Br||n===zr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===co||n===lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===xo||n===go||n===_o||n===vo||n===yo||n===bo||n===Mo||n===So||n===To||n===Eo||n===wo||n===Ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Lo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Io||n===Do||n===No)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`;class Wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Th(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qn({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xx extends fs{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,x=null;const g=typeof XRWebGLBinding<"u",m=new Wx,p={},S=t.getContextAttributes();let v=null,b=null;const A=[],E=[],C=new Ae;let U=null;const y=new zt;y.viewport=new tt;const _=new zt;_.viewport=new tt;const w=[y,_],L=new e0;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let $=A[j];return $===void 0&&($=new Ra,A[j]=$),$.getTargetRaySpace()},this.getControllerGrip=function(j){let $=A[j];return $===void 0&&($=new Ra,A[j]=$),$.getGripSpace()},this.getHand=function(j){let $=A[j];return $===void 0&&($=new Ra,A[j]=$),$.getHandSpace()};function G(j){const $=E.indexOf(j.inputSource);if($===-1)return;const fe=A[$];fe!==void 0&&(fe.update(j.inputSource,j.frame,l||a),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",ee);for(let j=0;j<A.length;j++){const $=E[j];$!==null&&(E[j]=null,A[j].disconnect($))}I=null,O=null,m.reset();for(const j in p)delete p[j];e.setRenderTarget(v),f=null,u=null,h=null,i=null,b=null,pt.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",X),i.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Fe=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?qs:Xs,Fe=S.stencil?Ws:Ai);const Xe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Xe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ri(u.textureWidth,u.textureHeight,{format:dn,type:Pn,depthTexture:new Sh(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ri(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),pt.setContext(i),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(j){for(let $=0;$<j.removed.length;$++){const fe=j.removed[$],Fe=E.indexOf(fe);Fe>=0&&(E[Fe]=null,A[Fe].disconnect(fe))}for(let $=0;$<j.added.length;$++){const fe=j.added[$];let Fe=E.indexOf(fe);if(Fe===-1){for(let Xe=0;Xe<A.length;Xe++)if(Xe>=E.length){E.push(fe),Fe=Xe;break}else if(E[Xe]===null){E[Xe]=fe,Fe=Xe;break}if(Fe===-1)break}const ye=A[Fe];ye&&ye.connect(fe)}}const W=new N,ie=new N;function ae(j,$,fe){W.setFromMatrixPosition($.matrixWorld),ie.setFromMatrixPosition(fe.matrixWorld);const Fe=W.distanceTo(ie),ye=$.projectionMatrix.elements,Xe=fe.projectionMatrix.elements,Dt=ye[14]/(ye[10]-1),Ve=ye[14]/(ye[10]+1),_t=(ye[9]+1)/ye[5],P=(ye[9]-1)/ye[5],qe=(ye[8]-1)/ye[0],je=(Xe[8]+1)/Xe[0],mt=Dt*qe,xe=Dt*je,yt=Fe/(-qe+je),Me=yt*-qe;if($.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Me),j.translateZ(yt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ye[10]===-1)j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Ue=Dt+yt,R=Ve+yt,M=mt-Me,B=xe+(Fe-Me),q=_t*Ve/R*Ue,Y=P*Ve/R*Ue;j.projectionMatrix.makePerspective(M,B,q,Y,Ue,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Se(j,$){$===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices($.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let $=j.near,fe=j.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),L.near=_.near=y.near=$,L.far=_.far=y.far=fe,(I!==L.near||O!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,O=L.far),L.layers.mask=j.layers.mask|6,y.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;const Fe=j.parent,ye=L.cameras;Se(L,Fe);for(let Xe=0;Xe<ye.length;Xe++)Se(ye[Xe],Fe);ye.length===2?ae(L,y,_):L.projectionMatrix.copy(y.projectionMatrix),Ze(j,L,Fe)};function Ze(j,$,fe){fe===null?j.matrix.copy($.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply($.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=as*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return p[j]};let at=null;function ft(j,$){if(d=$.getViewerPose(l||a),x=$,d!==null){const fe=d.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Fe=!1;fe.length!==L.cameras.length&&(L.cameras.length=0,Fe=!0);for(let Ve=0;Ve<fe.length;Ve++){const _t=fe[Ve];let P=null;if(f!==null)P=f.getViewport(_t);else{const je=h.getViewSubImage(u,_t);P=je.viewport,Ve===0&&(e.setRenderTargetTextures(b,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(b))}let qe=w[Ve];qe===void 0&&(qe=new zt,qe.layers.enable(Ve),qe.viewport=new tt,w[Ve]=qe),qe.matrix.fromArray(_t.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(_t.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(P.x,P.y,P.width,P.height),Ve===0&&(L.matrix.copy(qe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Fe===!0&&L.cameras.push(qe)}const ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const Ve=h.getDepthInformation(fe[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,i.renderState)}if(ye&&ye.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Ve=0;Ve<fe.length;Ve++){const _t=fe[Ve].camera;if(_t){let P=p[_t];P||(P=new Th,p[_t]=P);const qe=h.getCameraImage(_t);P.sourceTexture=qe}}}}for(let fe=0;fe<A.length;fe++){const Fe=E[fe],ye=A[fe];Fe!==null&&ye!==void 0&&ye.update(Fe,$,l||a)}at&&at(j,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}const pt=new Ch;pt.setAnimationLoop(ft),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}}const mi=new Mn,qx=new Be;function jx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),v=S.envMap,b=S.envMapRotation;v&&(m.envMap.value=v,mi.copy(b),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(mi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kx(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){const b=v.program;n.uniformBlockBinding(S,b)}function l(S,v){let b=i[S.id];b===void 0&&(x(S),b=d(S),i[S.id]=b,S.addEventListener("dispose",m));const A=v.program;n.updateUBOMapping(S,A);const E=e.render.frame;r[S.id]!==E&&(u(S),r[S.id]=E)}function d(S){const v=h();S.__bindingPointIndex=v;const b=s.createBuffer(),A=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return He("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const v=i[S.id],b=S.uniforms,A=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,C=b.length;E<C;E++){const U=Array.isArray(b[E])?b[E]:[b[E]];for(let y=0,_=U.length;y<_;y++){const w=U[y];if(f(w,E,y,A)===!0){const L=w.__offset,I=Array.isArray(w.value)?w.value:[w.value];let O=0;for(let G=0;G<I.length;G++){const X=I[G],ee=g(X);typeof X=="number"||typeof X=="boolean"?(w.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,L+O,w.__data)):X.isMatrix3?(w.__data[0]=X.elements[0],w.__data[1]=X.elements[1],w.__data[2]=X.elements[2],w.__data[3]=0,w.__data[4]=X.elements[3],w.__data[5]=X.elements[4],w.__data[6]=X.elements[5],w.__data[7]=0,w.__data[8]=X.elements[6],w.__data[9]=X.elements[7],w.__data[10]=X.elements[8],w.__data[11]=0):(X.toArray(w.__data,O),O+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,v,b,A){const E=S.value,C=v+"_"+b;if(A[C]===void 0)return typeof E=="number"||typeof E=="boolean"?A[C]=E:A[C]=E.clone(),!0;{const U=A[C];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return A[C]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function x(S){const v=S.uniforms;let b=0;const A=16;for(let C=0,U=v.length;C<U;C++){const y=Array.isArray(v[C])?v[C]:[v[C]];for(let _=0,w=y.length;_<w;_++){const L=y[_],I=Array.isArray(L.value)?L.value:[L.value];for(let O=0,G=I.length;O<G;O++){const X=I[O],ee=g(X),W=b%A,ie=W%ee.boundary,ae=W+ie;b+=ie,ae!==0&&A-ae<ee.storage&&(b+=A-ae),L.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=ee.storage}}}const E=b%A;return E>0&&(b+=A-E),S.__size=b,S.__cache={},this}function g(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ve("WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}const Yx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let zn=null;function $x(){return zn===null&&(zn=new tc(Yx,32,32,Yo,us),zn.minFilter=Gt,zn.magFilter=Gt,zn.wrapS=Rn,zn.wrapT=Rn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class Zx{constructor(e={}){const{canvas:t=Ud(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const x=new Set([Zo,$o,Ko]),g=new Set([Pn,Ai,Vs,Ws,Xo,qo]),m=new Uint32Array(4),p=new Int32Array(4);let S=null,v=null;const b=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1;this._outputColorSpace=rt;let U=0,y=0,_=null,w=-1,L=null;const I=new tt,O=new tt;let G=null;const X=new Ce(0);let ee=0,W=t.width,ie=t.height,ae=1,Se=null,Ze=null;const at=new tt(0,0,W,ie),ft=new tt(0,0,W,ie);let pt=!1;const j=new ic;let $=!1,fe=!1;const Fe=new Be,ye=new N,Xe=new tt,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function _t(){return _===null?ae:1}let P=n;function qe(T,F){return t.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vo}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){const F="webgl2";if(P=qe(F,T),P===null)throw qe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let je,mt,xe,yt,Me,Ue,R,M,B,q,Y,V,_e,ce,Te,ge,Z,ne,Le,we,de,Ie,D,le;function se(){je=new rm(P),je.init(),Ie=new Hx(P,je),mt=new $p(P,je,e,Ie),xe=new Bx(P,je),mt.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),yt=new cm(P),Me=new wx,Ue=new zx(P,je,xe,Me,mt,Ie,yt),R=new Jp(E),M=new sm(E),B=new d0(P),D=new Kp(P,B),q=new am(P,B,yt,D),Y=new hm(P,q,B,yt),Le=new lm(P,mt,Ue),ge=new Zp(Me),V=new Ex(E,R,M,je,mt,D,ge),_e=new jx(E,Me),ce=new Rx,Te=new Nx(je),ne=new jp(E,R,M,xe,Y,f,c),Z=new kx(E,Y,mt),le=new Kx(P,yt,mt,xe),we=new Yp(P,je,yt),de=new om(P,je,yt),yt.programs=V.programs,E.capabilities=mt,E.extensions=je,E.properties=Me,E.renderLists=ce,E.shadowMap=Z,E.state=xe,E.info=yt}se();const re=new Xx(E,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T!==void 0&&(ae=T,this.setSize(W,ie,!1))},this.getSize=function(T){return T.set(W,ie)},this.setSize=function(T,F,z=!0){if(re.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,ie=F,t.width=Math.floor(T*ae),t.height=Math.floor(F*ae),z===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(W*ae,ie*ae).floor()},this.setDrawingBufferSize=function(T,F,z){W=T,ie=F,ae=z,t.width=Math.floor(T*z),t.height=Math.floor(F*z),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,F,z,H){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,F,z,H),xe.viewport(I.copy(at).multiplyScalar(ae).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,F,z,H){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,F,z,H),xe.scissor(O.copy(ft).multiplyScalar(ae).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(T){xe.setScissorTest(pt=T)},this.setOpaqueSort=function(T){Se=T},this.setTransparentSort=function(T){Ze=T},this.getClearColor=function(T){return T.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,z=!0){let H=0;if(T){let k=!1;if(_!==null){const te=_.texture.format;k=x.has(te)}if(k){const te=_.texture.type,he=g.has(te),me=ne.getClearColor(),ue=ne.getClearAlpha(),Re=me.r,Pe=me.g,be=me.b;he?(m[0]=Re,m[1]=Pe,m[2]=be,m[3]=ue,P.clearBufferuiv(P.COLOR,0,m)):(p[0]=Re,p[1]=Pe,p[2]=be,p[3]=ue,P.clearBufferiv(P.COLOR,0,p))}else H|=P.COLOR_BUFFER_BIT}F&&(H|=P.DEPTH_BUFFER_BIT),z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ne.dispose(),ce.dispose(),Te.dispose(),Me.dispose(),R.dispose(),M.dispose(),Y.dispose(),D.dispose(),le.dispose(),V.dispose(),re.dispose(),re.removeEventListener("sessionstart",hc),re.removeEventListener("sessionend",dc),ci.stop()};function J(T){T.preventDefault(),qr("WebGLRenderer: Context Lost."),C=!0}function K(){qr("WebGLRenderer: Context Restored."),C=!1;const T=yt.autoReset,F=Z.enabled,z=Z.autoUpdate,H=Z.needsUpdate,k=Z.type;se(),yt.autoReset=T,Z.enabled=F,Z.autoUpdate=z,Z.needsUpdate=H,Z.type=k}function pe(T){He("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ne(T){const F=T.target;F.removeEventListener("dispose",Ne),xt(F)}function xt(T){ot(T),Me.remove(T)}function ot(T){const F=Me.get(T).programs;F!==void 0&&(F.forEach(function(z){V.releaseProgram(z)}),T.isShaderMaterial&&V.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,z,H,k,te){F===null&&(F=Dt);const he=k.isMesh&&k.matrixWorld.determinant()<0,me=Gh(T,F,z,H,k);xe.setMaterial(H,he);let ue=z.index,Re=1;if(H.wireframe===!0){if(ue=q.getWireframeAttribute(z),ue===void 0)return;Re=2}const Pe=z.drawRange,be=z.attributes.position;let Ke=Pe.start*Re,ct=(Pe.start+Pe.count)*Re;te!==null&&(Ke=Math.max(Ke,te.start*Re),ct=Math.min(ct,(te.start+te.count)*Re)),ue!==null?(Ke=Math.max(Ke,0),ct=Math.min(ct,ue.count)):be!=null&&(Ke=Math.max(Ke,0),ct=Math.min(ct,be.count));const St=ct-Ke;if(St<0||St===1/0)return;D.setup(k,H,me,z,ue);let Tt,dt=we;if(ue!==null&&(Tt=B.get(ue),dt=de,dt.setIndex(Tt)),k.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*_t()),dt.setMode(P.LINES)):dt.setMode(P.TRIANGLES);else if(k.isLine){let Ee=H.linewidth;Ee===void 0&&(Ee=1),xe.setLineWidth(Ee*_t()),k.isLineSegments?dt.setMode(P.LINES):k.isLineLoop?dt.setMode(P.LINE_LOOP):dt.setMode(P.LINE_STRIP)}else k.isPoints?dt.setMode(P.POINTS):k.isSprite&&dt.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)$s("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))dt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ee=k._multiDrawStarts,bt=k._multiDrawCounts,Qe=k._multiDrawCount,Yt=ue?B.get(ue).bytesPerElement:1,Ii=Me.get(H).currentProgram.getUniforms();for(let $t=0;$t<Qe;$t++)Ii.setValue(P,"_gl_DrawID",$t),dt.render(Ee[$t]/Yt,bt[$t])}else if(k.isInstancedMesh)dt.renderInstances(Ke,St,k.count);else if(z.isInstancedBufferGeometry){const Ee=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,bt=Math.min(z.instanceCount,Ee);dt.renderInstances(Ke,St,bt)}else dt.render(Ke,St)};function En(T,F,z){T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,nr(T,F,z),T.side=Ln,T.needsUpdate=!0,nr(T,F,z),T.side=Ht):nr(T,F,z)}this.compile=function(T,F,z=null){z===null&&(z=T),v=Te.get(z),v.init(F),A.push(v),z.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(v.pushLight(k),k.castShadow&&v.pushShadow(k))}),T!==z&&T.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(v.pushLight(k),k.castShadow&&v.pushShadow(k))}),v.setupLights();const H=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const te=k.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){const me=te[he];En(me,z,k),H.add(me)}else En(te,z,k),H.add(te)}),v=A.pop(),H},this.compileAsync=function(T,F,z=null){const H=this.compile(T,F,z);return new Promise(k=>{function te(){if(H.forEach(function(he){Me.get(he).currentProgram.isReady()&&H.delete(he)}),H.size===0){k(T);return}setTimeout(te,10)}je.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let fn=null;function Hh(T){fn&&fn(T)}function hc(){ci.stop()}function dc(){ci.start()}const ci=new Ch;ci.setAnimationLoop(Hh),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(T){fn=T,re.setAnimationLoop(T),T===null?ci.stop():ci.start()},re.addEventListener("sessionstart",hc),re.addEventListener("sessionend",dc),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,F,_),v=Te.get(T,A.length),v.init(F),A.push(v),Fe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(Fe,Cn,F.reversedDepth),fe=this.localClippingEnabled,$=ge.init(this.clippingPlanes,fe),S=ce.get(T,b.length),S.init(),b.push(S),re.enabled===!0&&re.isPresenting===!0){const te=E.xr.getDepthSensingMesh();te!==null&&ra(te,F,-1/0,E.sortObjects)}ra(T,F,0,E.sortObjects),S.finish(),E.sortObjects===!0&&S.sort(Se,Ze),Ve=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ve&&ne.addToRenderList(S,T),this.info.render.frame++,$===!0&&ge.beginShadows();const z=v.state.shadowsArray;Z.render(z,T,F),$===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=S.opaque,k=S.transmissive;if(v.setupLights(),F.isArrayCamera){const te=F.cameras;if(k.length>0)for(let he=0,me=te.length;he<me;he++){const ue=te[he];fc(H,k,T,ue)}Ve&&ne.render(T);for(let he=0,me=te.length;he<me;he++){const ue=te[he];uc(S,T,ue,ue.viewport)}}else k.length>0&&fc(H,k,T,F),Ve&&ne.render(T),uc(S,T,F);_!==null&&y===0&&(Ue.updateMultisampleRenderTarget(_),Ue.updateRenderTargetMipmap(_)),T.isScene===!0&&T.onAfterRender(E,T,F),D.resetDefaultState(),w=-1,L=null,A.pop(),A.length>0?(v=A[A.length-1],$===!0&&ge.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?S=b[b.length-1]:S=null};function ra(T,F,z,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){H&&Xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Fe);const he=Y.update(T),me=T.material;me.visible&&S.push(T,he,me,z,Xe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){const he=Y.update(T),me=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xe.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Xe.copy(he.boundingSphere.center)),Xe.applyMatrix4(T.matrixWorld).applyMatrix4(Fe)),Array.isArray(me)){const ue=he.groups;for(let Re=0,Pe=ue.length;Re<Pe;Re++){const be=ue[Re],Ke=me[be.materialIndex];Ke&&Ke.visible&&S.push(T,he,Ke,z,Xe.z,be)}}else me.visible&&S.push(T,he,me,z,Xe.z,null)}}const te=T.children;for(let he=0,me=te.length;he<me;he++)ra(te[he],F,z,H)}function uc(T,F,z,H){const{opaque:k,transmissive:te,transparent:he}=T;v.setupLightsView(z),$===!0&&ge.setGlobalState(E.clippingPlanes,z),H&&xe.viewport(I.copy(H)),k.length>0&&tr(k,F,z),te.length>0&&tr(te,F,z),he.length>0&&tr(he,F,z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function fc(T,F,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[H.id]===void 0&&(v.state.transmissionRenderTarget[H.id]=new Ri(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?us:Pn,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const te=v.state.transmissionRenderTarget[H.id],he=H.viewport||I;te.setSize(he.z*E.transmissionResolutionScale,he.w*E.transmissionResolutionScale);const me=E.getRenderTarget(),ue=E.getActiveCubeFace(),Re=E.getActiveMipmapLevel();E.setRenderTarget(te),E.getClearColor(X),ee=E.getClearAlpha(),ee<1&&E.setClearColor(16777215,.5),E.clear(),Ve&&ne.render(z);const Pe=E.toneMapping;E.toneMapping=ri;const be=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),v.setupLightsView(H),$===!0&&ge.setGlobalState(E.clippingPlanes,H),tr(T,z,H),Ue.updateMultisampleRenderTarget(te),Ue.updateRenderTargetMipmap(te),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ct=0,St=F.length;ct<St;ct++){const Tt=F[ct],{object:dt,geometry:Ee,material:bt,group:Qe}=Tt;if(bt.side===Ht&&dt.layers.test(H.layers)){const Yt=bt.side;bt.side=Kt,bt.needsUpdate=!0,pc(dt,z,H,Ee,bt,Qe),bt.side=Yt,bt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ue.updateMultisampleRenderTarget(te),Ue.updateRenderTargetMipmap(te))}E.setRenderTarget(me,ue,Re),E.setClearColor(X,ee),be!==void 0&&(H.viewport=be),E.toneMapping=Pe}function tr(T,F,z){const H=F.isScene===!0?F.overrideMaterial:null;for(let k=0,te=T.length;k<te;k++){const he=T[k],{object:me,geometry:ue,group:Re}=he;let Pe=he.material;Pe.allowOverride===!0&&H!==null&&(Pe=H),me.layers.test(z.layers)&&pc(me,F,z,ue,Pe,Re)}}function pc(T,F,z,H,k,te){T.onBeforeRender(E,F,z,H,k,te),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(E,F,z,H,T,te),k.transparent===!0&&k.side===Ht&&k.forceSinglePass===!1?(k.side=Kt,k.needsUpdate=!0,E.renderBufferDirect(z,F,H,k,T,te),k.side=Ln,k.needsUpdate=!0,E.renderBufferDirect(z,F,H,k,T,te),k.side=Ht):E.renderBufferDirect(z,F,H,k,T,te),T.onAfterRender(E,F,z,H,k,te)}function nr(T,F,z){F.isScene!==!0&&(F=Dt);const H=Me.get(T),k=v.state.lights,te=v.state.shadowsArray,he=k.state.version,me=V.getParameters(T,k.state,te,F,z),ue=V.getProgramCacheKey(me);let Re=H.programs;H.environment=T.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(T.isMeshStandardMaterial?M:R).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Re===void 0&&(T.addEventListener("dispose",Ne),Re=new Map,H.programs=Re);let Pe=Re.get(ue);if(Pe!==void 0){if(H.currentProgram===Pe&&H.lightsStateVersion===he)return xc(T,me),Pe}else me.uniforms=V.getUniforms(T),T.onBeforeCompile(me,E),Pe=V.acquireProgram(me,ue),Re.set(ue,Pe),H.uniforms=me.uniforms;const be=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(be.clippingPlanes=ge.uniform),xc(T,me),H.needsLights=Wh(T),H.lightsStateVersion=he,H.needsLights&&(be.ambientLightColor.value=k.state.ambient,be.lightProbe.value=k.state.probe,be.directionalLights.value=k.state.directional,be.directionalLightShadows.value=k.state.directionalShadow,be.spotLights.value=k.state.spot,be.spotLightShadows.value=k.state.spotShadow,be.rectAreaLights.value=k.state.rectArea,be.ltc_1.value=k.state.rectAreaLTC1,be.ltc_2.value=k.state.rectAreaLTC2,be.pointLights.value=k.state.point,be.pointLightShadows.value=k.state.pointShadow,be.hemisphereLights.value=k.state.hemi,be.directionalShadowMap.value=k.state.directionalShadowMap,be.directionalShadowMatrix.value=k.state.directionalShadowMatrix,be.spotShadowMap.value=k.state.spotShadowMap,be.spotLightMatrix.value=k.state.spotLightMatrix,be.spotLightMap.value=k.state.spotLightMap,be.pointShadowMap.value=k.state.pointShadowMap,be.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=Pe,H.uniformsList=null,Pe}function mc(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Hr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function xc(T,F){const z=Me.get(T);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function Gh(T,F,z,H,k){F.isScene!==!0&&(F=Dt),Ue.resetTextureUnits();const te=F.fog,he=H.isMeshStandardMaterial?F.environment:null,me=_===null?E.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Wt,ue=(H.isMeshStandardMaterial?M:R).get(H.envMap||he),Re=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Pe=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),be=!!z.morphAttributes.position,Ke=!!z.morphAttributes.normal,ct=!!z.morphAttributes.color;let St=ri;H.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(St=E.toneMapping);const Tt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,dt=Tt!==void 0?Tt.length:0,Ee=Me.get(H),bt=v.state.lights;if($===!0&&(fe===!0||T!==L)){const kt=T===L&&H.id===w;ge.setState(H,T,kt)}let Qe=!1;H.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==bt.state.version||Ee.outputColorSpace!==me||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==ue||H.fog===!0&&Ee.fog!==te||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ge.numPlanes||Ee.numIntersection!==ge.numIntersection)||Ee.vertexAlphas!==Re||Ee.vertexTangents!==Pe||Ee.morphTargets!==be||Ee.morphNormals!==Ke||Ee.morphColors!==ct||Ee.toneMapping!==St||Ee.morphTargetsCount!==dt)&&(Qe=!0):(Qe=!0,Ee.__version=H.version);let Yt=Ee.currentProgram;Qe===!0&&(Yt=nr(H,F,k));let Ii=!1,$t=!1,vs=!1;const Mt=Yt.getUniforms(),Xt=Ee.uniforms;if(xe.useProgram(Yt.program)&&(Ii=!0,$t=!0,vs=!0),H.id!==w&&(w=H.id,$t=!0),Ii||L!==T){xe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",T.projectionMatrix),Mt.setValue(P,"viewMatrix",T.matrixWorldInverse);const qt=Mt.map.cameraPosition;qt!==void 0&&qt.setValue(P,ye.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,$t=!0,vs=!0)}if(k.isSkinnedMesh){Mt.setOptional(P,k,"bindMatrix"),Mt.setOptional(P,k,"bindMatrixInverse");const kt=k.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Mt.setValue(P,"boneTexture",kt.boneTexture,Ue))}k.isBatchedMesh&&(Mt.setOptional(P,k,"batchingTexture"),Mt.setValue(P,"batchingTexture",k._matricesTexture,Ue),Mt.setOptional(P,k,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",k._indirectTexture,Ue),Mt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",k._colorsTexture,Ue));const tn=z.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Le.update(k,z,Yt),($t||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,Mt.setValue(P,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Xt.envMap.value=ue,Xt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Xt.envMapIntensity.value=F.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=$x()),$t&&(Mt.setValue(P,"toneMappingExposure",E.toneMappingExposure),Ee.needsLights&&Vh(Xt,vs),te&&H.fog===!0&&_e.refreshFogUniforms(Xt,te),_e.refreshMaterialUniforms(Xt,H,ae,ie,v.state.transmissionRenderTarget[T.id]),Hr.upload(P,mc(Ee),Xt,Ue)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Hr.upload(P,mc(Ee),Xt,Ue),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(P,"center",k.center),Mt.setValue(P,"modelViewMatrix",k.modelViewMatrix),Mt.setValue(P,"normalMatrix",k.normalMatrix),Mt.setValue(P,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const kt=H.uniformsGroups;for(let qt=0,aa=kt.length;qt<aa;qt++){const li=kt[qt];le.update(li,Yt),le.bind(li,Yt)}}return Yt}function Vh(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Wh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(T,F,z){const H=Me.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Me.get(T.texture).__webglTexture=F,Me.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const z=Me.get(T);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0};const Xh=P.createFramebuffer();this.setRenderTarget=function(T,F=0,z=0){_=T,U=F,y=z;let H=!0,k=null,te=!1,he=!1;if(T){const ue=Me.get(T);if(ue.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(ue.__webglFramebuffer===void 0)Ue.setupRenderTarget(T);else if(ue.__hasExternalTextures)Ue.rebindTextures(T,Me.get(T.texture).__webglTexture,Me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const be=T.depthTexture;if(ue.__boundDepthTexture!==be){if(be!==null&&Me.has(be)&&(T.width!==be.image.width||T.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(T)}}const Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(he=!0);const Pe=Me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[F])?k=Pe[F][z]:k=Pe[F],te=!0):T.samples>0&&Ue.useMultisampledRTT(T)===!1?k=Me.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?k=Pe[z]:k=Pe,I.copy(T.viewport),O.copy(T.scissor),G=T.scissorTest}else I.copy(at).multiplyScalar(ae).floor(),O.copy(ft).multiplyScalar(ae).floor(),G=pt;if(z!==0&&(k=Xh),xe.bindFramebuffer(P.FRAMEBUFFER,k)&&H&&xe.drawBuffers(T,k),xe.viewport(I),xe.scissor(O),xe.setScissorTest(G),te){const ue=Me.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,ue.__webglTexture,z)}else if(he){const ue=F;for(let Re=0;Re<T.textures.length;Re++){const Pe=Me.get(T.textures[Re]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Re,Pe.__webglTexture,z,ue)}}else if(T!==null&&z!==0){const ue=Me.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ue.__webglTexture,z)}w=-1},this.readRenderTargetPixels=function(T,F,z,H,k,te,he,me=0){if(!(T&&T.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&he!==void 0&&(ue=ue[he]),ue){xe.bindFramebuffer(P.FRAMEBUFFER,ue);try{const Re=T.textures[me],Pe=Re.format,be=Re.type;if(!mt.textureFormatReadable(Pe)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(be)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&z>=0&&z<=T.height-k&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+me),P.readPixels(F,z,H,k,Ie.convert(Pe),Ie.convert(be),te))}finally{const Re=_!==null?Me.get(_).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,F,z,H,k,te,he,me=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&he!==void 0&&(ue=ue[he]),ue)if(F>=0&&F<=T.width-H&&z>=0&&z<=T.height-k){xe.bindFramebuffer(P.FRAMEBUFFER,ue);const Re=T.textures[me],Pe=Re.format,be=Re.type;if(!mt.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+me),P.readPixels(F,z,H,k,Ie.convert(Pe),Ie.convert(be),0);const ct=_!==null?Me.get(_).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,ct);const St=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Fd(P,St,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Ke),P.deleteSync(St),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,z=0){const H=Math.pow(2,-z),k=Math.floor(T.image.width*H),te=Math.floor(T.image.height*H),he=F!==null?F.x:0,me=F!==null?F.y:0;Ue.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,he,me,k,te),xe.unbindTexture()};const qh=P.createFramebuffer(),jh=P.createFramebuffer();this.copyTextureToTexture=function(T,F,z=null,H=null,k=0,te=null){te===null&&(k!==0?($s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=k,k=0):te=0);let he,me,ue,Re,Pe,be,Ke,ct,St;const Tt=T.isCompressedTexture?T.mipmaps[te]:T.image;if(z!==null)he=z.max.x-z.min.x,me=z.max.y-z.min.y,ue=z.isBox3?z.max.z-z.min.z:1,Re=z.min.x,Pe=z.min.y,be=z.isBox3?z.min.z:0;else{const tn=Math.pow(2,-k);he=Math.floor(Tt.width*tn),me=Math.floor(Tt.height*tn),T.isDataArrayTexture?ue=Tt.depth:T.isData3DTexture?ue=Math.floor(Tt.depth*tn):ue=1,Re=0,Pe=0,be=0}H!==null?(Ke=H.x,ct=H.y,St=H.z):(Ke=0,ct=0,St=0);const dt=Ie.convert(F.format),Ee=Ie.convert(F.type);let bt;F.isData3DTexture?(Ue.setTexture3D(F,0),bt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ue.setTexture2DArray(F,0),bt=P.TEXTURE_2D_ARRAY):(Ue.setTexture2D(F,0),bt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const Qe=P.getParameter(P.UNPACK_ROW_LENGTH),Yt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ii=P.getParameter(P.UNPACK_SKIP_PIXELS),$t=P.getParameter(P.UNPACK_SKIP_ROWS),vs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Tt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Re),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,be);const Mt=T.isDataArrayTexture||T.isData3DTexture,Xt=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const tn=Me.get(T),kt=Me.get(F),qt=Me.get(tn.__renderTarget),aa=Me.get(kt.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,qt.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,aa.__webglFramebuffer);for(let li=0;li<ue;li++)Mt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(T).__webglTexture,k,be+li),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(F).__webglTexture,te,St+li)),P.blitFramebuffer(Re,Pe,he,me,Ke,ct,he,me,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||Me.has(T)){const tn=Me.get(T),kt=Me.get(F);xe.bindFramebuffer(P.READ_FRAMEBUFFER,qh),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,jh);for(let qt=0;qt<ue;qt++)Mt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,tn.__webglTexture,k,be+qt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,tn.__webglTexture,k),Xt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,kt.__webglTexture,te,St+qt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,kt.__webglTexture,te),k!==0?P.blitFramebuffer(Re,Pe,he,me,Ke,ct,he,me,P.COLOR_BUFFER_BIT,P.NEAREST):Xt?P.copyTexSubImage3D(bt,te,Ke,ct,St+qt,Re,Pe,he,me):P.copyTexSubImage2D(bt,te,Ke,ct,Re,Pe,he,me);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Xt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(bt,te,Ke,ct,St,he,me,ue,dt,Ee,Tt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(bt,te,Ke,ct,St,he,me,ue,dt,Tt.data):P.texSubImage3D(bt,te,Ke,ct,St,he,me,ue,dt,Ee,Tt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,Ke,ct,he,me,dt,Ee,Tt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,Ke,ct,Tt.width,Tt.height,dt,Tt.data):P.texSubImage2D(P.TEXTURE_2D,te,Ke,ct,he,me,dt,Ee,Tt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ii),P.pixelStorei(P.UNPACK_SKIP_ROWS,$t),P.pixelStorei(P.UNPACK_SKIP_IMAGES,vs),te===0&&F.generateMipmaps&&P.generateMipmap(bt),xe.unbindTexture()},this.initRenderTarget=function(T){Me.get(T).__webglFramebuffer===void 0&&Ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ue.setTextureCube(T,0):T.isData3DTexture?Ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ue.setTexture2DArray(T,0):Ue.setTexture2D(T,0),xe.unbindTexture()},this.resetState=function(){U=0,y=0,_=null,xe.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const Jx={anim:"light",startup:.085,active:.065,recovery:.155,damage:6.5,hitbox:{x:.96,y:1.48,r:.46},hitstun:.31,blockstun:.14,knockback:1.7,lift:0,meterGain:6,hitStop:.045,shake:.1,spark:16773560,sfx:"light"},Qx={anim:"heavy",startup:.215,active:.105,recovery:.34,damage:14.5,hitbox:{x:1.22,y:1.18,r:.62},hitstun:.52,blockstun:.24,knockback:4.6,lift:2.2,meterGain:12,hitStop:.085,shake:.28,spark:16765546,sfx:"heavy"},eg={anim:"special",startup:.26,active:.1,recovery:.38,damage:18,hitbox:{x:1.18,y:1.3,r:.72},hitstun:.56,blockstun:.28,knockback:4.2,lift:1.4,meterGain:0,cost:30,hitStop:.1,shake:.42,spark:9435391,sfx:"special",type:"melee"},Nl=s=>{var t,n,i;const e=(r,a)=>({...r,...a,hitbox:{...r.hitbox,...a.hitbox||{}},hitstun:a.hitstun??r.hitstun,blockstun:a.blockstun??r.blockstun});return{...s,moves:{light:e(Jx,(t=s.moves)==null?void 0:t.light),heavy:e(Qx,(n=s.moves)==null?void 0:n.heavy),special:e(eg,(i=s.moves)==null?void 0:i.special)}}},an=[Nl({id:"chunli",name:"CHUN LI",short:"CHUN",title:"THE BLUE PHOENIX",style:"KUNG FU",role:"SPEED",sigil:"春",emblem:"✦",tagline:"The wind has a favorite daughter.",bio:"A disciplined investigator whose kicks arrive before the sound of her voice. Chun Li fights with the precision of a scholar and the momentum of a storm front.",ability:"Kikoken — a spiraling blue current that crosses the arena and breaks through a careless guard.",comboHint:"LIGHT → LIGHT → KIKOKEN",stats:{power:6,speed:9,defense:5,health:5,jump:9},palette:{skin:15252377,skinShadow:11106136,hair:2496275,hairShine:7158568,primary:2058200,primaryDark:661296,secondary:7030838,cloth:16052194,trim:16766826,metal:14212328,aura:5217791,eye:7027229},build:{height:.97,torso:.36,shoulders:.43,waist:.27,arm:.96,leg:1.08,bulk:.72},stance:"chunli",hair:"odango",outfit:"qipao",accessory:"bracers",specialType:"projectile",projectile:{color:5217791,secondary:14284287,speed:10.4,radius:.42,damage:16,slow:0},moves:{light:{label:"Lightning Kick",startup:.07,active:.055,recovery:.14,damage:5.8,hitbox:{x:1,y:1.25,r:.44},hitstun:.28,knockback:1.4,meterGain:5},heavy:{label:"Spinning Bird Kick",startup:.18,active:.12,recovery:.29,damage:13.8,hitbox:{x:1.22,y:1.14,r:.62},lift:2.4,knockback:4.2,meterGain:12},special:{label:"Kikoken",spell:"KIKOKEN",type:"projectile",startup:.29,recovery:.4,damage:17,projectileAt:.31,hitStop:.09}}}),Nl({id:"cj",name:"CARL JOHNSON",short:"CJ",title:"THE GROVE LEGEND",style:"STREET BRAWL",role:"BALANCED",sigil:"G",emblem:"★",tagline:"Every block has a story. His ends with a knockout.",bio:"Carl Johnson learned to survive before he learned to fight. Now every punch carries the weight of a neighborhood that refuses to stay down.",ability:"Grove Street Rush — a shoulder-first charge that closes the gap and turns a clean hit into a statement.",comboHint:"LIGHT → LIGHT → GROVE STREET RUSH",stats:{power:7,speed:6,defense:7,health:7,jump:6},palette:{skin:7358255,skinShadow:4400920,hair:1118223,hairShine:3877665,primary:3050058,primaryDark:1124890,secondary:2505298,cloth:15789538,trim:14726731,metal:10924218,aura:8126346,eye:3809557},build:{height:1,torso:.43,shoulders:.51,waist:.33,arm:.99,leg:1,bulk:.96},stance:"street",hair:"fade",outfit:"street",accessory:"cap",specialType:"rush",moves:{light:{label:"Grove Jab",startup:.09,active:.07,recovery:.17,damage:6.8,hitbox:{x:1,y:1.46,r:.46},hitstun:.32,knockback:1.9,meterGain:6},heavy:{label:"Ballas Breaker",startup:.23,active:.11,recovery:.35,damage:15.8,hitbox:{x:1.25,y:1.24,r:.64},lift:2,knockback:5,meterGain:12},special:{label:"Grove Street Rush",spell:"GROVE STREET RUSH",type:"rush",damage:20,startup:.18,active:.16,recovery:.32,dash:12.5,hitbox:{x:1.2,y:1.25,r:.8},knockback:5.4}}})],Qt=Object.fromEntries(an.map(s=>[s.id,s])),jt={stageMin:-6.7,stageMax:6.7,gravity:-26,inputBuffer:.16},on=[{id:"neon",name:"NEON DOJO",tagline:"NEO-KYOTO / ROOFTOP",location:"NEO-KYOTO",time:"22:40",crowd:"ROOFTOP",hazard:"NONE",desc:"A storm-lit shrine above the endless city. Neon on the stone and the distant hum of a thousand trains.",colors:{accent:"#29f2ff",accent2:"#ff2e7e",sky:"linear-gradient(180deg,#020611 0%,#08152c 38%,#14203d 58%,#300b24 100%)",sun:"radial-gradient(circle at 50% 50%, #d9fbff, #2bb8ff 45%, transparent 70%)"},theme:{sky:198159,horizon:1715021,fog:396312,fogNear:18,fogFar:55,hemiSky:5601279,hemiGround:1444890,key:10480383,keyIntensity:2.4,rim:16723582,rimIntensity:3.2,fill:3233791,fillIntensity:1,floor:1053725,floorAccent:1383469,metal:3161167,emissive:2749183,lantern:16757852,particle:"none",crowd:"city",groundPattern:"tiles",props:["torii","lanterns","neon","skyline","shrine","crowd"]}}],Ga=Object.fromEntries(on.map(s=>[s.id,s])),Nh=(s,e,t)=>Math.min(t,Math.max(e,s)),tg=(s,e,t)=>s+(e-s)*t,sn=(s,e,t,n)=>tg(s,e,1-Math.exp(-t*n)),Ir=s=>1-Math.pow(1-Nh(s,0,1),3),Qn=s=>(s=Nh(s,0,1),s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2);function ng(s="rgba(255,255,255,0.95)",e="rgba(255,255,255,0)"){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,s),i.addColorStop(.32,s),i.addColorStop(.68,"rgba(255,255,255,0.24)"),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,128,128);const r=new Sn(t);return r.colorSpace=rt,r.needsUpdate=!0,r}function Uh(s,e={}){return new Nt({color:s,roughness:e.roughness??.62,metalness:e.metalness??.1,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1,flatShading:e.flatShading??!1,transparent:e.transparent??!1,opacity:e.opacity??1,side:e.side??Ln,depthWrite:e.depthWrite??!0,toneMapped:e.toneMapped??!0})}function Li(s,e,t,n=[0,0,0],i=[0,0,0],r=[1,1,1],a=!0){const o=new $e(e,t);return o.position.set(n[0],n[1],n[2]),o.rotation.set(i[0],i[1],i[2]),o.scale.set(r[0],r[1],r[2]),o.castShadow=a,o.receiveShadow=a,s.add(o),o}function Ye(s,e,t,n,i=[1,1,1],r=14){return Li(s,new en(e,r,Math.max(8,r-4)),t,n,[0,0,0],i)}function De(s,e,t,n,i=[0,0,0],r=!0){return Li(s,new oi(e[0],e[1],e[2]),t,n,i,[1,1,1],r)}function Et(s,e,t,n,i,r,a=[0,0,0],o=12){return Li(s,new Ci(e,t,n,o),i,r,a)}function Os(s,e,t,n,i,r=[0,0,0],a=8){const o=new Ei(e,t,4,a);return Li(s,o,n,i,r)}function gt(s,e,t,n,i,r=[0,0,0],a=Math.PI*2,o=16){return Li(s,new Qs(e,t,6,o,a),n,i,r)}function ts(s,e,t,n,i,r=[0,0,0],a=10){return Li(s,new Js(e,t,a),n,i,r)}function vi(s,e,t,n,i=[1,1,1],r=18){const a=e.map(([o,c])=>new Ae(Math.max(1e-4,o),c));return Li(s,new rc(a,r),t,n,[0,0,0],i)}function Fh(s){let e=s%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Pi(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,t}function ig(s,e=0,t=null){const n=Pi(512,512),i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,512);if(s.forEach(([o,c])=>r.addColorStop(o,c)),i.fillStyle=r,i.fillRect(0,0,512,512),t){const[o,c,l,d]=t,h=i.createRadialGradient(o,c,0,o,c,l);h.addColorStop(0,d),h.addColorStop(.35,d.replace(/[\d.]+\)$/,"0.35)")),h.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="lighter",i.fillStyle=h,i.fillRect(0,0,512,512),i.globalCompositeOperation="source-over"}if(e){let o=91;for(let c=0;c<e;c++){o=o*16807%2147483647;const l=o/2147483647*512;o=o*16807%2147483647;const d=o/2147483647*280;o=o*16807%2147483647;const h=.2+o/2147483647*.7;i.fillStyle=`rgba(200,240,255,${h})`,i.fillRect(l,d,1.1,1.1)}}const a=new Sn(n);return a.colorSpace=rt,a}function sg(s,e,t){const n=Pi(512,512),i=n.getContext("2d"),r="#"+e.toString(16).padStart(6,"0"),a="#"+t.toString(16).padStart(6,"0");if(i.fillStyle=r,i.fillRect(0,0,512,512),s==="tiles"){i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=2;for(let c=0;c<=8;c++){const l=c*64;i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.stroke(),i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke()}for(let c=0;c<8;c++)for(let l=0;l<8;l++)(l+c)%3===0&&(i.fillStyle="rgba(255,255,255,0.025)",i.fillRect(l*64+2,c*64+2,60,60));i.strokeStyle=a,i.globalAlpha=.25,i.lineWidth=10,i.beginPath(),i.arc(256,256,150,0,Math.PI*2),i.stroke(),i.lineWidth=2,i.beginPath(),i.arc(256,256,168,0,Math.PI*2),i.stroke(),i.globalAlpha=1}else if(s==="plates"){i.strokeStyle="rgba(0,0,0,0.5)",i.lineWidth=4;for(let c=0;c<=8;c++)i.beginPath(),i.moveTo(0,c*64),i.lineTo(512,c*64),i.stroke();for(let c=0;c<8;c++)i.fillStyle=c%2?"rgba(255,255,255,0.018)":"rgba(0,0,0,0.07)",i.fillRect(c*64+5,4,54,504);for(let c=0;c<8;c++)for(let l=0;l<8;l++)i.fillStyle="rgba(0,0,0,0.55)",i.beginPath(),i.arc(l*64+12,c*64+12,2.5,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(l*64+52,c*64+52,2.5,0,Math.PI*2),i.fill();i.globalAlpha=.14,i.strokeStyle=a,i.lineWidth=16,i.strokeRect(20,20,472,472),i.globalAlpha=1}else if(s==="ice"){const c=i.createLinearGradient(0,0,512,512);c.addColorStop(0,r),c.addColorStop(.5,"#213946"),c.addColorStop(1,"#13242e"),i.fillStyle=c,i.fillRect(0,0,512,512),i.strokeStyle="rgba(180,240,255,0.25)";for(let l=0;l<34;l++){const d=Math.random()*512,h=Math.random()*512;i.lineWidth=Math.random()*2+.5,i.beginPath(),i.moveTo(d,h),i.lineTo(d+(Math.random()-.5)*130,h+(Math.random()-.5)*130),i.stroke()}i.globalAlpha=.2,i.strokeStyle=a,i.lineWidth=3,i.beginPath(),i.arc(256,256,160,0,Math.PI*2),i.stroke(),i.globalAlpha=1}else if(s==="wood"){for(let c=0;c<16;c++){const l=c*32;i.fillStyle=c%2?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.018)",i.fillRect(0,l,512,31),i.strokeStyle="rgba(0,0,0,0.38)",i.lineWidth=2,i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.stroke();for(let d=0;d<4;d++)i.strokeStyle=`rgba(0,0,0,${.04+Math.random()*.06})`,i.beginPath(),i.moveTo(0,l+Math.random()*30),i.bezierCurveTo(160,l+Math.random()*30,320,l+Math.random()*30,512,l+Math.random()*30),i.stroke()}i.globalAlpha=.18,i.strokeStyle=a,i.lineWidth=6,i.beginPath(),i.arc(256,256,150,0,Math.PI*2),i.stroke(),i.globalAlpha=1}for(let c=0;c<900;c++)i.fillStyle=`rgba(${Math.random()>.5?"255,255,255":"0,0,0"},${Math.random()*.045})`,i.fillRect(Math.random()*512,Math.random()*512,Math.random()*3+1,Math.random()*3+1);const o=new Sn(n);return o.colorSpace=rt,o.wrapS=o.wrapT=wi,o.repeat.set(2,2),o.anisotropy=4,o}function rg(s,e="#29f2ff",t=""){const n=Pi(512,128),i=n.getContext("2d");i.clearRect(0,0,512,128),i.font='700 64px "Arial Narrow", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.shadowColor=e,i.shadowBlur=26,i.fillStyle=e,i.fillText(s,256,54),i.shadowBlur=10,i.fillText(s,256,54),t&&(i.shadowBlur=0,i.font='600 18px "Arial Narrow", sans-serif',i.fillStyle="rgba(255,255,255,0.72)",i.fillText(t,256,99));const r=new Sn(n);return r.colorSpace=rt,r}function ag(s,e="#ff2e7e"){const t=Pi(256,256),n=t.getContext("2d");n.clearRect(0,0,256,256),n.font='700 156px "Arial Narrow", "Noto Sans JP", sans-serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor=e,n.shadowBlur=28,n.fillStyle=e,n.fillText(s,128,138),n.shadowBlur=8,n.fillText(s,128,138);const i=new Sn(t);return i.colorSpace=rt,i}function cn(s="rgba(255,255,255,1)"){const e=Pi(128,128),t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,s),n.addColorStop(.3,s.replace(/[\d.]+\)$/,"0.55)")),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new Sn(e);return i.colorSpace=rt,i}function Gs(s="circle"){const e=Pi(64,64),t=e.getContext("2d");if(t.clearRect(0,0,64,64),s==="petal"){t.translate(32,32),t.rotate(.5);const i=t.createLinearGradient(-18,-10,18,10);i.addColorStop(0,"rgba(255,190,214,0.95)"),i.addColorStop(1,"rgba(255,94,150,0.45)"),t.fillStyle=i,t.beginPath(),t.ellipse(0,0,18,8,0,0,Math.PI*2),t.fill()}else if(s==="snow"){const i=t.createRadialGradient(32,32,0,32,32,30);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(220,250,255,0.85)"),i.addColorStop(1,"rgba(200,240,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64)}else if(s==="spark"){t.translate(32,32),t.fillStyle="rgba(255,230,180,1)";for(let r=0;r<4;r++)t.rotate(Math.PI/4),t.fillRect(-1,-28,2,56);const i=t.createRadialGradient(0,0,0,0,0,14);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(1,"rgba(255,160,60,0)"),t.fillStyle=i,t.beginPath(),t.arc(0,0,14,0,Math.PI*2),t.fill()}else{const i=t.createRadialGradient(32,32,0,32,32,28);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.4,"rgba(255,255,255,0.5)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64)}const n=new Sn(e);return n.colorSpace=rt,n}function og(s,e="#7d112c",t="#f6e8c9"){const n=Pi(256,512),i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,256,512),i.strokeStyle="rgba(255,255,255,0.25)",i.lineWidth=6,i.strokeRect(10,10,236,492),i.font='700 94px "Arial Narrow", Impact, sans-serif',i.textAlign="center",i.fillStyle=t,s.split("").forEach((o,c)=>i.fillText(o,128,110+c*98));const a=new Sn(n);return a.colorSpace=rt,a}function cg(s){const e=s.rng,t=s.mat("cityDark",330002,{roughness:.92,metalness:.15}),n=s.mat("cityMid",726052,{roughness:.8,metalness:.24}),i=s.mat("toriiRed",6097688,{roughness:.62,metalness:.16}),r=s.mat("toriiBlack",856088,{roughness:.7,metalness:.24}),a=s.mat("shrineWood",2299162,{roughness:.8}),o=s.emissive("neonCyan",2749183,2.8),c=s.emissive("neonPink",16723582,2.4),l=s.emissive("lanternWarm",16754253,2.2),d=s.mat("lanternPaper",16757596,{roughness:.7,emissive:16735e3,emissiveIntensity:.55}),h=26,u=new oi(1,1,1),f=new cs(u,t,h),x=new ht,g=[];for(let v=0;v<h;v++){const b=5+e()*18,A=1.1+e()*3.4,E=(e()-.5)*38,C=-16-e()*18;x.position.set(E,b/2-1,C),x.scale.set(A,b,1.6+e()*2),x.rotation.set(0,0,0),x.updateMatrix(),f.setMatrixAt(v,x.matrix);for(let U=0;U<14;U++)e()>.6||g.push(E+(e()-.5)*A*.8,e()*b,C+1+e()*.9)}f.instanceMatrix.needsUpdate=!0,f.frustumCulled=!1,s.root.add(f),s.disposables.push(u),s.materials.push(t);const m=new ut;m.setAttribute("position",new nt(g,3));const p=new ai({size:.12,map:s.tex(cn("rgba(120,220,255,0.9)")),color:10284799,transparent:!0,opacity:.8,depthWrite:!1,blending:vt,sizeAttenuation:!0});s.materials.push(p);const S=new Ti(m,p);S.frustumCulled=!1,s.root.add(S),s.disposables.push(m),s.addBox([20,.18,.18],[0,1.05,-6.3],n);for(let v=-9.5;v<=9.5;v+=1.9)s.addBox([.09,1.05,.09],[v,.53,-6.3],r);s.addBox([20,.08,.08],[0,.68,-6.3],o,[0,0,0]);for(const v of[-1,1])s.addBox([.55,5.3,.55],[v*4.05,2.65,-5],i),s.addBox([1,.35,1.2],[v*4.05,.17,-5],r),s.addBox([.42,.25,.42],[v*4.05,5.24,-5],r);s.addBox([10.2,.5,.72],[0,5.1,-5],i),s.addBox([10.4,.16,.86],[0,5.37,-5],r),s.addBox([8.4,.32,.55],[0,4.32,-5],i),s.addBox([8.6,.12,.66],[0,4.51,-5],o),s.addKanji("雷",[0,3.9,-4.68],1.15,"#54f6ff"),s.addBox([.22,1.1,.12],[0,4.6,-4.74],r);for(const v of[-1,1])for(const b of[0,1.4]){const A=v*(2.05+b);s.addBox([.035,.75,.035],[A,4.55,-4.9],r);const E=s.addSphere(.22,[A,4.13,-4.9],d,[1,1.25,1]);E.rotation.y=e()*3,s.addBox([.22,.05,.22],[A,4.38,-4.9],r),s.addBox([.16,.04,.16],[A,3.88,-4.9],r),s.addGlow([A,4.12,-4.75],"rgba(255,150,60,0.85)",1.5,.45)}s.addSign("MUKTIVERSO",[-7.3,4,-5.6],[4.4,1.1],"#29f2ff","FIGHTING LEAGUE",.14,.82),s.addSign("NEO-KYOTO",[7.2,3.25,-5.3],[3.2,.8],"#ff2e7e","SECTOR 09",-.14,.72),s.addKanji("雷",[-7.2,2.2,-3.4],1.6,"#52f5ff",.3),s.addKanji("闘",[7.5,1.8,-3],1.25,"#ff2e7e",-.3);for(const v of[-1,1])s.addBox([.12,4.2,.12],[v*7.7,2.1,-5.5],r),s.addBox([.15,.12,.15],[v*7.7,4.2,-5.5],v<0?o:c);s.addBox([7.2,.35,2.8],[0,3.1,-10.2],a),s.addBox([8.8,.3,3.4],[0,3.4,-10.2],r,[.05,0,0]);for(const v of[-1,1])s.addBox([.3,3,.3],[v*3,1.5,-10.2],i);s.addBox([7,.18,.2],[0,2.2,-8.8],l);for(const v of[-6.3,6.3])s.addCylinder(.12,.16,3.4,[v,1.7,-2.9],r,[0,0,0],8),s.addSphere(.17,[v,3.45,-2.9],l,[1,1.2,1]),s.addGlow([v,3.45,-2.65],"rgba(255,180,90,0.9)",1.4,.4);s.addCrowd(26,-7,.82,9,395537,.4),s.addGlow([0,.7,-14],"rgba(40,120,255,0.35)",18,.25),s.addGlow([0,3.2,-12],"rgba(255,46,126,0.18)",12,.18)}function lg(s){const e=s.rng,t=s.mat("steelDark",2499362,{roughness:.58,metalness:.72}),n=s.mat("steelMid",4077361,{roughness:.45,metalness:.78}),i=s.mat("rust",5909014,{roughness:.86,metalness:.35}),r=s.mat("foundryBlack",657673,{roughness:.9,metalness:.2}),a=s.emissive("molten",16739094,3.2,{roughness:.25,metalness:.1}),o=s.emissive("moltenHot",16761415,4.2,{roughness:.2}),c=s.emissive("foundryLamp",16757596,2.8),l=s.mat("factoryBg",1051659,{roughness:.95});s.addBox([38,12,3],[0,5.2,-18],l);for(let x=0;x<7;x++){const g=-16+x*5.4,m=4+e()*6;s.addBox([3.8,m,2.2],[g,m/2+2,-16.8],l);for(let p=0;p<6;p++)e()>.55||s.addBox([.32,.46,.04],[g-1.2+p%3*1.2,3.2+Math.floor(p/3)*1.6,-15.65],c,[0,0,0],s.root,!1)}for(const x of[-12,12.5])s.addCylinder(1,1.35,13,[x,6.5,-19],r,[0,0,0],12),s.addCylinder(1.15,1.15,.6,[x,13.2,-19],i,[0,0,0],12),s.addBox([.35,.6,.1],[x,12.5,-17.9],c,[0,0,0],s.root,!1);const d=s.mat("furnaceShell",2893089,{roughness:.5,metalness:.68});s.addCylinder(2.4,2.8,4.8,[0,2.4,-8.1],d,[0,0,0],24),s.addCylinder(2.9,2.9,.6,[0,4.9,-8.1],n,[0,0,0],24),s.addCylinder(1.8,2.2,2.3,[0,6.1,-8.1],d,[0,0,0],20),s.addCylinder(1.3,1.3,1,[0,7.7,-8.1],t,[0,0,0],16);const h=new $e(new sc(1.65,32),s.mat("furnaceMouth",16730634,{emissive:16727304,emissiveIntensity:3.2,roughness:.2}));h.position.set(0,2.9,-5.54),s.root.add(h),s.disposables.push(h.geometry),s.addGlow([0,2.9,-5.2],"rgba(255,102,20,0.95)",8,.8),s.addGlow([0,4.3,-7.5],"rgba(255,110,30,0.45)",16,.3);for(let x=0;x<12;x++){const g=x/12*Math.PI*2;s.addSphere(.09,[Math.cos(g)*2,2.9+Math.sin(g)*2,-5.52],o,[1,1,.5])}s.addCylinder(.8,1.1,6,[0,11.2,-8.1],r,[0,0,0],14),s.addGlow([.2,13.2,-8.1],"rgba(80,60,55,0.3)",9,.25),s.addBox([23,.4,1.7],[0,4.4,-6.6],t),s.addBox([23,.09,.09],[0,5.3,-6],i);for(let x=-10.5;x<=10.5;x+=1.5)s.addBox([.06,.9,.06],[x,4.9,-6],i);for(const x of[-9,9])s.addBox([.5,8.8,.5],[x,4.4,-6.8],t),s.addBox([.18,9.2,.18],[x,4.6,-7.4],i,[0,0,.25]);for(const x of[-1,1])s.addBox([.35,8.5,.35],[x*6.2,4.5,-10],n,[0,0,x*.25]),s.addBox([.25,7,.25],[x*7.4,4.2,-9.5],i,[0,0,x*-.55]);s.addBox([14,.35,.35],[0,8.4,-9.4],n),s.addBox([14,.18,.18],[0,7,-9.4],i);for(const x of[-1,1])s.addBox([2.4,.16,8],[x*7.3,.05,1],a,[0,0,0],s.root,!1),s.addGlow([x*7.3,.35,1],"rgba(255,120,30,0.55)",7,.45),s.addBox([2.9,.42,.35],[x*7.3,.21,5.1],r),s.addBox([2.9,.42,.35],[x*7.3,.21,-3.1],r),s.addPointLight([x*6.6,.8,2],16738842,22,12,2);for(const x of[-1,1])s.addCylinder(.22,.22,7.6,[x*8.9,3.8,-3.2],n,[0,0,0],10),s.addCylinder(.22,.22,4.2,[x*6.8,6,-3.2],n,[0,0,Math.PI/2],10),s.addCylinder(.28,.28,.5,[x*8.9,2,-3.2],i,[0,0,0],10),s.addCylinder(.28,.28,.5,[x*8.9,5.5,-3.2],i,[0,0,0],10);for(const x of[-4.4,4.4]){for(let g=0;g<6;g++)s.addCylinder(.05,.05,.5,[x,8.4-g*.48,-6.4],n,[0,0,0],6);s.addBox([.55,.08,.55],[x,5.5,-6.4],i)}for(const x of[-4,4])s.addBox([.04,2,.04],[x,7,-4.2],r),s.addSphere(.24,[x,6,-4.2],c,[1,1.2,1]),s.addGlow([x,5.9,-4],"rgba(255,190,110,0.9)",2.2,.55),s.addPointLight([x,5.8,-3.8],16753997,12,10,2);s.addCrowd(16,-7.6,4.45,8.2,525830,.3);const u=s.tex(cn("rgba(100,90,85,0.28)")),f=[];for(let x=0;x<7;x++){const g=s.addBillboard(u,[.2+(e()-.5)*2,13+e()*4,-8.1],3+e()*3,9075314,.25,!1);g.userData.speed=.35+e()*.4,f.push(g)}s.animated.push(x=>{for(const g of f)g.position.y+=g.userData.speed*x,g.position.x+=Math.sin(s.time*.4+g.position.y)*.08*x,g.material.opacity=Math.max(.02,.25-(g.position.y-13)*.02),g.position.y>18&&(g.position.y=12,g.material.opacity=.25)}),s.addGlow([0,1.2,-12],"rgba(255,90,20,0.18)",22,.2)}function hg(s){const e=s.rng,t=new Nt({color:9363442,emissive:1871792,emissiveIntensity:.45,roughness:.12,metalness:.1,transparent:!0,opacity:.55});s.materials.push(t),s.mat("iceDark",1718857,{roughness:.3,metalness:.2});const n=s.mat("snow",14413558,{roughness:.88,metalness:0}),i=s.mat("glacierRock",1054753,{roughness:.92,metalness:.1}),r=s.mat("frozenWood",3095880,{roughness:.82,metalness:.15}),a=s.mat("frozenWoodLight",5860726,{roughness:.68}),o=s.emissive("iceGlow",9435391,2.6),c=s.emissive("iceMoon",15269887,3),l=s.mat("deepIce",532525,{roughness:.5,metalness:.2,transparent:!0,opacity:.8});for(let h=0;h<9;h++){const u=-28+h*7+(e()-.5)*2,f=9+e()*13,x=s.addCylinder(.5,3.5+e()*3.5,f,[u,f/2-2,-23-e()*8],i,[0,e()*3,0],5);x.scale.z=.8,s.addCylinder(.05,2+e()*1.2,f*.35,[u,f*.82,-23-e()*8],n,[0,e()*3,0],5)}const d=[[-8.2,3,-3.6],[-7.5,4.6,-6.3],[8.2,3.4,-3.2],[7.3,5.2,-6.5],[-5.2,2.3,-9.5],[5.4,2.6,-9.6],[-9.6,2,1.7],[9.2,2.2,1.5]];for(let h=0;h<d.length;h++){const[u,f,x]=d[h],g=.12+e()*.2,m=.55+e()*.4;s.addCylinder(g,m,f,[u,f/2,x],h%3===0?t:l,[0,e()*3,0],6),s.addCylinder(g*.6,g,f*.25,[u,f+f*.1,x],t,[0,e()*3,0],6),s.addGlow([u,f*.6,x+.45],"rgba(130,240,255,0.35)",f*1.2,.25)}for(let h=0;h<16;h++){const u=-9+h/15*18;Math.abs(u)<5.5||s.addSphere(.7+e()*.6,[u,.1,-6+e()*1.4],n,[1.6,.35,1])}for(const h of[-1,1])for(let u=0;u<5;u++)s.addSphere(.55+e()*.4,[h*(9.4+e()),.05,-4+u*2],n,[1.8,.4,1.2]);for(const h of[-1,1]){s.addBox([.46,5,.46],[h*3.9,2.5,-5.6],r),s.addBox([.7,.4,.9],[h*3.9,.2,-5.6],n),s.addBox([.28,.3,.28],[h*3.9,5,-5.6],o);for(let u=0;u<4;u++)s.addCylinder(.02,.09,.4+e()*.5,[h*(3.9+(e()-.5)*.8),4.6-u*.18,-5.25],t,[0,0,0],5)}s.addBox([9.4,.42,.7],[0,5,-5.6],a),s.addBox([9.8,.26,.9],[0,5.28,-5.6],n),s.addBox([7.6,.26,.5],[0,4.18,-5.6],r),s.addBox([7.8,.3,.65],[0,4.4,-5.6],n),s.addKanji("氷",[0,3.7,-5.2],1.1,"#a8f9ff");for(const h of[-2.8,-1.1,1.1,2.8])s.addCylinder(.025,.11,.8+e()*.7,[h,3.8,-5.2],t,[0,0,0],5);s.addBanner("氷",[-7,3.8,-5.8],[.9,2.8],"#0c2d3b","#b9f8ff",.12),s.addBanner("静",[7,3.7,-5.8],[.9,2.8],"#0c2d3b","#b9f8ff",-.12);for(const h of[-1,1]){const u=h*6.4;s.addCylinder(.32,.22,.7,[u,.35,-2.3],i,[0,0,0],10),s.addSphere(.3,[u,1.05,-2.3],c,[1,1.3,1]),s.addGlow([u,1.15,-2.1],"rgba(120,235,255,0.9)",2.3,.55),s.addPointLight([u,1.1,-2],8383231,14,11,2)}for(const h of[-1,1]){s.addCylinder(.11,.22,4.6,[h*8.6,2.4,-4.8],r,[0,0,h*.16],7);for(let u=0;u<6;u++){const f=1.2+u*.55;s.addCylinder(.05,.08,1,[h*(8.35-u*.12),f+.6,-4.8+u*.08],a,[0,0,h*(.8+e()*.3)],5),s.addSphere(.09,[h*(7.7-u*.1),f+1.05,-4.7],o,[1,.5,1])}}s.addGlow([0,.55,-7.5],"rgba(160,230,255,0.25)",20,.28),s.addGlow([-9,1,-2],"rgba(130,230,255,0.25)",8,.25),s.addGlow([9,1,-2],"rgba(130,230,255,0.25)",8,.25),s.addCrowd(18,-7.4,.75,8.5,462871,.35)}function dg(s){const e=s.rng,t=s.mat("gardenStone",3817784,{roughness:.86,metalness:.08}),n=s.mat("gardenStoneDark",2106911,{roughness:.9}),i=s.mat("gardenWood",4922392,{roughness:.72,metalness:.1}),r=s.mat("gardenWoodDark",2625551,{roughness:.82}),a=s.mat("gardenRoof",2434858,{roughness:.65,metalness:.22}),o=s.mat("bambooGreen",4811579,{roughness:.68}),c=s.mat("bambooLight",8100684,{roughness:.58}),l=s.mat("bambooLeaf",3755823,{roughness:.8}),d=s.emissive("gardenGold",16761415,2),h=s.emissive("gardenWarm",16757596,2.5),u=s.mat("gardenPaper",16769196,{roughness:.8,emissive:16751160,emissiveIntensity:.45}),f=new Nt({color:2845546,emissive:670524,emissiveIntensity:.3,roughness:.08,metalness:.5,transparent:!0,opacity:.72});s.materials.push(f);for(let y=0;y<8;y++){const _=-28+y*8;s.addSphere(8+e()*5,[_,-4+e()*2,-26-e()*5],s.mat("hill",1582365,{roughness:1}),[1.2,.42,.7])}const x=42,g=new Ci(.035,.06,1,6),m=new cs(g,o,x),p=new ht,S=[];for(let y=0;y<x;y++){const w=(y%2?1:-1)*(9.4+e()*5.8),L=-7.5+e()*6,I=4+e()*6;if(p.position.set(w,I/2,L),p.scale.set(1,I,1),p.rotation.set((e()-.5)*.12,e()*3,(e()-.5)*.12),p.updateMatrix(),m.setMatrixAt(y,p.matrix),e()>.45)for(let O=0;O<4;O++)S.push([w+(e()-.5)*1.3,I*(.55+e()*.4),L+(e()-.5)*1.2])}m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,s.root.add(m),s.disposables.push(g),s.materials.push(o);const v=new ps(.7,.22),b=new cs(v,l,S.length);S.forEach((y,_)=>{p.position.set(y[0],y[1],y[2]),p.rotation.set(e()*2,e()*3,e()*2),p.scale.setScalar(.8+e()*1.4),p.updateMatrix(),b.setMatrixAt(_,p.matrix)}),b.instanceMatrix.needsUpdate=!0,b.frustumCulled=!1,s.root.add(b),s.disposables.push(v),s.materials.push(l);for(const y of[-1,1])for(let _=0;_<3;_++){const w=y*(7.7+_*.55),L=-2.2-_*1.4,I=3.4+e()*2.2;s.addCylinder(.055,.09,I,[w,I/2,L],_%2?c:o,[0,0,y*.05],6);for(let O=0;O<4;O++)s.addCylinder(.06,.065,.05,[w,1+O*(I/5),L],c,[0,0,0],6);for(let O=0;O<4;O++){const G=s.addPlane([.8,.2],[w+y*(.5+e()*.5),I*.6+O*.5,L],l,[e(),e()*3,e()]);G.castShadow=!1}}s.addBox([8,.5,4.2],[0,.25,-9.2],n);for(const y of[-1,1])for(const _ of[-10.3,-8.1])s.addCylinder(.2,.24,3.5,[y*3.1,2.1,_],i,[0,0,0],8);s.addBox([7.4,.4,3.6],[0,3.9,-9.2],r),s.addBox([9.6,.28,5],[0,4.15,-9.2],a,[.08,0,0]),s.addBox([8.8,.22,4.4],[0,4.48,-9.2],a,[.14,0,0]);for(const y of[-1,1])s.addBox([1.8,.16,4.2],[y*5.1,4.25,-9.2],a,[.12,0,y*.1]),s.addBox([1.4,.1,3.6],[y*5.5,4.5,-9.2],a,[.2,0,y*.16]);s.addBox([6.8,.2,.18],[0,3.55,-7.5],d),s.addKanji("和",[0,3.3,-7.25],1.3,"#ffd270");for(const y of[-2.4,0,2.4])s.addBox([.025,.6,.025],[y,3.4,-7.7],r),s.addSphere(.18,[y,3.05,-7.7],u,[1,1.25,1]),s.addGlow([y,3.02,-7.5],"rgba(255,180,90,0.8)",1.7,.4);for(const y of[-1,1]){const _=y*5.2,w=-1.4;s.addBox([.5,.22,.5],[_,.11,w],n),s.addCylinder(.12,.17,.9,[_,.66,w],t,[0,0,0],6),s.addBox([.42,.16,.42],[_,1.18,w],t),s.addBox([.3,.28,.3],[_,1.4,w],h),s.addBox([.48,.1,.48],[_,1.58,w],t),s.addGlow([_,1.4,w+.15],"rgba(255,180,80,0.9)",1.5,.45),s.addPointLight([_,1.4,w+.3],16757596,8,8,2)}const A=-7.8;s.addBox([3.8,.22,1.5],[A,.75,-5.2],i,[0,0,.1]);for(const y of[-1,1]){s.addBox([4,.12,.12],[A,1.35,-5.2+y*.7],i);for(let _=-1;_<=1;_++)s.addCylinder(.06,.06,.7,[A+_*1.4,1.05,-5.2+y*.7],i,[0,0,0],5)}const E=new wt({color:10348511,transparent:!0,opacity:.26,depthWrite:!1,blending:vt});s.materials.push(E);const C=s.addPlane([2.8,7.2],[10.6,3.8,-9.5],E,[0,-.2,0]);C.renderOrder=1;const U=s.addPlane([1.2,5.8],[10.3,3,-9.3],E.clone(),[0,-.2,0]);U.material.opacity=.18,s.materials.push(U.material),s.addGlow([10.4,1,-8.8],"rgba(180,255,240,0.35)",5,.3),s.addCylinder(1.2,1.8,1,[10.4,.2,-9.4],f,[0,0,0],12),s.addGlow([0,.6,-8],"rgba(255,190,130,0.2)",18,.28),s.addGlow([-8.5,1.2,-4],"rgba(170,255,150,0.18)",8,.2);for(let y=0;y<5;y++){const _=-4+y*2;s.addSphere(.13,[_,3.4+Math.sin(y*1.4)*.12,-3.8],u,[1,1.2,1]),s.addGlow([_,3.4,-3.65],"rgba(255,170,80,0.7)",.9,.35)}s.addCrowd(22,-7.2,.8,9.2,1053710,.45)}function ug(s){switch(s.data.id){case"foundry":lg(s);break;case"glacier":hg(s);break;case"garden":dg(s);break;case"neon":default:cg(s);break}}new N(0,1,0);class fg{constructor(e,t,n="high"){this.scene=e,this.data=t,this.theme=t.theme,this.quality=n,this.root=new ke,this.root.name=`arena-${t.id}`,this.scene.add(this.root),this.materialCache=new Map,this.materials=[],this.textures=[],this.animated=[],this.tweens=[],this.time=0,this.rng=Fh(t.id.split("").reduce((i,r)=>i+r.charCodeAt(0),7)),this.disposables=[],e.fog=new ec(this.theme.fog,this.theme.fogNear,this.theme.fogFar),this.buildLights(),this.buildSky(),this.buildGround(),this.buildEdge(),ug(this),this.buildParticles()}mat(e,t,n={}){if(this.materialCache.has(e))return this.materialCache.get(e);const i=Uh(t,n);return this.materialCache.set(e,i),this.materials.push(i),i}emissive(e,t,n=1.6,i={}){const r=`emissive-${e}-${t}`;if(this.materialCache.has(r))return this.materialCache.get(r);const a=new Nt({color:t,emissive:t,emissiveIntensity:n,roughness:i.roughness??.35,metalness:i.metalness??.2,transparent:i.transparent??!1,opacity:i.opacity??1});return this.materialCache.set(r,a),this.materials.push(a),a}tex(e){return this.textures.push(e),e}addBox(e,t,n,i=[0,0,0],r=this.root,a=!0){const o=new $e(new oi(e[0],e[1],e[2]),n);return o.position.set(t[0],t[1],t[2]),o.rotation.set(i[0],i[1],i[2]),o.castShadow=a,o.receiveShadow=a,r.add(o),this.disposables.push(o.geometry),o}addCylinder(e,t,n,i,r,a=[0,0,0],o=12,c=this.root,l=!0){const d=new $e(new Ci(e,t,n,o),r);return d.position.set(i[0],i[1],i[2]),d.rotation.set(a[0],a[1],a[2]),d.castShadow=l,d.receiveShadow=l,c.add(d),this.disposables.push(d.geometry),d}addSphere(e,t,n,i=[1,1,1],r=this.root){const a=new $e(new en(e,16,12),n);return a.position.set(t[0],t[1],t[2]),a.scale.set(i[0],i[1],i[2]),a.castShadow=!0,a.receiveShadow=!0,r.add(a),this.disposables.push(a.geometry),a}addPlane(e,t,n,i=[0,0,0],r=this.root){const a=new $e(new ps(e[0],e[1]),n);return a.position.set(t[0],t[1],t[2]),a.rotation.set(i[0],i[1],i[2]),r.add(a),this.disposables.push(a.geometry),a}addBillboard(e,t,n,i=16777215,r=1,a=!0){const o=new ni({map:e,color:i,transparent:!0,opacity:r,depthWrite:!1,blending:a?vt:si});this.materials.push(o);const c=new bi(o);return c.position.set(t[0],t[1],t[2]),c.scale.set(n,n,1),this.root.add(c),c}addGlow(e,t,n=2,i=.7){const r=this.tex(cn(t));return this.addBillboard(r,e,n,16777215,i,!0)}addSign(e,t,n,i="#29f2ff",r="",a=0,o=.95){const c=this.tex(rg(e,i,r)),l=new wt({map:c,transparent:!0,opacity:o,depthWrite:!1,blending:vt,side:Ht,toneMapped:!1});this.materials.push(l);const d=this.addPlane(n,t,l,[0,a,0]);return d.renderOrder=2,d}addKanji(e,t,n,i="#ff2e7e",r=0){const a=this.tex(ag(e,i)),o=new wt({map:a,transparent:!0,depthWrite:!1,blending:vt,side:Ht,toneMapped:!1});return this.materials.push(o),this.addPlane(n,t,o,[0,r,0])}addBanner(e,t,n,i="#791229",r="#f1dfb8",a=0){const o=this.tex(og(e,i,r)),c=new Nt({map:o,roughness:.9,side:Ht});return this.materials.push(c),this.addPlane(n,t,c,[0,a,0])}addCrowd(e=26,t=-6.7,n=.85,i=9.5,r=658450,a=.5){const o=new Ei(.2,.62,3,7),c=new en(.16,8,6),l=new Nt({color:r,roughness:.9,metalness:.02}),d=new Nt({color:r,roughness:.9});this.materials.push(l,d);const h=new cs(o,l,e),u=new cs(c,d,e),f=new ht;for(let x=0;x<e;x++){const g=(this.rng()-.5)*i*2,m=t+(this.rng()-.5)*1.2,p=.85+this.rng()*a;f.position.set(g,n*p,m),f.rotation.set(0,(this.rng()-.5)*.5,0),f.scale.setScalar(.8+this.rng()*.35),f.updateMatrix(),h.setMatrixAt(x,f.matrix),f.position.y+=.52*p,f.scale.multiplyScalar(.9),f.updateMatrix(),u.setMatrixAt(x,f.matrix)}return h.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,h.frustumCulled=!1,u.frustumCulled=!1,this.root.add(h,u),this.disposables.push(o,c),{bodies:h,heads:u}}addPointLight(e,t,n=10,i=12,r=2){const a=new Yr(t,n,i,r);return a.position.set(e[0],e[1],e[2]),this.root.add(a),a}buildLights(){const e=this.theme,t=new Yu(e.hemiSky,e.hemiGround,.75);this.root.add(t);const n=new Bo(e.key,e.keyIntensity);n.position.set(4.5,10,7),n.target.position.set(0,1,0),n.castShadow=!0;const i=this.quality==="low"?512:1024;n.shadow.mapSize.set(i,i),n.shadow.camera.left=-11,n.shadow.camera.right=11,n.shadow.camera.top=11,n.shadow.camera.bottom=-7,n.shadow.camera.near=1,n.shadow.camera.far=30,n.shadow.bias=-6e-4,n.shadow.normalBias=.035,this.root.add(n,n.target),this.keyLight=n;const r=new Bo(e.rim,e.rimIntensity);r.position.set(-7,6,-8),r.target.position.set(0,1.2,0),this.root.add(r,r.target);const a=new Yr(e.fill,18,26,2);a.position.set(3,3.5,6),this.root.add(a);const o=new Rh(16777215,55,30,.62,.9,1.6);o.position.set(0,12,4),o.target.position.set(0,0,0),this.root.add(o,o.target)}buildSky(){this.theme;const e={neon:[[0,"#01030a"],[.38,"#071329"],[.61,"#14213d"],[.78,"#2a0b27"],[1,"#09050d"]],foundry:[[0,"#160806"],[.3,"#45130b"],[.55,"#942f14"],[.75,"#e07a2f"],[1,"#1b0a06"]],glacier:[[0,"#01040c"],[.32,"#06203c"],[.58,"#0d4e6b"],[.78,"#2b7a88"],[1,"#07121c"]],garden:[[0,"#081316"],[.3,"#1e3b34"],[.56,"#587644"],[.78,"#c99a5e"],[1,"#1b1b12"]]}[this.data.id]||[[0,"#05070d"],[1,"#05070d"]],t={neon:[390,330,190,"rgba(60,200,255,0.32)"],foundry:[380,350,230,"rgba(255,120,40,0.5)"],glacier:[400,300,200,"rgba(120,230,255,0.32)"],garden:[380,340,210,"rgba(255,190,100,0.38)"]}[this.data.id],n=this.tex(ig(e,this.data.id==="neon"||this.data.id==="glacier"?110:0,t)),i=new wt({map:n,depthWrite:!1,fog:!1,toneMapped:!1});this.materials.push(i);const r=this.addPlane([80,48],[0,13,-34],i,[0,0,0]);if(r.renderOrder=-20,this.data.id==="neon"){this.addBillboard(this.tex(cn("rgba(180,245,255,0.9)")),[-10,11.5,-26],7,16777215,.8,!0);const a=this.tex(cn("rgba(235,255,255,1)"));this.addBillboard(a,[-10,11.5,-25.9],2.2,15269887,.95,!1)}else this.data.id==="foundry"?(this.addBillboard(this.tex(cn("rgba(255,210,130,0.95)")),[8,8.2,-27],12,16761975,.55,!0),this.addBillboard(this.tex(cn("rgba(255,245,210,1)")),[8,8.2,-26.9],4.2,16769184,.9,!1)):this.data.id==="glacier"?(this.addBillboard(this.tex(cn("rgba(200,250,255,0.95)")),[-8,10.8,-27],8,14220287,.55,!0),this.addBillboard(this.tex(cn("rgba(255,255,255,1)")),[-8,10.8,-26.9],2.6,16777215,.9,!1)):(this.addBillboard(this.tex(cn("rgba(255,225,160,0.9)")),[9,8.8,-28],14,16765578,.52,!0),this.addBillboard(this.tex(cn("rgba(255,250,225,1)")),[9,8.8,-27.9],4.6,16773826,.85,!1))}buildGround(){const e=this.theme,t=this.tex(sg(e.groundPattern,e.floor,e.floorAccent));this.floorMaterial=new Nt({map:t,color:16777215,roughness:.48,metalness:.28}),this.materials.push(this.floorMaterial),this.addBox([32,.8,18],[0,-.4,0],this.floorMaterial,[0,0,0]);const n=this.mat("lowerSlab",461327,{roughness:.9,metalness:.25});this.addBox([34,1.3,20],[0,-1.15,0],n,[0,0,0]);const i=this.mat("stepStone",e.floorAccent,{roughness:.72,metalness:.2});this.addBox([34,.32,1.8],[0,-.16,9.9],i),this.addBox([34,.55,1.1],[0,-.38,11.2],i),this.addBox([34,.8,.7],[0,-.6,12.2],this.mat("stepDark",395276,{roughness:.9}));const r=new Ce(e.emissive),a=new Nt({color:r,emissive:r,emissiveIntensity:2.6,roughness:.3,metalness:.4});this.materials.push(a),this.addBox([19.4,.035,.08],[0,.018,6.4],a),this.addBox([19.4,.035,.08],[0,.018,-6.4],a),this.addBox([.08,.035,12.8],[-9.7,.018,0],a),this.addBox([.08,.035,12.8],[9.7,.018,0],a);const o=new $e(new ta(2.9,3.04,64),new wt({color:e.emissive,transparent:!0,opacity:.28,blending:vt,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.016,this.root.add(o),this.disposables.push(o.geometry),this.addKanji(this.data.id==="foundry"?"鋼":this.data.id==="glacier"?"氷":this.data.id==="garden"?"和":"雷",[0,.018,0],4,"#"+e.emissive.toString(16).padStart(6,"0"),0).rotation.x=-Math.PI/2;const c=this.root.children[this.root.children.length-1];c!=null&&c.isMesh&&(c.rotation.x=-Math.PI/2,c.material.opacity=.09)}buildEdge(){const e=this.theme,t=this.mat("edgePosts",e.floorAccent,{roughness:.55,metalness:.55}),n=this.emissive("edgeGlow",e.emissive,2.2,{roughness:.4,metalness:.4});for(const i of[-1,1])for(let r=-3;r<=3;r++){const a=i*9.72,o=r*2;this.addBox([.18,.55,.18],[a,.27,o],t),this.addBox([.12,.08,.12],[a,.55,o],n)}}buildParticles(){const e=this.theme.particle;e==="rain"?this.buildRain():e==="snow"?this.buildSnow():e==="embers"?this.buildEmbers():e==="petals"&&this.buildPetals()}buildRain(){const e=this.quality==="low"?90:150,t=new Float32Array(e*6),n=new Float32Array(e);for(let o=0;o<e;o++){const c=(this.rng()-.5)*34,l=this.rng()*16,d=-8+this.rng()*15;t[o*6]=c,t[o*6+1]=l,t[o*6+2]=d,t[o*6+3]=c-.03,t[o*6+4]=l+.6,t[o*6+5]=d,n[o]=14+this.rng()*10}const i=new ut;i.setAttribute("position",new At(t,3));const r=new Qr({color:9427199,transparent:!0,opacity:.24,depthWrite:!1});this.materials.push(r);const a=new Mh(i,r);a.frustumCulled=!1,this.root.add(a),this.disposables.push(i),this.animated.push(o=>{const c=i.attributes.position.array;for(let l=0;l<e;l++)if(c[l*6+1]-=n[l]*o,c[l*6+4]-=n[l]*o,c[l*6+1]<-.2){const d=(this.rng()-.5)*34,h=12+this.rng()*6,u=-8+this.rng()*15;c[l*6]=d,c[l*6+1]=h,c[l*6+2]=u,c[l*6+3]=d-.03,c[l*6+4]=h+.6,c[l*6+5]=u}i.attributes.position.needsUpdate=!0})}buildSnow(){const e=this.quality==="low"?120:220,t=new Float32Array(e*3),n=new Float32Array(e),i=new Float32Array(e);for(let l=0;l<e;l++)t[l*3]=(this.rng()-.5)*34,t[l*3+1]=this.rng()*14,t[l*3+2]=-8+this.rng()*15,n[l]=.7+this.rng()*1.4,i[l]=this.rng()*Math.PI*2;const r=new ut;r.setAttribute("position",new At(t,3));const a=this.tex(Gs("snow")),o=new ai({size:.16,map:a,transparent:!0,opacity:.7,depthWrite:!1,color:14678783,blending:vt,sizeAttenuation:!0});this.materials.push(o);const c=new Ti(r,o);c.frustumCulled=!1,this.root.add(c),this.disposables.push(r),this.animated.push(l=>{const d=r.attributes.position.array;for(let h=0;h<e;h++)d[h*3+1]-=n[h]*l,d[h*3]+=Math.sin(this.time*.7+i[h])*.12*l,d[h*3+1]<0&&(d[h*3+1]=13+this.rng()*3,d[h*3]=(this.rng()-.5)*34);r.attributes.position.needsUpdate=!0})}buildEmbers(){const e=this.quality==="low"?80:140,t=new Float32Array(e*3),n=new Float32Array(e),i=new Float32Array(e);for(let l=0;l<e;l++)t[l*3]=(this.rng()-.5)*30,t[l*3+1]=this.rng()*10,t[l*3+2]=-6+this.rng()*12,n[l]=.4+this.rng()*1.2,i[l]=this.rng()*Math.PI*2;const r=new ut;r.setAttribute("position",new At(t,3));const a=this.tex(Gs("spark")),o=new ai({size:.2,map:a,transparent:!0,opacity:.8,depthWrite:!1,color:16752704,blending:vt,sizeAttenuation:!0});this.materials.push(o);const c=new Ti(r,o);c.frustumCulled=!1,this.root.add(c),this.disposables.push(r),this.animated.push(l=>{const d=r.attributes.position.array;for(let h=0;h<e;h++)d[h*3+1]+=n[h]*l,d[h*3]+=Math.sin(this.time*1.5+i[h])*.3*l,d[h*3+1]>11&&(d[h*3+1]=0,d[h*3]=(this.rng()-.5)*30);r.attributes.position.needsUpdate=!0})}buildPetals(){const e=this.quality==="low"?80:130,t=new Float32Array(e*3),n=new Float32Array(e),i=new Float32Array(e);for(let l=0;l<e;l++)t[l*3]=(this.rng()-.5)*32,t[l*3+1]=this.rng()*13,t[l*3+2]=-8+this.rng()*15,n[l]=.35+this.rng()*.7,i[l]=this.rng()*Math.PI*2;const r=new ut;r.setAttribute("position",new At(t,3));const a=this.tex(Gs("petal")),o=new ai({size:.19,map:a,transparent:!0,opacity:.85,depthWrite:!1,color:16757966,blending:si,sizeAttenuation:!0});this.materials.push(o);const c=new Ti(r,o);c.frustumCulled=!1,this.root.add(c),this.disposables.push(r),this.animated.push(l=>{const d=r.attributes.position.array;for(let h=0;h<e;h++)d[h*3+1]-=n[h]*l,d[h*3]+=Math.sin(this.time*1.1+i[h])*.4*l+.12*l,d[h*3+1]<.05&&(d[h*3+1]=12+this.rng()*3,d[h*3]=(this.rng()-.5)*32);r.attributes.position.needsUpdate=!0})}update(e){this.time+=e;for(const t of this.animated)t(e)}dispose(){var e,t,n,i;this.scene.remove(this.root),this.root.traverse(r=>{var a,o;r.isMesh&&((o=(a=r.geometry)==null?void 0:a.dispose)==null||o.call(a))});for(const r of this.materials)r.map&&((t=(e=r.map).dispose)==null||t.call(e)),(n=r.dispose)==null||n.call(r);for(const r of this.textures)(i=r.dispose)==null||i.call(r);this.scene.fog=null}}function Ul(s,e){if(e===Td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Uo||e===oh){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Uo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class pg extends gs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vg(t)}),this.register(function(t){return new yg(t)}),this.register(function(t){return new Cg(t)}),this.register(function(t){return new Lg(t)}),this.register(function(t){return new Pg(t)}),this.register(function(t){return new Mg(t)}),this.register(function(t){return new Sg(t)}),this.register(function(t){return new Tg(t)}),this.register(function(t){return new Eg(t)}),this.register(function(t){return new _g(t)}),this.register(function(t){return new wg(t)}),this.register(function(t){return new bg(t)}),this.register(function(t){return new Rg(t)}),this.register(function(t){return new Ag(t)}),this.register(function(t){return new xg(t)}),this.register(function(t){return new Ig(t)}),this.register(function(t){return new Dg(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Hs.extractUrlBase(e);a=Hs.resolveURL(l,this.path)}else a=Hs.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ah(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===kh){try{a[We.KHR_BINARY_GLTF]=new Ng(e)}catch(h){i&&i(h);return}r=JSON.parse(a[We.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new jg(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case We.KHR_MATERIALS_UNLIT:a[h]=new gg;break;case We.KHR_DRACO_MESH_COMPRESSION:a[h]=new Ug(r,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:a[h]=new Fg;break;case We.KHR_MESH_QUANTIZATION:a[h]=new kg;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function mg(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class xg{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const d=new Ce(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Wt);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bo(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yr(d),l.distance=h;break;case"spot":l=new Rh(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),wn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class gg{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){const i=[];e.color=new Ce(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Wt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,rt))}return Promise.all(i)}}class _g{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class vg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(o,o)}return Promise.all(r)}}class yg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class bg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Mg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Wt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,rt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Sg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Tg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(o[0],o[1],o[2],Wt),Promise.all(r)}}class Eg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class wg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(o[0],o[1],o[2],Wt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,rt)),Promise.all(r)}}class Ag{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Rg{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Cg{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Lg{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Pg{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Ig{constructor(e){this.name=We.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,d=i.count,h=i.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(f),d,h,u,i.mode,i.filter),f})})}else return null}}class Dg{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==ln.TRIANGLES&&l.mode!==ln.TRIANGLE_STRIP&&l.mode!==ln.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const x of h){const g=new Be,m=new N,p=new un,S=new N(1,1,1),v=new cs(x.geometry,x.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&S.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,g.compose(m,p,S));for(const b in c)if(b==="_COLOR_0"){const A=c[b];v.instanceColor=new ko(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&x.geometry.setAttribute(b,c[b]);ht.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),f.push(v)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const kh="glTF",Is=12,Fl={JSON:1313821514,BIN:5130562};class Ng{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Is),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Is,r=new DataView(e,Is);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Fl.JSON){const l=new Uint8Array(e,Is+a,o);this.content=n.decode(l)}else if(c===Fl.BIN){const l=Is+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ug{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const d in a){const h=Ho[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=Ho[d]||d.toLowerCase();if(a[d]!==void 0){const u=n.accessors[e.attributes[d]],f=ns[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){i.decodeDracoFile(d,function(f){for(const x in f.attributes){const g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}h(f)},o,l,Wt,u)})})}}class Fg{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class kg{constructor(){this.name=We.KHR_MESH_QUANTIZATION}}class Oh extends er{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=i-t,h=(n-t)/d,u=h*h,f=u*h,x=e*l,g=x-l,m=-2*f+3*u,p=f-u,S=1-m,v=p-u+h;for(let b=0;b!==o;b++){const A=a[g+b+o],E=a[g+b+c]*d,C=a[x+b+o],U=a[x+b]*d;r[b]=S*A+v*E+m*C+p*U}return r}}const Og=new un;class Bg extends Oh{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Og.fromArray(r).normalize().toArray(r),r}}const ln={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kl={9728:Vt,9729:Gt,9984:eh,9985:Fr,9986:Fs,9987:Gn},Ol={33071:Rn,33648:Vr,10497:wi},Va={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ho={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zg={CUBICSPLINE:void 0,LINEAR:Ks,STEP:js},Wa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hg(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),s.DefaultMaterial}function xi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function wn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gg(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function Vg(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wg(s){let e;const t=s.extensions&&s.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xa(t.attributes):e=s.indices+":"+Xa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xa(s.targets[n]);return e}function Xa(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Go(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xg(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const qg=new Be;class jg{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Ku(this.options.manager):this.textureLoader=new Qu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ah(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return xi(r,o,i),wn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,d]of a.children.entries())r(d,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(Hs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Va[i.type],o=ns[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new At(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Va[i.type],l=ns[i.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let g,m;if(f&&f!==h){const p=Math.floor(u/f),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(S);v||(g=new l(o,p*f,i.count*f/d),v=new vh(g,f/d),t.cache.add(S,v)),m=new Zs(v,c,u%f/d,x)}else o===null?g=new l(i.count*c):g=new l(o,u,i.count*c),m=new At(g,c,x);if(i.sparse!==void 0){const p=Va.SCALAR,S=ns[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,A=new S(a[1],v,i.sparse.count*p),E=new l(a[2],b,i.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,U=A.length;C<U;C++){const y=A[C];if(m.setX(y,E[C*c]),c>=2&&m.setY(y,E[C*c+1]),c>=3&&m.setZ(y,E[C*c+2]),c>=4&&m.setW(y,E[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=kl[u.magFilter]||Gt,d.minFilter=kl[u.minFilter]||Gn,d.wrapS=Ol[u.wrapS]||wi,d.wrapT=Ol[u.wrapT]||wi,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Vt&&d.minFilter!==Gt,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let x=u;t.isImageBitmapLoader===!0&&(x=function(g){const m=new Ct(g);m.needsUpdate=!0,u(m)}),t.load(Hs.resolveURL(h,r.path),x,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),wn(h,a),h.userData.mimeType=a.mimeType||Xg(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[We.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new ai,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Qr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Nt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[We.KHR_MATERIALS_UNLIT]){const h=i[We.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Wt),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,rt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ht);const d=r.alphaMode||Wa.OPAQUE;if(d===Wa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Wa.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==wt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wt){const h=r.emissiveFactor;o.emissive=new Ce().setRGB(h[0],h[1],h[2],Wt)}return r.emissiveTexture!==void 0&&a!==wt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,rt)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),wn(h,r),t.associations.set(h,{materials:e}),r.extensions&&xi(i,h,r),h})}createUniqueName(e){const t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Bl(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=Wg(l),h=i[d];if(h)a.push(h.promise);else{let u;l.extensions&&l.extensions[We.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Bl(new ut,l,t),i[d]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const d=a[c].material===void 0?Hg(this.cache):this.getDependency("material",a[c].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,x=d.length;f<x;f++){const g=d[f],m=a[f];let p;const S=l[f];if(m.mode===ln.TRIANGLES||m.mode===ln.TRIANGLE_STRIP||m.mode===ln.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new wu(g,S):new $e(g,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ln.TRIANGLE_STRIP?p.geometry=Ul(p.geometry,oh):m.mode===ln.TRIANGLE_FAN&&(p.geometry=Ul(p.geometry,Uo));else if(m.mode===ln.LINES)p=new Mh(g,S);else if(m.mode===ln.LINE_STRIP)p=new ea(g,S);else if(m.mode===ln.LINE_LOOP)p=new Iu(g,S);else if(m.mode===ln.POINTS)p=new Ti(g,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Vg(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),wn(p,r),m.extensions&&xi(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&xi(i,h[0],r),h[0];const u=new ke;r.extensions&&xi(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Qd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new oc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h){o.push(h);const u=new Be;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new nc(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],d=[];for(let h=0,u=i.channels.length;h<u;h++){const f=i.channels[h],x=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,S=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(x),d.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],x=h[2],g=h[3],m=h[4],p=[];for(let v=0,b=u.length;v<b;v++){const A=u[v],E=f[v],C=x[v],U=g[v],y=m[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const _=n._createAnimationTracks(A,E,C,U,y);if(_)for(let w=0;w<_.length;w++)p.push(_[w])}const S=new Hu(r,void 0,p);return wn(S,i),S})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,d=o.length;l<d;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,qg)});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(r.isBone===!0?d=new bh:l.length>1?d=new ke:l.length===1?d=l[0]:d=new ht,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(r.name&&(d.userData.name=r.name,d.name=a),wn(d,r),r.extensions&&xi(n,d,r),r.matrix!==void 0){const h=new Be;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!i.associations.has(d))i.associations.set(d,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(d);i.associations.set(d,{...h})}return i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new ke;n.name&&(r.name=i.createUniqueName(n.name)),wn(r,n),n.extensions&&xi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++)r.add(c[d]);const l=d=>{const h=new Map;for(const[u,f]of i.associations)(u instanceof yn||u instanceof Ct)&&h.set(u,f);return d.traverse(u=>{const f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];ei[r.path]===ei.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(ei[r.path]){case ei.weights:l=ls;break;case ei.rotation:l=hs;break;case ei.translation:case ei.scale:l=ds;break;default:switch(n.itemSize){case 1:l=ls;break;case 2:case 3:default:l=ds;break}break}const d=i.interpolation!==void 0?zg[i.interpolation]:Ks,h=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const x=new l(c[u]+"."+ei[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Go(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof hs?Bg:Oh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Kg(s,e,t){const n=e.attributes,i=new bn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){const d=Go(ns[o.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new N,c=new N;for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,x=u.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),u.normalized){const g=Go(ns[u.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new In;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Bl(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=Ho[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Je.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),wn(s,e),Kg(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Gg(s,e.targets,t):s})}function Yg(s){const e=new Map,t=new Map,n=s.clone();return Bh(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Bh(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Bh(s.children[n],e.children[n],t)}function $g(s){const{build:e,palette:t}=s,n=s.height=e.height,i=e.bulk||1,r=e.arm||1,a=e.leg||1,o=.92*n,c=.415*n*a,l=.4*n*a,d=.3*n*r,h=.265*n*r,u=.225*n*(e.shoulders/.52),f=.145*n*(.8+i*.24),x=.2*n*(.82+i*.26),g={s:n,bulk:i,hipY:o,thighLen:c,shinLen:l,upperArmLen:d,foreArmLen:h,shoulderWidth:u,hipWidth:f,torsoWidth:x};s.dims=g;const m=s.mat("skin",t.skin,{roughness:.72,metalness:.02}),p=s.mat("skinShade",t.skinShadow,{roughness:.8}),S=s.bodyPivot,v=new ke;v.position.y=o,S.add(v),s.joints.hips=v;const b=new ke;v.add(b),s.joints.spine=b;const A=new ke;A.position.y=.37*n,b.add(A),s.joints.chest=A;const E=new ke;E.position.y=.205*n,A.add(E),s.joints.neck=E;const C=new ke;C.position.y=.09*n,E.add(C),s.joints.head=C;const y=vi(b,[[.001,0],[.14,.015],[.19,.09],[.225,.19],[.255,.29],[.285,.36],[.255,.44],[.2,.5],[.145,.53]],m,[0,.005,0],[x/.22,1,.63],20);s.parts.torso=y,Ye(b,.19*n,m,[0,.12*n,0],[1.05,.9,.74]),Ye(b,.145*n,p,[0,.03*n,-.01],[1.05,.7,.8],12),Ye(v,.18*n,m,[0,-.02*n,0],[1,.8,.78]),Et(E,.068*n*i,.08*n*i,.13*n,m,[0,.02*n,0],[0,0,0],12),Ye(A,.13*n,p,[0,.19*n,-.01],[1.4,.55,.8],12),Et(E,.032*n,.032*n,.06*n,p,[0,.09*n,0],[0,0,0],8);for(const _ of[-1,1]){const w=_<0?"L":"R",L=new ke;L.position.set(_*u,.155*n,.005),A.add(L),s.joints[`shoulder${w}`]=L,Ye(L,.105*n*i,m,[0,-.005*n,0],[1,.95,.95],14),Os(L,.072*n*i,d,m,[0,-d/2,0],[0,0,0],10);const I=new ke;I.position.y=-d,L.add(I),s.joints[`elbow${w}`]=I,Ye(I,.063*n*i,p,[0,0,0],[1,1,1],10),Os(I,.058*n*i,h,m,[0,-h/2,0],[0,0,0],10);const O=new ke;O.position.y=-h,I.add(O),s.joints[`wrist${w}`]=O;const G=new ke;G.position.set(0,-.045*n,.01*n),O.add(G),Ye(G,.064*n*i,m,[0,0,0],[1,1.18,.98],12),De(G,[.1*n,.055*n,.1*n],p,[0,.01*n,.035*n],[0,0,0]),s.parts[`hand${w}`]=G,s.joints[`hand${w}`]=G,Et(I,.061*n*i,.059*n*i,.03*n,p,[0,-.03*n,0],[0,0,0],8)}for(const _ of[-1,1]){const w=_<0?"L":"R",L=new ke;L.position.set(_*f,-.015*n,0),v.add(L),s.joints[`hip${w}`]=L,Ye(L,.088*n*i,m,[0,0,0],[1,.9,.95],10),Os(L,.092*n*i,c,m,[0,-c/2,0],[0,0,0],10);const I=new ke;I.position.y=-c,L.add(I),s.joints[`knee${w}`]=I,Ye(I,.078*n*i,p,[0,0,.005],[.95,.9,.95],10),Os(I,.074*n*i,l,m,[0,-l/2,0],[0,0,0],10);const O=new ke;O.position.y=-l,I.add(O),s.joints[`ankle${w}`]=O;const G=new ke;G.position.set(0,-.015*n,.02*n),O.add(G),s.parts[`foot${w}`]=G}s.parts.hips=v,s.parts.spine=b,s.parts.chest=A,s.parts.neck=E,s.parts.head=C,s.materials.skin=m,s.materials.skinShade=p}function Zg(s){const{palette:e,data:t,height:n,build:i}=s;i.bulk;const r=s.parts.head,a=s.mat("skin",e.skin,{roughness:.72}),o=s.mat("skinShade",e.skinShadow,{roughness:.8}),c=s.mat("hair",e.hair,{roughness:.58,metalness:.04}),l=s.mat("hairShine",e.hairShine||e.hair,{roughness:.35}),d=s.mat("eyeWhite",15855593,{roughness:.28}),h=new Nt({color:e.eye,emissive:e.eye,emissiveIntensity:1.8,roughness:.2,metalness:.1});s.materials.push(h),s.mat("dark",526605,{roughness:.55});const u=.155*n,f=.13*n;Ye(r,u,a,[0,f,0],[.93,1.06,.92],18),Ye(r,u*.82,a,[0,f-u*.58,u*.12],[.82,.68,.84],14),Ye(r,u*.38,o,[0,f-u*.88,u*.28],[1.1,.6,.8],10),Ye(r,u*.74,o,[0,f+u*.12,u*.26],[1,.55,.6],12),ts(r,u*.15,u*.36,o,[0,f-u*.12,u*.93],[Math.PI/2.4,0,0],8),Ye(r,u*.1,o,[0,f-u*.22,u*.92],[1,.7,1],8);for(const x of[-1,1])Ye(r,u*.22,o,[x*u*.94,f-u*.1,.012],[.5,1,.8],8);for(const x of[-1,1]){const g=x*u*.36,m=f+u*.14,p=u*.75;Ye(r,u*.17,d,[g,m,p],[1.35,.62,.46],10),Ye(r,u*.083,h,[g+x*u*.015,m,p+u*.09],[1,1,.65],8),De(r,[u*.45,u*.075,u*.1],c,[g,m+u*.24,p+u*.03],[0,0,x*-.16])}De(r,[u*.4,u*.045,u*.06],o,[0,f-u*.56,u*.77],[0,0,0]),Et(r,u*.42,u*.5,u*.3,o,[0,f-u*.98,0],[0,0,0],10),Jg(s,r,c,l,u,f),Qg(s,r,u,f)}function zl(s,e,t,n,i={}){const r=new en(e*(i.radiusScale||1.055),18,12,0,Math.PI*2,0,i.thetaLength||Math.PI*.68),a=new $e(r,n);return a.position.set(0,t+e*(i.y||.02),e*(i.z||-.01)),a.rotation.x=i.tilt||-.18,a.castShadow=!0,a.receiveShadow=!0,s.add(a),a}function Jg(s,e,t,n,i,r){const a=s.data.hair;if(a==="bald"){gt(e,i*.67,i*.035,s.mat("tattoo",1776166),[0,r+i*.45,-.01],[Math.PI/2,0,0],Math.PI*1.4,18),Ye(e,i*.72,n,[0,r+i*.6,-.015],[.9,.3,.8],12);return}if(a==="hood"){const o=s.mat("hood",s.palette.cloth,{roughness:.92}),c=new $e(new en(i*1.16,18,12,0,Math.PI*2,0,Math.PI*.82),o);c.position.set(0,r+i*.06,-i*.03),c.rotation.x=-.3,c.castShadow=!0,e.add(c),ts(e,i*.6,i*1.1,o,[0,r-i*.22,-i*.9],[Math.PI*.92,0,0],10),gt(e,i*.62,i*.16,o,[0,r-i*1,0],[Math.PI/2,0,0],Math.PI*2,16);return}if(zl(e,i,r,t),a==="topknot")Ye(e,i*.54,t,[0,r+i*.98,-i*.22],[1,.9,1],12),Et(e,i*.3,i*.34,i*.16,s.mat("hairBand",s.palette.trim,{roughness:.5}),[0,r+i*.72,-i*.2],[0,0,0],10),Ye(e,i*.32,t,[0,r+i*1.23,-i*.28],[1,1.2,1],10),De(e,[i*.14,i*.55,i*.18],t,[-i*.82,r-i*.13,i*.28],[0,0,.1]),De(e,[i*.14,i*.55,i*.18],t,[i*.82,r-i*.13,i*.28],[0,0,-.1]);else if(a==="ponytail"){const o=new ke;o.position.set(0,r+i*.38,-i*.92),e.add(o),s.hairSegments.push({group:o,axis:"x",amp:.14,phase:.5}),Ye(o,i*.34,t,[0,0,0],[1,1,1],10);let c=0;for(let l=0;l<4;l++){const d=new ke;d.position.set(0,c,-i*.12),o.add(d);const h=i*(.62-l*.07);Et(d,i*(.24-l*.035),i*(.28-l*.04),h,t,[0,-h/2,0],[0,0,0],8),Ye(d,i*(.25-l*.038),n,[0,-h*.6,0],[.6,1,.6],8),c-=h}De(e,[i*.85,i*.15,i*.18],t,[0,r+i*.62,i*.66],[.1,0,.28])}else if(a==="odango"){const o=s.mat("ribbon",s.palette.cloth,{roughness:.72});for(const c of[-1,1]){const l=new ke;l.position.set(c*i*.66,r+i*.86,-i*.14),l.rotation.z=c*-.32,e.add(l),Ye(l,i*.3,t,[0,0,0],[1,.98,1],12),gt(l,i*.28,i*.05,o,[0,0,0],[0,0,Math.PI/2],Math.PI*2,14),De(l,[i*.12,i*.34,i*.05],o,[c*i*.2,-i*.18,-i*.12],[0,0,c*.35])}De(e,[i*.92,i*.16,i*.16],t,[0,r+i*.6,i*.64],[.12,0,.22]);for(const c of[-1,1])De(e,[i*.1,i*.5,i*.12],t,[c*i*.84,r-i*.16,i*.18],[0,0,c*-.08])}else if(a==="fade"){zl(e,i,r,t,{thetaLength:Math.PI*.52,radiusScale:1.024,y:-.015}),De(e,[i*.92,i*.075,i*.1],n,[0,r+i*.55,i*.63],[.1,0,0]);for(const o of[-1,1])De(e,[i*.12,i*.34,i*.16],t,[o*i*.84,r+i*.02,i*.18],[0,0,o*-.1])}else if(a==="curls"){const o=s.rng;for(let c=0;c<14;c++){const l=c/14*Math.PI*2,d=i*(.55+o()*.22);Ye(e,i*(.18+o()*.1),c%3===0?n:t,[Math.cos(l)*d*.9,r+i*.55+Math.sin(l*2)*i*.28+o()*i*.2,Math.sin(l)*d*.7-i*.2],[1,1,1],8)}}else if(a==="braid"){const o=new ke;o.position.set(0,r+i*.15,-i*.98),e.add(o),s.hairSegments.push({group:o,axis:"x",amp:.1,phase:1.2});for(let c=0;c<5;c++){const l=new ke;l.position.set(0,-c*i*.38,-i*.05),o.add(l),Ye(l,i*(.25-c*.025),c%2?t:n,[0,0,0],[1,1.2,1],8)}Et(e,i*.58,i*.58,i*.16,s.mat("hairBand",s.palette.trim),[0,r+i*.58,-i*.18],[0,0,0],12);for(const c of[-1,1])Et(e,i*.1,i*.16,i*.8,t,[c*i*.8,r-i*.3,i*.2],[0,0,c*.1],6)}}function Qg(s,e,t,n){const i=s.data.outfit;if(s.data.accessory==="mask"||i==="ninja"){const r=s.mat("mask",s.palette.primaryDark,{roughness:.95});Ye(e,t*.74,r,[0,n-t*.44,t*.35],[.96,.64,.6],12),De(e,[t*.95,t*.12,t*.28],r,[0,n-t*.17,t*.68],[0,0,0]);const a=new Nt({color:s.palette.eye,emissive:s.palette.eye,emissiveIntensity:2.4,roughness:.2});s.materials.push(a);for(const o of[-1,1])De(e,[t*.32,t*.045,t*.05],a,[o*t*.36,n+t*.14,t*.84],[0,0,o*-.12])}if(s.data.accessory==="ropes"){const r=s.mat("rope",14207400,{roughness:.95});gt(e,t*.58,t*.055,r,[0,n+t*.72,-t*.04],[Math.PI/2,0,0],Math.PI*2,18),Et(e,t*.07,t*.1,t*.38,r,[0,n+t*.48,-t*.42],[.25,0,0],6)}if(s.data.accessory==="cap"){const r=s.mat("cap",s.palette.primary,{roughness:.82,metalness:.04}),a=s.mat("capDark",s.palette.primaryDark,{roughness:.85}),o=new $e(new en(t*1.04,18,10,0,Math.PI*2,0,Math.PI*.52),r);o.position.set(0,n+t*.5,-t*.04),o.rotation.x=-.08,o.castShadow=!0,e.add(o),De(e,[t*1.18,t*.07,t*.62],a,[0,n+t*.52,t*.78],[-.18,0,0]),Et(e,t*.055,t*.055,t*.035,a,[0,n+t*1,-t*.06],[0,0,0],8)}if(s.data.id==="titan"&&(De(e,[t*.55,t*.06,t*.05],s.mat("scar",13210750,{roughness:.7}),[t*.28,n+t*.38,t*.83],[0,0,-.35]),Ye(e,t*.6,s.mat("beard",2628631,{roughness:.9}),[0,n-t*.72,t*.34],[.9,.5,.7],10)),s.data.id==="kai"){const r=s.mat("headband",s.palette.primary,{roughness:.7});Et(e,t*.99,t*.99,t*.12,r,[0,n+t*.46,t*.02],[0,0,0],16);const a=new ke;a.position.set(0,n+t*.4,-t*.9),e.add(a),s.clothSegments.push({group:a,baseX:.1,amp:.12,phase:.2,length:2});for(let o=0;o<2;o++)De(a,[t*.14,t*.65,t*.03],r,[0,-t*.3-o*t*.05,-o*t*.02],[0,0,o?.18:-.12])}}function e_(s){const{palette:e,data:t,dims:n}=s,i=s.height,r=n.bulk,a=t.outfit,o=s.mat("cloth",e.cloth,{roughness:.9}),c=s.mat("outfitPrimary",e.primary,{roughness:.62,metalness:.08}),l=s.mat("outfitDark",e.primaryDark,{roughness:.8}),d=s.mat("outfitSecondary",e.secondary,{roughness:.78,metalness:.1}),h=s.mat("outfitTrim",e.trim,{roughness:.45,metalness:.35}),u=s.mat("metal",e.metal,{roughness:.3,metalness:.82}),f=s.mat("leather",1643802,{roughness:.7,metalness:.12}),x=s.materials.skin,g=[[.001,0],[.145,.015],[.2,.09],[.235,.19],[.265,.29],[.295,.36],[.265,.44],[.21,.5],[.155,.53]],m=(_,w=1.065,L=.004)=>vi(s.parts.spine,g,_,[0,L,0],[n.torsoWidth/.22*w,1.005,.64*w],20),p=(_,w=!1)=>{const L=w?.083:.1;for(const I of["L","R"]){const O=s.joints[`hip${I}`],G=s.joints[`knee${I}`],X=new $e(new Ei(L*i*r,n.thighLen,4,10),_);X.position.y=-n.thighLen/2,X.castShadow=!0,O.add(X);const ee=new $e(new Ei(L*.92*i*r,n.shinLen,4,10),_);ee.position.y=-n.shinLen/2,ee.castShadow=!0,G.add(ee)}},S=(_,w=f,L=1)=>{for(const I of["L","R"]){const O=s.parts[`foot${I}`],G=s.joints[`ankle${I}`];De(O,[.14*i,.09*i,.29*i],w,[0,-.045*i,.06*i],[0,0,0]),Ye(O,.072*i,w,[0,-.035*i,.18*i],[1,.8,1.2],10),Et(G,.085*i*L,.095*i,.16*i*L,_,[0,-.09*i,0],[0,0,0],10),gt(G,.085*i,.018*i,h,[0,-.02*i,0],[Math.PI/2,0,0],Math.PI*2,12)}},v=()=>{for(const _ of["L","R"]){const w=s.parts[`foot${_}`];De(w,[.12*i,.07*i,.27*i],x,[0,-.035*i,.06*i],[0,0,0]),Ye(w,.065*i,x,[0,-.03*i,.17*i],[1,.7,1.15],10)}},b=(_,w=1)=>{const L=Et(s.parts.spine,.235*i,.24*i,.09*i,_,[0,.04*i,0],[0,0,0],16);L.scale.z=.72;const I=new ke;I.position.set(.02*i,.03*i,-.16*i),s.parts.spine.add(I),s.clothSegments.push({group:I,baseX:.05,amp:.11,phase:1.3,length:2});for(let O=0;O<3;O++)De(I,[.11*i,.36*i*w,.028*i],_,[.03*i*O,-.2*i*w-O*.03*i,-.02*i*O],[.08,0,O*.16-.16])},A=(_,w=.025,L=.235)=>{const I=Et(s.parts.spine,L*i,L*i,.075*i,_,[0,w,0],[0,0,0],16);I.scale.z=.74,De(s.parts.spine,[.1*i,.075*i,.04*i],h,[0,w,.17*i],[0,0,0])},E=(_,w=!0)=>{for(const L of["L","R"]){if(w)for(let I=0;I<3;I++)gt(s.joints[`elbow${L}`],.064*i*r,.014*i,_,[0,-n.foreArmLen*(.25+I*.22),0],[Math.PI/2,0,0],Math.PI*2,12);gt(s.joints[`shoulder${L}`],.08*i*r,.018*i,_,[0,-n.upperArmLen*.4,0],[Math.PI/2,0,0],Math.PI*2,12)}},C=_=>{for(const w of["L","R"]){const L=s.joints[`shoulder${w}`],I=s.joints[`elbow${w}`],O=new $e(new Ei(.084*i*r,n.upperArmLen*.78,4,10),_);O.position.y=-n.upperArmLen*.42,O.castShadow=!0,L.add(O);const G=Et(I,.083*i*r,.09*i*r,.09*i,_,[0,-.02*i,0],[0,0,0],10);G.scale.z=.95}};switch(a){case"gi":{m(o,1.055),De(s.parts.chest,[.085*i,.44*i,.035*i],c,[-.075*i,.06*i,.135*i],[0,0,.18]),De(s.parts.chest,[.085*i,.44*i,.035*i],c,[.075*i,.06*i,.135*i],[0,0,-.18]),De(s.parts.spine,[.34*i,.03*i,.03*i],c,[0,.32*i,.14*i],[0,0,0]),b(c,.9),p(l,!1),S(l,l,.92);for(const _ of["L","R"]){const w=s.joints[`ankle${_}`];gt(w,.087*i,.015*i,h,[0,-.09*i,0],[Math.PI/2,0,0],Math.PI*2,12)}for(const _ of["L","R"]){const w=s.joints[`shoulder${_}`];gt(w,.102*i*r,.014*i,c,[0,-.012*i,0],[Math.PI/2,0,0],Math.PI*2,14)}E(h,!1);break}case"coat":{m(l,1.07),vi(s.parts.spine,g,f,[0,.005,0],[n.torsoWidth/.22*1.09,.86,.655],18),A(h,.02,.24),p(f,!0),S(d,d,1.15),C(l);const _=new $e(new Ci(.17*i,.22*i,.2*i,12,1,!0),c);_.position.set(0,.26*i,-.015*i),_.rotation.x=-.12,_.castShadow=!0,s.parts.chest.add(_);const w=new ke;w.position.set(0,-.02*i,-.14*i),s.parts.hips.add(w),s.clothSegments.push({group:w,baseX:.12,amp:.14,phase:.4,length:3});for(const L of[-1,1]){const I=new ke;I.position.x=L*.12*i,w.add(I),De(I,[.2*i,.78*i,.04*i],c,[0,-.38*i,0],[.18,0,L*.08]),De(I,[.21*i,.08*i,.045*i],h,[0,-.74*i,0],[.18,0,L*.08])}for(const L of["L","R"]){const I=s.joints[`shoulder${L}`];Ye(I,.11*i,c,[0,.01*i,0],[1.15,.45,1],10),gt(I,.09*i,.018*i,h,[0,-.01*i,0],[Math.PI/2,0,0],Math.PI*1.4,14)}break}case"titan":{for(const _ of[-1,1])De(s.parts.spine,[.065*i,.48*i,.045*i],f,[_*.09*i,.23*i,.135*i],[.04,0,_*.28]);De(s.parts.spine,[.32*i,.07*i,.06*i],f,[0,.1*i,.16*i],[0,0,0]),A(f,.02,.29),vi(s.parts.hips,[[.001,0],[.22,.01],[.25,.1],[.24,.2],[.21,.24]],o,[0,.02,0],[1.2,1,.82],16),p(d,!1),S(d,u,1.25);for(const _ of["L","R"]){const w=s.joints[`shoulder${_}`];Ye(w,.155*i,u,[0,.015*i,0],[1.2,.72,1.08],12),Ye(w,.135*i,c,[0,.035*i,0],[1.05,.48,.98],12),gt(w,.145*i,.02*i,h,[0,.005*i,0],[Math.PI/2,0,0],Math.PI*1.6,14);const L=s.joints[`elbow${_}`];Ye(L,.095*i,u,[0,-.02*i,0],[1.15,1.1,1.1],10);const I=s.parts[`hand${_}`];Ye(I,.095*i,u,[0,.005*i,.01*i],[1.2,1.25,1.2],10),De(I,[.16*i,.08*i,.15*i],h,[0,.04*i,.03*i],[0,0,0]);const O=s.joints[`knee${_}`];Ye(O,.1*i,l,[0,.01*i,.05*i],[1.1,1,.7],10)}break}case"ninja":{m(o,1.06),Et(s.parts.spine,.255*i,.245*i,.2*i,l,[0,.23*i,0],[0,0,0],14).scale.z=.72;for(let w=0;w<3;w++)gt(s.parts.spine,.24*i,.012*i,c,[0,(.16+w*.055)*i,0],[Math.PI/2,0,0],Math.PI*2,18);A(h,.015,.235),p(l,!0),S(f,f,1.1),C(o),E(c,!0);for(const w of["L","R"]){const L=s.joints[`hip${w}`];De(L,[.08*i,.16*i,.1*i],f,[.07*i,-.18*i,.04*i],[0,0,.1])}const _=new ke;_.position.set(0,.28*i,.16*i),s.parts.chest.add(_),s.clothSegments.push({group:_,baseX:.25,amp:.2,phase:.7,length:3});for(let w=0;w<4;w++)De(_,[.09*i,.3*i,.025*i],w===0?c:l,[0,-.1*i-w*.2*i,.02*i+w*.01*i],[.4+w*.06,0,0]);break}case"capoeira":{for(const _ of[-1,1])vi(s.parts.spine,g,d,[_*.11*i,.004,0],[.35,1,.66],10),De(s.parts.chest,[.08*i,.44*i,.035*i],h,[_*.13*i,.06*i,.135*i],[0,0,_*.08]);p(o,!1);for(const _ of["L","R"]){const w=s.joints[`knee${_}`],L=ts(w,.13*i,.16*i,o,[0,-.3*i,0],[0,0,0],12);L.rotation.x=Math.PI,gt(w,.11*i,.018*i,h,[0,-.37*i,0],[Math.PI/2,0,0],Math.PI*2,14)}v(),b(c,.8);for(const _ of["L","R"]){const w=s.joints[`wrist${_}`];for(let I=0;I<3;I++)gt(w,.075*i,.012*i,h,[0,.04*i-I*.035*i,0],[Math.PI/2,0,0],Math.PI*2,12);const L=s.joints[`shoulder${_}`];gt(L,.095*i*r,.013*i,h,[0,-.03*i,0],[Math.PI/2,0,0],Math.PI*2,12)}for(const _ of["L","R"]){const w=s.joints[`ankle${_}`];gt(w,.082*i,.014*i,h,[0,-.03*i,.01*i],[Math.PI/2,0,0],Math.PI*2,12)}break}case"qipao":{m(c,1.055),Et(s.parts.chest,.155*i,.19*i,.085*i,d,[0,.16*i,0],[0,0,0],14),De(s.parts.chest,[.035*i,.39*i,.035*i],h,[0,.055*i,.145*i],[0,0,0]),vi(s.parts.hips,[[.001,-.34],[.18,-.33],[.235,-.2],[.25,-.02],[.24,.04]],c,[0,0,0],[1.02,1,.86],18);for(const _ of[-1,1])De(s.parts.hips,[.055*i,.3*i,.035*i],d,[_*.18*i,-.14*i,.12*i],[0,0,_*.12]);gt(s.parts.hips,.2*i,.018*i,h,[0,-.325*i,0],[Math.PI/2,0,0],Math.PI*2,18),p(d,!0),S(o,o,1.05);for(const _ of["L","R"]){const w=s.joints[`ankle${_}`];gt(w,.088*i,.016*i,h,[0,-.085*i,0],[Math.PI/2,0,0],Math.PI*2,14)}for(const _ of["L","R"]){const w=s.joints[`wrist${_}`];for(let L=0;L<3;L++)gt(w,.072*i,.013*i,u,[0,.045*i-L*.032*i,0],[Math.PI/2,0,0],Math.PI*2,12);for(let L=0;L<6;L++){const I=L/6*Math.PI*2;De(w,[.025*i,.028*i,.025*i],u,[Math.cos(I)*.076*i,.012*i,Math.sin(I)*.076*i],[0,-I,0])}}E(h,!1);break}case"street":{m(o,1.045);for(const _ of[-1,1]){De(s.parts.chest,[.13*i,.43*i,.04*i],c,[_*.12*i,.05*i,.135*i],[0,0,_*.07]),De(s.parts.spine,[.15*i,.13*i,.045*i],c,[_*.14*i,.31*i,.12*i],[0,0,_*.08]);const w=s.joints[`shoulder${_<0?"L":"R"}`];Os(w,.098*i*r,n.upperArmLen*.38,c,[0,-n.upperArmLen*.18,0],[0,0,0],10)}Et(s.parts.chest,.1*i,.14*i,.06*i,o,[0,.17*i,0],[0,0,0],12),gt(s.parts.chest,.12*i,.011*i,h,[0,.16*i,.115*i],[0,0,0],Math.PI*2,18),De(s.parts.chest,[.035*i,.05*i,.02*i],h,[0,.075*i,.155*i],[0,0,0]),A(f,.02,.235),p(d,!1),S(f,f,1.02);for(const _ of["L","R"]){const w=s.parts[`foot${_}`];De(w,[.15*i,.035*i,.3*i],o,[0,-.085*i,.06*i],[0,0,0])}gt(s.joints.wristL,.072*i,.014*i,h,[0,.03*i,0],[Math.PI/2,0,0],Math.PI*2,12);break}case"muaythai":default:{m(o,1.045),Et(s.parts.spine,.245*i,.235*i,.18*i,l,[0,.23*i,0],[0,0,0],14).scale.z=.72,De(s.parts.spine,[.34*i,.05*i,.03*i],c,[0,.24*i,.14*i],[0,0,0]),b(c,.55),vi(s.parts.hips,[[.001,0],[.21,0],[.25,.1],[.24,.19],[.2,.26]],l,[0,-.01,0],[1.1,1,.8],16);for(const _ of[-1,1])De(s.parts.hips,[.06*i,.23*i,.04*i],h,[_*.17*i,-.1*i,.11*i],[0,0,_*.15]);v(),E(14207400,!0);for(const _ of["L","R"]){const w=s.joints[`wrist${_}`];for(let I=0;I<4;I++)gt(w,.07*i,.019*i,s.mat("rope",14207400,{roughness:.95}),[0,.055*i-I*.036*i,0],[Math.PI/2,0,0],Math.PI*2,10);const L=s.joints[`ankle${_}`];gt(L,.083*i,.02*i,s.mat("rope",14207400,{roughness:.95}),[0,-.02*i,0],[Math.PI/2,0,0],Math.PI*2,12)}break}}const U=new wt({color:e.aura,transparent:!0,opacity:.22,blending:vt,side:Ht,depthWrite:!1});s.materials.push(U);const y=new $e(new ta(.38,.52,32),U);y.rotation.x=-Math.PI/2,y.position.y=.012,s.bodyPivot.add(y),s.auraRing=y,s.auraRingMat=U}function t_(s){const{data:e,palette:t,height:n}=s;if(e.accessory==="blade"||e.id==="raven"){const i=s.mat("weaponGrip",1708312,{roughness:.85}),r=s.mat("weaponGuard",t.trim,{metalness:.85,roughness:.24}),a=s.mat("bladeSteel",14213868,{metalness:.95,roughness:.18}),o=new Nt({color:t.aura,emissive:t.aura,emissiveIntensity:2.2,metalness:.2,roughness:.3});s.materials.push(o);const c=new ke;c.position.set(0,-.035*n,.01*n),s.parts.handR.add(c),s.weapon=c,Et(c,.022*n,.025*n,.2*n,i,[0,-.09*n,0],[0,0,0],8),De(c,[.12*n,.022*n,.045*n],r,[0,-.2*n,0],[0,0,0]),Ye(c,.024*n,r,[0,.014*n,0],[1,1,1],8),De(c,[.036*n,.76*n,.014*n],a,[0,-.6*n,0],[0,0,0]),ts(c,.024*n,.16*n,a,[0,-1.05*n,0],[Math.PI,0,0],4),De(c,[.012*n,.72*n,.018*n],o,[.027*n,-.6*n,0],[0,0,0]),gt(c,.062*n,.012*n,r,[0,-.21*n,0],[Math.PI/2,0,0],Math.PI*1.35,12);const l=new ke;l.position.set(-.24*n,-.03*n,-.16*n),l.rotation.set(-.4,0,.22),s.parts.hips.add(l),Et(l,.035*n,.028*n,.8*n,s.mat("sheath",1249303,{roughness:.55}),[0,-.1*n,0],[0,0,0],8),gt(l,.042*n,.01*n,r,[0,.24*n,0],[Math.PI/2,0,0],Math.PI*2,12)}if(e.id==="nyx"){const i=s.mat("daggerSteel",2760504,{metalness:.8,roughness:.25}),r=new Nt({color:t.aura,emissive:t.aura,emissiveIntensity:1.6,metalness:.3,roughness:.3});s.materials.push(r);for(const a of["L","R"]){const o=s.parts[`hand${a}`],c=new ke;c.position.set(0,-.04*n,.02*n),o.add(c),Et(c,.017*n,.02*n,.12*n,s.mat("gripDark",1380384,{roughness:.8}),[0,-.06*n,0],[0,0,0],6),De(c,[.034*n,.42*n,.009*n],i,[0,-.32*n,0],[0,0,0]),ts(c,.021*n,.1*n,i,[0,-.58*n,0],[Math.PI,0,0],4),De(c,[.008*n,.36*n,.013*n],r,[.02*n,-.32*n,0],[0,0,0])}}if(e.stance==="muaythai"){const i=new Nt({color:10481663,emissive:6220543,emissiveIntensity:1.15,transparent:!0,opacity:.72,roughness:.1,metalness:.2});s.materials.push(i);for(const r of["L","R"]){const a=s.parts[`hand${r}`],o=new ke;a.add(o);for(let c=0;c<4;c++){const l=c/4*Math.PI*2;ts(o,.012*n,.07*n,i,[Math.cos(l)*.05*n,.02*n,Math.sin(l)*.05*n],[Math.sin(l)*.7,0,-Math.cos(l)*.7],5)}}}if(e.stance==="capoeira"){const i=new wt({color:t.aura,transparent:!0,opacity:.55,blending:vt,depthWrite:!1});s.materials.push(i);const r=new $e(new Qs(.16*n,.012*n,4,20),i);r.rotation.x=Math.PI/2,r.position.y=.012,s.bodyPivot.add(r),s.emberRing=r}}const Hl=Math.sin,Gl=["hips","spine","chest","neck","head","shoulderL","elbowL","wristL","shoulderR","elbowR","wristR","hipL","kneeL","ankleL","hipR","kneeR","ankleR"];function n_(s,e,t=0){const n=Hl(e*2.3)*.022,i=Hl(e*1.15)*.018,r=Math.min(1,t),a={hips:[0,0,0],spine:[.02+n,.05+i,0],chest:[0,.04,0],neck:[0,0,0],head:[0,-.04,0],shoulderL:[-.4,0,-.2],elbowL:[-1.1,0,0],wristL:[0,0,0],shoulderR:[-.35,0,.2],elbowR:[-1,0,0],wristR:[0,0,0],hipL:[-.08,0,0],kneeL:[.16,0,0],ankleL:[0,0,0],hipR:[.05,0,0],kneeR:[.14,0,0],ankleR:[0,0,0]};switch(s){case"karate":a.hipL=[-.16,.08,0],a.kneeL=[.22+n,0,0],a.hipR=[.12,-.08,0],a.kneeR=[.18,0,0],a.spine[1]=.14+i,a.shoulderL=[-.62-n*.6,.06,-.16],a.elbowL=[-1.65,0,0],a.wristL=[.12,0,0],a.shoulderR=[-.32,-.06,.26],a.elbowR=[-1.95,0,0],a.head[1]=-.08;break;case"kenjutsu":a.hipL=[-.22,.3,0],a.kneeL=[.3,0,0],a.hipR=[.18,-.2,0],a.kneeR=[.2,0,0],a.hips[1]=.32,a.spine[1]=-.24+i,a.shoulderR=[-.34,-.1,.2],a.elbowR=[-1.25,0,0],a.wristR=[.35,0,0],a.shoulderL=[-.68,.08,-.24],a.elbowL=[-1.6,0,0],a.head[1]=.2;break;case"wrestler":a.hipL=[-.1,.16,.07],a.hipR=[.06,-.16,-.07],a.kneeL=[.32,0,0],a.kneeR=[.3,0,0],a.spine[0]=.1+n,a.shoulderL=[-.82,.1,-.62],a.elbowL=[-1.05,0,.24],a.shoulderR=[-.82,-.1,.62],a.elbowR=[-1.05,0,-.24],a.wristL=[.25,0,0],a.wristR=[.25,0,0],a.head[0]=-.08;break;case"assassin":a.hipL=[-.26,.2,.05],a.kneeL=[.46,0,0],a.hipR=[.16,-.25,-.06],a.kneeR=[.54,0,0],a.spine[0]=.16,a.spine[1]=-.24+i,a.shoulderL=[-.58,.12,-.25],a.elbowL=[-1.95,0,0],a.shoulderR=[-.2,-.08,.32],a.elbowR=[-1.3,0,0],a.head[1]=.2,a.head[0]=.05;break;case"capoeira":a.hipL=[-.18-i,.22,.03],a.kneeL=[.32,0,0],a.hipR=[.1+i,-.2,-.03],a.kneeR=[.3,0,0],a.hips[1]=-.18+i*2,a.spine[0]=.13+n,a.spine[1]=.22+i,a.shoulderL=[-.38,.08,-.62],a.elbowL=[-.72,0,0],a.shoulderR=[-.3,-.12,.68],a.elbowR=[-.8,0,0],a.head[1]=-.18;break;case"chunli":a.hipL=[-.32,.24,.02],a.kneeL=[.5,0,0],a.hipR=[.2,-.24,-.02],a.kneeR=[.38,0,0],a.hips[1]=-.16+i*.5,a.spine[0]=.07+n,a.spine[1]=.18+i,a.shoulderL=[-.58,.1,-.38],a.elbowL=[-1.42,0,0],a.wristL=[.18,0,0],a.shoulderR=[-.42,-.08,.34],a.elbowR=[-1.22,0,0],a.wristR=[.12,0,0],a.head[1]=-.16;break;case"street":a.hipL=[-.22,.14,.01],a.kneeL=[.32,0,0],a.hipR=[.14,-.14,-.01],a.kneeR=[.3,0,0],a.hips[1]=.18+i*.4,a.spine[0]=.08+n,a.spine[1]=-.16+i,a.shoulderL=[-.95,.1,-.34],a.elbowL=[-2.05,0,.1],a.wristL=[.16,0,0],a.shoulderR=[-.78,-.1,.36],a.elbowR=[-2.12,0,-.08],a.wristR=[.16,0,0],a.head[0]=.05,a.head[1]=-.12;break;case"muaythai":default:a.hipL=[-.2,.12,0],a.kneeL=[.24,0,0],a.hipR=[.14,-.12,0],a.kneeR=[.24,0,0],a.spine[0]=.05+n,a.spine[1]=.1+i,a.shoulderL=[-.74-n*.5,.12,-.28],a.elbowL=[-2.12,0,.12],a.wristL=[.2,0,0],a.shoulderR=[-.68,-.12,.3],a.elbowR=[-2.2,0,-.1],a.wristR=[.2,0,0],a.head[0]=.06;break}return a.spine[0]+=r*.035,a}const et={karateLightWind:{spine:[.04,-.22,0],chest:[0,-.12,0],shoulderR:[-.06,0,.32],elbowR:[-2.35,0,0],wristR:[.15,0,0],shoulderL:[-.84,.18,-.18],elbowL:[-1.6,0,0],hipL:[-.18,.1,0],kneeL:[.3,0,0],hipR:[.16,-.12,0],kneeR:[.24,0,0]},karateLightHit:{spine:[.09,.34,0],chest:[0,.18,0],shoulderR:[-1.55,.02,-.08],elbowR:[-.05,0,0],wristR:[0,0,0],shoulderL:[-.2,-.12,-.36],elbowL:[-2.1,0,0],hipL:[-.24,.12,0],kneeL:[.38,0,0],hipR:[.24,-.1,0],kneeR:[.1,0,0],head:[.04,.16,0]},karateHeavyWind:{spine:[-.08,-.46,0],chest:[0,-.2,0],hips:[0,-.32,0],shoulderR:[.15,0,.45],elbowR:[-1.7,0,0],shoulderL:[-.6,.2,-.4],elbowL:[-1.5,0,0],hipR:[-.68,-.16,.08],kneeR:[1.36,0,0],ankleR:[.2,0,0],hipL:[.02,.16,0],kneeL:[.36,0,0]},karateHeavyHit:{spine:[-.16,.52,0],chest:[0,.22,0],hips:[0,.4,0],shoulderR:[.45,0,.35],elbowR:[-1.2,0,0],shoulderL:[-.95,.2,-.55],elbowL:[-1.3,0,0],hipR:[-1.5,.14,.22],kneeR:[.04,0,0],ankleR:[-.2,0,0],hipL:[.16,.16,0],kneeL:[.16,0,0],head:[-.06,.2,0]},kenLightWind:{spine:[.02,-.3,0],hips:[0,-.25,0],shoulderR:[-.1,-.1,.4],elbowR:[-1.8,0,0],wristR:[.1,.4,0],shoulderL:[-.5,.2,-.3],elbowL:[-1.4,0,0],hipL:[-.26,.3,0],kneeL:[.38,0,0],hipR:[.24,-.24,0],kneeR:[.3,0,0]},kenLightHit:{spine:[.06,.48,0],hips:[0,.35,0],shoulderR:[-1.35,.1,.55],elbowR:[-.28,0,0],wristR:[.2,-.2,0],shoulderL:[-.9,-.12,-.5],elbowL:[-1.8,0,0],hipL:[-.34,.4,0],kneeL:[.46,0,0],hipR:[.2,-.3,0],kneeR:[.16,0,0],head:[.03,.28,0]},kenHeavyWind:{spine:[-.22,-.18,0],hips:[0,-.1,0],shoulderR:[-2.65,0,.44],elbowR:[-.7,0,0],wristR:[.4,0,0],shoulderL:[-2.35,.1,-.3],elbowL:[-.9,0,0],hipL:[-.3,.35,0],kneeL:[.48,0,0],hipR:[.3,-.28,0],kneeR:[.38,0,0],head:[-.12,0,0]},kenHeavyHit:{spine:[.3,.3,0],hips:[0,.15,0],shoulderR:[-.82,.05,.1],elbowR:[-.1,0,0],wristR:[.6,0,0],shoulderL:[-.4,-.1,-.5],elbowL:[-1.6,0,0],hipL:[-.4,.4,0],kneeL:[.55,0,0],hipR:[.18,-.3,0],kneeR:[.12,0,0],head:[.22,.2,0]},wrestlerLightWind:{spine:[.06,-.42,0],chest:[0,-.14,0],shoulderL:[-.3,.2,-.8],elbowL:[-1.9,0,.1],shoulderR:[-.6,-.1,.5],elbowR:[-1.1,0,0],hipL:[-.1,.2,.1],kneeL:[.42,0,0],hipR:[.08,-.2,-.1],kneeR:[.34,0,0]},wrestlerLightHit:{spine:[.12,.5,0],chest:[0,.16,0],shoulderL:[-1.5,.1,-.38],elbowL:[-.18,0,0],shoulderR:[-.3,-.2,.55],elbowR:[-1.65,0,0],hipL:[-.2,.24,.1],kneeL:[.36,0,0],hipR:[.2,-.22,-.1],kneeR:[.22,0,0],head:[.02,.18,0]},wrestlerHeavyWind:{spine:[-.16,-.28,0],chest:[-.08,0,0],shoulderL:[-.2,0,-.8],elbowL:[-1.8,0,0],shoulderR:[-.3,0,.7],elbowR:[-1.5,0,0],hipL:[-.46,.2,.1],kneeL:[.72,0,0],hipR:[.32,-.2,-.1],kneeR:[.5,0,0]},wrestlerHeavyHit:{spine:[.34,.1,0],chest:[.12,0,0],shoulderL:[-.15,.05,-.9],elbowL:[-1.2,0,0],shoulderR:[-.1,-.05,.95],elbowR:[-1.1,0,0],hipL:[-.5,.24,.1],kneeL:[.58,0,0],hipR:[.35,-.22,-.1],kneeR:[.4,0,0],head:[.12,0,0]},nyxLightWind:{spine:[.08,-.24,0],shoulderL:[-.1,0,-.4],elbowL:[-2.4,0,0],shoulderR:[-.2,0,.4],elbowR:[-2.2,0,0],hipL:[-.28,.22,0],kneeL:[.55,0,0],hipR:[.2,-.24,0],kneeR:[.6,0,0]},nyxLightHit:{spine:[.15,.2,0],shoulderL:[-1.5,.08,-.2],elbowL:[-.1,0,0],shoulderR:[-1.42,-.08,.22],elbowR:[-.2,0,0],hipL:[-.34,.24,0],kneeL:[.62,0,0],hipR:[.24,-.26,0],kneeR:[.48,0,0],head:[.04,.16,0]},nyxHeavyWind:{spine:[.06,-.55,0],hips:[0,-.5,0],shoulderL:[-.2,0,-.65],elbowL:[-1.5,0,0],shoulderR:[-.4,0,.8],elbowR:[-1.1,0,0],hipR:[-.55,-.3,.2],kneeR:[1.2,0,0],hipL:[.1,.3,0],kneeL:[.4,0,0]},nyxHeavyHit:{spine:[.02,.4,0],hips:[0,.5,0],shoulderL:[-.5,0,-.7],elbowL:[-1.4,0,0],shoulderR:[.2,0,.7],elbowR:[-1.2,0,0],hipR:[-1.45,.15,.2],kneeR:[.2,0,0],ankleR:[-.4,0,0],hipL:[.14,.3,0],kneeL:[.3,0,0],head:[-.1,.4,0]},solLightWind:{spine:[.06,-.3,0],hips:[0,-.15,0],shoulderR:[-.1,0,.4],elbowR:[-2.2,0,0],shoulderL:[-.5,.1,-.5],elbowL:[-1.2,0,0],hipL:[-.2,.24,.03],kneeL:[.32,0,0],hipR:[.14,-.22,-.03],kneeR:[.24,0,0]},solLightHit:{spine:[.12,.4,0],hips:[0,.2,0],shoulderR:[-1.5,.05,-.1],elbowR:[-.08,0,0],shoulderL:[-.2,-.1,-.55],elbowL:[-1.8,0,0],hipL:[-.26,.25,.03],kneeL:[.28,0,0],hipR:[.2,-.24,-.03],kneeR:[.18,0,0],head:[.02,.2,0]},solHeavyWind:{spine:[-.04,-.6,0],hips:[0,-.4,0],shoulderL:[-.2,.1,-.9],elbowL:[-1.1,0,0],shoulderR:[-.4,-.1,.8],elbowR:[-1,0,0],hipR:[-.72,-.22,.12],kneeR:[1.3,0,0],hipL:[.04,.26,0],kneeL:[.32,0,0]},solHeavyHit:{spine:[-.1,.62,0],hips:[0,.55,0],shoulderL:[-.8,.1,-.9],elbowL:[-.9,0,0],shoulderR:[-1.1,-.1,.8],elbowR:[-.8,0,0],hipR:[-1.5,.18,.3],kneeR:[.08,0,0],ankleR:[-.4,0,0],hipL:[.12,.26,0],kneeL:[.2,0,0],head:[-.05,.42,0]},frostLightWind:{spine:[.05,-.3,0],chest:[0,-.1,0],shoulderL:[-.3,.1,-.5],elbowL:[-2.1,0,0],shoulderR:[-.22,-.1,.38],elbowR:[-2.35,0,0],hipL:[-.24,.16,0],kneeL:[.34,0,0],hipR:[.16,-.16,0],kneeR:[.3,0,0]},frostLightHit:{spine:[.12,.42,0],chest:[0,.14,0],shoulderL:[-1.52,.06,-.32],elbowL:[-.38,0,0],wristL:[.2,0,0],shoulderR:[-.35,-.1,.45],elbowR:[-1.9,0,0],hipL:[-.3,.18,0],kneeL:[.38,0,0],hipR:[.22,-.18,0],kneeR:[.2,0,0],head:[.03,.2,0]},frostHeavyWind:{spine:[.02,-.18,0],hips:[0,-.1,0],shoulderL:[-.8,.1,-.5],elbowL:[-2.2,0,0],shoulderR:[-.8,-.1,.4],elbowR:[-2.1,0,0],hipR:[-.62,-.06,0],kneeR:[1.5,0,0],ankleR:[.3,0,0],hipL:[.05,.12,0],kneeL:[.3,0,0]},frostHeavyHit:{spine:[-.1,.3,0],hips:[0,.15,0],shoulderL:[-.7,.1,-.7],elbowL:[-1.9,0,0],shoulderR:[-.9,-.1,.5],elbowR:[-1.8,0,0],hipR:[-1.45,.08,.1],kneeR:[.36,0,0],ankleR:[-.2,0,0],hipL:[.08,.12,0],kneeL:[.24,0,0],head:[.01,.24,0]},chunliLightWind:{spine:[.03,-.32,0],chest:[0,-.15,0],hips:[0,-.26,0],shoulderL:[-.75,.12,-.42],elbowL:[-1.55,0,0],shoulderR:[-.5,-.1,.3],elbowR:[-1.4,0,0],hipR:[-.72,-.12,.12],kneeR:[1.05,0,0],ankleR:[-.18,0,0],hipL:[-.2,.22,0],kneeL:[.42,0,0]},chunliLightHit:{spine:[.14,.3,0],chest:[.02,.16,0],hips:[0,.24,0],shoulderL:[-.85,.15,-.4],elbowL:[-1.35,0,0],shoulderR:[-.35,-.15,.4],elbowR:[-1.6,0,0],hipR:[-1.46,.12,.16],kneeR:[.06,0,0],ankleR:[-.32,0,0],hipL:[.12,.22,0],kneeL:[.22,0,0],head:[.02,.2,0]},chunliHeavyWind:{spine:[-.06,-.42,0],chest:[0,-.18,0],hips:[0,-.34,0],shoulderL:[-.5,.1,-.75],elbowL:[-1.2,0,0],shoulderR:[-.5,-.1,.78],elbowR:[-1.1,0,0],hipR:[-.85,-.1,.18],kneeR:[1.25,0,0],ankleR:[.15,0,0],hipL:[-.2,.22,0],kneeL:[.5,0,0]},chunliHeavyHit:{spine:[.05,.48,0],chest:[0,.22,0],hips:[0,.4,0],shoulderL:[-.7,.1,-.95],elbowL:[-.9,0,0],shoulderR:[-.7,-.1,.95],elbowR:[-.85,0,0],hipR:[-1.52,.12,.28],kneeR:[.08,0,0],ankleR:[-.3,0,0],hipL:[-.05,.22,0],kneeL:[.25,0,0],head:[0,.35,0]},streetLightWind:{spine:[.04,-.26,0],chest:[0,-.12,0],hips:[0,.2,0],shoulderL:[-.2,.06,-.34],elbowL:[-2.15,0,.08],shoulderR:[-.7,-.1,.34],elbowR:[-2,0,0],hipL:[-.22,.14,0],kneeL:[.36,0,0],hipR:[.14,-.14,0],kneeR:[.3,0,0]},streetLightHit:{spine:[.16,.3,0],chest:[.03,.16,0],hips:[0,.26,0],shoulderL:[-1.48,.04,-.1],elbowL:[-.06,0,0],wristL:[.05,0,0],shoulderR:[-.65,-.1,.4],elbowR:[-1.9,0,0],hipL:[-.26,.16,0],kneeL:[.34,0,0],hipR:[.18,-.16,0],kneeR:[.22,0,0],head:[.04,.18,0]},streetHeavyWind:{spine:[-.14,-.4,0],chest:[-.04,-.2,0],hips:[0,-.3,0],shoulderR:[.12,0,.48],elbowR:[-1.65,0,0],wristR:[.35,0,0],shoulderL:[-.55,.1,-.42],elbowL:[-1.9,0,0],hipR:[-.5,-.14,.06],kneeR:[.95,0,0],ankleR:[.2,0,0],hipL:[-.1,.18,0],kneeL:[.4,0,0]},streetHeavyHit:{spine:[.32,.36,0],chest:[.08,.18,0],hips:[0,.3,0],shoulderR:[-1.38,.05,.24],elbowR:[-.12,0,0],wristR:[.05,0,0],shoulderL:[-.35,-.12,-.5],elbowL:[-1.7,0,0],hipL:[-.4,.18,0],kneeL:[.48,0,0],hipR:[.24,-.16,0],kneeR:[.16,0,0],head:[.18,.24,0]}},Vl={karate:{wind:{spine:[-.1,-.24,0],chest:[0,-.12,0],head:[-.06,0,0],shoulderL:[-1.3,.15,-.55],elbowL:[-1.45,0,0],shoulderR:[-1.25,-.1,.55],elbowR:[-1.5,0,0],hipL:[-.28,.12,0],kneeL:[.48,0,0],hipR:[.22,-.14,0],kneeR:[.4,0,0]},hit:{spine:[.16,.1,0],chest:[.04,0,0],shoulderL:[-1.5,.02,-.24],elbowL:[-.08,0,0],shoulderR:[-1.5,-.02,.24],elbowR:[-.1,0,0],hipL:[-.34,.14,0],kneeL:[.54,0,0],hipR:[.26,-.16,0],kneeR:[.3,0,0],head:[.1,0,0]}},kenjutsu:{wind:{spine:[-.12,-.55,0],hips:[0,-.45,0],shoulderR:[.15,0,.35],elbowR:[-2,0,0],wristR:[.4,-.3,0],shoulderL:[-.65,0,-.5],elbowL:[-1.6,0,0],hipL:[-.36,.34,0],kneeL:[.62,0,0],hipR:[.3,-.3,0],kneeR:[.55,0,0],head:[.05,-.2,0]},hit:{spine:[.22,.55,0],hips:[0,.4,0],shoulderR:[-1.45,.1,.5],elbowR:[-.1,0,0],wristR:[.3,-.3,0],shoulderL:[-.35,-.1,-.7],elbowL:[-1.8,0,0],hipL:[-.45,.42,0],kneeL:[.7,0,0],hipR:[.28,-.38,0],kneeR:[.2,0,0],head:[.12,.3,0]}},wrestler:{wind:{spine:[-.2,0,0],chest:[-.1,0,0],shoulderL:[-2.7,0,-.3],elbowL:[-.7,0,0],shoulderR:[-2.7,0,.3],elbowR:[-.7,0,0],hipL:[-.55,.15,.1],kneeL:[1.1,0,0],hipR:[-.35,-.15,-.1],kneeR:[1,0,0],head:[-.15,0,0]},hit:{spine:[.52,0,0],chest:[.2,0,0],shoulderL:[-.35,0,-.45],elbowL:[-2,0,0],shoulderR:[-.35,0,.45],elbowR:[-2,0,0],hipL:[-.7,.2,.1],kneeL:[1.4,0,0],hipR:[.15,-.2,-.1],kneeR:[1.1,0,0],head:[.32,0,0]}},assassin:{wind:{spine:[.32,-.15,0],hips:[0,-.2,0],shoulderL:[-.4,0,-.5],elbowL:[-2.4,0,0],shoulderR:[-.6,0,.4],elbowR:[-2.2,0,0],hipL:[-.55,.24,0],kneeL:[1.1,0,0],hipR:[.3,-.26,0],kneeR:[1,0,0],head:[.12,0,0]},hit:{spine:[.15,.3,0],hips:[0,.2,0],shoulderL:[-1.45,.05,-.15],elbowL:[-.1,0,0],shoulderR:[-1.2,-.05,.25],elbowR:[-.4,0,0],hipL:[-.4,.26,0],kneeL:[.8,0,0],hipR:[.22,-.28,0],kneeR:[.5,0,0],head:[.05,.2,0]}},capoeira:{wind:{spine:[-.1,-.4,0],hips:[0,-.35,0],shoulderL:[-.4,0,-.9],elbowL:[-1.2,0,0],shoulderR:[-.4,0,.9],elbowR:[-1,0,0],hipR:[-.6,-.25,.15],kneeR:[1.4,0,0],hipL:[.05,.24,0],kneeL:[.4,0,0],head:[.08,-.2,0]},hit:{spine:[-.15,.5,0],hips:[0,.45,0],shoulderL:[-.8,.1,-1],elbowL:[-1.2,0,0],shoulderR:[-.8,-.1,.9],elbowR:[-1.1,0,0],hipR:[-1.55,.2,.3],kneeR:[.1,0,0],ankleR:[-.3,0,0],hipL:[.1,.24,0],kneeL:[.35,0,0],head:[-.08,.45,0]}},chunli:{wind:{spine:[.08,-.34,0],chest:[0,-.15,0],hips:[0,-.24,0],shoulderL:[-.55,.1,-.45],elbowL:[-2.25,0,.1],wristL:[.3,0,0],shoulderR:[-.6,-.1,.42],elbowR:[-2.15,0,-.1],wristR:[.3,0,0],hipL:[-.28,.18,0],kneeL:[.5,0,0],hipR:[.22,-.18,0],kneeR:[.34,0,0]},hit:{spine:[.16,.12,0],chest:[.03,.05,0],hips:[0,.1,0],shoulderL:[-1.5,.04,-.18],elbowL:[-.12,0,0],wristL:[.1,0,0],shoulderR:[-1.5,-.04,.18],elbowR:[-.1,0,0],wristR:[.1,0,0],hipL:[-.34,.18,0],kneeL:[.54,0,0],hipR:[.26,-.18,0],kneeR:[.3,0,0],head:[.06,.02,0]}},street:{wind:{spine:[-.08,-.32,0],chest:[-.04,-.15,0],hips:[0,-.3,0],shoulderL:[-1.1,.1,-.5],elbowL:[-1.3,0,0],shoulderR:[-.25,0,.42],elbowR:[-2,0,0],hipL:[-.5,.18,0],kneeL:[.95,0,0],hipR:[.28,-.18,0],kneeR:[.75,0,0],head:[-.05,0,0]},hit:{spine:[.34,.4,0],chest:[.1,.2,0],hips:[0,.32,0],shoulderR:[-1.45,.04,.26],elbowR:[-.1,0,0],shoulderL:[-.45,-.1,-.55],elbowL:[-1.6,0,0],hipL:[-.62,.2,0],kneeL:[.85,0,0],hipR:[.36,-.18,0],kneeR:[.42,0,0],head:[.12,.22,0]}},muaythai:{wind:{spine:[.02,-.3,0],hips:[0,-.2,0],shoulderL:[-.2,0,-.45],elbowL:[-2.3,0,0],shoulderR:[-.2,0,.35],elbowR:[-2.4,0,0],hipL:[-.3,.12,0],kneeL:[.5,0,0],hipR:[.2,-.14,0],kneeR:[.42,0,0],head:[.04,0,0]},hit:{spine:[.12,.34,0],shoulderL:[-.95,.1,-.5],elbowL:[-1.85,0,0],shoulderR:[-.95,-.1,.44],elbowR:[-1.8,0,0],hipL:[-.36,.14,0],kneeL:[.55,0,0],hipR:[.24,-.16,0],kneeR:[.3,0,0],head:[.08,.15,0]}}};function i_(s,e,t){if(e==="light"){const r={karate:[et.karateLightWind,et.karateLightHit],kenjutsu:[et.kenLightWind,et.kenLightHit],wrestler:[et.wrestlerLightWind,et.wrestlerLightHit],assassin:[et.nyxLightWind,et.nyxLightHit],capoeira:[et.solLightWind,et.solLightHit],muaythai:[et.frostLightWind,et.frostLightHit],chunli:[et.chunliLightWind,et.chunliLightHit],street:[et.streetLightWind,et.streetLightHit]},[a,o]=r[s]||r.karate;return{windup:a,impact:o}}if(e==="heavy"){const r={karate:[et.karateHeavyWind,et.karateHeavyHit],kenjutsu:[et.kenHeavyWind,et.kenHeavyHit],wrestler:[et.wrestlerHeavyWind,et.wrestlerHeavyHit],assassin:[et.nyxHeavyWind,et.nyxHeavyHit],capoeira:[et.solHeavyWind,et.solHeavyHit],muaythai:[et.frostHeavyWind,et.frostHeavyHit],chunli:[et.chunliHeavyWind,et.chunliHeavyHit],street:[et.streetHeavyWind,et.streetHeavyHit]},[a,o]=r[s]||r.karate,c={};return(s==="assassin"||s==="capoeira")&&(c.bodyYaw=Math.PI*.92,c.bodyYawWind=-.35),s==="chunli"&&(c.bodyYaw=Math.PI*.92,c.bodyYawWind=-.32),{windup:a,impact:o,...c}}const n=Vl[s]||Vl.karate,i={};return t==="aoe"&&(i.bodyY=.16,i.bodyYWind=.52,i.bodyYaw=0),t==="blink"&&(i.bodyYWind=-.08,i.bodyY=-.02,i.bodyYaw=Math.PI*.15),t==="rush"&&(i.bodyYaw=.15,i.bodyYawWind=-.28),{windup:n.wind,impact:n.hit,...i}}class s_{constructor(e){this.data=e,this.palette=e.palette,this.build=e.build,this.height=e.build.height,this.materialCache=new Map,this.materials=[],this.joints={},this.parts={},this.clothSegments=[],this.hairSegments=[],this.time=0,this.phase=Math.random()*Math.PI*2,this.flashTimer=0,this.flashActive=!1,this.auraReady=!1,this.landTimer=0,this.wasGrounded=!0,this.spin=0,this.rng=Fh(e.id.split("").reduce((t,n)=>t+n.charCodeAt(0),91)),this.root=new ke,this.root.name=`fighter-${e.id}`,this.bodyPivot=new ke,this.root.add(this.bodyPivot),this.currentPose={},this.targetPose={};for(const t of Gl)this.currentPose[t]=[0,0,0],this.targetPose[t]=[0,0,0];this.radialTexture=ng(`rgba(${e.palette.aura>>16&255},${e.palette.aura>>8&255},${e.palette.aura&255},0.7)`),$g(this),Zg(this),e_(this),t_(this),this.root.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)});for(const t of this.materials)t.isMeshStandardMaterial&&(t.userData.baseEmissive=t.emissive.getHex(),t.userData.baseEmissiveIntensity=t.emissiveIntensity);this.face(1)}mat(e,t,n={}){if(this.materialCache.has(e))return this.materialCache.get(e);const i=Uh(t,n);return this.materialCache.set(e,i),this.materials.push(i),i}face(e){this.root.rotation.y=e>=0?Math.PI/2:-Math.PI/2}flash(e=16777215,t=.09){if(this.flashColor=e,this.flashTimer=t,!this.flashActive){this.flashActive=!0;for(const n of this.materials)n.isMeshStandardMaterial&&n.userData.baseEmissive!==void 0&&(n.emissive.setHex(e),n.emissiveIntensity=1.7)}}endFlash(){if(this.flashActive){this.flashActive=!1;for(const e of this.materials)e.isMeshStandardMaterial&&e.userData.baseEmissive!==void 0&&(e.emissive.setHex(e.userData.baseEmissive),e.emissiveIntensity=e.userData.baseEmissiveIntensity)}}setAuraReady(e){this.auraReady=e,this.auraRingMat&&(this.auraRingMat.opacity=e?.42:.18,this.auraRingMat.color.setHex(e?this.palette.aura:this.palette.primary)),this.emberRing&&(this.emberRing.material.opacity=e?.92:.42)}update(e,t){var f;this.time+=e;const n=this.data.stance,i=t.speed||0,r=this.time+this.phase;t.grounded&&!this.wasGrounded&&(this.landTimer=.14),this.wasGrounded=t.grounded,this.landTimer>0&&(this.landTimer=Math.max(0,this.landTimer-e));const a=n_(n,r,i),o=a;let c=0,l=0,d=0,h=0,u=12;if((t.state==="walk"||t.state==="idle"||t.state==="guard"||t.state==="intro")&&(i>.08&&t.grounded&&(this.applyLocomotion(o,r,i),c+=Math.abs(Math.sin(r*9))*.018),(t.state==="guard"||t.guard)&&(o.shoulderL=[-1.02,.15,-.28],o.elbowL=[-2.35,0,.1],o.shoulderR=[-.98,-.15,.3],o.elbowR=[-2.4,0,-.1],o.spine[0]+=.1,o.hipL[0]=-.22,o.hipR[0]=.16,o.kneeL[0]=.34,o.kneeR[0]=.3,c-=.028,u=18),t.state==="intro"&&(o.spine[0]+=.04*Math.sin(r*4),o.hipL[0]-=.04,c+=.008*Math.sin(r*4))),t.state==="jump"){const g=(t.vy||0)>0?1:.55;o.hipL=[-.85*g,.16,.05],o.kneeL=[1.15*g+.15,0,0],o.ankleL=[-.3*g,0,0],o.hipR=[-.25*g,-.16,-.04],o.kneeR=[.8*g+.15,0,0],o.ankleR=[-.2*g,0,0],o.shoulderL=[-.9*g,.2,-.55],o.elbowL=[-1.5,0,0],o.shoulderR=[-.6*g,-.2,.55],o.elbowR=[-1.8,0,0],o.spine[0]+=.12,u=15}if(t.state==="hit"){const x=Math.min(1,(t.stateTime||0)*10);o.spine[0]+=.3*x,o.spine[1]-=.18*x,o.head[0]+=.35*x,o.head[1]-=.2*x,o.shoulderL[0]+=.5*x,o.shoulderR[0]-=.25*x,o.elbowL[0]+=.4*x,o.hipL[0]-=.22*x,o.kneeL[0]+=.32*x,o.hipR[0]+=.15*x,o.kneeR[0]+=.2*x,c-=.05*x,d=-.1*x,u=28}if(t.state==="attack"&&t.move){const x=t.move,g=x.startup+x.active+x.recovery,m=t.stateTime||0,p=Math.max(.001,x.startup/g),S=Math.max(p+.001,(x.startup+x.active)/g),v=Math.min(.999,m/g),b=i_(n,x.anim,x.type||this.data.specialType);let A,E,C;v<p?(A=a,E=b.windup,C=Qn(v/p)):v<S?(A=b.windup,E=b.impact,C=Ir((v-p)/(S-p))):(A=b.impact,E=a,C=Qn((v-S)/(1-S)));const U=new Set([...Object.keys(A||{}),...Object.keys(E||{})]);for(const y of U){if(!o[y])continue;const _=(A==null?void 0:A[y])||a[y]||[0,0,0],w=(E==null?void 0:E[y])||a[y]||[0,0,0];o[y]=[_[0]+(w[0]-_[0])*C,_[1]+(w[1]-_[1])*C,_[2]+(w[2]-_[2])*C]}if(b.bodyYWind!==void 0)v<p?c=b.bodyYWind*Qn(v/p):v<S?c=b.bodyYWind+((b.bodyY||0)-b.bodyYWind)*Ir((v-p)/(S-p)):c=(b.bodyY||0)*(1-Qn((v-S)/(1-S)));else if(b.bodyY!==void 0){const y=v<p?Qn(v/p):v<S?1:1-Qn((v-S)/(1-S));c=b.bodyY*y}if(b.bodyYaw!==void 0){const y=b.bodyYawWind||0;v<p?l=y*Qn(v/p):v<S?l=y+(b.bodyYaw-y)*Ir((v-p)/(S-p)):l=b.bodyYaw*(1-Qn((v-S)/(1-S)))}v>p*.7&&(d+=.04*(1-Math.abs(C-.5)*2)),u=34}if(t.state==="ko"){const x=Math.min(1,(t.stateTime||0)/.65);d=-1.35*Ir(x),c=.08*x,o.head[0]=-.25*x,o.spine[0]=.08*x,o.shoulderL=[-.4,.5,-.9],o.shoulderR=[-.2,-.5,.9],o.elbowL=[-.2,0,0],o.elbowR=[-.2,0,0],o.hipL=[.3,.2,0],o.hipR=[.25,-.2,0],o.kneeL=[.4,0,0],o.kneeR=[.35,0,0],u=8}if(t.state==="victory"){const x=Math.abs(Math.sin(r*3.4));o.shoulderL=[-2.7,.4,-.4],o.elbowL=[-.25,0,0],o.shoulderR=[-2.75,-.4,.4],o.elbowR=[-.2,0,0],o.spine[0]=-.08,o.head[0]=-.12,o.hipL[0]=-.1,o.kneeL[0]=.12,c=x*.05,u=14}if(this.landTimer>0&&t.grounded){const x=this.landTimer/.14;c-=.055*x,o.kneeL[0]+=.5*x,o.kneeR[0]+=.45*x,o.spine[0]+=.08*x}t.state==="attack"&&((f=t.move)==null?void 0:f.anim)==="heavy"&&(h=.02);for(const x of Gl){const g=o[x]||[0,0,0],m=this.currentPose[x];m[0]=sn(m[0],g[0],u,e),m[1]=sn(m[1],g[1],u,e),m[2]=sn(m[2],g[2],u,e);const p=this.joints[x];p&&p.rotation.set(m[0],m[1],m[2])}this.bodyPivot.position.y=sn(this.bodyPivot.position.y,c,16,e),this.bodyPivot.position.z=sn(this.bodyPivot.position.z,0,18,e),this.bodyPivot.rotation.x=sn(this.bodyPivot.rotation.x,d,12,e),this.bodyPivot.rotation.y=sn(this.bodyPivot.rotation.y,l,18,e),this.bodyPivot.rotation.z=sn(this.bodyPivot.rotation.z,h,12,e),this.updateCloth(e,i,t),this.updateAura(e),this.flashTimer>0&&(this.flashTimer-=e,this.flashTimer<=0&&this.endFlash())}applyLocomotion(e,t,n){const i=8.2+Math.min(4,n*.5),r=Math.sin(t*i),a=Math.min(.72,.18+n*.11),o=r*a;e.hipL[0]+=o,e.hipR[0]-=o,e.kneeL[0]+=Math.max(0,-o)*1.45+.05,e.kneeR[0]+=Math.max(0,o)*1.45+.05,e.ankleL[0]-=o*.28,e.ankleR[0]+=o*.28,e.shoulderL[0]-=o*.32,e.shoulderR[0]+=o*.32,e.elbowL[0]+=Math.max(0,o)*.2,e.elbowR[0]+=Math.max(0,-o)*.2,e.spine[0]+=.04+Math.abs(r)*.02,e.hips[1]+=Math.sin(t*i*.5)*.04}updateCloth(e,t,n){const i=this.time;for(const r of this.clothSegments){const a=(r.baseX||0)+Math.sin(i*2.2+(r.phase||0))*(r.amp||.08)+t*.018,o=Math.sin(i*1.7+(r.phase||0))*(r.amp||.08)*.5;r.group.rotation.x=sn(r.group.rotation.x,a,5,e),r.group.rotation.z=sn(r.group.rotation.z,o,5,e)}for(const r of this.hairSegments){const a=Math.sin(i*2.8+(r.phase||0))*(r.amp||.12)+t*.01;r.group.rotation.x=sn(r.group.rotation.x,a,6,e),r.group.rotation.z=Math.sin(i*2.1+(r.phase||0))*(r.amp||.1)*.6}}updateAura(e){if(this.auraRing){this.auraRing.rotation.z+=e*(this.auraReady?.9:.25);const t=1+Math.sin(this.time*2.4)*(this.auraReady?.08:.03);this.auraRing.scale.setScalar(t),this.auraRingMat&&(this.auraRingMat.opacity=sn(this.auraRingMat.opacity,this.auraReady?.42:.18,5,e))}this.emberRing&&(this.emberRing.rotation.z-=e*.8)}dispose(){var e,t,n,i,r;this.endFlash(),this.root.traverse(a=>{var o,c;a.isMesh&&((c=(o=a.geometry)==null?void 0:o.dispose)==null||c.call(o))});for(const a of this.materials)a.map&&a.map!==this.radialTexture&&((t=(e=a.map).dispose)==null||t.call(e)),(n=a.dispose)==null||n.call(a);(r=(i=this.radialTexture)==null?void 0:i.dispose)==null||r.call(i),this.root.removeFromParent()}}const r_=""+new URL("chunli-Btc9_3Lg.glb",import.meta.url).href,a_=""+new URL("cj-CW5mEb83.glb",import.meta.url).href,o_={chunli:r_,cj:a_},c_={chunli:Math.PI/2,cj:0},l_={chunli:["Object_7","Object_8","Object_212","Object_213","Object_215"],cj:[]},h_=new Set(["cellphone_screen","cellphone_back_cover","mirror","Material.001","scene_backdrop"]),d_={chunli:{hips:"pelvis_",spine:"spine_01",chest:"spine_05",neck:"neck_01",head:"head_129",shoulderL:"upperarm_l",elbowL:"lowerarm_l",wristL:"hand_l_19",shoulderR:"upperarm_r",elbowR:"lowerarm_r",wristR:"hand_r_52",hipL:"thigh_l",kneeL:"calf_l",ankleL:"foot_l_156",hipR:"thigh_r",kneeR:"calf_r",ankleR:"foot_r_167"},cj:{hips:"SKEL_Pelvis",spine:"SKEL_Spine0",chest:"SKEL_Spine3",neck:"SKEL_Neck_1",head:"SKEL_Head",shoulderL:"SKEL_L_UpperArm",elbowL:"SKEL_L_Forearm",wristL:"SKEL_L_Hand",shoulderR:"SKEL_R_UpperArm",elbowR:"SKEL_R_Forearm",wristR:"SKEL_R_Hand",hipL:"SKEL_L_Thigh",kneeL:"SKEL_L_Calf",ankleL:"SKEL_L_Foot",hipR:"SKEL_R_Thigh",kneeR:"SKEL_R_Calf",ankleR:"SKEL_R_Foot"}},qa=["hips","spine","chest","neck","head","shoulderL","elbowL","wristL","shoulderR","elbowR","wristR","hipL","kneeL","ankleL","hipR","kneeR","ankleR"],$r=new Map;let Dr=null;function u_(s,e){return new Promise(t=>{new pg().load(e,n=>{$r.set(s,n),t(n)},void 0,n=>{console.warn(`[MUKTIVERSO] Could not load ${s} model; using procedural fallback.`,n),t(null)})})}function zh(){return Dr||(Dr=Promise.all(Object.entries(o_).map(([s,e])=>u_(s,e))).then(()=>$r),Dr)}class Gr extends s_{constructor(e){super(e),this.characterId=e.id,this.detailRoot=null,this.detailReady=!1,this.detailMaterials=[],this.rig=d_[e.id]||null,this.detailBones=[],this.detailRest=[],this.detailBindWorld=[],this.disposed=!1,this._qDelta=new un,this._qAlign=new un,this._qAlignInv=new un,this._qLocal=new un,this._euler=new Mn;const t=$r.get(e.id);t?this.attachDetailed(t):zh().then(()=>{if(this.disposed||this.detailReady)return;const n=$r.get(e.id);n&&this.attachDetailed(n)})}attachDetailed(e){if(this.detailReady||this.disposed||!this.rig)return;const t=Yg(e.scene);t.updateMatrixWorld(!0);for(const m of l_[this.characterId]||[]){const p=t.getObjectByName(m);p&&p.removeFromParent()}const n=[];t.traverse(m=>{if(!m.isMesh)return;(Array.isArray(m.material)?m.material:[m.material]).some(S=>S&&h_.has(S.name))&&n.push(m)});for(const m of n)m.removeFromParent();const i=new Map;t.traverse(m=>{m.isBone&&i.set(m.name,m)});const r=[],a=[],o=[];for(const m of qa){const p=this.rig[m];let S=null;if(p){for(const[v,b]of i)if(v.includes(p)){S=b;break}}S||o.push(m),r.push(S),a.push(S?S.quaternion.clone():null)}o.length&&console.warn(`[MUKTIVERSO] ${this.characterId} rig is missing bones:`,o.join(", ")),this.detailBones=r,this.detailRest=a;const c=new Set;t.traverse(m=>{if(!m.isMesh)return;m.castShadow=!0,m.receiveShadow=!0,m.frustumCulled=!1;const S=(Array.isArray(m.material)?m.material:[m.material]).map(v=>{if(!v)return v;if(c.has(v.uuid))return v.userData.__clone||v;const b=v.clone();return b.userData.baseEmissive=b.emissive?b.emissive.getHex():0,b.userData.baseEmissiveIntensity=b.emissiveIntensity??1,v.userData.__clone=b,c.add(v.uuid),this.detailMaterials.push(b),b});m.material=Array.isArray(m.material)?S:S[0]});const l=new ke;l.rotation.y=c_[this.characterId]||0,l.add(t);const d=new ke;d.add(l),d.updateMatrixWorld(!0),this.detailBindWorld=r.map(m=>{if(!m)return null;const p=m.quaternion.clone();let S=m.parent;for(;S;)p.premultiply(S.quaternion),S=S.parent;return p});let h=new bn().setFromObject(l);const u=Math.max(.001,h.max.y-h.min.y),x=this.build.height*1.7/u;l.scale.setScalar(x),d.updateMatrixWorld(!0),h=new bn().setFromObject(l);const g=h.getCenter(new N);l.position.set(-g.x,-h.min.y,-g.z),this.detailRoot=new ke,this.detailRoot.name=`detailed-${this.characterId}`,this.detailRoot.add(d),this.bodyPivot.add(this.detailRoot);for(const m of this.bodyPivot.children)m!==this.detailRoot&&m!==this.auraRing&&(m.visible=!1);this.detailReady=!0,this.flashActive&&this.applyFlashToDetails(this.flashColor||16777215),this.root.updateMatrixWorld(!0),this.applyDetailedPose()}applyFlashToDetails(e){for(const t of this.detailMaterials)t.emissive&&(t.emissive.setHex(e),t.emissiveIntensity=1.7)}restoreDetailEmissives(){for(const e of this.detailMaterials)e.emissive&&(e.emissive.setHex(e.userData.baseEmissive??0),e.emissiveIntensity=e.userData.baseEmissiveIntensity??1)}flash(e=16777215,t=.09){super.flash(e,t),this.detailReady&&this.applyFlashToDetails(e)}endFlash(){super.endFlash(),this.detailReady&&this.restoreDetailEmissives()}update(e,t){super.update(e,t),this.detailReady&&this.applyDetailedPose()}applyDetailedPose(){if(this.detailRoot)for(let e=0;e<qa.length;e++){const t=this.detailBones[e];if(!t)continue;const n=this.currentPose[qa[e]]||[0,0,0],i=this.detailBindWorld[e];this._euler.set(n[0],n[1],n[2],"XYZ"),this._qDelta.setFromEuler(this._euler),this._qAlignInv.copy(i).invert(),this._qAlign.copy(this._qAlignInv).multiply(this._qDelta).multiply(i),this._qLocal.copy(this.detailRest[e]).multiply(this._qAlign),t.quaternion.copy(this._qLocal)}}dispose(){var e;this.disposed=!0,this.detailRoot&&(this.detailRoot.removeFromParent(),this.detailRoot=null,this.detailReady=!1);for(const t of this.detailMaterials)(e=t.dispose)==null||e.call(t);this.detailMaterials=[],this.detailBones=[],this.detailRest=[],this.detailBindWorld=[],super.dispose()}}const Ds=(s,e,t)=>Math.min(t,Math.max(e,s)),Ns=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));class Wl{constructor(e,t,n={}){this.scene=e,this.data=t,this.side=n.side??"left",this.isAI=n.isAI??!1,this.index=n.index??0,this.model=new Gr(t),this.scene.add(this.model.root),this.maxHealth=Math.round(70+t.stats.health*6),this.walkSpeed=3.7+t.stats.speed*.13,this.jumpSpeed=7.15+t.stats.jump*.33,this.damageScale=.85+t.stats.power*.03,this.defense=1.08-t.stats.defense*.028,this.mass=.9+(t.build.bulk||1)*.18,this.specialCost=30,this.position={x:0,y:0},this.vx=0,this.vy=0,this.facing=1,this.grounded=!0,this.state="idle",this.stateTime=0,this.currentMove=null,this.moveElapsed=0,this.hasHit=!1,this.didSpawn=!1,this.teleported=!1,this.attackType=null,this.lastAttackTime=0,this.buffer={type:null,time:0},this.health=this.maxHealth,this.meter=25,this.roundsWon=0,this.combo=0,this.comboTimer=0,this.comboDamage=0,this.maxCombo=0,this.totalDamage=0,this.hitsLanded=0,this.hitstun=0,this.blockstun=0,this.guardMeter=100,this.guardRegenDelay=0,this.slowTimer=0,this.invuln=0,this.iframes=0,this.hitFlashTime=0,this.jumpBuffer=0,this.landDustTimer=0,this.knockback=0,this.training=n.training??!1,this.trainingRegenDelay=0,this.trainingDummy=n.trainingDummy??null,this.prevInput={axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1},this.guardHeld=!1,this.setPosition(n.x??(this.side==="left"?-3.2:3.2),n.facing??(this.side==="left"?1:-1)),this.model.root.position.set(this.position.x,0,0),this.model.face(this.facing)}get alive(){return this.state!=="ko"}get isAttacking(){return this.state==="attack"}get meterReady(){return this.meter>=this.specialCost}get healthRatio(){return Ds(this.health/this.maxHealth,0,1)}setPosition(e,t){this.position.x=Ds(e,jt.stageMin,jt.stageMax),this.position.y=0,t!==void 0&&(this.facing=t,this.model.face(t)),this.model.root.position.set(this.position.x,0,0)}resetForRound(e,t,n=25){this.position.x=e,this.position.y=0,this.vx=0,this.vy=0,this.facing=t,this.grounded=!0,this.state="intro",this.stateTime=0,this.currentMove=null,this.moveElapsed=0,this.hasHit=!1,this.didSpawn=!1,this.teleported=!1,this.attackType=null,this.health=this.maxHealth,this.meter=n,this.combo=0,this.comboTimer=0,this.comboDamage=0,this.hitstun=0,this.blockstun=0,this.guardMeter=100,this.guardRegenDelay=0,this.slowTimer=0,this.invuln=0,this.iframes=0,this.knockback=0,this.trainingRegenDelay=0,this.model.bodyPivot.rotation.set(0,0,0),this.model.bodyPivot.position.y=0,this.model.root.position.set(e,0,0),this.model.face(t),this.model.setAuraReady(this.meterReady),this.prevInput={axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1},this.guardHeld=!1}resetMatch(e,t){this.roundsWon=0,this.maxCombo=0,this.totalDamage=0,this.hitsLanded=0,this.resetForRound(e,t,25)}beginRound(){this.state==="intro"&&(this.state="idle",this.stateTime=0)}update(e,t,n,i,r=!0){if(this.stateTime+=e,this.comboTimer=Math.max(0,this.comboTimer-e),this.comboTimer<=0&&this.combo>0&&(this.combo=0,this.comboDamage=0),this.invuln=Math.max(0,this.invuln-e),this.iframes=Math.max(0,this.iframes-e),this.slowTimer=Math.max(0,this.slowTimer-e),this.hitFlashTime=Math.max(0,this.hitFlashTime-e),this.landDustTimer=Math.max(0,this.landDustTimer-e),this.hitFlashTime<=0&&this.model.flashActive&&this.model.endFlash(),this.state==="ko"){this.updatePhysics(e,t,i,!1),this.updateModel(e);return}if(this.state==="victory"){this.updatePhysics(e,t,i,!1),this.updateModel(e);return}const a={jump:!!n.jump&&!this.prevInput.jump,light:!!n.light&&!this.prevInput.light,heavy:!!n.heavy&&!this.prevInput.heavy,special:!!n.special&&!this.prevInput.special};this.guardHeld=!!n.guard,r?this.hitstun>0?(this.hitstun-=e,this.hitstun<=0&&(this.state=this.grounded?"idle":"jump",this.stateTime=0,this.vx*=.2)):this.blockstun>0?(this.blockstun-=e,this.blockstun<=0&&(this.state=this.guardHeld?"guard":"idle",this.stateTime=0)):this.state==="attack"?this.updateAttack(e,t,i,a):this.handleMovement(e,t,n,a,i,r):this.state!=="intro"&&(this.state=this.grounded?"idle":"jump"),this.guardRegenDelay=Math.max(0,this.guardRegenDelay-e),this.guardRegenDelay<=0&&this.guardMeter<100&&(this.guardMeter=Math.min(100,this.guardMeter+13*e)),this.updatePhysics(e,t,i,r),this.updateFacing(t,r),this.updateModel(e),this.prevInput={axisX:n.axisX,jump:n.jump,light:n.light,heavy:n.heavy,special:n.special,guard:n.guard},this.model.setAuraReady(this.meterReady)}handleMovement(e,t,n,i,r,a){const o=Ds(n.axisX||0,-1,1),c=Math.abs(o)<.12?0:o,l=this.slowTimer>0?.62:1,d=this.guardHeld&&this.grounded&&this.guardMeter>0;if(i.special?(this.buffer.type="special",this.buffer.time=jt.inputBuffer):i.heavy?(this.buffer.type="heavy",this.buffer.time=jt.inputBuffer):i.light?(this.buffer.type="light",this.buffer.time=jt.inputBuffer):this.buffer.time=Math.max(0,this.buffer.time-e),this.buffer.time>0&&!d&&this.tryAttack(this.buffer.type,r)){this.buffer.time=0;return}if(i.jump&&this.grounded&&!d){this.vy=this.jumpSpeed,this.grounded=!1,this.state="jump",this.stateTime=0,this.vx=c*this.walkSpeed*.55,r==null||r.onJump(this);return}if(this.grounded){const h=this.walkSpeed*l*(d?.28:1);this.vx=Ns(this.vx,c*h,d?12:15,e),Math.abs(this.vx)<.08&&(this.vx=0),d?(this.state="guard",this.stateTime=0):Math.abs(c)>.01?this.state="walk":this.state="idle"}else{const h=this.walkSpeed*.7;this.vx=Ns(this.vx,c*h,4.5,e),this.state="jump"}}tryAttack(e,t){if(!e||this.state==="hit"||this.state==="ko"||this.state==="victory"||this.state==="intro"||!this.grounded)return!1;if(this.state==="attack"){const r=this.currentMove;if(!r)return!1;const a=r.startup+r.active*.6;if(!this.hasHit||this.moveElapsed<a||r.anim==="special"||e==="light"&&r.anim==="heavy"||e==="special"&&r.anim==="heavy"&&this.moveElapsed<r.startup+r.active)return!1}if(e==="special"){if(!this.training&&this.meter<this.specialCost)return t==null||t.onMeterFail(this),!1;this.training||(this.meter=Math.max(0,this.meter-this.specialCost));const r={...this.data.moves.special,hitbox:{...this.data.moves.special.hitbox},type:this.data.specialType};return this.startAttack("special",r,t),!0}const n=this.data.moves[e];if(!n)return!1;const i={...n,hitbox:{...n.hitbox}};return this.startAttack(e,i,t),!0}startAttack(e,t,n){this.state="attack",this.stateTime=0,this.attackType=e,this.currentMove=t,this.moveElapsed=0,this.hasHit=!1,this.didSpawn=!1,this.teleported=!1,this.lastAttackTime=(n==null?void 0:n.matchTime)||0,this.guardHeld=!1,e==="light"?this.vx=this.facing*Math.min(2,this.walkSpeed*.32):e==="heavy"?this.vx=this.facing*Math.min(3.2,this.walkSpeed*.5):this.vx=this.facing*(t.type==="rush"?this.walkSpeed*.4:.6),n==null||n.onAttackStart(this,e,t)}updateAttack(e,t,n,i){var l;const r=this.currentMove;if(!r){this.state="idle";return}this.moveElapsed+=e;const a=r.startup+r.active+r.recovery;if(this.hasHit&&this.moveElapsed>=r.startup+r.active*.45&&this.moveElapsed<a-.02){let d=null;if(i.special?d="special":i.heavy&&r.anim!=="heavy"?d="heavy":i.light&&r.anim==="light"&&(d="light"),d&&this.tryAttack(d,n))return}const o=r.startup,c=r.startup+r.active;if(r.type==="rush"&&this.moveElapsed>=o*.55&&this.moveElapsed<=c&&(this.position.x=Ds(this.position.x+this.facing*r.dash*e,jt.stageMin,jt.stageMax),Math.random()<.65&&((l=n==null?void 0:n.effects)==null||l.trailPuff({x:this.position.x-this.facing*.4,y:this.position.y+1+Math.random()*.5,z:(Math.random()-.5)*.3},this.data.palette.aura,.45,.28))),r.type==="blink"&&!this.teleported&&this.moveElapsed>=r.startup*.55){this.teleported=!0;const d=this.position.x,h=Ds(t.position.x+this.facing*.92,jt.stageMin+.2,jt.stageMax-.2);this.position.x=h,this.facing=t.position.x>=h?1:-1,this.model.face(this.facing),this.iframes=.22,n==null||n.onBlink(this,d,h)}r.type==="projectile"&&!this.didSpawn&&this.moveElapsed>=(r.projectileAt||r.startup+r.active*.3)&&(this.didSpawn=!0,n==null||n.spawnProjectile(this,r)),r.type==="aoe"&&!this.didSpawn&&this.moveElapsed>=o&&(this.didSpawn=!0,n==null||n.onGroundSlam(this,r)),!this.hasHit&&this.moveElapsed>=o&&this.moveElapsed<=c&&(n==null||n.checkAttackHit(this,t,r)),this.grounded,this.moveElapsed>=a&&(this.state=this.grounded?"idle":"jump",this.stateTime=0,this.currentMove=null,this.attackType=null),this.prevInput={...this.prevInput,jump:i.jump,light:i.light,heavy:i.heavy,special:i.special}}updatePhysics(e,t,n,i){if(this.grounded&&this.state!=="jump"&&(this.position.y=0,this.vy=0),!this.grounded||this.state==="jump"||this.position.y>0)if(this.vy+=jt.gravity*e,this.position.y+=this.vy*e,this.position.y<=0){const r=this.position.y<-.02||!this.grounded;this.position.y=0,this.vy=0,this.grounded||(this.grounded=!0,r&&(n==null||n.onLand(this),this.landDustTimer=.1),this.state==="jump"&&(this.state="idle"))}else this.grounded=!1;this.state==="attack"?this.vx=Ns(this.vx,0,9,e):this.state==="hit"||this.state==="blockstun"?this.vx=Ns(this.vx,0,6,e):this.state==="ko"&&(this.vx=Ns(this.vx,0,3.5,e)),this.position.x+=this.vx*e,this.position.x<jt.stageMin?(this.position.x=jt.stageMin,this.vx=0):this.position.x>jt.stageMax&&(this.position.x=jt.stageMax,this.vx=0),this.model.root.position.set(this.position.x,this.position.y,0)}updateFacing(e,t){if(this.state==="ko"||this.state==="victory"||this.state==="attack"||this.state==="hit"||this.state==="blockstun")return;const n=e.position.x-this.position.x;if(Math.abs(n)>.16){const i=n>0?1:-1;i!==this.facing&&(this.facing=i,this.model.face(i))}}updateModel(e){let t=this.state;(this.state==="idle"||this.state==="walk"||this.state==="guard"||this.state==="intro")&&(t=this.state),this.state==="blockstun"&&(t="guard"),this.state==="hit"&&(t="hit"),this.model.update(e,{state:t,stateTime:this.stateTime,move:this.currentMove,speed:Math.abs(this.vx),vy:this.vy,grounded:this.grounded,guard:this.state==="guard"||this.state==="blockstun"})}canBlock(e){return this.grounded&&this.guardMeter>0&&(this.state==="guard"||this.state==="blockstun")&&this.facing===-e.facing}applyHit(e,t,n,i=!1){var c;if(this.state==="ko")return{blocked:i,damage:0,ko:!0};const r=e.facing,a=Math.min(1,.82+(e.combo>0?.04:.18));if(i){const l=Math.max(1,t.damage*.12*e.damageScale*this.defense);return this.health=Math.max(1,this.health-l),this.blockstun=t.blockstun||.2,this.guardMeter=Math.max(0,this.guardMeter-(t.anim==="heavy"?30:19)),this.guardRegenDelay=.8,this.state="blockstun",this.stateTime=0,this.vx=r*(t.knockback||2)*.2/this.mass,this.knockback=0,this.guardMeter<=0&&(this.state="hit",this.hitstun=.85,this.stateTime=0,this.vx=r*3.5/this.mass,n==null||n.onGuardBreak(this,e)),this.meter=Math.min(100,this.meter+t.meterGain*.4),{blocked:!0,damage:l,ko:!1,guardBreak:this.guardMeter<=0}}const o=Math.max(1,t.damage*e.damageScale*this.defense*a);return this.health-=o,this.training&&(this.trainingRegenDelay=1.15,this.health<1&&(this.health=1)),this.hitstun=t.hitstun||.3,this.blockstun=0,this.state="hit",this.stateTime=0,this.combo=0,this.comboTimer=0,this.comboDamage=0,this.guardMeter=Math.min(100,this.guardMeter+6),this.vx=r*(t.knockback||2)/this.mass,(t.lift||0)>.2&&(this.vy=t.lift,this.grounded=!1),this.knockback=Math.max(this.knockback,t.knockback||2),this.meter=Math.min(100,this.meter+t.meterGain*.55),this.slowTimer=Math.max(this.slowTimer,((c=e.data.projectile)==null?void 0:c.slow)||0),this.model.flash(16777215,.075),this.hitFlashTime=.09,{blocked:!1,damage:o,ko:this.health<=0}}knockOut(e){this.state="ko",this.stateTime=0,this.hitstun=0,this.blockstun=0,this.currentMove=null,this.vx=this.facing*-2.2}winPose(){this.state="victory",this.stateTime=0,this.currentMove=null,this.vx=0}updateTraining(e){this.training&&(this.trainingRegenDelay=Math.max(0,this.trainingRegenDelay-e),this.trainingRegenDelay<=0&&this.health<this.maxHealth&&(this.health=Math.min(this.maxHealth,this.health+this.maxHealth*.22*e)),this.meter<100&&(this.meter=Math.min(100,this.meter+12*e)))}dispose(){this.model.dispose()}}function f_(){const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256),e.strokeStyle="rgba(255,255,255,1)",e.lineWidth=14,e.shadowColor="rgba(255,255,255,0.9)",e.shadowBlur=26,e.beginPath(),e.arc(128,128,92,0,Math.PI*2),e.stroke(),e.shadowBlur=0,e.strokeStyle="rgba(255,255,255,0.35)",e.lineWidth=3,e.beginPath(),e.arc(128,128,114,0,Math.PI*2),e.stroke();const t=new Sn(s);return t.colorSpace=rt,t}function p_(){const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256),e.translate(128,128),e.rotate(-.6);const t=e.createLinearGradient(-120,0,120,0);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.2,"rgba(255,255,255,0.75)"),t.addColorStop(.5,"rgba(255,255,255,1)"),t.addColorStop(.8,"rgba(255,255,255,0.65)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.strokeStyle=t,e.lineWidth=18,e.shadowColor="rgba(255,255,255,0.9)",e.shadowBlur=20,e.beginPath(),e.arc(0,0,100,-1.8,1.2),e.stroke(),e.lineWidth=5,e.beginPath(),e.arc(0,0,78,-1.6,1),e.stroke(),e.shadowBlur=0;const n=new Sn(s);return n.colorSpace=rt,n}function m_(s,e){const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d");n.font='700 88px "Arial Narrow", Impact, sans-serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0,0,0,0.8)",n.shadowBlur=10,n.shadowOffsetY=5,n.fillStyle=e,n.fillText(s,128,64);const i=new Sn(t);return i.colorSpace=rt,i}class x_{constructor(e){this.scene=e,this.items=[],this.textures={spark:Gs("spark"),snow:Gs("snow"),ring:f_(),slash:p_(),glow:cn("rgba(255,255,255,0.95)")}}glowSprite(e,t,n,i,r){const a=new ni({map:this.textures.glow,color:e,transparent:!0,opacity:i,depthWrite:!1,blending:vt}),o=new bi(a);o.position.copy(t),o.scale.set(n,n,1),this.scene.add(o);const c={object:o,t:0,life:r,update(l,d){const h=d.t/d.life;o.scale.setScalar(n*(.7+h*.9)),a.opacity=i*(1-h),h>=1&&(d.dead=!0)},dispose:()=>{this.scene.remove(o),a.dispose()}};return this.items.push(c),c}shockwave(e,t,n=1.2,i=.35,r=!1){const a=new ni({map:r?this.textures.ring:this.textures.ring,color:t,transparent:!0,opacity:r?.9:.8,depthWrite:!1,blending:vt}),o=new bi(a);o.position.copy(e),o.scale.set(n*.5,n*.5,1),this.scene.add(o);const c={object:o,t:0,life:i,update(l,d){const h=d.t/d.life;o.scale.setScalar(n*(.55+h*1.8)),a.opacity=(r?.85:.7)*(1-h)**1.5,h>=1&&(d.dead=!0)},dispose:()=>{this.scene.remove(o),a.dispose()}};return this.items.push(c),c}sparks(e,t,n=22,i=1,r=0){const a=new Float32Array(n*3),o=[];for(let u=0;u<n;u++){a[u*3]=e.x,a[u*3+1]=e.y,a[u*3+2]=e.z;const f=Math.random()*Math.PI*2,x=(1.4+Math.random()*4.8)*i;o.push({x:Math.cos(f)*x+r*1.4*i,y:Math.sin(f)*x*.85+1.5*i,z:(Math.random()-.5)*3.2*i})}const c=new ut;c.setAttribute("position",new At(a,3));const l=new ai({size:.11+i*.045,map:this.textures.spark,color:t,transparent:!0,opacity:1,depthWrite:!1,blending:vt,sizeAttenuation:!0}),d=new Ti(c,l);d.frustumCulled=!1,this.scene.add(d);const h={object:d,t:0,life:.45+i*.12,update(u,f){const x=f.t/f.life,g=c.attributes.position.array;for(let m=0;m<n;m++)o[m].y-=12*u,g[m*3]+=o[m].x*u,g[m*3+1]+=o[m].y*u,g[m*3+2]+=o[m].z*u;c.attributes.position.needsUpdate=!0,l.opacity=1-x**2,x>=1&&(f.dead=!0)},dispose:()=>{this.scene.remove(d),c.dispose(),l.dispose()}};return this.items.push(h),h}slash(e,t,n=1.2,i=0,r=!1,a=.24){const o=new ni({map:this.textures.slash,color:t,transparent:!0,opacity:.95,depthWrite:!1,blending:vt,rotation:i}),c=new bi(o);c.position.copy(e),c.scale.set(n,n,1),r&&(c.scale.x*=-1),this.scene.add(c);const l={object:c,t:0,life:a,update(d,h){const u=h.t/h.life;c.scale.set(n*(.7+u*1.1),n*(.7+u*1.1),1),o.opacity=.95*(1-u)**1.4,u>=1&&(h.dead=!0)},dispose:()=>{this.scene.remove(c),o.dispose()}};return this.items.push(l),l}dust(e,t=9075302,n=9,i=1){const r=new Float32Array(n*3),a=[];for(let h=0;h<n;h++)r[h*3]=e.x+(Math.random()-.5)*.4,r[h*3+1]=e.y+Math.random()*.1,r[h*3+2]=e.z+(Math.random()-.5)*.3,a.push({x:(Math.random()-.5)*2.2*i,y:.5+Math.random()*1.6*i,z:(Math.random()-.5)*1.2});const o=new ut;o.setAttribute("position",new At(r,3));const c=new ai({size:.28,map:this.textures.snow,color:t,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0}),l=new Ti(o,c);l.frustumCulled=!1,this.scene.add(l);const d={object:l,t:0,life:.7,update(h,u){const f=u.t/u.life,x=o.attributes.position.array;for(let g=0;g<n;g++)a[g].y-=.8*h,x[g*3]+=a[g].x*h,x[g*3+1]+=a[g].y*h,x[g*3+2]+=a[g].z*h;o.attributes.position.needsUpdate=!0,c.opacity=.55*(1-f),f>=1&&(u.dead=!0)},dispose:()=>{this.scene.remove(l),o.dispose(),c.dispose()}};return this.items.push(d),d}trailPuff(e,t,n=.32,i=.35){const r=new ni({map:this.textures.glow,color:t,transparent:!0,opacity:.6,depthWrite:!1,blending:vt}),a=new bi(r);a.position.copy(e),a.position.x+=(Math.random()-.5)*.2,a.position.y+=(Math.random()-.5)*.2,a.scale.setScalar(n),this.scene.add(a);const o={object:a,t:0,life:i,update(c,l){const d=l.t/l.life;a.scale.setScalar(n*(.6+d*1.4)),r.opacity=.55*(1-d),d>=1&&(l.dead=!0)},dispose:()=>{this.scene.remove(a),r.dispose()}};return this.items.push(o),o}damageNumber(e,t,n="#ffffff",i=!1){const r=i?`${Math.round(t)}!`:`${Math.round(t)}`,a=m_(r,n),o=new ni({map:a,transparent:!0,depthWrite:!1,toneMapped:!1}),c=new bi(o);c.position.copy(e),c.position.y+=.4,c.scale.set(1.2,.6,1),this.scene.add(c);const l={object:c,t:0,life:.7,update(d,h){const u=h.t/h.life;c.position.y+=d*1.3,c.position.x+=d*.3,o.opacity=1-u**2;const f=1.2+u*.25;c.scale.set(f,f*.5,1),u>=1&&(h.dead=!0)},dispose:()=>{this.scene.remove(c),o.dispose(),a.dispose()}};return this.items.push(l),l}chargedOrb(e,t,n=.34){const i=new ke,r=new wt({color:16777215,transparent:!0,opacity:.95,blending:vt,depthWrite:!1}),a=new $e(new en(n*.45,12,10),r),o=new wt({color:t,transparent:!0,opacity:.4,blending:vt,depthWrite:!1}),c=new $e(new en(n,12,10),o);i.add(a,c),i.position.copy(e),this.scene.add(i);const l={object:i,t:0,life:.35,update(d,h){const u=h.t/h.life;i.rotation.y+=d*5,a.scale.setScalar(.8+u*.5),c.scale.setScalar(.7+u*.8),r.opacity=.95*(1-u),o.opacity=.4*(1-u),u>=1&&(h.dead=!0)},dispose:()=>{this.scene.remove(i),a.geometry.dispose(),c.geometry.dispose(),r.dispose(),o.dispose()}};return this.items.push(l),l}lightning(e,t=9435391,n=6){const r=[];let a=e.x;for(let h=0;h<=8;h++)r.push(new N(a,e.y+h/8*n,e.z)),a+=(Math.random()-.5)*.8;const o=new ut().setFromPoints(r),c=new Qr({color:t,transparent:!0,opacity:.8,blending:vt,depthWrite:!1}),l=new ea(o,c);this.scene.add(l);const d={object:l,t:0,life:.22,update(h,u){const f=u.t/u.life;c.opacity=.8*(1-f),f>=1&&(u.dead=!0)},dispose:()=>{this.scene.remove(l),o.dispose(),c.dispose()}};return this.items.push(d),d}update(e){for(let t=this.items.length-1;t>=0;t--){const n=this.items[t];n.t+=e,n.update(e,n),n.dead&&(n.dispose(),this.items.splice(t,1))}}clear(){for(const e of this.items)e.dispose();this.items.length=0}dispose(){this.clear();for(const e of Object.values(this.textures))e.dispose()}}class g_{constructor(e,t,n,i,r,a){this.scene=e,this.owner=t,this.move=n,this.data=t.data.projectile,this.direction=r,this.effects=a,this.position=i.clone(),this.radius=this.data.radius||.4,this.damage=n.damage||this.data.damage||16,this.slow=this.data.slow||0,this.speed=this.data.speed||10,this.life=2.2,this.dead=!1,this.t=0,this.trailTimer=0,this.hitOnce=!1,this.kind=t.data.id,this.build()}build(){const e=new ke;this.group=e;const t=this.data.color,n=this.data.secondary||16777215,i=new ni({map:this.effects.textures.glow,color:t,transparent:!0,opacity:.95,depthWrite:!1,blending:vt}),r=new bi(i);if(r.scale.setScalar(this.radius*5.5),e.add(r),this.glow=r,this.glowMat=i,this.kind==="frost"){const o=new wt({color:n,transparent:!0,opacity:.95,depthWrite:!1}),c=new $e(new Js(this.radius*.5,this.radius*3.2,5),o);c.rotation.z=this.direction>0?-Math.PI/2:Math.PI/2,c.position.x=0,e.add(c),this.core=c;const l=new wt({color:t,transparent:!0,opacity:.55,blending:vt,depthWrite:!1}),d=new $e(new Js(this.radius*.95,this.radius*4,5),l);d.rotation.z=c.rotation.z,e.add(d),this.coreMat=o,this.sideMat=l}else if(this.kind==="sol"){const o=new wt({color:16773808,transparent:!0,opacity:.98,depthWrite:!1}),c=new $e(new en(this.radius*.55,12,10),o);e.add(c);const l=new wt({color:t,transparent:!0,opacity:.75,blending:vt,depthWrite:!1,side:Ht}),d=new $e(new Qs(this.radius*1.35,this.radius*.2,6,20),l);d.rotation.y=Math.PI/2,e.add(d),this.core=c,this.coreMat=o,this.sideMat=l,this.ring=d}else{const o=new wt({color:n,transparent:!0,opacity:.98,depthWrite:!1}),c=new $e(new en(this.radius*.55,12,10),o);e.add(c);const l=new wt({color:t,transparent:!0,opacity:.38,blending:vt,depthWrite:!1}),d=new $e(new en(this.radius,12,10),l);e.add(d),this.core=c,this.coreMat=o,this.sideMat=l,this.shell=d}const a=new Yr(t,16,5.5,2);e.add(a),this.light=a,e.position.copy(this.position),this.scene.add(e)}update(e){if(this.dead)return;this.t+=e,this.life-=e;const t=this.speed*this.direction;this.position.x+=t*e,this.position.y+=Math.sin(this.t*14)*.0015,this.group.position.copy(this.position),this.group.rotation.x+=e*7,this.ring&&(this.ring.rotation.z+=e*12),this.shell&&this.shell.scale.setScalar(1+Math.sin(this.t*22)*.08),this.glow.scale.setScalar(this.radius*(5.5+Math.sin(this.t*20)*.5)),this.trailTimer-=e,this.trailTimer<=0&&(this.trailTimer=.035,this.effects.trailPuff(new N(this.position.x-this.direction*.2,this.position.y+(Math.random()-.5)*.15,this.position.z),this.data.color,this.radius*1.1,.3)),(this.life<=0||Math.abs(this.position.x)>14)&&this.destroy(!1)}destroy(e=!0){var t,n,i;if(!this.dead){this.dead=!0,e&&(this.effects.sparks(this.position,this.data.color,18,1.3,this.direction),this.effects.shockwave(this.position,this.data.color,this.radius*4,.3)),this.scene.remove(this.group),this.group.traverse(r=>{var a,o;r.isMesh&&((o=(a=r.geometry)==null?void 0:a.dispose)==null||o.call(a))});for(const r of[this.glowMat,this.coreMat,this.sideMat])(t=r==null?void 0:r.dispose)==null||t.call(r);(i=(n=this.light)==null?void 0:n.dispose)==null||i.call(n)}}}const Xl="muktiverso.controls.v2",ql="muktiverso.touch.v2",gi={solo:{"p1-stick":{x:8.5,y:20},"p1-light":{x:72.5,y:6},"p1-heavy":{x:80.5,y:6},"p1-special":{x:88.5,y:10},"p1-guard":{x:76.5,y:21},"p1-jump":{x:86.5,y:25}},local:{"p1-stick":{x:6,y:16},"p1-light":{x:29,y:7},"p1-heavy":{x:35.5,y:7},"p1-special":{x:42,y:10},"p1-guard":{x:31.5,y:22},"p1-jump":{x:39,y:25},"p2-stick":{x:55,y:16},"p2-light":{x:73,y:7},"p2-heavy":{x:79.5,y:7},"p2-special":{x:86,y:10},"p2-guard":{x:75.5,y:22},"p2-jump":{x:83,y:25}}},Nr=(s,e,t)=>Math.min(t,Math.max(e,s));class __{constructor(){this.players=[this.makePlayer(),this.makePlayer()],this.pressedKeys=new Set,this.layoutMode="solo",this.customizing=!1,this.drag=null,this.touchPreference=localStorage.getItem(ql)||"auto",this.layouts=this.loadLayouts(),this.buttons=new Map,this.sticks=new Map,this.bindKeyboard(),this.bindTouch(),this.applyTouchPreference(),this.applyLayout("solo"),this.updateOrientation(),window.addEventListener("resize",()=>{this.applyTouchPreference(),this.updateOrientation()}),window.addEventListener("orientationchange",()=>setTimeout(()=>this.updateOrientation(),120))}makePlayer(){return{keyboard:{left:!1,right:!1,up:!1,down:!1,light:!1,heavy:!1,special:!1,guard:!1},touch:{axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1},pulse:{jump:!1,light:!1,heavy:!1,special:!1}}}loadLayouts(){try{const e=JSON.parse(localStorage.getItem(Xl)||"{}");return{solo:{...gi.solo,...e.solo||{}},local:{...gi.local,...e.local||{}}}}catch{return{solo:{...gi.solo},local:{...gi.local}}}}saveLayouts(){localStorage.setItem(Xl,JSON.stringify(this.layouts))}resetLayouts(){this.layouts={solo:{...gi.solo},local:{...gi.local}},this.saveLayouts(),this.applyLayout(this.layoutMode)}setLayoutMode(e,t){this.layoutMode=t?"local":"solo",document.body.classList.toggle("local-touch",!!t),this.applyLayout(this.layoutMode)}applyLayout(e){const t=this.layouts[e]||gi[e];for(const[n,i]of Object.entries(t)){const r=document.querySelector(`[data-control="${n}"]`);r&&(r.style.left=`${i.x}%`,r.style.bottom=`${i.y}%`)}}setTouchPreference(e){this.touchPreference=e,localStorage.setItem(ql,e),this.applyTouchPreference()}applyTouchPreference(){let e;this.touchPreference==="on"?e=!0:this.touchPreference==="off"?e=!1:e=window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0||window.innerWidth<900,document.body.classList.toggle("touch-on",e),document.body.dataset.touchPreference=this.touchPreference}updateOrientation(){const e=window.innerHeight>window.innerWidth&&window.innerWidth<900;document.body.classList.toggle("portrait-lock",e&&document.body.classList.contains("touch-on"))}capturePointer(e,t){var n;try{(n=e.setPointerCapture)==null||n.call(e,t)}catch{}}reset(){var e;for(const t of this.players)t.keyboard={left:!1,right:!1,up:!1,down:!1,light:!1,heavy:!1,special:!1,guard:!1},t.touch={axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1},t.pulse={jump:!1,light:!1,heavy:!1,special:!1};this.pressedKeys.clear();for(const t of document.querySelectorAll(".fight-btn.pressed"))t.classList.remove("pressed");for(const t of this.sticks.values())t.axisX=0,t.jump=!1,(e=t.knob)==null||e.style.setProperty("transform","translate(0px, 0px)")}getInput(e){const t=this.players[e],n=t.keyboard,i=t.touch,r=t.pulse,o={axisX:Nr((n.right?1:0)-(n.left?1:0)+i.axisX,-1,1),jump:n.up||i.jump||r.jump,light:n.light||i.light||r.light,heavy:n.heavy||i.heavy||r.heavy,special:n.special||i.special||r.special,guard:n.down||n.guard||i.guard};return r.jump=!1,r.light=!1,r.heavy=!1,r.special=!1,o}bindKeyboard(){const e={KeyA:["left",0],KeyD:["right",0],KeyW:["up",0],KeyS:["guard",0],KeyJ:["light",0],KeyK:["heavy",0],KeyL:["special",0]},t={ArrowLeft:["left",1],ArrowRight:["right",1],ArrowUp:["up",1],ArrowDown:["guard",1],Numpad1:["light",1],Numpad2:["heavy",1],Numpad3:["special",1],Numpad4:["light",1],Numpad5:["heavy",1],Numpad6:["special",1],Comma:["light",1],Period:["heavy",1],Slash:["special",1]},n={KeyJ:"btn-light",KeyK:"btn-heavy",KeyL:"btn-special",KeyS:"btn-guard",KeyW:"btn-jump",Numpad1:"p2-btn-light",Numpad2:"p2-btn-heavy",Numpad3:"p2-btn-special",Numpad4:"p2-btn-light",Numpad5:"p2-btn-heavy",Numpad6:"p2-btn-special",Comma:"p2-btn-light",Period:"p2-btn-heavy",Slash:"p2-btn-special",ArrowDown:"p2-btn-guard",ArrowUp:"p2-btn-jump"};window.addEventListener("keydown",i=>{var o;if(i.target instanceof HTMLInputElement||i.target instanceof HTMLTextAreaElement)return;const r=i.code;if(["KeyA","KeyD","KeyW","KeyS","KeyJ","KeyK","KeyL","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Numpad1","Numpad2","Numpad3","Numpad4","Numpad5","Numpad6","Comma","Period","Slash"].includes(r)&&i.preventDefault(),this.pressedKeys.has(r))return;this.pressedKeys.add(r);const a=r.startsWith("Key")&&e[r]?e[r]:t[r];if(a){const[c,l]=a,d=this.players[l];d.keyboard[c]=!0,c in d.pulse&&(d.pulse[c]=!0);const h=n[r];h&&((o=document.getElementById(h))==null||o.classList.add("pressed"))}}),window.addEventListener("keyup",i=>{var o;const r=i.code;this.pressedKeys.delete(r);const a=r.startsWith("Key")&&e[r]?e[r]:t[r];if(a){const[c,l]=a;this.players[l].keyboard[c]=!1;const d=n[r];d&&((o=document.getElementById(d))==null||o.classList.remove("pressed"))}}),window.addEventListener("blur",()=>this.reset())}bindTouch(){var t,n;const e=[["btn-light",0,"light"],["btn-heavy",0,"heavy"],["btn-special",0,"special"],["btn-guard",0,"guard"],["btn-jump",0,"jump"],["p2-btn-light",1,"light"],["p2-btn-heavy",1,"heavy"],["p2-btn-special",1,"special"],["p2-btn-guard",1,"guard"],["p2-btn-jump",1,"jump"]];for(const[i,r,a]of e){const o=document.getElementById(i);if(!o)continue;this.buttons.set(o,{player:r,action:a});let c=null;o.addEventListener("pointerdown",d=>{if(d.preventDefault(),d.stopPropagation(),this.customizing){this.beginDrag(d,o);return}c=d.pointerId,this.capturePointer(o,d.pointerId);const h=this.players[r];h.touch[a]=!0,a in h.pulse&&(h.pulse[a]=!0),o.classList.add("pressed"),this.vibrate(8)});const l=d=>{this.customizing||c!==null&&d.pointerId!==c||(c=null,this.players[r].touch[a]=!1,o.classList.remove("pressed"))};o.addEventListener("pointerup",l),o.addEventListener("pointercancel",l),o.addEventListener("lostpointercapture",l)}for(const[i,r]of[["p1-stick",0],["p2-stick",1]]){const a=document.getElementById(i);if(!a)continue;const o=a.querySelector(".stick-knob"),c={el:a,knob:o,player:r,activeId:null,centerX:0,centerY:0,limit:40,axisX:0,jump:!1};this.sticks.set(a,c),a.addEventListener("pointerdown",d=>{if(d.preventDefault(),d.stopPropagation(),this.customizing){this.beginDrag(d,a);return}c.activeId=d.pointerId,this.capturePointer(a,d.pointerId);const h=a.getBoundingClientRect();c.centerX=h.left+h.width/2,c.centerY=h.top+h.height/2,c.limit=h.width*.31,this.moveStick(c,d.clientX,d.clientY)}),a.addEventListener("pointermove",d=>{c.activeId===d.pointerId&&(d.preventDefault(),this.moveStick(c,d.clientX,d.clientY))});const l=d=>{c.activeId===d.pointerId&&(c.activeId=null,c.axisX=0,c.jump=!1,c.knob.style.transform="translate(0px, 0px)",this.applyStick(c),a.classList.remove("pressed"))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l)}(t=document.getElementById("customize-done"))==null||t.addEventListener("click",()=>this.finishCustomize()),(n=document.getElementById("customize-toggle"))==null||n.addEventListener("click",()=>{this.customizing?this.finishCustomize():this.startCustomize()})}moveStick(e,t,n){let i=t-e.centerX,r=n-e.centerY;const a=Math.hypot(i,r);a>e.limit&&(i=i/a*e.limit,r=r/a*e.limit),e.knob.style.transform=`translate(${i}px, ${r}px)`,e.axisX=Nr(i/e.limit,-1,1),e.jump=r/e.limit<-.58,this.applyStick(e)}applyStick(e){const t=this.players[e.player];t.touch.axisX=e.axisX,t.touch.jump=e.jump,e.jump&&(t.pulse.jump=!0),(Math.abs(e.axisX)>.1||e.jump)&&this.vibrate(3)}beginDrag(e,t){e.preventDefault(),e.stopPropagation();const i=document.getElementById("touch-controls").getBoundingClientRect(),r=t.getBoundingClientRect();this.drag={el:t,pointerId:e.pointerId,offsetX:e.clientX-(r.left+r.width/2),offsetY:e.clientY-(r.top+r.height/2),rect:i},this.capturePointer(t,e.pointerId);const a=c=>{if(!this.drag||c.pointerId!==this.drag.pointerId)return;c.preventDefault();const l=this.drag,d=Nr((c.clientX-l.offsetX)/l.rect.width*100,2,98),h=Nr((l.rect.bottom-(c.clientY-l.offsetY))/l.rect.height*100,1,45);l.el.style.left=`${d}%`,l.el.style.bottom=`${h}%`;const u=l.el.dataset.control;u&&(this.layouts[this.layoutMode][u]={x:d,y:h})},o=c=>{var l;c.pointerId===((l=this.drag)==null?void 0:l.pointerId)&&(this.drag=null,window.removeEventListener("pointermove",a),window.removeEventListener("pointerup",o),window.removeEventListener("pointercancel",o),this.saveLayouts())};window.addEventListener("pointermove",a,{passive:!1}),window.addEventListener("pointerup",o),window.addEventListener("pointercancel",o)}startCustomize(){this.customizing=!0,document.body.classList.add("customizing"),document.body.classList.add("touch-on"),this.applyLayout(this.layoutMode),this.reset()}finishCustomize(){this.customizing&&(this.customizing=!1,document.body.classList.remove("customizing"),this.saveLayouts(),this.reset(),this.applyTouchPreference(),window.dispatchEvent(new CustomEvent("muktiverso:customize-done")))}vibrate(e){if(navigator.vibrate&&localStorage.getItem("muktiverso.haptics")!=="off")try{navigator.vibrate(e)}catch{}}}const v_=(s,e,t)=>Math.min(t,Math.max(e,s)),ja=()=>({axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1});class y_{constructor(e,t,n={}){this.fighter=e,this.opponent=t,this.level=v_(n.level??.55,0,1),this.training=!!n.training,this.hold={axisX:0,guard:!1},this.pulse=ja(),this.thinkTimer=0,this.jumpTimer=1.2,this.attackCooldown=0,this.strafeDir=Math.random()<.5?1:-1}update(e,t){const n=this.fighter,i=this.opponent,r=ja();if(!n||!i||!n.alive||n.state==="ko"||n.state==="victory"||t!=null&&t.roundPhase&&t.roundPhase!=="fight")return r;if(this.thinkTimer-=e,this.jumpTimer-=e,this.attackCooldown=Math.max(0,this.attackCooldown-e),this.thinkTimer<=0){this.decide(t);const a=.34-this.level*.18;this.thinkTimer=a+Math.random()*(.24-this.level*.1)}return r.axisX=this.hold.axisX,r.guard=this.hold.guard,r.jump=this.pulse.jump,r.light=this.pulse.light,r.heavy=this.pulse.heavy,r.special=this.pulse.special,this.pulse=ja(),r}decide(e){const t=this.fighter,n=this.opponent,i=n.position.x-t.position.x,r=Math.abs(i),a=i>=0?1:-1,o=this.training?.2:this.level;this.hold.axisX=0,this.hold.guard=!1;const c=this.findIncomingProjectile(e),l=n.state==="attack"&&r<2.8;if(c||l){const u=this.training?.4:.18+o*.58;if(Math.random()<u){this.hold.guard=!0;return}if(c&&Math.random()<.4+o*.2){this.pulse.jump=!0,this.hold.axisX=a;return}}if(this.training){r>2.3?this.hold.axisX=a:Math.random()<.2&&(Math.random()<.55?this.pulse.light=!0:this.hold.guard=!0);return}if(r>3.6&&t.meterReady&&t.data.specialType==="projectile"&&Math.random()<.3+o*.3){this.pulse.special=!0;return}if(r>2.05){this.hold.axisX=a,this.jumpTimer<=0&&Math.random()<.07+o*.08&&r>3.2&&(this.pulse.jump=!0,this.hold.axisX=a,this.jumpTimer=1.6+Math.random()*1.8);return}if(r<.68&&Math.random()<.35){this.hold.axisX=-a;return}if(this.attackCooldown>0){this.hold.axisX=Math.random()<.55?this.strafeDir*.4:0;return}const d=Math.random(),h=.42+o*.4;d<h*.55?(this.pulse.light=!0,this.attackCooldown=.18):d<h*.82?(this.pulse.heavy=!0,this.attackCooldown=.4):d<h&&t.meterReady?(this.pulse.special=!0,this.attackCooldown=.55):d<h+.12?this.hold.guard=!0:d<h+.24?this.hold.axisX=-a:this.hold.axisX=a*.4}findIncomingProjectile(e){var n;if(!((n=e==null?void 0:e.projectiles)!=null&&n.length))return null;const t=this.fighter;for(const i of e.projectiles){if(!i||i.dead||i.owner===t)continue;const r=(i.position.x-t.position.x)*i.direction<0,a=Math.abs(i.position.x-t.position.x);if(r&&a<4.2&&i.position.y<2.2)return i}return null}}const jl="muktiverso.sound";class b_{constructor(){this.enabled=localStorage.getItem(jl)!=="off",this.ctx=null,this.master=null,this.noiseBuffer=null,this.lastPlayed=new Map}ensure(){if(!this.enabled)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return this.enabled=!1,null;try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination),this.noiseBuffer=this.makeNoise()}catch{return this.enabled=!1,null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}makeNoise(){const e=this.ctx,t=Math.floor(e.sampleRate*1.2),n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<t;r++)i[r]=Math.random()*2-1;return n}setEnabled(e){var t;this.enabled=!!e,localStorage.setItem(jl,this.enabled?"on":"off"),!this.enabled&&this.ctx?(t=this.master)==null||t.gain.setTargetAtTime(0,this.ctx.currentTime,.02):this.enabled&&(this.ensure(),this.ctx&&this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(.5,this.ctx.currentTime,.02)))}toggle(){return this.setEnabled(!this.enabled),this.enabled&&this.play("ui"),this.enabled}play(e,t={}){if(!this.enabled)return;const n=this.ensure();if(!n)return;const i=n.currentTime,r=this.lastPlayed.get(e)||0,a=t.minGap??.03;if(i-r<a)return;this.lastPlayed.set(e,i);const o=t.volume??1;switch(e){case"ui":this.tone({freq:620,endFreq:800,type:"square",dur:.055,gain:.05*o});break;case"hover":this.tone({freq:420,endFreq:520,type:"sine",dur:.04,gain:.025*o});break;case"select":this.tone({freq:330,endFreq:520,type:"triangle",dur:.12,gain:.08*o}),this.tone({freq:660,endFreq:880,type:"sine",dur:.14,gain:.05*o,delay:.06});break;case"back":this.tone({freq:420,endFreq:220,type:"triangle",dur:.13,gain:.06*o});break;case"jump":this.tone({freq:240,endFreq:540,type:"sine",dur:.12,gain:.05*o});break;case"land":this.noise({dur:.09,gain:.08*o,filter:"lowpass",freq:420});break;case"whooshLight":this.noise({dur:.1,gain:.1*o,filter:"bandpass",freq:1500,endFreq:3400,q:1.1});break;case"whooshHeavy":this.noise({dur:.19,gain:.14*o,filter:"bandpass",freq:700,endFreq:1900,q:.9}),this.tone({freq:120,endFreq:70,type:"sine",dur:.16,gain:.06*o});break;case"whooshSpecial":this.noise({dur:.28,gain:.13*o,filter:"bandpass",freq:500,endFreq:4200,q:1.4}),this.tone({freq:180,endFreq:720,type:"sawtooth",dur:.3,gain:.045*o});break;case"hitLight":this.tone({freq:160,endFreq:95,type:"sine",dur:.1,gain:.16*o}),this.noise({dur:.07,gain:.13*o,filter:"bandpass",freq:1900,q:.7});break;case"hitHeavy":this.tone({freq:120,endFreq:48,type:"sine",dur:.24,gain:.26*o}),this.noise({dur:.14,gain:.2*o,filter:"lowpass",freq:900});break;case"hitSpecial":this.tone({freq:90,endFreq:38,type:"sine",dur:.5,gain:.3*o}),this.noise({dur:.3,gain:.2*o,filter:"lowpass",freq:1400}),this.tone({freq:700,endFreq:180,type:"sawtooth",dur:.28,gain:.06*o});break;case"guard":this.tone({freq:320,endFreq:260,type:"triangle",dur:.09,gain:.11*o}),this.noise({dur:.06,gain:.1*o,filter:"highpass",freq:2600});break;case"guardBreak":this.tone({freq:440,endFreq:90,type:"sawtooth",dur:.36,gain:.15*o}),this.noise({dur:.3,gain:.2*o,filter:"bandpass",freq:1200,endFreq:400,q:.6});break;case"deny":this.tone({freq:210,endFreq:165,type:"square",dur:.09,gain:.07*o}),this.tone({freq:150,endFreq:120,type:"square",dur:.1,gain:.06*o,delay:.09});break;case"projectile":this.tone({freq:420,endFreq:1200,type:"sawtooth",dur:.22,gain:.07*o}),this.noise({dur:.18,gain:.08*o,filter:"bandpass",freq:2200,endFreq:800,q:1.6});break;case"clash":this.tone({freq:900,endFreq:240,type:"square",dur:.18,gain:.12*o}),this.noise({dur:.14,gain:.15*o,filter:"highpass",freq:1800});break;case"round":this.tone({freq:196,endFreq:196,type:"triangle",dur:.5,gain:.11*o}),this.tone({freq:392,endFreq:392,type:"sine",dur:.7,gain:.06*o,delay:.04}),this.noise({dur:.35,gain:.05*o,filter:"lowpass",freq:500});break;case"fight":this.tone({freq:110,endFreq:82,type:"sawtooth",dur:.45,gain:.14*o}),this.tone({freq:330,endFreq:440,type:"square",dur:.22,gain:.08*o}),this.noise({dur:.22,gain:.12*o,filter:"lowpass",freq:1600});break;case"ko":this.tone({freq:170,endFreq:34,type:"sawtooth",dur:.85,gain:.24*o}),this.tone({freq:85,endFreq:28,type:"sine",dur:1.1,gain:.22*o}),this.noise({dur:.7,gain:.18*o,filter:"lowpass",freq:700});break;case"victory":{[392,523,659,784].forEach((l,d)=>{this.tone({freq:l,endFreq:l,type:"triangle",dur:.28,gain:.07*o,delay:d*.12})});break}case"defeat":this.tone({freq:240,endFreq:196,type:"triangle",dur:.5,gain:.08*o}),this.tone({freq:196,endFreq:130,type:"sine",dur:.7,gain:.08*o,delay:.3});break}}tone({freq:e,endFreq:t,type:n="sine",dur:i=.15,gain:r=.1,delay:a=0,attack:o=.006}){const c=this.ctx;if(!c||!this.master)return;const l=c.currentTime+a,d=c.createOscillator(),h=c.createGain();d.type=n,d.frequency.setValueAtTime(Math.max(20,e),l),t&&t!==e&&d.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+i),d.connect(h),h.connect(this.master),d.start(l),d.stop(l+i+.03),d.onended=()=>{d.disconnect(),h.disconnect()}}noise({dur:e=.12,gain:t=.1,filter:n="lowpass",freq:i=1e3,endFreq:r=null,q:a=1,delay:o=0}){const c=this.ctx;if(!c||!this.master||!this.noiseBuffer)return;const l=c.currentTime+o,d=c.createBufferSource();d.buffer=this.noiseBuffer;const h=c.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(Math.max(40,i),l),r&&h.frequency.exponentialRampToValueAtTime(Math.max(40,r),l+e),h.Q.value=a;const u=c.createGain();u.gain.setValueAtTime(Math.max(2e-4,t),l),u.gain.exponentialRampToValueAtTime(1e-4,l+e),d.connect(h),h.connect(u),u.connect(this.master),d.start(l),d.stop(l+e+.02),d.onended=()=>{d.disconnect(),h.disconnect(),u.disconnect()}}}const Q=(s,e=document)=>e.querySelector(s),rn=(s,e=document)=>[...e.querySelectorAll(s)],Qi=(s,e,t)=>Math.min(t,Math.max(e,s)),Ur=s=>`#${s.toString(16).padStart(6,"0")}`,M_=(s,e)=>{const t=s>>16&255,n=s>>8&255,i=s&255;return`rgba(${t}, ${n}, ${i}, ${e})`},Si=s=>String(s).padStart(2,"0"),S_=s=>{const e=[...s];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},T_=s=>{if(!Number.isFinite(s))return"∞";const e=Math.max(0,Math.round(s));return`${Si(Math.floor(e/60))}:${Si(e%60)}`},Us=Object.freeze({axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1}),Kl={arcade:"ARCADE",versus:"LOCAL VERSUS",training:"TRAINING"},Yl=s=>Qi(s,-6.68,6.68);class E_{constructor(){this.canvas=Q("#game-canvas");try{this.renderer=new Zx({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(n){this.showFatal(n);return}this.renderer.outputColorSpace=rt,this.renderer.toneMapping=Jl,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ka,this.scene=new Tu,this.scene.background=new Ce(329485),this.camera=new zt(42,16/9,.1,120),this.camera.position.set(1.4,2.1,6.4),this.camLook=new N(.8,1.15,0),this.camera.lookAt(this.camLook),this.cameraMode="showcase",this._desiredPos=new N,this._desiredLook=new N,this._shakeOffset=new N,this._lookFinal=new N,this.audio=new b_,this.input=new __,this.effects=new x_(this.scene),this.settings={sound:localStorage.getItem("muktiverso.sound")!=="off",haptics:localStorage.getItem("muktiverso.haptics")!=="off",quality:localStorage.getItem("muktiverso.quality")||"auto",touch:localStorage.getItem("muktiverso.touch.v2")||"auto"},this.audio.enabled=this.settings.sound,this.mode="arcade",this.phase="loading",this.picks=["chunli","cj"],this.activePicker=0,this.selectedArena=on[0].id,this.arcade={order:[],index:0,playerId:null},this.arena=null,this.arenaId=null,this.showcaseModels=[],this.showcaseKey=null,this.showcaseCenter={x:0,z:0},this.fighters=[],this.projectiles=[],this.aiControllers=[null,null],this.trainAI=!0,this.round=1,this.roundWins=[0,0],this.roundPhase="idle",this.roundTime=60,this.matchTime=0,this.phaseTimer=0,this.hitStop=0,this.paused=!1,this.ghostHealth=[1,1],this.shakeMag=0,this.announceTimer=null,this.flashTimer=null,this.resultHandlers=null,this.customizeReturn=null,this.lastTime=performance.now()/1e3,this.elapsed=0,this.frameCount=0,this.dom={hud:Q("#hud"),announcement:Q("#announcement"),annKicker:Q("#ann-kicker"),annMain:Q("#ann-main"),annSub:Q("#ann-sub"),timer:Q("#timer"),roundCaption:Q("#round-caption"),flash:Q("#screen-fx"),results:Q("#results-screen"),pause:Q("#pause-screen"),settings:Q("#settings-screen"),howto:Q("#howto-screen"),trainingChip:Q("#training-chip"),dummyLabel:Q("#dummy-mode-label"),pauseTip:Q(".pause-tip")},this.bindUI(),this.buildFighterGrid(),this.buildArenaGrid(),this.syncSettingsUI(),this.applyQuality(),this.onResize(),this.mountArena("neon"),this.setupShowcase([this.picks[0]],"title"),document.body.classList.add("menu-state"),document.body.classList.remove("in-fight"),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),120)),window.addEventListener("visibilitychange",()=>{document.hidden&&this.phase==="fight"&&!this.paused&&this.pause()}),window.addEventListener("blur",()=>{this.phase==="fight"&&!this.paused&&this.pause()}),window.addEventListener("muktiverso:customize-done",()=>this.onCustomizeDone()),window.addEventListener("error",n=>{console.error("[MUKTIVERSO]",n.error||n.message)}),window.__MUKTIVERSO__=this,this.lastTime=performance.now()/1e3,this.frame=this.frame.bind(this),requestAnimationFrame(this.frame);const e=new Promise(n=>setTimeout(n,850)),t=new Promise(n=>setTimeout(n,2e4));Promise.all([Promise.race([zh(),t]),e]).then(()=>this.finishLoading())}showFatal(e){console.error(e);const t=Q(".loader-copy"),n=Q("#loading-screen");t&&(t.textContent="WEBGL COULD NOT START · TRY A DIFFERENT BROWSER"),n&&n.classList.add("is-active")}finishLoading(){!this.renderer||this.phase!=="loading"||(this.phase="title",this.activateScreen("title-screen"),window.__MUKTI_READY__=!0)}bindUI(){var e,t,n,i,r,a,o,c,l,d,h,u,f,x,g,m,p,S,v;rn(".menu-btn[data-mode]").forEach(b=>{b.addEventListener("click",()=>this.startMode(b.dataset.mode))}),rn("[data-open]").forEach(b=>{b.addEventListener("click",()=>{this.audio.ensure(),this.audio.play("ui"),this.openOverlay(b.dataset.open==="howto"?"howto-screen":"settings-screen")})}),(e=Q("#select-screen [data-back]"))==null||e.addEventListener("click",()=>this.backFromSelect()),(t=Q("#arena-screen [data-back]"))==null||t.addEventListener("click",()=>this.backFromArena()),document.addEventListener("pointerover",b=>{var A,E;(E=(A=b.target).closest)!=null&&E.call(A,"button")&&this.audio.play("hover")}),document.addEventListener("pointerdown",()=>this.audio.ensure(),{passive:!0}),(n=Q("#title-sound"))==null||n.addEventListener("click",()=>this.setSound(!this.settings.sound)),(i=Q("#set-sound"))==null||i.addEventListener("click",()=>this.setSound(!this.settings.sound)),(r=Q("#set-haptics"))==null||r.addEventListener("click",()=>this.setHaptics(!this.settings.haptics)),rn("#set-quality button").forEach(b=>{b.addEventListener("click",()=>{this.settings.quality=b.dataset.q,localStorage.setItem("muktiverso.quality",this.settings.quality),this.audio.play("ui"),this.applyQuality(),this.syncSettingsUI()})}),rn("#set-touch button").forEach(b=>{b.addEventListener("click",()=>{this.settings.touch=b.dataset.t,this.input.setTouchPreference(this.settings.touch),this.audio.play("ui"),this.syncSettingsUI()})}),rn("[data-close-settings]").forEach(b=>{b.addEventListener("click",()=>{this.audio.play("back"),this.closeOverlay("settings-screen")})}),rn("[data-close-howto]").forEach(b=>{b.addEventListener("click",()=>{this.audio.play("back"),this.closeOverlay("howto-screen")})}),(a=Q("#settings-customize"))==null||a.addEventListener("click",()=>{this.audio.play("ui"),this.closeOverlay("settings-screen"),this.customizeReturn="settings",this.input.startCustomize()}),(o=Q("#reset-controls"))==null||o.addEventListener("click",()=>{this.input.resetLayouts(),this.audio.play("select")}),(c=Q("#select-continue"))==null||c.addEventListener("click",()=>this.confirmSelection()),(l=Q("#arena-random"))==null||l.addEventListener("click",()=>{const b=on[Math.floor(Math.random()*on.length)];this.selectArena(b.id)}),(d=Q("#arena-fight"))==null||d.addEventListener("click",()=>{this.audio.play("select"),this.startMatch()}),(h=Q("#pause-trigger"))==null||h.addEventListener("click",()=>this.pause()),(u=Q("#resume-btn"))==null||u.addEventListener("click",()=>this.resume()),(f=Q("#rematch-btn"))==null||f.addEventListener("click",()=>{this.closeOverlay("pause-screen"),this.paused=!1,this.startMatch()}),(x=Q("#controls-btn"))==null||x.addEventListener("click",()=>{this.audio.play("ui"),this.closeOverlay("pause-screen"),this.customizeReturn="pause",this.input.startCustomize()}),(g=Q("#quit-btn"))==null||g.addEventListener("click",()=>{this.audio.play("back"),this.goTitle()}),(m=Q("#result-primary"))==null||m.addEventListener("click",()=>{var b,A;return(A=(b=this.resultHandlers)==null?void 0:b.primary)==null?void 0:A.call(b)}),(p=Q("#result-secondary"))==null||p.addEventListener("click",()=>{var b,A;return(A=(b=this.resultHandlers)==null?void 0:b.secondary)==null?void 0:A.call(b)}),(S=Q("#result-menu"))==null||S.addEventListener("click",()=>{var b,A;return(A=(b=this.resultHandlers)==null?void 0:b.menu)==null?void 0:A.call(b)}),(v=this.dom.trainingChip)==null||v.addEventListener("pointerdown",b=>{b.preventDefault(),b.stopPropagation(),!(this.mode!=="training"||this.phase!=="fight")&&(this.trainAI=!this.trainAI,this.audio.play("ui"),this.dom.dummyLabel&&(this.dom.dummyLabel.textContent=this.trainAI?"AI ACTIVE":"AI OFF"),this.trainAI&&this.vibrate(10))}),this.dom.trainingChip&&(this.dom.trainingChip.style.pointerEvents="auto",this.dom.trainingChip.style.cursor="pointer"),document.addEventListener("keydown",b=>{var A;(b.code==="Escape"||b.code==="KeyP")&&(this.phase==="fight"?(b.preventDefault(),this.paused?this.resume():this.pause()):b.code==="Escape"&&(this.closeOverlay("settings-screen"),this.closeOverlay("howto-screen"),this.closeOverlay("pause-screen"))),b.code==="Enter"&&this.phase==="select"&&((A=Q("#select-continue"))!=null&&A.disabled||this.confirmSelection())})}setSound(e){this.settings.sound=!!e,this.audio.setEnabled(this.settings.sound),this.syncSettingsUI(),this.settings.sound&&this.audio.play("select")}setHaptics(e){this.settings.haptics=!!e,localStorage.setItem("muktiverso.haptics",this.settings.haptics?"on":"off"),this.syncSettingsUI(),this.settings.haptics&&this.vibrate(14),this.audio.play("ui")}syncSettingsUI(){var t,n,i;(t=Q("#set-sound"))==null||t.classList.toggle("on",this.settings.sound),(n=Q("#set-haptics"))==null||n.classList.toggle("on",this.settings.haptics),(i=Q("#title-sound"))==null||i.classList.toggle("off",!this.settings.sound);const e=Q("#sound-label");e&&(e.textContent=this.settings.sound?"SOUND ON":"SOUND OFF"),rn("#set-quality button").forEach(r=>{r.classList.toggle("active",r.dataset.q===this.settings.quality)}),rn("#set-touch button").forEach(r=>{r.classList.toggle("active",r.dataset.t===this.settings.touch)})}applyQuality(){const e=this.settings.quality,t=window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,n=e==="auto"?t||window.innerWidth<980?"medium":"high":e;this.effectiveQuality=n;const i=n==="low"?1:n==="medium"?1.5:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),this.renderer.shadowMap.enabled=n!=="low",this.renderer.shadowMap.type=Ka,this.onResize()}onResize(){if(!this.renderer)return;const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%"}vibrate(e){if(this.settings.haptics&&navigator.vibrate)try{navigator.vibrate(e)}catch{}}buildFighterGrid(){const e=Q("#fighter-grid");e&&(e.innerHTML="",an.forEach((t,n)=>{const i=document.createElement("button");i.type="button",i.className="fighter-card",i.dataset.id=t.id,i.setAttribute("role","listitem"),i.style.setProperty("--card-accent",Ur(t.palette.primary)),i.style.setProperty("--card-glow",M_(t.palette.aura,.4));const r=[0,1,2,3,4].map(a=>`<i class="${a<Math.round(t.stats.power/2)?"hi":""}"></i>`).join("");i.innerHTML=`
        <div class="card-top">
          <span class="card-index">${Si(n+1)}</span>
          <span class="card-emblem">${t.emblem}</span>
        </div>
        <div class="card-name">${t.name}</div>
        <div class="card-title">${t.title}</div>
        <span class="card-style">${t.style}</span>
        <div class="card-stats">${r}</div>
      `,i.addEventListener("click",()=>this.selectFighter(t.id)),e.appendChild(i)}),e.classList.toggle("duo",an.length===2))}buildArenaGrid(){var t;const e=Q("#arena-grid");e&&(e.innerHTML="",on.forEach((n,i)=>{const r=document.createElement("button");r.type="button",r.className="arena-card",r.dataset.id=n.id,r.style.setProperty("--sky",n.colors.sky),r.style.setProperty("--sun",n.colors.sun),r.style.setProperty("--arena-accent",n.colors.accent),r.innerHTML=`
        <span class="arena-sky"></span>
        <span class="arena-scenery">
          <span class="sun"></span>
          <span class="horizon"></span>
          <span class="silhouette a"></span>
          <span class="silhouette b"></span>
          <span class="silhouette c"></span>
          <span class="silhouette d"></span>
        </span>
        <span class="arena-index">${Si(i+1)}</span>
        <span class="arena-info">
          <span class="arena-tag">${n.tagline}</span>
          <h3>${n.name}</h3>
          <span class="arena-loc">${n.location}</span>
        </span>
      `,r.addEventListener("click",()=>this.selectArena(n.id)),e.appendChild(r)}),e.classList.toggle("single",on.length===1),(t=Q("#arena-random"))==null||t.classList.toggle("hidden",on.length<2))}updateFighterDetail(e){const t=an.findIndex(i=>i.id===e.id);Q("#detail-watermark").textContent=Si(t+1),Q("#detail-role").textContent=e.role,Q("#detail-number").textContent=`${Si(t+1)} / ${Si(an.length)}`,Q("#detail-name").textContent=e.name,Q("#detail-title").textContent=e.title,Q("#detail-bio").textContent=e.bio,Q("#detail-style").textContent=e.style,Q("#detail-special").textContent=e.moves.special.spell||e.moves.special.label,Q("#detail-ability").textContent=e.ability;const n={power:"POWER",speed:"SPEED",defense:"DEF",health:"HEALTH",jump:"JUMP"};Q("#detail-stats").innerHTML=Object.entries(n).map(([i,r])=>{const a=e.stats[i]||0,o=Array.from({length:10},(c,l)=>`<i class="${l<a?"on":""}"></i>`).join("");return`<div class="stat-item"><span>${r}</span><div class="stat-track">${o}</div></div>`}).join("")}renderPicks(){var o,c;const e=((o=Qt[this.picks[0]])==null?void 0:o.name)||"—",t=((c=Qt[this.picks[1]])==null?void 0:c.name)||"—",n=this.mode==="versus";Q("#pick-p1-name").textContent=e,Q("#pick-p2-name").textContent=this.activePicker===1?t:n&&this.activePicker===1?"SELECTING…":"—",Q("#pick-p1").classList.toggle("active",this.activePicker===0),Q("#pick-p2").classList.toggle("active",this.activePicker===1);const i=Q("#select-hint");i&&(i.textContent=this.activePicker===0?n?"Player 1 — choose your fighter":"Pick your fighter":"Player 2 — choose your fighter");const r=Q("#select-mode-badge");r&&(r.textContent=Kl[this.mode]||"ARCADE");const a=Q("#select-continue");a&&(a.innerHTML=n&&this.activePicker===0?"LOCK P1 →":"CONFIRM →")}highlightSelectedCard(e){rn("#fighter-grid .fighter-card").forEach(t=>{t.classList.toggle("selected",t.dataset.id===e)})}startMode(e){this.audio.ensure(),this.audio.play("select"),this.mode=e,e==="arcade"&&(this.arcade={order:[],index:0,playerId:null}),this.openSelect(e)}openSelect(e=this.mode,t={}){var n;this.mode=e,this.phase="select",this.paused=!1,this.activePicker=0,!t.preserve&&e==="arcade"&&(this.arcade={order:[],index:0,playerId:null}),t.preserve||(this.picks[1]=((n=an.find(i=>i.id!==this.picks[0]))==null?void 0:n.id)||"cj"),this.activateScreen("select-screen"),this.closeAllOverlays(),this.dom.hud.classList.remove("is-active"),this.dom.trainingChip.classList.remove("show"),document.body.classList.add("menu-state"),document.body.classList.remove("in-fight"),this.input.setLayoutMode("solo",!1),this.highlightSelectedCard(this.picks[this.activePicker]),this.updateFighterDetail(Qt[this.picks[this.activePicker]]),this.renderPicks(),Q("#select-continue").disabled=!1,this.setupShowcase([this.picks[this.activePicker]],"select")}selectFighter(e){const t=Qt[e];if(!t)return;this.picks[this.activePicker]=e,this.highlightSelectedCard(e),this.updateFighterDetail(t),this.renderPicks();const n=Q("#select-continue");n&&(n.disabled=!1),this.audio.play("select"),this.setupShowcase([e],"select")}confirmSelection(){if(this.mode==="versus"&&this.activePicker===0){this.activePicker=1,this.highlightSelectedCard(this.picks[1]),this.updateFighterDetail(Qt[this.picks[1]]),this.renderPicks(),this.audio.play("select"),this.setupShowcase([this.picks[1]],"select");return}this.finalizeSelection()}finalizeSelection(){if(this.mode==="arcade")(!this.arcade.order.length||this.arcade.playerId!==this.picks[0])&&(this.arcade.playerId=this.picks[0],this.arcade.order=S_(an.filter(e=>e.id!==this.picks[0]).map(e=>e.id)),this.arcade.index=0),this.picks[1]=this.arcade.order[this.arcade.index];else if(this.mode==="training"){const e=an.filter(t=>t.id!==this.picks[0]);this.picks[1]=e[Math.floor(Math.random()*e.length)].id}else this.picks[1]===this.picks[0]&&(this.picks[1]=this.picks[0]);this.audio.play("select"),this.openArenaSelect()}backFromSelect(){if(this.mode==="versus"&&this.activePicker===1){this.activePicker=0,this.highlightSelectedCard(this.picks[0]),this.updateFighterDetail(Qt[this.picks[0]]),this.renderPicks(),this.setupShowcase([this.picks[0]],"select"),this.audio.play("back");return}this.audio.play("back"),this.goTitle()}openArenaSelect(){this.phase="arena",this.paused=!1,this.activateScreen("arena-screen"),this.closeAllOverlays(),this.dom.hud.classList.remove("is-active"),this.dom.trainingChip.classList.remove("show"),document.body.classList.add("menu-state"),document.body.classList.remove("in-fight"),this.input.setLayoutMode("solo",!1),Q("#arena-mode-badge").textContent=Kl[this.mode]||"ARCADE",this.updateArenaDetail(),this.showArenaPreview()}backFromArena(){this.audio.play("back"),this.openSelect(this.mode,{preserve:!0})}selectArena(e){Ga[e]&&(this.selectedArena=e,this.audio.play("select"),this.updateArenaDetail(),this.showArenaPreview())}updateArenaDetail(){const e=Ga[this.selectedArena]||on[0];Q("#arena-tag").textContent=e.tagline,Q("#arena-name").textContent=e.name,Q("#arena-desc").textContent=e.desc,Q("#arena-time").textContent=e.time,Q("#arena-crowd").textContent=e.crowd,Q("#arena-hazard").textContent=e.hazard,rn("#arena-grid .arena-card").forEach(i=>{i.classList.toggle("selected",i.dataset.id===e.id)});const t=Qt[this.picks[0]],n=Qt[this.picks[1]];Q("#versus-preview").innerHTML=`
      <span class="vs-name">${(t==null?void 0:t.name)||"—"}</span>
      <span class="vs-mark">VS</span>
      <span class="vs-name">${(n==null?void 0:n.name)||"—"}</span>
    `}activateScreen(e){rn(".screen").forEach(t=>{t.classList.toggle("is-active",t.id===e&&!t.classList.contains("overlay-screen"))})}openOverlay(e){const t=document.getElementById(e);t&&t.classList.add("is-active")}closeOverlay(e){var t;(t=document.getElementById(e))==null||t.classList.remove("is-active")}closeAllOverlays(){rn(".overlay-screen").forEach(e=>e.classList.remove("is-active"))}goTitle(){this.phase="title",this.paused=!1,this.clearFight(),this.clearShowcase(),this.closeAllOverlays(),this.dom.hud.classList.remove("is-active"),this.dom.trainingChip.classList.remove("show"),this.dom.timer.classList.remove("warning"),document.body.classList.add("menu-state"),document.body.classList.remove("in-fight"),this.input.setLayoutMode("solo",!1),this.roundPhase="idle",this.roundWins=[0,0],this.cameraMode="showcase",this.activateScreen("title-screen"),this.mountArena("neon"),this.setupShowcase([this.picks[0]||"chunli"],"title")}mountArena(e){const t=Ga[e]||on[0];this.arenaId===t.id&&this.arena||(this.disposeArena(),this.arena=new fg(this.scene,t,this.effectiveQuality==="low"?"low":"high"),this.arenaId=t.id,this.scene.background=new Ce(t.theme.sky))}disposeArena(){this.arena&&(this.arena.dispose(),this.arena=null,this.arenaId=null)}clearShowcase(){for(const e of this.showcaseModels)e.model.dispose();this.showcaseModels=[],this.showcaseKey=null}setupShowcase(e,t="select"){const n=e.map(a=>Qt[a]).filter(Boolean);if(!n.length)return;const i=`${t}:${n.map(a=>a.id).join(",")}`;if(this.showcaseKey===i)return;this.clearShowcase(),this.mountArena("neon"),this.showcaseCenter={x:t==="title"?2:.45,z:-.35};const r=2.15;n.forEach((a,o)=>{const c=new Gr(a),l=n.length>1?o===0?-r:r:0;c.root.position.set(this.showcaseCenter.x+l,0,this.showcaseCenter.z),n.length>1?c.face(o===0?1:-1):c.root.rotation.y=t==="title"?-.24:-.16,this.scene.add(c.root),this.showcaseModels.push({model:c,phase:Math.random()*Math.PI*2})}),this.showcaseKey=i,this.cameraMode="showcase"}showArenaPreview(){const e=Qt[this.picks[0]],t=Qt[this.picks[1]],n=`arena:${this.selectedArena}:${e==null?void 0:e.id}:${t==null?void 0:t.id}`;if(this.showcaseKey===n)return;this.clearShowcase(),this.mountArena(this.selectedArena);const i=new Gr(e||an[0]);i.root.position.set(-2.15,0,-.2),i.face(1),this.scene.add(i.root);const r=new Gr(t||an[1]);r.root.position.set(2.15,0,-.2),r.face(-1),this.scene.add(r.root),this.showcaseModels.push({model:i,phase:0},{model:r,phase:Math.PI}),this.showcaseKey=n,this.cameraMode="stage"}updateShowcase(e){for(const t of this.showcaseModels)t.model.update(e,{state:"idle",stateTime:this.elapsed+t.phase,move:null,speed:0,vy:0,grounded:!0})}startMatch(){if(!this.renderer)return;this.audio.ensure(),this.audio.play("select"),this.clearFight(),this.clearShowcase(),this.closeAllOverlays(),this.mountArena(this.selectedArena);const e=Qt[this.picks[0]]||an[0],t=Qt[this.picks[1]]||an[1],n=this.mode==="training",i=this.mode==="versus";if(this.fighters=[new Wl(this.scene,e,{side:"left",index:0,training:n}),new Wl(this.scene,t,{side:"right",index:1,isAI:!i,training:n})],this.fighters[0].resetMatch(-3.15,1),this.fighters[1].resetMatch(3.15,-1),this.roundWins=[0,0],this.ghostHealth=[1,1],this.hitStop=0,this.shakeMag=0,this.matchTime=0,this.trainAI=!0,this.projectiles=[],this.aiControllers=[null,null],!i){const r=n?.2:Qi(.42+this.arcade.index*.12,.42,.95);this.aiControllers[1]=new y_(this.fighters[1],this.fighters[0],{level:r,training:n})}this.phase="fight",this.paused=!1,this.cameraMode="fight",this.activateScreen(null),this.dom.hud.classList.add("is-active"),document.body.classList.remove("menu-state"),document.body.classList.add("in-fight"),this.input.setLayoutMode(i?"local":"solo",i),this.input.reset(),this.prepareHud(),this.startRound(1)}prepareHud(){const e=this.mode==="training",t=(n,i)=>{const a=this.fighters[n].data;Q(`#${i}-name`).textContent=a.name,Q(`#${i}-style`).textContent=a.style;const o=Q(`#${i}-portrait`);if(o){o.style.setProperty("--portrait-a",Ur(a.palette.primary)),o.style.setProperty("--portrait-b",Ur(a.palette.primaryDark));const c=o.querySelector("span");c&&(c.textContent=a.short)}};t(0,"p1"),t(1,"p2"),this.dom.trainingChip.classList.toggle("show",e),this.dom.dummyLabel&&(this.dom.dummyLabel.textContent="AI ACTIVE"),this.updatePips()}startRound(e){if(!this.fighters.length)return;const t=this.mode==="training";this.round=e,this.phase="fight",this.roundPhase="intro",this.phaseTimer=0,this.hitStop=0,this.roundTime=t?1/0:60,this.paused=!1,this.cameraMode="fight",this.clearProjectiles(),this.effects.clear(),this.ghostHealth=[1,1],this.fighters.forEach((n,i)=>{n.resetForRound(i===0?-3.15:3.15,i===0?1:-1,t?100:25),n.roundsWon=this.roundWins[i]}),this.dom.hud.classList.add("is-active"),document.body.classList.remove("menu-state"),document.body.classList.add("in-fight"),this.input.setLayoutMode(this.mode==="versus"?"local":"solo",this.mode==="versus"),this.input.reset(),this.dom.timer.classList.remove("warning"),this.dom.roundCaption.textContent=t?"TRAINING":`ROUND ${e}`,this.updatePips(),this.updateHud(!0),this.showAnnouncement(t?"TRAINING":`ROUND ${e}`,t?"BEGIN":"GET READY",t?"TAP THE BOTTOM BADGE TO TOGGLE THE DUMMY":"",1),this.audio.play("round")}clearProjectiles(){for(const e of this.projectiles)e.destroy(!1);this.projectiles=[]}clearFight(){var e;this.clearProjectiles();for(const t of this.fighters)t.dispose();this.fighters=[],this.aiControllers=[null,null],this.effects.clear(),this.roundPhase="idle",this.hitStop=0,this.shakeMag=0,(e=this.dom.timer)==null||e.classList.remove("warning")}updatePips(){["p1","p2"].forEach((e,t)=>{const n=Q(`#${e}-rounds`);n&&[...n.children].forEach((i,r)=>{i.classList.toggle("won",r<this.roundWins[t])})})}showAnnouncement(e,t,n,i=1){this.dom.announcement&&(this.dom.annKicker.textContent=e||"",this.dom.annMain.textContent=t||"",this.dom.annSub.textContent=n||"",this.dom.announcement.classList.add("show"),this.announceTimer&&clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{this.dom.announcement.classList.remove("show")},Math.max(180,i*1e3)))}updateFight(e){if(this.roundPhase==="intro"){this.phaseTimer+=e,this.updateFighters(e,!1),this.phaseTimer>=1&&(this.roundPhase="fight",this.phaseTimer=0,this.fighters.forEach(t=>t.beginRound()),this.showAnnouncement(this.mode==="training"?"TRAINING":`ROUND ${this.round}`,"FIGHT","",.65),this.audio.play("fight")),this.updateHud();return}if(this.roundPhase==="fight"){this.matchTime+=e,this.mode!=="training"&&(this.roundTime=Math.max(0,this.roundTime-e)),this.hitStop>0?this.hitStop-=e:(this.updateFighters(e,!0),this.updateProjectiles(e)),this.checkRoundEnd(),this.updateHud();return}this.roundPhase==="end"&&(this.phaseTimer+=e,this.updateFighters(e,!1),this.updateHud(),this.phaseTimer>=2.05&&this.resolveRoundEnd())}updateFighters(e,t){var r;if(this.fighters.length<2)return;let n=Us,i=Us;if(t&&(n=this.input.getInput(0),this.mode==="versus"?i=this.input.getInput(1):(this.mode!=="training"||this.trainAI)&&(i=((r=this.aiControllers[1])==null?void 0:r.update(e,this))||Us)),this.fighters[0].update(e,this.fighters[1],n,this,t),this.fighters[1].update(e,this.fighters[0],i,this,t),this.mode==="training")for(const a of this.fighters)a.updateTraining(e);this.resolveOverlap()}resolveOverlap(){const[e,t]=this.fighters;if(!e||!t||Math.abs(e.position.y-t.position.y)>1.45)return;const n=.84,i=t.position.x-e.position.x;if(Math.abs(i)>=n)return;const r=i===0?e.facing>=0?1:-1:Math.sign(i),a=(n-Math.abs(i))/2;e.position.x=Yl(e.position.x-r*a),t.position.x=Yl(t.position.x+r*a),e.model.root.position.x=e.position.x,t.model.root.position.x=t.position.x}checkRoundEnd(){this.mode!=="training"&&(this.fighters.length<2||(this.fighters.some(e=>e.health<=0)?this.finishRound("KO"):this.roundTime<=0&&this.finishRound("TIME")))}finishRound(e){if(this.roundPhase!=="fight")return;const[t,n]=this.fighters;if(!t||!n)return;let i=null;if(t.health<=0&&n.health<=0)i=null;else if(t.health<=0)i=1;else if(n.health<=0)i=0;else{const a=t.health/t.maxHealth,o=n.health/n.maxHealth;i=Math.abs(a-o)<1e-4?null:a>o?0:1}if(this.roundPhase="end",this.phaseTimer=0,this.hitStop=0,this.roundTime=e==="TIME"?0:this.roundTime,this.clearProjectiles(),i===null)t.state="idle",n.state="idle";else{const a=this.fighters[i],o=this.fighters[1-i];a.winPose(),o.knockOut(this),e==="KO"&&(o.health=0),this.roundWins[i]+=1,this.fighters.forEach((c,l)=>{c.roundsWon=this.roundWins[l]})}this.updatePips(),this.shakeCamera(e==="KO"?.8:.35,.5),this.flashScreen(e==="KO"?"#ffffff":"#ffcf6a",e==="KO"?.46:.2,120),this.audio.play(e==="KO"?"ko":"round"),this.vibrate(e==="KO"?[40,40,80]:20);const r=i===null?null:this.fighters[i];this.showAnnouncement(e==="KO"?"K.O.":"TIME OVER",r?`${r.data.name} WINS`:"DRAW",i===null?"NO POINT SCORED":"",1.6)}resolveRoundEnd(){this.roundWins[0]>=2||this.roundWins[1]>=2?this.endMatch(this.roundWins[0]>=2?0:1):this.startRound(this.round+1)}endMatch(e){this.roundPhase="matchOver",this.phase="results",this.paused=!1,this.dom.hud.classList.remove("is-active"),document.body.classList.add("menu-state"),this.input.setLayoutMode("solo",!1),this.cameraMode="results",this.audio.play(e===0?"victory":"defeat"),this.showResults(e)}checkAttackHit(e,t,n){if(!n||!t||e.hasHit||t.state==="ko"||t.iframes>0||n.type==="projectile")return;const i=e.facing,r=e.position.x+i*n.hitbox.x,a=n.hitbox.y,o=Math.abs(t.position.x-r),c=n.hitbox.r+.34,l=a>t.position.y-.3&&a<t.position.y+2.15;if(o>c||!l)return;e.hasHit=!0;const d=t.canBlock(e),h=t.applyHit(e,n,this,d),u=new N(t.position.x-i*.2,Qi(a+t.position.y*.35,.35,2.15),.28);this.applyImpact(e,t,n,h,u,d)}applyImpact(e,t,n,i,r,a){const o=n.anim==="heavy"||n.anim==="special";if(a){this.audio.play("guard"),this.effects.sparks(r,12577023,8,.6,e.facing),this.effects.shockwave(r,10479871,1.25,.26),this.shakeCamera(.1,.12),this.vibrate(7);return}e.combo+=1,e.comboTimer=1.45,e.comboDamage+=i.damage,e.maxCombo=Math.max(e.maxCombo,e.combo),e.hitsLanded+=1,e.totalDamage+=i.damage;const c=n.spark??e.data.palette.aura;this.effects.slash(r,c,o?1.8:1.05,e.facing>0?-.5:.5,e.facing<0,o?.3:.18),this.effects.sparks(r,c,o?36:18,o?1.65:1,e.facing),this.effects.shockwave(r,c,o?3.4:1.9,o?.45:.3),this.effects.damageNumber(r,i.damage,Ur(e.data.palette.primary),o),this.audio.play(n.anim==="special"?"hitSpecial":o?"hitHeavy":"hitLight"),this.shakeCamera((n.shake||.12)*1.15,.28),this.hitStop=Math.max(this.hitStop,n.hitStop||.045),this.flashScreen("#ffffff",o?.28:.11,80),this.vibrate(o?26:12),i.ko&&(t.health=0,t.knockOut(this),this.flashScreen("#ffffff",.55,150),this.shakeCamera(.9,.55),this.audio.play("ko"))}spawnProjectile(e,t){var r;const n=new N(e.position.x+e.facing*.9,e.position.y+1.32,.12),i=new g_(this.scene,e,t,n,e.facing,this.effects);this.projectiles.push(i),this.effects.chargedOrb(n,e.data.palette.aura,((r=e.data.projectile)==null?void 0:r.radius)||.4),this.audio.play("projectile")}updateProjectiles(e){if(!(!this.projectiles.length||this.fighters.length<2)){for(const t of this.projectiles){if(t.update(e),t.dead)continue;const n=t.owner===this.fighters[0]?this.fighters[1]:this.fighters[0];if(!n||!n.alive||n.iframes>0)continue;const i=Math.abs(n.position.x-t.position.x),r=t.position.y>n.position.y-.2&&t.position.y<n.position.y+2.15;if(i>t.radius+.42||!r)continue;const a={...t.move,damage:t.damage,anim:"special",type:"melee"},o=n.canBlock(t.owner),c=n.applyHit(t.owner,a,this,o);this.applyImpact(t.owner,n,a,c,t.position.clone(),o),t.destroy(!0)}for(let t=0;t<this.projectiles.length;t++){const n=this.projectiles[t];if(!n.dead)for(let i=t+1;i<this.projectiles.length;i++){const r=this.projectiles[i];if(!(r.dead||n.owner===r.owner)&&n.position.distanceTo(r.position)<n.radius+r.radius+.25){const a=n.position.clone().add(r.position).multiplyScalar(.5);this.effects.sparks(a,16777215,30,1.5,0),this.effects.shockwave(a,13627391,3.2,.4),this.shakeCamera(.28,.25),this.flashScreen("#ffffff",.22,70),this.audio.play("clash"),n.destroy(!1),r.destroy(!1);break}}}this.projectiles=this.projectiles.filter(t=>!t.dead)}}onAttackStart(e,t){if(this.audio.play(t==="light"?"whooshLight":t==="heavy"?"whooshHeavy":"whooshSpecial"),t==="special"){const n=new N(e.position.x+e.facing*.55,e.position.y+1.36,.18);this.effects.chargedOrb(n,e.data.palette.aura,.44)}}onJump(e){this.audio.play("jump"),this.effects.dust(new N(e.position.x,.06,0),e.data.palette.primaryDark,7,.7)}onLand(e){this.audio.play("land"),this.effects.dust(new N(e.position.x,.06,0),e.data.palette.primaryDark,10,1),this.vibrate(8)}onMeterFail(){this.audio.play("deny")}onBlink(e,t,n){this.audio.play("whooshSpecial"),this.effects.trailPuff(new N(t,1,.15),e.data.palette.aura,1.2,.4),this.effects.sparks(new N(t,1.1,.15),e.data.palette.aura,18,1.1,0),this.effects.trailPuff(new N(n,1,.15),e.data.palette.aura,1.3,.4),this.effects.sparks(new N(n,1.1,.15),e.data.palette.aura,22,1.2,0)}onGroundSlam(e,t){const n=new N(e.position.x,.18,0);this.effects.shockwave(n,e.data.palette.aura,5.2,.55,!0),this.effects.shockwave(n,16777215,3.2,.4),this.effects.dust(n,e.data.palette.primaryDark,26,1.8),this.effects.sparks(n,e.data.palette.primary,24,1.4,0),this.shakeCamera(t.shake||.7,.5),this.vibrate(40),this.audio.play("hitSpecial")}onGuardBreak(e,t){this.audio.play("guardBreak"),this.flashScreen("#ffffff",.32,110),this.shakeCamera(.42,.3),this.vibrate(30),this.effects.sparks(new N(e.position.x,1.35,.2),t.data.palette.primary,26,1.3,t.facing)}flashScreen(e,t,n){this.dom.flash&&(this.dom.flash.style.background=e,this.dom.flash.style.opacity=String(t),this.flashTimer&&clearTimeout(this.flashTimer),this.flashTimer=setTimeout(()=>{this.dom.flash&&(this.dom.flash.style.opacity="0")},n))}shakeCamera(e,t){this.shakeMag=Math.max(this.shakeMag,e)}updateHud(){if(this.fighters.length){for(let e=0;e<2;e++){const t=this.fighters[e],n=e===0?"p1":"p2",i=Qi(t.health/t.maxHealth,0,1),r=document.getElementById(`${n}-health`);r&&(r.style.width=`${(i*100).toFixed(2)}%`,r.classList.toggle("low",i<.3));let a=this.ghostHealth[e];a<i?a=i:a=Math.max(i,a-.0045),this.ghostHealth[e]=a;const o=document.getElementById(`${n}-health-ghost`);o&&(o.style.width=`${(a*100).toFixed(2)}%`);const c=document.getElementById(`${n}-meter`);c&&(c.style.width=`${Qi(t.meter,0,100).toFixed(1)}%`,c.classList.toggle("ready",t.meter>=t.specialCost));const l=document.getElementById(`${n}-meter-label`);l&&(l.textContent=t.meter>=t.specialCost?"READY":"SPECIAL",l.classList.toggle("ready",t.meter>=t.specialCost));const d=document.getElementById(`combo-${n}`);if(d){const h=t.combo>=2&&t.comboTimer>0;if(d.classList.toggle("show",h),h){const u=d.querySelector(".combo-num"),f=d.querySelector(".combo-word");u&&(u.textContent=String(t.combo)),f&&(f.textContent=t.combo===1?"HIT":"HITS")}}}if(this.mode==="training")this.dom.timer.textContent="∞",this.dom.timer.classList.remove("warning"),this.dom.roundCaption.textContent="TRAINING";else{this.dom.timer.textContent=String(Math.max(0,Math.ceil(this.roundTime)));const e=this.roundPhase==="fight"&&this.roundTime<=10;this.dom.timer.classList.toggle("warning",e),this.dom.roundCaption.textContent=`ROUND ${this.round}`}this.dom.trainingChip.classList.toggle("show",this.mode==="training")}}showResults(e){const[t,n]=this.fighters,i=this.fighters[e],r=e===0,a=this.mode==="arcade"&&r&&this.arcade.index>=this.arcade.order.length-1;let o="MATCH COMPLETE",c=r?"VICTORY":"DEFEAT",l=`${(i==null?void 0:i.data.name)||"CHAMPION"} WINS THE MATCH`;this.mode==="arcade"?(o=a?"ARCADE CLEARED":`ARCADE · FIGHT ${this.arcade.index+1} OF ${this.arcade.order.length}`,c=a?"CHAMPION":r?"VICTORY":"DEFEAT",l=a?`${t.data.name} CONQUERED THE GAUNTLET`:r?`${t.data.name} WINS THE MATCH`:`${n.data.name} WINS THE MATCH`):this.mode==="versus"&&(o="LOCAL VERSUS",c=r?"PLAYER 1 WINS":"PLAYER 2 WINS",l=`${(i==null?void 0:i.data.name)||""} TAKES THE MATCH`),Q("#result-kicker").textContent=o,Q("#result-title").textContent=c,Q("#result-sub").textContent=l,Q("#result-rounds").textContent=`${this.roundWins[0]} — ${this.roundWins[1]}`,Q("#result-combo").textContent=`${Math.max((t==null?void 0:t.maxCombo)||0,(n==null?void 0:n.maxCombo)||0)} HITS`,Q("#result-time").textContent=T_(this.matchTime);const d=Q("#result-primary"),h=Q("#result-secondary"),u=Q("#result-menu"),f=(x,g,m)=>{x&&(x.textContent=g,x.style.display=g?"":"none",x.onclick=m)};this.mode==="training"?(f(d,"TRAIN AGAIN",()=>this.startMatch()),f(h,"CHARACTER SELECT",()=>this.characterSelect("training")),f(u,"TITLE SCREEN",()=>this.goTitle())):this.mode==="versus"?(f(d,"REMATCH",()=>this.startMatch()),f(h,"CHARACTER SELECT",()=>this.characterSelect("versus")),f(u,"TITLE SCREEN",()=>this.goTitle())):r&&!a?(f(d,"NEXT FIGHTER →",()=>this.nextArcadeFight()),f(h,"REMATCH",()=>this.startMatch()),f(u,"TITLE SCREEN",()=>this.goTitle())):a?(f(d,"NEW ARCADE RUN",()=>this.newArcadeRun()),f(h,"TITLE SCREEN",()=>this.goTitle()),f(u,"CHARACTER SELECT",()=>this.characterSelect("arcade"))):(f(d,"RETRY FIGHT",()=>this.startMatch()),f(h,"CHARACTER SELECT",()=>this.characterSelect("arcade")),f(u,"TITLE SCREEN",()=>this.goTitle())),this.dom.results.classList.add("is-active")}nextArcadeFight(){this.closeOverlay("results-screen"),this.clearFight(),this.arcade.index=Math.min(this.arcade.index+1,this.arcade.order.length-1),this.picks[1]=this.arcade.order[this.arcade.index];const e=on.findIndex(t=>t.id===this.selectedArena);this.selectedArena=on[(e+1)%on.length].id,this.openArenaSelect()}characterSelect(e=this.mode){this.closeOverlay("results-screen"),this.clearFight(),e==="arcade"&&(this.arcade={order:[],index:0,playerId:null}),this.openSelect(e)}newArcadeRun(){this.closeOverlay("results-screen"),this.clearFight(),this.arcade={order:[],index:0,playerId:null},this.openSelect("arcade")}pause(){if(!(this.phase!=="fight"||this.paused)){if(this.paused=!0,this.input.reset(),this.dom.pauseTip){const e=document.body.classList.contains("touch-on");this.dom.pauseTip.textContent=e?this.mode==="versus"?"TOUCH · P1 LEFT SIDE · P2 RIGHT SIDE · TAP TO STRIKE OR GUARD":"TOUCH · LEFT STICK TO MOVE · TAP LIGHT HEAVY SPECIAL · GUARD & JUMP":"KEYBOARD · P1 WASD + J K L · P2 ARROWS + NUM 1 2 3"}this.openOverlay("pause-screen"),this.audio.play("back")}}resume(){this.paused&&(this.paused=!1,this.closeOverlay("pause-screen"),this.input.reset(),this.audio.play("ui"))}onCustomizeDone(){const e=this.customizeReturn;this.customizeReturn=null,e==="settings"?this.openOverlay("settings-screen"):e==="pause"&&this.phase==="fight"&&this.paused&&this.openOverlay("pause-screen")}updateCamera(e){const t=this._desiredPos,n=this._desiredLook,i=this.elapsed;if((this.cameraMode==="fight"||this.cameraMode==="results")&&this.fighters.length===2){const[a,o]=this.fighters,c=(a.position.x+o.position.x)/2,l=Math.abs(a.position.x-o.position.x),d=Math.max(a.position.y,o.position.y),h=this.camera.aspect<1.5?1.6:0;t.set(c*.52+Math.sin(i*.13)*.12,3+d*.12,10.7+l*.42+h),n.set(c*.72,1.55+d*.1,0),this.cameraMode==="results"&&(t.z+=.9,t.y+=.15,n.y+=.2)}else if(this.cameraMode==="stage")t.set(Math.sin(i*.1)*.75,3.25,11.25),n.set(0,1.25,0);else{const a=this.showcaseCenter,o=this.phase==="title"?.13:.17;t.set(a.x+Math.sin(i*o)*1.25,2+Math.sin(i*.4)*.05,5.65),n.set(a.x*.92,1.22,a.z)}const r=1-Math.exp(-e*3.6);this.camera.position.lerp(t,r),this.camLook.lerp(n,r),this.shakeMag>.0015?(this._shakeOffset.set((Math.random()-.5)*this.shakeMag*.36,(Math.random()-.5)*this.shakeMag*.36,0),this.camera.position.add(this._shakeOffset),this._lookFinal.copy(this.camLook).addScaledVector(this._shakeOffset,.4),this.shakeMag*=Math.exp(-e*8.5)):(this.shakeMag=0,this._lookFinal.copy(this.camLook)),this.camera.lookAt(this._lookFinal)}frame(){const e=performance.now()/1e3,t=e-this.lastTime;this.lastTime=e;const n=Qi(t,5e-4,.05);this.elapsed+=n,this.frameCount+=1,this.phase==="fight"?this.paused?this.updateHud():this.updateFight(n):this.phase==="results"?(this.fighters.length===2&&(this.fighters[0].update(n,this.fighters[1],Us,this,!1),this.fighters[1].update(n,this.fighters[0],Us,this,!1)),this.updateHud()):(this.phase==="title"||this.phase==="select"||this.phase==="arena"||this.phase==="loading")&&this.updateShowcase(n),this.arena&&this.arena.update(n),this.effects.update(n),this.updateCamera(n),this.renderer&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(this.frame)}}new E_;
