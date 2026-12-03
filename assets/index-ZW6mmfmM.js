(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const to="181",Cc=0,wo=1,Lc=2,Hl=1,cr=2,Tn=3,Ln=0,Ve=1,Ge=2,Rn=0,Gn=1,pe=2,To=3,Ao=4,Pc=5,ii=100,Ic=101,Dc=102,Uc=103,Nc=104,Fc=200,Oc=201,kc=202,Bc=203,hr=204,dr=205,zc=206,Hc=207,Gc=208,Vc=209,Wc=210,Xc=211,qc=212,Yc=213,jc=214,ur=0,fr=1,pr=2,Vi=3,mr=4,xr=5,gr=6,_r=7,Gl=0,$c=1,Kc=2,Vn=0,Zc=1,Jc=2,Qc=3,Vl=4,th=5,eh=6,nh=7,Wl=300,Wi=301,Xi=302,vr=303,br=304,ba=306,da=1e3,An=1001,yr=1002,$e=1003,ih=1004,As=1005,nn=1006,Aa=1007,oi=1008,_n=1009,Xl=1010,ql=1011,xs=1012,eo=1013,hi=1014,xn=1015,ji=1016,no=1017,io=1018,gs=1020,Yl=35902,jl=35899,$l=1021,Kl=1022,hn=1023,_s=1026,vs=1027,so=1028,ao=1029,ro=1030,oo=1031,lo=1033,aa=33776,ra=33777,oa=33778,la=33779,Mr=35840,Sr=35841,Er=35842,wr=35843,Tr=36196,Ar=37492,Rr=37496,Cr=37808,Lr=37809,Pr=37810,Ir=37811,Dr=37812,Ur=37813,Nr=37814,Fr=37815,Or=37816,kr=37817,Br=37818,zr=37819,Hr=37820,Gr=37821,Vr=36492,Wr=36494,Xr=36495,qr=36283,Yr=36284,jr=36285,$r=36286,sh=3200,ah=3201,Zl=0,rh=1,Bn="",me="srgb",qi="srgb-linear",ua="linear",ee="srgb",_i=7680,Ro=519,oh=512,lh=513,ch=514,Jl=515,hh=516,dh=517,uh=518,fh=519,Kr=35044,Co="300 es",gn=2e3,fa=2001;function Ql(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ph(){const s=pa("canvas");return s.style.display="block",s}const Lo={};function ma(...s){const t="THREE."+s.shift();console.log(t,...s)}function It(...s){const t="THREE."+s.shift();console.warn(t,...s)}function ye(...s){const t="THREE."+s.shift();console.error(t,...s)}function bs(...s){const t=s.join(" ");t in Lo||(Lo[t]=!0,It(...s))}function mh(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}class $i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ra=Math.PI/180,xa=180/Math.PI;function Wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[s&255]+Pe[s>>8&255]+Pe[s>>16&255]+Pe[s>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Vt(s,t,e){return Math.max(t,Math.min(e,s))}function xh(s,t){return(s%t+t)%t}function Ca(s,t,e){return(1-e)*s+e*t}function mn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ss{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3],u=a[r+0],p=a[r+1],x=a[r+2],_=a[r+3];if(o<=0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(o>=1){t[e+0]=u,t[e+1]=p,t[e+2]=x,t[e+3]=_;return}if(h!==_||l!==u||c!==p||d!==x){let m=l*u+c*p+d*x+h*_;m<0&&(u=-u,p=-p,x=-x,_=-_,m=-m);let f=1-o;if(m<.9995){const E=Math.acos(m),M=Math.sin(E);f=Math.sin(f*E)/M,o=Math.sin(o*E)/M,l=l*f+u*o,c=c*f+p*o,d=d*f+x*o,h=h*f+_*o}else{l=l*f+u*o,c=c*f+p*o,d=d*f+x*o,h=h*f+_*o;const E=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=E,c*=E,d*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=a[r],u=a[r+1],p=a[r+2],x=a[r+3];return t[e]=o*x+d*h+l*p-c*u,t[e+1]=l*x+d*u+c*h-o*p,t[e+2]=c*x+d*p+o*u-l*h,t[e+3]=d*x-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),h=o(a/2),u=l(n/2),p=l(i/2),x=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*p*x,this._y=c*p*h-u*d*x,this._z=c*d*x+u*p*h,this._w=c*d*h-u*p*x;break;case"YXZ":this._x=u*d*h+c*p*x,this._y=c*p*h-u*d*x,this._z=c*d*x-u*p*h,this._w=c*d*h+u*p*x;break;case"ZXY":this._x=u*d*h-c*p*x,this._y=c*p*h+u*d*x,this._z=c*d*x+u*p*h,this._w=c*d*h-u*p*x;break;case"ZYX":this._x=u*d*h-c*p*x,this._y=c*p*h+u*d*x,this._z=c*d*x-u*p*h,this._w=c*d*h+u*p*x;break;case"YZX":this._x=u*d*h+c*p*x,this._y=c*p*h+u*d*x,this._z=c*d*x-u*p*h,this._w=c*d*h-u*p*x;break;case"XZY":this._x=u*d*h-c*p*x,this._y=c*p*h-u*d*x,this._z=c*d*x+u*p*h,this._w=c*d*h+u*p*x;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(r-i)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(a+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(a-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+i*c-a*l,this._y=i*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-i*o,this._w=r*d-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,i=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Po.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Po.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),d=2*(o*e-a*i),h=2*(a*n-r*e);return this.x=e+l*c+r*h-o*d,this.y=n+l*d+o*c-a*h,this.z=i+l*h+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const La=new U,Po=new Ss;class Nt{constructor(t,e,n,i,a,r,o,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],x=n[8],_=i[0],m=i[3],f=i[6],E=i[1],M=i[4],S=i[7],R=i[2],w=i[5],C=i[8];return a[0]=r*_+o*E+l*R,a[3]=r*m+o*M+l*w,a[6]=r*f+o*S+l*C,a[1]=c*_+d*E+h*R,a[4]=c*m+d*M+h*w,a[7]=c*f+d*S+h*C,a[2]=u*_+p*E+x*R,a[5]=u*m+p*M+x*w,a[8]=u*f+p*S+x*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*r-o*c,u=o*l-d*a,p=c*a-r*l,x=e*h+n*u+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return t[0]=h*_,t[1]=(i*c-d*n)*_,t[2]=(o*n-i*r)*_,t[3]=u*_,t[4]=(d*e-i*l)*_,t[5]=(i*a-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pa=new Nt,Io=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Do=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gh(){const s={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ee&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ee&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?ua:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,a){return bs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,a)},toWorkingColorSpace:function(i,a){return bs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qi]:{primaries:t,whitePoint:n,transfer:ua,toXYZ:Io,fromXYZ:Do,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Io,fromXYZ:Do,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),s}const Kt=gh();function Cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let vi;class _h{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vi===void 0&&(vi=pa("canvas")),vi.width=t.width,vi.height=t.height;const i=vi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Cn(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vh=0;class co{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Ia(i[r].image)):a.push(Ia(i[r]))}else a=Ia(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ia(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_h.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}let bh=0;const Da=new U;class De extends $i{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=An,i=An,a=nn,r=oi,o=hn,l=_n,c=De.DEFAULT_ANISOTROPY,d=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Wn(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case da:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case da:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Wl;De.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],x=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,S=(p+1)/2,R=(f+1)/2,w=(d+u)/4,C=(h+_)/4,F=(x+m)/4;return M>S&&M>R?M<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(M),i=w/n,a=C/n):S>R?S<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(S),n=w/i,a=F/i):R<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(R),n=C/a,i=F/a),this.set(n,i,a,e),this}let E=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(h-_)/E,this.z=(u-d)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yh extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:n.depth},a=new De(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new co(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends yh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class tc extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mh extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,rn):rn.fromBufferAttribute(a,r),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rs.copy(n.boundingBox)),Rs.applyMatrix4(t.matrixWorld),this.union(Rs)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Cs.subVectors(this.max,Qi),bi.subVectors(t.a,Qi),yi.subVectors(t.b,Qi),Mi.subVectors(t.c,Qi),In.subVectors(yi,bi),Dn.subVectors(Mi,yi),$n.subVectors(bi,Mi);let e=[0,-In.z,In.y,0,-Dn.z,Dn.y,0,-$n.z,$n.y,In.z,0,-In.x,Dn.z,0,-Dn.x,$n.z,0,-$n.x,-In.y,In.x,0,-Dn.y,Dn.x,0,-$n.y,$n.x,0];return!Ua(e,bi,yi,Mi,Cs)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,bi,yi,Mi,Cs))?!1:(Ls.crossVectors(In,Dn),e=[Ls.x,Ls.y,Ls.z],Ua(e,bi,yi,Mi,Cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const bn=[new U,new U,new U,new U,new U,new U,new U,new U],rn=new U,Rs=new ui,bi=new U,yi=new U,Mi=new U,In=new U,Dn=new U,$n=new U,Qi=new U,Cs=new U,Ls=new U,Kn=new U;function Ua(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Kn.fromArray(s,a);const o=i.x*Math.abs(Kn.x)+i.y*Math.abs(Kn.y)+i.z*Math.abs(Kn.z),l=t.dot(Kn),c=e.dot(Kn),d=n.dot(Kn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Sh=new ui,ts=new U,Na=new U;class fi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sh.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(Na)),this.expandByPoint(ts.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const yn=new U,Fa=new U,Ps=new U,Un=new U,Oa=new U,Is=new U,ka=new U;class ho{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fa.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Fa);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ps),o=Un.dot(this.direction),l=-Un.dot(Ps),c=Un.lengthSq(),d=Math.abs(1-r*r);let h,u,p,x;if(d>0)if(h=r*l-o,u=r*o-l,x=a*d,h>=0)if(u>=-x)if(u<=x){const _=1/d;h*=_,u*=_,p=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-x?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+u*(u+2*l)+c):u<=x?(h=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Fa).addScaledVector(Ps,u),p}intersectSphere(t,e){yn.subVectors(t.center,this.origin);const n=yn.dot(this.direction),i=yn.dot(yn)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,i,a){Oa.subVectors(e,t),Is.subVectors(n,t),ka.crossVectors(Oa,Is);let r=this.direction.dot(ka),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Un.subVectors(this.origin,t);const l=o*this.direction.dot(Is.crossVectors(Un,Is));if(l<0)return null;const c=o*this.direction.dot(Oa.cross(Un));if(c<0||l+c>r)return null;const d=-o*Un.dot(ka);return d<0?null:this.at(d/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,i,a,r,o,l,c,d,h,u,p,x,_,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,d,h,u,p,x,_,m)}set(t,e,n,i,a,r,o,l,c,d,h,u,p,x,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=x,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Si.setFromMatrixColumn(t,0).length(),a=1/Si.setFromMatrixColumn(t,1).length(),r=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=r*d,p=r*h,x=o*d,_=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,p=l*h,x=c*d,_=c*h;e[0]=u+_*o,e[4]=x*o-p,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=p*o-x,e[6]=_+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,p=l*h,x=c*d,_=c*h;e[0]=u-_*o,e[4]=-r*h,e[8]=x+p*o,e[1]=p+x*o,e[5]=r*d,e[9]=_-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,p=r*h,x=o*d,_=o*h;e[0]=l*d,e[4]=x*c-p,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,x=o*l,_=o*c;e[0]=l*d,e[4]=_-u*h,e[8]=x*h+p,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*h+x,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,p=r*c,x=o*l,_=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=r*d,e[9]=p*h-x,e[2]=x*h-p,e[6]=o*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eh,t,wh)}lookAt(t,e,n){const i=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Nn.crossVectors(n,qe),Nn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Nn.crossVectors(n,qe)),Nn.normalize(),Ds.crossVectors(qe,Nn),i[0]=Nn.x,i[4]=Ds.x,i[8]=qe.x,i[1]=Nn.y,i[5]=Ds.y,i[9]=qe.y,i[2]=Nn.z,i[6]=Ds.z,i[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],x=n[2],_=n[6],m=n[10],f=n[14],E=n[3],M=n[7],S=n[11],R=n[15],w=i[0],C=i[4],F=i[8],v=i[12],g=i[1],T=i[5],L=i[9],D=i[13],B=i[2],G=i[6],X=i[10],J=i[14],W=i[3],it=i[7],rt=i[11],Mt=i[15];return a[0]=r*w+o*g+l*B+c*W,a[4]=r*C+o*T+l*G+c*it,a[8]=r*F+o*L+l*X+c*rt,a[12]=r*v+o*D+l*J+c*Mt,a[1]=d*w+h*g+u*B+p*W,a[5]=d*C+h*T+u*G+p*it,a[9]=d*F+h*L+u*X+p*rt,a[13]=d*v+h*D+u*J+p*Mt,a[2]=x*w+_*g+m*B+f*W,a[6]=x*C+_*T+m*G+f*it,a[10]=x*F+_*L+m*X+f*rt,a[14]=x*v+_*D+m*J+f*Mt,a[3]=E*w+M*g+S*B+R*W,a[7]=E*C+M*T+S*G+R*it,a[11]=E*F+M*L+S*X+R*rt,a[15]=E*v+M*D+S*J+R*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],x=t[3],_=t[7],m=t[11],f=t[15];return x*(+a*l*h-i*c*h-a*o*u+n*c*u+i*o*p-n*l*p)+_*(+e*l*p-e*c*u+a*r*u-i*r*p+i*c*d-a*l*d)+m*(+e*c*h-e*o*p-a*r*h+n*r*p+a*o*d-n*c*d)+f*(-i*o*d-e*l*h+e*o*u+i*r*h-n*r*u+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],x=t[12],_=t[13],m=t[14],f=t[15],E=h*m*c-_*u*c+_*l*p-o*m*p-h*l*f+o*u*f,M=x*u*c-d*m*c-x*l*p+r*m*p+d*l*f-r*u*f,S=d*_*c-x*h*c+x*o*p-r*_*p-d*o*f+r*h*f,R=x*h*l-d*_*l-x*o*u+r*_*u+d*o*m-r*h*m,w=e*E+n*M+i*S+a*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=E*C,t[1]=(_*u*a-h*m*a-_*i*p+n*m*p+h*i*f-n*u*f)*C,t[2]=(o*m*a-_*l*a+_*i*c-n*m*c-o*i*f+n*l*f)*C,t[3]=(h*l*a-o*u*a-h*i*c+n*u*c+o*i*p-n*l*p)*C,t[4]=M*C,t[5]=(d*m*a-x*u*a+x*i*p-e*m*p-d*i*f+e*u*f)*C,t[6]=(x*l*a-r*m*a-x*i*c+e*m*c+r*i*f-e*l*f)*C,t[7]=(r*u*a-d*l*a+d*i*c-e*u*c-r*i*p+e*l*p)*C,t[8]=S*C,t[9]=(x*h*a-d*_*a-x*n*p+e*_*p+d*n*f-e*h*f)*C,t[10]=(r*_*a-x*o*a+x*n*c-e*_*c-r*n*f+e*o*f)*C,t[11]=(d*o*a-r*h*a-d*n*c+e*h*c+r*n*p-e*o*p)*C,t[12]=R*C,t[13]=(d*_*i-x*h*i+x*n*u-e*_*u-d*n*m+e*h*m)*C,t[14]=(x*o*i-r*_*i-x*n*l+e*_*l+r*n*m-e*o*m)*C,t[15]=(r*h*i-d*o*i+d*n*l-e*h*l-r*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*r,0,c*l-i*o,d*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,h=o+o,u=a*c,p=a*d,x=a*h,_=r*d,m=r*h,f=o*h,E=l*c,M=l*d,S=l*h,R=n.x,w=n.y,C=n.z;return i[0]=(1-(_+f))*R,i[1]=(p+S)*R,i[2]=(x-M)*R,i[3]=0,i[4]=(p-S)*w,i[5]=(1-(u+f))*w,i[6]=(m+E)*w,i[7]=0,i[8]=(x+M)*C,i[9]=(m-E)*C,i[10]=(1-(u+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=Si.set(i[0],i[1],i[2]).length();const r=Si.set(i[4],i[5],i[6]).length(),o=Si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);const c=1/a,d=1/r,h=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=d,on.elements[5]*=d,on.elements[6]*=d,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,e.setFromRotationMatrix(on),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=gn,l=!1){const c=this.elements,d=2*a/(e-t),h=2*a/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i);let x,_;if(l)x=a/(r-a),_=r*a/(r-a);else if(o===gn)x=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===fa)x=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=gn,l=!1){const c=this.elements,d=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),p=-(n+i)/(n-i);let x,_;if(l)x=1/(r-a),_=r/(r-a);else if(o===gn)x=-2/(r-a),_=-(r+a)/(r-a);else if(o===fa)x=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Si=new U,on=new se,Eh=new U(0,0,0),wh=new U(1,1,1),Nn=new U,Ds=new U,qe=new U,Uo=new se,No=new Ss;class vn{constructor(t=0,e=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Vt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return No.setFromEuler(this),this.setFromQuaternion(No,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Th=0;const Fo=new U,Ei=new Ss,Mn=new se,Us=new U,es=new U,Ah=new U,Rh=new Ss,Oo=new U(1,0,0),ko=new U(0,1,0),Bo=new U(0,0,1),zo={type:"added"},Ch={type:"removed"},wi={type:"childadded",child:null},Ba={type:"childremoved",child:null};class de extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new U,e=new vn,n=new Ss,i=new U(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new Nt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(Oo,t)}rotateY(t){return this.rotateOnAxis(ko,t)}rotateZ(t){return this.rotateOnAxis(Bo,t)}translateOnAxis(t,e){return Fo.copy(t).applyQuaternion(this.quaternion),this.position.add(Fo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oo,t)}translateY(t){return this.translateOnAxis(ko,t)}translateZ(t){return this.translateOnAxis(Bo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Us.copy(t):Us.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(es,Us,this.up):Mn.lookAt(Us,es,this.up),this.quaternion.setFromRotationMatrix(Mn),i&&(Mn.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zo),wi.child=t,this.dispatchEvent(wi),wi.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ch),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zo),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,Ah),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Rh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),p=r(t.animations),x=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}de.DEFAULT_UP=new U(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new U,Sn=new U,za=new U,En=new U,Ti=new U,Ai=new U,Ho=new U,Ha=new U,Ga=new U,Va=new U,Wa=new ie,Xa=new ie,qa=new ie;class en{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){ln.subVectors(i,e),Sn.subVectors(n,e),za.subVectors(t,e);const r=ln.dot(ln),o=ln.dot(Sn),l=ln.dot(za),c=Sn.dot(Sn),d=Sn.dot(za),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,p=(c*l-o*d)*u,x=(r*d-o*l)*u;return a.set(1-p-x,x,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,En.x),l.addScaledVector(r,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Wa.setScalar(0),Xa.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),qa.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Wa,a.x),r.addScaledVector(Xa,a.y),r.addScaledVector(qa,a.z),r}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),Sn.subVectors(t,e),ln.cross(Sn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),ln.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return en.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Ti.subVectors(i,n),Ai.subVectors(a,n),Ha.subVectors(t,n);const l=Ti.dot(Ha),c=Ai.dot(Ha);if(l<=0&&c<=0)return e.copy(n);Ga.subVectors(t,i);const d=Ti.dot(Ga),h=Ai.dot(Ga);if(d>=0&&h<=d)return e.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(Ti,r);Va.subVectors(t,a);const p=Ti.dot(Va),x=Ai.dot(Va);if(x>=0&&p<=x)return e.copy(a);const _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ai,o);const m=d*x-p*h;if(m<=0&&h-d>=0&&p-x>=0)return Ho.subVectors(a,i),o=(h-d)/(h-d+(p-x)),e.copy(i).addScaledVector(Ho,o);const f=1/(m+_+u);return r=_*f,o=u*f,e.copy(n).addScaledVector(Ti,r).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Ya(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=xh(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Ya(r,a,t+1/3),this.g=Ya(r,a,t),this.b=Ya(r,a,t-1/3)}return Kt.colorSpaceToWorking(this,i),this}setStyle(t,e=me){function n(a){a!==void 0&&parseFloat(a)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){const n=nc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return Kt.workingToColorSpace(Ie.copy(this),t),Math.round(Vt(Ie.r*255,0,255))*65536+Math.round(Vt(Ie.g*255,0,255))*256+Math.round(Vt(Ie.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ie.copy(this),e);const n=Ie.r,i=Ie.g,a=Ie.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-a)/h+(i<a?6:0);break;case i:l=(a-n)/h+2;break;case a:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=me){Kt.workingToColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,i=Ie.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Ns);const n=Ca(Fn.h,Ns.h,e),i=Ca(Fn.s,Ns.s,e),a=Ca(Fn.l,Ns.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Ot;Ot.NAMES=nc;let Lh=0;class Xn extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=Gn,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hr,this.blendDst=dr,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ro,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gn&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hr&&(n.blendSrc=this.blendSrc),this.blendDst!==dr&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ro&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Le extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new U,Fs=new Ct;let Ph=0;class Re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ph++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kr,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),a=ne(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kr&&(t.usage=this.usage),t}}class ic extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sc extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ih=0;const Ze=new se,ja=new de,Ri=new U,Ye=new ui,ns=new ui,Ae=new U;class ce extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ql(t)?sc:ic)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Nt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Ye.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ye.min,ns.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,ns.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(ns.min),Ye.expandByPoint(ns.max))}Ye.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Ae.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ae.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(t,c),Ae.add(Ri)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<n.count;F++)o[F]=new U,l[F]=new U;const c=new U,d=new U,h=new U,u=new Ct,p=new Ct,x=new Ct,_=new U,m=new U;function f(F,v,g){c.fromBufferAttribute(n,F),d.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),u.fromBufferAttribute(a,F),p.fromBufferAttribute(a,v),x.fromBufferAttribute(a,g),d.sub(c),h.sub(c),p.sub(u),x.sub(u);const T=1/(p.x*x.y-x.x*p.y);isFinite(T)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(T),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(T),o[F].add(_),o[v].add(_),o[g].add(_),l[F].add(m),l[v].add(m),l[g].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,v=E.length;F<v;++F){const g=E[F],T=g.start,L=g.count;for(let D=T,B=T+L;D<B;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new U,S=new U,R=new U,w=new U;function C(F){R.fromBufferAttribute(i,F),w.copy(R);const v=o[F];M.copy(v),M.sub(R.multiplyScalar(R.dot(v))).normalize(),S.crossVectors(w,v);const T=S.dot(l[F])<0?-1:1;r.setXYZW(F,M.x,M.y,M.z,T)}for(let F=0,v=E.length;F<v;++F){const g=E[F],T=g.start,L=g.count;for(let D=T,B=T+L;D<B;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new U,a=new U,r=new U,o=new U,l=new U,c=new U,d=new U,h=new U;if(t)for(let u=0,p=t.count;u<p;u+=3){const x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,x),a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),d.subVectors(r,a),h.subVectors(i,a),d.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),h.subVectors(i,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let p=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let f=0;f<d;f++)u[x++]=c[p++]}return new Re(u,d,h)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ce,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(i[l]=d,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Go=new se,Zn=new ho,Os=new fi,Vo=new U,ks=new U,Bs=new U,zs=new U,$a=new U,Hs=new U,Wo=new U,Gs=new U;class Yt extends de{constructor(t=new ce,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){Hs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],h=a[l];d!==0&&($a.fromBufferAttribute(h,t),r?Hs.addScaledVector($a,d):Hs.addScaledVector($a.sub(e),d))}e.add(Hs)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(a),Zn.copy(t.ray).recast(t.near),!(Os.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Os,Vo)===null||Zn.origin.distanceToSquared(Vo)>(t.far-t.near)**2))&&(Go.copy(a).invert(),Zn.copy(t.ray).applyMatrix4(Go),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,_=u.length;x<_;x++){const m=u[x],f=r[m.materialIndex],E=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,R=M;S<R;S+=3){const w=o.getX(S),C=o.getX(S+1),F=o.getX(S+2);i=Vs(this,f,t,n,c,d,h,w,C,F),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,f=_;m<f;m+=3){const E=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);i=Vs(this,r,t,n,c,d,h,E,M,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,_=u.length;x<_;x++){const m=u[x],f=r[m.materialIndex],E=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,R=M;S<R;S+=3){const w=S,C=S+1,F=S+2;i=Vs(this,f,t,n,c,d,h,w,C,F),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,f=_;m<f;m+=3){const E=m,M=m+1,S=m+2;i=Vs(this,r,t,n,c,d,h,E,M,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Dh(s,t,e,n,i,a,r,o){let l;if(t.side===Ve?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===Ln,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Gs);return c<e.near||c>e.far?null:{distance:c,point:Gs.clone(),object:s}}function Vs(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,ks),s.getVertexPosition(l,Bs),s.getVertexPosition(c,zs);const d=Dh(s,t,e,n,ks,Bs,zs,Wo);if(d){const h=new U;en.getBarycoord(Wo,ks,Bs,zs,h),i&&(d.uv=en.getInterpolatedAttribute(i,o,l,c,h,new Ct)),a&&(d.uv1=en.getInterpolatedAttribute(a,o,l,c,h,new Ct)),r&&(d.normal=en.getInterpolatedAttribute(r,o,l,c,h,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};en.getNormal(ks,Bs,zs,u.normal),d.face=u,d.barycoord=h}return d}class qn extends ce{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,p=0;x("z","y","x",-1,-1,n,e,t,r,a,0),x("z","y","x",1,-1,n,e,-t,r,a,1),x("x","z","y",1,1,t,n,e,i,r,2),x("x","z","y",1,-1,t,n,-e,i,r,3),x("x","y","z",1,-1,t,e,n,i,a,4),x("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2));function x(_,m,f,E,M,S,R,w,C,F,v){const g=S/C,T=R/F,L=S/2,D=R/2,B=w/2,G=C+1,X=F+1;let J=0,W=0;const it=new U;for(let rt=0;rt<X;rt++){const Mt=rt*T-D;for(let qt=0;qt<G;qt++){const Jt=qt*g-L;it[_]=Jt*E,it[m]=Mt*M,it[f]=B,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[f]=w>0?1:-1,d.push(it.x,it.y,it.z),h.push(qt/C),h.push(1-rt/F),J+=1}}for(let rt=0;rt<F;rt++)for(let Mt=0;Mt<C;Mt++){const qt=u+Mt+G*rt,Jt=u+Mt+G*(rt+1),re=u+(Mt+1)+G*(rt+1),oe=u+(Mt+1)+G*rt;l.push(qt,Jt,oe),l.push(Jt,re,oe),W+=6}o.addGroup(p,W,v),p+=W,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fe(s){const t={};for(let e=0;e<s.length;e++){const n=Yi(s[e]);for(const i in n)t[i]=n[i]}return t}function Uh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ac(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Nh={clone:Yi,merge:Fe};var Fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fh,this.fragmentShader=Oh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Uh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rc extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const On=new U,Xo=new Ct,qo=new Ct;class ze extends rc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Xo,qo),e.subVectors(qo,Xo)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Li=1;class kh extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ze(Ci,Li,t,e);i.layers=this.layers,this.add(i);const a=new ze(Ci,Li,t,e);a.layers=this.layers,this.add(a);const r=new ze(Ci,Li,t,e);r.layers=this.layers,this.add(r);const o=new ze(Ci,Li,t,e);o.layers=this.layers,this.add(o);const l=new ze(Ci,Li,t,e);l.layers=this.layers,this.add(l);const c=new ze(Ci,Li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class oc extends De{constructor(t=[],e=Wi,n,i,a,r,o,l,c,d){super(t,e,n,i,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bh extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new oc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qn(5,5,5),a=new Pn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Rn});a.uniforms.tEquirect.value=e;const r=new Yt(i,a),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=nn),new kh(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}class Wt extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zh={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class uo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new uo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hh extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kr,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ne=new U;class ga{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),a=ne(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zn extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Pi;const is=new U,Ii=new U,Di=new U,Ui=new Ct,ss=new Ct,lc=new se,Ws=new U,as=new U,Xs=new U,Yo=new Ct,Za=new Ct,jo=new Ct;class si extends de{constructor(t=new zn){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gh(e,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new ga(n,3,0,!1)),Pi.setAttribute("uv",new ga(n,2,3,!1))}this.geometry=Pi,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ii.setFromMatrixScale(this.matrixWorld),lc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Di.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ii.multiplyScalar(-Di.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;qs(Ws.set(-.5,-.5,0),Di,r,Ii,i,a),qs(as.set(.5,-.5,0),Di,r,Ii,i,a),qs(Xs.set(.5,.5,0),Di,r,Ii,i,a),Yo.set(0,0),Za.set(1,0),jo.set(1,1);let o=t.ray.intersectTriangle(Ws,as,Xs,!1,is);if(o===null&&(qs(as.set(-.5,.5,0),Di,r,Ii,i,a),Za.set(0,1),o=t.ray.intersectTriangle(Ws,Xs,as,!1,is),o===null))return;const l=t.ray.origin.distanceTo(is);l<t.near||l>t.far||e.push({distance:l,point:is.clone(),uv:en.getInterpolation(is,Ws,as,Xs,Yo,Za,jo,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qs(s,t,e,n,i,a){Ui.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ss.x=a*Ui.x-i*Ui.y,ss.y=i*Ui.x+a*Ui.y):ss.copy(Ui),s.copy(t),s.x+=ss.x,s.y+=ss.y,s.applyMatrix4(lc)}class cc extends De{constructor(t=null,e=1,n=1,i,a,r,o,l,c=$e,d=$e,h,u){super(null,r,o,l,c,d,i,a,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $o extends Re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ni=new se,Ko=new se,Ys=[],Zo=new ui,Vh=new se,rs=new Yt,os=new fi;class ys extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),Zo.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Zo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),os.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),t.ray.intersectsSphere(os)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Ni),Ko.multiplyMatrices(n,Ni),rs.matrixWorld=Ko,rs.raycast(t,Ys);for(let r=0,o=Ys.length;r<o;r++){const l=Ys[r];l.instanceId=a,l.object=this,e.push(l)}Ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(i*this.count),i,this.count,so,xn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ja=new U,Wh=new U,Xh=new Nt;class ni{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ja.subVectors(n,e).cross(Wh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xh.getNormalMatrix(t),i=this.coplanarPoint(Ja).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new fi,qh=new Ct(.5,.5),js=new U;class fo{constructor(t=new ni,e=new ni,n=new ni,i=new ni,a=new ni,r=new ni){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){const i=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],h=a[5],u=a[6],p=a[7],x=a[8],_=a[9],m=a[10],f=a[11],E=a[12],M=a[13],S=a[14],R=a[15];if(i[0].setComponents(c-r,p-d,f-x,R-E).normalize(),i[1].setComponents(c+r,p+d,f+x,R+E).normalize(),i[2].setComponents(c+o,p+h,f+_,R+M).normalize(),i[3].setComponents(c-o,p-h,f-_,R-M).normalize(),n)i[4].setComponents(l,u,m,S).normalize(),i[5].setComponents(c-l,p-u,f-m,R-S).normalize();else if(i[4].setComponents(c-l,p-u,f-m,R-S).normalize(),e===gn)i[5].setComponents(c+l,p+u,f+m,R+S).normalize();else if(e===fa)i[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);const e=qh.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(js.x=i.normal.x>0?t.max.x:t.min.x,js.y=i.normal.y>0?t.max.y:t.min.y,js.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class po extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _a=new U,va=new U,Jo=new se,ls=new ho,$s=new fi,Qa=new U,Qo=new U;class hc extends de{constructor(t=new ce,e=new po){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)_a.fromBufferAttribute(e,i-1),va.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=_a.distanceTo(va);t.setAttribute("lineDistance",new Zt(n,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(i),$s.radius+=a,t.ray.intersectsSphere($s)===!1)return;Jo.copy(i).invert(),ls.copy(t.ray).applyMatrix4(Jo);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const p=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let _=p,m=x-1;_<m;_+=c){const f=d.getX(_),E=d.getX(_+1),M=Ks(this,t,ls,l,f,E,_);M&&e.push(M)}if(this.isLineLoop){const _=d.getX(x-1),m=d.getX(p),f=Ks(this,t,ls,l,_,m,x-1);f&&e.push(f)}}else{const p=Math.max(0,r.start),x=Math.min(u.count,r.start+r.count);for(let _=p,m=x-1;_<m;_+=c){const f=Ks(this,t,ls,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=Ks(this,t,ls,l,x-1,p,x-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ks(s,t,e,n,i,a,r){const o=s.geometry.attributes.position;if(_a.fromBufferAttribute(o,i),va.fromBufferAttribute(o,a),e.distanceSqToSegment(_a,va,Qa,Qo)>n)return;Qa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Qa);if(!(c<t.near||c>t.far))return{distance:c,point:Qo.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const tl=new U,el=new U;class Yh extends hc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)tl.fromBufferAttribute(e,i),el.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tl.distanceTo(el);t.setAttribute("lineDistance",new Zt(n,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class li extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nl=new se,Zr=new ho,Zs=new fi,Js=new U;class Hi extends de{constructor(t=new ce,e=new li){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(i),Zs.radius+=a,t.ray.intersectsSphere(Zs)===!1)return;nl.copy(i).invert(),Zr.copy(t.ray).applyMatrix4(nl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let x=u,_=p;x<_;x++){const m=c.getX(x);Js.fromBufferAttribute(h,m),il(Js,m,l,i,t,e,this)}}else{const u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=u,_=p;x<_;x++)Js.fromBufferAttribute(h,x),il(Js,x,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function il(s,t,e,n,i,a,r){const o=Zr.distanceSqToPoint(s);if(o<e){const l=new U;Zr.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class dn extends De{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dc extends De{constructor(t,e,n=hi,i,a,r,o=$e,l=$e,c,d=_s,h=1){if(d!==_s&&d!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,i,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class uc extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ci extends ce{constructor(t=1,e=1,n=4,i=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:a},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],d=e/2,h=Math.PI/2*t,u=e,p=2*h+u,x=n*2+a,_=i+1,m=new U,f=new U;for(let E=0;E<=x;E++){let M=0,S=0,R=0,w=0;if(E<=n){const v=E/n,g=v*Math.PI/2;S=-d-t*Math.cos(g),R=t*Math.sin(g),w=-t*Math.cos(g),M=v*h}else if(E<=n+a){const v=(E-n)/a;S=-d+v*e,R=t,w=0,M=h+v*u}else{const v=(E-n-a)/n,g=v*Math.PI/2;S=d+t*Math.sin(g),R=t*Math.cos(g),w=t*Math.sin(g),M=h+u+v*h}const C=Math.max(0,Math.min(1,M/p));let F=0;E===0?F=.5/i:E===x&&(F=-.5/i);for(let v=0;v<=i;v++){const g=v/i,T=g*Math.PI*2,L=Math.sin(T),D=Math.cos(T);f.x=-R*D,f.y=S,f.z=R*L,o.push(f.x,f.y,f.z),m.set(-R*D,w,R*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(g+F,C)}if(E>0){const v=(E-1)*_;for(let g=0;g<i;g++){const T=v+g,L=v+g+1,D=E*_+g,B=E*_+g+1;r.push(T,L,D),r.push(L,B,D)}}}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class mo extends ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new U,d=new Ct;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const p=n+h/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pi extends ce{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const d=[],h=[],u=[],p=[];let x=0;const _=[],m=n/2;let f=0;E(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(p,2));function E(){const S=new U,R=new U;let w=0;const C=(e-t)/n;for(let F=0;F<=a;F++){const v=[],g=F/a,T=g*(e-t)+t;for(let L=0;L<=i;L++){const D=L/i,B=D*l+o,G=Math.sin(B),X=Math.cos(B);R.x=T*G,R.y=-g*n+m,R.z=T*X,h.push(R.x,R.y,R.z),S.set(G,C,X).normalize(),u.push(S.x,S.y,S.z),p.push(D,1-g),v.push(x++)}_.push(v)}for(let F=0;F<i;F++)for(let v=0;v<a;v++){const g=_[v][F],T=_[v+1][F],L=_[v+1][F+1],D=_[v][F+1];(t>0||v!==0)&&(d.push(g,T,D),w+=3),(e>0||v!==a-1)&&(d.push(T,L,D),w+=3)}c.addGroup(f,w,0),f+=w}function M(S){const R=x,w=new Ct,C=new U;let F=0;const v=S===!0?t:e,g=S===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,m*g,0),u.push(0,g,0),p.push(.5,.5),x++;const T=x;for(let L=0;L<=i;L++){const B=L/i*l+o,G=Math.cos(B),X=Math.sin(B);C.x=v*X,C.y=m*g,C.z=v*G,h.push(C.x,C.y,C.z),u.push(0,g,0),w.x=G*.5+.5,w.y=X*.5*g+.5,p.push(w.x,w.y),x++}for(let L=0;L<i;L++){const D=R+L,B=T+L;S===!0?d.push(B,B+1,D):d.push(B+1,B,D),F+=3}c.addGroup(f,F,S===!0?1:2),f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ms extends pi{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Ms(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xo extends ce{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Vt(i,0,Math.PI*2);const a=[],r=[],o=[],l=[],c=[],d=1/e,h=new U,u=new Ct,p=new U,x=new U,_=new U;let m=0,f=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,f=t[E+1].y-t[E].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[E+1].x-t[E].x,f=t[E+1].y-t[E].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(x)}for(let E=0;E<=e;E++){const M=n+E*d*i,S=Math.sin(M),R=Math.cos(M);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*S,h.y=t[w].y,h.z=t[w].x*R,r.push(h.x,h.y,h.z),u.x=E/e,u.y=w/(t.length-1),o.push(u.x,u.y);const C=l[3*w+0]*S,F=l[3*w+1],v=l[3*w+0]*R;c.push(C,F,v)}}for(let E=0;E<e;E++)for(let M=0;M<t.length-1;M++){const S=M+E*t.length,R=S,w=S+t.length,C=S+t.length+1,F=S+1;a.push(R,w,F),a.push(C,F,w)}this.setIndex(a),this.setAttribute("position",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.points,t.segments,t.phiStart,t.phiLength)}}class Ki extends ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,h=t/o,u=e/l,p=[],x=[],_=[],m=[];for(let f=0;f<d;f++){const E=f*u-r;for(let M=0;M<c;M++){const S=M*h-a;x.push(S,-E,0),_.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){const M=E+c*f,S=E+c*(f+1),R=E+1+c*(f+1),w=E+1+c*f;p.push(M,S,w),p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.widthSegments,t.heightSegments)}}class ya extends ce{constructor(t=.5,e=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],d=[];let h=t;const u=(e-t)/i,p=new U,x=new Ct;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=a+m/n*r;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,d.push(x.x,x.y)}h+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const E=f+m,M=E,S=E+n+1,R=E+n+2,w=E+1;o.push(M,S,w),o.push(S,R,w)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class sn extends ce{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new U,u=new U,p=[],x=[],_=[],m=[];for(let f=0;f<=n;f++){const E=[],M=f/n;let S=0;f===0&&r===0?S=.5/e:f===n&&l===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){const w=R/e;h.x=-t*Math.cos(i+w*a)*Math.sin(r+M*o),h.y=t*Math.cos(r+M*o),h.z=t*Math.sin(i+w*a)*Math.sin(r+M*o),x.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(w+S,1-M),E.push(c++)}d.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){const M=d[f][E+1],S=d[f][E],R=d[f+1][E],w=d[f+1][E+1];(f!==0||r>0)&&p.push(M,S,w),(f!==n-1||l<Math.PI)&&p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Es extends ce{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],d=new U,h=new U,u=new U;for(let p=0;p<=n;p++)for(let x=0;x<=i;x++){const _=x/i*a,m=p/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(x/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=i;x++){const _=(i+1)*p+x-1,m=(i+1)*(p-1)+x-1,f=(i+1)*(p-1)+x,E=(i+1)*p+x;r.push(_,m,E),r.push(m,f,E)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class He extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jh extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $h extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ma extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kh extends Ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tr=new se,sl=new U,al=new U;class go{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;sl.setFromMatrixPosition(t.matrixWorld),e.position.copy(sl),al.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(al),e.updateMatrixWorld(),tr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Zh extends go{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=xa*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Jh extends Ma{constructor(t,e,n=0,i=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const rl=new se,cs=new U,er=new U;class Qh extends go{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(cs),er.copy(n.position),er.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(er),n.updateMatrixWorld(),i.makeTranslation(-cs.x,-cs.y,-cs.z),rl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,n.coordinateSystem,n.reversedDepth)}}class Jr extends Ma{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class fc extends rc{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class td extends go{constructor(){super(new fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ol extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new td}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ed extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function ll(s,t,e,n){const i=nd(n);switch(e){case $l:return s*t;case so:return s*t/i.components*i.byteLength;case ao:return s*t/i.components*i.byteLength;case ro:return s*t*2/i.components*i.byteLength;case oo:return s*t*2/i.components*i.byteLength;case Kl:return s*t*3/i.components*i.byteLength;case hn:return s*t*4/i.components*i.byteLength;case lo:return s*t*4/i.components*i.byteLength;case aa:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sr:case wr:return Math.max(s,16)*Math.max(t,8)/4;case Mr:case Er:return Math.max(s,8)*Math.max(t,8)/2;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Or:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case kr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Br:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Hr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Gr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vr:case Wr:case Xr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qr:case Yr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jr:case $r:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nd(s){switch(s){case _n:case Xl:return{byteLength:1,components:1};case xs:case ql:case ji:return{byteLength:2,components:1};case no:case io:return{byteLength:2,components:4};case hi:case eo:case xn:return{byteLength:4,components:1};case Yl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:to}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=to);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pc(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function id(s){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,d);else{h.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<h.length;p++){const x=h[u],_=h[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,h[u]=_)}h.length=u+1;for(let p=0,x=h.length;p<x;p++){const _=h[p];s.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ad=`#define PI 3.141592653589793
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
} // validated`,Rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,su=`uniform sampler2D t2D;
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
}`,au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ru=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cu=`#include <common>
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
}`,hu=`#if DEPTH_PACKING == 3200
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
}`,du=`#define DISTANCE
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
}`,uu=`#define DISTANCE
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
}`,fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mu=`uniform float scale;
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
}`,xu=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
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
}`,_u=`uniform vec3 diffuse;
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
}`,vu=`#define LAMBERT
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
}`,bu=`#define LAMBERT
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
}`,yu=`#define MATCAP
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
}`,Mu=`#define MATCAP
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
}`,Su=`#define NORMAL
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
}`,Eu=`#define NORMAL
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
}`,wu=`#define PHONG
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
}`,Tu=`#define PHONG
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
}`,Au=`#define STANDARD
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
}`,Ru=`#define STANDARD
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
}`,Cu=`#define TOON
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
}`,Lu=`#define TOON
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
}`,Pu=`uniform float size;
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
}`,Iu=`uniform vec3 diffuse;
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
}`,Du=`#include <common>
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
}`,Uu=`uniform vec3 color;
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
}`,Nu=`uniform float rotation;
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:sd,alphahash_pars_fragment:ad,alphamap_fragment:rd,alphamap_pars_fragment:od,alphatest_fragment:ld,alphatest_pars_fragment:cd,aomap_fragment:hd,aomap_pars_fragment:dd,batching_pars_vertex:ud,batching_vertex:fd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:xd,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:vd,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Md,color_fragment:Sd,color_pars_fragment:Ed,color_pars_vertex:wd,color_vertex:Td,common:Ad,cube_uv_reflection_fragment:Rd,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Ld,displacementmap_vertex:Pd,emissivemap_fragment:Id,emissivemap_pars_fragment:Dd,colorspace_fragment:Ud,colorspace_pars_fragment:Nd,envmap_fragment:Fd,envmap_common_pars_fragment:Od,envmap_pars_fragment:kd,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:Kd,envmap_vertex:zd,fog_vertex:Hd,fog_pars_vertex:Gd,fog_fragment:Vd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:jd,lights_pars_begin:$d,lights_toon_fragment:Zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:t0,lights_physical_fragment:e0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:a0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:h0,map_pars_fragment:d0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:x0,morphcolor_vertex:g0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:b0,normal_fragment_begin:y0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:E0,normal_vertex:w0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:L0,opaque_fragment:P0,packing:I0,premultiplied_alpha_fragment:D0,project_vertex:U0,dithering_fragment:N0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:H0,shadowmask_pars_fragment:G0,skinbase_vertex:V0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:q0,specularmap_fragment:Y0,specularmap_pars_fragment:j0,tonemapping_fragment:$0,tonemapping_pars_fragment:K0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:Q0,uv_pars_vertex:tu,uv_vertex:eu,worldpos_vertex:nu,background_vert:iu,background_frag:su,backgroundCube_vert:au,backgroundCube_frag:ru,cube_vert:ou,cube_frag:lu,depth_vert:cu,depth_frag:hu,distanceRGBA_vert:du,distanceRGBA_frag:uu,equirect_vert:fu,equirect_frag:pu,linedashed_vert:mu,linedashed_frag:xu,meshbasic_vert:gu,meshbasic_frag:_u,meshlambert_vert:vu,meshlambert_frag:bu,meshmatcap_vert:yu,meshmatcap_frag:Mu,meshnormal_vert:Su,meshnormal_frag:Eu,meshphong_vert:wu,meshphong_frag:Tu,meshphysical_vert:Au,meshphysical_frag:Ru,meshtoon_vert:Cu,meshtoon_frag:Lu,points_vert:Pu,points_frag:Iu,shadow_vert:Du,shadow_frag:Uu,sprite_vert:Nu,sprite_frag:Fu},ot={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},pn={basic:{uniforms:Fe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Fe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Fe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Fe([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Fe([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Fe([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Fe([ot.points,ot.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Fe([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Fe([ot.common,ot.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Fe([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Fe([ot.sprite,ot.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Fe([ot.common,ot.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Fe([ot.lights,ot.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};pn.physical={uniforms:Fe([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Qs={r:0,b:0,g:0},Qn=new vn,Ou=new se;function ku(s,t,e,n,i,a,r){const o=new Ot(0);let l=a===!0?0:1,c,d,h=null,u=0,p=null;function x(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function _(M){let S=!1;const R=x(M);R===null?f(o,l):R&&R.isColor&&(f(R,1),S=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,S){const R=x(S);R&&(R.isCubeTexture||R.mapping===ba)?(d===void 0&&(d=new Yt(new qn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Yi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Qn.copy(S.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ou.makeRotationFromEuler(Qn)),d.material.toneMapped=Kt.getTransfer(R.colorSpace)!==ee,(h!==R||u!==R.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=R,u=R.version,p=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Yt(new Ki(2,2),new Pn({name:"BackgroundMaterial",uniforms:Yi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(R.colorSpace)!==ee,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||u!==R.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=R,u=R.version,p=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,S){M.getRGB(Qs,ac(s)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,S,r)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:_,addToRenderList:m,dispose:E}}function Bu(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(g,T,L,D,B){let G=!1;const X=h(D,L,T);a!==X&&(a=X,c(a.object)),G=p(g,D,L,B),G&&x(g,D,L,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,S(g,T,L,D),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(g){return s.bindVertexArray(g)}function d(g){return s.deleteVertexArray(g)}function h(g,T,L){const D=L.wireframe===!0;let B=n[g.id];B===void 0&&(B={},n[g.id]=B);let G=B[T.id];G===void 0&&(G={},B[T.id]=G);let X=G[D];return X===void 0&&(X=u(l()),G[D]=X),X}function u(g){const T=[],L=[],D=[];for(let B=0;B<e;B++)T[B]=0,L[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:D,object:g,attributes:{},index:null}}function p(g,T,L,D){const B=a.attributes,G=T.attributes;let X=0;const J=L.getAttributes();for(const W in J)if(J[W].location>=0){const rt=B[W];let Mt=G[W];if(Mt===void 0&&(W==="instanceMatrix"&&g.instanceMatrix&&(Mt=g.instanceMatrix),W==="instanceColor"&&g.instanceColor&&(Mt=g.instanceColor)),rt===void 0||rt.attribute!==Mt||Mt&&rt.data!==Mt.data)return!0;X++}return a.attributesNum!==X||a.index!==D}function x(g,T,L,D){const B={},G=T.attributes;let X=0;const J=L.getAttributes();for(const W in J)if(J[W].location>=0){let rt=G[W];rt===void 0&&(W==="instanceMatrix"&&g.instanceMatrix&&(rt=g.instanceMatrix),W==="instanceColor"&&g.instanceColor&&(rt=g.instanceColor));const Mt={};Mt.attribute=rt,rt&&rt.data&&(Mt.data=rt.data),B[W]=Mt,X++}a.attributes=B,a.attributesNum=X,a.index=D}function _(){const g=a.newAttributes;for(let T=0,L=g.length;T<L;T++)g[T]=0}function m(g){f(g,0)}function f(g,T){const L=a.newAttributes,D=a.enabledAttributes,B=a.attributeDivisors;L[g]=1,D[g]===0&&(s.enableVertexAttribArray(g),D[g]=1),B[g]!==T&&(s.vertexAttribDivisor(g,T),B[g]=T)}function E(){const g=a.newAttributes,T=a.enabledAttributes;for(let L=0,D=T.length;L<D;L++)T[L]!==g[L]&&(s.disableVertexAttribArray(L),T[L]=0)}function M(g,T,L,D,B,G,X){X===!0?s.vertexAttribIPointer(g,T,L,B,G):s.vertexAttribPointer(g,T,L,D,B,G)}function S(g,T,L,D){_();const B=D.attributes,G=L.getAttributes(),X=T.defaultAttributeValues;for(const J in G){const W=G[J];if(W.location>=0){let it=B[J];if(it===void 0&&(J==="instanceMatrix"&&g.instanceMatrix&&(it=g.instanceMatrix),J==="instanceColor"&&g.instanceColor&&(it=g.instanceColor)),it!==void 0){const rt=it.normalized,Mt=it.itemSize,qt=t.get(it);if(qt===void 0)continue;const Jt=qt.buffer,re=qt.type,oe=qt.bytesPerElement,Y=re===s.INT||re===s.UNSIGNED_INT||it.gpuType===eo;if(it.isInterleavedBufferAttribute){const K=it.data,ft=K.stride,Ut=it.offset;if(K.isInstancedInterleavedBuffer){for(let vt=0;vt<W.locationSize;vt++)f(W.location+vt,K.meshPerAttribute);g.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<W.locationSize;vt++)m(W.location+vt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let vt=0;vt<W.locationSize;vt++)M(W.location+vt,Mt/W.locationSize,re,rt,ft*oe,(Ut+Mt/W.locationSize*vt)*oe,Y)}else{if(it.isInstancedBufferAttribute){for(let K=0;K<W.locationSize;K++)f(W.location+K,it.meshPerAttribute);g.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let K=0;K<W.locationSize;K++)m(W.location+K);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let K=0;K<W.locationSize;K++)M(W.location+K,Mt/W.locationSize,re,rt,Mt*oe,Mt/W.locationSize*K*oe,Y)}}else if(X!==void 0){const rt=X[J];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(W.location,rt);break;case 3:s.vertexAttrib3fv(W.location,rt);break;case 4:s.vertexAttrib4fv(W.location,rt);break;default:s.vertexAttrib1fv(W.location,rt)}}}}E()}function R(){F();for(const g in n){const T=n[g];for(const L in T){const D=T[L];for(const B in D)d(D[B].object),delete D[B];delete T[L]}delete n[g]}}function w(g){if(n[g.id]===void 0)return;const T=n[g.id];for(const L in T){const D=T[L];for(const B in D)d(D[B].object),delete D[B];delete T[L]}delete n[g.id]}function C(g){for(const T in n){const L=n[T];if(L[g.id]===void 0)continue;const D=L[g.id];for(const B in D)d(D[B].object),delete D[B];delete L[g.id]}}function F(){v(),r=!0,a!==i&&(a=i,c(a.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:F,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function zu(s,t,e){let n;function i(c){n=c}function a(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function r(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=d[x];e.update(p,n,1)}function l(c,d,h,u){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)r(c[x],d[x],u[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let x=0;for(let _=0;_<h;_++)x+=d[_]*u[_];e.update(x,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hu(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==hn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const F=C===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==_n&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xn&&!F)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(It("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:R,maxSamples:w}}function Gu(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new ni,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=s.get(h);if(!i||x===null||x.length===0||a&&!m)a?d(null):c();else{const E=a?0:n,M=E*4;let S=f.clippingState||null;l.value=S,S=d(x,u,M,p);for(let R=0;R!==M;++R)S[R]=e[R];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,x){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,x!==!0||m===null){const f=p+_*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,S=p;M!==_;++M,S+=4)r.copy(h[M]).applyMatrix4(E,o),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Vu(s){let t=new WeakMap;function e(r,o){return o===vr?r.mapping=Wi:o===br&&(r.mapping=Xi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===vr||o===br)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Bh(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const Hn=4,cl=[.125,.215,.35,.446,.526,.582],ai=20,Wu=256,hs=new fc,hl=new Ot;let nr=null,ir=0,sr=0,ar=!1;const Xu=new U;class dl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:o=Xu}=a;nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(nr,ir,sr),this._renderer.xr.enabled=ar,t.scissorTest=!1,Fi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ji,format:hn,colorSpace:qi,depthBuffer:!1},i=ul(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ul(t,e,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=qu(a)),this._blurMaterial=ju(a,t,e)}return i}_compileMaterial(t){const e=new Yt(new ce,t);this._renderer.compile(e,hs)}_sceneToCubeUV(t,e,n,i,a){const l=new ze(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(hl),h.toneMapping=Vn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Yt(new qn,new Le({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let f=!1;const E=t.background;E?E.isColor&&(m.color.copy(E),t.background=null,f=!0):(m.color.copy(hl),f=!0);for(let M=0;M<6;M++){const S=M%3;S===0?(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[M],a.y,a.z)):S===1?(l.up.set(0,0,c[M]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[M],a.z)):(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[M]));const R=this._cubeSize;Fi(i,S*R,M>2?R:0,R,R),h.setRenderTarget(i),f&&h.render(_,l),h.render(t,l)}h.toneMapping=p,h.autoClear=u,t.background=E}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Wi||t.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fl());const a=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Fi(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,hs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,a=this._pingPongRenderTarget;if(this._ggxMaterial===null){const E=3*Math.max(this._cubeSize,16),M=4*this._cubeSize;this._ggxMaterial=Yu(this._lodMax,E,M)}const r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=.05+c*.95,p=h*u,{_lodMax:x}=this,_=this._sizeLods[n],m=3*_*(n>x-Hn?n-x+Hn:0),f=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,Fi(a,m,f,3*_,2*_),i.setRenderTarget(a),i.render(o,hs),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=x-n,Fi(t,m,f,3*_,2*_),i.setRenderTarget(t),i.render(o,hs)}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&ye("blur direction must be either latitudinal or longitudinal!");const d=3,h=this._lodMeshes[i];h.material=c;const u=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*ai-1),_=a/x,m=isFinite(a)?1+Math.floor(d*_):ai;m>ai&&It(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ai}`);const f=[];let E=0;for(let C=0;C<ai;++C){const F=C/_,v=Math.exp(-F*F/2);f.push(v),C===0?E+=v:C<m&&(E+=2*v)}for(let C=0;C<f.length;C++)f[C]=f[C]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=x,u.mipInt.value=M-n;const S=this._sizeLods[i],R=3*S*(i>M-Hn?i-M+Hn:0),w=4*(this._cubeSize-S);Fi(e,R,w,3*S,2*S),l.setRenderTarget(e),l.render(h,hs)}}function qu(s){const t=[],e=[],n=[];let i=s;const a=s-Hn+1+cl.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);t.push(o);let l=1/o;r>s-Hn?l=cl[r-s+Hn-1]:r===0&&(l=0),e.push(l);const c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,x=6,_=3,m=2,f=1,E=new Float32Array(_*x*p),M=new Float32Array(m*x*p),S=new Float32Array(f*x*p);for(let w=0;w<p;w++){const C=w%3*2/3-1,F=w>2?0:-1,v=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];E.set(v,_*x*w),M.set(u,m*x*w);const g=[w,w,w,w,w,w];S.set(g,f*x*w)}const R=new ce;R.setAttribute("position",new Re(E,_)),R.setAttribute("uv",new Re(M,m)),R.setAttribute("faceIndex",new Re(S,f)),n.push(new Yt(R,null)),i>Hn&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function ul(s,t,e){const n=new di(s,t,e);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fi(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Yu(s,t,e){return new Pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wu,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function ju(s,t,e){const n=new Float32Array(ai),i=new U(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function fl(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sa(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function pl(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Sa(){return`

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
	`}function $u(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===vr||l===br,d=l===Wi||l===Xi;if(c||d){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new dl(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&i(p)?(e===null&&(e=new dl(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function i(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Ku(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&bs("WebGLRenderer: "+n+" extension not supported."),i}}}function Zu(s,t,e,n){const i={},a=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",r),delete i[u.id];const p=a.get(u);p&&(t.remove(p),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)t.update(u[p],s.ARRAY_BUFFER)}function c(h){const u=[],p=h.index,x=h.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let M=0,S=E.length;M<S;M+=3){const R=E[M+0],w=E[M+1],C=E[M+2];u.push(R,w,w,C,C,R)}}else if(x!==void 0){const E=x.array;_=x.version;for(let M=0,S=E.length/3-1;M<S;M+=3){const R=M+0,w=M+1,C=M+2;u.push(R,w,w,C,C,R)}}else return;const m=new(Ql(u)?sc:ic)(u,1);m.version=_;const f=a.get(h);f&&t.remove(f),a.set(h,m)}function d(h){const u=a.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Ju(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,p){s.drawElements(n,p,a,u*r),e.update(p,n,1)}function c(u,p,x){x!==0&&(s.drawElementsInstanced(n,p,a,u*r,x),e.update(p,n,x))}function d(u,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,u,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];e.update(m,n,1)}function h(u,p,x,_){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,u,0,_,0,x);let f=0;for(let E=0;E<x;E++)f+=p[E]*_[E];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Qu(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:ye("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function tf(s,t,e){const n=new WeakMap,i=new ie;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let g=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",g)};var p=g;u!==void 0&&u.texture.dispose();const x=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;x===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let R=o.attributes.position.count*S,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const C=new Float32Array(R*w*4*h),F=new tc(C,R,w,h);F.type=xn,F.needsUpdate=!0;const v=S*4;for(let T=0;T<h;T++){const L=f[T],D=E[T],B=M[T],G=R*w*4*T;for(let X=0;X<L.count;X++){const J=X*v;x===!0&&(i.fromBufferAttribute(L,X),C[G+J+0]=i.x,C[G+J+1]=i.y,C[G+J+2]=i.z,C[G+J+3]=0),_===!0&&(i.fromBufferAttribute(D,X),C[G+J+4]=i.x,C[G+J+5]=i.y,C[G+J+6]=i.z,C[G+J+7]=0),m===!0&&(i.fromBufferAttribute(B,X),C[G+J+8]=i.x,C[G+J+9]=i.y,C[G+J+10]=i.z,C[G+J+11]=B.itemSize===4?i.w:1)}}u={count:h,texture:F,size:new Ct(R,w)},n.set(o,u),o.addEventListener("dispose",g)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];const _=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function ef(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}const mc=new De,ml=new dc(1,1),xc=new tc,gc=new Mh,_c=new oc,xl=[],gl=[],_l=new Float32Array(16),vl=new Float32Array(9),bl=new Float32Array(4);function Zi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=xl[i];if(a===void 0&&(a=new Float32Array(i),xl[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ea(s,t){let e=gl[t];e===void 0&&(e=new Int32Array(t),gl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function nf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function sf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function af(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function rf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function of(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;bl.set(n),s.uniformMatrix2fv(this.addr,!1,bl),Te(e,n)}}function lf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;vl.set(n),s.uniformMatrix3fv(this.addr,!1,vl),Te(e,n)}}function cf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;_l.set(n),s.uniformMatrix4fv(this.addr,!1,_l),Te(e,n)}}function hf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function df(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function uf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function ff(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function pf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function mf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function xf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function gf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function _f(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(ml.compareFunction=Jl,a=ml):a=mc,e.setTexture2D(t||a,i)}function vf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gc,i)}function bf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_c,i)}function yf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xc,i)}function Mf(s){switch(s){case 5126:return nf;case 35664:return sf;case 35665:return af;case 35666:return rf;case 35674:return of;case 35675:return lf;case 35676:return cf;case 5124:case 35670:return hf;case 35667:case 35671:return df;case 35668:case 35672:return uf;case 35669:case 35673:return ff;case 5125:return pf;case 36294:return mf;case 36295:return xf;case 36296:return gf;case 35678:case 36198:case 36298:case 36306:case 35682:return _f;case 35679:case 36299:case 36307:return vf;case 35680:case 36300:case 36308:case 36293:return bf;case 36289:case 36303:case 36311:case 36292:return yf}}function Sf(s,t){s.uniform1fv(this.addr,t)}function Ef(s,t){const e=Zi(t,this.size,2);s.uniform2fv(this.addr,e)}function wf(s,t){const e=Zi(t,this.size,3);s.uniform3fv(this.addr,e)}function Tf(s,t){const e=Zi(t,this.size,4);s.uniform4fv(this.addr,e)}function Af(s,t){const e=Zi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rf(s,t){const e=Zi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Cf(s,t){const e=Zi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lf(s,t){s.uniform1iv(this.addr,t)}function Pf(s,t){s.uniform2iv(this.addr,t)}function If(s,t){s.uniform3iv(this.addr,t)}function Df(s,t){s.uniform4iv(this.addr,t)}function Uf(s,t){s.uniform1uiv(this.addr,t)}function Nf(s,t){s.uniform2uiv(this.addr,t)}function Ff(s,t){s.uniform3uiv(this.addr,t)}function Of(s,t){s.uniform4uiv(this.addr,t)}function kf(s,t,e){const n=this.cache,i=t.length,a=Ea(e,i);we(n,a)||(s.uniform1iv(this.addr,a),Te(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||mc,a[r])}function Bf(s,t,e){const n=this.cache,i=t.length,a=Ea(e,i);we(n,a)||(s.uniform1iv(this.addr,a),Te(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||gc,a[r])}function zf(s,t,e){const n=this.cache,i=t.length,a=Ea(e,i);we(n,a)||(s.uniform1iv(this.addr,a),Te(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||_c,a[r])}function Hf(s,t,e){const n=this.cache,i=t.length,a=Ea(e,i);we(n,a)||(s.uniform1iv(this.addr,a),Te(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||xc,a[r])}function Gf(s){switch(s){case 5126:return Sf;case 35664:return Ef;case 35665:return wf;case 35666:return Tf;case 35674:return Af;case 35675:return Rf;case 35676:return Cf;case 5124:case 35670:return Lf;case 35667:case 35671:return Pf;case 35668:case 35672:return If;case 35669:case 35673:return Df;case 5125:return Uf;case 36294:return Nf;case 36295:return Ff;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return kf;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return zf;case 36289:case 36303:case 36311:case 36292:return Hf}}class Vf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mf(e.type)}}class Wf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gf(e.type)}}class Xf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const rr=/(\w+)(\])?(\[|\.)?/g;function yl(s,t){s.seq.push(t),s.map[t.id]=t}function qf(s,t,e){const n=s.name,i=n.length;for(rr.lastIndex=0;;){const a=rr.exec(n),r=rr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){yl(e,c===void 0?new Vf(o,s,t):new Wf(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Xf(o),yl(e,h)),e=h}}}class ca{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);qf(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Ml(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Yf=37297;let jf=0;function $f(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Sl=new Nt;function Kf(s){Kt._getMatrix(Sl,Kt.workingColorSpace,s);const t=`mat3( ${Sl.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case ua:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function El(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+$f(s.getShaderSource(t),o)}else return a}function Zf(s,t){const e=Kf(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jf(s,t){let e;switch(t){case Zc:e="Linear";break;case Jc:e="Reinhard";break;case Qc:e="Cineon";break;case Vl:e="ACESFilmic";break;case eh:e="AgX";break;case nh:e="Neutral";break;case th:e="Custom";break;default:It("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ta=new U;function Qf(){Kt.getLuminanceCoefficients(ta);const s=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function ep(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function np(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ps(s){return s!==""}function wl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qr(s){return s.replace(ip,ap)}const sp=new Map;function ap(s,t){let e=Ft[t];if(e===void 0){const n=sp.get(t);if(n!==void 0)e=Ft[n],It('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qr(e)}const rp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Al(s){return s.replace(rp,op)}function op(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Rl(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===cr?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function cp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Wi:case Xi:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xi:t="ENVMAP_MODE_REFRACTION";break}return t}function dp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gl:t="ENVMAP_BLENDING_MULTIPLY";break;case $c:t="ENVMAP_BLENDING_MIX";break;case Kc:t="ENVMAP_BLENDING_ADD";break}return t}function up(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fp(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=lp(e),c=cp(e),d=hp(e),h=dp(e),u=up(e),p=tp(e),x=ep(a),_=i.createProgram();let m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ps).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ps).join(`
`),f.length>0&&(f+=`
`)):(m=[Rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),f=[Rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Jf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Zf("linearToOutputTexel",e.outputColorSpace),Qf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),r=Qr(r),r=wl(r,e),r=Tl(r,e),o=Qr(o),o=wl(o,e),o=Tl(o,e),r=Al(r),o=Al(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Co?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Co?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=E+m+r,S=E+f+o,R=Ml(i,i.VERTEX_SHADER,M),w=Ml(i,i.FRAGMENT_SHADER,S);i.attachShader(_,R),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(T){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(_)||"",D=i.getShaderInfoLog(R)||"",B=i.getShaderInfoLog(w)||"",G=L.trim(),X=D.trim(),J=B.trim();let W=!0,it=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,w);else{const rt=El(i,R,"vertex"),Mt=El(i,w,"fragment");ye("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+G+`
`+rt+`
`+Mt)}else G!==""?It("WebGLProgram: Program Info Log:",G):(X===""||J==="")&&(it=!1);it&&(T.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:m},fragmentShader:{log:J,prefix:f}})}i.deleteShader(R),i.deleteShader(w),F=new ca(i,_),v=np(i,_)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=i.getProgramParameter(_,Yf)),g},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let pp=0;class mp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xp(t),e.set(t,n)),n}}class xp{constructor(t){this.id=pp++,this.code=t,this.usedTimes=0}}function gp(s,t,e,n,i,a,r){const o=new ec,l=new mp,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,g,T,L,D){const B=L.fog,G=D.geometry,X=v.isMeshStandardMaterial?L.environment:null,J=(v.isMeshStandardMaterial?e:t).get(v.envMap||X),W=J&&J.mapping===ba?J.image.height:null,it=x[v.type];v.precision!==null&&(p=i.getMaxPrecision(v.precision),p!==v.precision&&It("WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=rt!==void 0?rt.length:0;let qt=0;G.morphAttributes.position!==void 0&&(qt=1),G.morphAttributes.normal!==void 0&&(qt=2),G.morphAttributes.color!==void 0&&(qt=3);let Jt,re,oe,Y;if(it){const Qt=pn[it];Jt=Qt.vertexShader,re=Qt.fragmentShader}else Jt=v.vertexShader,re=v.fragmentShader,l.update(v),oe=l.getVertexShaderID(v),Y=l.getFragmentShaderID(v);const K=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),Ut=D.isInstancedMesh===!0,vt=D.isBatchedMesh===!0,Bt=!!v.map,Ce=!!v.matcap,kt=!!J,ue=!!v.aoMap,P=!!v.lightMap,zt=!!v.bumpMap,Ht=!!v.normalMap,le=!!v.displacementMap,xt=!!v.emissiveMap,xe=!!v.metalnessMap,yt=!!v.roughnessMap,Dt=v.anisotropy>0,A=v.clearcoat>0,b=v.dispersion>0,k=v.iridescence>0,q=v.sheen>0,$=v.transmission>0,V=Dt&&!!v.anisotropyMap,_t=A&&!!v.clearcoatMap,lt=A&&!!v.clearcoatNormalMap,St=A&&!!v.clearcoatRoughnessMap,gt=k&&!!v.iridescenceMap,Z=k&&!!v.iridescenceThicknessMap,nt=q&&!!v.sheenColorMap,At=q&&!!v.sheenRoughnessMap,wt=!!v.specularMap,dt=!!v.specularColorMap,Lt=!!v.specularIntensityMap,I=$&&!!v.transmissionMap,ct=$&&!!v.thicknessMap,st=!!v.gradientMap,at=!!v.alphaMap,Q=v.alphaTest>0,j=!!v.alphaHash,pt=!!v.extensions;let Pt=Vn;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Pt=s.toneMapping);const he={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:Jt,fragmentShader:re,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:vt,batchingColor:vt&&D._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&D.instanceColor!==null,instancingMorph:Ut&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:qi,alphaToCoverage:!!v.alphaToCoverage,map:Bt,matcap:Ce,envMap:kt,envMapMode:kt&&J.mapping,envMapCubeUVHeight:W,aoMap:ue,lightMap:P,bumpMap:zt,normalMap:Ht,displacementMap:u&&le,emissiveMap:xt,normalMapObjectSpace:Ht&&v.normalMapType===rh,normalMapTangentSpace:Ht&&v.normalMapType===Zl,metalnessMap:xe,roughnessMap:yt,anisotropy:Dt,anisotropyMap:V,clearcoat:A,clearcoatMap:_t,clearcoatNormalMap:lt,clearcoatRoughnessMap:St,dispersion:b,iridescence:k,iridescenceMap:gt,iridescenceThicknessMap:Z,sheen:q,sheenColorMap:nt,sheenRoughnessMap:At,specularMap:wt,specularColorMap:dt,specularIntensityMap:Lt,transmission:$,transmissionMap:I,thicknessMap:ct,gradientMap:st,opaque:v.transparent===!1&&v.blending===Gn&&v.alphaToCoverage===!1,alphaMap:at,alphaTest:Q,alphaHash:j,combine:v.combine,mapUv:Bt&&_(v.map.channel),aoMapUv:ue&&_(v.aoMap.channel),lightMapUv:P&&_(v.lightMap.channel),bumpMapUv:zt&&_(v.bumpMap.channel),normalMapUv:Ht&&_(v.normalMap.channel),displacementMapUv:le&&_(v.displacementMap.channel),emissiveMapUv:xt&&_(v.emissiveMap.channel),metalnessMapUv:xe&&_(v.metalnessMap.channel),roughnessMapUv:yt&&_(v.roughnessMap.channel),anisotropyMapUv:V&&_(v.anisotropyMap.channel),clearcoatMapUv:_t&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(v.sheenRoughnessMap.channel),specularMapUv:wt&&_(v.specularMap.channel),specularColorMapUv:dt&&_(v.specularColorMap.channel),specularIntensityMapUv:Lt&&_(v.specularIntensityMap.channel),transmissionMapUv:I&&_(v.transmissionMap.channel),thicknessMapUv:ct&&_(v.thicknessMap.channel),alphaMapUv:at&&_(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ht||Dt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Bt||at),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ft,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:qt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Bt&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===ee,decodeVideoTextureEmissive:xt&&v.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(v.emissiveMap.colorSpace)===ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ge,flipSided:v.side===Ve,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&v.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function f(v){const g=[];if(v.shaderID?g.push(v.shaderID):(g.push(v.customVertexShaderID),g.push(v.customFragmentShaderID)),v.defines!==void 0)for(const T in v.defines)g.push(T),g.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(E(g,v),M(g,v),g.push(s.outputColorSpace)),g.push(v.customProgramCacheKey),g.join()}function E(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapCubeUVHeight),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.morphAttributeCount),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)}function M(v,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),v.push(o.mask)}function S(v){const g=x[v.type];let T;if(g){const L=pn[g];T=Nh.clone(L.uniforms)}else T=v.uniforms;return T}function R(v,g){let T;for(let L=0,D=d.length;L<D;L++){const B=d[L];if(B.cacheKey===g){T=B,++T.usedTimes;break}}return T===void 0&&(T=new fp(s,g,v,a),d.push(T)),T}function w(v){if(--v.usedTimes===0){const g=d.indexOf(v);d[g]=d[d.length-1],d.pop(),v.destroy()}}function C(v){l.remove(v)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:d,dispose:F}}function _p(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function vp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Cl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ll(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(h,u,p,x,_,m){let f=s[t];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},s[t]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=_,f.group=m),t++,f}function o(h,u,p,x,_,m){const f=r(h,u,p,x,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(h,u,p,x,_,m){const f=r(h,u,p,x,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(h,u){e.length>1&&e.sort(h||vp),n.length>1&&n.sort(u||Cl),i.length>1&&i.sort(u||Cl)}function d(){for(let h=t,u=s.length;h<u;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:d,sort:c}}function bp(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Ll,s.set(n,[r])):i>=a.length?(r=new Ll,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function yp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Mp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Sp=0;function Ep(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wp(s){const t=new yp,e=Mp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,a=new se,r=new se;function o(c){let d=0,h=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,x=0,_=0,m=0,f=0,E=0,M=0,S=0,R=0,w=0,C=0;c.sort(Ep);for(let v=0,g=c.length;v<g;v++){const T=c[v],L=T.color,D=T.intensity,B=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=L.r*D,h+=L.g*D,u+=L.b*D;else if(T.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(T.sh.coefficients[X],D);C++}else if(T.isDirectionalLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const J=T.shadow,W=e.get(T);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=T.shadow.matrix,E++}n.directional[p]=X,p++}else if(T.isSpotLight){const X=t.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(L).multiplyScalar(D),X.distance=B,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,n.spot[_]=X;const J=T.shadow;if(T.map&&(n.spotLightMap[R]=T.map,R++,J.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[_]=J.matrix,T.castShadow){const W=e.get(T);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=G,S++}_++}else if(T.isRectAreaLight){const X=t.get(T);X.color.copy(L).multiplyScalar(D),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=X,m++}else if(T.isPointLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),X.distance=T.distance,X.decay=T.decay,T.castShadow){const J=T.shadow,W=e.get(T);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=T.shadow.matrix,M++}n.point[x]=X,x++}else if(T.isHemisphereLight){const X=t.get(T);X.skyColor.copy(T.color).multiplyScalar(D),X.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[f]=X,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const F=n.hash;(F.directionalLength!==p||F.pointLength!==x||F.spotLength!==_||F.rectAreaLength!==m||F.hemiLength!==f||F.numDirectionalShadows!==E||F.numPointShadows!==M||F.numSpotShadows!==S||F.numSpotMaps!==R||F.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=S+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,F.directionalLength=p,F.pointLength=x,F.spotLength=_,F.rectAreaLength=m,F.hemiLength=f,F.numDirectionalShadows=E,F.numPointShadows=M,F.numSpotShadows=S,F.numSpotMaps=R,F.numLightProbes=C,n.version=Sp++)}function l(c,d){let h=0,u=0,p=0,x=0,_=0;const m=d.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const M=c[f];if(M.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),h++}else if(M.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Pl(s){const t=new wp(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function a(d){e.push(d)}function r(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Tp(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Pl(s),t.set(i,[o])):a>=r.length?(o=new Pl(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ap=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rp=`uniform sampler2D shadow_pass;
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
}`;function Cp(s,t,e){let n=new fo;const i=new Ct,a=new Ct,r=new ie,o=new jh({depthPacking:ah}),l=new $h,c={},d=e.maxTextureSize,h={[Ln]:Ve,[Ve]:Ln,[Ge]:Ge},u=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Ap,fragmentShader:Rp}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const x=new ce;x.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Yt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let f=this.type;this.render=function(w,C,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=s.getRenderTarget(),g=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Rn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=f!==Tn&&this.type===Tn,B=f===Tn&&this.type!==Tn;for(let G=0,X=w.length;G<X;G++){const J=w[G],W=J.shadow;if(W===void 0){It("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const it=W.getFrameExtents();if(i.multiply(it),a.copy(W.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/it.x),i.x=a.x*it.x,W.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/it.y),i.y=a.y*it.y,W.mapSize.y=a.y)),W.map===null||D===!0||B===!0){const Mt=this.type!==Tn?{minFilter:$e,magFilter:$e}:{};W.map!==null&&W.map.dispose(),W.map=new di(i.x,i.y,Mt),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const rt=W.getViewportCount();for(let Mt=0;Mt<rt;Mt++){const qt=W.getViewport(Mt);r.set(a.x*qt.x,a.y*qt.y,a.x*qt.z,a.y*qt.w),L.viewport(r),W.updateMatrices(J,Mt),n=W.getFrustum(),S(C,F,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Tn&&E(W,F),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(v,g,T)};function E(w,C){const F=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new di(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(C,null,F,u,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(C,null,F,p,_,null)}function M(w,C,F,v){let g=null;const T=F.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)g=T;else if(g=F.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const L=g.uuid,D=C.uuid;let B=c[L];B===void 0&&(B={},c[L]=B);let G=B[D];G===void 0&&(G=g.clone(),B[D]=G,C.addEventListener("dispose",R)),g=G}if(g.visible=C.visible,g.wireframe=C.wireframe,v===Tn?g.side=C.shadowSide!==null?C.shadowSide:C.side:g.side=C.shadowSide!==null?C.shadowSide:h[C.side],g.alphaMap=C.alphaMap,g.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,g.map=C.map,g.clipShadows=C.clipShadows,g.clippingPlanes=C.clippingPlanes,g.clipIntersection=C.clipIntersection,g.displacementMap=C.displacementMap,g.displacementScale=C.displacementScale,g.displacementBias=C.displacementBias,g.wireframeLinewidth=C.wireframeLinewidth,g.linewidth=C.linewidth,F.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const L=s.properties.get(g);L.light=F}return g}function S(w,C,F,v,g){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&g===Tn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld);const D=t.update(w),B=w.material;if(Array.isArray(B)){const G=D.groups;for(let X=0,J=G.length;X<J;X++){const W=G[X],it=B[W.materialIndex];if(it&&it.visible){const rt=M(w,it,v,g);w.onBeforeShadow(s,w,C,F,D,rt,W),s.renderBufferDirect(F,null,D,rt,w,W),w.onAfterShadow(s,w,C,F,D,rt,W)}}}else if(B.visible){const G=M(w,B,v,g);w.onBeforeShadow(s,w,C,F,D,G,null),s.renderBufferDirect(F,null,D,G,w,null),w.onAfterShadow(s,w,C,F,D,G,null)}}const L=w.children;for(let D=0,B=L.length;D<B;D++)S(L[D],C,F,v,g)}function R(w){w.target.removeEventListener("dispose",R);for(const F in c){const v=c[F],g=w.target.uuid;g in v&&(v[g].dispose(),delete v[g])}}}const Lp={[ur]:fr,[pr]:gr,[mr]:_r,[Vi]:xr,[fr]:ur,[gr]:pr,[_r]:mr,[xr]:Vi};function Pp(s,t){function e(){let I=!1;const ct=new ie;let st=null;const at=new ie(0,0,0,0);return{setMask:function(Q){st!==Q&&!I&&(s.colorMask(Q,Q,Q,Q),st=Q)},setLocked:function(Q){I=Q},setClear:function(Q,j,pt,Pt,he){he===!0&&(Q*=Pt,j*=Pt,pt*=Pt),ct.set(Q,j,pt,Pt),at.equals(ct)===!1&&(s.clearColor(Q,j,pt,Pt),at.copy(ct))},reset:function(){I=!1,st=null,at.set(-1,0,0,0)}}}function n(){let I=!1,ct=!1,st=null,at=null,Q=null;return{setReversed:function(j){if(ct!==j){const pt=t.get("EXT_clip_control");j?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),ct=j;const Pt=Q;Q=null,this.setClear(Pt)}},getReversed:function(){return ct},setTest:function(j){j?K(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(j){st!==j&&!I&&(s.depthMask(j),st=j)},setFunc:function(j){if(ct&&(j=Lp[j]),at!==j){switch(j){case ur:s.depthFunc(s.NEVER);break;case fr:s.depthFunc(s.ALWAYS);break;case pr:s.depthFunc(s.LESS);break;case Vi:s.depthFunc(s.LEQUAL);break;case mr:s.depthFunc(s.EQUAL);break;case xr:s.depthFunc(s.GEQUAL);break;case gr:s.depthFunc(s.GREATER);break;case _r:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=j}},setLocked:function(j){I=j},setClear:function(j){Q!==j&&(ct&&(j=1-j),s.clearDepth(j),Q=j)},reset:function(){I=!1,st=null,at=null,Q=null,ct=!1}}}function i(){let I=!1,ct=null,st=null,at=null,Q=null,j=null,pt=null,Pt=null,he=null;return{setTest:function(Qt){I||(Qt?K(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(Qt){ct!==Qt&&!I&&(s.stencilMask(Qt),ct=Qt)},setFunc:function(Qt,un,an){(st!==Qt||at!==un||Q!==an)&&(s.stencilFunc(Qt,un,an),st=Qt,at=un,Q=an)},setOp:function(Qt,un,an){(j!==Qt||pt!==un||Pt!==an)&&(s.stencilOp(Qt,un,an),j=Qt,pt=un,Pt=an)},setLocked:function(Qt){I=Qt},setClear:function(Qt){he!==Qt&&(s.clearStencil(Qt),he=Qt)},reset:function(){I=!1,ct=null,st=null,at=null,Q=null,j=null,pt=null,Pt=null,he=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,p=[],x=null,_=!1,m=null,f=null,E=null,M=null,S=null,R=null,w=null,C=new Ot(0,0,0),F=0,v=!1,g=null,T=null,L=null,D=null,B=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=J>=2);let it=null,rt={};const Mt=s.getParameter(s.SCISSOR_BOX),qt=s.getParameter(s.VIEWPORT),Jt=new ie().fromArray(Mt),re=new ie().fromArray(qt);function oe(I,ct,st,at){const Q=new Uint8Array(4),j=s.createTexture();s.bindTexture(I,j),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pt=0;pt<st;pt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(ct+pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return j}const Y={};Y[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),K(s.DEPTH_TEST),r.setFunc(Vi),zt(!1),Ht(wo),K(s.CULL_FACE),ue(Rn);function K(I){d[I]!==!0&&(s.enable(I),d[I]=!0)}function ft(I){d[I]!==!1&&(s.disable(I),d[I]=!1)}function Ut(I,ct){return h[I]!==ct?(s.bindFramebuffer(I,ct),h[I]=ct,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ct),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function vt(I,ct){let st=p,at=!1;if(I){st=u.get(ct),st===void 0&&(st=[],u.set(ct,st));const Q=I.textures;if(st.length!==Q.length||st[0]!==s.COLOR_ATTACHMENT0){for(let j=0,pt=Q.length;j<pt;j++)st[j]=s.COLOR_ATTACHMENT0+j;st.length=Q.length,at=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,at=!0);at&&s.drawBuffers(st)}function Bt(I){return x!==I?(s.useProgram(I),x=I,!0):!1}const Ce={[ii]:s.FUNC_ADD,[Ic]:s.FUNC_SUBTRACT,[Dc]:s.FUNC_REVERSE_SUBTRACT};Ce[Uc]=s.MIN,Ce[Nc]=s.MAX;const kt={[Fc]:s.ZERO,[Oc]:s.ONE,[kc]:s.SRC_COLOR,[hr]:s.SRC_ALPHA,[Wc]:s.SRC_ALPHA_SATURATE,[Gc]:s.DST_COLOR,[zc]:s.DST_ALPHA,[Bc]:s.ONE_MINUS_SRC_COLOR,[dr]:s.ONE_MINUS_SRC_ALPHA,[Vc]:s.ONE_MINUS_DST_COLOR,[Hc]:s.ONE_MINUS_DST_ALPHA,[Xc]:s.CONSTANT_COLOR,[qc]:s.ONE_MINUS_CONSTANT_COLOR,[Yc]:s.CONSTANT_ALPHA,[jc]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(I,ct,st,at,Q,j,pt,Pt,he,Qt){if(I===Rn){_===!0&&(ft(s.BLEND),_=!1);return}if(_===!1&&(K(s.BLEND),_=!0),I!==Pc){if(I!==m||Qt!==v){if((f!==ii||S!==ii)&&(s.blendEquation(s.FUNC_ADD),f=ii,S=ii),Qt)switch(I){case Gn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pe:s.blendFunc(s.ONE,s.ONE);break;case To:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ao:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ye("WebGLState: Invalid blending: ",I);break}else switch(I){case Gn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case To:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ao:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",I);break}E=null,M=null,R=null,w=null,C.set(0,0,0),F=0,m=I,v=Qt}return}Q=Q||ct,j=j||st,pt=pt||at,(ct!==f||Q!==S)&&(s.blendEquationSeparate(Ce[ct],Ce[Q]),f=ct,S=Q),(st!==E||at!==M||j!==R||pt!==w)&&(s.blendFuncSeparate(kt[st],kt[at],kt[j],kt[pt]),E=st,M=at,R=j,w=pt),(Pt.equals(C)===!1||he!==F)&&(s.blendColor(Pt.r,Pt.g,Pt.b,he),C.copy(Pt),F=he),m=I,v=!1}function P(I,ct){I.side===Ge?ft(s.CULL_FACE):K(s.CULL_FACE);let st=I.side===Ve;ct&&(st=!st),zt(st),I.blending===Gn&&I.transparent===!1?ue(Rn):ue(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const at=I.stencilWrite;o.setTest(at),at&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(I){g!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),g=I)}function Ht(I){I!==Cc?(K(s.CULL_FACE),I!==T&&(I===wo?s.cullFace(s.BACK):I===Lc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),T=I}function le(I){I!==L&&(X&&s.lineWidth(I),L=I)}function xt(I,ct,st){I?(K(s.POLYGON_OFFSET_FILL),(D!==ct||B!==st)&&(s.polygonOffset(ct,st),D=ct,B=st)):ft(s.POLYGON_OFFSET_FILL)}function xe(I){I?K(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function yt(I){I===void 0&&(I=s.TEXTURE0+G-1),it!==I&&(s.activeTexture(I),it=I)}function Dt(I,ct,st){st===void 0&&(it===null?st=s.TEXTURE0+G-1:st=it);let at=rt[st];at===void 0&&(at={type:void 0,texture:void 0},rt[st]=at),(at.type!==I||at.texture!==ct)&&(it!==st&&(s.activeTexture(st),it=st),s.bindTexture(I,ct||Y[I]),at.type=I,at.texture=ct)}function A(){const I=rt[it];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function k(){try{s.compressedTexImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function q(){try{s.texSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function $(){try{s.texSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function V(){try{s.compressedTexSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function _t(){try{s.compressedTexSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function lt(){try{s.texStorage2D(...arguments)}catch(I){I("WebGLState:",I)}}function St(){try{s.texStorage3D(...arguments)}catch(I){I("WebGLState:",I)}}function gt(){try{s.texImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Z(){try{s.texImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function nt(I){Jt.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Jt.copy(I))}function At(I){re.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),re.copy(I))}function wt(I,ct){let st=c.get(ct);st===void 0&&(st=new WeakMap,c.set(ct,st));let at=st.get(I);at===void 0&&(at=s.getUniformBlockIndex(ct,I.name),st.set(I,at))}function dt(I,ct){const at=c.get(ct).get(I);l.get(ct)!==at&&(s.uniformBlockBinding(ct,at,I.__bindingPointIndex),l.set(ct,at))}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},it=null,rt={},h={},u=new WeakMap,p=[],x=null,_=!1,m=null,f=null,E=null,M=null,S=null,R=null,w=null,C=new Ot(0,0,0),F=0,v=!1,g=null,T=null,L=null,D=null,B=null,Jt.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:K,disable:ft,bindFramebuffer:Ut,drawBuffers:vt,useProgram:Bt,setBlending:ue,setMaterial:P,setFlipSided:zt,setCullFace:Ht,setLineWidth:le,setPolygonOffset:xt,setScissorTest:xe,activeTexture:yt,bindTexture:Dt,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:gt,texImage3D:Z,updateUBOMapping:wt,uniformBlockBinding:dt,texStorage2D:lt,texStorage3D:St,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:V,compressedTexSubImage3D:_t,scissor:nt,viewport:At,reset:Lt}}function Ip(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,b){return p?new OffscreenCanvas(A,b):pa("canvas")}function _(A,b,k){let q=1;const $=Dt(A);if(($.width>k||$.height>k)&&(q=k/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const V=Math.floor(q*$.width),_t=Math.floor(q*$.height);h===void 0&&(h=x(V,_t));const lt=b?x(V,_t):h;return lt.width=V,lt.height=_t,lt.getContext("2d").drawImage(A,0,0,V,_t),It("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+V+"x"+_t+")."),lt}else return"data"in A&&It("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,b,k,q,$=!1){if(A!==null){if(s[A]!==void 0)return s[A];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let V=b;if(b===s.RED&&(k===s.FLOAT&&(V=s.R32F),k===s.HALF_FLOAT&&(V=s.R16F),k===s.UNSIGNED_BYTE&&(V=s.R8)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(V=s.R8UI),k===s.UNSIGNED_SHORT&&(V=s.R16UI),k===s.UNSIGNED_INT&&(V=s.R32UI),k===s.BYTE&&(V=s.R8I),k===s.SHORT&&(V=s.R16I),k===s.INT&&(V=s.R32I)),b===s.RG&&(k===s.FLOAT&&(V=s.RG32F),k===s.HALF_FLOAT&&(V=s.RG16F),k===s.UNSIGNED_BYTE&&(V=s.RG8)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(V=s.RG8UI),k===s.UNSIGNED_SHORT&&(V=s.RG16UI),k===s.UNSIGNED_INT&&(V=s.RG32UI),k===s.BYTE&&(V=s.RG8I),k===s.SHORT&&(V=s.RG16I),k===s.INT&&(V=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(V=s.RGB8UI),k===s.UNSIGNED_SHORT&&(V=s.RGB16UI),k===s.UNSIGNED_INT&&(V=s.RGB32UI),k===s.BYTE&&(V=s.RGB8I),k===s.SHORT&&(V=s.RGB16I),k===s.INT&&(V=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),k===s.UNSIGNED_INT&&(V=s.RGBA32UI),k===s.BYTE&&(V=s.RGBA8I),k===s.SHORT&&(V=s.RGBA16I),k===s.INT&&(V=s.RGBA32I)),b===s.RGB&&(k===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),b===s.RGBA){const _t=$?ua:Kt.getTransfer(q);k===s.FLOAT&&(V=s.RGBA32F),k===s.HALF_FLOAT&&(V=s.RGBA16F),k===s.UNSIGNED_BYTE&&(V=_t===ee?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function S(A,b){let k;return A?b===null||b===hi||b===gs?k=s.DEPTH24_STENCIL8:b===xn?k=s.DEPTH32F_STENCIL8:b===xs&&(k=s.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hi||b===gs?k=s.DEPTH_COMPONENT24:b===xn?k=s.DEPTH_COMPONENT32F:b===xs&&(k=s.DEPTH_COMPONENT16),k}function R(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){const b=A.target;b.removeEventListener("dispose",w),F(b),b.isVideoTexture&&d.delete(b)}function C(A){const b=A.target;b.removeEventListener("dispose",C),g(b)}function F(A){const b=n.get(A);if(b.__webglInit===void 0)return;const k=A.source,q=u.get(k);if(q){const $=q[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&v(A),Object.keys(q).length===0&&u.delete(k)}n.remove(A)}function v(A){const b=n.get(A);s.deleteTexture(b.__webglTexture);const k=A.source,q=u.get(k);delete q[b.__cacheKey],r.memory.textures--}function g(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let $=0;$<b.__webglFramebuffer[q].length;$++)s.deleteFramebuffer(b.__webglFramebuffer[q][$]);else s.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)s.deleteFramebuffer(b.__webglFramebuffer[q]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=A.textures;for(let q=0,$=k.length;q<$;q++){const V=n.get(k[q]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),r.memory.textures--),n.remove(k[q])}n.remove(A)}let T=0;function L(){T=0}function D(){const A=T;return A>=i.maxTextures&&It("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),T+=1,A}function B(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function G(A,b){const k=n.get(A);if(A.isVideoTexture&&xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const q=A.image;if(q===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,A,b);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function X(A,b){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Y(k,A,b);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function J(A,b){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Y(k,A,b);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function W(A,b){const k=n.get(A);if(A.version>0&&k.__version!==A.version){K(k,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}const it={[da]:s.REPEAT,[An]:s.CLAMP_TO_EDGE,[yr]:s.MIRRORED_REPEAT},rt={[$e]:s.NEAREST,[ih]:s.NEAREST_MIPMAP_NEAREST,[As]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Aa]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},Mt={[oh]:s.NEVER,[fh]:s.ALWAYS,[lh]:s.LESS,[Jl]:s.LEQUAL,[ch]:s.EQUAL,[uh]:s.GEQUAL,[hh]:s.GREATER,[dh]:s.NOTEQUAL};function qt(A,b){if(b.type===xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===nn||b.magFilter===Aa||b.magFilter===As||b.magFilter===oi||b.minFilter===nn||b.minFilter===Aa||b.minFilter===As||b.minFilter===oi)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,it[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,it[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,it[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,rt[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==As&&b.minFilter!==oi||b.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));const q=b.source;let $=u.get(q);$===void 0&&($={},u.set(q,$));const V=B(b);if(V!==A.__cacheKey){$[V]===void 0&&($[V]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,k=!0),$[V].usedTimes++;const _t=$[A.__cacheKey];_t!==void 0&&($[A.__cacheKey].usedTimes--,_t.usedTimes===0&&v(b)),A.__cacheKey=V,A.__webglTexture=$[V].texture}return k}function re(A,b,k){return Math.floor(Math.floor(A/k)/b)}function oe(A,b,k,q){const V=A.updateRanges;if(V.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,k,q,b.data);else{V.sort((Z,nt)=>Z.start-nt.start);let _t=0;for(let Z=1;Z<V.length;Z++){const nt=V[_t],At=V[Z],wt=nt.start+nt.count,dt=re(At.start,b.width,4),Lt=re(nt.start,b.width,4);At.start<=wt+1&&dt===Lt&&re(At.start+At.count-1,b.width,4)===dt?nt.count=Math.max(nt.count,At.start+At.count-nt.start):(++_t,V[_t]=At)}V.length=_t+1;const lt=s.getParameter(s.UNPACK_ROW_LENGTH),St=s.getParameter(s.UNPACK_SKIP_PIXELS),gt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Z=0,nt=V.length;Z<nt;Z++){const At=V[Z],wt=Math.floor(At.start/4),dt=Math.ceil(At.count/4),Lt=wt%b.width,I=Math.floor(wt/b.width),ct=dt,st=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),e.texSubImage2D(s.TEXTURE_2D,0,Lt,I,ct,st,k,q,b.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,lt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,St),s.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function Y(A,b,k){let q=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=s.TEXTURE_3D);const $=Jt(A,b),V=b.source;e.bindTexture(q,A.__webglTexture,s.TEXTURE0+k);const _t=n.get(V);if(V.version!==_t.__version||$===!0){e.activeTexture(s.TEXTURE0+k);const lt=Kt.getPrimaries(Kt.workingColorSpace),St=b.colorSpace===Bn?null:Kt.getPrimaries(b.colorSpace),gt=b.colorSpace===Bn||lt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Z=_(b.image,!1,i.maxTextureSize);Z=yt(b,Z);const nt=a.convert(b.format,b.colorSpace),At=a.convert(b.type);let wt=M(b.internalFormat,nt,At,b.colorSpace,b.isVideoTexture);qt(q,b);let dt;const Lt=b.mipmaps,I=b.isVideoTexture!==!0,ct=_t.__version===void 0||$===!0,st=V.dataReady,at=R(b,Z);if(b.isDepthTexture)wt=S(b.format===vs,b.type),ct&&(I?e.texStorage2D(s.TEXTURE_2D,1,wt,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,wt,Z.width,Z.height,0,nt,At,null));else if(b.isDataTexture)if(Lt.length>0){I&&ct&&e.texStorage2D(s.TEXTURE_2D,at,wt,Lt[0].width,Lt[0].height);for(let Q=0,j=Lt.length;Q<j;Q++)dt=Lt[Q],I?st&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,dt.width,dt.height,nt,At,dt.data):e.texImage2D(s.TEXTURE_2D,Q,wt,dt.width,dt.height,0,nt,At,dt.data);b.generateMipmaps=!1}else I?(ct&&e.texStorage2D(s.TEXTURE_2D,at,wt,Z.width,Z.height),st&&oe(b,Z,nt,At)):e.texImage2D(s.TEXTURE_2D,0,wt,Z.width,Z.height,0,nt,At,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){I&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,wt,Lt[0].width,Lt[0].height,Z.depth);for(let Q=0,j=Lt.length;Q<j;Q++)if(dt=Lt[Q],b.format!==hn)if(nt!==null)if(I){if(st)if(b.layerUpdates.size>0){const pt=ll(dt.width,dt.height,b.format,b.type);for(const Pt of b.layerUpdates){const he=dt.data.subarray(Pt*pt/dt.data.BYTES_PER_ELEMENT,(Pt+1)*pt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Pt,dt.width,dt.height,1,nt,he)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,dt.width,dt.height,Z.depth,nt,dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,wt,dt.width,dt.height,Z.depth,0,dt.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?st&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,dt.width,dt.height,Z.depth,nt,At,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,wt,dt.width,dt.height,Z.depth,0,nt,At,dt.data)}else{I&&ct&&e.texStorage2D(s.TEXTURE_2D,at,wt,Lt[0].width,Lt[0].height);for(let Q=0,j=Lt.length;Q<j;Q++)dt=Lt[Q],b.format!==hn?nt!==null?I?st&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,dt.width,dt.height,nt,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,wt,dt.width,dt.height,0,dt.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?st&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,dt.width,dt.height,nt,At,dt.data):e.texImage2D(s.TEXTURE_2D,Q,wt,dt.width,dt.height,0,nt,At,dt.data)}else if(b.isDataArrayTexture)if(I){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,wt,Z.width,Z.height,Z.depth),st)if(b.layerUpdates.size>0){const Q=ll(Z.width,Z.height,b.format,b.type);for(const j of b.layerUpdates){const pt=Z.data.subarray(j*Q/Z.data.BYTES_PER_ELEMENT,(j+1)*Q/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,Z.width,Z.height,1,nt,At,pt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,nt,At,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,Z.width,Z.height,Z.depth,0,nt,At,Z.data);else if(b.isData3DTexture)I?(ct&&e.texStorage3D(s.TEXTURE_3D,at,wt,Z.width,Z.height,Z.depth),st&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,nt,At,Z.data)):e.texImage3D(s.TEXTURE_3D,0,wt,Z.width,Z.height,Z.depth,0,nt,At,Z.data);else if(b.isFramebufferTexture){if(ct)if(I)e.texStorage2D(s.TEXTURE_2D,at,wt,Z.width,Z.height);else{let Q=Z.width,j=Z.height;for(let pt=0;pt<at;pt++)e.texImage2D(s.TEXTURE_2D,pt,wt,Q,j,0,nt,At,null),Q>>=1,j>>=1}}else if(Lt.length>0){if(I&&ct){const Q=Dt(Lt[0]);e.texStorage2D(s.TEXTURE_2D,at,wt,Q.width,Q.height)}for(let Q=0,j=Lt.length;Q<j;Q++)dt=Lt[Q],I?st&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,nt,At,dt):e.texImage2D(s.TEXTURE_2D,Q,wt,nt,At,dt);b.generateMipmaps=!1}else if(I){if(ct){const Q=Dt(Z);e.texStorage2D(s.TEXTURE_2D,at,wt,Q.width,Q.height)}st&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt,At,Z)}else e.texImage2D(s.TEXTURE_2D,0,wt,nt,At,Z);m(b)&&f(q),_t.__version=V.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function K(A,b,k){if(b.image.length!==6)return;const q=Jt(A,b),$=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const V=n.get($);if($.version!==V.__version||q===!0){e.activeTexture(s.TEXTURE0+k);const _t=Kt.getPrimaries(Kt.workingColorSpace),lt=b.colorSpace===Bn?null:Kt.getPrimaries(b.colorSpace),St=b.colorSpace===Bn||_t===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const gt=b.isCompressedTexture||b.image[0].isCompressedTexture,Z=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let j=0;j<6;j++)!gt&&!Z?nt[j]=_(b.image[j],!0,i.maxCubemapSize):nt[j]=Z?b.image[j].image:b.image[j],nt[j]=yt(b,nt[j]);const At=nt[0],wt=a.convert(b.format,b.colorSpace),dt=a.convert(b.type),Lt=M(b.internalFormat,wt,dt,b.colorSpace),I=b.isVideoTexture!==!0,ct=V.__version===void 0||q===!0,st=$.dataReady;let at=R(b,At);qt(s.TEXTURE_CUBE_MAP,b);let Q;if(gt){I&&ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Lt,At.width,At.height);for(let j=0;j<6;j++){Q=nt[j].mipmaps;for(let pt=0;pt<Q.length;pt++){const Pt=Q[pt];b.format!==hn?wt!==null?I?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,Pt.width,Pt.height,wt,Pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Lt,Pt.width,Pt.height,0,Pt.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,Pt.width,Pt.height,wt,dt,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Lt,Pt.width,Pt.height,0,wt,dt,Pt.data)}}}else{if(Q=b.mipmaps,I&&ct){Q.length>0&&at++;const j=Dt(nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Lt,j.width,j.height)}for(let j=0;j<6;j++)if(Z){I?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,nt[j].width,nt[j].height,wt,dt,nt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Lt,nt[j].width,nt[j].height,0,wt,dt,nt[j].data);for(let pt=0;pt<Q.length;pt++){const he=Q[pt].image[j].image;I?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,he.width,he.height,wt,dt,he.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Lt,he.width,he.height,0,wt,dt,he.data)}}else{I?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,wt,dt,nt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Lt,wt,dt,nt[j]);for(let pt=0;pt<Q.length;pt++){const Pt=Q[pt];I?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,wt,dt,Pt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Lt,wt,dt,Pt.image[j])}}}m(b)&&f(s.TEXTURE_CUBE_MAP),V.__version=$.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ft(A,b,k,q,$,V){const _t=a.convert(k.format,k.colorSpace),lt=a.convert(k.type),St=M(k.internalFormat,_t,lt,k.colorSpace),gt=n.get(b),Z=n.get(k);if(Z.__renderTarget=b,!gt.__hasExternalTextures){const nt=Math.max(1,b.width>>V),At=Math.max(1,b.height>>V);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,V,St,nt,At,b.depth,0,_t,lt,null):e.texImage2D($,V,St,nt,At,0,_t,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),xt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,$,Z.__webglTexture,0,le(b)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,$,Z.__webglTexture,V),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(A,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const q=b.depthTexture,$=q&&q.isDepthTexture?q.type:null,V=S(b.stencilBuffer,$),_t=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=le(b);xt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,V,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,V,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,V,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,A)}else{const q=b.textures;for(let $=0;$<q.length;$++){const V=q[$],_t=a.convert(V.format,V.colorSpace),lt=a.convert(V.type),St=M(V.internalFormat,_t,lt,V.colorSpace),gt=le(b);k&&xt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,St,b.width,b.height):xt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,St,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,St,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const $=q.__webglTexture,V=le(b);if(b.depthTexture.format===_s)xt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(b.depthTexture.format===vs)xt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Bt(A){const b=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const q=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=q}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=A.texture.mipmaps;q&&q.length>0?vt(b.__webglFramebuffer[0],A):vt(b.__webglFramebuffer,A)}else if(k){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=s.createRenderbuffer(),Ut(b.__webglDepthbuffer[q],A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=b.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,V)}}else{const q=A.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ut(b.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,V)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(A,b,k){const q=n.get(A);b!==void 0&&ft(q.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Bt(A)}function kt(A){const b=A.texture,k=n.get(A),q=n.get(b);A.addEventListener("dispose",C);const $=A.textures,V=A.isWebGLCubeRenderTarget===!0,_t=$.length>1;if(_t||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=b.version,r.memory.textures++),V){k.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[lt]=[];for(let St=0;St<b.mipmaps.length;St++)k.__webglFramebuffer[lt][St]=s.createFramebuffer()}else k.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)k.__webglFramebuffer[lt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(_t)for(let lt=0,St=$.length;lt<St;lt++){const gt=n.get($[lt]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&xt(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let lt=0;lt<$.length;lt++){const St=$[lt];k.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[lt]);const gt=a.convert(St.format,St.colorSpace),Z=a.convert(St.type),nt=M(St.internalFormat,gt,Z,St.colorSpace,A.isXRRenderTarget===!0),At=le(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,nt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,k.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Ut(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),qt(s.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ft(k.__webglFramebuffer[lt][St],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,St);else ft(k.__webglFramebuffer[lt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(b)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let lt=0,St=$.length;lt<St;lt++){const gt=$[lt],Z=n.get(gt);let nt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,Z.__webglTexture),qt(nt,gt),ft(k.__webglFramebuffer,A,gt,s.COLOR_ATTACHMENT0+lt,nt,0),m(gt)&&f(nt)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,q.__webglTexture),qt(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ft(k.__webglFramebuffer[St],A,b,s.COLOR_ATTACHMENT0,lt,St);else ft(k.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,lt,0);m(b)&&f(lt),e.unbindTexture()}A.depthBuffer&&Bt(A)}function ue(A){const b=A.textures;for(let k=0,q=b.length;k<q;k++){const $=b[k];if(m($)){const V=E(A),_t=n.get($).__webglTexture;e.bindTexture(V,_t),f(V),e.unbindTexture()}}}const P=[],zt=[];function Ht(A){if(A.samples>0){if(xt(A)===!1){const b=A.textures,k=A.width,q=A.height;let $=s.COLOR_BUFFER_BIT;const V=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(A),lt=b.length>1;if(lt)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);const St=A.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);const Z=n.get(b[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Z,0)}s.blitFramebuffer(0,0,k,q,0,0,k,q,$,s.NEAREST),l===!0&&(P.length=0,zt.length=0,P.push(s.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(P.push(V),zt.push(V),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,zt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,P))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);const Z=n.get(b[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Z,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function le(A){return Math.min(i.maxSamples,A.samples)}function xt(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xe(A){const b=r.render.frame;d.get(A)!==b&&(d.set(A,b),A.update())}function yt(A,b){const k=A.colorSpace,q=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==qi&&k!==Bn&&(Kt.getTransfer(k)===ee?(q!==hn||$!==_n)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",k)),b}function Dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Ce,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=xt}function Dp(s,t){function e(n,i=Bn){let a;const r=Kt.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===no)return s.UNSIGNED_SHORT_4_4_4_4;if(n===io)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return s.BYTE;if(n===ql)return s.SHORT;if(n===xs)return s.UNSIGNED_SHORT;if(n===eo)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===ji)return s.HALF_FLOAT;if(n===$l)return s.ALPHA;if(n===Kl)return s.RGB;if(n===hn)return s.RGBA;if(n===_s)return s.DEPTH_COMPONENT;if(n===vs)return s.DEPTH_STENCIL;if(n===so)return s.RED;if(n===ao)return s.RED_INTEGER;if(n===ro)return s.RG;if(n===oo)return s.RG_INTEGER;if(n===lo)return s.RGBA_INTEGER;if(n===aa||n===ra||n===oa||n===la)if(r===ee)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===aa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===aa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mr||n===Sr||n===Er||n===wr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Mr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Er)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tr||n===Ar||n===Rr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Tr||n===Ar)return r===ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Rr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cr||n===Lr||n===Pr||n===Ir||n===Dr||n===Ur||n===Nr||n===Fr||n===Or||n===kr||n===Br||n===zr||n===Hr||n===Gr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Cr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ir)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ur)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Or)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Br)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gr)return r===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vr||n===Wr||n===Xr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Vr)return r===ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qr||n===Yr||n===jr||n===$r)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===qr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Yr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$r)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Up=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Np=`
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

}`;class Fp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new uc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pn({vertexShader:Up,fragmentShader:Np,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Op extends $i{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,x=null;const _=typeof XRWebGLBinding<"u",m=new Fp,f={},E=e.getContextAttributes();let M=null,S=null;const R=[],w=[],C=new Ct;let F=null;const v=new ze;v.viewport=new ie;const g=new ze;g.viewport=new ie;const T=[v,g],L=new ed;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=R[Y];return K===void 0&&(K=new Ka,R[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=R[Y];return K===void 0&&(K=new Ka,R[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=R[Y];return K===void 0&&(K=new Ka,R[Y]=K),K.getHandSpace()};function G(Y){const K=w.indexOf(Y.inputSource);if(K===-1)return;const ft=R[K];ft!==void 0&&(ft.update(Y.inputSource,Y.frame,c||r),ft.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",J);for(let Y=0;Y<R.length;Y++){const K=w[Y];K!==null&&(w[Y]=null,R[Y].disconnect(K))}D=null,B=null,m.reset();for(const Y in f)delete f[Y];t.setRenderTarget(M),p=null,u=null,h=null,i=null,S=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",X),i.addEventListener("inputsourceschange",J),E.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Ut=null,vt=null;E.depth&&(vt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=E.stencil?vs:_s,Ut=E.stencil?gs:hi);const Bt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(Bt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new di(u.textureWidth,u.textureHeight,{format:hn,type:_n,depthTexture:new dc(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ft={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new di(p.framebufferWidth,p.framebufferHeight,{format:hn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let K=0;K<Y.removed.length;K++){const ft=Y.removed[K],Ut=w.indexOf(ft);Ut>=0&&(w[Ut]=null,R[Ut].disconnect(ft))}for(let K=0;K<Y.added.length;K++){const ft=Y.added[K];let Ut=w.indexOf(ft);if(Ut===-1){for(let Bt=0;Bt<R.length;Bt++)if(Bt>=w.length){w.push(ft),Ut=Bt;break}else if(w[Bt]===null){w[Bt]=ft,Ut=Bt;break}if(Ut===-1)break}const vt=R[Ut];vt&&vt.connect(ft)}}const W=new U,it=new U;function rt(Y,K,ft){W.setFromMatrixPosition(K.matrixWorld),it.setFromMatrixPosition(ft.matrixWorld);const Ut=W.distanceTo(it),vt=K.projectionMatrix.elements,Bt=ft.projectionMatrix.elements,Ce=vt[14]/(vt[10]-1),kt=vt[14]/(vt[10]+1),ue=(vt[9]+1)/vt[5],P=(vt[9]-1)/vt[5],zt=(vt[8]-1)/vt[0],Ht=(Bt[8]+1)/Bt[0],le=Ce*zt,xt=Ce*Ht,xe=Ut/(-zt+Ht),yt=xe*-zt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(yt),Y.translateZ(xe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Dt=Ce+xe,A=kt+xe,b=le-yt,k=xt+(Ut-yt),q=ue*kt/A*Dt,$=P*kt/A*Dt;Y.projectionMatrix.makePerspective(b,k,q,$,Dt,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Mt(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let K=Y.near,ft=Y.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),L.near=g.near=v.near=K,L.far=g.far=v.far=ft,(D!==L.near||B!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,B=L.far),L.layers.mask=Y.layers.mask|6,v.layers.mask=L.layers.mask&3,g.layers.mask=L.layers.mask&5;const Ut=Y.parent,vt=L.cameras;Mt(L,Ut);for(let Bt=0;Bt<vt.length;Bt++)Mt(vt[Bt],Ut);vt.length===2?rt(L,v,g):L.projectionMatrix.copy(v.projectionMatrix),qt(Y,L,Ut)};function qt(Y,K,ft){ft===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ft.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return f[Y]};let Jt=null;function re(Y,K){if(d=K.getViewerPose(c||r),x=K,d!==null){const ft=d.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ut=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,Ut=!0);for(let kt=0;kt<ft.length;kt++){const ue=ft[kt];let P=null;if(p!==null)P=p.getViewport(ue);else{const Ht=h.getViewSubImage(u,ue);P=Ht.viewport,kt===0&&(t.setRenderTargetTextures(S,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(S))}let zt=T[kt];zt===void 0&&(zt=new ze,zt.layers.enable(kt),zt.viewport=new ie,T[kt]=zt),zt.matrix.fromArray(ue.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(ue.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(P.x,P.y,P.width,P.height),kt===0&&(L.matrix.copy(zt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ut===!0&&L.cameras.push(zt)}const vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const kt=h.getDepthInformation(ft[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,i.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let kt=0;kt<ft.length;kt++){const ue=ft[kt].camera;if(ue){let P=f[ue];P||(P=new uc,f[ue]=P);const zt=h.getCameraImage(ue);P.sourceTexture=zt}}}}for(let ft=0;ft<R.length;ft++){const Ut=w[ft],vt=R[ft];Ut!==null&&vt!==void 0&&vt.update(Ut,K,c||r)}Jt&&Jt(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}const oe=new pc;oe.setAnimationLoop(re),this.setAnimationLoop=function(Y){Jt=Y},this.dispose=function(){}}}const ti=new vn,kp=new se;function Bp(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ac(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,E,M,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),h(m,f)):f.isMeshPhongMaterial?(a(m,f),d(m,f)):f.isMeshStandardMaterial?(a(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(a(m,f),x(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),_(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ve&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ve&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=t.get(f),M=E.envMap,S=E.envMapRotation;M&&(m.envMap.value=M,ti.copy(S),ti.x*=-1,ti.y*=-1,ti.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),m.envMapRotation.value.setFromMatrix4(kp.makeRotationFromEuler(ti)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ve&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zp(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){const S=M.program;n.uniformBlockBinding(E,S)}function c(E,M){let S=i[E.id];S===void 0&&(x(E),S=d(E),i[E.id]=S,E.addEventListener("dispose",m));const R=M.program;n.updateUBOMapping(E,R);const w=t.render.frame;a[E.id]!==w&&(u(E),a[E.id]=w)}function d(E){const M=h();E.__bindingPointIndex=M;const S=s.createBuffer(),R=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,R,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,S),S}function h(){for(let E=0;E<o;E++)if(r.indexOf(E)===-1)return r.push(E),E;return ye("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const M=i[E.id],S=E.uniforms,R=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,C=S.length;w<C;w++){const F=Array.isArray(S[w])?S[w]:[S[w]];for(let v=0,g=F.length;v<g;v++){const T=F[v];if(p(T,w,v,R)===!0){const L=T.__offset,D=Array.isArray(T.value)?T.value:[T.value];let B=0;for(let G=0;G<D.length;G++){const X=D[G],J=_(X);typeof X=="number"||typeof X=="boolean"?(T.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,L+B,T.__data)):X.isMatrix3?(T.__data[0]=X.elements[0],T.__data[1]=X.elements[1],T.__data[2]=X.elements[2],T.__data[3]=0,T.__data[4]=X.elements[3],T.__data[5]=X.elements[4],T.__data[6]=X.elements[5],T.__data[7]=0,T.__data[8]=X.elements[6],T.__data[9]=X.elements[7],T.__data[10]=X.elements[8],T.__data[11]=0):(X.toArray(T.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(E,M,S,R){const w=E.value,C=M+"_"+S;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{const F=R[C];if(typeof w=="number"||typeof w=="boolean"){if(F!==w)return R[C]=w,!0}else if(F.equals(w)===!1)return F.copy(w),!0}return!1}function x(E){const M=E.uniforms;let S=0;const R=16;for(let C=0,F=M.length;C<F;C++){const v=Array.isArray(M[C])?M[C]:[M[C]];for(let g=0,T=v.length;g<T;g++){const L=v[g],D=Array.isArray(L.value)?L.value:[L.value];for(let B=0,G=D.length;B<G;B++){const X=D[B],J=_(X),W=S%R,it=W%J.boundary,rt=W+it;S+=it,rt!==0&&R-rt<J.storage&&(S+=R-rt),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=J.storage}}}const w=S%R;return w>0&&(S+=R-w),E.__size=S,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):It("WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){const M=E.target;M.removeEventListener("dispose",m);const S=r.indexOf(M.__bindingPointIndex);r.splice(S,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete a[M.id]}function f(){for(const E in i)s.deleteBuffer(i[E]);r=[],i={},a={}}return{bind:l,update:c,dispose:f}}const Hp=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let wn=null;function Gp(){return wn===null&&(wn=new cc(Hp,32,32,ro,ji),wn.minFilter=nn,wn.magFilter=nn,wn.wrapS=An,wn.wrapT=An,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}class Vp{constructor(t={}){const{canvas:e=ph(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const x=new Set([lo,oo,ao]),_=new Set([_n,hi,xs,gs,no,io]),m=new Uint32Array(4),f=new Int32Array(4);let E=null,M=null;const S=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let C=!1;this._outputColorSpace=me;let F=0,v=0,g=null,T=-1,L=null;const D=new ie,B=new ie;let G=null;const X=new Ot(0);let J=0,W=e.width,it=e.height,rt=1,Mt=null,qt=null;const Jt=new ie(0,0,W,it),re=new ie(0,0,W,it);let oe=!1;const Y=new fo;let K=!1,ft=!1;const Ut=new se,vt=new U,Bt=new ie,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function ue(){return g===null?rt:1}let P=n;function zt(y,N){return e.getContext(y,N)}try{const y={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${to}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",pt,!1),P===null){const N="webgl2";if(P=zt(N,y),P===null)throw zt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw y("WebGLRenderer: "+y.message),y}let Ht,le,xt,xe,yt,Dt,A,b,k,q,$,V,_t,lt,St,gt,Z,nt,At,wt,dt,Lt,I,ct;function st(){Ht=new Ku(P),Ht.init(),Lt=new Dp(P,Ht),le=new Hu(P,Ht,t,Lt),xt=new Pp(P,Ht),le.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),xe=new Qu(P),yt=new _p,Dt=new Ip(P,Ht,xt,yt,le,Lt,xe),A=new Vu(w),b=new $u(w),k=new id(P),I=new Bu(P,k),q=new Zu(P,k,xe,I),$=new ef(P,q,k,xe),At=new tf(P,le,Dt),gt=new Gu(yt),V=new gp(w,A,b,Ht,le,I,gt),_t=new Bp(w,yt),lt=new bp,St=new Tp(Ht),nt=new ku(w,A,b,xt,$,p,l),Z=new Cp(w,$,le),ct=new zp(P,xe,le,xt),wt=new zu(P,Ht,xe),dt=new Ju(P,Ht,xe),xe.programs=V.programs,w.capabilities=le,w.extensions=Ht,w.properties=yt,w.renderLists=lt,w.shadowMap=Z,w.state=xt,w.info=xe}st();const at=new Op(w,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=Ht.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ht.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(y){y!==void 0&&(rt=y,this.setSize(W,it,!1))},this.getSize=function(y){return y.set(W,it)},this.setSize=function(y,N,z=!0){if(at.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,it=N,e.width=Math.floor(y*rt),e.height=Math.floor(N*rt),z===!0&&(e.style.width=y+"px",e.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(W*rt,it*rt).floor()},this.setDrawingBufferSize=function(y,N,z){W=y,it=N,rt=z,e.width=Math.floor(y*z),e.height=Math.floor(N*z),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(D)},this.getViewport=function(y){return y.copy(Jt)},this.setViewport=function(y,N,z,H){y.isVector4?Jt.set(y.x,y.y,y.z,y.w):Jt.set(y,N,z,H),xt.viewport(D.copy(Jt).multiplyScalar(rt).round())},this.getScissor=function(y){return y.copy(re)},this.setScissor=function(y,N,z,H){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,N,z,H),xt.scissor(B.copy(re).multiplyScalar(rt).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(y){xt.setScissorTest(oe=y)},this.setOpaqueSort=function(y){Mt=y},this.setTransparentSort=function(y){qt=y},this.getClearColor=function(y){return y.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,z=!0){let H=0;if(y){let O=!1;if(g!==null){const tt=g.texture.format;O=x.has(tt)}if(O){const tt=g.texture.type,ht=_.has(tt),mt=nt.getClearColor(),ut=nt.getClearAlpha(),Tt=mt.r,Rt=mt.g,bt=mt.b;ht?(m[0]=Tt,m[1]=Rt,m[2]=bt,m[3]=ut,P.clearBufferuiv(P.COLOR,0,m)):(f[0]=Tt,f[1]=Rt,f[2]=bt,f[3]=ut,P.clearBufferiv(P.COLOR,0,f))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),nt.dispose(),lt.dispose(),St.dispose(),yt.dispose(),A.dispose(),b.dispose(),$.dispose(),I.dispose(),ct.dispose(),V.dispose(),at.dispose(),at.removeEventListener("sessionstart",_o),at.removeEventListener("sessionend",vo),Yn.stop()};function Q(y){y.preventDefault(),ma("WebGLRenderer: Context Lost."),C=!0}function j(){ma("WebGLRenderer: Context Restored."),C=!1;const y=xe.autoReset,N=Z.enabled,z=Z.autoUpdate,H=Z.needsUpdate,O=Z.type;st(),xe.autoReset=y,Z.enabled=N,Z.autoUpdate=z,Z.needsUpdate=H,Z.type=O}function pt(y){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Pt(y){const N=y.target;N.removeEventListener("dispose",Pt),he(N)}function he(y){Qt(y),yt.remove(y)}function Qt(y){const N=yt.get(y).programs;N!==void 0&&(N.forEach(function(z){V.releaseProgram(z)}),y.isShaderMaterial&&V.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,z,H,O,tt){N===null&&(N=Ce);const ht=O.isMesh&&O.matrixWorld.determinant()<0,mt=Sc(y,N,z,H,O);xt.setMaterial(H,ht);let ut=z.index,Tt=1;if(H.wireframe===!0){if(ut=q.getWireframeAttribute(z),ut===void 0)return;Tt=2}const Rt=z.drawRange,bt=z.attributes.position;let Gt=Rt.start*Tt,te=(Rt.start+Rt.count)*Tt;tt!==null&&(Gt=Math.max(Gt,tt.start*Tt),te=Math.min(te,(tt.start+tt.count)*Tt)),ut!==null?(Gt=Math.max(Gt,0),te=Math.min(te,ut.count)):bt!=null&&(Gt=Math.max(Gt,0),te=Math.min(te,bt.count));const ve=te-Gt;if(ve<0||ve===1/0)return;I.setup(O,H,mt,z,ut);let be,ae=wt;if(ut!==null&&(be=k.get(ut),ae=dt,ae.setIndex(be)),O.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*ue()),ae.setMode(P.LINES)):ae.setMode(P.TRIANGLES);else if(O.isLine){let Et=H.linewidth;Et===void 0&&(Et=1),xt.setLineWidth(Et*ue()),O.isLineSegments?ae.setMode(P.LINES):O.isLineLoop?ae.setMode(P.LINE_LOOP):ae.setMode(P.LINE_STRIP)}else O.isPoints?ae.setMode(P.POINTS):O.isSprite&&ae.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)bs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ae.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Et=O._multiDrawStarts,ge=O._multiDrawCounts,jt=O._multiDrawCount,We=ut?k.get(ut).bytesPerElement:1,gi=yt.get(H).currentProgram.getUniforms();for(let Xe=0;Xe<jt;Xe++)gi.setValue(P,"_gl_DrawID",Xe),ae.render(Et[Xe]/We,ge[Xe])}else if(O.isInstancedMesh)ae.renderInstances(Gt,ve,O.count);else if(z.isInstancedBufferGeometry){const Et=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ge=Math.min(z.instanceCount,Et);ae.renderInstances(Gt,ve,ge)}else ae.render(Gt,ve)};function un(y,N,z){y.transparent===!0&&y.side===Ge&&y.forceSinglePass===!1?(y.side=Ve,y.needsUpdate=!0,Ts(y,N,z),y.side=Ln,y.needsUpdate=!0,Ts(y,N,z),y.side=Ge):Ts(y,N,z)}this.compile=function(y,N,z=null){z===null&&(z=y),M=St.get(z),M.init(N),R.push(M),z.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),y!==z&&y.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),M.setupLights();const H=new Set;return y.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const tt=O.material;if(tt)if(Array.isArray(tt))for(let ht=0;ht<tt.length;ht++){const mt=tt[ht];un(mt,z,O),H.add(mt)}else un(tt,z,O),H.add(tt)}),M=R.pop(),H},this.compileAsync=function(y,N,z=null){const H=this.compile(y,N,z);return new Promise(O=>{function tt(){if(H.forEach(function(ht){yt.get(ht).currentProgram.isReady()&&H.delete(ht)}),H.size===0){O(y);return}setTimeout(tt,10)}Ht.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let an=null;function Mc(y){an&&an(y)}function _o(){Yn.stop()}function vo(){Yn.start()}const Yn=new pc;Yn.setAnimationLoop(Mc),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(y){an=y,at.setAnimationLoop(y),y===null?Yn.stop():Yn.start()},at.addEventListener("sessionstart",_o),at.addEventListener("sessionend",vo),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,N,g),M=St.get(y,R.length),M.init(N),R.push(M),Ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ut,gn,N.reversedDepth),ft=this.localClippingEnabled,K=gt.init(this.clippingPlanes,ft),E=lt.get(y,S.length),E.init(),S.push(E),at.enabled===!0&&at.isPresenting===!0){const tt=w.xr.getDepthSensingMesh();tt!==null&&wa(tt,N,-1/0,w.sortObjects)}wa(y,N,0,w.sortObjects),E.finish(),w.sortObjects===!0&&E.sort(Mt,qt),kt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,kt&&nt.addToRenderList(E,y),this.info.render.frame++,K===!0&&gt.beginShadows();const z=M.state.shadowsArray;Z.render(z,y,N),K===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=E.opaque,O=E.transmissive;if(M.setupLights(),N.isArrayCamera){const tt=N.cameras;if(O.length>0)for(let ht=0,mt=tt.length;ht<mt;ht++){const ut=tt[ht];yo(H,O,y,ut)}kt&&nt.render(y);for(let ht=0,mt=tt.length;ht<mt;ht++){const ut=tt[ht];bo(E,y,ut,ut.viewport)}}else O.length>0&&yo(H,O,y,N),kt&&nt.render(y),bo(E,y,N);g!==null&&v===0&&(Dt.updateMultisampleRenderTarget(g),Dt.updateRenderTargetMipmap(g)),y.isScene===!0&&y.onAfterRender(w,y,N),I.resetDefaultState(),T=-1,L=null,R.pop(),R.length>0?(M=R[R.length-1],K===!0&&gt.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?E=S[S.length-1]:E=null};function wa(y,N,z,H){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Y.intersectsSprite(y)){H&&Bt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ut);const ht=$.update(y),mt=y.material;mt.visible&&E.push(y,ht,mt,z,Bt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Y.intersectsObject(y))){const ht=$.update(y),mt=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Bt.copy(y.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Bt.copy(ht.boundingSphere.center)),Bt.applyMatrix4(y.matrixWorld).applyMatrix4(Ut)),Array.isArray(mt)){const ut=ht.groups;for(let Tt=0,Rt=ut.length;Tt<Rt;Tt++){const bt=ut[Tt],Gt=mt[bt.materialIndex];Gt&&Gt.visible&&E.push(y,ht,Gt,z,Bt.z,bt)}}else mt.visible&&E.push(y,ht,mt,z,Bt.z,null)}}const tt=y.children;for(let ht=0,mt=tt.length;ht<mt;ht++)wa(tt[ht],N,z,H)}function bo(y,N,z,H){const{opaque:O,transmissive:tt,transparent:ht}=y;M.setupLightsView(z),K===!0&&gt.setGlobalState(w.clippingPlanes,z),H&&xt.viewport(D.copy(H)),O.length>0&&ws(O,N,z),tt.length>0&&ws(tt,N,z),ht.length>0&&ws(ht,N,z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function yo(y,N,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[H.id]===void 0&&(M.state.transmissionRenderTarget[H.id]=new di(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?ji:_n,minFilter:oi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const tt=M.state.transmissionRenderTarget[H.id],ht=H.viewport||D;tt.setSize(ht.z*w.transmissionResolutionScale,ht.w*w.transmissionResolutionScale);const mt=w.getRenderTarget(),ut=w.getActiveCubeFace(),Tt=w.getActiveMipmapLevel();w.setRenderTarget(tt),w.getClearColor(X),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),kt&&nt.render(z);const Rt=w.toneMapping;w.toneMapping=Vn;const bt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),K===!0&&gt.setGlobalState(w.clippingPlanes,H),ws(y,z,H),Dt.updateMultisampleRenderTarget(tt),Dt.updateRenderTargetMipmap(tt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let te=0,ve=N.length;te<ve;te++){const be=N[te],{object:ae,geometry:Et,material:ge,group:jt}=be;if(ge.side===Ge&&ae.layers.test(H.layers)){const We=ge.side;ge.side=Ve,ge.needsUpdate=!0,Mo(ae,z,H,Et,ge,jt),ge.side=We,ge.needsUpdate=!0,Gt=!0}}Gt===!0&&(Dt.updateMultisampleRenderTarget(tt),Dt.updateRenderTargetMipmap(tt))}w.setRenderTarget(mt,ut,Tt),w.setClearColor(X,J),bt!==void 0&&(H.viewport=bt),w.toneMapping=Rt}function ws(y,N,z){const H=N.isScene===!0?N.overrideMaterial:null;for(let O=0,tt=y.length;O<tt;O++){const ht=y[O],{object:mt,geometry:ut,group:Tt}=ht;let Rt=ht.material;Rt.allowOverride===!0&&H!==null&&(Rt=H),mt.layers.test(z.layers)&&Mo(mt,N,z,ut,Rt,Tt)}}function Mo(y,N,z,H,O,tt){y.onBeforeRender(w,N,z,H,O,tt),y.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),O.onBeforeRender(w,N,z,H,y,tt),O.transparent===!0&&O.side===Ge&&O.forceSinglePass===!1?(O.side=Ve,O.needsUpdate=!0,w.renderBufferDirect(z,N,H,O,y,tt),O.side=Ln,O.needsUpdate=!0,w.renderBufferDirect(z,N,H,O,y,tt),O.side=Ge):w.renderBufferDirect(z,N,H,O,y,tt),y.onAfterRender(w,N,z,H,O,tt)}function Ts(y,N,z){N.isScene!==!0&&(N=Ce);const H=yt.get(y),O=M.state.lights,tt=M.state.shadowsArray,ht=O.state.version,mt=V.getParameters(y,O.state,tt,N,z),ut=V.getProgramCacheKey(mt);let Tt=H.programs;H.environment=y.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(y.isMeshStandardMaterial?b:A).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Tt===void 0&&(y.addEventListener("dispose",Pt),Tt=new Map,H.programs=Tt);let Rt=Tt.get(ut);if(Rt!==void 0){if(H.currentProgram===Rt&&H.lightsStateVersion===ht)return Eo(y,mt),Rt}else mt.uniforms=V.getUniforms(y),y.onBeforeCompile(mt,w),Rt=V.acquireProgram(mt,ut),Tt.set(ut,Rt),H.uniforms=mt.uniforms;const bt=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=gt.uniform),Eo(y,mt),H.needsLights=wc(y),H.lightsStateVersion=ht,H.needsLights&&(bt.ambientLightColor.value=O.state.ambient,bt.lightProbe.value=O.state.probe,bt.directionalLights.value=O.state.directional,bt.directionalLightShadows.value=O.state.directionalShadow,bt.spotLights.value=O.state.spot,bt.spotLightShadows.value=O.state.spotShadow,bt.rectAreaLights.value=O.state.rectArea,bt.ltc_1.value=O.state.rectAreaLTC1,bt.ltc_2.value=O.state.rectAreaLTC2,bt.pointLights.value=O.state.point,bt.pointLightShadows.value=O.state.pointShadow,bt.hemisphereLights.value=O.state.hemi,bt.directionalShadowMap.value=O.state.directionalShadowMap,bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,bt.spotShadowMap.value=O.state.spotShadowMap,bt.spotLightMatrix.value=O.state.spotLightMatrix,bt.spotLightMap.value=O.state.spotLightMap,bt.pointShadowMap.value=O.state.pointShadowMap,bt.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Rt,H.uniformsList=null,Rt}function So(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=ca.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Eo(y,N){const z=yt.get(y);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Sc(y,N,z,H,O){N.isScene!==!0&&(N=Ce),Dt.resetTextureUnits();const tt=N.fog,ht=H.isMeshStandardMaterial?N.environment:null,mt=g===null?w.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:qi,ut=(H.isMeshStandardMaterial?b:A).get(H.envMap||ht),Tt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Rt=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!z.morphAttributes.position,Gt=!!z.morphAttributes.normal,te=!!z.morphAttributes.color;let ve=Vn;H.toneMapped&&(g===null||g.isXRRenderTarget===!0)&&(ve=w.toneMapping);const be=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=be!==void 0?be.length:0,Et=yt.get(H),ge=M.state.lights;if(K===!0&&(ft===!0||y!==L)){const Ue=y===L&&H.id===T;gt.setState(H,y,Ue)}let jt=!1;H.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==ge.state.version||Et.outputColorSpace!==mt||O.isBatchedMesh&&Et.batching===!1||!O.isBatchedMesh&&Et.batching===!0||O.isBatchedMesh&&Et.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Et.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Et.instancing===!1||!O.isInstancedMesh&&Et.instancing===!0||O.isSkinnedMesh&&Et.skinning===!1||!O.isSkinnedMesh&&Et.skinning===!0||O.isInstancedMesh&&Et.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Et.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Et.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Et.instancingMorph===!1&&O.morphTexture!==null||Et.envMap!==ut||H.fog===!0&&Et.fog!==tt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==gt.numPlanes||Et.numIntersection!==gt.numIntersection)||Et.vertexAlphas!==Tt||Et.vertexTangents!==Rt||Et.morphTargets!==bt||Et.morphNormals!==Gt||Et.morphColors!==te||Et.toneMapping!==ve||Et.morphTargetsCount!==ae)&&(jt=!0):(jt=!0,Et.__version=H.version);let We=Et.currentProgram;jt===!0&&(We=Ts(H,N,O));let gi=!1,Xe=!1,Ji=!1;const _e=We.getUniforms(),Oe=Et.uniforms;if(xt.useProgram(We.program)&&(gi=!0,Xe=!0,Ji=!0),H.id!==T&&(T=H.id,Xe=!0),gi||L!==y){xt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),_e.setValue(P,"projectionMatrix",y.projectionMatrix),_e.setValue(P,"viewMatrix",y.matrixWorldInverse);const ke=_e.map.cameraPosition;ke!==void 0&&ke.setValue(P,vt.setFromMatrixPosition(y.matrixWorld)),le.logarithmicDepthBuffer&&_e.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_e.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),L!==y&&(L=y,Xe=!0,Ji=!0)}if(O.isSkinnedMesh){_e.setOptional(P,O,"bindMatrix"),_e.setOptional(P,O,"bindMatrixInverse");const Ue=O.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),_e.setValue(P,"boneTexture",Ue.boneTexture,Dt))}O.isBatchedMesh&&(_e.setOptional(P,O,"batchingTexture"),_e.setValue(P,"batchingTexture",O._matricesTexture,Dt),_e.setOptional(P,O,"batchingIdTexture"),_e.setValue(P,"batchingIdTexture",O._indirectTexture,Dt),_e.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&_e.setValue(P,"batchingColorTexture",O._colorsTexture,Dt));const Ke=z.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&At.update(O,z,We),(Xe||Et.receiveShadow!==O.receiveShadow)&&(Et.receiveShadow=O.receiveShadow,_e.setValue(P,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Oe.envMap.value=ut,Oe.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Oe.envMapIntensity.value=N.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Gp()),Xe&&(_e.setValue(P,"toneMappingExposure",w.toneMappingExposure),Et.needsLights&&Ec(Oe,Ji),tt&&H.fog===!0&&_t.refreshFogUniforms(Oe,tt),_t.refreshMaterialUniforms(Oe,H,rt,it,M.state.transmissionRenderTarget[y.id]),ca.upload(P,So(Et),Oe,Dt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ca.upload(P,So(Et),Oe,Dt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_e.setValue(P,"center",O.center),_e.setValue(P,"modelViewMatrix",O.modelViewMatrix),_e.setValue(P,"normalMatrix",O.normalMatrix),_e.setValue(P,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ue=H.uniformsGroups;for(let ke=0,Ta=Ue.length;ke<Ta;ke++){const jn=Ue[ke];ct.update(jn,We),ct.bind(jn,We)}}return We}function Ec(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function wc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(y,N,z){const H=yt.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),yt.get(y.texture).__webglTexture=N,yt.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){const z=yt.get(y);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const Tc=P.createFramebuffer();this.setRenderTarget=function(y,N=0,z=0){g=y,F=N,v=z;let H=!0,O=null,tt=!1,ht=!1;if(y){const ut=yt.get(y);if(ut.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(ut.__webglFramebuffer===void 0)Dt.setupRenderTarget(y);else if(ut.__hasExternalTextures)Dt.rebindTextures(y,yt.get(y.texture).__webglTexture,yt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const bt=y.depthTexture;if(ut.__boundDepthTexture!==bt){if(bt!==null&&yt.has(bt)&&(y.width!==bt.image.width||y.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(y)}}const Tt=y.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(ht=!0);const Rt=yt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?O=Rt[N][z]:O=Rt[N],tt=!0):y.samples>0&&Dt.useMultisampledRTT(y)===!1?O=yt.get(y).__webglMultisampledFramebuffer:Array.isArray(Rt)?O=Rt[z]:O=Rt,D.copy(y.viewport),B.copy(y.scissor),G=y.scissorTest}else D.copy(Jt).multiplyScalar(rt).floor(),B.copy(re).multiplyScalar(rt).floor(),G=oe;if(z!==0&&(O=Tc),xt.bindFramebuffer(P.FRAMEBUFFER,O)&&H&&xt.drawBuffers(y,O),xt.viewport(D),xt.scissor(B),xt.setScissorTest(G),tt){const ut=yt.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,z)}else if(ht){const ut=N;for(let Tt=0;Tt<y.textures.length;Tt++){const Rt=yt.get(y.textures[Tt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Tt,Rt.__webglTexture,z,ut)}}else if(y!==null&&z!==0){const ut=yt.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ut.__webglTexture,z)}T=-1},this.readRenderTargetPixels=function(y,N,z,H,O,tt,ht,mt=0){if(!(y&&y.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ht!==void 0&&(ut=ut[ht]),ut){xt.bindFramebuffer(P.FRAMEBUFFER,ut);try{const Tt=y.textures[mt],Rt=Tt.format,bt=Tt.type;if(!le.textureFormatReadable(Rt)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(bt)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-H&&z>=0&&z<=y.height-O&&(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+mt),P.readPixels(N,z,H,O,Lt.convert(Rt),Lt.convert(bt),tt))}finally{const Tt=g!==null?yt.get(g).__webglFramebuffer:null;xt.bindFramebuffer(P.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(y,N,z,H,O,tt,ht,mt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ht!==void 0&&(ut=ut[ht]),ut)if(N>=0&&N<=y.width-H&&z>=0&&z<=y.height-O){xt.bindFramebuffer(P.FRAMEBUFFER,ut);const Tt=y.textures[mt],Rt=Tt.format,bt=Tt.type;if(!le.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Gt),P.bufferData(P.PIXEL_PACK_BUFFER,tt.byteLength,P.STREAM_READ),y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+mt),P.readPixels(N,z,H,O,Lt.convert(Rt),Lt.convert(bt),0);const te=g!==null?yt.get(g).__webglFramebuffer:null;xt.bindFramebuffer(P.FRAMEBUFFER,te);const ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await mh(P,ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Gt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,tt),P.deleteBuffer(Gt),P.deleteSync(ve),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,z=0){const H=Math.pow(2,-z),O=Math.floor(y.image.width*H),tt=Math.floor(y.image.height*H),ht=N!==null?N.x:0,mt=N!==null?N.y:0;Dt.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,ht,mt,O,tt),xt.unbindTexture()};const Ac=P.createFramebuffer(),Rc=P.createFramebuffer();this.copyTextureToTexture=function(y,N,z=null,H=null,O=0,tt=null){tt===null&&(O!==0?(bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=O,O=0):tt=0);let ht,mt,ut,Tt,Rt,bt,Gt,te,ve;const be=y.isCompressedTexture?y.mipmaps[tt]:y.image;if(z!==null)ht=z.max.x-z.min.x,mt=z.max.y-z.min.y,ut=z.isBox3?z.max.z-z.min.z:1,Tt=z.min.x,Rt=z.min.y,bt=z.isBox3?z.min.z:0;else{const Ke=Math.pow(2,-O);ht=Math.floor(be.width*Ke),mt=Math.floor(be.height*Ke),y.isDataArrayTexture?ut=be.depth:y.isData3DTexture?ut=Math.floor(be.depth*Ke):ut=1,Tt=0,Rt=0,bt=0}H!==null?(Gt=H.x,te=H.y,ve=H.z):(Gt=0,te=0,ve=0);const ae=Lt.convert(N.format),Et=Lt.convert(N.type);let ge;N.isData3DTexture?(Dt.setTexture3D(N,0),ge=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Dt.setTexture2DArray(N,0),ge=P.TEXTURE_2D_ARRAY):(Dt.setTexture2D(N,0),ge=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const jt=P.getParameter(P.UNPACK_ROW_LENGTH),We=P.getParameter(P.UNPACK_IMAGE_HEIGHT),gi=P.getParameter(P.UNPACK_SKIP_PIXELS),Xe=P.getParameter(P.UNPACK_SKIP_ROWS),Ji=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Tt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Rt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,bt);const _e=y.isDataArrayTexture||y.isData3DTexture,Oe=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){const Ke=yt.get(y),Ue=yt.get(N),ke=yt.get(Ke.__renderTarget),Ta=yt.get(Ue.__renderTarget);xt.bindFramebuffer(P.READ_FRAMEBUFFER,ke.__webglFramebuffer),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ta.__webglFramebuffer);for(let jn=0;jn<ut;jn++)_e&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(y).__webglTexture,O,bt+jn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,tt,ve+jn)),P.blitFramebuffer(Tt,Rt,ht,mt,Gt,te,ht,mt,P.DEPTH_BUFFER_BIT,P.NEAREST);xt.bindFramebuffer(P.READ_FRAMEBUFFER,null),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||y.isRenderTargetTexture||yt.has(y)){const Ke=yt.get(y),Ue=yt.get(N);xt.bindFramebuffer(P.READ_FRAMEBUFFER,Ac),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Rc);for(let ke=0;ke<ut;ke++)_e?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ke.__webglTexture,O,bt+ke):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ke.__webglTexture,O),Oe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.__webglTexture,tt,ve+ke):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ue.__webglTexture,tt),O!==0?P.blitFramebuffer(Tt,Rt,ht,mt,Gt,te,ht,mt,P.COLOR_BUFFER_BIT,P.NEAREST):Oe?P.copyTexSubImage3D(ge,tt,Gt,te,ve+ke,Tt,Rt,ht,mt):P.copyTexSubImage2D(ge,tt,Gt,te,Tt,Rt,ht,mt);xt.bindFramebuffer(P.READ_FRAMEBUFFER,null),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Oe?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(ge,tt,Gt,te,ve,ht,mt,ut,ae,Et,be.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,tt,Gt,te,ve,ht,mt,ut,ae,be.data):P.texSubImage3D(ge,tt,Gt,te,ve,ht,mt,ut,ae,Et,be):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,tt,Gt,te,ht,mt,ae,Et,be.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,tt,Gt,te,be.width,be.height,ae,be.data):P.texSubImage2D(P.TEXTURE_2D,tt,Gt,te,ht,mt,ae,Et,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,jt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,We),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ji),tt===0&&N.generateMipmaps&&P.generateMipmap(ge),xt.unbindTexture()},this.initRenderTarget=function(y){yt.get(y).__webglFramebuffer===void 0&&Dt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Dt.setTextureCube(y,0):y.isData3DTexture?Dt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Dt.setTexture2DArray(y,0):Dt.setTexture2D(y,0),xt.unbindTexture()},this.resetState=function(){F=0,v=0,g=null,xt.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const Wp={anim:"light",startup:.085,active:.065,recovery:.155,damage:6.5,hitbox:{x:.96,y:1.48,r:.46},hitstun:.31,blockstun:.14,knockback:1.7,lift:0,meterGain:6,hitStop:.045,shake:.1,spark:16773560,sfx:"light"},Xp={anim:"heavy",startup:.215,active:.105,recovery:.34,damage:14.5,hitbox:{x:1.22,y:1.18,r:.62},hitstun:.52,blockstun:.24,knockback:4.6,lift:2.2,meterGain:12,hitStop:.085,shake:.28,spark:16765546,sfx:"heavy"},qp={anim:"special",startup:.26,active:.1,recovery:.38,damage:18,hitbox:{x:1.18,y:1.3,r:.72},hitstun:.56,blockstun:.28,knockback:4.2,lift:1.4,meterGain:0,cost:30,hitStop:.1,shake:.42,spark:9435391,sfx:"special",type:"melee"},Oi=s=>{var e,n,i;const t=(a,r)=>({...a,...r,hitbox:{...a.hitbox,...r.hitbox||{}},hitstun:r.hitstun??a.hitstun,blockstun:r.blockstun??a.blockstun});return{...s,moves:{light:t(Wp,(e=s.moves)==null?void 0:e.light),heavy:t(Xp,(n=s.moves)==null?void 0:n.heavy),special:t(qp,(i=s.moves)==null?void 0:i.special)}}},cn=[Oi({id:"kai",name:"KAI",short:"KAI",title:"THE STORM MONK",style:"KARATE",role:"BALANCED",sigil:"雷",emblem:"⚡",tagline:"Stillness, then thunder.",bio:"Raised atop the lightning monasteries of Neo-Kyoto, Kai turned a vow of peace into a language of thunder. He fights to prove a storm can be guided.",ability:"Thunder Palm — a piercing orb of storm energy that crosses the arena and cracks guards.",comboHint:"LIGHT → HEAVY → THUNDER PALM",stats:{power:6,speed:7,defense:6,health:6,jump:7},palette:{skin:13209194,skinShadow:9066557,hair:1380892,hairShine:3945288,primary:1559520,primaryDark:531249,secondary:1385016,cloth:1120810,trim:16769162,metal:9083828,aura:4846591,eye:10420223},build:{height:1,torso:.44,shoulders:.52,waist:.33,arm:.9,leg:1,bulk:.9},stance:"karate",hair:"topknot",outfit:"gi",accessory:"sash",specialType:"projectile",projectile:{color:3600383,secondary:11467519,speed:9.6,radius:.42,damage:17,slow:0},moves:{light:{label:"Storm Jab",reach:1,damage:6.5},heavy:{label:"Cyclone Roundhouse",damage:15.5},special:{label:"Thunder Palm",spell:"THUNDER PALM",type:"projectile",startup:.29,recovery:.4,damage:17,projectileAt:.31}}}),Oi({id:"raven",name:"RAVEN",short:"RVN",title:"THE CRIMSON EDGE",style:"KENJUTSU",role:"RUSHDOWN",sigil:"刃",emblem:"◈",tagline:"One cut. No second chances.",bio:"The last blade of a disbanded royal guard, Raven carries a sword that remembers every name it has saved. Her style is a single breath between sheathed and seen.",ability:"Crimson Slash — a lightning-fast iai dash that cuts through projectiles and closes any distance.",comboHint:"LIGHT → LIGHT → CRIMSON SLASH",stats:{power:7,speed:9,defense:4,health:4,jump:8},palette:{skin:14922641,skinShadow:10185295,hair:1773334,hairShine:6037299,primary:14688847,primaryDark:2361108,secondary:1575702,cloth:2755351,trim:16757696,metal:13620706,aura:16723551,eye:16743825},build:{height:1.01,torso:.38,shoulders:.47,waist:.29,arm:1,leg:1.05,bulk:.72},stance:"kenjutsu",hair:"ponytail",outfit:"coat",accessory:"blade",specialType:"rush",moves:{light:{label:"Crimson Cut",reach:1.14,startup:.075,damage:5.8},heavy:{label:"Iai Crescent",damage:14,lift:1.8},special:{label:"Crimson Slash",spell:"CRIMSON SLASH",type:"rush",damage:21,startup:.16,active:.15,recovery:.3,dash:13,hitbox:{x:1.15,y:1.25,r:.8},knockback:5.4}}}),Oi({id:"titan",name:"TITAN",short:"TTN",title:"THE IRON BULWARK",style:"WRESTLING",role:"GRAPPLER",sigil:"岩",emblem:"⬢",tagline:"Mountains do not move.",bio:"A foundry titan who once held a collapsing bridge on his shoulders for nine hours. Titan does not chase fights. He simply becomes the wall they break against.",ability:"Seismic Slam — leaps and drives both fists into the earth, detonating a shockwave around him.",comboHint:"HEAVY → SEISMIC SLAM",stats:{power:10,speed:3,defense:9,health:10,jump:3},palette:{skin:9264966,skinShadow:5846565,hair:1577231,hairShine:4930094,primary:16739116,primaryDark:1903880,secondary:2501427,cloth:1447965,trim:16761415,metal:9345704,aura:16742972,eye:16758630},build:{height:1.14,torso:.58,shoulders:.72,waist:.44,arm:1.05,leg:1,bulk:1.35},stance:"wrestler",hair:"bald",outfit:"titan",accessory:"pauldrons",specialType:"aoe",moves:{light:{label:"Anvil Hook",startup:.12,active:.08,recovery:.22,damage:8.5,hitbox:{x:1.05,y:1.5,r:.56},knockback:2.8,meterGain:7},heavy:{label:"Iron Shoulder",startup:.27,active:.12,recovery:.38,damage:18,knockback:6,shake:.36,hitbox:{x:1.28,y:1.3,r:.75}},special:{label:"Seismic Slam",spell:"SEISMIC SLAM",type:"aoe",damage:22,startup:.34,active:.16,recovery:.52,hitbox:{x:0,y:.65,r:2.1},knockback:7,lift:3.2,shake:.75}}}),Oi({id:"nyx",name:"NYX",short:"NYX",title:"THE NIGHT STEP",style:"ASSASSIN",role:"SPEED",sigil:"影",emblem:"◆",tagline:"You never saw the first move.",bio:"A ghost of the underground pits who weaponized silence. Nyx has never lost a fight she chose to attend, and no one has ever confirmed she was there.",ability:"Umbral Step — vanishes through the opponent and reappears behind them with a killing palm.",comboHint:"LIGHT → LIGHT → UMBRAL STEP",stats:{power:5,speed:10,defense:4,health:5,jump:9},palette:{skin:12159859,skinShadow:7754306,hair:788758,hairShine:3350620,primary:11032063,primaryDark:1247007,secondary:1051674,cloth:1773865,trim:14862335,metal:6972293,aura:12545023,eye:14264063},build:{height:.97,torso:.36,shoulders:.44,waist:.27,arm:.95,leg:1.06,bulk:.64},stance:"assassin",hair:"hood",outfit:"ninja",accessory:"mask",specialType:"blink",moves:{light:{label:"Phantom Palm",startup:.07,active:.06,recovery:.13,damage:5.4,hitbox:{x:.9,y:1.42,r:.43},hitstun:.29},heavy:{label:"Crescent Shadow",damage:12.8,startup:.185,recovery:.3,lift:2.4,hitbox:{x:1.16,y:1.12,r:.6}},special:{label:"Umbral Step",spell:"UMBRAL STEP",type:"blink",damage:18,startup:.2,active:.09,recovery:.28,hitbox:{x:.7,y:1.35,r:.85},knockback:4}}}),Oi({id:"sol",name:"SOL",short:"SOL",title:"THE SOLAR RHYTHM",style:"CAPOEIRA",role:"MOBILITY",sigil:"炎",emblem:"☀",tagline:"The floor is a drum.",bio:"A street dancer who learned to fight from the tide and the sun. Sol turns every match into a performance — the kind where the audience forgets to breathe.",ability:"Solar Arc — kicks a crescent of living fire across the arena that burns through guard.",comboHint:"LIGHT → HEAVY → SOLAR ARC",stats:{power:6,speed:8,defense:5,health:6,jump:9},palette:{skin:12880993,skinShadow:8411192,hair:1642507,hairShine:8011032,primary:16756768,primaryDark:2560522,secondary:2365458,cloth:16050644,trim:16734751,metal:14270595,aura:16761415,eye:16768394},build:{height:1.02,torso:.4,shoulders:.5,waist:.3,arm:1.02,leg:1.08,bulk:.82},stance:"capoeira",hair:"curls",outfit:"capoeira",accessory:"bangles",specialType:"projectile",projectile:{color:16747039,secondary:16768358,speed:8.2,radius:.46,damage:15,slow:0},moves:{light:{label:"Sun Jab",startup:.075,damage:6,hitbox:{x:.95,y:1.5,r:.45}},heavy:{label:"Tornado Kick",damage:14.5,startup:.2,lift:2.6,hitbox:{x:1.25,y:1.25,r:.68}},special:{label:"Solar Arc",spell:"SOLAR ARC",type:"projectile",projectileAt:.3,startup:.3,recovery:.39,damage:15}}}),Oi({id:"frost",name:"FROST",short:"FRST",title:"THE GLACIER FANG",style:"MUAY THAI",role:"COUNTER",sigil:"氷",emblem:"❄",tagline:"Winter remembers every blow.",bio:"A champion of the high temples who fights with frozen rope wrapped around her fists. Frost gives ground like a glacier — slowly, and never without taking something with it.",ability:"Glacier Lance — a spear of black ice that chills the opponent and slows their movement.",comboHint:"LIGHT → HEAVY → GLACIER LANCE",stats:{power:7,speed:6,defense:7,health:7,jump:6},palette:{skin:15188914,skinShadow:10779762,hair:15332607,hairShine:16777215,primary:6546687,primaryDark:663856,secondary:1780280,cloth:14479093,trim:10483199,metal:12175830,aura:9563391,eye:13040639},build:{height:1,torso:.4,shoulders:.49,waist:.3,arm:.98,leg:1,bulk:.82},stance:"muaythai",hair:"braid",outfit:"muaythai",accessory:"ropes",specialType:"projectile",projectile:{color:7925247,secondary:15007743,speed:12.5,radius:.36,damage:14,slow:1.8},moves:{light:{label:"Frost Elbow",startup:.09,active:.07,recovery:.17,damage:6.4,hitbox:{x:.92,y:1.55,r:.45}},heavy:{label:"Avalanche Knee",damage:15,startup:.22,lift:2.2,hitbox:{x:1.16,y:1.3,r:.62}},special:{label:"Glacier Lance",spell:"GLACIER LANCE",type:"projectile",projectileAt:.26,startup:.27,recovery:.36,damage:14,shake:.32}}})],je=Object.fromEntries(cn.map(s=>[s.id,s])),Be={stageMin:-6.7,stageMax:6.7,gravity:-26,inputBuffer:.16},fn=[{id:"neon",name:"NEON DOJO",tagline:"NEO-KYOTO / ROOFTOP",location:"NEO-KYOTO",time:"22:40",crowd:"ROOFTOP",hazard:"NONE",desc:"A storm-lit shrine above the endless city. Neon, rain-slick stone, and the distant hum of a thousand trains.",colors:{accent:"#29f2ff",accent2:"#ff2e7e",sky:"linear-gradient(180deg,#020611 0%,#08152c 38%,#14203d 58%,#300b24 100%)",sun:"radial-gradient(circle at 50% 50%, #d9fbff, #2bb8ff 45%, transparent 70%)"},theme:{sky:198159,horizon:1715021,fog:396312,fogNear:18,fogFar:55,hemiSky:5601279,hemiGround:1444890,key:10480383,keyIntensity:2.4,rim:16723582,rimIntensity:3.2,fill:3233791,fillIntensity:1,floor:1053725,floorAccent:1383469,metal:3161167,emissive:2749183,lantern:16757852,particle:"rain",crowd:"city",groundPattern:"tiles",props:["torii","lanterns","neon","skyline","rain","shrine","crowd"]}},{id:"foundry",name:"SUNSET FOUNDRY",tagline:"IRON DISTRICT / FOUNDRY FLOOR",location:"IRON DISTRICT",time:"18:12",crowd:"WORKERS",hazard:"MOLTEN PITS",desc:"The old steelworks never closed; it just changed owners. Molten light, grinding chains, and a floor that remembers every fallen champion.",colors:{accent:"#ff8a2b",accent2:"#ffc247",sky:"linear-gradient(180deg,#1a0b0a 0%,#4d160d 36%,#a33918 58%,#e78234 78%,#ffd08a 100%)",sun:"radial-gradient(circle at 50% 50%, #fff3c4, #ff8a2b 45%, transparent 72%)"},theme:{sky:1641226,horizon:7154198,fog:1903624,fogNear:16,fogFar:52,hemiSky:16751452,hemiGround:1771524,key:16766624,keyIntensity:2.7,rim:16734751,rimIntensity:3.6,fill:16741412,fillIntensity:1.1,floor:2103832,floorAccent:3154974,metal:4931640,emissive:16742943,lantern:16757575,particle:"embers",crowd:"workers",groundPattern:"plates",props:["pipes","furnace","girders","chains","embers","crowd","smoke"]}},{id:"glacier",name:"FROZEN TEMPLE",tagline:"MOUNT SORROW / ETERNAL PEAK",location:"MOUNT SORROW",time:"05:06",crowd:"MONKS",hazard:"BLACK ICE",desc:"A shrine carved into a glacier that has not melted in four thousand years. The wind carries bells, and the ice carries the dead.",colors:{accent:"#8ff8ff",accent2:"#b6c8ff",sky:"linear-gradient(180deg,#01050e 0%,#06223c 34%,#0d506d 56%,#235f72 75%,#b6e3e4 100%)",sun:"radial-gradient(circle at 50% 50%, #ffffff, #8ff8ff 40%, transparent 70%)"},theme:{sky:132622,horizon:1194835,fog:529182,fogNear:17,fogFar:50,hemiSky:9038591,hemiGround:529437,key:14220287,keyIntensity:2.1,rim:6524159,rimIntensity:2.8,fill:3066879,fillIntensity:.85,floor:1516588,floorAccent:2308936,metal:6124674,emissive:9563391,lantern:10483199,particle:"snow",crowd:"monks",groundPattern:"ice",props:["pillars","shrine","icicles","snow","banners","moon","crowd"]}},{id:"garden",name:"JADE GARDEN",tagline:"IMPERIAL GROVE / FIRST LIGHT",location:"IMPERIAL GROVE",time:"06:24",crowd:"PILGRIMS",hazard:"NONE",desc:"A ceremonial garden where every stone was placed by a retired champion. Petals fall all year, and nothing here has ever been rushed.",colors:{accent:"#b8ff6a",accent2:"#ff6fae",sky:"linear-gradient(180deg,#0c1a1c 0%,#22443b 32%,#5a7b4a 55%,#d7a465 78%,#ffd7a0 100%)",sun:"radial-gradient(circle at 50% 50%, #fff2c7, #ffb45e 45%, transparent 72%)"},theme:{sky:660498,horizon:5073733,fog:726289,fogNear:19,fogFar:55,hemiSky:13101464,hemiGround:1318932,key:16770224,keyIntensity:2.5,rim:16740270,rimIntensity:2.4,fill:8963979,fillIntensity:.8,floor:1974552,floorAccent:2831138,metal:5067588,emissive:12124010,lantern:16761975,particle:"petals",crowd:"pilgrims",groundPattern:"wood",props:["bamboo","shrine","stoneLanterns","petals","waterfall","bridge","crowd"]}}],or=Object.fromEntries(fn.map(s=>[s.id,s])),vc=(s,t,e)=>Math.min(e,Math.max(t,s)),Yp=(s,t,e)=>s+(t-s)*e,Je=(s,t,e,n)=>Yp(s,t,1-Math.exp(-e*n)),ea=s=>1-Math.pow(1-vc(s,0,1),3),kn=s=>(s=vc(s,0,1),s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2);function jp(s="rgba(255,255,255,0.95)",t="rgba(255,255,255,0)"){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,s),i.addColorStop(.32,s),i.addColorStop(.68,"rgba(255,255,255,0.24)"),i.addColorStop(1,t),n.fillStyle=i,n.fillRect(0,0,128,128);const a=new dn(e);return a.colorSpace=me,a.needsUpdate=!0,a}function bc(s,t={}){return new He({color:s,roughness:t.roughness??.62,metalness:t.metalness??.1,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1,flatShading:t.flatShading??!1,transparent:t.transparent??!1,opacity:t.opacity??1,side:t.side??Ln,depthWrite:t.depthWrite??!0,toneMapped:t.toneMapped??!0})}function mi(s,t,e,n=[0,0,0],i=[0,0,0],a=[1,1,1],r=!0){const o=new Yt(t,e);return o.position.set(n[0],n[1],n[2]),o.rotation.set(i[0],i[1],i[2]),o.scale.set(a[0],a[1],a[2]),o.castShadow=r,o.receiveShadow=r,s.add(o),o}function Xt(s,t,e,n,i=[1,1,1],a=14){return mi(s,new sn(t,a,Math.max(8,a-4)),e,n,[0,0,0],i)}function $t(s,t,e,n,i=[0,0,0],a=!0){return mi(s,new qn(t[0],t[1],t[2]),e,n,i,[1,1,1],a)}function Ee(s,t,e,n,i,a,r=[0,0,0],o=12){return mi(s,new pi(t,e,n,o),i,a,r)}function na(s,t,e,n,i,a=[0,0,0],r=8){const o=new ci(t,e,4,r);return mi(s,o,n,i,a)}function Se(s,t,e,n,i,a=[0,0,0],r=Math.PI*2,o=16){return mi(s,new Es(t,e,6,o,r),n,i,a)}function Gi(s,t,e,n,i,a=[0,0,0],r=10){return mi(s,new Ms(t,e,r),n,i,a)}function ki(s,t,e,n,i=[1,1,1],a=18){const r=t.map(([o,l])=>new Ct(Math.max(1e-4,o),l));return mi(s,new xo(r,a),e,n,[0,0,0],i)}function yc(s){let t=s%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}function xi(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function $p(s,t=0,e=null){const n=xi(512,512),i=n.getContext("2d"),a=i.createLinearGradient(0,0,0,512);if(s.forEach(([o,l])=>a.addColorStop(o,l)),i.fillStyle=a,i.fillRect(0,0,512,512),e){const[o,l,c,d]=e,h=i.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,d),h.addColorStop(.35,d.replace(/[\d.]+\)$/,"0.35)")),h.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="lighter",i.fillStyle=h,i.fillRect(0,0,512,512),i.globalCompositeOperation="source-over"}if(t){let o=91;for(let l=0;l<t;l++){o=o*16807%2147483647;const c=o/2147483647*512;o=o*16807%2147483647;const d=o/2147483647*280;o=o*16807%2147483647;const h=.2+o/2147483647*.7;i.fillStyle=`rgba(200,240,255,${h})`,i.fillRect(c,d,1.1,1.1)}}const r=new dn(n);return r.colorSpace=me,r}function Kp(s,t,e){const n=xi(512,512),i=n.getContext("2d"),a="#"+t.toString(16).padStart(6,"0"),r="#"+e.toString(16).padStart(6,"0");if(i.fillStyle=a,i.fillRect(0,0,512,512),s==="tiles"){i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=2;for(let l=0;l<=8;l++){const c=l*64;i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke(),i.beginPath(),i.moveTo(c,0),i.lineTo(c,512),i.stroke()}for(let l=0;l<8;l++)for(let c=0;c<8;c++)(c+l)%3===0&&(i.fillStyle="rgba(255,255,255,0.025)",i.fillRect(c*64+2,l*64+2,60,60));i.strokeStyle=r,i.globalAlpha=.25,i.lineWidth=10,i.beginPath(),i.arc(256,256,150,0,Math.PI*2),i.stroke(),i.lineWidth=2,i.beginPath(),i.arc(256,256,168,0,Math.PI*2),i.stroke(),i.globalAlpha=1}else if(s==="plates"){i.strokeStyle="rgba(0,0,0,0.5)",i.lineWidth=4;for(let l=0;l<=8;l++)i.beginPath(),i.moveTo(0,l*64),i.lineTo(512,l*64),i.stroke();for(let l=0;l<8;l++)i.fillStyle=l%2?"rgba(255,255,255,0.018)":"rgba(0,0,0,0.07)",i.fillRect(l*64+5,4,54,504);for(let l=0;l<8;l++)for(let c=0;c<8;c++)i.fillStyle="rgba(0,0,0,0.55)",i.beginPath(),i.arc(c*64+12,l*64+12,2.5,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(c*64+52,l*64+52,2.5,0,Math.PI*2),i.fill();i.globalAlpha=.14,i.strokeStyle=r,i.lineWidth=16,i.strokeRect(20,20,472,472),i.globalAlpha=1}else if(s==="ice"){const l=i.createLinearGradient(0,0,512,512);l.addColorStop(0,a),l.addColorStop(.5,"#213946"),l.addColorStop(1,"#13242e"),i.fillStyle=l,i.fillRect(0,0,512,512),i.strokeStyle="rgba(180,240,255,0.25)";for(let c=0;c<34;c++){const d=Math.random()*512,h=Math.random()*512;i.lineWidth=Math.random()*2+.5,i.beginPath(),i.moveTo(d,h),i.lineTo(d+(Math.random()-.5)*130,h+(Math.random()-.5)*130),i.stroke()}i.globalAlpha=.2,i.strokeStyle=r,i.lineWidth=3,i.beginPath(),i.arc(256,256,160,0,Math.PI*2),i.stroke(),i.globalAlpha=1}else if(s==="wood"){for(let l=0;l<16;l++){const c=l*32;i.fillStyle=l%2?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.018)",i.fillRect(0,c,512,31),i.strokeStyle="rgba(0,0,0,0.38)",i.lineWidth=2,i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();for(let d=0;d<4;d++)i.strokeStyle=`rgba(0,0,0,${.04+Math.random()*.06})`,i.beginPath(),i.moveTo(0,c+Math.random()*30),i.bezierCurveTo(160,c+Math.random()*30,320,c+Math.random()*30,512,c+Math.random()*30),i.stroke()}i.globalAlpha=.18,i.strokeStyle=r,i.lineWidth=6,i.beginPath(),i.arc(256,256,150,0,Math.PI*2),i.stroke(),i.globalAlpha=1}for(let l=0;l<900;l++)i.fillStyle=`rgba(${Math.random()>.5?"255,255,255":"0,0,0"},${Math.random()*.045})`,i.fillRect(Math.random()*512,Math.random()*512,Math.random()*3+1,Math.random()*3+1);const o=new dn(n);return o.colorSpace=me,o.wrapS=o.wrapT=da,o.repeat.set(2,2),o.anisotropy=4,o}function Zp(s,t="#29f2ff",e=""){const n=xi(512,128),i=n.getContext("2d");i.clearRect(0,0,512,128),i.font='700 64px "Arial Narrow", Impact, sans-serif',i.textAlign="center",i.textBaseline="middle",i.shadowColor=t,i.shadowBlur=26,i.fillStyle=t,i.fillText(s,256,54),i.shadowBlur=10,i.fillText(s,256,54),e&&(i.shadowBlur=0,i.font='600 18px "Arial Narrow", sans-serif',i.fillStyle="rgba(255,255,255,0.72)",i.fillText(e,256,99));const a=new dn(n);return a.colorSpace=me,a}function Jp(s,t="#ff2e7e"){const e=xi(256,256),n=e.getContext("2d");n.clearRect(0,0,256,256),n.font='700 156px "Arial Narrow", "Noto Sans JP", sans-serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor=t,n.shadowBlur=28,n.fillStyle=t,n.fillText(s,128,138),n.shadowBlur=8,n.fillText(s,128,138);const i=new dn(e);return i.colorSpace=me,i}function tn(s="rgba(255,255,255,1)"){const t=xi(128,128),e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,s),n.addColorStop(.3,s.replace(/[\d.]+\)$/,"0.55)")),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new dn(t);return i.colorSpace=me,i}function ms(s="circle"){const t=xi(64,64),e=t.getContext("2d");if(e.clearRect(0,0,64,64),s==="petal"){e.translate(32,32),e.rotate(.5);const i=e.createLinearGradient(-18,-10,18,10);i.addColorStop(0,"rgba(255,190,214,0.95)"),i.addColorStop(1,"rgba(255,94,150,0.45)"),e.fillStyle=i,e.beginPath(),e.ellipse(0,0,18,8,0,0,Math.PI*2),e.fill()}else if(s==="snow"){const i=e.createRadialGradient(32,32,0,32,32,30);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(220,250,255,0.85)"),i.addColorStop(1,"rgba(200,240,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64)}else if(s==="spark"){e.translate(32,32),e.fillStyle="rgba(255,230,180,1)";for(let a=0;a<4;a++)e.rotate(Math.PI/4),e.fillRect(-1,-28,2,56);const i=e.createRadialGradient(0,0,0,0,0,14);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=i,e.beginPath(),e.arc(0,0,14,0,Math.PI*2),e.fill()}else{const i=e.createRadialGradient(32,32,0,32,32,28);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.4,"rgba(255,255,255,0.5)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64)}const n=new dn(t);return n.colorSpace=me,n}function Qp(s,t="#7d112c",e="#f6e8c9"){const n=xi(256,512),i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,256,512),i.strokeStyle="rgba(255,255,255,0.25)",i.lineWidth=6,i.strokeRect(10,10,236,492),i.font='700 94px "Arial Narrow", Impact, sans-serif',i.textAlign="center",i.fillStyle=e,s.split("").forEach((o,l)=>i.fillText(o,128,110+l*98));const r=new dn(n);return r.colorSpace=me,r}function tm(s){const t=s.rng,e=s.mat("cityDark",330002,{roughness:.92,metalness:.15}),n=s.mat("cityMid",726052,{roughness:.8,metalness:.24}),i=s.mat("toriiRed",6097688,{roughness:.62,metalness:.16}),a=s.mat("toriiBlack",856088,{roughness:.7,metalness:.24}),r=s.mat("shrineWood",2299162,{roughness:.8}),o=s.emissive("neonCyan",2749183,2.8),l=s.emissive("neonPink",16723582,2.4),c=s.emissive("lanternWarm",16754253,2.2),d=s.mat("lanternPaper",16757596,{roughness:.7,emissive:16735e3,emissiveIntensity:.55}),h=26,u=new qn(1,1,1),p=new ys(u,e,h),x=new de,_=[];for(let M=0;M<h;M++){const S=5+t()*18,R=1.1+t()*3.4,w=(t()-.5)*38,C=-16-t()*18;x.position.set(w,S/2-1,C),x.scale.set(R,S,1.6+t()*2),x.rotation.set(0,0,0),x.updateMatrix(),p.setMatrixAt(M,x.matrix);for(let F=0;F<14;F++)t()>.6||_.push(w+(t()-.5)*R*.8,t()*S,C+1+t()*.9)}p.instanceMatrix.needsUpdate=!0,p.frustumCulled=!1,s.root.add(p),s.disposables.push(u),s.materials.push(e);const m=new ce;m.setAttribute("position",new Zt(_,3));const f=new li({size:.12,map:s.tex(tn("rgba(120,220,255,0.9)")),color:10284799,transparent:!0,opacity:.8,depthWrite:!1,blending:pe,sizeAttenuation:!0});s.materials.push(f);const E=new Hi(m,f);E.frustumCulled=!1,s.root.add(E),s.disposables.push(m),s.addBox([20,.18,.18],[0,1.05,-6.3],n);for(let M=-9.5;M<=9.5;M+=1.9)s.addBox([.09,1.05,.09],[M,.53,-6.3],a);s.addBox([20,.08,.08],[0,.68,-6.3],o,[0,0,0]);for(const M of[-1,1])s.addBox([.55,5.3,.55],[M*4.05,2.65,-5],i),s.addBox([1,.35,1.2],[M*4.05,.17,-5],a),s.addBox([.42,.25,.42],[M*4.05,5.24,-5],a);s.addBox([10.2,.5,.72],[0,5.1,-5],i),s.addBox([10.4,.16,.86],[0,5.37,-5],a),s.addBox([8.4,.32,.55],[0,4.32,-5],i),s.addBox([8.6,.12,.66],[0,4.51,-5],o),s.addKanji("雷",[0,3.9,-4.68],1.15,"#54f6ff"),s.addBox([.22,1.1,.12],[0,4.6,-4.74],a);for(const M of[-1,1])for(const S of[0,1.4]){const R=M*(2.05+S);s.addBox([.035,.75,.035],[R,4.55,-4.9],a);const w=s.addSphere(.22,[R,4.13,-4.9],d,[1,1.25,1]);w.rotation.y=t()*3,s.addBox([.22,.05,.22],[R,4.38,-4.9],a),s.addBox([.16,.04,.16],[R,3.88,-4.9],a),s.addGlow([R,4.12,-4.75],"rgba(255,150,60,0.85)",1.5,.45)}s.addSign("MUKTIVERSO",[-7.3,4,-5.6],[4.4,1.1],"#29f2ff","FIGHTING LEAGUE",.14,.82),s.addSign("NEO-KYOTO",[7.2,3.25,-5.3],[3.2,.8],"#ff2e7e","SECTOR 09",-.14,.72),s.addKanji("雷",[-7.2,2.2,-3.4],1.6,"#52f5ff",.3),s.addKanji("闘",[7.5,1.8,-3],1.25,"#ff2e7e",-.3);for(const M of[-1,1])s.addBox([.12,4.2,.12],[M*7.7,2.1,-5.5],a),s.addBox([.15,.12,.15],[M*7.7,4.2,-5.5],M<0?o:l);s.addBox([7.2,.35,2.8],[0,3.1,-10.2],r),s.addBox([8.8,.3,3.4],[0,3.4,-10.2],a,[.05,0,0]);for(const M of[-1,1])s.addBox([.3,3,.3],[M*3,1.5,-10.2],i);s.addBox([7,.18,.2],[0,2.2,-8.8],c);for(const M of[-6.3,6.3])s.addCylinder(.12,.16,3.4,[M,1.7,-2.9],a,[0,0,0],8),s.addSphere(.17,[M,3.45,-2.9],c,[1,1.2,1]),s.addGlow([M,3.45,-2.65],"rgba(255,180,90,0.9)",1.4,.4);s.addCrowd(26,-7,.82,9,395537,.4),s.addGlow([0,.7,-14],"rgba(40,120,255,0.35)",18,.25),s.addGlow([0,3.2,-12],"rgba(255,46,126,0.18)",12,.18)}function em(s){const t=s.rng,e=s.mat("steelDark",2499362,{roughness:.58,metalness:.72}),n=s.mat("steelMid",4077361,{roughness:.45,metalness:.78}),i=s.mat("rust",5909014,{roughness:.86,metalness:.35}),a=s.mat("foundryBlack",657673,{roughness:.9,metalness:.2}),r=s.emissive("molten",16739094,3.2,{roughness:.25,metalness:.1}),o=s.emissive("moltenHot",16761415,4.2,{roughness:.2}),l=s.emissive("foundryLamp",16757596,2.8),c=s.mat("factoryBg",1051659,{roughness:.95});s.addBox([38,12,3],[0,5.2,-18],c);for(let x=0;x<7;x++){const _=-16+x*5.4,m=4+t()*6;s.addBox([3.8,m,2.2],[_,m/2+2,-16.8],c);for(let f=0;f<6;f++)t()>.55||s.addBox([.32,.46,.04],[_-1.2+f%3*1.2,3.2+Math.floor(f/3)*1.6,-15.65],l,[0,0,0],s.root,!1)}for(const x of[-12,12.5])s.addCylinder(1,1.35,13,[x,6.5,-19],a,[0,0,0],12),s.addCylinder(1.15,1.15,.6,[x,13.2,-19],i,[0,0,0],12),s.addBox([.35,.6,.1],[x,12.5,-17.9],l,[0,0,0],s.root,!1);const d=s.mat("furnaceShell",2893089,{roughness:.5,metalness:.68});s.addCylinder(2.4,2.8,4.8,[0,2.4,-8.1],d,[0,0,0],24),s.addCylinder(2.9,2.9,.6,[0,4.9,-8.1],n,[0,0,0],24),s.addCylinder(1.8,2.2,2.3,[0,6.1,-8.1],d,[0,0,0],20),s.addCylinder(1.3,1.3,1,[0,7.7,-8.1],e,[0,0,0],16);const h=new Yt(new mo(1.65,32),s.mat("furnaceMouth",16730634,{emissive:16727304,emissiveIntensity:3.2,roughness:.2}));h.position.set(0,2.9,-5.54),s.root.add(h),s.disposables.push(h.geometry),s.addGlow([0,2.9,-5.2],"rgba(255,102,20,0.95)",8,.8),s.addGlow([0,4.3,-7.5],"rgba(255,110,30,0.45)",16,.3);for(let x=0;x<12;x++){const _=x/12*Math.PI*2;s.addSphere(.09,[Math.cos(_)*2,2.9+Math.sin(_)*2,-5.52],o,[1,1,.5])}s.addCylinder(.8,1.1,6,[0,11.2,-8.1],a,[0,0,0],14),s.addGlow([.2,13.2,-8.1],"rgba(80,60,55,0.3)",9,.25),s.addBox([23,.4,1.7],[0,4.4,-6.6],e),s.addBox([23,.09,.09],[0,5.3,-6],i);for(let x=-10.5;x<=10.5;x+=1.5)s.addBox([.06,.9,.06],[x,4.9,-6],i);for(const x of[-9,9])s.addBox([.5,8.8,.5],[x,4.4,-6.8],e),s.addBox([.18,9.2,.18],[x,4.6,-7.4],i,[0,0,.25]);for(const x of[-1,1])s.addBox([.35,8.5,.35],[x*6.2,4.5,-10],n,[0,0,x*.25]),s.addBox([.25,7,.25],[x*7.4,4.2,-9.5],i,[0,0,x*-.55]);s.addBox([14,.35,.35],[0,8.4,-9.4],n),s.addBox([14,.18,.18],[0,7,-9.4],i);for(const x of[-1,1])s.addBox([2.4,.16,8],[x*7.3,.05,1],r,[0,0,0],s.root,!1),s.addGlow([x*7.3,.35,1],"rgba(255,120,30,0.55)",7,.45),s.addBox([2.9,.42,.35],[x*7.3,.21,5.1],a),s.addBox([2.9,.42,.35],[x*7.3,.21,-3.1],a),s.addPointLight([x*6.6,.8,2],16738842,22,12,2);for(const x of[-1,1])s.addCylinder(.22,.22,7.6,[x*8.9,3.8,-3.2],n,[0,0,0],10),s.addCylinder(.22,.22,4.2,[x*6.8,6,-3.2],n,[0,0,Math.PI/2],10),s.addCylinder(.28,.28,.5,[x*8.9,2,-3.2],i,[0,0,0],10),s.addCylinder(.28,.28,.5,[x*8.9,5.5,-3.2],i,[0,0,0],10);for(const x of[-4.4,4.4]){for(let _=0;_<6;_++)s.addCylinder(.05,.05,.5,[x,8.4-_*.48,-6.4],n,[0,0,0],6);s.addBox([.55,.08,.55],[x,5.5,-6.4],i)}for(const x of[-4,4])s.addBox([.04,2,.04],[x,7,-4.2],a),s.addSphere(.24,[x,6,-4.2],l,[1,1.2,1]),s.addGlow([x,5.9,-4],"rgba(255,190,110,0.9)",2.2,.55),s.addPointLight([x,5.8,-3.8],16753997,12,10,2);s.addCrowd(16,-7.6,4.45,8.2,525830,.3);const u=s.tex(tn("rgba(100,90,85,0.28)")),p=[];for(let x=0;x<7;x++){const _=s.addBillboard(u,[.2+(t()-.5)*2,13+t()*4,-8.1],3+t()*3,9075314,.25,!1);_.userData.speed=.35+t()*.4,p.push(_)}s.animated.push(x=>{for(const _ of p)_.position.y+=_.userData.speed*x,_.position.x+=Math.sin(s.time*.4+_.position.y)*.08*x,_.material.opacity=Math.max(.02,.25-(_.position.y-13)*.02),_.position.y>18&&(_.position.y=12,_.material.opacity=.25)}),s.addGlow([0,1.2,-12],"rgba(255,90,20,0.18)",22,.2)}function nm(s){const t=s.rng,e=new He({color:9363442,emissive:1871792,emissiveIntensity:.45,roughness:.12,metalness:.1,transparent:!0,opacity:.55});s.materials.push(e),s.mat("iceDark",1718857,{roughness:.3,metalness:.2});const n=s.mat("snow",14413558,{roughness:.88,metalness:0}),i=s.mat("glacierRock",1054753,{roughness:.92,metalness:.1}),a=s.mat("frozenWood",3095880,{roughness:.82,metalness:.15}),r=s.mat("frozenWoodLight",5860726,{roughness:.68}),o=s.emissive("iceGlow",9435391,2.6),l=s.emissive("iceMoon",15269887,3),c=s.mat("deepIce",532525,{roughness:.5,metalness:.2,transparent:!0,opacity:.8});for(let h=0;h<9;h++){const u=-28+h*7+(t()-.5)*2,p=9+t()*13,x=s.addCylinder(.5,3.5+t()*3.5,p,[u,p/2-2,-23-t()*8],i,[0,t()*3,0],5);x.scale.z=.8,s.addCylinder(.05,2+t()*1.2,p*.35,[u,p*.82,-23-t()*8],n,[0,t()*3,0],5)}const d=[[-8.2,3,-3.6],[-7.5,4.6,-6.3],[8.2,3.4,-3.2],[7.3,5.2,-6.5],[-5.2,2.3,-9.5],[5.4,2.6,-9.6],[-9.6,2,1.7],[9.2,2.2,1.5]];for(let h=0;h<d.length;h++){const[u,p,x]=d[h],_=.12+t()*.2,m=.55+t()*.4;s.addCylinder(_,m,p,[u,p/2,x],h%3===0?e:c,[0,t()*3,0],6),s.addCylinder(_*.6,_,p*.25,[u,p+p*.1,x],e,[0,t()*3,0],6),s.addGlow([u,p*.6,x+.45],"rgba(130,240,255,0.35)",p*1.2,.25)}for(let h=0;h<16;h++){const u=-9+h/15*18;Math.abs(u)<5.5||s.addSphere(.7+t()*.6,[u,.1,-6+t()*1.4],n,[1.6,.35,1])}for(const h of[-1,1])for(let u=0;u<5;u++)s.addSphere(.55+t()*.4,[h*(9.4+t()),.05,-4+u*2],n,[1.8,.4,1.2]);for(const h of[-1,1]){s.addBox([.46,5,.46],[h*3.9,2.5,-5.6],a),s.addBox([.7,.4,.9],[h*3.9,.2,-5.6],n),s.addBox([.28,.3,.28],[h*3.9,5,-5.6],o);for(let u=0;u<4;u++)s.addCylinder(.02,.09,.4+t()*.5,[h*(3.9+(t()-.5)*.8),4.6-u*.18,-5.25],e,[0,0,0],5)}s.addBox([9.4,.42,.7],[0,5,-5.6],r),s.addBox([9.8,.26,.9],[0,5.28,-5.6],n),s.addBox([7.6,.26,.5],[0,4.18,-5.6],a),s.addBox([7.8,.3,.65],[0,4.4,-5.6],n),s.addKanji("氷",[0,3.7,-5.2],1.1,"#a8f9ff");for(const h of[-2.8,-1.1,1.1,2.8])s.addCylinder(.025,.11,.8+t()*.7,[h,3.8,-5.2],e,[0,0,0],5);s.addBanner("氷",[-7,3.8,-5.8],[.9,2.8],"#0c2d3b","#b9f8ff",.12),s.addBanner("静",[7,3.7,-5.8],[.9,2.8],"#0c2d3b","#b9f8ff",-.12);for(const h of[-1,1]){const u=h*6.4;s.addCylinder(.32,.22,.7,[u,.35,-2.3],i,[0,0,0],10),s.addSphere(.3,[u,1.05,-2.3],l,[1,1.3,1]),s.addGlow([u,1.15,-2.1],"rgba(120,235,255,0.9)",2.3,.55),s.addPointLight([u,1.1,-2],8383231,14,11,2)}for(const h of[-1,1]){s.addCylinder(.11,.22,4.6,[h*8.6,2.4,-4.8],a,[0,0,h*.16],7);for(let u=0;u<6;u++){const p=1.2+u*.55;s.addCylinder(.05,.08,1,[h*(8.35-u*.12),p+.6,-4.8+u*.08],r,[0,0,h*(.8+t()*.3)],5),s.addSphere(.09,[h*(7.7-u*.1),p+1.05,-4.7],o,[1,.5,1])}}s.addGlow([0,.55,-7.5],"rgba(160,230,255,0.25)",20,.28),s.addGlow([-9,1,-2],"rgba(130,230,255,0.25)",8,.25),s.addGlow([9,1,-2],"rgba(130,230,255,0.25)",8,.25),s.addCrowd(18,-7.4,.75,8.5,462871,.35)}function im(s){const t=s.rng,e=s.mat("gardenStone",3817784,{roughness:.86,metalness:.08}),n=s.mat("gardenStoneDark",2106911,{roughness:.9}),i=s.mat("gardenWood",4922392,{roughness:.72,metalness:.1}),a=s.mat("gardenWoodDark",2625551,{roughness:.82}),r=s.mat("gardenRoof",2434858,{roughness:.65,metalness:.22}),o=s.mat("bambooGreen",4811579,{roughness:.68}),l=s.mat("bambooLight",8100684,{roughness:.58}),c=s.mat("bambooLeaf",3755823,{roughness:.8}),d=s.emissive("gardenGold",16761415,2),h=s.emissive("gardenWarm",16757596,2.5),u=s.mat("gardenPaper",16769196,{roughness:.8,emissive:16751160,emissiveIntensity:.45}),p=new He({color:2845546,emissive:670524,emissiveIntensity:.3,roughness:.08,metalness:.5,transparent:!0,opacity:.72});s.materials.push(p);for(let v=0;v<8;v++){const g=-28+v*8;s.addSphere(8+t()*5,[g,-4+t()*2,-26-t()*5],s.mat("hill",1582365,{roughness:1}),[1.2,.42,.7])}const x=42,_=new pi(.035,.06,1,6),m=new ys(_,o,x),f=new de,E=[];for(let v=0;v<x;v++){const T=(v%2?1:-1)*(9.4+t()*5.8),L=-7.5+t()*6,D=4+t()*6;if(f.position.set(T,D/2,L),f.scale.set(1,D,1),f.rotation.set((t()-.5)*.12,t()*3,(t()-.5)*.12),f.updateMatrix(),m.setMatrixAt(v,f.matrix),t()>.45)for(let B=0;B<4;B++)E.push([T+(t()-.5)*1.3,D*(.55+t()*.4),L+(t()-.5)*1.2])}m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,s.root.add(m),s.disposables.push(_),s.materials.push(o);const M=new Ki(.7,.22),S=new ys(M,c,E.length);E.forEach((v,g)=>{f.position.set(v[0],v[1],v[2]),f.rotation.set(t()*2,t()*3,t()*2),f.scale.setScalar(.8+t()*1.4),f.updateMatrix(),S.setMatrixAt(g,f.matrix)}),S.instanceMatrix.needsUpdate=!0,S.frustumCulled=!1,s.root.add(S),s.disposables.push(M),s.materials.push(c);for(const v of[-1,1])for(let g=0;g<3;g++){const T=v*(7.7+g*.55),L=-2.2-g*1.4,D=3.4+t()*2.2;s.addCylinder(.055,.09,D,[T,D/2,L],g%2?l:o,[0,0,v*.05],6);for(let B=0;B<4;B++)s.addCylinder(.06,.065,.05,[T,1+B*(D/5),L],l,[0,0,0],6);for(let B=0;B<4;B++){const G=s.addPlane([.8,.2],[T+v*(.5+t()*.5),D*.6+B*.5,L],c,[t(),t()*3,t()]);G.castShadow=!1}}s.addBox([8,.5,4.2],[0,.25,-9.2],n);for(const v of[-1,1])for(const g of[-10.3,-8.1])s.addCylinder(.2,.24,3.5,[v*3.1,2.1,g],i,[0,0,0],8);s.addBox([7.4,.4,3.6],[0,3.9,-9.2],a),s.addBox([9.6,.28,5],[0,4.15,-9.2],r,[.08,0,0]),s.addBox([8.8,.22,4.4],[0,4.48,-9.2],r,[.14,0,0]);for(const v of[-1,1])s.addBox([1.8,.16,4.2],[v*5.1,4.25,-9.2],r,[.12,0,v*.1]),s.addBox([1.4,.1,3.6],[v*5.5,4.5,-9.2],r,[.2,0,v*.16]);s.addBox([6.8,.2,.18],[0,3.55,-7.5],d),s.addKanji("和",[0,3.3,-7.25],1.3,"#ffd270");for(const v of[-2.4,0,2.4])s.addBox([.025,.6,.025],[v,3.4,-7.7],a),s.addSphere(.18,[v,3.05,-7.7],u,[1,1.25,1]),s.addGlow([v,3.02,-7.5],"rgba(255,180,90,0.8)",1.7,.4);for(const v of[-1,1]){const g=v*5.2,T=-1.4;s.addBox([.5,.22,.5],[g,.11,T],n),s.addCylinder(.12,.17,.9,[g,.66,T],e,[0,0,0],6),s.addBox([.42,.16,.42],[g,1.18,T],e),s.addBox([.3,.28,.3],[g,1.4,T],h),s.addBox([.48,.1,.48],[g,1.58,T],e),s.addGlow([g,1.4,T+.15],"rgba(255,180,80,0.9)",1.5,.45),s.addPointLight([g,1.4,T+.3],16757596,8,8,2)}const R=-7.8;s.addBox([3.8,.22,1.5],[R,.75,-5.2],i,[0,0,.1]);for(const v of[-1,1]){s.addBox([4,.12,.12],[R,1.35,-5.2+v*.7],i);for(let g=-1;g<=1;g++)s.addCylinder(.06,.06,.7,[R+g*1.4,1.05,-5.2+v*.7],i,[0,0,0],5)}const w=new Le({color:10348511,transparent:!0,opacity:.26,depthWrite:!1,blending:pe});s.materials.push(w);const C=s.addPlane([2.8,7.2],[10.6,3.8,-9.5],w,[0,-.2,0]);C.renderOrder=1;const F=s.addPlane([1.2,5.8],[10.3,3,-9.3],w.clone(),[0,-.2,0]);F.material.opacity=.18,s.materials.push(F.material),s.addGlow([10.4,1,-8.8],"rgba(180,255,240,0.35)",5,.3),s.addCylinder(1.2,1.8,1,[10.4,.2,-9.4],p,[0,0,0],12),s.addGlow([0,.6,-8],"rgba(255,190,130,0.2)",18,.28),s.addGlow([-8.5,1.2,-4],"rgba(170,255,150,0.18)",8,.2);for(let v=0;v<5;v++){const g=-4+v*2;s.addSphere(.13,[g,3.4+Math.sin(v*1.4)*.12,-3.8],u,[1,1.2,1]),s.addGlow([g,3.4,-3.65],"rgba(255,170,80,0.7)",.9,.35)}s.addCrowd(22,-7.2,.8,9.2,1053710,.45)}function sm(s){switch(s.data.id){case"foundry":em(s);break;case"glacier":nm(s);break;case"garden":im(s);break;case"neon":default:tm(s);break}}new U(0,1,0);class am{constructor(t,e,n="high"){this.scene=t,this.data=e,this.theme=e.theme,this.quality=n,this.root=new Wt,this.root.name=`arena-${e.id}`,this.scene.add(this.root),this.materialCache=new Map,this.materials=[],this.textures=[],this.animated=[],this.tweens=[],this.time=0,this.rng=yc(e.id.split("").reduce((i,a)=>i+a.charCodeAt(0),7)),this.disposables=[],t.fog=new uo(this.theme.fog,this.theme.fogNear,this.theme.fogFar),this.buildLights(),this.buildSky(),this.buildGround(),this.buildEdge(),sm(this),this.buildParticles()}mat(t,e,n={}){if(this.materialCache.has(t))return this.materialCache.get(t);const i=bc(e,n);return this.materialCache.set(t,i),this.materials.push(i),i}emissive(t,e,n=1.6,i={}){const a=`emissive-${t}-${e}`;if(this.materialCache.has(a))return this.materialCache.get(a);const r=new He({color:e,emissive:e,emissiveIntensity:n,roughness:i.roughness??.35,metalness:i.metalness??.2,transparent:i.transparent??!1,opacity:i.opacity??1});return this.materialCache.set(a,r),this.materials.push(r),r}tex(t){return this.textures.push(t),t}addBox(t,e,n,i=[0,0,0],a=this.root,r=!0){const o=new Yt(new qn(t[0],t[1],t[2]),n);return o.position.set(e[0],e[1],e[2]),o.rotation.set(i[0],i[1],i[2]),o.castShadow=r,o.receiveShadow=r,a.add(o),this.disposables.push(o.geometry),o}addCylinder(t,e,n,i,a,r=[0,0,0],o=12,l=this.root,c=!0){const d=new Yt(new pi(t,e,n,o),a);return d.position.set(i[0],i[1],i[2]),d.rotation.set(r[0],r[1],r[2]),d.castShadow=c,d.receiveShadow=c,l.add(d),this.disposables.push(d.geometry),d}addSphere(t,e,n,i=[1,1,1],a=this.root){const r=new Yt(new sn(t,16,12),n);return r.position.set(e[0],e[1],e[2]),r.scale.set(i[0],i[1],i[2]),r.castShadow=!0,r.receiveShadow=!0,a.add(r),this.disposables.push(r.geometry),r}addPlane(t,e,n,i=[0,0,0],a=this.root){const r=new Yt(new Ki(t[0],t[1]),n);return r.position.set(e[0],e[1],e[2]),r.rotation.set(i[0],i[1],i[2]),a.add(r),this.disposables.push(r.geometry),r}addBillboard(t,e,n,i=16777215,a=1,r=!0){const o=new zn({map:t,color:i,transparent:!0,opacity:a,depthWrite:!1,blending:r?pe:Gn});this.materials.push(o);const l=new si(o);return l.position.set(e[0],e[1],e[2]),l.scale.set(n,n,1),this.root.add(l),l}addGlow(t,e,n=2,i=.7){const a=this.tex(tn(e));return this.addBillboard(a,t,n,16777215,i,!0)}addSign(t,e,n,i="#29f2ff",a="",r=0,o=.95){const l=this.tex(Zp(t,i,a)),c=new Le({map:l,transparent:!0,opacity:o,depthWrite:!1,blending:pe,side:Ge,toneMapped:!1});this.materials.push(c);const d=this.addPlane(n,e,c,[0,r,0]);return d.renderOrder=2,d}addKanji(t,e,n,i="#ff2e7e",a=0){const r=this.tex(Jp(t,i)),o=new Le({map:r,transparent:!0,depthWrite:!1,blending:pe,side:Ge,toneMapped:!1});return this.materials.push(o),this.addPlane(n,e,o,[0,a,0])}addBanner(t,e,n,i="#791229",a="#f1dfb8",r=0){const o=this.tex(Qp(t,i,a)),l=new He({map:o,roughness:.9,side:Ge});return this.materials.push(l),this.addPlane(n,e,l,[0,r,0])}addCrowd(t=26,e=-6.7,n=.85,i=9.5,a=658450,r=.5){const o=new ci(.2,.62,3,7),l=new sn(.16,8,6),c=new He({color:a,roughness:.9,metalness:.02}),d=new He({color:a,roughness:.9});this.materials.push(c,d);const h=new ys(o,c,t),u=new ys(l,d,t),p=new de;for(let x=0;x<t;x++){const _=(this.rng()-.5)*i*2,m=e+(this.rng()-.5)*1.2,f=.85+this.rng()*r;p.position.set(_,n*f,m),p.rotation.set(0,(this.rng()-.5)*.5,0),p.scale.setScalar(.8+this.rng()*.35),p.updateMatrix(),h.setMatrixAt(x,p.matrix),p.position.y+=.52*f,p.scale.multiplyScalar(.9),p.updateMatrix(),u.setMatrixAt(x,p.matrix)}return h.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,h.frustumCulled=!1,u.frustumCulled=!1,this.root.add(h,u),this.disposables.push(o,l),{bodies:h,heads:u}}addPointLight(t,e,n=10,i=12,a=2){const r=new Jr(e,n,i,a);return r.position.set(t[0],t[1],t[2]),this.root.add(r),r}buildLights(){const t=this.theme,e=new Kh(t.hemiSky,t.hemiGround,.75);this.root.add(e);const n=new ol(t.key,t.keyIntensity);n.position.set(4.5,10,7),n.target.position.set(0,1,0),n.castShadow=!0;const i=this.quality==="low"?512:1024;n.shadow.mapSize.set(i,i),n.shadow.camera.left=-11,n.shadow.camera.right=11,n.shadow.camera.top=11,n.shadow.camera.bottom=-7,n.shadow.camera.near=1,n.shadow.camera.far=30,n.shadow.bias=-6e-4,n.shadow.normalBias=.035,this.root.add(n,n.target),this.keyLight=n;const a=new ol(t.rim,t.rimIntensity);a.position.set(-7,6,-8),a.target.position.set(0,1.2,0),this.root.add(a,a.target);const r=new Jr(t.fill,18,26,2);r.position.set(3,3.5,6),this.root.add(r);const o=new Jh(16777215,55,30,.62,.9,1.6);o.position.set(0,12,4),o.target.position.set(0,0,0),this.root.add(o,o.target)}buildSky(){this.theme;const t={neon:[[0,"#01030a"],[.38,"#071329"],[.61,"#14213d"],[.78,"#2a0b27"],[1,"#09050d"]],foundry:[[0,"#160806"],[.3,"#45130b"],[.55,"#942f14"],[.75,"#e07a2f"],[1,"#1b0a06"]],glacier:[[0,"#01040c"],[.32,"#06203c"],[.58,"#0d4e6b"],[.78,"#2b7a88"],[1,"#07121c"]],garden:[[0,"#081316"],[.3,"#1e3b34"],[.56,"#587644"],[.78,"#c99a5e"],[1,"#1b1b12"]]}[this.data.id]||[[0,"#05070d"],[1,"#05070d"]],e={neon:[390,330,190,"rgba(60,200,255,0.32)"],foundry:[380,350,230,"rgba(255,120,40,0.5)"],glacier:[400,300,200,"rgba(120,230,255,0.32)"],garden:[380,340,210,"rgba(255,190,100,0.38)"]}[this.data.id],n=this.tex($p(t,this.data.id==="neon"||this.data.id==="glacier"?110:0,e)),i=new Le({map:n,depthWrite:!1,fog:!1,toneMapped:!1});this.materials.push(i);const a=this.addPlane([80,48],[0,13,-34],i,[0,0,0]);if(a.renderOrder=-20,this.data.id==="neon"){this.addBillboard(this.tex(tn("rgba(180,245,255,0.9)")),[-10,11.5,-26],7,16777215,.8,!0);const r=this.tex(tn("rgba(235,255,255,1)"));this.addBillboard(r,[-10,11.5,-25.9],2.2,15269887,.95,!1)}else this.data.id==="foundry"?(this.addBillboard(this.tex(tn("rgba(255,210,130,0.95)")),[8,8.2,-27],12,16761975,.55,!0),this.addBillboard(this.tex(tn("rgba(255,245,210,1)")),[8,8.2,-26.9],4.2,16769184,.9,!1)):this.data.id==="glacier"?(this.addBillboard(this.tex(tn("rgba(200,250,255,0.95)")),[-8,10.8,-27],8,14220287,.55,!0),this.addBillboard(this.tex(tn("rgba(255,255,255,1)")),[-8,10.8,-26.9],2.6,16777215,.9,!1)):(this.addBillboard(this.tex(tn("rgba(255,225,160,0.9)")),[9,8.8,-28],14,16765578,.52,!0),this.addBillboard(this.tex(tn("rgba(255,250,225,1)")),[9,8.8,-27.9],4.6,16773826,.85,!1))}buildGround(){const t=this.theme,e=this.tex(Kp(t.groundPattern,t.floor,t.floorAccent));this.floorMaterial=new He({map:e,color:16777215,roughness:.48,metalness:.28}),this.materials.push(this.floorMaterial),this.addBox([32,.8,18],[0,-.4,0],this.floorMaterial,[0,0,0]);const n=this.mat("lowerSlab",461327,{roughness:.9,metalness:.25});this.addBox([34,1.3,20],[0,-1.15,0],n,[0,0,0]);const i=this.mat("stepStone",t.floorAccent,{roughness:.72,metalness:.2});this.addBox([34,.32,1.8],[0,-.16,9.9],i),this.addBox([34,.55,1.1],[0,-.38,11.2],i),this.addBox([34,.8,.7],[0,-.6,12.2],this.mat("stepDark",395276,{roughness:.9}));const a=new Ot(t.emissive),r=new He({color:a,emissive:a,emissiveIntensity:2.6,roughness:.3,metalness:.4});this.materials.push(r),this.addBox([19.4,.035,.08],[0,.018,6.4],r),this.addBox([19.4,.035,.08],[0,.018,-6.4],r),this.addBox([.08,.035,12.8],[-9.7,.018,0],r),this.addBox([.08,.035,12.8],[9.7,.018,0],r);const o=new Yt(new ya(2.9,3.04,64),new Le({color:t.emissive,transparent:!0,opacity:.28,blending:pe,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.016,this.root.add(o),this.disposables.push(o.geometry),this.addKanji(this.data.id==="foundry"?"鋼":this.data.id==="glacier"?"氷":this.data.id==="garden"?"和":"雷",[0,.018,0],4,"#"+t.emissive.toString(16).padStart(6,"0"),0).rotation.x=-Math.PI/2;const l=this.root.children[this.root.children.length-1];l!=null&&l.isMesh&&(l.rotation.x=-Math.PI/2,l.material.opacity=.09)}buildEdge(){const t=this.theme,e=this.mat("edgePosts",t.floorAccent,{roughness:.55,metalness:.55}),n=this.emissive("edgeGlow",t.emissive,2.2,{roughness:.4,metalness:.4});for(const i of[-1,1])for(let a=-3;a<=3;a++){const r=i*9.72,o=a*2;this.addBox([.18,.55,.18],[r,.27,o],e),this.addBox([.12,.08,.12],[r,.55,o],n)}}buildParticles(){const t=this.theme.particle;t==="rain"?this.buildRain():t==="snow"?this.buildSnow():t==="embers"?this.buildEmbers():t==="petals"&&this.buildPetals()}buildRain(){const t=this.quality==="low"?90:150,e=new Float32Array(t*6),n=new Float32Array(t);for(let o=0;o<t;o++){const l=(this.rng()-.5)*34,c=this.rng()*16,d=-8+this.rng()*15;e[o*6]=l,e[o*6+1]=c,e[o*6+2]=d,e[o*6+3]=l-.03,e[o*6+4]=c+.6,e[o*6+5]=d,n[o]=14+this.rng()*10}const i=new ce;i.setAttribute("position",new Re(e,3));const a=new po({color:9427199,transparent:!0,opacity:.24,depthWrite:!1});this.materials.push(a);const r=new Yh(i,a);r.frustumCulled=!1,this.root.add(r),this.disposables.push(i),this.animated.push(o=>{const l=i.attributes.position.array;for(let c=0;c<t;c++)if(l[c*6+1]-=n[c]*o,l[c*6+4]-=n[c]*o,l[c*6+1]<-.2){const d=(this.rng()-.5)*34,h=12+this.rng()*6,u=-8+this.rng()*15;l[c*6]=d,l[c*6+1]=h,l[c*6+2]=u,l[c*6+3]=d-.03,l[c*6+4]=h+.6,l[c*6+5]=u}i.attributes.position.needsUpdate=!0})}buildSnow(){const t=this.quality==="low"?120:220,e=new Float32Array(t*3),n=new Float32Array(t),i=new Float32Array(t);for(let c=0;c<t;c++)e[c*3]=(this.rng()-.5)*34,e[c*3+1]=this.rng()*14,e[c*3+2]=-8+this.rng()*15,n[c]=.7+this.rng()*1.4,i[c]=this.rng()*Math.PI*2;const a=new ce;a.setAttribute("position",new Re(e,3));const r=this.tex(ms("snow")),o=new li({size:.16,map:r,transparent:!0,opacity:.7,depthWrite:!1,color:14678783,blending:pe,sizeAttenuation:!0});this.materials.push(o);const l=new Hi(a,o);l.frustumCulled=!1,this.root.add(l),this.disposables.push(a),this.animated.push(c=>{const d=a.attributes.position.array;for(let h=0;h<t;h++)d[h*3+1]-=n[h]*c,d[h*3]+=Math.sin(this.time*.7+i[h])*.12*c,d[h*3+1]<0&&(d[h*3+1]=13+this.rng()*3,d[h*3]=(this.rng()-.5)*34);a.attributes.position.needsUpdate=!0})}buildEmbers(){const t=this.quality==="low"?80:140,e=new Float32Array(t*3),n=new Float32Array(t),i=new Float32Array(t);for(let c=0;c<t;c++)e[c*3]=(this.rng()-.5)*30,e[c*3+1]=this.rng()*10,e[c*3+2]=-6+this.rng()*12,n[c]=.4+this.rng()*1.2,i[c]=this.rng()*Math.PI*2;const a=new ce;a.setAttribute("position",new Re(e,3));const r=this.tex(ms("spark")),o=new li({size:.2,map:r,transparent:!0,opacity:.8,depthWrite:!1,color:16752704,blending:pe,sizeAttenuation:!0});this.materials.push(o);const l=new Hi(a,o);l.frustumCulled=!1,this.root.add(l),this.disposables.push(a),this.animated.push(c=>{const d=a.attributes.position.array;for(let h=0;h<t;h++)d[h*3+1]+=n[h]*c,d[h*3]+=Math.sin(this.time*1.5+i[h])*.3*c,d[h*3+1]>11&&(d[h*3+1]=0,d[h*3]=(this.rng()-.5)*30);a.attributes.position.needsUpdate=!0})}buildPetals(){const t=this.quality==="low"?80:130,e=new Float32Array(t*3),n=new Float32Array(t),i=new Float32Array(t);for(let c=0;c<t;c++)e[c*3]=(this.rng()-.5)*32,e[c*3+1]=this.rng()*13,e[c*3+2]=-8+this.rng()*15,n[c]=.35+this.rng()*.7,i[c]=this.rng()*Math.PI*2;const a=new ce;a.setAttribute("position",new Re(e,3));const r=this.tex(ms("petal")),o=new li({size:.19,map:r,transparent:!0,opacity:.85,depthWrite:!1,color:16757966,blending:Gn,sizeAttenuation:!0});this.materials.push(o);const l=new Hi(a,o);l.frustumCulled=!1,this.root.add(l),this.disposables.push(a),this.animated.push(c=>{const d=a.attributes.position.array;for(let h=0;h<t;h++)d[h*3+1]-=n[h]*c,d[h*3]+=Math.sin(this.time*1.1+i[h])*.4*c+.12*c,d[h*3+1]<.05&&(d[h*3+1]=12+this.rng()*3,d[h*3]=(this.rng()-.5)*32);a.attributes.position.needsUpdate=!0})}update(t){this.time+=t;for(const e of this.animated)e(t)}dispose(){var t,e,n,i;this.scene.remove(this.root),this.root.traverse(a=>{var r,o;a.isMesh&&((o=(r=a.geometry)==null?void 0:r.dispose)==null||o.call(r))});for(const a of this.materials)a.map&&((e=(t=a.map).dispose)==null||e.call(t)),(n=a.dispose)==null||n.call(a);for(const a of this.textures)(i=a.dispose)==null||i.call(a);this.scene.fog=null}}function rm(s){const{build:t,palette:e}=s,n=s.height=t.height,i=t.bulk||1,a=t.arm||1,r=t.leg||1,o=.92*n,l=.415*n*r,c=.4*n*r,d=.3*n*a,h=.265*n*a,u=.225*n*(t.shoulders/.52),p=.145*n*(.8+i*.24),x=.2*n*(.82+i*.26),_={s:n,bulk:i,hipY:o,thighLen:l,shinLen:c,upperArmLen:d,foreArmLen:h,shoulderWidth:u,hipWidth:p,torsoWidth:x};s.dims=_;const m=s.mat("skin",e.skin,{roughness:.72,metalness:.02}),f=s.mat("skinShade",e.skinShadow,{roughness:.8}),E=s.bodyPivot,M=new Wt;M.position.y=o,E.add(M),s.joints.hips=M;const S=new Wt;M.add(S),s.joints.spine=S;const R=new Wt;R.position.y=.37*n,S.add(R),s.joints.chest=R;const w=new Wt;w.position.y=.205*n,R.add(w),s.joints.neck=w;const C=new Wt;C.position.y=.09*n,w.add(C),s.joints.head=C;const v=ki(S,[[.001,0],[.14,.015],[.19,.09],[.225,.19],[.255,.29],[.285,.36],[.255,.44],[.2,.5],[.145,.53]],m,[0,.005,0],[x/.22,1,.63],20);s.parts.torso=v,Xt(S,.19*n,m,[0,.12*n,0],[1.05,.9,.74]),Xt(S,.145*n,f,[0,.03*n,-.01],[1.05,.7,.8],12),Xt(M,.18*n,m,[0,-.02*n,0],[1,.8,.78]),Ee(w,.068*n*i,.08*n*i,.13*n,m,[0,.02*n,0],[0,0,0],12),Xt(R,.13*n,f,[0,.19*n,-.01],[1.4,.55,.8],12),Ee(w,.032*n,.032*n,.06*n,f,[0,.09*n,0],[0,0,0],8);for(const g of[-1,1]){const T=g<0?"L":"R",L=new Wt;L.position.set(g*u,.155*n,.005),R.add(L),s.joints[`shoulder${T}`]=L,Xt(L,.105*n*i,m,[0,-.005*n,0],[1,.95,.95],14),na(L,.072*n*i,d,m,[0,-d/2,0],[0,0,0],10);const D=new Wt;D.position.y=-d,L.add(D),s.joints[`elbow${T}`]=D,Xt(D,.063*n*i,f,[0,0,0],[1,1,1],10),na(D,.058*n*i,h,m,[0,-h/2,0],[0,0,0],10);const B=new Wt;B.position.y=-h,D.add(B),s.joints[`wrist${T}`]=B;const G=new Wt;G.position.set(0,-.045*n,.01*n),B.add(G),Xt(G,.064*n*i,m,[0,0,0],[1,1.18,.98],12),$t(G,[.1*n,.055*n,.1*n],f,[0,.01*n,.035*n],[0,0,0]),s.parts[`hand${T}`]=G,s.joints[`hand${T}`]=G,Ee(D,.061*n*i,.059*n*i,.03*n,f,[0,-.03*n,0],[0,0,0],8)}for(const g of[-1,1]){const T=g<0?"L":"R",L=new Wt;L.position.set(g*p,-.015*n,0),M.add(L),s.joints[`hip${T}`]=L,Xt(L,.088*n*i,m,[0,0,0],[1,.9,.95],10),na(L,.092*n*i,l,m,[0,-l/2,0],[0,0,0],10);const D=new Wt;D.position.y=-l,L.add(D),s.joints[`knee${T}`]=D,Xt(D,.078*n*i,f,[0,0,.005],[.95,.9,.95],10),na(D,.074*n*i,c,m,[0,-c/2,0],[0,0,0],10);const B=new Wt;B.position.y=-c,D.add(B),s.joints[`ankle${T}`]=B;const G=new Wt;G.position.set(0,-.015*n,.02*n),B.add(G),s.parts[`foot${T}`]=G}s.parts.hips=M,s.parts.spine=S,s.parts.chest=R,s.parts.neck=w,s.parts.head=C,s.materials.skin=m,s.materials.skinShade=f}function om(s){const{palette:t,data:e,height:n,build:i}=s;i.bulk;const a=s.parts.head,r=s.mat("skin",t.skin,{roughness:.72}),o=s.mat("skinShade",t.skinShadow,{roughness:.8}),l=s.mat("hair",t.hair,{roughness:.58,metalness:.04}),c=s.mat("hairShine",t.hairShine||t.hair,{roughness:.35}),d=s.mat("eyeWhite",15855593,{roughness:.28}),h=new He({color:t.eye,emissive:t.eye,emissiveIntensity:1.8,roughness:.2,metalness:.1});s.materials.push(h),s.mat("dark",526605,{roughness:.55});const u=.155*n,p=.13*n;Xt(a,u,r,[0,p,0],[.93,1.06,.92],18),Xt(a,u*.82,r,[0,p-u*.58,u*.12],[.82,.68,.84],14),Xt(a,u*.38,o,[0,p-u*.88,u*.28],[1.1,.6,.8],10),Xt(a,u*.74,o,[0,p+u*.12,u*.26],[1,.55,.6],12),Gi(a,u*.15,u*.36,o,[0,p-u*.12,u*.93],[Math.PI/2.4,0,0],8),Xt(a,u*.1,o,[0,p-u*.22,u*.92],[1,.7,1],8);for(const x of[-1,1])Xt(a,u*.22,o,[x*u*.94,p-u*.1,.012],[.5,1,.8],8);for(const x of[-1,1]){const _=x*u*.36,m=p+u*.14,f=u*.75;Xt(a,u*.17,d,[_,m,f],[1.35,.62,.46],10),Xt(a,u*.083,h,[_+x*u*.015,m,f+u*.09],[1,1,.65],8),$t(a,[u*.45,u*.075,u*.1],l,[_,m+u*.24,f+u*.03],[0,0,x*-.16])}$t(a,[u*.4,u*.045,u*.06],o,[0,p-u*.56,u*.77],[0,0,0]),Ee(a,u*.42,u*.5,u*.3,o,[0,p-u*.98,0],[0,0,0],10),cm(s,a,l,c,u,p),hm(s,a,u,p)}function lm(s,t,e,n,i={}){const a=new sn(t*(i.radiusScale||1.055),18,12,0,Math.PI*2,0,i.thetaLength||Math.PI*.68),r=new Yt(a,n);return r.position.set(0,e+t*(i.y||.02),t*(i.z||-.01)),r.rotation.x=i.tilt||-.18,r.castShadow=!0,r.receiveShadow=!0,s.add(r),r}function cm(s,t,e,n,i,a){const r=s.data.hair;if(r==="bald"){Se(t,i*.67,i*.035,s.mat("tattoo",1776166),[0,a+i*.45,-.01],[Math.PI/2,0,0],Math.PI*1.4,18),Xt(t,i*.72,n,[0,a+i*.6,-.015],[.9,.3,.8],12);return}if(r==="hood"){const o=s.mat("hood",s.palette.cloth,{roughness:.92}),l=new Yt(new sn(i*1.16,18,12,0,Math.PI*2,0,Math.PI*.82),o);l.position.set(0,a+i*.06,-i*.03),l.rotation.x=-.3,l.castShadow=!0,t.add(l),Gi(t,i*.6,i*1.1,o,[0,a-i*.22,-i*.9],[Math.PI*.92,0,0],10),Se(t,i*.62,i*.16,o,[0,a-i*1,0],[Math.PI/2,0,0],Math.PI*2,16);return}if(lm(t,i,a,e),r==="topknot")Xt(t,i*.54,e,[0,a+i*.98,-i*.22],[1,.9,1],12),Ee(t,i*.3,i*.34,i*.16,s.mat("hairBand",s.palette.trim,{roughness:.5}),[0,a+i*.72,-i*.2],[0,0,0],10),Xt(t,i*.32,e,[0,a+i*1.23,-i*.28],[1,1.2,1],10),$t(t,[i*.14,i*.55,i*.18],e,[-i*.82,a-i*.13,i*.28],[0,0,.1]),$t(t,[i*.14,i*.55,i*.18],e,[i*.82,a-i*.13,i*.28],[0,0,-.1]);else if(r==="ponytail"){const o=new Wt;o.position.set(0,a+i*.38,-i*.92),t.add(o),s.hairSegments.push({group:o,axis:"x",amp:.14,phase:.5}),Xt(o,i*.34,e,[0,0,0],[1,1,1],10);let l=0;for(let c=0;c<4;c++){const d=new Wt;d.position.set(0,l,-i*.12),o.add(d);const h=i*(.62-c*.07);Ee(d,i*(.24-c*.035),i*(.28-c*.04),h,e,[0,-h/2,0],[0,0,0],8),Xt(d,i*(.25-c*.038),n,[0,-h*.6,0],[.6,1,.6],8),l-=h}$t(t,[i*.85,i*.15,i*.18],e,[0,a+i*.62,i*.66],[.1,0,.28])}else if(r==="curls"){const o=s.rng;for(let l=0;l<14;l++){const c=l/14*Math.PI*2,d=i*(.55+o()*.22);Xt(t,i*(.18+o()*.1),l%3===0?n:e,[Math.cos(c)*d*.9,a+i*.55+Math.sin(c*2)*i*.28+o()*i*.2,Math.sin(c)*d*.7-i*.2],[1,1,1],8)}}else if(r==="braid"){const o=new Wt;o.position.set(0,a+i*.15,-i*.98),t.add(o),s.hairSegments.push({group:o,axis:"x",amp:.1,phase:1.2});for(let l=0;l<5;l++){const c=new Wt;c.position.set(0,-l*i*.38,-i*.05),o.add(c),Xt(c,i*(.25-l*.025),l%2?e:n,[0,0,0],[1,1.2,1],8)}Ee(t,i*.58,i*.58,i*.16,s.mat("hairBand",s.palette.trim),[0,a+i*.58,-i*.18],[0,0,0],12);for(const l of[-1,1])Ee(t,i*.1,i*.16,i*.8,e,[l*i*.8,a-i*.3,i*.2],[0,0,l*.1],6)}}function hm(s,t,e,n){const i=s.data.outfit;if(s.data.accessory==="mask"||i==="ninja"){const a=s.mat("mask",s.palette.primaryDark,{roughness:.95});Xt(t,e*.74,a,[0,n-e*.44,e*.35],[.96,.64,.6],12),$t(t,[e*.95,e*.12,e*.28],a,[0,n-e*.17,e*.68],[0,0,0]);const r=new He({color:s.palette.eye,emissive:s.palette.eye,emissiveIntensity:2.4,roughness:.2});s.materials.push(r);for(const o of[-1,1])$t(t,[e*.32,e*.045,e*.05],r,[o*e*.36,n+e*.14,e*.84],[0,0,o*-.12])}if(s.data.accessory==="ropes"){const a=s.mat("rope",14207400,{roughness:.95});Se(t,e*.58,e*.055,a,[0,n+e*.72,-e*.04],[Math.PI/2,0,0],Math.PI*2,18),Ee(t,e*.07,e*.1,e*.38,a,[0,n+e*.48,-e*.42],[.25,0,0],6)}if(s.data.id==="titan"&&($t(t,[e*.55,e*.06,e*.05],s.mat("scar",13210750,{roughness:.7}),[e*.28,n+e*.38,e*.83],[0,0,-.35]),Xt(t,e*.6,s.mat("beard",2628631,{roughness:.9}),[0,n-e*.72,e*.34],[.9,.5,.7],10)),s.data.id==="kai"){const a=s.mat("headband",s.palette.primary,{roughness:.7});Ee(t,e*.99,e*.99,e*.12,a,[0,n+e*.46,e*.02],[0,0,0],16);const r=new Wt;r.position.set(0,n+e*.4,-e*.9),t.add(r),s.clothSegments.push({group:r,baseX:.1,amp:.12,phase:.2,length:2});for(let o=0;o<2;o++)$t(r,[e*.14,e*.65,e*.03],a,[0,-e*.3-o*e*.05,-o*e*.02],[0,0,o?.18:-.12])}}function dm(s){const{palette:t,data:e,dims:n}=s,i=s.height,a=n.bulk,r=e.outfit,o=s.mat("cloth",t.cloth,{roughness:.9}),l=s.mat("outfitPrimary",t.primary,{roughness:.62,metalness:.08}),c=s.mat("outfitDark",t.primaryDark,{roughness:.8}),d=s.mat("outfitSecondary",t.secondary,{roughness:.78,metalness:.1}),h=s.mat("outfitTrim",t.trim,{roughness:.45,metalness:.35}),u=s.mat("metal",t.metal,{roughness:.3,metalness:.82}),p=s.mat("leather",1643802,{roughness:.7,metalness:.12}),x=s.materials.skin,_=[[.001,0],[.145,.015],[.2,.09],[.235,.19],[.265,.29],[.295,.36],[.265,.44],[.21,.5],[.155,.53]],m=(g,T=1.065,L=.004)=>ki(s.parts.spine,_,g,[0,L,0],[n.torsoWidth/.22*T,1.005,.64*T],20),f=(g,T=!1)=>{const L=T?.083:.1;for(const D of["L","R"]){const B=s.joints[`hip${D}`],G=s.joints[`knee${D}`],X=new Yt(new ci(L*i*a,n.thighLen,4,10),g);X.position.y=-n.thighLen/2,X.castShadow=!0,B.add(X);const J=new Yt(new ci(L*.92*i*a,n.shinLen,4,10),g);J.position.y=-n.shinLen/2,J.castShadow=!0,G.add(J)}},E=(g,T=p,L=1)=>{for(const D of["L","R"]){const B=s.parts[`foot${D}`],G=s.joints[`ankle${D}`];$t(B,[.14*i,.09*i,.29*i],T,[0,-.045*i,.06*i],[0,0,0]),Xt(B,.072*i,T,[0,-.035*i,.18*i],[1,.8,1.2],10),Ee(G,.085*i*L,.095*i,.16*i*L,g,[0,-.09*i,0],[0,0,0],10),Se(G,.085*i,.018*i,h,[0,-.02*i,0],[Math.PI/2,0,0],Math.PI*2,12)}},M=()=>{for(const g of["L","R"]){const T=s.parts[`foot${g}`];$t(T,[.12*i,.07*i,.27*i],x,[0,-.035*i,.06*i],[0,0,0]),Xt(T,.065*i,x,[0,-.03*i,.17*i],[1,.7,1.15],10)}},S=(g,T=1)=>{const L=Ee(s.parts.spine,.235*i,.24*i,.09*i,g,[0,.04*i,0],[0,0,0],16);L.scale.z=.72;const D=new Wt;D.position.set(.02*i,.03*i,-.16*i),s.parts.spine.add(D),s.clothSegments.push({group:D,baseX:.05,amp:.11,phase:1.3,length:2});for(let B=0;B<3;B++)$t(D,[.11*i,.36*i*T,.028*i],g,[.03*i*B,-.2*i*T-B*.03*i,-.02*i*B],[.08,0,B*.16-.16])},R=(g,T=.025,L=.235)=>{const D=Ee(s.parts.spine,L*i,L*i,.075*i,g,[0,T,0],[0,0,0],16);D.scale.z=.74,$t(s.parts.spine,[.1*i,.075*i,.04*i],h,[0,T,.17*i],[0,0,0])},w=(g,T=!0)=>{for(const L of["L","R"]){if(T)for(let D=0;D<3;D++)Se(s.joints[`elbow${L}`],.064*i*a,.014*i,g,[0,-n.foreArmLen*(.25+D*.22),0],[Math.PI/2,0,0],Math.PI*2,12);Se(s.joints[`shoulder${L}`],.08*i*a,.018*i,g,[0,-n.upperArmLen*.4,0],[Math.PI/2,0,0],Math.PI*2,12)}},C=g=>{for(const T of["L","R"]){const L=s.joints[`shoulder${T}`],D=s.joints[`elbow${T}`],B=new Yt(new ci(.084*i*a,n.upperArmLen*.78,4,10),g);B.position.y=-n.upperArmLen*.42,B.castShadow=!0,L.add(B);const G=Ee(D,.083*i*a,.09*i*a,.09*i,g,[0,-.02*i,0],[0,0,0],10);G.scale.z=.95}};switch(r){case"gi":{m(o,1.055),$t(s.parts.chest,[.085*i,.44*i,.035*i],l,[-.075*i,.06*i,.135*i],[0,0,.18]),$t(s.parts.chest,[.085*i,.44*i,.035*i],l,[.075*i,.06*i,.135*i],[0,0,-.18]),$t(s.parts.spine,[.34*i,.03*i,.03*i],l,[0,.32*i,.14*i],[0,0,0]),S(l,.9),f(c,!1),E(c,c,.92);for(const g of["L","R"]){const T=s.joints[`ankle${g}`];Se(T,.087*i,.015*i,h,[0,-.09*i,0],[Math.PI/2,0,0],Math.PI*2,12)}for(const g of["L","R"]){const T=s.joints[`shoulder${g}`];Se(T,.102*i*a,.014*i,l,[0,-.012*i,0],[Math.PI/2,0,0],Math.PI*2,14)}w(h,!1);break}case"coat":{m(c,1.07),ki(s.parts.spine,_,p,[0,.005,0],[n.torsoWidth/.22*1.09,.86,.655],18),R(h,.02,.24),f(p,!0),E(d,d,1.15),C(c);const g=new Yt(new pi(.17*i,.22*i,.2*i,12,1,!0),l);g.position.set(0,.26*i,-.015*i),g.rotation.x=-.12,g.castShadow=!0,s.parts.chest.add(g);const T=new Wt;T.position.set(0,-.02*i,-.14*i),s.parts.hips.add(T),s.clothSegments.push({group:T,baseX:.12,amp:.14,phase:.4,length:3});for(const L of[-1,1]){const D=new Wt;D.position.x=L*.12*i,T.add(D),$t(D,[.2*i,.78*i,.04*i],l,[0,-.38*i,0],[.18,0,L*.08]),$t(D,[.21*i,.08*i,.045*i],h,[0,-.74*i,0],[.18,0,L*.08])}for(const L of["L","R"]){const D=s.joints[`shoulder${L}`];Xt(D,.11*i,l,[0,.01*i,0],[1.15,.45,1],10),Se(D,.09*i,.018*i,h,[0,-.01*i,0],[Math.PI/2,0,0],Math.PI*1.4,14)}break}case"titan":{for(const g of[-1,1])$t(s.parts.spine,[.065*i,.48*i,.045*i],p,[g*.09*i,.23*i,.135*i],[.04,0,g*.28]);$t(s.parts.spine,[.32*i,.07*i,.06*i],p,[0,.1*i,.16*i],[0,0,0]),R(p,.02,.29),ki(s.parts.hips,[[.001,0],[.22,.01],[.25,.1],[.24,.2],[.21,.24]],o,[0,.02,0],[1.2,1,.82],16),f(d,!1),E(d,u,1.25);for(const g of["L","R"]){const T=s.joints[`shoulder${g}`];Xt(T,.155*i,u,[0,.015*i,0],[1.2,.72,1.08],12),Xt(T,.135*i,l,[0,.035*i,0],[1.05,.48,.98],12),Se(T,.145*i,.02*i,h,[0,.005*i,0],[Math.PI/2,0,0],Math.PI*1.6,14);const L=s.joints[`elbow${g}`];Xt(L,.095*i,u,[0,-.02*i,0],[1.15,1.1,1.1],10);const D=s.parts[`hand${g}`];Xt(D,.095*i,u,[0,.005*i,.01*i],[1.2,1.25,1.2],10),$t(D,[.16*i,.08*i,.15*i],h,[0,.04*i,.03*i],[0,0,0]);const B=s.joints[`knee${g}`];Xt(B,.1*i,c,[0,.01*i,.05*i],[1.1,1,.7],10)}break}case"ninja":{m(o,1.06),Ee(s.parts.spine,.255*i,.245*i,.2*i,c,[0,.23*i,0],[0,0,0],14).scale.z=.72;for(let T=0;T<3;T++)Se(s.parts.spine,.24*i,.012*i,l,[0,(.16+T*.055)*i,0],[Math.PI/2,0,0],Math.PI*2,18);R(h,.015,.235),f(c,!0),E(p,p,1.1),C(o),w(l,!0);for(const T of["L","R"]){const L=s.joints[`hip${T}`];$t(L,[.08*i,.16*i,.1*i],p,[.07*i,-.18*i,.04*i],[0,0,.1])}const g=new Wt;g.position.set(0,.28*i,.16*i),s.parts.chest.add(g),s.clothSegments.push({group:g,baseX:.25,amp:.2,phase:.7,length:3});for(let T=0;T<4;T++)$t(g,[.09*i,.3*i,.025*i],T===0?l:c,[0,-.1*i-T*.2*i,.02*i+T*.01*i],[.4+T*.06,0,0]);break}case"capoeira":{for(const g of[-1,1])ki(s.parts.spine,_,d,[g*.11*i,.004,0],[.35,1,.66],10),$t(s.parts.chest,[.08*i,.44*i,.035*i],h,[g*.13*i,.06*i,.135*i],[0,0,g*.08]);f(o,!1);for(const g of["L","R"]){const T=s.joints[`knee${g}`],L=Gi(T,.13*i,.16*i,o,[0,-.3*i,0],[0,0,0],12);L.rotation.x=Math.PI,Se(T,.11*i,.018*i,h,[0,-.37*i,0],[Math.PI/2,0,0],Math.PI*2,14)}M(),S(l,.8);for(const g of["L","R"]){const T=s.joints[`wrist${g}`];for(let D=0;D<3;D++)Se(T,.075*i,.012*i,h,[0,.04*i-D*.035*i,0],[Math.PI/2,0,0],Math.PI*2,12);const L=s.joints[`shoulder${g}`];Se(L,.095*i*a,.013*i,h,[0,-.03*i,0],[Math.PI/2,0,0],Math.PI*2,12)}for(const g of["L","R"]){const T=s.joints[`ankle${g}`];Se(T,.082*i,.014*i,h,[0,-.03*i,.01*i],[Math.PI/2,0,0],Math.PI*2,12)}break}case"muaythai":default:{m(o,1.045),Ee(s.parts.spine,.245*i,.235*i,.18*i,c,[0,.23*i,0],[0,0,0],14).scale.z=.72,$t(s.parts.spine,[.34*i,.05*i,.03*i],l,[0,.24*i,.14*i],[0,0,0]),S(l,.55),ki(s.parts.hips,[[.001,0],[.21,0],[.25,.1],[.24,.19],[.2,.26]],c,[0,-.01,0],[1.1,1,.8],16);for(const g of[-1,1])$t(s.parts.hips,[.06*i,.23*i,.04*i],h,[g*.17*i,-.1*i,.11*i],[0,0,g*.15]);M(),w(14207400,!0);for(const g of["L","R"]){const T=s.joints[`wrist${g}`];for(let D=0;D<4;D++)Se(T,.07*i,.019*i,s.mat("rope",14207400,{roughness:.95}),[0,.055*i-D*.036*i,0],[Math.PI/2,0,0],Math.PI*2,10);const L=s.joints[`ankle${g}`];Se(L,.083*i,.02*i,s.mat("rope",14207400,{roughness:.95}),[0,-.02*i,0],[Math.PI/2,0,0],Math.PI*2,12)}break}}const F=new Le({color:t.aura,transparent:!0,opacity:.22,blending:pe,side:Ge,depthWrite:!1});s.materials.push(F);const v=new Yt(new ya(.38,.52,32),F);v.rotation.x=-Math.PI/2,v.position.y=.012,s.bodyPivot.add(v),s.auraRing=v,s.auraRingMat=F}function um(s){const{data:t,palette:e,height:n}=s;if(t.accessory==="blade"||t.id==="raven"){const i=s.mat("weaponGrip",1708312,{roughness:.85}),a=s.mat("weaponGuard",e.trim,{metalness:.85,roughness:.24}),r=s.mat("bladeSteel",14213868,{metalness:.95,roughness:.18}),o=new He({color:e.aura,emissive:e.aura,emissiveIntensity:2.2,metalness:.2,roughness:.3});s.materials.push(o);const l=new Wt;l.position.set(0,-.035*n,.01*n),s.parts.handR.add(l),s.weapon=l,Ee(l,.022*n,.025*n,.2*n,i,[0,-.09*n,0],[0,0,0],8),$t(l,[.12*n,.022*n,.045*n],a,[0,-.2*n,0],[0,0,0]),Xt(l,.024*n,a,[0,.014*n,0],[1,1,1],8),$t(l,[.036*n,.76*n,.014*n],r,[0,-.6*n,0],[0,0,0]),Gi(l,.024*n,.16*n,r,[0,-1.05*n,0],[Math.PI,0,0],4),$t(l,[.012*n,.72*n,.018*n],o,[.027*n,-.6*n,0],[0,0,0]),Se(l,.062*n,.012*n,a,[0,-.21*n,0],[Math.PI/2,0,0],Math.PI*1.35,12);const c=new Wt;c.position.set(-.24*n,-.03*n,-.16*n),c.rotation.set(-.4,0,.22),s.parts.hips.add(c),Ee(c,.035*n,.028*n,.8*n,s.mat("sheath",1249303,{roughness:.55}),[0,-.1*n,0],[0,0,0],8),Se(c,.042*n,.01*n,a,[0,.24*n,0],[Math.PI/2,0,0],Math.PI*2,12)}if(t.id==="nyx"){const i=s.mat("daggerSteel",2760504,{metalness:.8,roughness:.25}),a=new He({color:e.aura,emissive:e.aura,emissiveIntensity:1.6,metalness:.3,roughness:.3});s.materials.push(a);for(const r of["L","R"]){const o=s.parts[`hand${r}`],l=new Wt;l.position.set(0,-.04*n,.02*n),o.add(l),Ee(l,.017*n,.02*n,.12*n,s.mat("gripDark",1380384,{roughness:.8}),[0,-.06*n,0],[0,0,0],6),$t(l,[.034*n,.42*n,.009*n],i,[0,-.32*n,0],[0,0,0]),Gi(l,.021*n,.1*n,i,[0,-.58*n,0],[Math.PI,0,0],4),$t(l,[.008*n,.36*n,.013*n],a,[.02*n,-.32*n,0],[0,0,0])}}if(t.stance==="muaythai"){const i=new He({color:10481663,emissive:6220543,emissiveIntensity:1.15,transparent:!0,opacity:.72,roughness:.1,metalness:.2});s.materials.push(i);for(const a of["L","R"]){const r=s.parts[`hand${a}`],o=new Wt;r.add(o);for(let l=0;l<4;l++){const c=l/4*Math.PI*2;Gi(o,.012*n,.07*n,i,[Math.cos(c)*.05*n,.02*n,Math.sin(c)*.05*n],[Math.sin(c)*.7,0,-Math.cos(c)*.7],5)}}}if(t.stance==="capoeira"){const i=new Le({color:e.aura,transparent:!0,opacity:.55,blending:pe,depthWrite:!1});s.materials.push(i);const a=new Yt(new Es(.16*n,.012*n,4,20),i);a.rotation.x=Math.PI/2,a.position.y=.012,s.bodyPivot.add(a),s.emberRing=a}}const Il=Math.sin,Dl=["hips","spine","chest","neck","head","shoulderL","elbowL","wristL","shoulderR","elbowR","wristR","hipL","kneeL","ankleL","hipR","kneeR","ankleR"];function fm(s,t,e=0){const n=Il(t*2.3)*.022,i=Il(t*1.15)*.018,a=Math.min(1,e),r={hips:[0,0,0],spine:[.02+n,.05+i,0],chest:[0,.04,0],neck:[0,0,0],head:[0,-.04,0],shoulderL:[-.4,0,-.2],elbowL:[-1.1,0,0],wristL:[0,0,0],shoulderR:[-.35,0,.2],elbowR:[-1,0,0],wristR:[0,0,0],hipL:[-.08,0,0],kneeL:[.16,0,0],ankleL:[0,0,0],hipR:[.05,0,0],kneeR:[.14,0,0],ankleR:[0,0,0]};switch(s){case"karate":r.hipL=[-.16,.08,0],r.kneeL=[.22+n,0,0],r.hipR=[.12,-.08,0],r.kneeR=[.18,0,0],r.spine[1]=.14+i,r.shoulderL=[-.62-n*.6,.06,-.16],r.elbowL=[-1.65,0,0],r.wristL=[.12,0,0],r.shoulderR=[-.32,-.06,.26],r.elbowR=[-1.95,0,0],r.head[1]=-.08;break;case"kenjutsu":r.hipL=[-.22,.3,0],r.kneeL=[.3,0,0],r.hipR=[.18,-.2,0],r.kneeR=[.2,0,0],r.hips[1]=.32,r.spine[1]=-.24+i,r.shoulderR=[-.34,-.1,.2],r.elbowR=[-1.25,0,0],r.wristR=[.35,0,0],r.shoulderL=[-.68,.08,-.24],r.elbowL=[-1.6,0,0],r.head[1]=.2;break;case"wrestler":r.hipL=[-.1,.16,.07],r.hipR=[.06,-.16,-.07],r.kneeL=[.32,0,0],r.kneeR=[.3,0,0],r.spine[0]=.1+n,r.shoulderL=[-.82,.1,-.62],r.elbowL=[-1.05,0,.24],r.shoulderR=[-.82,-.1,.62],r.elbowR=[-1.05,0,-.24],r.wristL=[.25,0,0],r.wristR=[.25,0,0],r.head[0]=-.08;break;case"assassin":r.hipL=[-.26,.2,.05],r.kneeL=[.46,0,0],r.hipR=[.16,-.25,-.06],r.kneeR=[.54,0,0],r.spine[0]=.16,r.spine[1]=-.24+i,r.shoulderL=[-.58,.12,-.25],r.elbowL=[-1.95,0,0],r.shoulderR=[-.2,-.08,.32],r.elbowR=[-1.3,0,0],r.head[1]=.2,r.head[0]=.05;break;case"capoeira":r.hipL=[-.18-i,.22,.03],r.kneeL=[.32,0,0],r.hipR=[.1+i,-.2,-.03],r.kneeR=[.3,0,0],r.hips[1]=-.18+i*2,r.spine[0]=.13+n,r.spine[1]=.22+i,r.shoulderL=[-.38,.08,-.62],r.elbowL=[-.72,0,0],r.shoulderR=[-.3,-.12,.68],r.elbowR=[-.8,0,0],r.head[1]=-.18;break;case"muaythai":default:r.hipL=[-.2,.12,0],r.kneeL=[.24,0,0],r.hipR=[.14,-.12,0],r.kneeR=[.24,0,0],r.spine[0]=.05+n,r.spine[1]=.1+i,r.shoulderL=[-.74-n*.5,.12,-.28],r.elbowL=[-2.12,0,.12],r.wristL=[.2,0,0],r.shoulderR=[-.68,-.12,.3],r.elbowR=[-2.2,0,-.1],r.wristR=[.2,0,0],r.head[0]=.06;break}return r.spine[0]+=a*.035,r}const fe={karateLightWind:{spine:[.04,-.22,0],chest:[0,-.12,0],shoulderR:[-.06,0,.32],elbowR:[-2.35,0,0],wristR:[.15,0,0],shoulderL:[-.84,.18,-.18],elbowL:[-1.6,0,0],hipL:[-.18,.1,0],kneeL:[.3,0,0],hipR:[.16,-.12,0],kneeR:[.24,0,0]},karateLightHit:{spine:[.09,.34,0],chest:[0,.18,0],shoulderR:[-1.55,.02,-.08],elbowR:[-.05,0,0],wristR:[0,0,0],shoulderL:[-.2,-.12,-.36],elbowL:[-2.1,0,0],hipL:[-.24,.12,0],kneeL:[.38,0,0],hipR:[.24,-.1,0],kneeR:[.1,0,0],head:[.04,.16,0]},karateHeavyWind:{spine:[-.08,-.46,0],chest:[0,-.2,0],hips:[0,-.32,0],shoulderR:[.15,0,.45],elbowR:[-1.7,0,0],shoulderL:[-.6,.2,-.4],elbowL:[-1.5,0,0],hipR:[-.68,-.16,.08],kneeR:[1.36,0,0],ankleR:[.2,0,0],hipL:[.02,.16,0],kneeL:[.36,0,0]},karateHeavyHit:{spine:[-.16,.52,0],chest:[0,.22,0],hips:[0,.4,0],shoulderR:[.45,0,.35],elbowR:[-1.2,0,0],shoulderL:[-.95,.2,-.55],elbowL:[-1.3,0,0],hipR:[-1.5,.14,.22],kneeR:[.04,0,0],ankleR:[-.2,0,0],hipL:[.16,.16,0],kneeL:[.16,0,0],head:[-.06,.2,0]},kenLightWind:{spine:[.02,-.3,0],hips:[0,-.25,0],shoulderR:[-.1,-.1,.4],elbowR:[-1.8,0,0],wristR:[.1,.4,0],shoulderL:[-.5,.2,-.3],elbowL:[-1.4,0,0],hipL:[-.26,.3,0],kneeL:[.38,0,0],hipR:[.24,-.24,0],kneeR:[.3,0,0]},kenLightHit:{spine:[.06,.48,0],hips:[0,.35,0],shoulderR:[-1.35,.1,.55],elbowR:[-.28,0,0],wristR:[.2,-.2,0],shoulderL:[-.9,-.12,-.5],elbowL:[-1.8,0,0],hipL:[-.34,.4,0],kneeL:[.46,0,0],hipR:[.2,-.3,0],kneeR:[.16,0,0],head:[.03,.28,0]},kenHeavyWind:{spine:[-.22,-.18,0],hips:[0,-.1,0],shoulderR:[-2.65,0,.44],elbowR:[-.7,0,0],wristR:[.4,0,0],shoulderL:[-2.35,.1,-.3],elbowL:[-.9,0,0],hipL:[-.3,.35,0],kneeL:[.48,0,0],hipR:[.3,-.28,0],kneeR:[.38,0,0],head:[-.12,0,0]},kenHeavyHit:{spine:[.3,.3,0],hips:[0,.15,0],shoulderR:[-.82,.05,.1],elbowR:[-.1,0,0],wristR:[.6,0,0],shoulderL:[-.4,-.1,-.5],elbowL:[-1.6,0,0],hipL:[-.4,.4,0],kneeL:[.55,0,0],hipR:[.18,-.3,0],kneeR:[.12,0,0],head:[.22,.2,0]},wrestlerLightWind:{spine:[.06,-.42,0],chest:[0,-.14,0],shoulderL:[-.3,.2,-.8],elbowL:[-1.9,0,.1],shoulderR:[-.6,-.1,.5],elbowR:[-1.1,0,0],hipL:[-.1,.2,.1],kneeL:[.42,0,0],hipR:[.08,-.2,-.1],kneeR:[.34,0,0]},wrestlerLightHit:{spine:[.12,.5,0],chest:[0,.16,0],shoulderL:[-1.5,.1,-.38],elbowL:[-.18,0,0],shoulderR:[-.3,-.2,.55],elbowR:[-1.65,0,0],hipL:[-.2,.24,.1],kneeL:[.36,0,0],hipR:[.2,-.22,-.1],kneeR:[.22,0,0],head:[.02,.18,0]},wrestlerHeavyWind:{spine:[-.16,-.28,0],chest:[-.08,0,0],shoulderL:[-.2,0,-.8],elbowL:[-1.8,0,0],shoulderR:[-.3,0,.7],elbowR:[-1.5,0,0],hipL:[-.46,.2,.1],kneeL:[.72,0,0],hipR:[.32,-.2,-.1],kneeR:[.5,0,0]},wrestlerHeavyHit:{spine:[.34,.1,0],chest:[.12,0,0],shoulderL:[-.15,.05,-.9],elbowL:[-1.2,0,0],shoulderR:[-.1,-.05,.95],elbowR:[-1.1,0,0],hipL:[-.5,.24,.1],kneeL:[.58,0,0],hipR:[.35,-.22,-.1],kneeR:[.4,0,0],head:[.12,0,0]},nyxLightWind:{spine:[.08,-.24,0],shoulderL:[-.1,0,-.4],elbowL:[-2.4,0,0],shoulderR:[-.2,0,.4],elbowR:[-2.2,0,0],hipL:[-.28,.22,0],kneeL:[.55,0,0],hipR:[.2,-.24,0],kneeR:[.6,0,0]},nyxLightHit:{spine:[.15,.2,0],shoulderL:[-1.5,.08,-.2],elbowL:[-.1,0,0],shoulderR:[-1.42,-.08,.22],elbowR:[-.2,0,0],hipL:[-.34,.24,0],kneeL:[.62,0,0],hipR:[.24,-.26,0],kneeR:[.48,0,0],head:[.04,.16,0]},nyxHeavyWind:{spine:[.06,-.55,0],hips:[0,-.5,0],shoulderL:[-.2,0,-.65],elbowL:[-1.5,0,0],shoulderR:[-.4,0,.8],elbowR:[-1.1,0,0],hipR:[-.55,-.3,.2],kneeR:[1.2,0,0],hipL:[.1,.3,0],kneeL:[.4,0,0]},nyxHeavyHit:{spine:[.02,.4,0],hips:[0,.5,0],shoulderL:[-.5,0,-.7],elbowL:[-1.4,0,0],shoulderR:[.2,0,.7],elbowR:[-1.2,0,0],hipR:[-1.45,.15,.2],kneeR:[.2,0,0],ankleR:[-.4,0,0],hipL:[.14,.3,0],kneeL:[.3,0,0],head:[-.1,.4,0]},solLightWind:{spine:[.06,-.3,0],hips:[0,-.15,0],shoulderR:[-.1,0,.4],elbowR:[-2.2,0,0],shoulderL:[-.5,.1,-.5],elbowL:[-1.2,0,0],hipL:[-.2,.24,.03],kneeL:[.32,0,0],hipR:[.14,-.22,-.03],kneeR:[.24,0,0]},solLightHit:{spine:[.12,.4,0],hips:[0,.2,0],shoulderR:[-1.5,.05,-.1],elbowR:[-.08,0,0],shoulderL:[-.2,-.1,-.55],elbowL:[-1.8,0,0],hipL:[-.26,.25,.03],kneeL:[.28,0,0],hipR:[.2,-.24,-.03],kneeR:[.18,0,0],head:[.02,.2,0]},solHeavyWind:{spine:[-.04,-.6,0],hips:[0,-.4,0],shoulderL:[-.2,.1,-.9],elbowL:[-1.1,0,0],shoulderR:[-.4,-.1,.8],elbowR:[-1,0,0],hipR:[-.72,-.22,.12],kneeR:[1.3,0,0],hipL:[.04,.26,0],kneeL:[.32,0,0]},solHeavyHit:{spine:[-.1,.62,0],hips:[0,.55,0],shoulderL:[-.8,.1,-.9],elbowL:[-.9,0,0],shoulderR:[-1.1,-.1,.8],elbowR:[-.8,0,0],hipR:[-1.5,.18,.3],kneeR:[.08,0,0],ankleR:[-.4,0,0],hipL:[.12,.26,0],kneeL:[.2,0,0],head:[-.05,.42,0]},frostLightWind:{spine:[.05,-.3,0],chest:[0,-.1,0],shoulderL:[-.3,.1,-.5],elbowL:[-2.1,0,0],shoulderR:[-.22,-.1,.38],elbowR:[-2.35,0,0],hipL:[-.24,.16,0],kneeL:[.34,0,0],hipR:[.16,-.16,0],kneeR:[.3,0,0]},frostLightHit:{spine:[.12,.42,0],chest:[0,.14,0],shoulderL:[-1.52,.06,-.32],elbowL:[-.38,0,0],wristL:[.2,0,0],shoulderR:[-.35,-.1,.45],elbowR:[-1.9,0,0],hipL:[-.3,.18,0],kneeL:[.38,0,0],hipR:[.22,-.18,0],kneeR:[.2,0,0],head:[.03,.2,0]},frostHeavyWind:{spine:[.02,-.18,0],hips:[0,-.1,0],shoulderL:[-.8,.1,-.5],elbowL:[-2.2,0,0],shoulderR:[-.8,-.1,.4],elbowR:[-2.1,0,0],hipR:[-.62,-.06,0],kneeR:[1.5,0,0],ankleR:[.3,0,0],hipL:[.05,.12,0],kneeL:[.3,0,0]},frostHeavyHit:{spine:[-.1,.3,0],hips:[0,.15,0],shoulderL:[-.7,.1,-.7],elbowL:[-1.9,0,0],shoulderR:[-.9,-.1,.5],elbowR:[-1.8,0,0],hipR:[-1.45,.08,.1],kneeR:[.36,0,0],ankleR:[-.2,0,0],hipL:[.08,.12,0],kneeL:[.24,0,0],head:[.01,.24,0]}},Ul={karate:{wind:{spine:[-.1,-.24,0],chest:[0,-.12,0],head:[-.06,0,0],shoulderL:[-1.3,.15,-.55],elbowL:[-1.45,0,0],shoulderR:[-1.25,-.1,.55],elbowR:[-1.5,0,0],hipL:[-.28,.12,0],kneeL:[.48,0,0],hipR:[.22,-.14,0],kneeR:[.4,0,0]},hit:{spine:[.16,.1,0],chest:[.04,0,0],shoulderL:[-1.5,.02,-.24],elbowL:[-.08,0,0],shoulderR:[-1.5,-.02,.24],elbowR:[-.1,0,0],hipL:[-.34,.14,0],kneeL:[.54,0,0],hipR:[.26,-.16,0],kneeR:[.3,0,0],head:[.1,0,0]}},kenjutsu:{wind:{spine:[-.12,-.55,0],hips:[0,-.45,0],shoulderR:[.15,0,.35],elbowR:[-2,0,0],wristR:[.4,-.3,0],shoulderL:[-.65,0,-.5],elbowL:[-1.6,0,0],hipL:[-.36,.34,0],kneeL:[.62,0,0],hipR:[.3,-.3,0],kneeR:[.55,0,0],head:[.05,-.2,0]},hit:{spine:[.22,.55,0],hips:[0,.4,0],shoulderR:[-1.45,.1,.5],elbowR:[-.1,0,0],wristR:[.3,-.3,0],shoulderL:[-.35,-.1,-.7],elbowL:[-1.8,0,0],hipL:[-.45,.42,0],kneeL:[.7,0,0],hipR:[.28,-.38,0],kneeR:[.2,0,0],head:[.12,.3,0]}},wrestler:{wind:{spine:[-.2,0,0],chest:[-.1,0,0],shoulderL:[-2.7,0,-.3],elbowL:[-.7,0,0],shoulderR:[-2.7,0,.3],elbowR:[-.7,0,0],hipL:[-.55,.15,.1],kneeL:[1.1,0,0],hipR:[-.35,-.15,-.1],kneeR:[1,0,0],head:[-.15,0,0]},hit:{spine:[.52,0,0],chest:[.2,0,0],shoulderL:[-.35,0,-.45],elbowL:[-2,0,0],shoulderR:[-.35,0,.45],elbowR:[-2,0,0],hipL:[-.7,.2,.1],kneeL:[1.4,0,0],hipR:[.15,-.2,-.1],kneeR:[1.1,0,0],head:[.32,0,0]}},assassin:{wind:{spine:[.32,-.15,0],hips:[0,-.2,0],shoulderL:[-.4,0,-.5],elbowL:[-2.4,0,0],shoulderR:[-.6,0,.4],elbowR:[-2.2,0,0],hipL:[-.55,.24,0],kneeL:[1.1,0,0],hipR:[.3,-.26,0],kneeR:[1,0,0],head:[.12,0,0]},hit:{spine:[.15,.3,0],hips:[0,.2,0],shoulderL:[-1.45,.05,-.15],elbowL:[-.1,0,0],shoulderR:[-1.2,-.05,.25],elbowR:[-.4,0,0],hipL:[-.4,.26,0],kneeL:[.8,0,0],hipR:[.22,-.28,0],kneeR:[.5,0,0],head:[.05,.2,0]}},capoeira:{wind:{spine:[-.1,-.4,0],hips:[0,-.35,0],shoulderL:[-.4,0,-.9],elbowL:[-1.2,0,0],shoulderR:[-.4,0,.9],elbowR:[-1,0,0],hipR:[-.6,-.25,.15],kneeR:[1.4,0,0],hipL:[.05,.24,0],kneeL:[.4,0,0],head:[.08,-.2,0]},hit:{spine:[-.15,.5,0],hips:[0,.45,0],shoulderL:[-.8,.1,-1],elbowL:[-1.2,0,0],shoulderR:[-.8,-.1,.9],elbowR:[-1.1,0,0],hipR:[-1.55,.2,.3],kneeR:[.1,0,0],ankleR:[-.3,0,0],hipL:[.1,.24,0],kneeL:[.35,0,0],head:[-.08,.45,0]}},muaythai:{wind:{spine:[.02,-.3,0],hips:[0,-.2,0],shoulderL:[-.2,0,-.45],elbowL:[-2.3,0,0],shoulderR:[-.2,0,.35],elbowR:[-2.4,0,0],hipL:[-.3,.12,0],kneeL:[.5,0,0],hipR:[.2,-.14,0],kneeR:[.42,0,0],head:[.04,0,0]},hit:{spine:[.12,.34,0],shoulderL:[-.95,.1,-.5],elbowL:[-1.85,0,0],shoulderR:[-.95,-.1,.44],elbowR:[-1.8,0,0],hipL:[-.36,.14,0],kneeL:[.55,0,0],hipR:[.24,-.16,0],kneeR:[.3,0,0],head:[.08,.15,0]}}};function pm(s,t,e){if(t==="light"){const a={karate:[fe.karateLightWind,fe.karateLightHit],kenjutsu:[fe.kenLightWind,fe.kenLightHit],wrestler:[fe.wrestlerLightWind,fe.wrestlerLightHit],assassin:[fe.nyxLightWind,fe.nyxLightHit],capoeira:[fe.solLightWind,fe.solLightHit],muaythai:[fe.frostLightWind,fe.frostLightHit]},[r,o]=a[s]||a.karate;return{windup:r,impact:o}}if(t==="heavy"){const a={karate:[fe.karateHeavyWind,fe.karateHeavyHit],kenjutsu:[fe.kenHeavyWind,fe.kenHeavyHit],wrestler:[fe.wrestlerHeavyWind,fe.wrestlerHeavyHit],assassin:[fe.nyxHeavyWind,fe.nyxHeavyHit],capoeira:[fe.solHeavyWind,fe.solHeavyHit],muaythai:[fe.frostHeavyWind,fe.frostHeavyHit]},[r,o]=a[s]||a.karate,l={};return(s==="assassin"||s==="capoeira")&&(l.bodyYaw=Math.PI*.92,l.bodyYawWind=-.35),{windup:r,impact:o,...l}}const n=Ul[s]||Ul.karate,i={};return e==="aoe"&&(i.bodyY=.16,i.bodyYWind=.52,i.bodyYaw=0),e==="blink"&&(i.bodyYWind=-.08,i.bodyY=-.02,i.bodyYaw=Math.PI*.15),e==="rush"&&(i.bodyYaw=.15,i.bodyYawWind=-.28),{windup:n.wind,impact:n.hit,...i}}class ha{constructor(t){this.data=t,this.palette=t.palette,this.build=t.build,this.height=t.build.height,this.materialCache=new Map,this.materials=[],this.joints={},this.parts={},this.clothSegments=[],this.hairSegments=[],this.time=0,this.phase=Math.random()*Math.PI*2,this.flashTimer=0,this.flashActive=!1,this.auraReady=!1,this.landTimer=0,this.wasGrounded=!0,this.spin=0,this.rng=yc(t.id.split("").reduce((e,n)=>e+n.charCodeAt(0),91)),this.root=new Wt,this.root.name=`fighter-${t.id}`,this.bodyPivot=new Wt,this.root.add(this.bodyPivot),this.currentPose={},this.targetPose={};for(const e of Dl)this.currentPose[e]=[0,0,0],this.targetPose[e]=[0,0,0];this.radialTexture=jp(`rgba(${t.palette.aura>>16&255},${t.palette.aura>>8&255},${t.palette.aura&255},0.7)`),rm(this),om(this),dm(this),um(this),this.root.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)});for(const e of this.materials)e.isMeshStandardMaterial&&(e.userData.baseEmissive=e.emissive.getHex(),e.userData.baseEmissiveIntensity=e.emissiveIntensity);this.face(1)}mat(t,e,n={}){if(this.materialCache.has(t))return this.materialCache.get(t);const i=bc(e,n);return this.materialCache.set(t,i),this.materials.push(i),i}face(t){this.root.rotation.y=t>=0?Math.PI/2:-Math.PI/2}flash(t=16777215,e=.09){if(this.flashColor=t,this.flashTimer=e,!this.flashActive){this.flashActive=!0;for(const n of this.materials)n.isMeshStandardMaterial&&n.userData.baseEmissive!==void 0&&(n.emissive.setHex(t),n.emissiveIntensity=1.7)}}endFlash(){if(this.flashActive){this.flashActive=!1;for(const t of this.materials)t.isMeshStandardMaterial&&t.userData.baseEmissive!==void 0&&(t.emissive.setHex(t.userData.baseEmissive),t.emissiveIntensity=t.userData.baseEmissiveIntensity)}}setAuraReady(t){this.auraReady=t,this.auraRingMat&&(this.auraRingMat.opacity=t?.42:.18,this.auraRingMat.color.setHex(t?this.palette.aura:this.palette.primary)),this.emberRing&&(this.emberRing.material.opacity=t?.92:.42)}update(t,e){var p;this.time+=t;const n=this.data.stance,i=e.speed||0,a=this.time+this.phase;e.grounded&&!this.wasGrounded&&(this.landTimer=.14),this.wasGrounded=e.grounded,this.landTimer>0&&(this.landTimer=Math.max(0,this.landTimer-t));const r=fm(n,a,i),o=r;let l=0,c=0,d=0,h=0,u=12;if((e.state==="walk"||e.state==="idle"||e.state==="guard"||e.state==="intro")&&(i>.08&&e.grounded&&(this.applyLocomotion(o,a,i),l+=Math.abs(Math.sin(a*9))*.018),(e.state==="guard"||e.guard)&&(o.shoulderL=[-1.02,.15,-.28],o.elbowL=[-2.35,0,.1],o.shoulderR=[-.98,-.15,.3],o.elbowR=[-2.4,0,-.1],o.spine[0]+=.1,o.hipL[0]=-.22,o.hipR[0]=.16,o.kneeL[0]=.34,o.kneeR[0]=.3,l-=.028,u=18),e.state==="intro"&&(o.spine[0]+=.04*Math.sin(a*4),o.hipL[0]-=.04,l+=.008*Math.sin(a*4))),e.state==="jump"){const _=(e.vy||0)>0?1:.55;o.hipL=[-.85*_,.16,.05],o.kneeL=[1.15*_+.15,0,0],o.ankleL=[-.3*_,0,0],o.hipR=[-.25*_,-.16,-.04],o.kneeR=[.8*_+.15,0,0],o.ankleR=[-.2*_,0,0],o.shoulderL=[-.9*_,.2,-.55],o.elbowL=[-1.5,0,0],o.shoulderR=[-.6*_,-.2,.55],o.elbowR=[-1.8,0,0],o.spine[0]+=.12,u=15}if(e.state==="hit"){const x=Math.min(1,(e.stateTime||0)*10);o.spine[0]+=.3*x,o.spine[1]-=.18*x,o.head[0]+=.35*x,o.head[1]-=.2*x,o.shoulderL[0]+=.5*x,o.shoulderR[0]-=.25*x,o.elbowL[0]+=.4*x,o.hipL[0]-=.22*x,o.kneeL[0]+=.32*x,o.hipR[0]+=.15*x,o.kneeR[0]+=.2*x,l-=.05*x,d=-.1*x,u=28}if(e.state==="attack"&&e.move){const x=e.move,_=x.startup+x.active+x.recovery,m=e.stateTime||0,f=Math.max(.001,x.startup/_),E=Math.max(f+.001,(x.startup+x.active)/_),M=Math.min(.999,m/_),S=pm(n,x.anim,x.type||this.data.specialType);let R,w,C;M<f?(R=r,w=S.windup,C=kn(M/f)):M<E?(R=S.windup,w=S.impact,C=ea((M-f)/(E-f))):(R=S.impact,w=r,C=kn((M-E)/(1-E)));const F=new Set([...Object.keys(R||{}),...Object.keys(w||{})]);for(const v of F){if(!o[v])continue;const g=(R==null?void 0:R[v])||r[v]||[0,0,0],T=(w==null?void 0:w[v])||r[v]||[0,0,0];o[v]=[g[0]+(T[0]-g[0])*C,g[1]+(T[1]-g[1])*C,g[2]+(T[2]-g[2])*C]}if(S.bodyYWind!==void 0)M<f?l=S.bodyYWind*kn(M/f):M<E?l=S.bodyYWind+((S.bodyY||0)-S.bodyYWind)*ea((M-f)/(E-f)):l=(S.bodyY||0)*(1-kn((M-E)/(1-E)));else if(S.bodyY!==void 0){const v=M<f?kn(M/f):M<E?1:1-kn((M-E)/(1-E));l=S.bodyY*v}if(S.bodyYaw!==void 0){const v=S.bodyYawWind||0;M<f?c=v*kn(M/f):M<E?c=v+(S.bodyYaw-v)*ea((M-f)/(E-f)):c=S.bodyYaw*(1-kn((M-E)/(1-E)))}M>f*.7&&(d+=.04*(1-Math.abs(C-.5)*2)),u=34}if(e.state==="ko"){const x=Math.min(1,(e.stateTime||0)/.65);d=-1.35*ea(x),l=.08*x,o.head[0]=-.25*x,o.spine[0]=.08*x,o.shoulderL=[-.4,.5,-.9],o.shoulderR=[-.2,-.5,.9],o.elbowL=[-.2,0,0],o.elbowR=[-.2,0,0],o.hipL=[.3,.2,0],o.hipR=[.25,-.2,0],o.kneeL=[.4,0,0],o.kneeR=[.35,0,0],u=8}if(e.state==="victory"){const x=Math.abs(Math.sin(a*3.4));o.shoulderL=[-2.7,.4,-.4],o.elbowL=[-.25,0,0],o.shoulderR=[-2.75,-.4,.4],o.elbowR=[-.2,0,0],o.spine[0]=-.08,o.head[0]=-.12,o.hipL[0]=-.1,o.kneeL[0]=.12,l=x*.05,u=14}if(this.landTimer>0&&e.grounded){const x=this.landTimer/.14;l-=.055*x,o.kneeL[0]+=.5*x,o.kneeR[0]+=.45*x,o.spine[0]+=.08*x}e.state==="attack"&&((p=e.move)==null?void 0:p.anim)==="heavy"&&(h=.02);for(const x of Dl){const _=o[x]||[0,0,0],m=this.currentPose[x];m[0]=Je(m[0],_[0],u,t),m[1]=Je(m[1],_[1],u,t),m[2]=Je(m[2],_[2],u,t);const f=this.joints[x];f&&f.rotation.set(m[0],m[1],m[2])}this.bodyPivot.position.y=Je(this.bodyPivot.position.y,l,16,t),this.bodyPivot.position.z=Je(this.bodyPivot.position.z,0,18,t),this.bodyPivot.rotation.x=Je(this.bodyPivot.rotation.x,d,12,t),this.bodyPivot.rotation.y=Je(this.bodyPivot.rotation.y,c,18,t),this.bodyPivot.rotation.z=Je(this.bodyPivot.rotation.z,h,12,t),this.updateCloth(t,i,e),this.updateAura(t),this.flashTimer>0&&(this.flashTimer-=t,this.flashTimer<=0&&this.endFlash())}applyLocomotion(t,e,n){const i=8.2+Math.min(4,n*.5),a=Math.sin(e*i),r=Math.min(.72,.18+n*.11),o=a*r;t.hipL[0]+=o,t.hipR[0]-=o,t.kneeL[0]+=Math.max(0,-o)*1.45+.05,t.kneeR[0]+=Math.max(0,o)*1.45+.05,t.ankleL[0]-=o*.28,t.ankleR[0]+=o*.28,t.shoulderL[0]-=o*.32,t.shoulderR[0]+=o*.32,t.elbowL[0]+=Math.max(0,o)*.2,t.elbowR[0]+=Math.max(0,-o)*.2,t.spine[0]+=.04+Math.abs(a)*.02,t.hips[1]+=Math.sin(e*i*.5)*.04}updateCloth(t,e,n){const i=this.time;for(const a of this.clothSegments){const r=(a.baseX||0)+Math.sin(i*2.2+(a.phase||0))*(a.amp||.08)+e*.018,o=Math.sin(i*1.7+(a.phase||0))*(a.amp||.08)*.5;a.group.rotation.x=Je(a.group.rotation.x,r,5,t),a.group.rotation.z=Je(a.group.rotation.z,o,5,t)}for(const a of this.hairSegments){const r=Math.sin(i*2.8+(a.phase||0))*(a.amp||.12)+e*.01;a.group.rotation.x=Je(a.group.rotation.x,r,6,t),a.group.rotation.z=Math.sin(i*2.1+(a.phase||0))*(a.amp||.1)*.6}}updateAura(t){if(this.auraRing){this.auraRing.rotation.z+=t*(this.auraReady?.9:.25);const e=1+Math.sin(this.time*2.4)*(this.auraReady?.08:.03);this.auraRing.scale.setScalar(e),this.auraRingMat&&(this.auraRingMat.opacity=Je(this.auraRingMat.opacity,this.auraReady?.42:.18,5,t))}this.emberRing&&(this.emberRing.rotation.z-=t*.8)}dispose(){var t,e,n,i,a;this.endFlash(),this.root.traverse(r=>{var o,l;r.isMesh&&((l=(o=r.geometry)==null?void 0:o.dispose)==null||l.call(o))});for(const r of this.materials)r.map&&r.map!==this.radialTexture&&((e=(t=r.map).dispose)==null||e.call(t)),(n=r.dispose)==null||n.call(r);(a=(i=this.radialTexture)==null?void 0:i.dispose)==null||a.call(i),this.root.removeFromParent()}}const ds=(s,t,e)=>Math.min(e,Math.max(t,s)),us=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n));class Nl{constructor(t,e,n={}){this.scene=t,this.data=e,this.side=n.side??"left",this.isAI=n.isAI??!1,this.index=n.index??0,this.model=new ha(e),this.scene.add(this.model.root),this.maxHealth=Math.round(70+e.stats.health*6),this.walkSpeed=3.7+e.stats.speed*.13,this.jumpSpeed=7.15+e.stats.jump*.33,this.damageScale=.85+e.stats.power*.03,this.defense=1.08-e.stats.defense*.028,this.mass=.9+(e.build.bulk||1)*.18,this.specialCost=30,this.position={x:0,y:0},this.vx=0,this.vy=0,this.facing=1,this.grounded=!0,this.state="idle",this.stateTime=0,this.currentMove=null,this.moveElapsed=0,this.hasHit=!1,this.didSpawn=!1,this.teleported=!1,this.attackType=null,this.lastAttackTime=0,this.buffer={type:null,time:0},this.health=this.maxHealth,this.meter=25,this.roundsWon=0,this.combo=0,this.comboTimer=0,this.comboDamage=0,this.maxCombo=0,this.totalDamage=0,this.hitsLanded=0,this.hitstun=0,this.blockstun=0,this.guardMeter=100,this.guardRegenDelay=0,this.slowTimer=0,this.invuln=0,this.iframes=0,this.hitFlashTime=0,this.jumpBuffer=0,this.landDustTimer=0,this.knockback=0,this.training=n.training??!1,this.trainingRegenDelay=0,this.trainingDummy=n.trainingDummy??null,this.prevInput={axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1},this.guardHeld=!1,this.setPosition(n.x??(this.side==="left"?-3.2:3.2),n.facing??(this.side==="left"?1:-1)),this.model.root.position.set(this.position.x,0,0),this.model.face(this.facing)}get alive(){return this.state!=="ko"}get isAttacking(){return this.state==="attack"}get meterReady(){return this.meter>=this.specialCost}get healthRatio(){return ds(this.health/this.maxHealth,0,1)}setPosition(t,e){this.position.x=ds(t,Be.stageMin,Be.stageMax),this.position.y=0,e!==void 0&&(this.facing=e,this.model.face(e)),this.model.root.position.set(this.position.x,0,0)}resetForRound(t,e,n=25){this.position.x=t,this.position.y=0,this.vx=0,this.vy=0,this.facing=e,this.grounded=!0,this.state="intro",this.stateTime=0,this.currentMove=null,this.moveElapsed=0,this.hasHit=!1,this.didSpawn=!1,this.teleported=!1,this.attackType=null,this.health=this.maxHealth,this.meter=n,this.combo=0,this.comboTimer=0,this.comboDamage=0,this.hitstun=0,this.blockstun=0,this.guardMeter=100,this.guardRegenDelay=0,this.slowTimer=0,this.invuln=0,this.iframes=0,this.knockback=0,this.trainingRegenDelay=0,this.model.bodyPivot.rotation.set(0,0,0),this.model.bodyPivot.position.y=0,this.model.root.position.set(t,0,0),this.model.face(e),this.model.setAuraReady(this.meterReady),this.prevInput={axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1},this.guardHeld=!1}resetMatch(t,e){this.roundsWon=0,this.maxCombo=0,this.totalDamage=0,this.hitsLanded=0,this.resetForRound(t,e,25)}beginRound(){this.state==="intro"&&(this.state="idle",this.stateTime=0)}update(t,e,n,i,a=!0){if(this.stateTime+=t,this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&this.combo>0&&(this.combo=0,this.comboDamage=0),this.invuln=Math.max(0,this.invuln-t),this.iframes=Math.max(0,this.iframes-t),this.slowTimer=Math.max(0,this.slowTimer-t),this.hitFlashTime=Math.max(0,this.hitFlashTime-t),this.landDustTimer=Math.max(0,this.landDustTimer-t),this.hitFlashTime<=0&&this.model.flashActive&&this.model.endFlash(),this.state==="ko"){this.updatePhysics(t,e,i,!1),this.updateModel(t);return}if(this.state==="victory"){this.updatePhysics(t,e,i,!1),this.updateModel(t);return}const r={jump:!!n.jump&&!this.prevInput.jump,light:!!n.light&&!this.prevInput.light,heavy:!!n.heavy&&!this.prevInput.heavy,special:!!n.special&&!this.prevInput.special};this.guardHeld=!!n.guard,a?this.hitstun>0?(this.hitstun-=t,this.hitstun<=0&&(this.state=this.grounded?"idle":"jump",this.stateTime=0,this.vx*=.2)):this.blockstun>0?(this.blockstun-=t,this.blockstun<=0&&(this.state=this.guardHeld?"guard":"idle",this.stateTime=0)):this.state==="attack"?this.updateAttack(t,e,i,r):this.handleMovement(t,e,n,r,i,a):this.state!=="intro"&&(this.state=this.grounded?"idle":"jump"),this.guardRegenDelay=Math.max(0,this.guardRegenDelay-t),this.guardRegenDelay<=0&&this.guardMeter<100&&(this.guardMeter=Math.min(100,this.guardMeter+13*t)),this.updatePhysics(t,e,i,a),this.updateFacing(e,a),this.updateModel(t),this.prevInput={axisX:n.axisX,jump:n.jump,light:n.light,heavy:n.heavy,special:n.special,guard:n.guard},this.model.setAuraReady(this.meterReady)}handleMovement(t,e,n,i,a,r){const o=ds(n.axisX||0,-1,1),l=Math.abs(o)<.12?0:o,c=this.slowTimer>0?.62:1,d=this.guardHeld&&this.grounded&&this.guardMeter>0;if(i.special?(this.buffer.type="special",this.buffer.time=Be.inputBuffer):i.heavy?(this.buffer.type="heavy",this.buffer.time=Be.inputBuffer):i.light?(this.buffer.type="light",this.buffer.time=Be.inputBuffer):this.buffer.time=Math.max(0,this.buffer.time-t),this.buffer.time>0&&!d&&this.tryAttack(this.buffer.type,a)){this.buffer.time=0;return}if(i.jump&&this.grounded&&!d){this.vy=this.jumpSpeed,this.grounded=!1,this.state="jump",this.stateTime=0,this.vx=l*this.walkSpeed*.55,a==null||a.onJump(this);return}if(this.grounded){const h=this.walkSpeed*c*(d?.28:1);this.vx=us(this.vx,l*h,d?12:15,t),Math.abs(this.vx)<.08&&(this.vx=0),d?(this.state="guard",this.stateTime=0):Math.abs(l)>.01?this.state="walk":this.state="idle"}else{const h=this.walkSpeed*.7;this.vx=us(this.vx,l*h,4.5,t),this.state="jump"}}tryAttack(t,e){if(!t||this.state==="hit"||this.state==="ko"||this.state==="victory"||this.state==="intro"||!this.grounded)return!1;if(this.state==="attack"){const a=this.currentMove;if(!a)return!1;const r=a.startup+a.active*.6;if(!this.hasHit||this.moveElapsed<r||a.anim==="special"||t==="light"&&a.anim==="heavy"||t==="special"&&a.anim==="heavy"&&this.moveElapsed<a.startup+a.active)return!1}if(t==="special"){if(!this.training&&this.meter<this.specialCost)return e==null||e.onMeterFail(this),!1;this.training||(this.meter=Math.max(0,this.meter-this.specialCost));const a={...this.data.moves.special,hitbox:{...this.data.moves.special.hitbox},type:this.data.specialType};return this.startAttack("special",a,e),!0}const n=this.data.moves[t];if(!n)return!1;const i={...n,hitbox:{...n.hitbox}};return this.startAttack(t,i,e),!0}startAttack(t,e,n){this.state="attack",this.stateTime=0,this.attackType=t,this.currentMove=e,this.moveElapsed=0,this.hasHit=!1,this.didSpawn=!1,this.teleported=!1,this.lastAttackTime=(n==null?void 0:n.matchTime)||0,this.guardHeld=!1,t==="light"?this.vx=this.facing*Math.min(2,this.walkSpeed*.32):t==="heavy"?this.vx=this.facing*Math.min(3.2,this.walkSpeed*.5):this.vx=this.facing*(e.type==="rush"?this.walkSpeed*.4:.6),n==null||n.onAttackStart(this,t,e)}updateAttack(t,e,n,i){var c;const a=this.currentMove;if(!a){this.state="idle";return}this.moveElapsed+=t;const r=a.startup+a.active+a.recovery;if(this.hasHit&&this.moveElapsed>=a.startup+a.active*.45&&this.moveElapsed<r-.02){let d=null;if(i.special?d="special":i.heavy&&a.anim!=="heavy"?d="heavy":i.light&&a.anim==="light"&&(d="light"),d&&this.tryAttack(d,n))return}const o=a.startup,l=a.startup+a.active;if(a.type==="rush"&&this.moveElapsed>=o*.55&&this.moveElapsed<=l&&(this.position.x=ds(this.position.x+this.facing*a.dash*t,Be.stageMin,Be.stageMax),Math.random()<.65&&((c=n==null?void 0:n.effects)==null||c.trailPuff({x:this.position.x-this.facing*.4,y:this.position.y+1+Math.random()*.5,z:(Math.random()-.5)*.3},this.data.palette.aura,.45,.28))),a.type==="blink"&&!this.teleported&&this.moveElapsed>=a.startup*.55){this.teleported=!0;const d=this.position.x,h=ds(e.position.x+this.facing*.92,Be.stageMin+.2,Be.stageMax-.2);this.position.x=h,this.facing=e.position.x>=h?1:-1,this.model.face(this.facing),this.iframes=.22,n==null||n.onBlink(this,d,h)}a.type==="projectile"&&!this.didSpawn&&this.moveElapsed>=(a.projectileAt||a.startup+a.active*.3)&&(this.didSpawn=!0,n==null||n.spawnProjectile(this,a)),a.type==="aoe"&&!this.didSpawn&&this.moveElapsed>=o&&(this.didSpawn=!0,n==null||n.onGroundSlam(this,a)),!this.hasHit&&this.moveElapsed>=o&&this.moveElapsed<=l&&(n==null||n.checkAttackHit(this,e,a)),this.grounded,this.moveElapsed>=r&&(this.state=this.grounded?"idle":"jump",this.stateTime=0,this.currentMove=null,this.attackType=null),this.prevInput={...this.prevInput,jump:i.jump,light:i.light,heavy:i.heavy,special:i.special}}updatePhysics(t,e,n,i){if(this.grounded&&this.state!=="jump"&&(this.position.y=0,this.vy=0),!this.grounded||this.state==="jump"||this.position.y>0)if(this.vy+=Be.gravity*t,this.position.y+=this.vy*t,this.position.y<=0){const a=this.position.y<-.02||!this.grounded;this.position.y=0,this.vy=0,this.grounded||(this.grounded=!0,a&&(n==null||n.onLand(this),this.landDustTimer=.1),this.state==="jump"&&(this.state="idle"))}else this.grounded=!1;this.state==="attack"?this.vx=us(this.vx,0,9,t):this.state==="hit"||this.state==="blockstun"?this.vx=us(this.vx,0,6,t):this.state==="ko"&&(this.vx=us(this.vx,0,3.5,t)),this.position.x+=this.vx*t,this.position.x<Be.stageMin?(this.position.x=Be.stageMin,this.vx=0):this.position.x>Be.stageMax&&(this.position.x=Be.stageMax,this.vx=0),this.model.root.position.set(this.position.x,this.position.y,0)}updateFacing(t,e){if(this.state==="ko"||this.state==="victory"||this.state==="attack"||this.state==="hit"||this.state==="blockstun")return;const n=t.position.x-this.position.x;if(Math.abs(n)>.16){const i=n>0?1:-1;i!==this.facing&&(this.facing=i,this.model.face(i))}}updateModel(t){let e=this.state;(this.state==="idle"||this.state==="walk"||this.state==="guard"||this.state==="intro")&&(e=this.state),this.state==="blockstun"&&(e="guard"),this.state==="hit"&&(e="hit"),this.model.update(t,{state:e,stateTime:this.stateTime,move:this.currentMove,speed:Math.abs(this.vx),vy:this.vy,grounded:this.grounded,guard:this.state==="guard"||this.state==="blockstun"})}canBlock(t){return this.grounded&&this.guardMeter>0&&(this.state==="guard"||this.state==="blockstun")&&this.facing===-t.facing}applyHit(t,e,n,i=!1){var l;if(this.state==="ko")return{blocked:i,damage:0,ko:!0};const a=t.facing,r=Math.min(1,.82+(t.combo>0?.04:.18));if(i){const c=Math.max(1,e.damage*.12*t.damageScale*this.defense);return this.health=Math.max(1,this.health-c),this.blockstun=e.blockstun||.2,this.guardMeter=Math.max(0,this.guardMeter-(e.anim==="heavy"?30:19)),this.guardRegenDelay=.8,this.state="blockstun",this.stateTime=0,this.vx=a*(e.knockback||2)*.2/this.mass,this.knockback=0,this.guardMeter<=0&&(this.state="hit",this.hitstun=.85,this.stateTime=0,this.vx=a*3.5/this.mass,n==null||n.onGuardBreak(this,t)),this.meter=Math.min(100,this.meter+e.meterGain*.4),{blocked:!0,damage:c,ko:!1,guardBreak:this.guardMeter<=0}}const o=Math.max(1,e.damage*t.damageScale*this.defense*r);return this.health-=o,this.training&&(this.trainingRegenDelay=1.15,this.health<1&&(this.health=1)),this.hitstun=e.hitstun||.3,this.blockstun=0,this.state="hit",this.stateTime=0,this.combo=0,this.comboTimer=0,this.comboDamage=0,this.guardMeter=Math.min(100,this.guardMeter+6),this.vx=a*(e.knockback||2)/this.mass,(e.lift||0)>.2&&(this.vy=e.lift,this.grounded=!1),this.knockback=Math.max(this.knockback,e.knockback||2),this.meter=Math.min(100,this.meter+e.meterGain*.55),this.slowTimer=Math.max(this.slowTimer,((l=t.data.projectile)==null?void 0:l.slow)||0),this.model.flash(16777215,.075),this.hitFlashTime=.09,{blocked:!1,damage:o,ko:this.health<=0}}knockOut(t){this.state="ko",this.stateTime=0,this.hitstun=0,this.blockstun=0,this.currentMove=null,this.vx=this.facing*-2.2}winPose(){this.state="victory",this.stateTime=0,this.currentMove=null,this.vx=0}updateTraining(t){this.training&&(this.trainingRegenDelay=Math.max(0,this.trainingRegenDelay-t),this.trainingRegenDelay<=0&&this.health<this.maxHealth&&(this.health=Math.min(this.maxHealth,this.health+this.maxHealth*.22*t)),this.meter<100&&(this.meter=Math.min(100,this.meter+12*t)))}dispose(){this.model.dispose()}}function mm(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.clearRect(0,0,256,256),t.strokeStyle="rgba(255,255,255,1)",t.lineWidth=14,t.shadowColor="rgba(255,255,255,0.9)",t.shadowBlur=26,t.beginPath(),t.arc(128,128,92,0,Math.PI*2),t.stroke(),t.shadowBlur=0,t.strokeStyle="rgba(255,255,255,0.35)",t.lineWidth=3,t.beginPath(),t.arc(128,128,114,0,Math.PI*2),t.stroke();const e=new dn(s);return e.colorSpace=me,e}function xm(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.clearRect(0,0,256,256),t.translate(128,128),t.rotate(-.6);const e=t.createLinearGradient(-120,0,120,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.2,"rgba(255,255,255,0.75)"),e.addColorStop(.5,"rgba(255,255,255,1)"),e.addColorStop(.8,"rgba(255,255,255,0.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.strokeStyle=e,t.lineWidth=18,t.shadowColor="rgba(255,255,255,0.9)",t.shadowBlur=20,t.beginPath(),t.arc(0,0,100,-1.8,1.2),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(0,0,78,-1.6,1),t.stroke(),t.shadowBlur=0;const n=new dn(s);return n.colorSpace=me,n}function gm(s,t){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d");n.font='700 88px "Arial Narrow", Impact, sans-serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0,0,0,0.8)",n.shadowBlur=10,n.shadowOffsetY=5,n.fillStyle=t,n.fillText(s,128,64);const i=new dn(e);return i.colorSpace=me,i}class _m{constructor(t){this.scene=t,this.items=[],this.textures={spark:ms("spark"),snow:ms("snow"),ring:mm(),slash:xm(),glow:tn("rgba(255,255,255,0.95)")}}glowSprite(t,e,n,i,a){const r=new zn({map:this.textures.glow,color:t,transparent:!0,opacity:i,depthWrite:!1,blending:pe}),o=new si(r);o.position.copy(e),o.scale.set(n,n,1),this.scene.add(o);const l={object:o,t:0,life:a,update(c,d){const h=d.t/d.life;o.scale.setScalar(n*(.7+h*.9)),r.opacity=i*(1-h),h>=1&&(d.dead=!0)},dispose:()=>{this.scene.remove(o),r.dispose()}};return this.items.push(l),l}shockwave(t,e,n=1.2,i=.35,a=!1){const r=new zn({map:a?this.textures.ring:this.textures.ring,color:e,transparent:!0,opacity:a?.9:.8,depthWrite:!1,blending:pe}),o=new si(r);o.position.copy(t),o.scale.set(n*.5,n*.5,1),this.scene.add(o);const l={object:o,t:0,life:i,update(c,d){const h=d.t/d.life;o.scale.setScalar(n*(.55+h*1.8)),r.opacity=(a?.85:.7)*(1-h)**1.5,h>=1&&(d.dead=!0)},dispose:()=>{this.scene.remove(o),r.dispose()}};return this.items.push(l),l}sparks(t,e,n=22,i=1,a=0){const r=new Float32Array(n*3),o=[];for(let u=0;u<n;u++){r[u*3]=t.x,r[u*3+1]=t.y,r[u*3+2]=t.z;const p=Math.random()*Math.PI*2,x=(1.4+Math.random()*4.8)*i;o.push({x:Math.cos(p)*x+a*1.4*i,y:Math.sin(p)*x*.85+1.5*i,z:(Math.random()-.5)*3.2*i})}const l=new ce;l.setAttribute("position",new Re(r,3));const c=new li({size:.11+i*.045,map:this.textures.spark,color:e,transparent:!0,opacity:1,depthWrite:!1,blending:pe,sizeAttenuation:!0}),d=new Hi(l,c);d.frustumCulled=!1,this.scene.add(d);const h={object:d,t:0,life:.45+i*.12,update(u,p){const x=p.t/p.life,_=l.attributes.position.array;for(let m=0;m<n;m++)o[m].y-=12*u,_[m*3]+=o[m].x*u,_[m*3+1]+=o[m].y*u,_[m*3+2]+=o[m].z*u;l.attributes.position.needsUpdate=!0,c.opacity=1-x**2,x>=1&&(p.dead=!0)},dispose:()=>{this.scene.remove(d),l.dispose(),c.dispose()}};return this.items.push(h),h}slash(t,e,n=1.2,i=0,a=!1,r=.24){const o=new zn({map:this.textures.slash,color:e,transparent:!0,opacity:.95,depthWrite:!1,blending:pe,rotation:i}),l=new si(o);l.position.copy(t),l.scale.set(n,n,1),a&&(l.scale.x*=-1),this.scene.add(l);const c={object:l,t:0,life:r,update(d,h){const u=h.t/h.life;l.scale.set(n*(.7+u*1.1),n*(.7+u*1.1),1),o.opacity=.95*(1-u)**1.4,u>=1&&(h.dead=!0)},dispose:()=>{this.scene.remove(l),o.dispose()}};return this.items.push(c),c}dust(t,e=9075302,n=9,i=1){const a=new Float32Array(n*3),r=[];for(let h=0;h<n;h++)a[h*3]=t.x+(Math.random()-.5)*.4,a[h*3+1]=t.y+Math.random()*.1,a[h*3+2]=t.z+(Math.random()-.5)*.3,r.push({x:(Math.random()-.5)*2.2*i,y:.5+Math.random()*1.6*i,z:(Math.random()-.5)*1.2});const o=new ce;o.setAttribute("position",new Re(a,3));const l=new li({size:.28,map:this.textures.snow,color:e,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0}),c=new Hi(o,l);c.frustumCulled=!1,this.scene.add(c);const d={object:c,t:0,life:.7,update(h,u){const p=u.t/u.life,x=o.attributes.position.array;for(let _=0;_<n;_++)r[_].y-=.8*h,x[_*3]+=r[_].x*h,x[_*3+1]+=r[_].y*h,x[_*3+2]+=r[_].z*h;o.attributes.position.needsUpdate=!0,l.opacity=.55*(1-p),p>=1&&(u.dead=!0)},dispose:()=>{this.scene.remove(c),o.dispose(),l.dispose()}};return this.items.push(d),d}trailPuff(t,e,n=.32,i=.35){const a=new zn({map:this.textures.glow,color:e,transparent:!0,opacity:.6,depthWrite:!1,blending:pe}),r=new si(a);r.position.copy(t),r.position.x+=(Math.random()-.5)*.2,r.position.y+=(Math.random()-.5)*.2,r.scale.setScalar(n),this.scene.add(r);const o={object:r,t:0,life:i,update(l,c){const d=c.t/c.life;r.scale.setScalar(n*(.6+d*1.4)),a.opacity=.55*(1-d),d>=1&&(c.dead=!0)},dispose:()=>{this.scene.remove(r),a.dispose()}};return this.items.push(o),o}damageNumber(t,e,n="#ffffff",i=!1){const a=i?`${Math.round(e)}!`:`${Math.round(e)}`,r=gm(a,n),o=new zn({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}),l=new si(o);l.position.copy(t),l.position.y+=.4,l.scale.set(1.2,.6,1),this.scene.add(l);const c={object:l,t:0,life:.7,update(d,h){const u=h.t/h.life;l.position.y+=d*1.3,l.position.x+=d*.3,o.opacity=1-u**2;const p=1.2+u*.25;l.scale.set(p,p*.5,1),u>=1&&(h.dead=!0)},dispose:()=>{this.scene.remove(l),o.dispose(),r.dispose()}};return this.items.push(c),c}chargedOrb(t,e,n=.34){const i=new Wt,a=new Le({color:16777215,transparent:!0,opacity:.95,blending:pe,depthWrite:!1}),r=new Yt(new sn(n*.45,12,10),a),o=new Le({color:e,transparent:!0,opacity:.4,blending:pe,depthWrite:!1}),l=new Yt(new sn(n,12,10),o);i.add(r,l),i.position.copy(t),this.scene.add(i);const c={object:i,t:0,life:.35,update(d,h){const u=h.t/h.life;i.rotation.y+=d*5,r.scale.setScalar(.8+u*.5),l.scale.setScalar(.7+u*.8),a.opacity=.95*(1-u),o.opacity=.4*(1-u),u>=1&&(h.dead=!0)},dispose:()=>{this.scene.remove(i),r.geometry.dispose(),l.geometry.dispose(),a.dispose(),o.dispose()}};return this.items.push(c),c}lightning(t,e=9435391,n=6){const a=[];let r=t.x;for(let h=0;h<=8;h++)a.push(new U(r,t.y+h/8*n,t.z)),r+=(Math.random()-.5)*.8;const o=new ce().setFromPoints(a),l=new po({color:e,transparent:!0,opacity:.8,blending:pe,depthWrite:!1}),c=new hc(o,l);this.scene.add(c);const d={object:c,t:0,life:.22,update(h,u){const p=u.t/u.life;l.opacity=.8*(1-p),p>=1&&(u.dead=!0)},dispose:()=>{this.scene.remove(c),o.dispose(),l.dispose()}};return this.items.push(d),d}update(t){for(let e=this.items.length-1;e>=0;e--){const n=this.items[e];n.t+=t,n.update(t,n),n.dead&&(n.dispose(),this.items.splice(e,1))}}clear(){for(const t of this.items)t.dispose();this.items.length=0}dispose(){this.clear();for(const t of Object.values(this.textures))t.dispose()}}class vm{constructor(t,e,n,i,a,r){this.scene=t,this.owner=e,this.move=n,this.data=e.data.projectile,this.direction=a,this.effects=r,this.position=i.clone(),this.radius=this.data.radius||.4,this.damage=n.damage||this.data.damage||16,this.slow=this.data.slow||0,this.speed=this.data.speed||10,this.life=2.2,this.dead=!1,this.t=0,this.trailTimer=0,this.hitOnce=!1,this.kind=e.data.id,this.build()}build(){const t=new Wt;this.group=t;const e=this.data.color,n=this.data.secondary||16777215,i=new zn({map:this.effects.textures.glow,color:e,transparent:!0,opacity:.95,depthWrite:!1,blending:pe}),a=new si(i);if(a.scale.setScalar(this.radius*5.5),t.add(a),this.glow=a,this.glowMat=i,this.kind==="frost"){const o=new Le({color:n,transparent:!0,opacity:.95,depthWrite:!1}),l=new Yt(new Ms(this.radius*.5,this.radius*3.2,5),o);l.rotation.z=this.direction>0?-Math.PI/2:Math.PI/2,l.position.x=0,t.add(l),this.core=l;const c=new Le({color:e,transparent:!0,opacity:.55,blending:pe,depthWrite:!1}),d=new Yt(new Ms(this.radius*.95,this.radius*4,5),c);d.rotation.z=l.rotation.z,t.add(d),this.coreMat=o,this.sideMat=c}else if(this.kind==="sol"){const o=new Le({color:16773808,transparent:!0,opacity:.98,depthWrite:!1}),l=new Yt(new sn(this.radius*.55,12,10),o);t.add(l);const c=new Le({color:e,transparent:!0,opacity:.75,blending:pe,depthWrite:!1,side:Ge}),d=new Yt(new Es(this.radius*1.35,this.radius*.2,6,20),c);d.rotation.y=Math.PI/2,t.add(d),this.core=l,this.coreMat=o,this.sideMat=c,this.ring=d}else{const o=new Le({color:n,transparent:!0,opacity:.98,depthWrite:!1}),l=new Yt(new sn(this.radius*.55,12,10),o);t.add(l);const c=new Le({color:e,transparent:!0,opacity:.38,blending:pe,depthWrite:!1}),d=new Yt(new sn(this.radius,12,10),c);t.add(d),this.core=l,this.coreMat=o,this.sideMat=c,this.shell=d}const r=new Jr(e,16,5.5,2);t.add(r),this.light=r,t.position.copy(this.position),this.scene.add(t)}update(t){if(this.dead)return;this.t+=t,this.life-=t;const e=this.speed*this.direction;this.position.x+=e*t,this.position.y+=Math.sin(this.t*14)*.0015,this.group.position.copy(this.position),this.group.rotation.x+=t*7,this.ring&&(this.ring.rotation.z+=t*12),this.shell&&this.shell.scale.setScalar(1+Math.sin(this.t*22)*.08),this.glow.scale.setScalar(this.radius*(5.5+Math.sin(this.t*20)*.5)),this.trailTimer-=t,this.trailTimer<=0&&(this.trailTimer=.035,this.effects.trailPuff(new U(this.position.x-this.direction*.2,this.position.y+(Math.random()-.5)*.15,this.position.z),this.data.color,this.radius*1.1,.3)),(this.life<=0||Math.abs(this.position.x)>14)&&this.destroy(!1)}destroy(t=!0){var e,n,i;if(!this.dead){this.dead=!0,t&&(this.effects.sparks(this.position,this.data.color,18,1.3,this.direction),this.effects.shockwave(this.position,this.data.color,this.radius*4,.3)),this.scene.remove(this.group),this.group.traverse(a=>{var r,o;a.isMesh&&((o=(r=a.geometry)==null?void 0:r.dispose)==null||o.call(r))});for(const a of[this.glowMat,this.coreMat,this.sideMat])(e=a==null?void 0:a.dispose)==null||e.call(a);(i=(n=this.light)==null?void 0:n.dispose)==null||i.call(n)}}}const Fl="muktiverso.controls.v2",Ol="muktiverso.touch.v2",ei={solo:{"p1-stick":{x:8.5,y:20},"p1-light":{x:72.5,y:6},"p1-heavy":{x:80.5,y:6},"p1-special":{x:88.5,y:10},"p1-guard":{x:76.5,y:21},"p1-jump":{x:86.5,y:25}},local:{"p1-stick":{x:6,y:16},"p1-light":{x:29,y:7},"p1-heavy":{x:35.5,y:7},"p1-special":{x:42,y:10},"p1-guard":{x:31.5,y:22},"p1-jump":{x:39,y:25},"p2-stick":{x:55,y:16},"p2-light":{x:73,y:7},"p2-heavy":{x:79.5,y:7},"p2-special":{x:86,y:10},"p2-guard":{x:75.5,y:22},"p2-jump":{x:83,y:25}}},ia=(s,t,e)=>Math.min(e,Math.max(t,s));class bm{constructor(){this.players=[this.makePlayer(),this.makePlayer()],this.pressedKeys=new Set,this.layoutMode="solo",this.customizing=!1,this.drag=null,this.touchPreference=localStorage.getItem(Ol)||"auto",this.layouts=this.loadLayouts(),this.buttons=new Map,this.sticks=new Map,this.bindKeyboard(),this.bindTouch(),this.applyTouchPreference(),this.applyLayout("solo"),this.updateOrientation(),window.addEventListener("resize",()=>{this.applyTouchPreference(),this.updateOrientation()}),window.addEventListener("orientationchange",()=>setTimeout(()=>this.updateOrientation(),120))}makePlayer(){return{keyboard:{left:!1,right:!1,up:!1,down:!1,light:!1,heavy:!1,special:!1,guard:!1},touch:{axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1},pulse:{jump:!1,light:!1,heavy:!1,special:!1}}}loadLayouts(){try{const t=JSON.parse(localStorage.getItem(Fl)||"{}");return{solo:{...ei.solo,...t.solo||{}},local:{...ei.local,...t.local||{}}}}catch{return{solo:{...ei.solo},local:{...ei.local}}}}saveLayouts(){localStorage.setItem(Fl,JSON.stringify(this.layouts))}resetLayouts(){this.layouts={solo:{...ei.solo},local:{...ei.local}},this.saveLayouts(),this.applyLayout(this.layoutMode)}setLayoutMode(t,e){this.layoutMode=e?"local":"solo",document.body.classList.toggle("local-touch",!!e),this.applyLayout(this.layoutMode)}applyLayout(t){const e=this.layouts[t]||ei[t];for(const[n,i]of Object.entries(e)){const a=document.querySelector(`[data-control="${n}"]`);a&&(a.style.left=`${i.x}%`,a.style.bottom=`${i.y}%`)}}setTouchPreference(t){this.touchPreference=t,localStorage.setItem(Ol,t),this.applyTouchPreference()}applyTouchPreference(){let t;this.touchPreference==="on"?t=!0:this.touchPreference==="off"?t=!1:t=window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0||window.innerWidth<900,document.body.classList.toggle("touch-on",t),document.body.dataset.touchPreference=this.touchPreference}updateOrientation(){const t=window.innerHeight>window.innerWidth&&window.innerWidth<900;document.body.classList.toggle("portrait-lock",t&&document.body.classList.contains("touch-on"))}capturePointer(t,e){var n;try{(n=t.setPointerCapture)==null||n.call(t,e)}catch{}}reset(){var t;for(const e of this.players)e.keyboard={left:!1,right:!1,up:!1,down:!1,light:!1,heavy:!1,special:!1,guard:!1},e.touch={axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1},e.pulse={jump:!1,light:!1,heavy:!1,special:!1};this.pressedKeys.clear();for(const e of document.querySelectorAll(".fight-btn.pressed"))e.classList.remove("pressed");for(const e of this.sticks.values())e.axisX=0,e.jump=!1,(t=e.knob)==null||t.style.setProperty("transform","translate(0px, 0px)")}getInput(t){const e=this.players[t],n=e.keyboard,i=e.touch,a=e.pulse,o={axisX:ia((n.right?1:0)-(n.left?1:0)+i.axisX,-1,1),jump:n.up||i.jump||a.jump,light:n.light||i.light||a.light,heavy:n.heavy||i.heavy||a.heavy,special:n.special||i.special||a.special,guard:n.down||n.guard||i.guard};return a.jump=!1,a.light=!1,a.heavy=!1,a.special=!1,o}bindKeyboard(){const t={KeyA:["left",0],KeyD:["right",0],KeyW:["up",0],KeyS:["guard",0],KeyJ:["light",0],KeyK:["heavy",0],KeyL:["special",0]},e={ArrowLeft:["left",1],ArrowRight:["right",1],ArrowUp:["up",1],ArrowDown:["guard",1],Numpad1:["light",1],Numpad2:["heavy",1],Numpad3:["special",1],Numpad4:["light",1],Numpad5:["heavy",1],Numpad6:["special",1],Comma:["light",1],Period:["heavy",1],Slash:["special",1]},n={KeyJ:"btn-light",KeyK:"btn-heavy",KeyL:"btn-special",KeyS:"btn-guard",KeyW:"btn-jump",Numpad1:"p2-btn-light",Numpad2:"p2-btn-heavy",Numpad3:"p2-btn-special",Numpad4:"p2-btn-light",Numpad5:"p2-btn-heavy",Numpad6:"p2-btn-special",Comma:"p2-btn-light",Period:"p2-btn-heavy",Slash:"p2-btn-special",ArrowDown:"p2-btn-guard",ArrowUp:"p2-btn-jump"};window.addEventListener("keydown",i=>{var o;if(i.target instanceof HTMLInputElement||i.target instanceof HTMLTextAreaElement)return;const a=i.code;if(["KeyA","KeyD","KeyW","KeyS","KeyJ","KeyK","KeyL","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Numpad1","Numpad2","Numpad3","Numpad4","Numpad5","Numpad6","Comma","Period","Slash"].includes(a)&&i.preventDefault(),this.pressedKeys.has(a))return;this.pressedKeys.add(a);const r=a.startsWith("Key")&&t[a]?t[a]:e[a];if(r){const[l,c]=r,d=this.players[c];d.keyboard[l]=!0,l in d.pulse&&(d.pulse[l]=!0);const h=n[a];h&&((o=document.getElementById(h))==null||o.classList.add("pressed"))}}),window.addEventListener("keyup",i=>{var o;const a=i.code;this.pressedKeys.delete(a);const r=a.startsWith("Key")&&t[a]?t[a]:e[a];if(r){const[l,c]=r;this.players[c].keyboard[l]=!1;const d=n[a];d&&((o=document.getElementById(d))==null||o.classList.remove("pressed"))}}),window.addEventListener("blur",()=>this.reset())}bindTouch(){var e,n;const t=[["btn-light",0,"light"],["btn-heavy",0,"heavy"],["btn-special",0,"special"],["btn-guard",0,"guard"],["btn-jump",0,"jump"],["p2-btn-light",1,"light"],["p2-btn-heavy",1,"heavy"],["p2-btn-special",1,"special"],["p2-btn-guard",1,"guard"],["p2-btn-jump",1,"jump"]];for(const[i,a,r]of t){const o=document.getElementById(i);if(!o)continue;this.buttons.set(o,{player:a,action:r});let l=null;o.addEventListener("pointerdown",d=>{if(d.preventDefault(),d.stopPropagation(),this.customizing){this.beginDrag(d,o);return}l=d.pointerId,this.capturePointer(o,d.pointerId);const h=this.players[a];h.touch[r]=!0,r in h.pulse&&(h.pulse[r]=!0),o.classList.add("pressed"),this.vibrate(8)});const c=d=>{this.customizing||l!==null&&d.pointerId!==l||(l=null,this.players[a].touch[r]=!1,o.classList.remove("pressed"))};o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),o.addEventListener("lostpointercapture",c)}for(const[i,a]of[["p1-stick",0],["p2-stick",1]]){const r=document.getElementById(i);if(!r)continue;const o=r.querySelector(".stick-knob"),l={el:r,knob:o,player:a,activeId:null,centerX:0,centerY:0,limit:40,axisX:0,jump:!1};this.sticks.set(r,l),r.addEventListener("pointerdown",d=>{if(d.preventDefault(),d.stopPropagation(),this.customizing){this.beginDrag(d,r);return}l.activeId=d.pointerId,this.capturePointer(r,d.pointerId);const h=r.getBoundingClientRect();l.centerX=h.left+h.width/2,l.centerY=h.top+h.height/2,l.limit=h.width*.31,this.moveStick(l,d.clientX,d.clientY)}),r.addEventListener("pointermove",d=>{l.activeId===d.pointerId&&(d.preventDefault(),this.moveStick(l,d.clientX,d.clientY))});const c=d=>{l.activeId===d.pointerId&&(l.activeId=null,l.axisX=0,l.jump=!1,l.knob.style.transform="translate(0px, 0px)",this.applyStick(l),r.classList.remove("pressed"))};r.addEventListener("pointerup",c),r.addEventListener("pointercancel",c),r.addEventListener("lostpointercapture",c)}(e=document.getElementById("customize-done"))==null||e.addEventListener("click",()=>this.finishCustomize()),(n=document.getElementById("customize-toggle"))==null||n.addEventListener("click",()=>{this.customizing?this.finishCustomize():this.startCustomize()})}moveStick(t,e,n){let i=e-t.centerX,a=n-t.centerY;const r=Math.hypot(i,a);r>t.limit&&(i=i/r*t.limit,a=a/r*t.limit),t.knob.style.transform=`translate(${i}px, ${a}px)`,t.axisX=ia(i/t.limit,-1,1),t.jump=a/t.limit<-.58,this.applyStick(t)}applyStick(t){const e=this.players[t.player];e.touch.axisX=t.axisX,e.touch.jump=t.jump,t.jump&&(e.pulse.jump=!0),(Math.abs(t.axisX)>.1||t.jump)&&this.vibrate(3)}beginDrag(t,e){t.preventDefault(),t.stopPropagation();const i=document.getElementById("touch-controls").getBoundingClientRect(),a=e.getBoundingClientRect();this.drag={el:e,pointerId:t.pointerId,offsetX:t.clientX-(a.left+a.width/2),offsetY:t.clientY-(a.top+a.height/2),rect:i},this.capturePointer(e,t.pointerId);const r=l=>{if(!this.drag||l.pointerId!==this.drag.pointerId)return;l.preventDefault();const c=this.drag,d=ia((l.clientX-c.offsetX)/c.rect.width*100,2,98),h=ia((c.rect.bottom-(l.clientY-c.offsetY))/c.rect.height*100,1,45);c.el.style.left=`${d}%`,c.el.style.bottom=`${h}%`;const u=c.el.dataset.control;u&&(this.layouts[this.layoutMode][u]={x:d,y:h})},o=l=>{var c;l.pointerId===((c=this.drag)==null?void 0:c.pointerId)&&(this.drag=null,window.removeEventListener("pointermove",r),window.removeEventListener("pointerup",o),window.removeEventListener("pointercancel",o),this.saveLayouts())};window.addEventListener("pointermove",r,{passive:!1}),window.addEventListener("pointerup",o),window.addEventListener("pointercancel",o)}startCustomize(){this.customizing=!0,document.body.classList.add("customizing"),document.body.classList.add("touch-on"),this.applyLayout(this.layoutMode),this.reset()}finishCustomize(){this.customizing&&(this.customizing=!1,document.body.classList.remove("customizing"),this.saveLayouts(),this.reset(),this.applyTouchPreference(),window.dispatchEvent(new CustomEvent("muktiverso:customize-done")))}vibrate(t){if(navigator.vibrate&&localStorage.getItem("muktiverso.haptics")!=="off")try{navigator.vibrate(t)}catch{}}}const ym=(s,t,e)=>Math.min(e,Math.max(t,s)),lr=()=>({axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1});class Mm{constructor(t,e,n={}){this.fighter=t,this.opponent=e,this.level=ym(n.level??.55,0,1),this.training=!!n.training,this.hold={axisX:0,guard:!1},this.pulse=lr(),this.thinkTimer=0,this.jumpTimer=1.2,this.attackCooldown=0,this.strafeDir=Math.random()<.5?1:-1}update(t,e){const n=this.fighter,i=this.opponent,a=lr();if(!n||!i||!n.alive||n.state==="ko"||n.state==="victory"||e!=null&&e.roundPhase&&e.roundPhase!=="fight")return a;if(this.thinkTimer-=t,this.jumpTimer-=t,this.attackCooldown=Math.max(0,this.attackCooldown-t),this.thinkTimer<=0){this.decide(e);const r=.34-this.level*.18;this.thinkTimer=r+Math.random()*(.24-this.level*.1)}return a.axisX=this.hold.axisX,a.guard=this.hold.guard,a.jump=this.pulse.jump,a.light=this.pulse.light,a.heavy=this.pulse.heavy,a.special=this.pulse.special,this.pulse=lr(),a}decide(t){const e=this.fighter,n=this.opponent,i=n.position.x-e.position.x,a=Math.abs(i),r=i>=0?1:-1,o=this.training?.2:this.level;this.hold.axisX=0,this.hold.guard=!1;const l=this.findIncomingProjectile(t),c=n.state==="attack"&&a<2.8;if(l||c){const u=this.training?.4:.18+o*.58;if(Math.random()<u){this.hold.guard=!0;return}if(l&&Math.random()<.4+o*.2){this.pulse.jump=!0,this.hold.axisX=r;return}}if(this.training){a>2.3?this.hold.axisX=r:Math.random()<.2&&(Math.random()<.55?this.pulse.light=!0:this.hold.guard=!0);return}if(a>3.6&&e.meterReady&&e.data.specialType==="projectile"&&Math.random()<.3+o*.3){this.pulse.special=!0;return}if(a>2.05){this.hold.axisX=r,this.jumpTimer<=0&&Math.random()<.07+o*.08&&a>3.2&&(this.pulse.jump=!0,this.hold.axisX=r,this.jumpTimer=1.6+Math.random()*1.8);return}if(a<.68&&Math.random()<.35){this.hold.axisX=-r;return}if(this.attackCooldown>0){this.hold.axisX=Math.random()<.55?this.strafeDir*.4:0;return}const d=Math.random(),h=.42+o*.4;d<h*.55?(this.pulse.light=!0,this.attackCooldown=.18):d<h*.82?(this.pulse.heavy=!0,this.attackCooldown=.4):d<h&&e.meterReady?(this.pulse.special=!0,this.attackCooldown=.55):d<h+.12?this.hold.guard=!0:d<h+.24?this.hold.axisX=-r:this.hold.axisX=r*.4}findIncomingProjectile(t){var n;if(!((n=t==null?void 0:t.projectiles)!=null&&n.length))return null;const e=this.fighter;for(const i of t.projectiles){if(!i||i.dead||i.owner===e)continue;const a=(i.position.x-e.position.x)*i.direction<0,r=Math.abs(i.position.x-e.position.x);if(a&&r<4.2&&i.position.y<2.2)return i}return null}}const kl="muktiverso.sound";class Sm{constructor(){this.enabled=localStorage.getItem(kl)!=="off",this.ctx=null,this.master=null,this.noiseBuffer=null,this.lastPlayed=new Map}ensure(){if(!this.enabled)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return this.enabled=!1,null;try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination),this.noiseBuffer=this.makeNoise()}catch{return this.enabled=!1,null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}makeNoise(){const t=this.ctx,e=Math.floor(t.sampleRate*1.2),n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let a=0;a<e;a++)i[a]=Math.random()*2-1;return n}setEnabled(t){var e;this.enabled=!!t,localStorage.setItem(kl,this.enabled?"on":"off"),!this.enabled&&this.ctx?(e=this.master)==null||e.gain.setTargetAtTime(0,this.ctx.currentTime,.02):this.enabled&&(this.ensure(),this.ctx&&this.master&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(.5,this.ctx.currentTime,.02)))}toggle(){return this.setEnabled(!this.enabled),this.enabled&&this.play("ui"),this.enabled}play(t,e={}){if(!this.enabled)return;const n=this.ensure();if(!n)return;const i=n.currentTime,a=this.lastPlayed.get(t)||0,r=e.minGap??.03;if(i-a<r)return;this.lastPlayed.set(t,i);const o=e.volume??1;switch(t){case"ui":this.tone({freq:620,endFreq:800,type:"square",dur:.055,gain:.05*o});break;case"hover":this.tone({freq:420,endFreq:520,type:"sine",dur:.04,gain:.025*o});break;case"select":this.tone({freq:330,endFreq:520,type:"triangle",dur:.12,gain:.08*o}),this.tone({freq:660,endFreq:880,type:"sine",dur:.14,gain:.05*o,delay:.06});break;case"back":this.tone({freq:420,endFreq:220,type:"triangle",dur:.13,gain:.06*o});break;case"jump":this.tone({freq:240,endFreq:540,type:"sine",dur:.12,gain:.05*o});break;case"land":this.noise({dur:.09,gain:.08*o,filter:"lowpass",freq:420});break;case"whooshLight":this.noise({dur:.1,gain:.1*o,filter:"bandpass",freq:1500,endFreq:3400,q:1.1});break;case"whooshHeavy":this.noise({dur:.19,gain:.14*o,filter:"bandpass",freq:700,endFreq:1900,q:.9}),this.tone({freq:120,endFreq:70,type:"sine",dur:.16,gain:.06*o});break;case"whooshSpecial":this.noise({dur:.28,gain:.13*o,filter:"bandpass",freq:500,endFreq:4200,q:1.4}),this.tone({freq:180,endFreq:720,type:"sawtooth",dur:.3,gain:.045*o});break;case"hitLight":this.tone({freq:160,endFreq:95,type:"sine",dur:.1,gain:.16*o}),this.noise({dur:.07,gain:.13*o,filter:"bandpass",freq:1900,q:.7});break;case"hitHeavy":this.tone({freq:120,endFreq:48,type:"sine",dur:.24,gain:.26*o}),this.noise({dur:.14,gain:.2*o,filter:"lowpass",freq:900});break;case"hitSpecial":this.tone({freq:90,endFreq:38,type:"sine",dur:.5,gain:.3*o}),this.noise({dur:.3,gain:.2*o,filter:"lowpass",freq:1400}),this.tone({freq:700,endFreq:180,type:"sawtooth",dur:.28,gain:.06*o});break;case"guard":this.tone({freq:320,endFreq:260,type:"triangle",dur:.09,gain:.11*o}),this.noise({dur:.06,gain:.1*o,filter:"highpass",freq:2600});break;case"guardBreak":this.tone({freq:440,endFreq:90,type:"sawtooth",dur:.36,gain:.15*o}),this.noise({dur:.3,gain:.2*o,filter:"bandpass",freq:1200,endFreq:400,q:.6});break;case"deny":this.tone({freq:210,endFreq:165,type:"square",dur:.09,gain:.07*o}),this.tone({freq:150,endFreq:120,type:"square",dur:.1,gain:.06*o,delay:.09});break;case"projectile":this.tone({freq:420,endFreq:1200,type:"sawtooth",dur:.22,gain:.07*o}),this.noise({dur:.18,gain:.08*o,filter:"bandpass",freq:2200,endFreq:800,q:1.6});break;case"clash":this.tone({freq:900,endFreq:240,type:"square",dur:.18,gain:.12*o}),this.noise({dur:.14,gain:.15*o,filter:"highpass",freq:1800});break;case"round":this.tone({freq:196,endFreq:196,type:"triangle",dur:.5,gain:.11*o}),this.tone({freq:392,endFreq:392,type:"sine",dur:.7,gain:.06*o,delay:.04}),this.noise({dur:.35,gain:.05*o,filter:"lowpass",freq:500});break;case"fight":this.tone({freq:110,endFreq:82,type:"sawtooth",dur:.45,gain:.14*o}),this.tone({freq:330,endFreq:440,type:"square",dur:.22,gain:.08*o}),this.noise({dur:.22,gain:.12*o,filter:"lowpass",freq:1600});break;case"ko":this.tone({freq:170,endFreq:34,type:"sawtooth",dur:.85,gain:.24*o}),this.tone({freq:85,endFreq:28,type:"sine",dur:1.1,gain:.22*o}),this.noise({dur:.7,gain:.18*o,filter:"lowpass",freq:700});break;case"victory":{[392,523,659,784].forEach((c,d)=>{this.tone({freq:c,endFreq:c,type:"triangle",dur:.28,gain:.07*o,delay:d*.12})});break}case"defeat":this.tone({freq:240,endFreq:196,type:"triangle",dur:.5,gain:.08*o}),this.tone({freq:196,endFreq:130,type:"sine",dur:.7,gain:.08*o,delay:.3});break}}tone({freq:t,endFreq:e,type:n="sine",dur:i=.15,gain:a=.1,delay:r=0,attack:o=.006}){const l=this.ctx;if(!l||!this.master)return;const c=l.currentTime+r,d=l.createOscillator(),h=l.createGain();d.type=n,d.frequency.setValueAtTime(Math.max(20,t),c),e&&e!==t&&d.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+i),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),c+o),h.gain.exponentialRampToValueAtTime(1e-4,c+i),d.connect(h),h.connect(this.master),d.start(c),d.stop(c+i+.03),d.onended=()=>{d.disconnect(),h.disconnect()}}noise({dur:t=.12,gain:e=.1,filter:n="lowpass",freq:i=1e3,endFreq:a=null,q:r=1,delay:o=0}){const l=this.ctx;if(!l||!this.master||!this.noiseBuffer)return;const c=l.currentTime+o,d=l.createBufferSource();d.buffer=this.noiseBuffer;const h=l.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(Math.max(40,i),c),a&&h.frequency.exponentialRampToValueAtTime(Math.max(40,a),c+t),h.Q.value=r;const u=l.createGain();u.gain.setValueAtTime(Math.max(2e-4,e),c),u.gain.exponentialRampToValueAtTime(1e-4,c+t),d.connect(h),h.connect(u),u.connect(this.master),d.start(c),d.stop(c+t+.02),d.onended=()=>{d.disconnect(),h.disconnect(),u.disconnect()}}}const et=(s,t=document)=>t.querySelector(s),Qe=(s,t=document)=>[...t.querySelectorAll(s)],Bi=(s,t,e)=>Math.min(e,Math.max(t,s)),sa=s=>`#${s.toString(16).padStart(6,"0")}`,Em=(s,t)=>{const e=s>>16&255,n=s>>8&255,i=s&255;return`rgba(${e}, ${n}, ${i}, ${t})`},ri=s=>String(s).padStart(2,"0"),wm=s=>{const t=[...s];for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},Tm=s=>{if(!Number.isFinite(s))return"∞";const t=Math.max(0,Math.round(s));return`${ri(Math.floor(t/60))}:${ri(t%60)}`},fs=Object.freeze({axisX:0,jump:!1,light:!1,heavy:!1,special:!1,guard:!1}),Bl={arcade:"ARCADE",versus:"LOCAL VERSUS",training:"TRAINING"},zl=s=>Bi(s,-6.68,6.68);class Am{constructor(){this.canvas=et("#game-canvas");try{this.renderer=new Vp({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(t){this.showFatal(t);return}this.renderer.outputColorSpace=me,this.renderer.toneMapping=Vl,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=cr,this.scene=new Hh,this.scene.background=new Ot(329485),this.camera=new ze(42,16/9,.1,120),this.camera.position.set(1.4,2.1,6.4),this.camLook=new U(.8,1.15,0),this.camera.lookAt(this.camLook),this.cameraMode="showcase",this._desiredPos=new U,this._desiredLook=new U,this._shakeOffset=new U,this._lookFinal=new U,this.audio=new Sm,this.input=new bm,this.effects=new _m(this.scene),this.settings={sound:localStorage.getItem("muktiverso.sound")!=="off",haptics:localStorage.getItem("muktiverso.haptics")!=="off",quality:localStorage.getItem("muktiverso.quality")||"auto",touch:localStorage.getItem("muktiverso.touch.v2")||"auto"},this.audio.enabled=this.settings.sound,this.mode="arcade",this.phase="loading",this.picks=["kai","raven"],this.activePicker=0,this.selectedArena=fn[0].id,this.arcade={order:[],index:0,playerId:null},this.arena=null,this.arenaId=null,this.showcaseModels=[],this.showcaseKey=null,this.showcaseCenter={x:0,z:0},this.fighters=[],this.projectiles=[],this.aiControllers=[null,null],this.trainAI=!0,this.round=1,this.roundWins=[0,0],this.roundPhase="idle",this.roundTime=60,this.matchTime=0,this.phaseTimer=0,this.hitStop=0,this.paused=!1,this.ghostHealth=[1,1],this.shakeMag=0,this.announceTimer=null,this.flashTimer=null,this.resultHandlers=null,this.customizeReturn=null,this.lastTime=performance.now()/1e3,this.elapsed=0,this.frameCount=0,this.dom={hud:et("#hud"),announcement:et("#announcement"),annKicker:et("#ann-kicker"),annMain:et("#ann-main"),annSub:et("#ann-sub"),timer:et("#timer"),roundCaption:et("#round-caption"),flash:et("#screen-fx"),results:et("#results-screen"),pause:et("#pause-screen"),settings:et("#settings-screen"),howto:et("#howto-screen"),trainingChip:et("#training-chip"),dummyLabel:et("#dummy-mode-label"),pauseTip:et(".pause-tip")},this.bindUI(),this.buildFighterGrid(),this.buildArenaGrid(),this.syncSettingsUI(),this.applyQuality(),this.onResize(),this.mountArena("neon"),this.setupShowcase([this.picks[0]],"title"),document.body.classList.add("menu-state"),document.body.classList.remove("in-fight"),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),120)),window.addEventListener("visibilitychange",()=>{document.hidden&&this.phase==="fight"&&!this.paused&&this.pause()}),window.addEventListener("blur",()=>{this.phase==="fight"&&!this.paused&&this.pause()}),window.addEventListener("muktiverso:customize-done",()=>this.onCustomizeDone()),window.addEventListener("error",t=>{console.error("[MUKTIVERSO]",t.error||t.message)}),window.__MUKTIVERSO__=this,this.lastTime=performance.now()/1e3,this.frame=this.frame.bind(this),requestAnimationFrame(this.frame),setTimeout(()=>this.finishLoading(),850)}showFatal(t){console.error(t);const e=et(".loader-copy"),n=et("#loading-screen");e&&(e.textContent="WEBGL COULD NOT START · TRY A DIFFERENT BROWSER"),n&&n.classList.add("is-active")}finishLoading(){this.renderer&&(this.phase="title",this.activateScreen("title-screen"),window.__MUKTI_READY__=!0)}bindUI(){var t,e,n,i,a,r,o,l,c,d,h,u,p,x,_,m,f,E,M;Qe(".menu-btn[data-mode]").forEach(S=>{S.addEventListener("click",()=>this.startMode(S.dataset.mode))}),Qe("[data-open]").forEach(S=>{S.addEventListener("click",()=>{this.audio.ensure(),this.audio.play("ui"),this.openOverlay(S.dataset.open==="howto"?"howto-screen":"settings-screen")})}),(t=et("#select-screen [data-back]"))==null||t.addEventListener("click",()=>this.backFromSelect()),(e=et("#arena-screen [data-back]"))==null||e.addEventListener("click",()=>this.backFromArena()),document.addEventListener("pointerover",S=>{var R,w;(w=(R=S.target).closest)!=null&&w.call(R,"button")&&this.audio.play("hover")}),document.addEventListener("pointerdown",()=>this.audio.ensure(),{passive:!0}),(n=et("#title-sound"))==null||n.addEventListener("click",()=>this.setSound(!this.settings.sound)),(i=et("#set-sound"))==null||i.addEventListener("click",()=>this.setSound(!this.settings.sound)),(a=et("#set-haptics"))==null||a.addEventListener("click",()=>this.setHaptics(!this.settings.haptics)),Qe("#set-quality button").forEach(S=>{S.addEventListener("click",()=>{this.settings.quality=S.dataset.q,localStorage.setItem("muktiverso.quality",this.settings.quality),this.audio.play("ui"),this.applyQuality(),this.syncSettingsUI()})}),Qe("#set-touch button").forEach(S=>{S.addEventListener("click",()=>{this.settings.touch=S.dataset.t,this.input.setTouchPreference(this.settings.touch),this.audio.play("ui"),this.syncSettingsUI()})}),Qe("[data-close-settings]").forEach(S=>{S.addEventListener("click",()=>{this.audio.play("back"),this.closeOverlay("settings-screen")})}),Qe("[data-close-howto]").forEach(S=>{S.addEventListener("click",()=>{this.audio.play("back"),this.closeOverlay("howto-screen")})}),(r=et("#settings-customize"))==null||r.addEventListener("click",()=>{this.audio.play("ui"),this.closeOverlay("settings-screen"),this.customizeReturn="settings",this.input.startCustomize()}),(o=et("#reset-controls"))==null||o.addEventListener("click",()=>{this.input.resetLayouts(),this.audio.play("select")}),(l=et("#select-continue"))==null||l.addEventListener("click",()=>this.confirmSelection()),(c=et("#arena-random"))==null||c.addEventListener("click",()=>{const S=fn[Math.floor(Math.random()*fn.length)];this.selectArena(S.id)}),(d=et("#arena-fight"))==null||d.addEventListener("click",()=>{this.audio.play("select"),this.startMatch()}),(h=et("#pause-trigger"))==null||h.addEventListener("click",()=>this.pause()),(u=et("#resume-btn"))==null||u.addEventListener("click",()=>this.resume()),(p=et("#rematch-btn"))==null||p.addEventListener("click",()=>{this.closeOverlay("pause-screen"),this.paused=!1,this.startMatch()}),(x=et("#controls-btn"))==null||x.addEventListener("click",()=>{this.audio.play("ui"),this.closeOverlay("pause-screen"),this.customizeReturn="pause",this.input.startCustomize()}),(_=et("#quit-btn"))==null||_.addEventListener("click",()=>{this.audio.play("back"),this.goTitle()}),(m=et("#result-primary"))==null||m.addEventListener("click",()=>{var S,R;return(R=(S=this.resultHandlers)==null?void 0:S.primary)==null?void 0:R.call(S)}),(f=et("#result-secondary"))==null||f.addEventListener("click",()=>{var S,R;return(R=(S=this.resultHandlers)==null?void 0:S.secondary)==null?void 0:R.call(S)}),(E=et("#result-menu"))==null||E.addEventListener("click",()=>{var S,R;return(R=(S=this.resultHandlers)==null?void 0:S.menu)==null?void 0:R.call(S)}),(M=this.dom.trainingChip)==null||M.addEventListener("pointerdown",S=>{S.preventDefault(),S.stopPropagation(),!(this.mode!=="training"||this.phase!=="fight")&&(this.trainAI=!this.trainAI,this.audio.play("ui"),this.dom.dummyLabel&&(this.dom.dummyLabel.textContent=this.trainAI?"AI ACTIVE":"AI OFF"),this.trainAI&&this.vibrate(10))}),this.dom.trainingChip&&(this.dom.trainingChip.style.pointerEvents="auto",this.dom.trainingChip.style.cursor="pointer"),document.addEventListener("keydown",S=>{var R;(S.code==="Escape"||S.code==="KeyP")&&(this.phase==="fight"?(S.preventDefault(),this.paused?this.resume():this.pause()):S.code==="Escape"&&(this.closeOverlay("settings-screen"),this.closeOverlay("howto-screen"),this.closeOverlay("pause-screen"))),S.code==="Enter"&&this.phase==="select"&&((R=et("#select-continue"))!=null&&R.disabled||this.confirmSelection())})}setSound(t){this.settings.sound=!!t,this.audio.setEnabled(this.settings.sound),this.syncSettingsUI(),this.settings.sound&&this.audio.play("select")}setHaptics(t){this.settings.haptics=!!t,localStorage.setItem("muktiverso.haptics",this.settings.haptics?"on":"off"),this.syncSettingsUI(),this.settings.haptics&&this.vibrate(14),this.audio.play("ui")}syncSettingsUI(){var e,n,i;(e=et("#set-sound"))==null||e.classList.toggle("on",this.settings.sound),(n=et("#set-haptics"))==null||n.classList.toggle("on",this.settings.haptics),(i=et("#title-sound"))==null||i.classList.toggle("off",!this.settings.sound);const t=et("#sound-label");t&&(t.textContent=this.settings.sound?"SOUND ON":"SOUND OFF"),Qe("#set-quality button").forEach(a=>{a.classList.toggle("active",a.dataset.q===this.settings.quality)}),Qe("#set-touch button").forEach(a=>{a.classList.toggle("active",a.dataset.t===this.settings.touch)})}applyQuality(){const t=this.settings.quality,e=window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,n=t==="auto"?e||window.innerWidth<980?"medium":"high":t;this.effectiveQuality=n;const i=n==="low"?1:n==="medium"?1.5:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),this.renderer.shadowMap.enabled=n!=="low",this.renderer.shadowMap.type=cr,this.onResize()}onResize(){if(!this.renderer)return;const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%"}vibrate(t){if(this.settings.haptics&&navigator.vibrate)try{navigator.vibrate(t)}catch{}}buildFighterGrid(){const t=et("#fighter-grid");t&&(t.innerHTML="",cn.forEach((e,n)=>{const i=document.createElement("button");i.type="button",i.className="fighter-card",i.dataset.id=e.id,i.setAttribute("role","listitem"),i.style.setProperty("--card-accent",sa(e.palette.primary)),i.style.setProperty("--card-glow",Em(e.palette.aura,.4));const a=[0,1,2,3,4].map(r=>`<i class="${r<Math.round(e.stats.power/2)?"hi":""}"></i>`).join("");i.innerHTML=`
        <div class="card-top">
          <span class="card-index">${ri(n+1)}</span>
          <span class="card-emblem">${e.emblem}</span>
        </div>
        <div class="card-name">${e.name}</div>
        <div class="card-title">${e.title}</div>
        <span class="card-style">${e.style}</span>
        <div class="card-stats">${a}</div>
      `,i.addEventListener("click",()=>this.selectFighter(e.id)),t.appendChild(i)}))}buildArenaGrid(){const t=et("#arena-grid");t&&(t.innerHTML="",fn.forEach((e,n)=>{const i=document.createElement("button");i.type="button",i.className="arena-card",i.dataset.id=e.id,i.style.setProperty("--sky",e.colors.sky),i.style.setProperty("--sun",e.colors.sun),i.style.setProperty("--arena-accent",e.colors.accent),i.innerHTML=`
        <span class="arena-sky"></span>
        <span class="arena-scenery">
          <span class="sun"></span>
          <span class="horizon"></span>
          <span class="silhouette a"></span>
          <span class="silhouette b"></span>
          <span class="silhouette c"></span>
          <span class="silhouette d"></span>
        </span>
        <span class="arena-index">${ri(n+1)}</span>
        <span class="arena-info">
          <span class="arena-tag">${e.tagline}</span>
          <h3>${e.name}</h3>
          <span class="arena-loc">${e.location}</span>
        </span>
      `,i.addEventListener("click",()=>this.selectArena(e.id)),t.appendChild(i)}))}updateFighterDetail(t){const e=cn.findIndex(i=>i.id===t.id);et("#detail-watermark").textContent=ri(e+1),et("#detail-role").textContent=t.role,et("#detail-number").textContent=`${ri(e+1)} / ${ri(cn.length)}`,et("#detail-name").textContent=t.name,et("#detail-title").textContent=t.title,et("#detail-bio").textContent=t.bio,et("#detail-style").textContent=t.style,et("#detail-special").textContent=t.moves.special.spell||t.moves.special.label,et("#detail-ability").textContent=t.ability;const n={power:"POWER",speed:"SPEED",defense:"DEF",health:"HEALTH",jump:"JUMP"};et("#detail-stats").innerHTML=Object.entries(n).map(([i,a])=>{const r=t.stats[i]||0,o=Array.from({length:10},(l,c)=>`<i class="${c<r?"on":""}"></i>`).join("");return`<div class="stat-item"><span>${a}</span><div class="stat-track">${o}</div></div>`}).join("")}renderPicks(){var o,l;const t=((o=je[this.picks[0]])==null?void 0:o.name)||"—",e=((l=je[this.picks[1]])==null?void 0:l.name)||"—",n=this.mode==="versus";et("#pick-p1-name").textContent=t,et("#pick-p2-name").textContent=this.activePicker===1?e:n&&this.activePicker===1?"SELECTING…":"—",et("#pick-p1").classList.toggle("active",this.activePicker===0),et("#pick-p2").classList.toggle("active",this.activePicker===1);const i=et("#select-hint");i&&(i.textContent=this.activePicker===0?n?"Player 1 — choose your fighter":"Pick your fighter":"Player 2 — choose your fighter");const a=et("#select-mode-badge");a&&(a.textContent=Bl[this.mode]||"ARCADE");const r=et("#select-continue");r&&(r.innerHTML=n&&this.activePicker===0?"LOCK P1 →":"CONFIRM →")}highlightSelectedCard(t){Qe("#fighter-grid .fighter-card").forEach(e=>{e.classList.toggle("selected",e.dataset.id===t)})}startMode(t){this.audio.ensure(),this.audio.play("select"),this.mode=t,t==="arcade"&&(this.arcade={order:[],index:0,playerId:null}),this.openSelect(t)}openSelect(t=this.mode,e={}){var n;this.mode=t,this.phase="select",this.paused=!1,this.activePicker=0,!e.preserve&&t==="arcade"&&(this.arcade={order:[],index:0,playerId:null}),e.preserve||(this.picks[1]=((n=cn.find(i=>i.id!==this.picks[0]))==null?void 0:n.id)||"raven"),this.activateScreen("select-screen"),this.closeAllOverlays(),this.dom.hud.classList.remove("is-active"),this.dom.trainingChip.classList.remove("show"),document.body.classList.add("menu-state"),document.body.classList.remove("in-fight"),this.input.setLayoutMode("solo",!1),this.highlightSelectedCard(this.picks[this.activePicker]),this.updateFighterDetail(je[this.picks[this.activePicker]]),this.renderPicks(),et("#select-continue").disabled=!1,this.setupShowcase([this.picks[this.activePicker]],"select")}selectFighter(t){const e=je[t];if(!e)return;this.picks[this.activePicker]=t,this.highlightSelectedCard(t),this.updateFighterDetail(e),this.renderPicks();const n=et("#select-continue");n&&(n.disabled=!1),this.audio.play("select"),this.setupShowcase([t],"select")}confirmSelection(){if(this.mode==="versus"&&this.activePicker===0){this.activePicker=1,this.highlightSelectedCard(this.picks[1]),this.updateFighterDetail(je[this.picks[1]]),this.renderPicks(),this.audio.play("select"),this.setupShowcase([this.picks[1]],"select");return}this.finalizeSelection()}finalizeSelection(){if(this.mode==="arcade")(!this.arcade.order.length||this.arcade.playerId!==this.picks[0])&&(this.arcade.playerId=this.picks[0],this.arcade.order=wm(cn.filter(t=>t.id!==this.picks[0]).map(t=>t.id)),this.arcade.index=0),this.picks[1]=this.arcade.order[this.arcade.index];else if(this.mode==="training"){const t=cn.filter(e=>e.id!==this.picks[0]);this.picks[1]=t[Math.floor(Math.random()*t.length)].id}else this.picks[1]===this.picks[0]&&(this.picks[1]=this.picks[0]);this.audio.play("select"),this.openArenaSelect()}backFromSelect(){if(this.mode==="versus"&&this.activePicker===1){this.activePicker=0,this.highlightSelectedCard(this.picks[0]),this.updateFighterDetail(je[this.picks[0]]),this.renderPicks(),this.setupShowcase([this.picks[0]],"select"),this.audio.play("back");return}this.audio.play("back"),this.goTitle()}openArenaSelect(){this.phase="arena",this.paused=!1,this.activateScreen("arena-screen"),this.closeAllOverlays(),this.dom.hud.classList.remove("is-active"),this.dom.trainingChip.classList.remove("show"),document.body.classList.add("menu-state"),document.body.classList.remove("in-fight"),this.input.setLayoutMode("solo",!1),et("#arena-mode-badge").textContent=Bl[this.mode]||"ARCADE",this.updateArenaDetail(),this.showArenaPreview()}backFromArena(){this.audio.play("back"),this.openSelect(this.mode,{preserve:!0})}selectArena(t){or[t]&&(this.selectedArena=t,this.audio.play("select"),this.updateArenaDetail(),this.showArenaPreview())}updateArenaDetail(){const t=or[this.selectedArena]||fn[0];et("#arena-tag").textContent=t.tagline,et("#arena-name").textContent=t.name,et("#arena-desc").textContent=t.desc,et("#arena-time").textContent=t.time,et("#arena-crowd").textContent=t.crowd,et("#arena-hazard").textContent=t.hazard,Qe("#arena-grid .arena-card").forEach(i=>{i.classList.toggle("selected",i.dataset.id===t.id)});const e=je[this.picks[0]],n=je[this.picks[1]];et("#versus-preview").innerHTML=`
      <span class="vs-name">${(e==null?void 0:e.name)||"—"}</span>
      <span class="vs-mark">VS</span>
      <span class="vs-name">${(n==null?void 0:n.name)||"—"}</span>
    `}activateScreen(t){Qe(".screen").forEach(e=>{e.classList.toggle("is-active",e.id===t&&!e.classList.contains("overlay-screen"))})}openOverlay(t){const e=document.getElementById(t);e&&e.classList.add("is-active")}closeOverlay(t){var e;(e=document.getElementById(t))==null||e.classList.remove("is-active")}closeAllOverlays(){Qe(".overlay-screen").forEach(t=>t.classList.remove("is-active"))}goTitle(){this.phase="title",this.paused=!1,this.clearFight(),this.clearShowcase(),this.closeAllOverlays(),this.dom.hud.classList.remove("is-active"),this.dom.trainingChip.classList.remove("show"),this.dom.timer.classList.remove("warning"),document.body.classList.add("menu-state"),document.body.classList.remove("in-fight"),this.input.setLayoutMode("solo",!1),this.roundPhase="idle",this.roundWins=[0,0],this.cameraMode="showcase",this.activateScreen("title-screen"),this.mountArena("neon"),this.setupShowcase([this.picks[0]||"kai"],"title")}mountArena(t){const e=or[t]||fn[0];this.arenaId===e.id&&this.arena||(this.disposeArena(),this.arena=new am(this.scene,e,this.effectiveQuality==="low"?"low":"high"),this.arenaId=e.id,this.scene.background=new Ot(e.theme.sky))}disposeArena(){this.arena&&(this.arena.dispose(),this.arena=null,this.arenaId=null)}clearShowcase(){for(const t of this.showcaseModels)t.model.dispose();this.showcaseModels=[],this.showcaseKey=null}setupShowcase(t,e="select"){const n=t.map(r=>je[r]).filter(Boolean);if(!n.length)return;const i=`${e}:${n.map(r=>r.id).join(",")}`;if(this.showcaseKey===i)return;this.clearShowcase(),this.mountArena("neon"),this.showcaseCenter={x:e==="title"?2:.45,z:-.35};const a=2.15;n.forEach((r,o)=>{const l=new ha(r),c=n.length>1?o===0?-a:a:0;l.root.position.set(this.showcaseCenter.x+c,0,this.showcaseCenter.z),n.length>1?l.face(o===0?1:-1):l.root.rotation.y=e==="title"?-.24:-.16,this.scene.add(l.root),this.showcaseModels.push({model:l,phase:Math.random()*Math.PI*2})}),this.showcaseKey=i,this.cameraMode="showcase"}showArenaPreview(){const t=je[this.picks[0]],e=je[this.picks[1]],n=`arena:${this.selectedArena}:${t==null?void 0:t.id}:${e==null?void 0:e.id}`;if(this.showcaseKey===n)return;this.clearShowcase(),this.mountArena(this.selectedArena);const i=new ha(t||cn[0]);i.root.position.set(-2.15,0,-.2),i.face(1),this.scene.add(i.root);const a=new ha(e||cn[1]);a.root.position.set(2.15,0,-.2),a.face(-1),this.scene.add(a.root),this.showcaseModels.push({model:i,phase:0},{model:a,phase:Math.PI}),this.showcaseKey=n,this.cameraMode="stage"}updateShowcase(t){for(const e of this.showcaseModels)e.model.update(t,{state:"idle",stateTime:this.elapsed+e.phase,move:null,speed:0,vy:0,grounded:!0})}startMatch(){if(!this.renderer)return;this.audio.ensure(),this.audio.play("select"),this.clearFight(),this.clearShowcase(),this.closeAllOverlays(),this.mountArena(this.selectedArena);const t=je[this.picks[0]]||cn[0],e=je[this.picks[1]]||cn[1],n=this.mode==="training",i=this.mode==="versus";if(this.fighters=[new Nl(this.scene,t,{side:"left",index:0,training:n}),new Nl(this.scene,e,{side:"right",index:1,isAI:!i,training:n})],this.fighters[0].resetMatch(-3.15,1),this.fighters[1].resetMatch(3.15,-1),this.roundWins=[0,0],this.ghostHealth=[1,1],this.hitStop=0,this.shakeMag=0,this.matchTime=0,this.trainAI=!0,this.projectiles=[],this.aiControllers=[null,null],!i){const a=n?.2:Bi(.42+this.arcade.index*.12,.42,.95);this.aiControllers[1]=new Mm(this.fighters[1],this.fighters[0],{level:a,training:n})}this.phase="fight",this.paused=!1,this.cameraMode="fight",this.activateScreen(null),this.dom.hud.classList.add("is-active"),document.body.classList.remove("menu-state"),document.body.classList.add("in-fight"),this.input.setLayoutMode(i?"local":"solo",i),this.input.reset(),this.prepareHud(),this.startRound(1)}prepareHud(){const t=this.mode==="training",e=(n,i)=>{const r=this.fighters[n].data;et(`#${i}-name`).textContent=r.name,et(`#${i}-style`).textContent=r.style;const o=et(`#${i}-portrait`);if(o){o.style.setProperty("--portrait-a",sa(r.palette.primary)),o.style.setProperty("--portrait-b",sa(r.palette.primaryDark));const l=o.querySelector("span");l&&(l.textContent=r.short)}};e(0,"p1"),e(1,"p2"),this.dom.trainingChip.classList.toggle("show",t),this.dom.dummyLabel&&(this.dom.dummyLabel.textContent="AI ACTIVE"),this.updatePips()}startRound(t){if(!this.fighters.length)return;const e=this.mode==="training";this.round=t,this.phase="fight",this.roundPhase="intro",this.phaseTimer=0,this.hitStop=0,this.roundTime=e?1/0:60,this.paused=!1,this.cameraMode="fight",this.clearProjectiles(),this.effects.clear(),this.ghostHealth=[1,1],this.fighters.forEach((n,i)=>{n.resetForRound(i===0?-3.15:3.15,i===0?1:-1,e?100:25),n.roundsWon=this.roundWins[i]}),this.dom.hud.classList.add("is-active"),document.body.classList.remove("menu-state"),document.body.classList.add("in-fight"),this.input.setLayoutMode(this.mode==="versus"?"local":"solo",this.mode==="versus"),this.input.reset(),this.dom.timer.classList.remove("warning"),this.dom.roundCaption.textContent=e?"TRAINING":`ROUND ${t}`,this.updatePips(),this.updateHud(!0),this.showAnnouncement(e?"TRAINING":`ROUND ${t}`,e?"BEGIN":"GET READY",e?"TAP THE BOTTOM BADGE TO TOGGLE THE DUMMY":"",1),this.audio.play("round")}clearProjectiles(){for(const t of this.projectiles)t.destroy(!1);this.projectiles=[]}clearFight(){var t;this.clearProjectiles();for(const e of this.fighters)e.dispose();this.fighters=[],this.aiControllers=[null,null],this.effects.clear(),this.roundPhase="idle",this.hitStop=0,this.shakeMag=0,(t=this.dom.timer)==null||t.classList.remove("warning")}updatePips(){["p1","p2"].forEach((t,e)=>{const n=et(`#${t}-rounds`);n&&[...n.children].forEach((i,a)=>{i.classList.toggle("won",a<this.roundWins[e])})})}showAnnouncement(t,e,n,i=1){this.dom.announcement&&(this.dom.annKicker.textContent=t||"",this.dom.annMain.textContent=e||"",this.dom.annSub.textContent=n||"",this.dom.announcement.classList.add("show"),this.announceTimer&&clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{this.dom.announcement.classList.remove("show")},Math.max(180,i*1e3)))}updateFight(t){if(this.roundPhase==="intro"){this.phaseTimer+=t,this.updateFighters(t,!1),this.phaseTimer>=1&&(this.roundPhase="fight",this.phaseTimer=0,this.fighters.forEach(e=>e.beginRound()),this.showAnnouncement(this.mode==="training"?"TRAINING":`ROUND ${this.round}`,"FIGHT","",.65),this.audio.play("fight")),this.updateHud();return}if(this.roundPhase==="fight"){this.matchTime+=t,this.mode!=="training"&&(this.roundTime=Math.max(0,this.roundTime-t)),this.hitStop>0?this.hitStop-=t:(this.updateFighters(t,!0),this.updateProjectiles(t)),this.checkRoundEnd(),this.updateHud();return}this.roundPhase==="end"&&(this.phaseTimer+=t,this.updateFighters(t,!1),this.updateHud(),this.phaseTimer>=2.05&&this.resolveRoundEnd())}updateFighters(t,e){var a;if(this.fighters.length<2)return;let n=fs,i=fs;if(e&&(n=this.input.getInput(0),this.mode==="versus"?i=this.input.getInput(1):(this.mode!=="training"||this.trainAI)&&(i=((a=this.aiControllers[1])==null?void 0:a.update(t,this))||fs)),this.fighters[0].update(t,this.fighters[1],n,this,e),this.fighters[1].update(t,this.fighters[0],i,this,e),this.mode==="training")for(const r of this.fighters)r.updateTraining(t);this.resolveOverlap()}resolveOverlap(){const[t,e]=this.fighters;if(!t||!e||Math.abs(t.position.y-e.position.y)>1.45)return;const n=.84,i=e.position.x-t.position.x;if(Math.abs(i)>=n)return;const a=i===0?t.facing>=0?1:-1:Math.sign(i),r=(n-Math.abs(i))/2;t.position.x=zl(t.position.x-a*r),e.position.x=zl(e.position.x+a*r),t.model.root.position.x=t.position.x,e.model.root.position.x=e.position.x}checkRoundEnd(){this.mode!=="training"&&(this.fighters.length<2||(this.fighters.some(t=>t.health<=0)?this.finishRound("KO"):this.roundTime<=0&&this.finishRound("TIME")))}finishRound(t){if(this.roundPhase!=="fight")return;const[e,n]=this.fighters;if(!e||!n)return;let i=null;if(e.health<=0&&n.health<=0)i=null;else if(e.health<=0)i=1;else if(n.health<=0)i=0;else{const r=e.health/e.maxHealth,o=n.health/n.maxHealth;i=Math.abs(r-o)<1e-4?null:r>o?0:1}if(this.roundPhase="end",this.phaseTimer=0,this.hitStop=0,this.roundTime=t==="TIME"?0:this.roundTime,this.clearProjectiles(),i===null)e.state="idle",n.state="idle";else{const r=this.fighters[i],o=this.fighters[1-i];r.winPose(),o.knockOut(this),t==="KO"&&(o.health=0),this.roundWins[i]+=1,this.fighters.forEach((l,c)=>{l.roundsWon=this.roundWins[c]})}this.updatePips(),this.shakeCamera(t==="KO"?.8:.35,.5),this.flashScreen(t==="KO"?"#ffffff":"#ffcf6a",t==="KO"?.46:.2,120),this.audio.play(t==="KO"?"ko":"round"),this.vibrate(t==="KO"?[40,40,80]:20);const a=i===null?null:this.fighters[i];this.showAnnouncement(t==="KO"?"K.O.":"TIME OVER",a?`${a.data.name} WINS`:"DRAW",i===null?"NO POINT SCORED":"",1.6)}resolveRoundEnd(){this.roundWins[0]>=2||this.roundWins[1]>=2?this.endMatch(this.roundWins[0]>=2?0:1):this.startRound(this.round+1)}endMatch(t){this.roundPhase="matchOver",this.phase="results",this.paused=!1,this.dom.hud.classList.remove("is-active"),document.body.classList.add("menu-state"),this.input.setLayoutMode("solo",!1),this.cameraMode="results",this.audio.play(t===0?"victory":"defeat"),this.showResults(t)}checkAttackHit(t,e,n){if(!n||!e||t.hasHit||e.state==="ko"||e.iframes>0||n.type==="projectile")return;const i=t.facing,a=t.position.x+i*n.hitbox.x,r=n.hitbox.y,o=Math.abs(e.position.x-a),l=n.hitbox.r+.34,c=r>e.position.y-.3&&r<e.position.y+2.15;if(o>l||!c)return;t.hasHit=!0;const d=e.canBlock(t),h=e.applyHit(t,n,this,d),u=new U(e.position.x-i*.2,Bi(r+e.position.y*.35,.35,2.15),.28);this.applyImpact(t,e,n,h,u,d)}applyImpact(t,e,n,i,a,r){const o=n.anim==="heavy"||n.anim==="special";if(r){this.audio.play("guard"),this.effects.sparks(a,12577023,8,.6,t.facing),this.effects.shockwave(a,10479871,1.25,.26),this.shakeCamera(.1,.12),this.vibrate(7);return}t.combo+=1,t.comboTimer=1.45,t.comboDamage+=i.damage,t.maxCombo=Math.max(t.maxCombo,t.combo),t.hitsLanded+=1,t.totalDamage+=i.damage;const l=n.spark??t.data.palette.aura;this.effects.slash(a,l,o?1.8:1.05,t.facing>0?-.5:.5,t.facing<0,o?.3:.18),this.effects.sparks(a,l,o?36:18,o?1.65:1,t.facing),this.effects.shockwave(a,l,o?3.4:1.9,o?.45:.3),this.effects.damageNumber(a,i.damage,sa(t.data.palette.primary),o),this.audio.play(n.anim==="special"?"hitSpecial":o?"hitHeavy":"hitLight"),this.shakeCamera((n.shake||.12)*1.15,.28),this.hitStop=Math.max(this.hitStop,n.hitStop||.045),this.flashScreen("#ffffff",o?.28:.11,80),this.vibrate(o?26:12),i.ko&&(e.health=0,e.knockOut(this),this.flashScreen("#ffffff",.55,150),this.shakeCamera(.9,.55),this.audio.play("ko"))}spawnProjectile(t,e){var a;const n=new U(t.position.x+t.facing*.9,t.position.y+1.32,.12),i=new vm(this.scene,t,e,n,t.facing,this.effects);this.projectiles.push(i),this.effects.chargedOrb(n,t.data.palette.aura,((a=t.data.projectile)==null?void 0:a.radius)||.4),this.audio.play("projectile")}updateProjectiles(t){if(!(!this.projectiles.length||this.fighters.length<2)){for(const e of this.projectiles){if(e.update(t),e.dead)continue;const n=e.owner===this.fighters[0]?this.fighters[1]:this.fighters[0];if(!n||!n.alive||n.iframes>0)continue;const i=Math.abs(n.position.x-e.position.x),a=e.position.y>n.position.y-.2&&e.position.y<n.position.y+2.15;if(i>e.radius+.42||!a)continue;const r={...e.move,damage:e.damage,anim:"special",type:"melee"},o=n.canBlock(e.owner),l=n.applyHit(e.owner,r,this,o);this.applyImpact(e.owner,n,r,l,e.position.clone(),o),e.destroy(!0)}for(let e=0;e<this.projectiles.length;e++){const n=this.projectiles[e];if(!n.dead)for(let i=e+1;i<this.projectiles.length;i++){const a=this.projectiles[i];if(!(a.dead||n.owner===a.owner)&&n.position.distanceTo(a.position)<n.radius+a.radius+.25){const r=n.position.clone().add(a.position).multiplyScalar(.5);this.effects.sparks(r,16777215,30,1.5,0),this.effects.shockwave(r,13627391,3.2,.4),this.shakeCamera(.28,.25),this.flashScreen("#ffffff",.22,70),this.audio.play("clash"),n.destroy(!1),a.destroy(!1);break}}}this.projectiles=this.projectiles.filter(e=>!e.dead)}}onAttackStart(t,e){if(this.audio.play(e==="light"?"whooshLight":e==="heavy"?"whooshHeavy":"whooshSpecial"),e==="special"){const n=new U(t.position.x+t.facing*.55,t.position.y+1.36,.18);this.effects.chargedOrb(n,t.data.palette.aura,.44)}}onJump(t){this.audio.play("jump"),this.effects.dust(new U(t.position.x,.06,0),t.data.palette.primaryDark,7,.7)}onLand(t){this.audio.play("land"),this.effects.dust(new U(t.position.x,.06,0),t.data.palette.primaryDark,10,1),this.vibrate(8)}onMeterFail(){this.audio.play("deny")}onBlink(t,e,n){this.audio.play("whooshSpecial"),this.effects.trailPuff(new U(e,1,.15),t.data.palette.aura,1.2,.4),this.effects.sparks(new U(e,1.1,.15),t.data.palette.aura,18,1.1,0),this.effects.trailPuff(new U(n,1,.15),t.data.palette.aura,1.3,.4),this.effects.sparks(new U(n,1.1,.15),t.data.palette.aura,22,1.2,0)}onGroundSlam(t,e){const n=new U(t.position.x,.18,0);this.effects.shockwave(n,t.data.palette.aura,5.2,.55,!0),this.effects.shockwave(n,16777215,3.2,.4),this.effects.dust(n,t.data.palette.primaryDark,26,1.8),this.effects.sparks(n,t.data.palette.primary,24,1.4,0),this.shakeCamera(e.shake||.7,.5),this.vibrate(40),this.audio.play("hitSpecial")}onGuardBreak(t,e){this.audio.play("guardBreak"),this.flashScreen("#ffffff",.32,110),this.shakeCamera(.42,.3),this.vibrate(30),this.effects.sparks(new U(t.position.x,1.35,.2),e.data.palette.primary,26,1.3,e.facing)}flashScreen(t,e,n){this.dom.flash&&(this.dom.flash.style.background=t,this.dom.flash.style.opacity=String(e),this.flashTimer&&clearTimeout(this.flashTimer),this.flashTimer=setTimeout(()=>{this.dom.flash&&(this.dom.flash.style.opacity="0")},n))}shakeCamera(t,e){this.shakeMag=Math.max(this.shakeMag,t)}updateHud(){if(this.fighters.length){for(let t=0;t<2;t++){const e=this.fighters[t],n=t===0?"p1":"p2",i=Bi(e.health/e.maxHealth,0,1),a=document.getElementById(`${n}-health`);a&&(a.style.width=`${(i*100).toFixed(2)}%`,a.classList.toggle("low",i<.3));let r=this.ghostHealth[t];r<i?r=i:r=Math.max(i,r-.0045),this.ghostHealth[t]=r;const o=document.getElementById(`${n}-health-ghost`);o&&(o.style.width=`${(r*100).toFixed(2)}%`);const l=document.getElementById(`${n}-meter`);l&&(l.style.width=`${Bi(e.meter,0,100).toFixed(1)}%`,l.classList.toggle("ready",e.meter>=e.specialCost));const c=document.getElementById(`${n}-meter-label`);c&&(c.textContent=e.meter>=e.specialCost?"READY":"SPECIAL",c.classList.toggle("ready",e.meter>=e.specialCost));const d=document.getElementById(`combo-${n}`);if(d){const h=e.combo>=2&&e.comboTimer>0;if(d.classList.toggle("show",h),h){const u=d.querySelector(".combo-num"),p=d.querySelector(".combo-word");u&&(u.textContent=String(e.combo)),p&&(p.textContent=e.combo===1?"HIT":"HITS")}}}if(this.mode==="training")this.dom.timer.textContent="∞",this.dom.timer.classList.remove("warning"),this.dom.roundCaption.textContent="TRAINING";else{this.dom.timer.textContent=String(Math.max(0,Math.ceil(this.roundTime)));const t=this.roundPhase==="fight"&&this.roundTime<=10;this.dom.timer.classList.toggle("warning",t),this.dom.roundCaption.textContent=`ROUND ${this.round}`}this.dom.trainingChip.classList.toggle("show",this.mode==="training")}}showResults(t){const[e,n]=this.fighters,i=this.fighters[t],a=t===0,r=this.mode==="arcade"&&a&&this.arcade.index>=this.arcade.order.length-1;let o="MATCH COMPLETE",l=a?"VICTORY":"DEFEAT",c=`${(i==null?void 0:i.data.name)||"CHAMPION"} WINS THE MATCH`;this.mode==="arcade"?(o=r?"ARCADE CLEARED":`ARCADE · FIGHT ${this.arcade.index+1} OF ${this.arcade.order.length}`,l=r?"CHAMPION":a?"VICTORY":"DEFEAT",c=r?`${e.data.name} CONQUERED THE GAUNTLET`:a?`${e.data.name} WINS THE MATCH`:`${n.data.name} WINS THE MATCH`):this.mode==="versus"&&(o="LOCAL VERSUS",l=a?"PLAYER 1 WINS":"PLAYER 2 WINS",c=`${(i==null?void 0:i.data.name)||""} TAKES THE MATCH`),et("#result-kicker").textContent=o,et("#result-title").textContent=l,et("#result-sub").textContent=c,et("#result-rounds").textContent=`${this.roundWins[0]} — ${this.roundWins[1]}`,et("#result-combo").textContent=`${Math.max((e==null?void 0:e.maxCombo)||0,(n==null?void 0:n.maxCombo)||0)} HITS`,et("#result-time").textContent=Tm(this.matchTime);const d=et("#result-primary"),h=et("#result-secondary"),u=et("#result-menu"),p=(x,_,m)=>{x&&(x.textContent=_,x.style.display=_?"":"none",x.onclick=m)};this.mode==="training"?(p(d,"TRAIN AGAIN",()=>this.startMatch()),p(h,"CHARACTER SELECT",()=>this.characterSelect("training")),p(u,"TITLE SCREEN",()=>this.goTitle())):this.mode==="versus"?(p(d,"REMATCH",()=>this.startMatch()),p(h,"CHARACTER SELECT",()=>this.characterSelect("versus")),p(u,"TITLE SCREEN",()=>this.goTitle())):a&&!r?(p(d,"NEXT FIGHTER →",()=>this.nextArcadeFight()),p(h,"REMATCH",()=>this.startMatch()),p(u,"TITLE SCREEN",()=>this.goTitle())):r?(p(d,"NEW ARCADE RUN",()=>this.newArcadeRun()),p(h,"TITLE SCREEN",()=>this.goTitle()),p(u,"CHARACTER SELECT",()=>this.characterSelect("arcade"))):(p(d,"RETRY FIGHT",()=>this.startMatch()),p(h,"CHARACTER SELECT",()=>this.characterSelect("arcade")),p(u,"TITLE SCREEN",()=>this.goTitle())),this.dom.results.classList.add("is-active")}nextArcadeFight(){this.closeOverlay("results-screen"),this.clearFight(),this.arcade.index=Math.min(this.arcade.index+1,this.arcade.order.length-1),this.picks[1]=this.arcade.order[this.arcade.index];const t=fn.findIndex(e=>e.id===this.selectedArena);this.selectedArena=fn[(t+1)%fn.length].id,this.openArenaSelect()}characterSelect(t=this.mode){this.closeOverlay("results-screen"),this.clearFight(),t==="arcade"&&(this.arcade={order:[],index:0,playerId:null}),this.openSelect(t)}newArcadeRun(){this.closeOverlay("results-screen"),this.clearFight(),this.arcade={order:[],index:0,playerId:null},this.openSelect("arcade")}pause(){if(!(this.phase!=="fight"||this.paused)){if(this.paused=!0,this.input.reset(),this.dom.pauseTip){const t=document.body.classList.contains("touch-on");this.dom.pauseTip.textContent=t?this.mode==="versus"?"TOUCH · P1 LEFT SIDE · P2 RIGHT SIDE · TAP TO STRIKE OR GUARD":"TOUCH · LEFT STICK TO MOVE · TAP LIGHT HEAVY SPECIAL · GUARD & JUMP":"KEYBOARD · P1 WASD + J K L · P2 ARROWS + NUM 1 2 3"}this.openOverlay("pause-screen"),this.audio.play("back")}}resume(){this.paused&&(this.paused=!1,this.closeOverlay("pause-screen"),this.input.reset(),this.audio.play("ui"))}onCustomizeDone(){const t=this.customizeReturn;this.customizeReturn=null,t==="settings"?this.openOverlay("settings-screen"):t==="pause"&&this.phase==="fight"&&this.paused&&this.openOverlay("pause-screen")}updateCamera(t){const e=this._desiredPos,n=this._desiredLook,i=this.elapsed;if((this.cameraMode==="fight"||this.cameraMode==="results")&&this.fighters.length===2){const[r,o]=this.fighters,l=(r.position.x+o.position.x)/2,c=Math.abs(r.position.x-o.position.x),d=Math.max(r.position.y,o.position.y),h=this.camera.aspect<1.5?1.6:0;e.set(l*.52+Math.sin(i*.13)*.12,3+d*.12,10.7+c*.42+h),n.set(l*.72,1.55+d*.1,0),this.cameraMode==="results"&&(e.z+=.9,e.y+=.15,n.y+=.2)}else if(this.cameraMode==="stage")e.set(Math.sin(i*.1)*.75,3.25,11.25),n.set(0,1.25,0);else{const r=this.showcaseCenter,o=this.phase==="title"?.13:.17;e.set(r.x+Math.sin(i*o)*1.25,2+Math.sin(i*.4)*.05,5.65),n.set(r.x*.92,1.22,r.z)}const a=1-Math.exp(-t*3.6);this.camera.position.lerp(e,a),this.camLook.lerp(n,a),this.shakeMag>.0015?(this._shakeOffset.set((Math.random()-.5)*this.shakeMag*.36,(Math.random()-.5)*this.shakeMag*.36,0),this.camera.position.add(this._shakeOffset),this._lookFinal.copy(this.camLook).addScaledVector(this._shakeOffset,.4),this.shakeMag*=Math.exp(-t*8.5)):(this.shakeMag=0,this._lookFinal.copy(this.camLook)),this.camera.lookAt(this._lookFinal)}frame(){const t=performance.now()/1e3,e=t-this.lastTime;this.lastTime=t;const n=Bi(e,5e-4,.05);this.elapsed+=n,this.frameCount+=1,this.phase==="fight"?this.paused?this.updateHud():this.updateFight(n):this.phase==="results"?(this.fighters.length===2&&(this.fighters[0].update(n,this.fighters[1],fs,this,!1),this.fighters[1].update(n,this.fighters[0],fs,this,!1)),this.updateHud()):(this.phase==="title"||this.phase==="select"||this.phase==="arena"||this.phase==="loading")&&this.updateShowcase(n),this.arena&&this.arena.update(n),this.effects.update(n),this.updateCamera(n),this.renderer&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(this.frame)}}new Am;
