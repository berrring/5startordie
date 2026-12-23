(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gr="172",Vh=0,hl=1,Wh=2,Hc=1,Vc=2,Vi=3,ji=0,$e=1,Me=2,Ki=0,is=1,ve=2,dl=3,ul=4,Xh=5,Cn=100,qh=101,Yh=102,Kh=103,Zh=104,$h=200,jh=201,Jh=202,Qh=203,$a=204,ja=205,td=206,ed=207,id=208,nd=209,sd=210,od=211,ad=212,rd=213,ld=214,Ja=0,Qa=1,tr=2,as=3,er=4,ir=5,nr=6,sr=7,Wc=0,cd=1,hd=2,mn=0,Xc=1,qc=2,Yc=3,Hr=4,dd=5,Kc=6,Zc=7,pl="attached",ud="detached",$c=300,rs=301,ls=302,or=303,ar=304,qo=306,je=1e3,un=1001,Bo=1002,ii=1003,jc=1004,ks=1005,ui=1006,Lo=1007,Xi=1008,Ji=1009,Jc=1010,Qc=1011,Xs=1012,Vr=1013,In=1014,Ri=1015,Di=1016,Wr=1017,Xr=1018,cs=1020,th=35902,eh=1021,ih=1022,yi=1023,nh=1024,sh=1025,ns=1026,hs=1027,qr=1028,Yr=1029,oh=1030,Kr=1031,Zr=1033,Do=33776,No=33777,Fo=33778,Uo=33779,rr=35840,lr=35841,cr=35842,hr=35843,dr=36196,ur=37492,pr=37496,fr=37808,mr=37809,gr=37810,xr=37811,vr=37812,yr=37813,_r=37814,Mr=37815,Tr=37816,Sr=37817,wr=37818,br=37819,Er=37820,Ar=37821,Oo=36492,Rr=36494,Cr=36495,ah=36283,Pr=36284,Ir=36285,Lr=36286,qs=2300,Ys=2301,oa=2302,fl=2400,ml=2401,gl=2402,pd=2500,fd=0,rh=1,Dr=2,md=3200,gd=3201,lh=0,xd=1,dn="",_e="srgb",ni="srgb-linear",ko="linear",Ee="srgb",Fn=7680,xl=519,vd=512,yd=513,_d=514,ch=515,Md=516,Td=517,Sd=518,wd=519,Nr=35044,vl="300 es",qi=2e3,Go=2001;class ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yl=1234567;const Hs=Math.PI/180,ds=180/Math.PI;function Ci(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[o&255]+Ye[o>>8&255]+Ye[o>>16&255]+Ye[o>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function ce(o,t,e){return Math.max(t,Math.min(e,o))}function $r(o,t){return(o%t+t)%t}function bd(o,t,e,i,n){return i+(o-t)*(n-i)/(e-t)}function Ed(o,t,e){return o!==t?(e-o)/(t-o):0}function Vs(o,t,e){return(1-e)*o+e*t}function Ad(o,t,e,i){return Vs(o,t,1-Math.exp(-e*i))}function Rd(o,t=1){return t-Math.abs($r(o,t*2)-t)}function Cd(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function Pd(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function Id(o,t){return o+Math.floor(Math.random()*(t-o+1))}function Ld(o,t){return o+Math.random()*(t-o)}function Dd(o){return o*(.5-Math.random())}function Nd(o){o!==void 0&&(yl=o);let t=yl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fd(o){return o*Hs}function Ud(o){return o*ds}function Od(o){return(o&o-1)===0&&o!==0}function zd(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Bd(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function kd(o,t,e,i,n){const s=Math.cos,a=Math.sin,r=s(e/2),l=a(e/2),c=s((t+i)/2),d=a((t+i)/2),h=s((t-i)/2),u=a((t-i)/2),p=s((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":o.set(r*d,l*h,l*u,r*c);break;case"YZY":o.set(l*u,r*d,l*h,r*c);break;case"ZXZ":o.set(l*h,l*u,r*d,r*c);break;case"XZX":o.set(r*d,l*g,l*p,r*c);break;case"YXY":o.set(l*p,r*d,l*g,r*c);break;case"ZYZ":o.set(l*g,l*p,r*d,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ai(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ae(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Gd={DEG2RAD:Hs,RAD2DEG:ds,generateUUID:Ci,clamp:ce,euclideanModulo:$r,mapLinear:bd,inverseLerp:Ed,lerp:Vs,damp:Ad,pingpong:Rd,smoothstep:Cd,smootherstep:Pd,randInt:Id,randFloat:Ld,randFloatSpread:Dd,seededRandom:Nd,degToRad:Fd,radToDeg:Ud,isPowerOfTwo:Od,ceilPowerOfTwo:zd,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:kd,normalize:Ae,denormalize:Ai};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,i,n,s,a,r,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,r,l,c)}set(t,e,i,n,s,a,r,l,c){const d=this.elements;return d[0]=t,d[1]=n,d[2]=r,d[3]=e,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],p=i[5],g=i[8],x=n[0],m=n[3],f=n[6],M=n[1],v=n[4],y=n[7],R=n[2],b=n[5],w=n[8];return s[0]=a*x+r*M+l*R,s[3]=a*m+r*v+l*b,s[6]=a*f+r*y+l*w,s[1]=c*x+d*M+h*R,s[4]=c*m+d*v+h*b,s[7]=c*f+d*y+h*w,s[2]=u*x+p*M+g*R,s[5]=u*m+p*v+g*b,s[8]=u*f+p*y+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*r*c-i*s*d+i*r*l+n*s*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=d*a-r*c,u=r*l-d*s,p=c*s-a*l,g=e*h+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(n*c-d*i)*x,t[2]=(r*i-n*a)*x,t[3]=u*x,t[4]=(d*e-n*l)*x,t[5]=(n*s-r*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*r)+a+t,-n*c,n*l,-n*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(aa.makeScale(t,e)),this}rotate(t){return this.premultiply(aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const aa=new ie;function hh(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ks(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Hd(){const o=Ks("canvas");return o.style.display="block",o}const _l={};function ts(o){o in _l||(_l[o]=!0,console.warn(o))}function Vd(o,t,e){return new Promise(function(i,n){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:n();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Wd(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xd(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ml=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const o={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ee&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(n.r=ss(n.r),n.g=ss(n.g),n.b=ss(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===dn?ko:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return o.define({[ni]:{primaries:t,whitePoint:i,transfer:ko,toXYZ:Ml,fromXYZ:Tl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Ml,fromXYZ:Tl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),o}const pe=qd();function Zi(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ss(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Un;class Yd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Un===void 0&&(Un=Ks("canvas")),Un.width=t.width,Un.height=t.height;const i=Un.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Un}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ks("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Zi(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kd=0;class dh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,r=n.length;a<r;a++)n[a].isDataTexture?s.push(ra(n[a].image)):s.push(ra(n[a]))}else s=ra(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function ra(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Yd.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zd=0;class Ge extends ys{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,i=un,n=un,s=ui,a=Xi,r=yi,l=Ji,c=Ge.DEFAULT_ANISOTROPY,d=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ci(),this.name="",this.source=new dh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case je:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case je:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=$c;Ge.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,i=0,n=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,y=(p+1)/2,R=(f+1)/2,b=(d+u)/4,w=(h+x)/4,A=(g+m)/4;return v>y&&v>R?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=b/i,s=w/i):y>R?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=b/n,s=A/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=w/s,n=A/s),this.set(i,n,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(u-d)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $d extends ys{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ge(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new dh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends $d{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class uh extends Ge{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ii,this.minFilter=ii,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Ge{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ii,this.minFilter=ii,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,r){let l=i[n+0],c=i[n+1],d=i[n+2],h=i[n+3];const u=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(r===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==u||c!==p||d!==g){let m=1-r;const f=l*u+c*p+d*g+h*x,M=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const R=Math.sqrt(v),b=Math.atan2(R,f*M);m=Math.sin(m*b)/R,r=Math.sin(r*b)/R}const y=r*M;if(l=l*m+u*y,c=c*m+p*y,d=d*m+g*y,h=h*m+x*y,m===1-r){const R=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=R,c*=R,d*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,s,a){const r=i[n],l=i[n+1],c=i[n+2],d=i[n+3],h=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return t[e]=r*g+d*h+l*p-c*u,t[e+1]=l*g+d*u+c*h-r*p,t[e+2]=c*g+d*p+r*u-l*h,t[e+3]=d*g-r*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(i/2),d=r(n/2),h=r(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],r=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+r+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>r&&i>h){const p=2*Math.sqrt(1+i-r-h);this._w=(d-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(r>h){const p=2*Math.sqrt(1+r-i-h);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-r);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,a=t._w,r=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*r+n*c-s*l,this._y=n*d+a*l+s*r-i*c,this._z=s*d+a*c+i*l-n*r,this._w=a*d-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,a=this._w;let r=a*t._w+i*t._x+n*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=n*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*n-r*i),d=2*(r*e-s*n),h=2*(s*i-a*e);return this.x=e+l*c+a*h-r*d,this.y=i+l*d+r*c-s*h,this.z=n+l*h+s*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,a=e.x,r=e.y,l=e.z;return this.x=n*l-s*r,this.y=s*a-i*l,this.z=i*r-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return la.copy(this).projectOnVector(t),this.sub(la)}reflect(t){return this.sub(la.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const la=new I,Sl=new Qi;class pi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),Qs.subVectors(this.max,Rs),On.subVectors(t.a,Rs),zn.subVectors(t.b,Rs),Bn.subVectors(t.c,Rs),en.subVectors(zn,On),nn.subVectors(Bn,zn),_n.subVectors(On,Bn);let e=[0,-en.z,en.y,0,-nn.z,nn.y,0,-_n.z,_n.y,en.z,0,-en.x,nn.z,0,-nn.x,_n.z,0,-_n.x,-en.y,en.x,0,-nn.y,nn.x,0,-_n.y,_n.x,0];return!ca(e,On,zn,Bn,Qs)||(e=[1,0,0,0,1,0,0,0,1],!ca(e,On,zn,Bn,Qs))?!1:(to.crossVectors(en,nn),e=[to.x,to.y,to.z],ca(e,On,zn,Bn,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Oi=[new I,new I,new I,new I,new I,new I,new I,new I],Si=new I,Js=new pi,On=new I,zn=new I,Bn=new I,en=new I,nn=new I,_n=new I,Rs=new I,Qs=new I,to=new I,Mn=new I;function ca(o,t,e,i,n){for(let s=0,a=o.length-3;s<=a;s+=3){Mn.fromArray(o,s);const r=n.x*Math.abs(Mn.x)+n.y*Math.abs(Mn.y)+n.z*Math.abs(Mn.z),l=t.dot(Mn),c=e.dot(Mn),d=i.dot(Mn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const Jd=new pi,Cs=new I,ha=new I;class Fi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Jd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const e=Cs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Cs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(ha)),this.expandByPoint(Cs.copy(t.center).sub(ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zi=new I,da=new I,eo=new I,sn=new I,ua=new I,io=new I,pa=new I;class Yo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){da.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),sn.copy(this.origin).sub(da);const s=t.distanceTo(e)*.5,a=-this.direction.dot(eo),r=sn.dot(this.direction),l=-sn.dot(eo),c=sn.lengthSq(),d=Math.abs(1-a*a);let h,u,p,g;if(d>0)if(h=a*l-r,u=a*r-l,g=s*d,h>=0)if(u>=-g)if(u<=g){const x=1/d;h*=x,u*=x,p=h*(h+a*u+2*r)+u*(a*h+u+2*l)+c}else u=s,h=Math.max(0,-(a*u+r)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(a*u+r)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*s+r)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(a*s+r)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=a>0?-s:s,h=Math.max(0,-(a*u+r)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(da).addScaledVector(eo,u),p}intersectSphere(t,e){zi.subVectors(t.center,this.origin);const i=zi.dot(this.direction),n=zi.dot(zi)-i*i,s=t.radius*t.radius;if(n>s)return null;const a=Math.sqrt(s-n),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,r,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),d>=0?(s=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),h>=0?(r=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(r=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,i,n,s){ua.subVectors(e,t),io.subVectors(i,t),pa.crossVectors(ua,io);let a=this.direction.dot(pa),r;if(a>0){if(n)return null;r=1}else if(a<0)r=-1,a=-a;else return null;sn.subVectors(this.origin,t);const l=r*this.direction.dot(io.crossVectors(sn,io));if(l<0)return null;const c=r*this.direction.dot(ua.cross(sn));if(c<0||l+c>a)return null;const d=-r*sn.dot(pa);return d<0?null:this.at(d/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(t,e,i,n,s,a,r,l,c,d,h,u,p,g,x,m){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,r,l,c,d,h,u,p,g,x,m)}set(t,e,i,n,s,a,r,l,c,d,h,u,p,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=s,f[5]=a,f[9]=r,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/kn.setFromMatrixColumn(t,0).length(),s=1/kn.setFromMatrixColumn(t,1).length(),a=1/kn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const u=a*d,p=a*h,g=r*d,x=r*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-r*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*d,p=l*h,g=c*d,x=c*h;e[0]=u+x*r,e[4]=g*r-p,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-r,e[2]=p*r-g,e[6]=x+u*r,e[10]=a*l}else if(t.order==="ZXY"){const u=l*d,p=l*h,g=c*d,x=c*h;e[0]=u-x*r,e[4]=-a*h,e[8]=g+p*r,e[1]=p+g*r,e[5]=a*d,e[9]=x-u*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const u=a*d,p=a*h,g=r*d,x=r*h;e[0]=l*d,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*h,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,p=a*c,g=r*l,x=r*c;e[0]=l*d,e[4]=x-u*h,e[8]=g*h+p,e[1]=h,e[5]=a*d,e[9]=-r*d,e[2]=-c*d,e[6]=p*h+g,e[10]=u-x*h}else if(t.order==="XZY"){const u=a*l,p=a*c,g=r*l,x=r*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+x,e[5]=a*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=r*d,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tu)}lookAt(t,e,i){const n=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),on.crossVectors(i,hi),on.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),on.crossVectors(i,hi)),on.normalize(),no.crossVectors(hi,on),n[0]=on.x,n[4]=no.x,n[8]=hi.x,n[1]=on.y,n[5]=no.y,n[9]=hi.y,n[2]=on.z,n[6]=no.z,n[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],M=i[3],v=i[7],y=i[11],R=i[15],b=n[0],w=n[4],A=n[8],T=n[12],_=n[1],C=n[5],N=n[9],B=n[13],F=n[2],k=n[6],X=n[10],$=n[14],H=n[3],lt=n[7],mt=n[11],St=n[15];return s[0]=a*b+r*_+l*F+c*H,s[4]=a*w+r*C+l*k+c*lt,s[8]=a*A+r*N+l*X+c*mt,s[12]=a*T+r*B+l*$+c*St,s[1]=d*b+h*_+u*F+p*H,s[5]=d*w+h*C+u*k+p*lt,s[9]=d*A+h*N+u*X+p*mt,s[13]=d*T+h*B+u*$+p*St,s[2]=g*b+x*_+m*F+f*H,s[6]=g*w+x*C+m*k+f*lt,s[10]=g*A+x*N+m*X+f*mt,s[14]=g*T+x*B+m*$+f*St,s[3]=M*b+v*_+y*F+R*H,s[7]=M*w+v*C+y*k+R*lt,s[11]=M*A+v*N+y*X+R*mt,s[15]=M*T+v*B+y*$+R*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],r=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+s*l*h-n*c*h-s*r*u+i*c*u+n*r*p-i*l*p)+x*(+e*l*p-e*c*u+s*a*u-n*a*p+n*c*d-s*l*d)+m*(+e*c*h-e*r*p-s*a*h+i*a*p+s*r*d-i*c*d)+f*(-n*r*d-e*l*h+e*r*u+n*a*h-i*a*u+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],M=h*m*c-x*u*c+x*l*p-r*m*p-h*l*f+r*u*f,v=g*u*c-d*m*c-g*l*p+a*m*p+d*l*f-a*u*f,y=d*x*c-g*h*c+g*r*p-a*x*p-d*r*f+a*h*f,R=g*h*l-d*x*l-g*r*u+a*x*u+d*r*m-a*h*m,b=e*M+i*v+n*y+s*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=M*w,t[1]=(x*u*s-h*m*s-x*n*p+i*m*p+h*n*f-i*u*f)*w,t[2]=(r*m*s-x*l*s+x*n*c-i*m*c-r*n*f+i*l*f)*w,t[3]=(h*l*s-r*u*s-h*n*c+i*u*c+r*n*p-i*l*p)*w,t[4]=v*w,t[5]=(d*m*s-g*u*s+g*n*p-e*m*p-d*n*f+e*u*f)*w,t[6]=(g*l*s-a*m*s-g*n*c+e*m*c+a*n*f-e*l*f)*w,t[7]=(a*u*s-d*l*s+d*n*c-e*u*c-a*n*p+e*l*p)*w,t[8]=y*w,t[9]=(g*h*s-d*x*s-g*i*p+e*x*p+d*i*f-e*h*f)*w,t[10]=(a*x*s-g*r*s+g*i*c-e*x*c-a*i*f+e*r*f)*w,t[11]=(d*r*s-a*h*s-d*i*c+e*h*c+a*i*p-e*r*p)*w,t[12]=R*w,t[13]=(d*x*n-g*h*n+g*i*u-e*x*u-d*i*m+e*h*m)*w,t[14]=(g*r*n-a*x*n-g*i*l+e*x*l+a*i*m-e*r*m)*w,t[15]=(a*h*n-d*r*n+d*i*l-e*h*l-a*i*u+e*r*u)*w,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,r=t.y,l=t.z,c=s*a,d=s*r;return this.set(c*a+i,c*r-n*l,c*l+n*r,0,c*r+n*l,d*r+i,d*l-n*a,0,c*l-n*r,d*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,a=e._y,r=e._z,l=e._w,c=s+s,d=a+a,h=r+r,u=s*c,p=s*d,g=s*h,x=a*d,m=a*h,f=r*h,M=l*c,v=l*d,y=l*h,R=i.x,b=i.y,w=i.z;return n[0]=(1-(x+f))*R,n[1]=(p+y)*R,n[2]=(g-v)*R,n[3]=0,n[4]=(p-y)*b,n[5]=(1-(u+f))*b,n[6]=(m+M)*b,n[7]=0,n[8]=(g+v)*w,n[9]=(m-M)*w,n[10]=(1-(u+x))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=kn.set(n[0],n[1],n[2]).length();const a=kn.set(n[4],n[5],n[6]).length(),r=kn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],wi.copy(this);const c=1/s,d=1/a,h=1/r;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=d,wi.elements[5]*=d,wi.elements[6]*=d,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,e.setFromRotationMatrix(wi),i.x=s,i.y=a,i.z=r,this}makePerspective(t,e,i,n,s,a,r=qi){const l=this.elements,c=2*s/(e-t),d=2*s/(i-n),h=(e+t)/(e-t),u=(i+n)/(i-n);let p,g;if(r===qi)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(r===Go)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,r=qi){const l=this.elements,c=1/(e-t),d=1/(i-n),h=1/(a-s),u=(e+t)*c,p=(i+n)*d;let g,x;if(r===qi)g=(a+s)*h,x=-2*h;else if(r===Go)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const kn=new I,wi=new Kt,Qd=new I(0,0,0),tu=new I(1,1,1),on=new I,no=new I,hi=new I,wl=new Kt,bl=new Qi;class Ni{constructor(t=0,e=0,i=0,n=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],a=n[4],r=n[8],l=n[1],c=n[5],d=n[9],h=n[2],u=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let eu=0;const El=new I,Gn=new Qi,Bi=new Kt,so=new I,Ps=new I,iu=new I,nu=new Qi,Al=new I(1,0,0),Rl=new I(0,1,0),Cl=new I(0,0,1),Pl={type:"added"},su={type:"removed"},Hn={type:"childadded",child:null},fa={type:"childremoved",child:null};class de extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new I,e=new Ni,i=new Qi,n=new I(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ie}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.multiply(Gn),this}rotateOnWorldAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.premultiply(Gn),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?so.copy(t):so.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ps,so,this.up):Bi.lookAt(so,Ps,this.up),this.quaternion.setFromRotationMatrix(Bi),n&&(Bi.extractRotation(n.matrixWorld),Gn.setFromRotationMatrix(Bi),this.quaternion.premultiply(Gn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(su),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,nu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}de.DEFAULT_UP=new I(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new I,ki=new I,ma=new I,Gi=new I,Vn=new I,Wn=new I,Il=new I,ga=new I,xa=new I,va=new I,ya=new ye,_a=new ye,Ma=new ye;class vi{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),bi.subVectors(t,e),n.cross(bi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){bi.subVectors(n,e),ki.subVectors(i,e),ma.subVectors(t,e);const a=bi.dot(bi),r=bi.dot(ki),l=bi.dot(ma),c=ki.dot(ki),d=ki.dot(ma),h=a*c-r*r;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(c*l-r*d)*u,g=(a*d-r*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,n,s,a,r,l){return this.getBarycoord(t,e,i,n,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(r,Gi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return ya.setScalar(0),_a.setScalar(0),Ma.setScalar(0),ya.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,i),Ma.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ya,s.x),a.addScaledVector(_a,s.y),a.addScaledVector(Ma,s.z),a}static isFrontFacing(t,e,i,n){return bi.subVectors(i,e),ki.subVectors(t,e),bi.cross(ki).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),bi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return vi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let a,r;Vn.subVectors(n,i),Wn.subVectors(s,i),ga.subVectors(t,i);const l=Vn.dot(ga),c=Wn.dot(ga);if(l<=0&&c<=0)return e.copy(i);xa.subVectors(t,n);const d=Vn.dot(xa),h=Wn.dot(xa);if(d>=0&&h<=d)return e.copy(n);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(i).addScaledVector(Vn,a);va.subVectors(t,s);const p=Vn.dot(va),g=Wn.dot(va);if(g>=0&&p<=g)return e.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(Wn,r);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return Il.subVectors(s,n),r=(h-d)/(h-d+(p-g)),e.copy(n).addScaledVector(Il,r);const f=1/(m+x+u);return a=x*f,r=u*f,e.copy(i).addScaledVector(Vn,a).addScaledVector(Wn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ta(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class tt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=pe.workingColorSpace){if(t=$r(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Ta(a,s,t+1/3),this.g=Ta(a,s,t),this.b=Ta(a,s,t-1/3)}return pe.toWorkingColorSpace(this,n),this}setStyle(t,e=_e){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=n[1],r=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){const i=fh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return pe.fromWorkingColorSpace(Ke.copy(this),t),Math.round(ce(Ke.r*255,0,255))*65536+Math.round(ce(Ke.g*255,0,255))*256+Math.round(ce(Ke.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Ke.copy(this),e);const i=Ke.r,n=Ke.g,s=Ke.b,a=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const d=(r+a)/2;if(r===a)l=0,c=0;else{const h=a-r;switch(c=d<=.5?h/(a+r):h/(2-a-r),a){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=_e){pe.fromWorkingColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,n=Ke.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(oo);const i=Vs(an.h,oo.h,e),n=Vs(an.s,oo.s,e),s=Vs(an.l,oo.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new tt;tt.NAMES=fh;let ou=0;class Pi extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=is,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=ja,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fn,this.stencilZFail=Fn,this.stencilZPass=Fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$a&&(i.blendSrc=this.blendSrc),this.blendDst!==ja&&(i.blendDst=this.blendDst),this.blendEquation!==Cn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const r in s){const l=s[r];delete l.metadata,a.push(l)}return a}if(e){const s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ht extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new I,ao=new kt;class Be{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nr,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nr&&(t.usage=this.usage),t}}class mh extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class gh extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Te extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}}let au=0;const gi=new Kt,Sa=new de,Xn=new I,di=new pi,Is=new pi,We=new I;class Fe extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hh(t)?gh:mh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ie().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xn).negate(),this.translate(Xn.x,Xn.y,Xn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];di.setFromBufferAttribute(s),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const r=e[s];Is.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(di.min,Is.min),di.expandByPoint(We),We.addVectors(di.max,Is.max),di.expandByPoint(We)):(di.expandByPoint(Is.min),di.expandByPoint(Is.max))}di.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)We.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(We));if(e)for(let s=0,a=e.length;s<a;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)We.fromBufferAttribute(r,c),l&&(Xn.fromBufferAttribute(t,c),We.add(Xn)),n=Math.max(n,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<i.count;A++)r[A]=new I,l[A]=new I;const c=new I,d=new I,h=new I,u=new kt,p=new kt,g=new kt,x=new I,m=new I;function f(A,T,_){c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,_),u.fromBufferAttribute(s,A),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,_),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(C),r[A].add(x),r[T].add(x),r[_].add(x),l[A].add(m),l[T].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,T=M.length;A<T;++A){const _=M[A],C=_.start,N=_.count;for(let B=C,F=C+N;B<F;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new I,y=new I,R=new I,b=new I;function w(A){R.fromBufferAttribute(n,A),b.copy(R);const T=r[A];v.copy(T),v.sub(R.multiplyScalar(R.dot(T))).normalize(),y.crossVectors(b,T);const C=y.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,T=M.length;A<T;++A){const _=M[A],C=_.start,N=_.count;for(let B=C,F=C+N;B<F;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const n=new I,s=new I,a=new I,r=new I,l=new I,c=new I,d=new I,h=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),d.subVectors(a,s),h.subVectors(n,s),d.cross(h),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),r.add(d),l.add(d),c.add(d),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,s),h.subVectors(n,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(r,l){const c=r.array,d=r.itemSize,h=r.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){r.isInterleavedBufferAttribute?p=l[x]*r.data.stride+r.offset:p=l[x]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new Be(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=t(u,i);l.push(p)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(n[l]=d,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new Kt,Tn=new Yo,ro=new Fi,Dl=new I,lo=new I,co=new I,ho=new I,wa=new I,uo=new I,Nl=new I,po=new I;class L extends de{constructor(t=new Fe,e=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){uo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=r[l],h=s[l];d!==0&&(wa.fromBufferAttribute(h,t),a?uo.addScaledVector(wa,d):uo.addScaledVector(wa.sub(e),d))}e.add(uo)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),Tn.copy(t.ray).recast(t.near),!(ro.containsPoint(Tn.origin)===!1&&(Tn.intersectSphere(ro,Dl)===null||Tn.origin.distanceToSquared(Dl)>(t.far-t.near)**2))&&(Ll.copy(s).invert(),Tn.copy(t.ray).applyMatrix4(Ll),!(i.boundingBox!==null&&Tn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,a=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const m=u[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,R=v;y<R;y+=3){const b=r.getX(y),w=r.getX(y+1),A=r.getX(y+2);n=fo(this,f,t,i,c,d,h,b,w,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),x=Math.min(r.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const M=r.getX(m),v=r.getX(m+1),y=r.getX(m+2);n=fo(this,a,t,i,c,d,h,M,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const m=u[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,R=v;y<R;y+=3){const b=y,w=y+1,A=y+2;n=fo(this,f,t,i,c,d,h,b,w,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const M=m,v=m+1,y=m+2;n=fo(this,a,t,i,c,d,h,M,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function ru(o,t,e,i,n,s,a,r){let l;if(t.side===$e?l=i.intersectTriangle(a,s,n,!0,r):l=i.intersectTriangle(n,s,a,t.side===ji,r),l===null)return null;po.copy(r),po.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:o}}function fo(o,t,e,i,n,s,a,r,l,c){o.getVertexPosition(r,lo),o.getVertexPosition(l,co),o.getVertexPosition(c,ho);const d=ru(o,t,e,i,lo,co,ho,Nl);if(d){const h=new I;vi.getBarycoord(Nl,lo,co,ho,h),n&&(d.uv=vi.getInterpolatedAttribute(n,r,l,c,h,new kt)),s&&(d.uv1=vi.getInterpolatedAttribute(s,r,l,c,h,new kt)),a&&(d.normal=vi.getInterpolatedAttribute(a,r,l,c,h,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new I,materialIndex:0};vi.getNormal(lo,co,ho,u.normal),d.face=u,d.barycoord=h}return d}class et extends Fe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const r=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(h,2));function g(x,m,f,M,v,y,R,b,w,A,T){const _=y/w,C=R/A,N=y/2,B=R/2,F=b/2,k=w+1,X=A+1;let $=0,H=0;const lt=new I;for(let mt=0;mt<X;mt++){const St=mt*C-B;for(let Xt=0;Xt<k;Xt++){const Zt=Xt*_-N;lt[x]=Zt*M,lt[m]=St*v,lt[f]=F,c.push(lt.x,lt.y,lt.z),lt[x]=0,lt[m]=0,lt[f]=b>0?1:-1,d.push(lt.x,lt.y,lt.z),h.push(Xt/w),h.push(1-mt/A),$+=1}}for(let mt=0;mt<A;mt++)for(let St=0;St<w;St++){const Xt=u+St+k*mt,Zt=u+St+k*(mt+1),q=u+(St+1)+k*(mt+1),rt=u+(St+1)+k*mt;l.push(Xt,Zt,rt),l.push(Zt,q,rt),H+=6}r.addGroup(p,H,T),p+=H,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new et(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(o){const t={};for(const e in o){t[e]={};for(const i in o[e]){const n=o[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ei(o){const t={};for(let e=0;e<o.length;e++){const i=us(o[e]);for(const n in i)t[n]=i[n]}return t}function lu(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function xh(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const ps={clone:us,merge:ei};var cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class vh extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rn=new I,Fl=new kt,Ul=new kt;class Ze extends vh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rn.x,rn.y).multiplyScalar(-t/rn.z),rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rn.x,rn.y).multiplyScalar(-t/rn.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Ul),e.subVectors(Ul,Fl)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qn=-90,Yn=1;class du extends de{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ze(qn,Yn,t,e);n.layers=this.layers,this.add(n);const s=new Ze(qn,Yn,t,e);s.layers=this.layers,this.add(s);const a=new Ze(qn,Yn,t,e);a.layers=this.layers,this.add(a);const r=new Ze(qn,Yn,t,e);r.layers=this.layers,this.add(r);const l=new Ze(qn,Yn,t,e);l.layers=this.layers,this.add(l);const c=new Ze(qn,Yn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,r,l]=e;for(const c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,r),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class yh extends Ge{constructor(t,e,i,n,s,a,r,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,i,n,s,a,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uu extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new yh(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new et(5,5,5),s=new Pe({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Ki});s.uniforms.tEquirect.value=e;const a=new L(n,s),r=e.minFilter;return e.minFilter===Xi&&(e.minFilter=ui),new du(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}}class jr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(t),this.density=e}clone(){return new jr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _h extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nr,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new I;class Zs{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ai(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jr extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Kn;const Ls=new I,Zn=new I,$n=new I,jn=new kt,Ds=new kt,Th=new Kt,mo=new I,Ns=new I,go=new I,Ol=new kt,ba=new kt,zl=new kt;class Sh extends de{constructor(t=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Kn===void 0){Kn=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Mh(e,5);Kn.setIndex([0,1,2,0,2,3]),Kn.setAttribute("position",new Zs(i,3,0,!1)),Kn.setAttribute("uv",new Zs(i,2,3,!1))}this.geometry=Kn,this.material=t,this.center=new kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zn.setFromMatrixScale(this.matrixWorld),Th.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$n.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zn.multiplyScalar(-$n.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const a=this.center;xo(mo.set(-.5,-.5,0),$n,a,Zn,n,s),xo(Ns.set(.5,-.5,0),$n,a,Zn,n,s),xo(go.set(.5,.5,0),$n,a,Zn,n,s),Ol.set(0,0),ba.set(1,0),zl.set(1,1);let r=t.ray.intersectTriangle(mo,Ns,go,!1,Ls);if(r===null&&(xo(Ns.set(-.5,.5,0),$n,a,Zn,n,s),ba.set(0,1),r=t.ray.intersectTriangle(mo,go,Ns,!1,Ls),r===null))return;const l=t.ray.origin.distanceTo(Ls);l<t.near||l>t.far||e.push({distance:l,point:Ls.clone(),uv:vi.getInterpolation(Ls,mo,Ns,go,Ol,ba,zl,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xo(o,t,e,i,n,s){jn.subVectors(o,e).addScalar(.5).multiply(i),n!==void 0?(Ds.x=s*jn.x-n*jn.y,Ds.y=n*jn.x+s*jn.y):Ds.copy(jn),o.copy(t),o.x+=Ds.x,o.y+=Ds.y,o.applyMatrix4(Th)}const Bl=new I,kl=new ye,Gl=new ye,pu=new I,Hl=new Kt,vo=new I,Ea=new Fi,Vl=new Kt,Aa=new Yo;class fu extends L{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pl,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new pi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,vo),this.boundingSphere.expandByPoint(vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),t.ray.intersectsSphere(Ea)!==!1&&(Vl.copy(n).invert(),Aa.copy(t.ray).applyMatrix4(Vl),!(this.boundingBox!==null&&Aa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Aa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ye,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ud?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;kl.fromBufferAttribute(n.attributes.skinIndex,t),Gl.fromBufferAttribute(n.attributes.skinWeight,t),Bl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=Gl.getComponent(s);if(a!==0){const r=kl.getComponent(s);Hl.multiplyMatrices(i.bones[r].matrixWorld,i.boneInverses[r]),e.addScaledVector(pu.copy(Bl).applyMatrix4(Hl),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class wh extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}}class bh extends Ge{constructor(t=null,e=1,i=1,n,s,a,r,l,c=ii,d=ii,h,u){super(null,a,r,l,c,d,n,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wl=new Kt,mu=new Kt;class Qr{constructor(t=[],e=[]){this.uuid=Ci(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Kt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const r=t[s]?t[s].matrixWorld:mu;Wl.multiplyMatrices(r,e[s]),Wl.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Qr(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new bh(e,t,t,yi,Ri);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const s=t.bones[i];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new wh),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){const a=e[n];t.bones.push(a.uuid);const r=i[n];t.boneInverses.push(r.toArray())}return t}}class Ho extends Be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Jn=new Kt,Xl=new Kt,yo=[],ql=new pi,gu=new Kt,Fs=new L,Us=new Fi;class Eh extends L{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,gu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jn),ql.copy(t.boundingBox).applyMatrix4(Jn),this.boundingBox.union(ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jn),Us.copy(t.boundingSphere).applyMatrix4(Jn),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let r=0;r<i.length;r++)i[r]=n[a+r]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(i),t.ray.intersectsSphere(Us)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Jn),Xl.multiplyMatrices(i,Jn),Fs.matrixWorld=Xl,Fs.raycast(t,yo);for(let a=0,r=yo.length;a<r;a++){const l=yo[a];l.instanceId=s,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new bh(new Float32Array(n*this.count),n,this.count,qr,Ri));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=n*t;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ra=new I,xu=new I,vu=new ie;class hn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Ra.subVectors(i,e).cross(xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ra),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||vu.getNormalMatrix(t),n=this.coplanarPoint(Ra).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Sn=new Fi,_o=new I;class tl{constructor(t=new hn,e=new hn,i=new hn,n=new hn,s=new hn,a=new hn){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi){const i=this.planes,n=t.elements,s=n[0],a=n[1],r=n[2],l=n[3],c=n[4],d=n[5],h=n[6],u=n[7],p=n[8],g=n[9],x=n[10],m=n[11],f=n[12],M=n[13],v=n[14],y=n[15];if(i[0].setComponents(l-s,u-c,m-p,y-f).normalize(),i[1].setComponents(l+s,u+c,m+p,y+f).normalize(),i[2].setComponents(l+a,u+d,m+g,y+M).normalize(),i[3].setComponents(l-a,u-d,m-g,y-M).normalize(),i[4].setComponents(l-r,u-h,m-x,y-v).normalize(),e===qi)i[5].setComponents(l+r,u+h,m+x,y+v).normalize();else if(e===Go)i[5].setComponents(r,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sn)}intersectsSprite(t){return Sn.center.set(0,0,0),Sn.radius=.7071067811865476,Sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(_o.x=n.normal.x>0?t.max.x:t.min.x,_o.y=n.normal.y>0?t.max.y:t.min.y,_o.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ah extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vo=new I,Wo=new I,Yl=new Kt,Os=new Yo,Mo=new Fi,Ca=new I,Kl=new I;class el extends de{constructor(t=new Fe,e=new Ah){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Vo.fromBufferAttribute(e,n-1),Wo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Vo.distanceTo(Wo);t.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(n),Mo.radius+=s,t.ray.intersectsSphere(Mo)===!1)return;Yl.copy(n).invert(),Os.copy(t.ray).applyMatrix4(Yl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const f=d.getX(x),M=d.getX(x+1),v=To(this,t,Os,l,f,M);v&&e.push(v)}if(this.isLineLoop){const x=d.getX(g-1),m=d.getX(p),f=To(this,t,Os,l,x,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const f=To(this,t,Os,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){const x=To(this,t,Os,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function To(o,t,e,i,n,s){const a=o.geometry.attributes.position;if(Vo.fromBufferAttribute(a,n),Wo.fromBufferAttribute(a,s),e.distanceSqToSegment(Vo,Wo,Ca,Kl)>i)return;Ca.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(Ca);if(!(l<t.near||l>t.far))return{distance:l,point:Kl.clone().applyMatrix4(o.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:o}}const Zl=new I,$l=new I;class yu extends el{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Zl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Zl.distanceTo($l);t.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _u extends el{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class il extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const jl=new Kt,Fr=new Yo,So=new Fi,wo=new I;class Rh extends de{constructor(t=new Fe,e=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(n),So.radius+=s,t.ray.intersectsSphere(So)===!1)return;jl.copy(n).invert(),Fr.copy(t.ray).applyMatrix4(jl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,x=p;g<x;g++){const m=c.getX(g);wo.fromBufferAttribute(h,m),Jl(wo,m,l,n,t,e,this)}}else{const u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,x=p;g<x;g++)wo.fromBufferAttribute(h,g),Jl(wo,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Jl(o,t,e,i,n,s,a){const r=Fr.distanceSqToPoint(o);if(r<e){const l=new I;Fr.closestPointToPoint(o,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Rt extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ri extends Ge{constructor(t,e,i,n,s,a,r,l,c){super(t,e,i,n,s,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ch extends Ge{constructor(t,e,i,n,s,a,r,l,c,d=ns){if(d!==ns&&d!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===ns&&(i=In),i===void 0&&d===hs&&(i=cs),super(null,n,s,a,r,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:ii,this.minFilter=l!==void 0?l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class fs extends Fe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],a=[],r=[],l=[],c=new I,d=new kt;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const p=i+h/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),r.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wt extends Fe{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const d=[],h=[],u=[],p=[];let g=0;const x=[],m=i/2;let f=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(p,2));function M(){const y=new I,R=new I;let b=0;const w=(e-t)/i;for(let A=0;A<=s;A++){const T=[],_=A/s,C=_*(e-t)+t;for(let N=0;N<=n;N++){const B=N/n,F=B*l+r,k=Math.sin(F),X=Math.cos(F);R.x=C*k,R.y=-_*i+m,R.z=C*X,h.push(R.x,R.y,R.z),y.set(k,w,X).normalize(),u.push(y.x,y.y,y.z),p.push(B,1-_),T.push(g++)}x.push(T)}for(let A=0;A<n;A++)for(let T=0;T<s;T++){const _=x[T][A],C=x[T+1][A],N=x[T+1][A+1],B=x[T][A+1];(t>0||T!==0)&&(d.push(_,C,B),b+=3),(e>0||T!==s-1)&&(d.push(C,N,B),b+=3)}c.addGroup(f,b,0),f+=b}function v(y){const R=g,b=new kt,w=new I;let A=0;const T=y===!0?t:e,_=y===!0?1:-1;for(let N=1;N<=n;N++)h.push(0,m*_,0),u.push(0,_,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=n;N++){const F=N/n*l+r,k=Math.cos(F),X=Math.sin(F);w.x=T*X,w.y=m*_,w.z=T*k,h.push(w.x,w.y,w.z),u.push(0,_,0),b.x=k*.5+.5,b.y=X*.5*_+.5,p.push(b.x,b.y),g++}for(let N=0;N<n;N++){const B=R+N,F=C+N;y===!0?d.push(F,F+1,B):d.push(F+1,F,B),A+=3}c.addGroup(f,A,y===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gn extends wt{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,r=Math.PI*2){super(0,t,e,i,n,s,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(t){return new gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ko extends Fe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],a=[];r(n),c(i),d(),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(s.slice(),3)),this.setAttribute("uv",new Te(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const v=new I,y=new I,R=new I;for(let b=0;b<e.length;b+=3)p(e[b+0],v),p(e[b+1],y),p(e[b+2],R),l(v,y,R,M)}function l(M,v,y,R){const b=R+1,w=[];for(let A=0;A<=b;A++){w[A]=[];const T=M.clone().lerp(y,A/b),_=v.clone().lerp(y,A/b),C=b-A;for(let N=0;N<=C;N++)N===0&&A===b?w[A][N]=T:w[A][N]=T.clone().lerp(_,N/C)}for(let A=0;A<b;A++)for(let T=0;T<2*(b-A)-1;T++){const _=Math.floor(T/2);T%2===0?(u(w[A][_+1]),u(w[A+1][_]),u(w[A][_])):(u(w[A][_+1]),u(w[A+1][_+1]),u(w[A+1][_]))}}function c(M){const v=new I;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(M),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function d(){const M=new I;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];const y=m(M)/2/Math.PI+.5,R=f(M)/Math.PI+.5;a.push(y,1-R)}g(),h()}function h(){for(let M=0;M<a.length;M+=6){const v=a[M+0],y=a[M+2],R=a[M+4],b=Math.max(v,y,R),w=Math.min(v,y,R);b>.9&&w<.1&&(v<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function p(M,v){const y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){const M=new I,v=new I,y=new I,R=new I,b=new kt,w=new kt,A=new kt;for(let T=0,_=0;T<s.length;T+=9,_+=6){M.set(s[T+0],s[T+1],s[T+2]),v.set(s[T+3],s[T+4],s[T+5]),y.set(s[T+6],s[T+7],s[T+8]),b.set(a[_+0],a[_+1]),w.set(a[_+2],a[_+3]),A.set(a[_+4],a[_+5]),R.copy(M).add(v).add(y).divideScalar(3);const C=m(R);x(b,_+0,M,C),x(w,_+2,v,C),x(A,_+4,y,C)}}function x(M,v,y,R){R<0&&M.x===1&&(a[v]=M.x-1),y.x===0&&y.z===0&&(a[v]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.vertices,t.indices,t.radius,t.details)}}class Xo extends Ko{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xo(t.radius,t.detail)}}class $i extends Ko{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $i(t.radius,t.detail)}}class Ue extends Fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,a=e/2,r=Math.floor(i),l=Math.floor(n),c=r+1,d=l+1,h=t/r,u=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<d;f++){const M=f*u-a;for(let v=0;v<c;v++){const y=v*h-s;g.push(y,-M,0),x.push(0,0,1),m.push(v/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<r;M++){const v=M+c*f,y=M+c*(f+1),R=M+1+c*(f+1),b=M+1+c*f;p.push(v,y,b),p.push(y,R,b)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ii extends Fe{constructor(t=.5,e=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],d=[];let h=t;const u=(e-t)/n,p=new I,g=new kt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let x=0;x<n;x++){const m=x*(i+1);for(let f=0;f<i;f++){const M=f+m,v=M,y=M+i+1,R=M+i+2,b=M+1;r.push(v,y,b),r.push(y,R,b)}}this.setIndex(r),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ze extends Fe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const d=[],h=new I,u=new I,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const M=[],v=f/i;let y=0;f===0&&a===0?y=.5/e:f===i&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const b=R/e;h.x=-t*Math.cos(n+b*s)*Math.sin(a+v*r),h.y=t*Math.cos(a+v*r),h.z=t*Math.sin(n+b*s)*Math.sin(a+v*r),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(b+y,1-v),M.push(c++)}d.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){const v=d[f][M+1],y=d[f][M],R=d[f+1][M],b=d[f+1][M+1];(f!==0||a>0)&&p.push(v,y,b),(f!==i-1||l<Math.PI)&&p.push(y,R,b)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xn extends Fe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],r=[],l=[],c=[],d=new I,h=new I,u=new I;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const x=g/n*s,m=p/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),r.push(h.x,h.y,h.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const x=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,M=(n+1)*p+g;a.push(x,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class nl extends Fe{constructor(t=1,e=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);const r=[],l=[],c=[],d=[],h=new I,u=new I,p=new I,g=new I,x=new I,m=new I,f=new I;for(let v=0;v<=i;++v){const y=v/i*s*Math.PI*2;M(y,s,a,t,p),M(y+.01,s,a,t,g),m.subVectors(g,p),f.addVectors(g,p),x.crossVectors(m,f),f.crossVectors(x,m),x.normalize(),f.normalize();for(let R=0;R<=n;++R){const b=R/n*Math.PI*2,w=-e*Math.cos(b),A=e*Math.sin(b);h.x=p.x+(w*f.x+A*x.x),h.y=p.y+(w*f.y+A*x.y),h.z=p.z+(w*f.z+A*x.z),l.push(h.x,h.y,h.z),u.subVectors(h,p).normalize(),c.push(u.x,u.y,u.z),d.push(v/i),d.push(R/n)}}for(let v=1;v<=i;v++)for(let y=1;y<=n;y++){const R=(n+1)*(v-1)+(y-1),b=(n+1)*v+(y-1),w=(n+1)*v+y,A=(n+1)*(v-1)+y;r.push(R,b,A),r.push(b,w,A)}this.setIndex(r),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(d,2));function M(v,y,R,b,w){const A=Math.cos(v),T=Math.sin(v),_=R/y*v,C=Math.cos(_);w.x=b*(2+C)*.5*A,w.y=b*(2+C)*T*.5,w.z=b*Math.sin(_)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Mu extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nt extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xe extends nt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Tu extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Su extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function bo(o,t,e){return!o||!e&&o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function wu(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function bu(o){function t(n,s){return o[n]-o[s]}const e=o.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function Ql(o,t,e){const i=o.length,n=new o.constructor(i);for(let s=0,a=0;a!==i;++s){const r=e[s]*t;for(let l=0;l!==t;++l)n[a++]=o[r+l]}return n}function Ph(o,t,e,i){let n=1,s=o[0];for(;s!==void 0&&s[i]===void 0;)s=o[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(t.push(s.time),e.push.apply(e,a)),s=o[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=o[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(t.push(s.time),e.push(a)),s=o[n++];while(s!==void 0)}class $s{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let r=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){const r=e[1];t<r&&(i=2,s=r);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){const r=i+a>>>1;t<e[r]?a=r:i=r+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Eu extends $s{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(t,e,i){const n=this.parameterPositions;let s=t-2,a=t+1,r=n[s],l=n[a];if(r===void 0)switch(this.getSettings_().endingStart){case ml:s=t,r=2*e-i;break;case gl:s=n.length-2,r=e+n[s]-n[s+1];break;default:s=t,r=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ml:a=t,l=2*i-e;break;case gl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}const c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-r),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(t,e,i,n){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=t*r,c=l-r,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let R=0;R!==r;++R)s[R]=f*a[d+R]+M*a[c+R]+v*a[l+R]+y*a[h+R];return s}}class Au extends $s{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=t*r,c=l-r,d=(i-e)/(n-e),h=1-d;for(let u=0;u!==r;++u)s[u]=a[c+u]*h+a[l+u]*d;return s}}class Ru extends $s{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ui{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};const n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ys:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){const i=this.times,n=i.length;let s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);const r=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let r=0;r!==s;r++){const l=i[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,a),t=!1;break}a=l}if(n!==void 0&&wu(n))for(let r=0,l=n.length;r!==l;++r){const c=n[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===oa,s=t.length-1;let a=1;for(let r=1;r<s;++r){let l=!1;const c=t[r],d=t[r+1];if(c!==d&&(r!==1||c!==t[0]))if(n)l=!0;else{const h=r*i,u=h-i,p=h+i;for(let g=0;g!==i;++g){const x=e[h+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(r!==a){t[a]=t[r];const h=r*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[h+p]}++a}}if(s>0){t[a]=t[s];for(let r=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[r+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Ys;class _s extends Ui{constructor(t,e,i){super(t,e,i)}}_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=qs;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;class Ih extends Ui{}Ih.prototype.ValueTypeName="color";class ms extends Ui{}ms.prototype.ValueTypeName="number";class Cu extends $s{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=(i-e)/(n-e);let c=t*r;for(let d=c+r;c!==d;c+=4)Qi.slerpFlat(s,0,a,c-r,a,c,l);return s}}class gs extends Ui{InterpolantFactoryMethodLinear(t){return new Cu(this.times,this.values,this.getValueSize(),t)}}gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ms extends Ui{constructor(t,e,i){super(t,e,i)}}Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=qs;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends Ui{}xs.prototype.ValueTypeName="vector";class Pu{constructor(t="",e=-1,i=[],n=pd){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=Ci(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,n=1/(t.fps||1);for(let a=0,r=i.length;a!==r;++a)e.push(Lu(i[a]).scale(n));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,a=i.length;s!==a;++s)e.push(Ui.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(t,e,i,n){const s=e.length,a=[];for(let r=0;r<s;r++){let l=[],c=[];l.push((r+s-1)%s,r,(r+1)%s),c.push(0,1,0);const d=bu(l);l=Ql(l,1,d),c=Ql(c,1,d),!n&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new ms(".morphTargetInfluences["+e[r].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const n={},s=/^([\w-]*?)([\d]+)$/;for(let r=0,l=t.length;r<l;r++){const c=t[r],d=c.name.match(s);if(d&&d.length>1){const h=d[1];let u=n[h];u||(n[h]=u=[]),u.push(c)}}const a=[];for(const r in n)a.push(this.CreateFromMorphTargetSequence(r,n[r],e,i));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(h,u,p,g,x){if(p.length!==0){const m=[],f=[];Ph(p,m,f,g),m.length!==0&&x.push(new h(u,m,f))}},n=[],s=t.name||"default",a=t.fps||30,r=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let h=0;h<c.length;h++){const u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const p={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)p[u[g].morphTargets[x]]=-1;for(const x in p){const m=[],f=[];for(let M=0;M!==u[g].morphTargets.length;++M){const v=u[g];m.push(v.time),f.push(v.morphTarget===x?1:0)}n.push(new ms(".morphTargetInfluence["+x+"]",m,f))}l=p.length*a}else{const p=".bones["+e[h].name+"]";i(xs,p+".position",u,"pos",n),i(gs,p+".quaternion",u,"rot",n),i(xs,p+".scale",u,"scl",n)}}return n.length===0?null:new this(s,l,n,r)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,n=t.length;i!==n;++i){const s=this.tracks[i];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Iu(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return Ih;case"quaternion":return gs;case"bool":case"boolean":return _s;case"string":return Ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Lu(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Iu(o.type);if(o.times===void 0){const e=[],i=[];Ph(o.keys,e,i,"value"),o.times=e,o.values=i}return t.parse!==void 0?t.parse(o):new t(o.name,o.times,o.values,o.interpolation)}const pn={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Du{constructor(t,e,i){const n=this;let s=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(d){r++,s===!1&&n.onStart!==void 0&&n.onStart(d,a,r),s=!0},this.itemEnd=function(d){a++,n.onProgress!==void 0&&n.onProgress(d,a,r),a===r&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const Nu=new Du;class Ts{constructor(t){this.manager=t!==void 0?t:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class Fu extends Error{constructor(t,e){super(t),this.response=e}}class Lh extends Ts{constructor(t){super(t)}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=pn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Hi[t]!==void 0){Hi[t].push({onLoad:e,onProgress:i,onError:n});return}Hi[t]=[],Hi[t].push({onLoad:e,onProgress:i,onError:n});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),r=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Hi[t],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0;let x=0;const m=new ReadableStream({start(f){M();function M(){h.read().then(({done:v,value:y})=>{if(v)f.close();else{x+=y.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let b=0,w=d.length;b<w;b++){const A=d[b];A.onProgress&&A.onProgress(R)}f.enqueue(y),M()}},v=>{f.error(v)})}}});return new Response(m)}else throw new Fu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,r));case"json":return c.json();default:if(r===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(r),u=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{pn.add(t,c);const d=Hi[t];delete Hi[t];for(let h=0,u=d.length;h<u;h++){const p=d[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const d=Hi[t];if(d===void 0)throw this.manager.itemError(t),c;delete Hi[t];for(let h=0,u=d.length;h<u;h++){const p=d[h];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Uu extends Ts{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=pn.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const r=Ks("img");function l(){d(),pn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(h){d(),n&&n(h),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(t),r.src=t,r}}class Ou extends Ts{constructor(t){super(t)}load(t,e,i,n){const s=new Ge,a=new Uu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){s.image=r,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}}class Zo extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zu extends Zo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pa=new Kt,tc=new I,ec=new I;class sl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(tc),ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ec),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bu extends sl{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=ds*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Dh extends Zo{constructor(t,e,i=0,n=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Bu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ic=new Kt,zs=new I,Ia=new I;class ku extends sl{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),zs.setFromMatrixPosition(t.matrixWorld),i.position.copy(zs),Ia.copy(i.position),Ia.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ia),i.updateMatrixWorld(),n.makeTranslation(-zs.x,-zs.y,-zs.z),ic.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic)}}class Mi extends Zo{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $o extends vh{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,a=i+t,r=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gu extends sl{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ur extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ws{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let i=0,n=t.length;i<n;i++)e+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Hu extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Vu extends Ts{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=pn.get(t);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{n&&n(c)});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader;const l=fetch(t,r).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return pn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){n&&n(c),pn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});pn.add(t,l),s.manager.itemStart(t)}}class Wu extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=nc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function nc(){return performance.now()}const ol="\\[\\]\\.:\\/",qu=new RegExp("["+ol+"]","g"),al="[^"+ol+"]",Yu="[^"+ol.replace("\\.","")+"]",Ku=/((?:WC+[\/:])*)/.source.replace("WC",al),Zu=/(WCOD+)?/.source.replace("WCOD",Yu),$u=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),ju=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),Ju=new RegExp("^"+Ku+Zu+$u+ju+"$"),Qu=["material","materials","bones","map"];class tp{constructor(t,e,i){const n=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class Re{constructor(t,e,i){this.path=e,this.parsedPath=i||Re.parseTrackName(e),this.node=Re.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new Re.Composite(t,e,i):new Re(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qu,"")}static parseTrackName(t){const e=Ju.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const s=i.nodeName.substring(n+1);Qu.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(s){for(let a=0;a<s.length;a++){const r=s[a];if(r.name===e||r.uuid===e)return r;const l=i(r.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,n=e.propertyName;let s=e.propertyIndex;if(t||(t=Re.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[n];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Re.Composite=tp;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function sc(o,t,e,i){const n=ep(i);switch(e){case eh:return o*t;case nh:return o*t;case sh:return o*t*2;case qr:return o*t/n.components*n.byteLength;case Yr:return o*t/n.components*n.byteLength;case oh:return o*t*2/n.components*n.byteLength;case Kr:return o*t*2/n.components*n.byteLength;case ih:return o*t*3/n.components*n.byteLength;case yi:return o*t*4/n.components*n.byteLength;case Zr:return o*t*4/n.components*n.byteLength;case Do:case No:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Uo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case lr:case hr:return Math.max(o,16)*Math.max(t,8)/4;case rr:case cr:return Math.max(o,8)*Math.max(t,8)/2;case dr:case ur:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case pr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case fr:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case mr:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case gr:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case xr:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case vr:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case yr:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case _r:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Mr:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Tr:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Sr:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case wr:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case br:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Er:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Ar:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Oo:case Rr:case Cr:return Math.ceil(o/4)*Math.ceil(t/4)*16;case ah:case Pr:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Ir:case Lr:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ep(o){switch(o){case Ji:case Jc:return{byteLength:1,components:1};case Xs:case Qc:case Di:return{byteLength:2,components:1};case Wr:case Xr:return{byteLength:2,components:4};case In:case Vr:case Ri:return{byteLength:4,components:1};case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nh(){let o=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=o.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=o.requestAnimationFrame(n),t=!0)},stop:function(){o.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function ip(o){const t=new WeakMap;function e(r,l){const c=r.array,d=r.usage,h=c.byteLength,u=o.createBuffer();o.bindBuffer(l,u),o.bufferData(l,c,d),r.onUploadCallback();let p;if(c instanceof Float32Array)p=o.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=o.HALF_FLOAT:p=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=o.SHORT;else if(c instanceof Uint32Array)p=o.UNSIGNED_INT;else if(c instanceof Int32Array)p=o.INT;else if(c instanceof Int8Array)p=o.BYTE;else if(c instanceof Uint8Array)p=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function i(r,l,c){const d=l.array,h=l.updateRanges;if(o.bindBuffer(c,r),h.length===0)o.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];o.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(o.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=t.get(r);(!d||d.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:a}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tf=`PhysicalMaterial material;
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
#endif`,ef=`struct PhysicalMaterial {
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
}`,nf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pf=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`#ifdef USE_MORPHTARGETS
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
#endif`,_f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ef=`#ifdef USE_NORMALMAP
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
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,_m=`#define LAMBERT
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
}`,Mm=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,bm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:np,alphahash_pars_fragment:sp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:rp,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:dp,batching_vertex:up,begin_vertex:pp,beginnormal_vertex:fp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:Mp,color_fragment:Tp,color_pars_fragment:Sp,color_pars_vertex:wp,color_vertex:bp,common:Ep,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Pp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Np,envmap_fragment:Fp,envmap_common_pars_fragment:Up,envmap_pars_fragment:Op,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Zp,envmap_vertex:Bp,fog_vertex:kp,fog_pars_vertex:Gp,fog_fragment:Hp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Kp,lights_toon_fragment:$p,lights_toon_pars_fragment:jp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:tf,lights_physical_pars_fragment:ef,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:of,logdepthbuf_fragment:af,logdepthbuf_pars_fragment:rf,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:hf,map_pars_fragment:df,map_particle_fragment:uf,map_particle_pars_fragment:pf,metalnessmap_fragment:ff,metalnessmap_pars_fragment:mf,morphinstance_vertex:gf,morphcolor_vertex:xf,morphnormal_vertex:vf,morphtarget_pars_vertex:yf,morphtarget_vertex:_f,normal_fragment_begin:Mf,normal_fragment_maps:Tf,normal_pars_fragment:Sf,normal_pars_vertex:wf,normal_vertex:bf,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:Rf,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:Pf,opaque_fragment:If,packing:Lf,premultiplied_alpha_fragment:Df,project_vertex:Nf,dithering_fragment:Ff,dithering_pars_fragment:Uf,roughnessmap_fragment:Of,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Bf,shadowmap_pars_vertex:kf,shadowmap_vertex:Gf,shadowmask_pars_fragment:Hf,skinbase_vertex:Vf,skinning_pars_vertex:Wf,skinning_vertex:Xf,skinnormal_vertex:qf,specularmap_fragment:Yf,specularmap_pars_fragment:Kf,tonemapping_fragment:Zf,tonemapping_pars_fragment:$f,transmission_fragment:jf,transmission_pars_fragment:Jf,uv_pars_fragment:Qf,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:im,background_vert:nm,background_frag:sm,backgroundCube_vert:om,backgroundCube_frag:am,cube_vert:rm,cube_frag:lm,depth_vert:cm,depth_frag:hm,distanceRGBA_vert:dm,distanceRGBA_frag:um,equirect_vert:pm,equirect_frag:fm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:xm,meshbasic_frag:vm,meshlambert_vert:ym,meshlambert_frag:_m,meshmatcap_vert:Mm,meshmatcap_frag:Tm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:bm,meshphong_frag:Em,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Pm,points_vert:Im,points_frag:Lm,shadow_vert:Dm,shadow_frag:Nm,sprite_vert:Fm,sprite_frag:Um},yt={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Li={basic:{uniforms:ei([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:ei([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new tt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:ei([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:ei([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:ei([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new tt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:ei([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:ei([yt.points,yt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:ei([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:ei([yt.common,yt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:ei([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:ei([yt.sprite,yt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:ei([yt.common,yt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:ei([yt.lights,yt.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Li.physical={uniforms:ei([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Eo={r:0,b:0,g:0},wn=new Ni,Om=new Kt;function zm(o,t,e,i,n,s,a){const r=new tt(0);let l=s===!0?0:1,c,d,h=null,u=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1;const R=g(v);R===null?f(r,l):R&&R.isColor&&(f(R,1),y=!0);const b=o.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(o.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(v,y){const R=g(y);R&&(R.isCubeTexture||R.mapping===qo)?(d===void 0&&(d=new L(new et(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:us(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),wn.copy(y.backgroundRotation),wn.x*=-1,wn.y*=-1,wn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(wn)),d.material.toneMapped=pe.getTransfer(R.colorSpace)!==Ee,(h!==R||u!==R.version||p!==o.toneMapping)&&(d.material.needsUpdate=!0,h=R,u=R.version,p=o.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new L(new Ue(2,2),new Pe({name:"BackgroundMaterial",uniforms:us(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pe.getTransfer(R.colorSpace)!==Ee,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||u!==R.version||p!==o.toneMapping)&&(c.material.needsUpdate=!0,h=R,u=R.version,p=o.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,y){v.getRGB(Eo,xh(o)),i.buffers.color.setClear(Eo.r,Eo.g,Eo.b,y,a)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(v,y=1){r.set(v),l=y,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(r,l)},render:x,addToRenderList:m,dispose:M}}function Bm(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,a=!1;function r(_,C,N,B,F){let k=!1;const X=h(B,N,C);s!==X&&(s=X,c(s.object)),k=p(_,B,N,F),k&&g(_,B,N,F),F!==null&&t.update(F,o.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(_,C,N,B),F!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return o.createVertexArray()}function c(_){return o.bindVertexArray(_)}function d(_){return o.deleteVertexArray(_)}function h(_,C,N){const B=N.wireframe===!0;let F=i[_.id];F===void 0&&(F={},i[_.id]=F);let k=F[C.id];k===void 0&&(k={},F[C.id]=k);let X=k[B];return X===void 0&&(X=u(l()),k[B]=X),X}function u(_){const C=[],N=[],B=[];for(let F=0;F<e;F++)C[F]=0,N[F]=0,B[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:B,object:_,attributes:{},index:null}}function p(_,C,N,B){const F=s.attributes,k=C.attributes;let X=0;const $=N.getAttributes();for(const H in $)if($[H].location>=0){const mt=F[H];let St=k[H];if(St===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(St=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(St=_.instanceColor)),mt===void 0||mt.attribute!==St||St&&mt.data!==St.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function g(_,C,N,B){const F={},k=C.attributes;let X=0;const $=N.getAttributes();for(const H in $)if($[H].location>=0){let mt=k[H];mt===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor));const St={};St.attribute=mt,mt&&mt.data&&(St.data=mt.data),F[H]=St,X++}s.attributes=F,s.attributesNum=X,s.index=B}function x(){const _=s.newAttributes;for(let C=0,N=_.length;C<N;C++)_[C]=0}function m(_){f(_,0)}function f(_,C){const N=s.newAttributes,B=s.enabledAttributes,F=s.attributeDivisors;N[_]=1,B[_]===0&&(o.enableVertexAttribArray(_),B[_]=1),F[_]!==C&&(o.vertexAttribDivisor(_,C),F[_]=C)}function M(){const _=s.newAttributes,C=s.enabledAttributes;for(let N=0,B=C.length;N<B;N++)C[N]!==_[N]&&(o.disableVertexAttribArray(N),C[N]=0)}function v(_,C,N,B,F,k,X){X===!0?o.vertexAttribIPointer(_,C,N,F,k):o.vertexAttribPointer(_,C,N,B,F,k)}function y(_,C,N,B){x();const F=B.attributes,k=N.getAttributes(),X=C.defaultAttributeValues;for(const $ in k){const H=k[$];if(H.location>=0){let lt=F[$];if(lt===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),lt!==void 0){const mt=lt.normalized,St=lt.itemSize,Xt=t.get(lt);if(Xt===void 0)continue;const Zt=Xt.buffer,q=Xt.type,rt=Xt.bytesPerElement,at=q===o.INT||q===o.UNSIGNED_INT||lt.gpuType===Vr;if(lt.isInterleavedBufferAttribute){const dt=lt.data,Pt=dt.stride,Bt=lt.offset;if(dt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<H.locationSize;Vt++)f(H.location+Vt,dt.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Vt=0;Vt<H.locationSize;Vt++)m(H.location+Vt);o.bindBuffer(o.ARRAY_BUFFER,Zt);for(let Vt=0;Vt<H.locationSize;Vt++)v(H.location+Vt,St/H.locationSize,q,mt,Pt*rt,(Bt+St/H.locationSize*Vt)*rt,at)}else{if(lt.isInstancedBufferAttribute){for(let dt=0;dt<H.locationSize;dt++)f(H.location+dt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let dt=0;dt<H.locationSize;dt++)m(H.location+dt);o.bindBuffer(o.ARRAY_BUFFER,Zt);for(let dt=0;dt<H.locationSize;dt++)v(H.location+dt,St/H.locationSize,q,mt,St*rt,St/H.locationSize*dt*rt,at)}}else if(X!==void 0){const mt=X[$];if(mt!==void 0)switch(mt.length){case 2:o.vertexAttrib2fv(H.location,mt);break;case 3:o.vertexAttrib3fv(H.location,mt);break;case 4:o.vertexAttrib4fv(H.location,mt);break;default:o.vertexAttrib1fv(H.location,mt)}}}}M()}function R(){A();for(const _ in i){const C=i[_];for(const N in C){const B=C[N];for(const F in B)d(B[F].object),delete B[F];delete C[N]}delete i[_]}}function b(_){if(i[_.id]===void 0)return;const C=i[_.id];for(const N in C){const B=C[N];for(const F in B)d(B[F].object),delete B[F];delete C[N]}delete i[_.id]}function w(_){for(const C in i){const N=i[C];if(N[_.id]===void 0)continue;const B=N[_.id];for(const F in B)d(B[F].object),delete B[F];delete N[_.id]}}function A(){T(),a=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:A,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function km(o,t,e){let i;function n(c){i=c}function s(c,d){o.drawArrays(i,c,d),e.update(d,i,1)}function a(c,d,h){h!==0&&(o.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function r(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,i,1)}function l(c,d,h,u){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x]*u[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Gm(o,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=o.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(w){return!(w!==yi&&i.convert(w)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(w){const A=w===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ji&&i.convert(w)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ri&&!A)}function l(w){if(w==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),f=o.getParameter(o.MAX_VERTEX_ATTRIBS),M=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),v=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:R,maxSamples:b}}function Hm(o){const t=this;let e=null,i=0,n=!1,s=!1;const a=new hn,r=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||n;return n=u,i=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=o.get(h);if(!n||g===null||g.length===0||s&&!m)s?d(null):c();else{const M=s?0:i,v=M*4;let y=f.clippingState||null;l.value=y,y=d(g,u,v,p);for(let R=0;R!==v;++R)y[R]=e[R];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,p,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,M=u.matrixWorldInverse;r.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,y=p;v!==x;++v,y+=4)a.copy(h[v]).applyMatrix4(M,r),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Vm(o){let t=new WeakMap;function e(a,r){return r===or?a.mapping=rs:r===ar&&(a.mapping=ls),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===or||r===ar)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new uu(l.height);return c.fromEquirectangularTexture(o,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const r=a.target;r.removeEventListener("dispose",n);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const es=4,oc=[.125,.215,.35,.446,.526,.582],Pn=20,La=new $o,ac=new tt;let Da=null,Na=0,Fa=0,Ua=!1;const Rn=(1+Math.sqrt(5))/2,Qn=1/Rn,rc=[new I(-Rn,Qn,0),new I(Rn,Qn,0),new I(-Qn,0,Rn),new I(Qn,0,Rn),new I(0,Rn,-Qn),new I(0,Rn,Qn),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Or{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Da=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Na,Fa),this._renderer.xr.enabled=Ua,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Di,format:yi,colorSpace:ni,depthBuffer:!1},n=lc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wm(s)),this._blurMaterial=Xm(s,t,e)}return n}_compileMaterial(t){const e=new L(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,i,n){const r=new Ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(ac),d.toneMapping=mn,d.autoClear=!1;const p=new Ht({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new L(new et,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(ac),x=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(r.up.set(0,l[f],0),r.lookAt(c[f],0,0)):M===1?(r.up.set(0,0,l[f]),r.lookAt(0,c[f],0)):(r.up.set(0,l[f],0),r.lookAt(0,0,c[f]));const v=this._cubeSize;Ao(n,M*v,f>2?v:0,v,v),d.setRenderTarget(n),x&&d.render(g,r),d.render(t,r)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===rs||t.mapping===ls;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cc());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new L(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Ao(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,La)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=rc[(n-s-1)%rc.length];this._blur(t,s-1,s,a,r)}e.autoClear=i}_blur(t,e,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new L(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Pn-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):Pn;m>Pn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pn}`);const f=[];let M=0;for(let w=0;w<Pn;++w){const A=w/x,T=Math.exp(-A*A/2);f.push(T),w===0?M+=T:w<m&&(M+=2*T)}for(let w=0;w<f.length;w++)f[w]=f[w]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;const y=this._sizeLods[n],R=3*y*(n>v-es?n-v+es:0),b=4*(this._cubeSize-y);Ao(e,R,b,3*y,2*y),l.setRenderTarget(e),l.render(h,La)}}function Wm(o){const t=[],e=[],i=[];let n=o;const s=o-es+1+oc.length;for(let a=0;a<s;a++){const r=Math.pow(2,n);e.push(r);let l=1/r;a>o-es?l=oc[a-o+es-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,x=3,m=2,f=1,M=new Float32Array(x*g*p),v=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,A=b>2?0:-1,T=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];M.set(T,x*g*b),v.set(u,m*g*b);const _=[b,b,b,b,b,b];y.set(_,f*g*b)}const R=new Fe;R.setAttribute("position",new Be(M,x)),R.setAttribute("uv",new Be(v,m)),R.setAttribute("faceIndex",new Be(y,f)),t.push(R),n>es&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function lc(o,t,e){const i=new _i(o,t,e);return i.texture.mapping=qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(o,t,e,i,n){o.viewport.set(t,e,i,n),o.scissor.set(t,e,i,n)}function Xm(o,t,e){const i=new Float32Array(Pn),n=new I(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:Pn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function cc(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function hc(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function qm(o){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===or||l===ar,d=l===rs||l===ls;if(c||d){let h=t.get(r);const u=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Or(o)),h=c?e.fromEquirectangular(r,h):e.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),h.texture;if(h!==void 0)return h.texture;{const p=r.image;return c&&p&&p.height>0||d&&p&&n(p)?(e===null&&(e=new Or(o)),h=c?e.fromEquirectangular(r):e.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),r.addEventListener("dispose",s),h.texture):null}}}return r}function n(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ym(o){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=o.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&ts("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Km(o,t,e,i){const n={},s=new WeakMap;function a(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete n[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(h,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)t.update(u[p],o.ARRAY_BUFFER)}function c(h){const u=[],p=h.index,g=h.attributes.position;let x=0;if(p!==null){const M=p.array;x=p.version;for(let v=0,y=M.length;v<y;v+=3){const R=M[v+0],b=M[v+1],w=M[v+2];u.push(R,b,b,w,w,R)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,y=M.length/3-1;v<y;v+=3){const R=v+0,b=v+1,w=v+2;u.push(R,b,b,w,w,R)}}else return;const m=new(hh(u)?gh:mh)(u,1);m.version=x;const f=s.get(h);f&&t.remove(f),s.set(h,m)}function d(h){const u=s.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:r,update:l,getWireframeAttribute:d}}function Zm(o,t,e){let i;function n(u){i=u}let s,a;function r(u){s=u.type,a=u.bytesPerElement}function l(u,p){o.drawElements(i,p,s,u*a),e.update(p,i,1)}function c(u,p,g){g!==0&&(o.drawElementsInstanced(i,p,s,u*a,g),e.update(p,i,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function h(u,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,x,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*x[M];e.update(f,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function $m(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,r){switch(e.calls++,a){case o.TRIANGLES:e.triangles+=r*(s/3);break;case o.LINES:e.lines+=r*(s/2);break;case o.LINE_STRIP:e.lines+=r*(s-1);break;case o.LINE_LOOP:e.lines+=r*s;break;case o.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function jm(o,t,e){const i=new WeakMap,n=new ye;function s(a,r,l){const c=a.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(r);if(u===void 0||u.count!==h){let _=function(){A.dispose(),i.delete(r),r.removeEventListener("dispose",_)};var p=_;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],v=r.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let R=r.attributes.position.count*y,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*b*4*h),A=new uh(w,R,b,h);A.type=Ri,A.needsUpdate=!0;const T=y*4;for(let C=0;C<h;C++){const N=f[C],B=M[C],F=v[C],k=R*b*4*C;for(let X=0;X<N.count;X++){const $=X*T;g===!0&&(n.fromBufferAttribute(N,X),w[k+$+0]=n.x,w[k+$+1]=n.y,w[k+$+2]=n.z,w[k+$+3]=0),x===!0&&(n.fromBufferAttribute(B,X),w[k+$+4]=n.x,w[k+$+5]=n.y,w[k+$+6]=n.z,w[k+$+7]=0),m===!0&&(n.fromBufferAttribute(F,X),w[k+$+8]=n.x,w[k+$+9]=n.y,w[k+$+10]=n.z,w[k+$+11]=F.itemSize===4?n.w:1)}}u={count:h,texture:A,size:new kt(R,b)},i.set(r,u),r.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(o,"morphTargetBaseInfluence",x),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:s}}function Jm(o,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return h}function a(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Fh=new Ge,dc=new Ch(1,1),Uh=new uh,Oh=new jd,zh=new yh,uc=[],pc=[],fc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function Ss(o,t,e){const i=o[0];if(i<=0||i>0)return o;const n=t*e;let s=uc[n];if(s===void 0&&(s=new Float32Array(n),uc[n]=s),t!==0){i.toArray(s,0);for(let a=1,r=0;a!==t;++a)r+=e,o[a].toArray(s,r)}return s}function He(o,t){if(o.length!==t.length)return!1;for(let e=0,i=o.length;e<i;e++)if(o[e]!==t[e])return!1;return!0}function Ve(o,t){for(let e=0,i=t.length;e<i;e++)o[e]=t[e]}function jo(o,t){let e=pc[t];e===void 0&&(e=new Int32Array(t),pc[t]=e);for(let i=0;i!==t;++i)e[i]=o.allocateTextureUnit();return e}function Qm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function t0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;o.uniform2fv(this.addr,t),Ve(e,t)}}function e0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;o.uniform3fv(this.addr,t),Ve(e,t)}}function i0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;o.uniform4fv(this.addr,t),Ve(e,t)}}function n0(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;gc.set(i),o.uniformMatrix2fv(this.addr,!1,gc),Ve(e,i)}}function s0(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;mc.set(i),o.uniformMatrix3fv(this.addr,!1,mc),Ve(e,i)}}function o0(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;fc.set(i),o.uniformMatrix4fv(this.addr,!1,fc),Ve(e,i)}}function a0(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function r0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;o.uniform2iv(this.addr,t),Ve(e,t)}}function l0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;o.uniform3iv(this.addr,t),Ve(e,t)}}function c0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;o.uniform4iv(this.addr,t),Ve(e,t)}}function h0(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function d0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;o.uniform2uiv(this.addr,t),Ve(e,t)}}function u0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;o.uniform3uiv(this.addr,t),Ve(e,t)}}function p0(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;o.uniform4uiv(this.addr,t),Ve(e,t)}}function f0(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);let s;this.type===o.SAMPLER_2D_SHADOW?(dc.compareFunction=ch,s=dc):s=Fh,e.setTexture2D(t||s,n)}function m0(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Oh,n)}function g0(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||zh,n)}function x0(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Uh,n)}function v0(o){switch(o){case 5126:return Qm;case 35664:return t0;case 35665:return e0;case 35666:return i0;case 35674:return n0;case 35675:return s0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return r0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return d0;case 36295:return u0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return x0}}function y0(o,t){o.uniform1fv(this.addr,t)}function _0(o,t){const e=Ss(t,this.size,2);o.uniform2fv(this.addr,e)}function M0(o,t){const e=Ss(t,this.size,3);o.uniform3fv(this.addr,e)}function T0(o,t){const e=Ss(t,this.size,4);o.uniform4fv(this.addr,e)}function S0(o,t){const e=Ss(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function w0(o,t){const e=Ss(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function b0(o,t){const e=Ss(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function E0(o,t){o.uniform1iv(this.addr,t)}function A0(o,t){o.uniform2iv(this.addr,t)}function R0(o,t){o.uniform3iv(this.addr,t)}function C0(o,t){o.uniform4iv(this.addr,t)}function P0(o,t){o.uniform1uiv(this.addr,t)}function I0(o,t){o.uniform2uiv(this.addr,t)}function L0(o,t){o.uniform3uiv(this.addr,t)}function D0(o,t){o.uniform4uiv(this.addr,t)}function N0(o,t,e){const i=this.cache,n=t.length,s=jo(e,n);He(i,s)||(o.uniform1iv(this.addr,s),Ve(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Fh,s[a])}function F0(o,t,e){const i=this.cache,n=t.length,s=jo(e,n);He(i,s)||(o.uniform1iv(this.addr,s),Ve(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Oh,s[a])}function U0(o,t,e){const i=this.cache,n=t.length,s=jo(e,n);He(i,s)||(o.uniform1iv(this.addr,s),Ve(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||zh,s[a])}function O0(o,t,e){const i=this.cache,n=t.length,s=jo(e,n);He(i,s)||(o.uniform1iv(this.addr,s),Ve(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Uh,s[a])}function z0(o){switch(o){case 5126:return y0;case 35664:return _0;case 35665:return M0;case 35666:return T0;case 35674:return S0;case 35675:return w0;case 35676:return b0;case 5124:case 35670:return E0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return I0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return O0}}class B0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v0(e.type)}}class k0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z0(e.type)}}class G0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function xc(o,t){o.seq.push(t),o.map[t.id]=t}function H0(o,t,e){const i=o.name,n=i.length;for(Oa.lastIndex=0;;){const s=Oa.exec(i),a=Oa.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===n){xc(e,c===void 0?new B0(r,o,t):new k0(r,o,t));break}else{let h=e.map[r];h===void 0&&(h=new G0(r),xc(e,h)),e=h}}}class zo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);H0(s,a,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function vc(o,t,e){const i=o.createShader(t);return o.shaderSource(i,e),o.compileShader(i),i}const V0=37297;let W0=0;function X0(o,t){const e=o.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){const r=a+1;i.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return i.join(`
`)}const yc=new ie;function q0(o){pe._getMatrix(yc,pe.workingColorSpace,o);const t=`mat3( ${yc.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(o)){case ko:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function _c(o,t,e){const i=o.getShaderParameter(t,o.COMPILE_STATUS),n=o.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+X0(o.getShaderSource(t),a)}else return n}function Y0(o,t){const e=q0(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K0(o,t){let e;switch(t){case Xc:e="Linear";break;case qc:e="Reinhard";break;case Yc:e="Cineon";break;case Hr:e="ACESFilmic";break;case Kc:e="AgX";break;case Zc:e="Neutral";break;case dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ro=new I;function Z0(){pe.getLuminanceCoefficients(Ro);const o=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function j0(o){const t=[];for(const e in o){const i=o[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J0(o,t){const e={},i=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=o.getActiveAttrib(t,n),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),e[a]={type:s.type,location:o.getAttribLocation(t,a),locationSize:r}}return e}function Gs(o){return o!==""}function Mc(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tc(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function zr(o){return o.replace(Q0,eg)}const tg=new Map;function eg(o,t){let e=oe[t];if(e===void 0){const i=tg.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zr(e)}const ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(o){return o.replace(ig,ng)}function ng(o,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function wc(o){let t=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sg(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function og(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case rs:case ls:t="ENVMAP_TYPE_CUBE";break;case qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ag(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function rg(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Wc:t="ENVMAP_BLENDING_MULTIPLY";break;case cd:t="ENVMAP_BLENDING_MIX";break;case hd:t="ENVMAP_BLENDING_ADD";break}return t}function lg(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cg(o,t,e,i){const n=o.getContext(),s=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=sg(e),c=og(e),d=ag(e),h=rg(e),u=lg(e),p=$0(e),g=j0(s),x=n.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),f.length>0&&(f+=`
`)):(m=[wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),f=[wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mn?"#define TONE_MAPPING":"",e.toneMapping!==mn?oe.tonemapping_pars_fragment:"",e.toneMapping!==mn?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Y0("linearToOutputTexel",e.outputColorSpace),Z0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=zr(a),a=Mc(a,e),a=Tc(a,e),r=zr(r),r=Mc(r,e),r=Tc(r,e),a=Sc(a),r=Sc(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=M+m+a,y=M+f+r,R=vc(n,n.VERTEX_SHADER,v),b=vc(n,n.FRAGMENT_SHADER,y);n.attachShader(x,R),n.attachShader(x,b),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function w(C){if(o.debug.checkShaderErrors){const N=n.getProgramInfoLog(x).trim(),B=n.getShaderInfoLog(R).trim(),F=n.getShaderInfoLog(b).trim();let k=!0,X=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(n,x,R,b);else{const $=_c(n,R,"vertex"),H=_c(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+$+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||F==="")&&(X=!1);X&&(C.diagnostics={runnable:k,programLog:N,vertexShader:{log:B,prefix:m},fragmentShader:{log:F,prefix:f}})}n.deleteShader(R),n.deleteShader(b),A=new zo(n,x),T=J0(n,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(x,V0)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=b,this}let hg=0;class dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ug(t),e.set(t,i)),i}}class ug{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}}function pg(o,t,e,i,n,s,a){const r=new ph,l=new dg,c=new Set,d=[],h=n.logarithmicDepthBuffer,u=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,_,C,N,B){const F=N.fog,k=B.geometry,X=T.isMeshStandardMaterial?N.environment:null,$=(T.isMeshStandardMaterial?e:t).get(T.envMap||X),H=$&&$.mapping===qo?$.image.height:null,lt=g[T.type];T.precision!==null&&(p=n.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const mt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,St=mt!==void 0?mt.length:0;let Xt=0;k.morphAttributes.position!==void 0&&(Xt=1),k.morphAttributes.normal!==void 0&&(Xt=2),k.morphAttributes.color!==void 0&&(Xt=3);let Zt,q,rt,at;if(lt){const ot=Li[lt];Zt=ot.vertexShader,q=ot.fragmentShader}else Zt=T.vertexShader,q=T.fragmentShader,l.update(T),rt=l.getVertexShaderID(T),at=l.getFragmentShaderID(T);const dt=o.getRenderTarget(),Pt=o.state.buffers.depth.getReversed(),Bt=B.isInstancedMesh===!0,Vt=B.isBatchedMesh===!0,ge=!!T.map,ne=!!T.matcap,we=!!$,D=!!T.aoMap,Ne=!!T.lightMap,K=!!T.bumpMap,st=!!T.normalMap,ft=!!T.displacementMap,te=!!T.emissiveMap,Ct=!!T.metalnessMap,P=!!T.roughnessMap,S=T.anisotropy>0,G=T.clearcoat>0,J=T.dispersion>0,it=T.iridescence>0,Z=T.sheen>0,Ft=T.transmission>0,xt=S&&!!T.anisotropyMap,Lt=G&&!!T.clearcoatMap,se=G&&!!T.clearcoatNormalMap,ut=G&&!!T.clearcoatRoughnessMap,Dt=it&&!!T.iridescenceMap,Wt=it&&!!T.iridescenceThicknessMap,qt=Z&&!!T.sheenColorMap,Nt=Z&&!!T.sheenRoughnessMap,ue=!!T.specularMap,Qt=!!T.specularColorMap,fe=!!T.specularIntensityMap,U=Ft&&!!T.transmissionMap,_t=Ft&&!!T.thicknessMap,Y=!!T.gradientMap,j=!!T.alphaMap,At=T.alphaTest>0,bt=!!T.alphaHash,Q=!!T.extensions;let gt=mn;T.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(gt=o.toneMapping);const pt={shaderID:lt,shaderType:T.type,shaderName:T.name,vertexShader:Zt,fragmentShader:q,defines:T.defines,customVertexShaderID:rt,customFragmentShaderID:at,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Vt,batchingColor:Vt&&B._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&B.instanceColor!==null,instancingMorph:Bt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ni,alphaToCoverage:!!T.alphaToCoverage,map:ge,matcap:ne,envMap:we,envMapMode:we&&$.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:Ne,bumpMap:K,normalMap:st,displacementMap:u&&ft,emissiveMap:te,normalMapObjectSpace:st&&T.normalMapType===xd,normalMapTangentSpace:st&&T.normalMapType===lh,metalnessMap:Ct,roughnessMap:P,anisotropy:S,anisotropyMap:xt,clearcoat:G,clearcoatMap:Lt,clearcoatNormalMap:se,clearcoatRoughnessMap:ut,dispersion:J,iridescence:it,iridescenceMap:Dt,iridescenceThicknessMap:Wt,sheen:Z,sheenColorMap:qt,sheenRoughnessMap:Nt,specularMap:ue,specularColorMap:Qt,specularIntensityMap:fe,transmission:Ft,transmissionMap:U,thicknessMap:_t,gradientMap:Y,opaque:T.transparent===!1&&T.blending===is&&T.alphaToCoverage===!1,alphaMap:j,alphaTest:At,alphaHash:bt,combine:T.combine,mapUv:ge&&x(T.map.channel),aoMapUv:D&&x(T.aoMap.channel),lightMapUv:Ne&&x(T.lightMap.channel),bumpMapUv:K&&x(T.bumpMap.channel),normalMapUv:st&&x(T.normalMap.channel),displacementMapUv:ft&&x(T.displacementMap.channel),emissiveMapUv:te&&x(T.emissiveMap.channel),metalnessMapUv:Ct&&x(T.metalnessMap.channel),roughnessMapUv:P&&x(T.roughnessMap.channel),anisotropyMapUv:xt&&x(T.anisotropyMap.channel),clearcoatMapUv:Lt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(T.sheenRoughnessMap.channel),specularMapUv:ue&&x(T.specularMap.channel),specularColorMapUv:Qt&&x(T.specularColorMap.channel),specularIntensityMapUv:fe&&x(T.specularIntensityMap.channel),transmissionMapUv:U&&x(T.transmissionMap.channel),thicknessMapUv:_t&&x(T.thicknessMap.channel),alphaMapUv:j&&x(T.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(st||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(ge||j),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Pt,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Xt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:o.shadowMap.enabled&&C.length>0,shadowMapType:o.shadowMap.type,toneMapping:gt,decodeVideoTexture:ge&&T.map.isVideoTexture===!0&&pe.getTransfer(T.map.colorSpace)===Ee,decodeVideoTextureEmissive:te&&T.emissiveMap.isVideoTexture===!0&&pe.getTransfer(T.emissiveMap.colorSpace)===Ee,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Me,flipSided:T.side===$e,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Q&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&T.extensions.multiDraw===!0||Vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function f(T){const _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(const C in T.defines)_.push(C),_.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(M(_,T),v(_,T),_.push(o.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function M(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function v(T,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),T.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),T.push(r.mask)}function y(T){const _=g[T.type];let C;if(_){const N=Li[_];C=ps.clone(N.uniforms)}else C=T.uniforms;return C}function R(T,_){let C;for(let N=0,B=d.length;N<B;N++){const F=d[N];if(F.cacheKey===_){C=F,++C.usedTimes;break}}return C===void 0&&(C=new cg(o,_,T,s),d.push(C)),C}function b(T){if(--T.usedTimes===0){const _=d.indexOf(T);d[_]=d[d.length-1],d.pop(),T.destroy()}}function w(T){l.remove(T)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:R,releaseProgram:b,releaseShaderCache:w,programs:d,dispose:A}}function fg(){let o=new WeakMap;function t(a){return o.has(a)}function e(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function i(a){o.delete(a)}function n(a,r,l){o.get(a)[r]=l}function s(){o=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function mg(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function bc(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Ec(){const o=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(h,u,p,g,x,m){let f=o[t];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},o[t]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=m),t++,f}function r(h,u,p,g,x,m){const f=a(h,u,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):e.push(f)}function l(h,u,p,g,x,m){const f=a(h,u,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):e.unshift(f)}function c(h,u){e.length>1&&e.sort(h||mg),i.length>1&&i.sort(u||bc),n.length>1&&n.sort(u||bc)}function d(){for(let h=t,u=o.length;h<u;h++){const p=o[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:d,sort:c}}function gg(){let o=new WeakMap;function t(i,n){const s=o.get(i);let a;return s===void 0?(a=new Ec,o.set(i,[a])):n>=s.length?(a=new Ec,s.push(a)):a=s[n],a}function e(){o=new WeakMap}return{get:t,dispose:e}}function xg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new tt};break;case"SpotLight":e={position:new I,direction:new I,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":e={color:new tt,position:new I,halfWidth:new I,halfHeight:new I};break}return o[t.id]=e,e}}}function vg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let yg=0;function _g(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function Mg(o){const t=new xg,e=vg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const n=new I,s=new Kt,a=new Kt;function r(c){let d=0,h=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,M=0,v=0,y=0,R=0,b=0,w=0;c.sort(_g);for(let T=0,_=c.length;T<_;T++){const C=c[T],N=C.color,B=C.intensity,F=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=N.r*B,h+=N.g*B,u+=N.b*B;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],B);w++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=C.shadow.matrix,M++}i.directional[p]=X,p++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=F,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[x]=X;const $=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,$.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[x]=$.matrix,C.castShadow){const H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=k,y++}x++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const $=C.shadow,H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(B),X.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[f]=X,f++}}m>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==R||A.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=R,A.numLightProbes=w,i.version=yg++)}function l(c,d){let h=0,u=0,p=0,g=0,x=0;const m=d.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const v=c[f];if(v.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),h++}else if(v.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:r,setupView:l,state:i}}function Ac(o){const t=new Mg(o),e=[],i=[];function n(d){c.camera=d,e.length=0,i.length=0}function s(d){e.push(d)}function a(d){i.push(d)}function r(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:a}}function Tg(o){let t=new WeakMap;function e(n,s=0){const a=t.get(n);let r;return a===void 0?(r=new Ac(o),t.set(n,[r])):s>=a.length?(r=new Ac(o),a.push(r)):r=a[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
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
}`;function bg(o,t,e){let i=new tl;const n=new kt,s=new kt,a=new ye,r=new Tu({depthPacking:gd}),l=new Su,c={},d=e.maxTextureSize,h={[ji]:$e,[$e]:ji,[Me]:Me},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Sg,fragmentShader:wg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new L(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let f=this.type;this.render=function(b,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const T=o.getRenderTarget(),_=o.getActiveCubeFace(),C=o.getActiveMipmapLevel(),N=o.state;N.setBlending(Ki),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=f!==Vi&&this.type===Vi,F=f===Vi&&this.type!==Vi;for(let k=0,X=b.length;k<X;k++){const $=b[k],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const lt=H.getFrameExtents();if(n.multiply(lt),s.copy(H.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(s.x=Math.floor(d/lt.x),n.x=s.x*lt.x,H.mapSize.x=s.x),n.y>d&&(s.y=Math.floor(d/lt.y),n.y=s.y*lt.y,H.mapSize.y=s.y)),H.map===null||B===!0||F===!0){const St=this.type!==Vi?{minFilter:ii,magFilter:ii}:{};H.map!==null&&H.map.dispose(),H.map=new _i(n.x,n.y,St),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}o.setRenderTarget(H.map),o.clear();const mt=H.getViewportCount();for(let St=0;St<mt;St++){const Xt=H.getViewport(St);a.set(s.x*Xt.x,s.y*Xt.y,s.x*Xt.z,s.y*Xt.w),N.viewport(a),H.updateMatrices($,St),i=H.getFrustum(),y(w,A,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===Vi&&M(H,A),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,o.setRenderTarget(T,_,C)};function M(b,w){const A=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new _i(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,o.setRenderTarget(b.mapPass),o.clear(),o.renderBufferDirect(w,null,A,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,o.setRenderTarget(b.map),o.clear(),o.renderBufferDirect(w,null,A,p,x,null)}function v(b,w,A,T){let _=null;const C=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)_=C;else if(_=A.isPointLight===!0?l:r,o.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const N=_.uuid,B=w.uuid;let F=c[N];F===void 0&&(F={},c[N]=F);let k=F[B];k===void 0&&(k=_.clone(),F[B]=k,w.addEventListener("dispose",R)),_=k}if(_.visible=w.visible,_.wireframe=w.wireframe,T===Vi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:h[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=o.properties.get(_);N.light=A}return _}function y(b,w,A,T,_){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===Vi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const B=t.update(b),F=b.material;if(Array.isArray(F)){const k=B.groups;for(let X=0,$=k.length;X<$;X++){const H=k[X],lt=F[H.materialIndex];if(lt&&lt.visible){const mt=v(b,lt,T,_);b.onBeforeShadow(o,b,w,A,B,mt,H),o.renderBufferDirect(A,null,B,mt,b,H),b.onAfterShadow(o,b,w,A,B,mt,H)}}}else if(F.visible){const k=v(b,F,T,_);b.onBeforeShadow(o,b,w,A,B,k,null),o.renderBufferDirect(A,null,B,k,b,null),b.onAfterShadow(o,b,w,A,B,k,null)}}const N=b.children;for(let B=0,F=N.length;B<F;B++)y(N[B],w,A,T,_)}function R(b){b.target.removeEventListener("dispose",R);for(const A in c){const T=c[A],_=b.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}const Eg={[Ja]:Qa,[tr]:nr,[er]:sr,[as]:ir,[Qa]:Ja,[nr]:tr,[sr]:er,[ir]:as};function Ag(o,t){function e(){let U=!1;const _t=new ye;let Y=null;const j=new ye(0,0,0,0);return{setMask:function(At){Y!==At&&!U&&(o.colorMask(At,At,At,At),Y=At)},setLocked:function(At){U=At},setClear:function(At,bt,Q,gt,pt){pt===!0&&(At*=gt,bt*=gt,Q*=gt),_t.set(At,bt,Q,gt),j.equals(_t)===!1&&(o.clearColor(At,bt,Q,gt),j.copy(_t))},reset:function(){U=!1,Y=null,j.set(-1,0,0,0)}}}function i(){let U=!1,_t=!1,Y=null,j=null,At=null;return{setReversed:function(bt){if(_t!==bt){const Q=t.get("EXT_clip_control");_t?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);const gt=At;At=null,this.setClear(gt)}_t=bt},getReversed:function(){return _t},setTest:function(bt){bt?dt(o.DEPTH_TEST):Pt(o.DEPTH_TEST)},setMask:function(bt){Y!==bt&&!U&&(o.depthMask(bt),Y=bt)},setFunc:function(bt){if(_t&&(bt=Eg[bt]),j!==bt){switch(bt){case Ja:o.depthFunc(o.NEVER);break;case Qa:o.depthFunc(o.ALWAYS);break;case tr:o.depthFunc(o.LESS);break;case as:o.depthFunc(o.LEQUAL);break;case er:o.depthFunc(o.EQUAL);break;case ir:o.depthFunc(o.GEQUAL);break;case nr:o.depthFunc(o.GREATER);break;case sr:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}j=bt}},setLocked:function(bt){U=bt},setClear:function(bt){At!==bt&&(_t&&(bt=1-bt),o.clearDepth(bt),At=bt)},reset:function(){U=!1,Y=null,j=null,At=null,_t=!1}}}function n(){let U=!1,_t=null,Y=null,j=null,At=null,bt=null,Q=null,gt=null,pt=null;return{setTest:function(ot){U||(ot?dt(o.STENCIL_TEST):Pt(o.STENCIL_TEST))},setMask:function(ot){_t!==ot&&!U&&(o.stencilMask(ot),_t=ot)},setFunc:function(ot,Ut,Yt){(Y!==ot||j!==Ut||At!==Yt)&&(o.stencilFunc(ot,Ut,Yt),Y=ot,j=Ut,At=Yt)},setOp:function(ot,Ut,Yt){(bt!==ot||Q!==Ut||gt!==Yt)&&(o.stencilOp(ot,Ut,Yt),bt=ot,Q=Ut,gt=Yt)},setLocked:function(ot){U=ot},setClear:function(ot){pt!==ot&&(o.clearStencil(ot),pt=ot)},reset:function(){U=!1,_t=null,Y=null,j=null,At=null,bt=null,Q=null,gt=null,pt=null}}}const s=new e,a=new i,r=new n,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,v=null,y=null,R=null,b=null,w=new tt(0,0,0),A=0,T=!1,_=null,C=null,N=null,B=null,F=null;const k=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,$=0;const H=o.getParameter(o.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=$>=2);let lt=null,mt={};const St=o.getParameter(o.SCISSOR_BOX),Xt=o.getParameter(o.VIEWPORT),Zt=new ye().fromArray(St),q=new ye().fromArray(Xt);function rt(U,_t,Y,j){const At=new Uint8Array(4),bt=o.createTexture();o.bindTexture(U,bt),o.texParameteri(U,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(U,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Q=0;Q<Y;Q++)U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY?o.texImage3D(_t,0,o.RGBA,1,1,j,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(_t+Q,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return bt}const at={};at[o.TEXTURE_2D]=rt(o.TEXTURE_2D,o.TEXTURE_2D,1),at[o.TEXTURE_CUBE_MAP]=rt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[o.TEXTURE_2D_ARRAY]=rt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),at[o.TEXTURE_3D]=rt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),dt(o.DEPTH_TEST),a.setFunc(as),K(!1),st(hl),dt(o.CULL_FACE),D(Ki);function dt(U){d[U]!==!0&&(o.enable(U),d[U]=!0)}function Pt(U){d[U]!==!1&&(o.disable(U),d[U]=!1)}function Bt(U,_t){return h[U]!==_t?(o.bindFramebuffer(U,_t),h[U]=_t,U===o.DRAW_FRAMEBUFFER&&(h[o.FRAMEBUFFER]=_t),U===o.FRAMEBUFFER&&(h[o.DRAW_FRAMEBUFFER]=_t),!0):!1}function Vt(U,_t){let Y=p,j=!1;if(U){Y=u.get(_t),Y===void 0&&(Y=[],u.set(_t,Y));const At=U.textures;if(Y.length!==At.length||Y[0]!==o.COLOR_ATTACHMENT0){for(let bt=0,Q=At.length;bt<Q;bt++)Y[bt]=o.COLOR_ATTACHMENT0+bt;Y.length=At.length,j=!0}}else Y[0]!==o.BACK&&(Y[0]=o.BACK,j=!0);j&&o.drawBuffers(Y)}function ge(U){return g!==U?(o.useProgram(U),g=U,!0):!1}const ne={[Cn]:o.FUNC_ADD,[qh]:o.FUNC_SUBTRACT,[Yh]:o.FUNC_REVERSE_SUBTRACT};ne[Kh]=o.MIN,ne[Zh]=o.MAX;const we={[$h]:o.ZERO,[jh]:o.ONE,[Jh]:o.SRC_COLOR,[$a]:o.SRC_ALPHA,[sd]:o.SRC_ALPHA_SATURATE,[id]:o.DST_COLOR,[td]:o.DST_ALPHA,[Qh]:o.ONE_MINUS_SRC_COLOR,[ja]:o.ONE_MINUS_SRC_ALPHA,[nd]:o.ONE_MINUS_DST_COLOR,[ed]:o.ONE_MINUS_DST_ALPHA,[od]:o.CONSTANT_COLOR,[ad]:o.ONE_MINUS_CONSTANT_COLOR,[rd]:o.CONSTANT_ALPHA,[ld]:o.ONE_MINUS_CONSTANT_ALPHA};function D(U,_t,Y,j,At,bt,Q,gt,pt,ot){if(U===Ki){x===!0&&(Pt(o.BLEND),x=!1);return}if(x===!1&&(dt(o.BLEND),x=!0),U!==Xh){if(U!==m||ot!==T){if((f!==Cn||y!==Cn)&&(o.blendEquation(o.FUNC_ADD),f=Cn,y=Cn),ot)switch(U){case is:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ve:o.blendFunc(o.ONE,o.ONE);break;case dl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ul:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case is:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ve:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case dl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ul:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,v=null,R=null,b=null,w.set(0,0,0),A=0,m=U,T=ot}return}At=At||_t,bt=bt||Y,Q=Q||j,(_t!==f||At!==y)&&(o.blendEquationSeparate(ne[_t],ne[At]),f=_t,y=At),(Y!==M||j!==v||bt!==R||Q!==b)&&(o.blendFuncSeparate(we[Y],we[j],we[bt],we[Q]),M=Y,v=j,R=bt,b=Q),(gt.equals(w)===!1||pt!==A)&&(o.blendColor(gt.r,gt.g,gt.b,pt),w.copy(gt),A=pt),m=U,T=!1}function Ne(U,_t){U.side===Me?Pt(o.CULL_FACE):dt(o.CULL_FACE);let Y=U.side===$e;_t&&(Y=!Y),K(Y),U.blending===is&&U.transparent===!1?D(Ki):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const j=U.stencilWrite;r.setTest(j),j&&(r.setMask(U.stencilWriteMask),r.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),r.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Pt(o.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){_!==U&&(U?o.frontFace(o.CW):o.frontFace(o.CCW),_=U)}function st(U){U!==Vh?(dt(o.CULL_FACE),U!==C&&(U===hl?o.cullFace(o.BACK):U===Wh?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Pt(o.CULL_FACE),C=U}function ft(U){U!==N&&(X&&o.lineWidth(U),N=U)}function te(U,_t,Y){U?(dt(o.POLYGON_OFFSET_FILL),(B!==_t||F!==Y)&&(o.polygonOffset(_t,Y),B=_t,F=Y)):Pt(o.POLYGON_OFFSET_FILL)}function Ct(U){U?dt(o.SCISSOR_TEST):Pt(o.SCISSOR_TEST)}function P(U){U===void 0&&(U=o.TEXTURE0+k-1),lt!==U&&(o.activeTexture(U),lt=U)}function S(U,_t,Y){Y===void 0&&(lt===null?Y=o.TEXTURE0+k-1:Y=lt);let j=mt[Y];j===void 0&&(j={type:void 0,texture:void 0},mt[Y]=j),(j.type!==U||j.texture!==_t)&&(lt!==Y&&(o.activeTexture(Y),lt=Y),o.bindTexture(U,_t||at[U]),j.type=U,j.texture=_t)}function G(){const U=mt[lt];U!==void 0&&U.type!==void 0&&(o.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{o.compressedTexImage2D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{o.compressedTexImage3D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{o.texSubImage2D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{o.texSubImage3D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{o.texStorage2D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{o.texStorage3D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{o.texImage2D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{o.texImage3D.apply(o,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(U){Zt.equals(U)===!1&&(o.scissor(U.x,U.y,U.z,U.w),Zt.copy(U))}function Nt(U){q.equals(U)===!1&&(o.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function ue(U,_t){let Y=c.get(_t);Y===void 0&&(Y=new WeakMap,c.set(_t,Y));let j=Y.get(U);j===void 0&&(j=o.getUniformBlockIndex(_t,U.name),Y.set(U,j))}function Qt(U,_t){const j=c.get(_t).get(U);l.get(_t)!==j&&(o.uniformBlockBinding(_t,j,U.__bindingPointIndex),l.set(_t,j))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),d={},lt=null,mt={},h={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,v=null,y=null,R=null,b=null,w=new tt(0,0,0),A=0,T=!1,_=null,C=null,N=null,B=null,F=null,Zt.set(0,0,o.canvas.width,o.canvas.height),q.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:dt,disable:Pt,bindFramebuffer:Bt,drawBuffers:Vt,useProgram:ge,setBlending:D,setMaterial:Ne,setFlipSided:K,setCullFace:st,setLineWidth:ft,setPolygonOffset:te,setScissorTest:Ct,activeTexture:P,bindTexture:S,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:Dt,texImage3D:Wt,updateUBOMapping:ue,uniformBlockBinding:Qt,texStorage2D:se,texStorage3D:ut,texSubImage2D:Z,texSubImage3D:Ft,compressedTexSubImage2D:xt,compressedTexSubImage3D:Lt,scissor:qt,viewport:Nt,reset:fe}}function Rg(o,t,e,i,n,s,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):Ks("canvas")}function x(P,S,G){let J=1;const it=Ct(P);if((it.width>G||it.height>G)&&(J=G/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(J*it.width),Ft=Math.floor(J*it.height);h===void 0&&(h=g(Z,Ft));const xt=S?g(Z,Ft):h;return xt.width=Z,xt.height=Ft,xt.getContext("2d").drawImage(P,0,0,Z,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Ft+")."),xt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){o.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function v(P,S,G,J,it=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=S;if(S===o.RED&&(G===o.FLOAT&&(Z=o.R32F),G===o.HALF_FLOAT&&(Z=o.R16F),G===o.UNSIGNED_BYTE&&(Z=o.R8)),S===o.RED_INTEGER&&(G===o.UNSIGNED_BYTE&&(Z=o.R8UI),G===o.UNSIGNED_SHORT&&(Z=o.R16UI),G===o.UNSIGNED_INT&&(Z=o.R32UI),G===o.BYTE&&(Z=o.R8I),G===o.SHORT&&(Z=o.R16I),G===o.INT&&(Z=o.R32I)),S===o.RG&&(G===o.FLOAT&&(Z=o.RG32F),G===o.HALF_FLOAT&&(Z=o.RG16F),G===o.UNSIGNED_BYTE&&(Z=o.RG8)),S===o.RG_INTEGER&&(G===o.UNSIGNED_BYTE&&(Z=o.RG8UI),G===o.UNSIGNED_SHORT&&(Z=o.RG16UI),G===o.UNSIGNED_INT&&(Z=o.RG32UI),G===o.BYTE&&(Z=o.RG8I),G===o.SHORT&&(Z=o.RG16I),G===o.INT&&(Z=o.RG32I)),S===o.RGB_INTEGER&&(G===o.UNSIGNED_BYTE&&(Z=o.RGB8UI),G===o.UNSIGNED_SHORT&&(Z=o.RGB16UI),G===o.UNSIGNED_INT&&(Z=o.RGB32UI),G===o.BYTE&&(Z=o.RGB8I),G===o.SHORT&&(Z=o.RGB16I),G===o.INT&&(Z=o.RGB32I)),S===o.RGBA_INTEGER&&(G===o.UNSIGNED_BYTE&&(Z=o.RGBA8UI),G===o.UNSIGNED_SHORT&&(Z=o.RGBA16UI),G===o.UNSIGNED_INT&&(Z=o.RGBA32UI),G===o.BYTE&&(Z=o.RGBA8I),G===o.SHORT&&(Z=o.RGBA16I),G===o.INT&&(Z=o.RGBA32I)),S===o.RGB&&G===o.UNSIGNED_INT_5_9_9_9_REV&&(Z=o.RGB9_E5),S===o.RGBA){const Ft=it?ko:pe.getTransfer(J);G===o.FLOAT&&(Z=o.RGBA32F),G===o.HALF_FLOAT&&(Z=o.RGBA16F),G===o.UNSIGNED_BYTE&&(Z=Ft===Ee?o.SRGB8_ALPHA8:o.RGBA8),G===o.UNSIGNED_SHORT_4_4_4_4&&(Z=o.RGBA4),G===o.UNSIGNED_SHORT_5_5_5_1&&(Z=o.RGB5_A1)}return(Z===o.R16F||Z===o.R32F||Z===o.RG16F||Z===o.RG32F||Z===o.RGBA16F||Z===o.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(P,S){let G;return P?S===null||S===In||S===cs?G=o.DEPTH24_STENCIL8:S===Ri?G=o.DEPTH32F_STENCIL8:S===Xs&&(G=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===In||S===cs?G=o.DEPTH_COMPONENT24:S===Ri?G=o.DEPTH_COMPONENT32F:S===Xs&&(G=o.DEPTH_COMPONENT16),G}function R(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ii&&P.minFilter!==ui?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function b(P){const S=P.target;S.removeEventListener("dispose",b),A(S),S.isVideoTexture&&d.delete(S)}function w(P){const S=P.target;S.removeEventListener("dispose",w),_(S)}function A(P){const S=i.get(P);if(S.__webglInit===void 0)return;const G=P.source,J=u.get(G);if(J){const it=J[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&T(P),Object.keys(J).length===0&&u.delete(G)}i.remove(P)}function T(P){const S=i.get(P);o.deleteTexture(S.__webglTexture);const G=P.source,J=u.get(G);delete J[S.__cacheKey],a.memory.textures--}function _(P){const S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let it=0;it<S.__webglFramebuffer[J].length;it++)o.deleteFramebuffer(S.__webglFramebuffer[J][it]);else o.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&o.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)o.deleteFramebuffer(S.__webglFramebuffer[J]);else o.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&o.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&o.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&o.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&o.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=P.textures;for(let J=0,it=G.length;J<it;J++){const Z=i.get(G[J]);Z.__webglTexture&&(o.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(G[J])}i.remove(P)}let C=0;function N(){C=0}function B(){const P=C;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),C+=1,P}function F(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function k(P,S){const G=i.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,P,S);return}}e.bindTexture(o.TEXTURE_2D,G.__webglTexture,o.TEXTURE0+S)}function X(P,S){const G=i.get(P);if(P.version>0&&G.__version!==P.version){q(G,P,S);return}e.bindTexture(o.TEXTURE_2D_ARRAY,G.__webglTexture,o.TEXTURE0+S)}function $(P,S){const G=i.get(P);if(P.version>0&&G.__version!==P.version){q(G,P,S);return}e.bindTexture(o.TEXTURE_3D,G.__webglTexture,o.TEXTURE0+S)}function H(P,S){const G=i.get(P);if(P.version>0&&G.__version!==P.version){rt(G,P,S);return}e.bindTexture(o.TEXTURE_CUBE_MAP,G.__webglTexture,o.TEXTURE0+S)}const lt={[je]:o.REPEAT,[un]:o.CLAMP_TO_EDGE,[Bo]:o.MIRRORED_REPEAT},mt={[ii]:o.NEAREST,[jc]:o.NEAREST_MIPMAP_NEAREST,[ks]:o.NEAREST_MIPMAP_LINEAR,[ui]:o.LINEAR,[Lo]:o.LINEAR_MIPMAP_NEAREST,[Xi]:o.LINEAR_MIPMAP_LINEAR},St={[vd]:o.NEVER,[wd]:o.ALWAYS,[yd]:o.LESS,[ch]:o.LEQUAL,[_d]:o.EQUAL,[Sd]:o.GEQUAL,[Md]:o.GREATER,[Td]:o.NOTEQUAL};function Xt(P,S){if(S.type===Ri&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ui||S.magFilter===Lo||S.magFilter===ks||S.magFilter===Xi||S.minFilter===ui||S.minFilter===Lo||S.minFilter===ks||S.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,lt[S.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,lt[S.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,lt[S.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,mt[S.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ii||S.minFilter!==ks&&S.minFilter!==Xi||S.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Zt(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",b));const J=S.source;let it=u.get(J);it===void 0&&(it={},u.set(J,it));const Z=F(S);if(Z!==P.__cacheKey){it[Z]===void 0&&(it[Z]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[Z].usedTimes++;const Ft=it[P.__cacheKey];Ft!==void 0&&(it[P.__cacheKey].usedTimes--,Ft.usedTimes===0&&T(S)),P.__cacheKey=Z,P.__webglTexture=it[Z].texture}return G}function q(P,S,G){let J=o.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=o.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=o.TEXTURE_3D);const it=Zt(P,S),Z=S.source;e.bindTexture(J,P.__webglTexture,o.TEXTURE0+G);const Ft=i.get(Z);if(Z.version!==Ft.__version||it===!0){e.activeTexture(o.TEXTURE0+G);const xt=pe.getPrimaries(pe.workingColorSpace),Lt=S.colorSpace===dn?null:pe.getPrimaries(S.colorSpace),se=S.colorSpace===dn||xt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,S.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,S.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ut=x(S.image,!1,n.maxTextureSize);ut=te(S,ut);const Dt=s.convert(S.format,S.colorSpace),Wt=s.convert(S.type);let qt=v(S.internalFormat,Dt,Wt,S.colorSpace,S.isVideoTexture);Xt(J,S);let Nt;const ue=S.mipmaps,Qt=S.isVideoTexture!==!0,fe=Ft.__version===void 0||it===!0,U=Z.dataReady,_t=R(S,ut);if(S.isDepthTexture)qt=y(S.format===hs,S.type),fe&&(Qt?e.texStorage2D(o.TEXTURE_2D,1,qt,ut.width,ut.height):e.texImage2D(o.TEXTURE_2D,0,qt,ut.width,ut.height,0,Dt,Wt,null));else if(S.isDataTexture)if(ue.length>0){Qt&&fe&&e.texStorage2D(o.TEXTURE_2D,_t,qt,ue[0].width,ue[0].height);for(let Y=0,j=ue.length;Y<j;Y++)Nt=ue[Y],Qt?U&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,Nt.width,Nt.height,Dt,Wt,Nt.data):e.texImage2D(o.TEXTURE_2D,Y,qt,Nt.width,Nt.height,0,Dt,Wt,Nt.data);S.generateMipmaps=!1}else Qt?(fe&&e.texStorage2D(o.TEXTURE_2D,_t,qt,ut.width,ut.height),U&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,ut.width,ut.height,Dt,Wt,ut.data)):e.texImage2D(o.TEXTURE_2D,0,qt,ut.width,ut.height,0,Dt,Wt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qt&&fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,_t,qt,ue[0].width,ue[0].height,ut.depth);for(let Y=0,j=ue.length;Y<j;Y++)if(Nt=ue[Y],S.format!==yi)if(Dt!==null)if(Qt){if(U)if(S.layerUpdates.size>0){const At=sc(Nt.width,Nt.height,S.format,S.type);for(const bt of S.layerUpdates){const Q=Nt.data.subarray(bt*At/Nt.data.BYTES_PER_ELEMENT,(bt+1)*At/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,bt,Nt.width,Nt.height,1,Dt,Q)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,0,Nt.width,Nt.height,ut.depth,Dt,Nt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Y,qt,Nt.width,Nt.height,ut.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?U&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,Y,0,0,0,Nt.width,Nt.height,ut.depth,Dt,Wt,Nt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,Y,qt,Nt.width,Nt.height,ut.depth,0,Dt,Wt,Nt.data)}else{Qt&&fe&&e.texStorage2D(o.TEXTURE_2D,_t,qt,ue[0].width,ue[0].height);for(let Y=0,j=ue.length;Y<j;Y++)Nt=ue[Y],S.format!==yi?Dt!==null?Qt?U&&e.compressedTexSubImage2D(o.TEXTURE_2D,Y,0,0,Nt.width,Nt.height,Dt,Nt.data):e.compressedTexImage2D(o.TEXTURE_2D,Y,qt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?U&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,Nt.width,Nt.height,Dt,Wt,Nt.data):e.texImage2D(o.TEXTURE_2D,Y,qt,Nt.width,Nt.height,0,Dt,Wt,Nt.data)}else if(S.isDataArrayTexture)if(Qt){if(fe&&e.texStorage3D(o.TEXTURE_2D_ARRAY,_t,qt,ut.width,ut.height,ut.depth),U)if(S.layerUpdates.size>0){const Y=sc(ut.width,ut.height,S.format,S.type);for(const j of S.layerUpdates){const At=ut.data.subarray(j*Y/ut.data.BYTES_PER_ELEMENT,(j+1)*Y/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,j,ut.width,ut.height,1,Dt,Wt,At)}S.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Dt,Wt,ut.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,qt,ut.width,ut.height,ut.depth,0,Dt,Wt,ut.data);else if(S.isData3DTexture)Qt?(fe&&e.texStorage3D(o.TEXTURE_3D,_t,qt,ut.width,ut.height,ut.depth),U&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Dt,Wt,ut.data)):e.texImage3D(o.TEXTURE_3D,0,qt,ut.width,ut.height,ut.depth,0,Dt,Wt,ut.data);else if(S.isFramebufferTexture){if(fe)if(Qt)e.texStorage2D(o.TEXTURE_2D,_t,qt,ut.width,ut.height);else{let Y=ut.width,j=ut.height;for(let At=0;At<_t;At++)e.texImage2D(o.TEXTURE_2D,At,qt,Y,j,0,Dt,Wt,null),Y>>=1,j>>=1}}else if(ue.length>0){if(Qt&&fe){const Y=Ct(ue[0]);e.texStorage2D(o.TEXTURE_2D,_t,qt,Y.width,Y.height)}for(let Y=0,j=ue.length;Y<j;Y++)Nt=ue[Y],Qt?U&&e.texSubImage2D(o.TEXTURE_2D,Y,0,0,Dt,Wt,Nt):e.texImage2D(o.TEXTURE_2D,Y,qt,Dt,Wt,Nt);S.generateMipmaps=!1}else if(Qt){if(fe){const Y=Ct(ut);e.texStorage2D(o.TEXTURE_2D,_t,qt,Y.width,Y.height)}U&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,Wt,ut)}else e.texImage2D(o.TEXTURE_2D,0,qt,Dt,Wt,ut);m(S)&&f(J),Ft.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function rt(P,S,G){if(S.image.length!==6)return;const J=Zt(P,S),it=S.source;e.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+G);const Z=i.get(it);if(it.version!==Z.__version||J===!0){e.activeTexture(o.TEXTURE0+G);const Ft=pe.getPrimaries(pe.workingColorSpace),xt=S.colorSpace===dn?null:pe.getPrimaries(S.colorSpace),Lt=S.colorSpace===dn||Ft===xt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,S.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,S.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const se=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,Dt=[];for(let j=0;j<6;j++)!se&&!ut?Dt[j]=x(S.image[j],!0,n.maxCubemapSize):Dt[j]=ut?S.image[j].image:S.image[j],Dt[j]=te(S,Dt[j]);const Wt=Dt[0],qt=s.convert(S.format,S.colorSpace),Nt=s.convert(S.type),ue=v(S.internalFormat,qt,Nt,S.colorSpace),Qt=S.isVideoTexture!==!0,fe=Z.__version===void 0||J===!0,U=it.dataReady;let _t=R(S,Wt);Xt(o.TEXTURE_CUBE_MAP,S);let Y;if(se){Qt&&fe&&e.texStorage2D(o.TEXTURE_CUBE_MAP,_t,ue,Wt.width,Wt.height);for(let j=0;j<6;j++){Y=Dt[j].mipmaps;for(let At=0;At<Y.length;At++){const bt=Y[At];S.format!==yi?qt!==null?Qt?U&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,bt.width,bt.height,qt,bt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,ue,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?U&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,bt.width,bt.height,qt,Nt,bt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,ue,bt.width,bt.height,0,qt,Nt,bt.data)}}}else{if(Y=S.mipmaps,Qt&&fe){Y.length>0&&_t++;const j=Ct(Dt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,_t,ue,j.width,j.height)}for(let j=0;j<6;j++)if(ut){Qt?U&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Dt[j].width,Dt[j].height,qt,Nt,Dt[j].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ue,Dt[j].width,Dt[j].height,0,qt,Nt,Dt[j].data);for(let At=0;At<Y.length;At++){const Q=Y[At].image[j].image;Qt?U&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,Q.width,Q.height,qt,Nt,Q.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,ue,Q.width,Q.height,0,qt,Nt,Q.data)}}else{Qt?U&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,qt,Nt,Dt[j]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ue,qt,Nt,Dt[j]);for(let At=0;At<Y.length;At++){const bt=Y[At];Qt?U&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,qt,Nt,bt.image[j]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,ue,qt,Nt,bt.image[j])}}}m(S)&&f(o.TEXTURE_CUBE_MAP),Z.__version=it.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function at(P,S,G,J,it,Z){const Ft=s.convert(G.format,G.colorSpace),xt=s.convert(G.type),Lt=v(G.internalFormat,Ft,xt,G.colorSpace),se=i.get(S),ut=i.get(G);if(ut.__renderTarget=S,!se.__hasExternalTextures){const Dt=Math.max(1,S.width>>Z),Wt=Math.max(1,S.height>>Z);it===o.TEXTURE_3D||it===o.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Lt,Dt,Wt,S.depth,0,Ft,xt,null):e.texImage2D(it,Z,Lt,Dt,Wt,0,Ft,xt,null)}e.bindFramebuffer(o.FRAMEBUFFER,P),st(S)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,J,it,ut.__webglTexture,0,K(S)):(it===o.TEXTURE_2D||it>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,J,it,ut.__webglTexture,Z),e.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(P,S,G){if(o.bindRenderbuffer(o.RENDERBUFFER,P),S.depthBuffer){const J=S.depthTexture,it=J&&J.isDepthTexture?J.type:null,Z=y(S.stencilBuffer,it),Ft=S.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=K(S);st(S)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xt,Z,S.width,S.height):G?o.renderbufferStorageMultisample(o.RENDERBUFFER,xt,Z,S.width,S.height):o.renderbufferStorage(o.RENDERBUFFER,Z,S.width,S.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ft,o.RENDERBUFFER,P)}else{const J=S.textures;for(let it=0;it<J.length;it++){const Z=J[it],Ft=s.convert(Z.format,Z.colorSpace),xt=s.convert(Z.type),Lt=v(Z.internalFormat,Ft,xt,Z.colorSpace),se=K(S);G&&st(S)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,se,Lt,S.width,S.height):st(S)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,se,Lt,S.width,S.height):o.renderbufferStorage(o.RENDERBUFFER,Lt,S.width,S.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Pt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);const it=J.__webglTexture,Z=K(S);if(S.depthTexture.format===ns)st(S)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,it,0,Z):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,it,0);else if(S.depthTexture.format===hs)st(S)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,it,0,Z):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Bt(P){const S=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=J}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Pt(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(o.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=o.createRenderbuffer(),dt(S.__webglDepthbuffer[J],P,!1);else{const it=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[J];o.bindRenderbuffer(o.RENDERBUFFER,Z),o.framebufferRenderbuffer(o.FRAMEBUFFER,it,o.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=o.createRenderbuffer(),dt(S.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,it),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,it)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Vt(P,S,G){const J=i.get(P);S!==void 0&&at(J.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),G!==void 0&&Bt(P)}function ge(P){const S=P.texture,G=i.get(P),J=i.get(S);P.addEventListener("dispose",w);const it=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Ft=it.length>1;if(Ft||(J.__webglTexture===void 0&&(J.__webglTexture=o.createTexture()),J.__version=S.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Lt=0;Lt<S.mipmaps.length;Lt++)G.__webglFramebuffer[xt][Lt]=o.createFramebuffer()}else G.__webglFramebuffer[xt]=o.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<S.mipmaps.length;xt++)G.__webglFramebuffer[xt]=o.createFramebuffer()}else G.__webglFramebuffer=o.createFramebuffer();if(Ft)for(let xt=0,Lt=it.length;xt<Lt;xt++){const se=i.get(it[xt]);se.__webglTexture===void 0&&(se.__webglTexture=o.createTexture(),a.memory.textures++)}if(P.samples>0&&st(P)===!1){G.__webglMultisampledFramebuffer=o.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<it.length;xt++){const Lt=it[xt];G.__webglColorRenderbuffer[xt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);const se=s.convert(Lt.format,Lt.colorSpace),ut=s.convert(Lt.type),Dt=v(Lt.internalFormat,se,ut,Lt.colorSpace,P.isXRRenderTarget===!0),Wt=K(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt,Dt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+xt,o.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Z){e.bindTexture(o.TEXTURE_CUBE_MAP,J.__webglTexture),Xt(o.TEXTURE_CUBE_MAP,S);for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)at(G.__webglFramebuffer[xt][Lt],P,S,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt);else at(G.__webglFramebuffer[xt],P,S,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(S)&&f(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let xt=0,Lt=it.length;xt<Lt;xt++){const se=it[xt],ut=i.get(se);e.bindTexture(o.TEXTURE_2D,ut.__webglTexture),Xt(o.TEXTURE_2D,se),at(G.__webglFramebuffer,P,se,o.COLOR_ATTACHMENT0+xt,o.TEXTURE_2D,0),m(se)&&f(o.TEXTURE_2D)}e.unbindTexture()}else{let xt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(xt,J.__webglTexture),Xt(xt,S),S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)at(G.__webglFramebuffer[Lt],P,S,o.COLOR_ATTACHMENT0,xt,Lt);else at(G.__webglFramebuffer,P,S,o.COLOR_ATTACHMENT0,xt,0);m(S)&&f(xt),e.unbindTexture()}P.depthBuffer&&Bt(P)}function ne(P){const S=P.textures;for(let G=0,J=S.length;G<J;G++){const it=S[G];if(m(it)){const Z=M(P),Ft=i.get(it).__webglTexture;e.bindTexture(Z,Ft),f(Z),e.unbindTexture()}}}const we=[],D=[];function Ne(P){if(P.samples>0){if(st(P)===!1){const S=P.textures,G=P.width,J=P.height;let it=o.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ft=i.get(P),xt=S.length>1;if(xt)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=o.STENCIL_BUFFER_BIT)),xt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ft.__webglColorRenderbuffer[Lt]);const se=i.get(S[Lt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,se,0)}o.blitFramebuffer(0,0,G,J,0,0,G,J,it,o.NEAREST),l===!0&&(we.length=0,D.length=0,we.push(o.COLOR_ATTACHMENT0+Lt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(we.push(Z),D.push(Z),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,D)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),xt)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,Ft.__webglColorRenderbuffer[Lt]);const se=i.get(S[Lt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,se,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[S])}}}function K(P){return Math.min(n.maxSamples,P.samples)}function st(P){const S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ft(P){const S=a.render.frame;d.get(P)!==S&&(d.set(P,S),P.update())}function te(P,S){const G=P.colorSpace,J=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==ni&&G!==dn&&(pe.getTransfer(G)===Ee?(J!==yi||it!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Vt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=st}function Cg(o,t){function e(i,n=dn){let s;const a=pe.getTransfer(n);if(i===Ji)return o.UNSIGNED_BYTE;if(i===Wr)return o.UNSIGNED_SHORT_4_4_4_4;if(i===Xr)return o.UNSIGNED_SHORT_5_5_5_1;if(i===th)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===Jc)return o.BYTE;if(i===Qc)return o.SHORT;if(i===Xs)return o.UNSIGNED_SHORT;if(i===Vr)return o.INT;if(i===In)return o.UNSIGNED_INT;if(i===Ri)return o.FLOAT;if(i===Di)return o.HALF_FLOAT;if(i===eh)return o.ALPHA;if(i===ih)return o.RGB;if(i===yi)return o.RGBA;if(i===nh)return o.LUMINANCE;if(i===sh)return o.LUMINANCE_ALPHA;if(i===ns)return o.DEPTH_COMPONENT;if(i===hs)return o.DEPTH_STENCIL;if(i===qr)return o.RED;if(i===Yr)return o.RED_INTEGER;if(i===oh)return o.RG;if(i===Kr)return o.RG_INTEGER;if(i===Zr)return o.RGBA_INTEGER;if(i===Do||i===No||i===Fo||i===Uo)if(a===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Do)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Do)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rr||i===lr||i===cr||i===hr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dr||i===ur||i===pr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dr||i===ur)return a===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fr||i===mr||i===gr||i===xr||i===vr||i===yr||i===_r||i===Mr||i===Tr||i===Sr||i===wr||i===br||i===Er||i===Ar)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_r)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wr)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===br)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Er)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ar)return a===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Rr||i===Cr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Oo)return a===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===Pr||i===Ir||i===Lr)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Oo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ir)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:e}}const Pg={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`;class Dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Ge,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Pe({vertexShader:Ig,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new L(new Ue(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ng extends ys{constructor(t,e){super();const i=this;let n=null,s=1,a=null,r="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const x=new Dg,m=e.getContextAttributes();let f=null,M=null;const v=[],y=[],R=new kt;let b=null;const w=new Ze;w.viewport=new ye;const A=new Ze;A.viewport=new ye;const T=[w,A],_=new Wu;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=v[q];return rt===void 0&&(rt=new za,v[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=v[q];return rt===void 0&&(rt=new za,v[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=v[q];return rt===void 0&&(rt=new za,v[q]=rt),rt.getHandSpace()};function B(q){const rt=y.indexOf(q.inputSource);if(rt===-1)return;const at=v[rt];at!==void 0&&(at.update(q.inputSource,q.frame,c||a),at.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",k);for(let q=0;q<v.length;q++){const rt=y[q];rt!==null&&(y[q]=null,v[q].disconnect(rt))}C=null,N=null,x.reset(),t.setRenderTarget(f),p=null,u=null,h=null,n=null,M=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",F),n.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let at=null,dt=null,Pt=null;m.depth&&(Pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?hs:ns,dt=m.stencil?cs:In);const Bt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:s};h=new XRWebGLBinding(n,e),u=h.createProjectionLayer(Bt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new _i(u.textureWidth,u.textureHeight,{format:yi,type:Ji,depthTexture:new Ch(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,at),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new _i(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(r),Zt.setContext(n),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(q){for(let rt=0;rt<q.removed.length;rt++){const at=q.removed[rt],dt=y.indexOf(at);dt>=0&&(y[dt]=null,v[dt].disconnect(at))}for(let rt=0;rt<q.added.length;rt++){const at=q.added[rt];let dt=y.indexOf(at);if(dt===-1){for(let Bt=0;Bt<v.length;Bt++)if(Bt>=y.length){y.push(at),dt=Bt;break}else if(y[Bt]===null){y[Bt]=at,dt=Bt;break}if(dt===-1)break}const Pt=v[dt];Pt&&Pt.connect(at)}}const X=new I,$=new I;function H(q,rt,at){X.setFromMatrixPosition(rt.matrixWorld),$.setFromMatrixPosition(at.matrixWorld);const dt=X.distanceTo($),Pt=rt.projectionMatrix.elements,Bt=at.projectionMatrix.elements,Vt=Pt[14]/(Pt[10]-1),ge=Pt[14]/(Pt[10]+1),ne=(Pt[9]+1)/Pt[5],we=(Pt[9]-1)/Pt[5],D=(Pt[8]-1)/Pt[0],Ne=(Bt[8]+1)/Bt[0],K=Vt*D,st=Vt*Ne,ft=dt/(-D+Ne),te=ft*-D;if(rt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(te),q.translateZ(ft),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pt[10]===-1)q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Ct=Vt+ft,P=ge+ft,S=K-te,G=st+(dt-te),J=ne*ge/P*Ct,it=we*ge/P*Ct;q.projectionMatrix.makePerspective(S,G,J,it,Ct,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function lt(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let rt=q.near,at=q.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(at=x.depthFar)),_.near=A.near=w.near=rt,_.far=A.far=w.far=at,(C!==_.near||N!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,N=_.far),w.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,_.layers.mask=w.layers.mask|A.layers.mask;const dt=q.parent,Pt=_.cameras;lt(_,dt);for(let Bt=0;Bt<Pt.length;Bt++)lt(Pt[Bt],dt);Pt.length===2?H(_,w,A):_.projectionMatrix.copy(w.projectionMatrix),mt(q,_,dt)};function mt(q,rt,at){at===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(at.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ds*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let St=null;function Xt(q,rt){if(d=rt.getViewerPose(c||a),g=rt,d!==null){const at=d.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let dt=!1;at.length!==_.cameras.length&&(_.cameras.length=0,dt=!0);for(let Bt=0;Bt<at.length;Bt++){const Vt=at[Bt];let ge=null;if(p!==null)ge=p.getViewport(Vt);else{const we=h.getViewSubImage(u,Vt);ge=we.viewport,Bt===0&&(t.setRenderTargetTextures(M,we.colorTexture,u.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(M))}let ne=T[Bt];ne===void 0&&(ne=new Ze,ne.layers.enable(Bt),ne.viewport=new ye,T[Bt]=ne),ne.matrix.fromArray(Vt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Vt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ge.x,ge.y,ge.width,ge.height),Bt===0&&(_.matrix.copy(ne.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),dt===!0&&_.cameras.push(ne)}const Pt=n.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Bt=h.getDepthInformation(at[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(t,Bt,n.renderState)}}for(let at=0;at<v.length;at++){const dt=y[at],Pt=v[at];dt!==null&&Pt!==void 0&&Pt.update(dt,rt,c||a)}St&&St(q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Zt=new Nh;Zt.setAnimationLoop(Xt),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}}const bn=new Ni,Fg=new Kt;function Ug(o,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,xh(o)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,M,v,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,M,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===$e&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===$e&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,bn.copy(y),bn.x*=-1,bn.y*=-1,bn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bn.y*=-1,bn.z*=-1),m.envMapRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(bn)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Og(o,t,e,i){let n={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=n[M.id];y===void 0&&(g(M),y=d(M),n[M.id]=y,M.addEventListener("dispose",m));const R=v.program;i.updateUBOMapping(M,R);const b=t.render.frame;s[M.id]!==b&&(u(M),s[M.id]=b)}function d(M){const v=h();M.__bindingPointIndex=v;const y=o.createBuffer(),R=M.__size,b=M.usage;return o.bindBuffer(o.UNIFORM_BUFFER,y),o.bufferData(o.UNIFORM_BUFFER,R,b),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,v,y),y}function h(){for(let M=0;M<r;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=n[M.id],y=M.uniforms,R=M.__cache;o.bindBuffer(o.UNIFORM_BUFFER,v);for(let b=0,w=y.length;b<w;b++){const A=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,_=A.length;T<_;T++){const C=A[T];if(p(C,b,T,R)===!0){const N=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let k=0;k<B.length;k++){const X=B[k],$=x(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,N+F,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,N,C.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function p(M,v,y,R){const b=M.value,w=v+"_"+y;if(R[w]===void 0)return typeof b=="number"||typeof b=="boolean"?R[w]=b:R[w]=b.clone(),!0;{const A=R[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return R[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(M){const v=M.uniforms;let y=0;const R=16;for(let w=0,A=v.length;w<A;w++){const T=Array.isArray(v[w])?v[w]:[v[w]];for(let _=0,C=T.length;_<C;_++){const N=T[_],B=Array.isArray(N.value)?N.value:[N.value];for(let F=0,k=B.length;F<k;F++){const X=B[F],$=x(X),H=y%R,lt=H%$.boundary,mt=H+lt;y+=lt,mt!==0&&R-mt<$.storage&&(y+=R-mt),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=$.storage}}}const b=y%R;return b>0&&(y+=R-b),M.__size=y,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),o.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function f(){for(const M in n)o.deleteBuffer(n[M]);a=[],n={},s={}}return{bind:l,update:c,dispose:f}}class zg{constructor(t={}){const{canvas:e=Hd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=mn,this.toneMappingExposure=1;const y=this;let R=!1,b=0,w=0,A=null,T=-1,_=null;const C=new ye,N=new ye;let B=null;const F=new tt(0);let k=0,X=e.width,$=e.height,H=1,lt=null,mt=null;const St=new ye(0,0,X,$),Xt=new ye(0,0,X,$);let Zt=!1;const q=new tl;let rt=!1,at=!1;this.transmissionResolutionScale=1;const dt=new Kt,Pt=new Kt,Bt=new I,Vt=new ye,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function we(){return A===null?H:1}let D=i;function Ne(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gr}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",bt,!1),D===null){const O="webgl2";if(D=Ne(O,E),D===null)throw Ne(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let K,st,ft,te,Ct,P,S,G,J,it,Z,Ft,xt,Lt,se,ut,Dt,Wt,qt,Nt,ue,Qt,fe,U;function _t(){K=new Ym(D),K.init(),Qt=new Cg(D,K),st=new Gm(D,K,t,Qt),ft=new Ag(D,K),st.reverseDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),te=new $m(D),Ct=new fg,P=new Rg(D,K,ft,Ct,st,Qt,te),S=new Vm(y),G=new qm(y),J=new ip(D),fe=new Bm(D,J),it=new Km(D,J,te,fe),Z=new Jm(D,it,J,te),qt=new jm(D,st,P),ut=new Hm(Ct),Ft=new pg(y,S,G,K,st,fe,ut),xt=new Ug(y,Ct),Lt=new gg,se=new Tg(K),Wt=new zm(y,S,G,ft,Z,p,l),Dt=new bg(y,Z,st),U=new Og(D,te,st,ft),Nt=new km(D,K,te),ue=new Zm(D,K,te),te.programs=Ft.programs,y.capabilities=st,y.extensions=K,y.properties=Ct,y.renderLists=Lt,y.shadowMap=Dt,y.state=ft,y.info=te}_t();const Y=new Ng(y,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=K.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=K.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(X,$,!1))},this.getSize=function(E){return E.set(X,$)},this.setSize=function(E,O,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,$=O,e.width=Math.floor(E*H),e.height=Math.floor(O*H),V===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(X*H,$*H).floor()},this.setDrawingBufferSize=function(E,O,V){X=E,$=O,H=V,e.width=Math.floor(E*V),e.height=Math.floor(O*V),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,O,V,W){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,O,V,W),ft.viewport(C.copy(St).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,O,V,W){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,O,V,W),ft.scissor(N.copy(Xt).multiplyScalar(H).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(E){ft.setScissorTest(Zt=E)},this.setOpaqueSort=function(E){lt=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(E=!0,O=!0,V=!0){let W=0;if(E){let z=!1;if(A!==null){const ct=A.texture.format;z=ct===Zr||ct===Kr||ct===Yr}if(z){const ct=A.texture.type,Mt=ct===Ji||ct===In||ct===Xs||ct===cs||ct===Wr||ct===Xr,Tt=Wt.getClearColor(),vt=Wt.getClearAlpha(),Ot=Tt.r,zt=Tt.g,It=Tt.b;Mt?(g[0]=Ot,g[1]=zt,g[2]=It,g[3]=vt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ot,x[1]=zt,x[2]=It,x[3]=vt,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}O&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Wt.dispose(),Lt.dispose(),se.dispose(),Ct.dispose(),S.dispose(),G.dispose(),Z.dispose(),fe.dispose(),U.dispose(),Ft.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",$t),Y.removeEventListener("sessionend",me),ae.stop()};function j(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=te.autoReset,O=Dt.enabled,V=Dt.autoUpdate,W=Dt.needsUpdate,z=Dt.type;_t(),te.autoReset=E,Dt.enabled=O,Dt.autoUpdate=V,Dt.needsUpdate=W,Dt.type=z}function bt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const O=E.target;O.removeEventListener("dispose",Q),gt(O)}function gt(E){pt(E),Ct.remove(E)}function pt(E){const O=Ct.get(E).programs;O!==void 0&&(O.forEach(function(V){Ft.releaseProgram(V)}),E.isShaderMaterial&&Ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,V,W,z,ct){O===null&&(O=ge);const Mt=z.isMesh&&z.matrixWorld.determinant()<0,Tt=tn(E,O,V,W,z);ft.setMaterial(W,Mt);let vt=V.index,Ot=1;if(W.wireframe===!0){if(vt=it.getWireframeAttribute(V),vt===void 0)return;Ot=2}const zt=V.drawRange,It=V.attributes.position;let jt=zt.start*Ot,re=(zt.start+zt.count)*Ot;ct!==null&&(jt=Math.max(jt,ct.start*Ot),re=Math.min(re,(ct.start+ct.count)*Ot)),vt!==null?(jt=Math.max(jt,0),re=Math.min(re,vt.count)):It!=null&&(jt=Math.max(jt,0),re=Math.min(re,It.count));const Se=re-jt;if(Se<0||Se===1/0)return;fe.setup(z,W,Tt,V,vt);let be,Jt=Nt;if(vt!==null&&(be=J.get(vt),Jt=ue,Jt.setIndex(be)),z.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*we()),Jt.setMode(D.LINES)):Jt.setMode(D.TRIANGLES);else if(z.isLine){let Gt=W.linewidth;Gt===void 0&&(Gt=1),ft.setLineWidth(Gt*we()),z.isLineSegments?Jt.setMode(D.LINES):z.isLineLoop?Jt.setMode(D.LINE_LOOP):Jt.setMode(D.LINE_STRIP)}else z.isPoints?Jt.setMode(D.POINTS):z.isSprite&&Jt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Jt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Gt=z._multiDrawStarts,De=z._multiDrawCounts,le=z._multiDrawCount,oi=vt?J.get(vt).bytesPerElement:1,Nn=Ct.get(W).currentProgram.getUniforms();for(let ci=0;ci<le;ci++)Nn.setValue(D,"_gl_DrawID",ci),Jt.render(Gt[ci]/oi,De[ci])}else if(z.isInstancedMesh)Jt.renderInstances(jt,Se,z.count);else if(V.isInstancedBufferGeometry){const Gt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,De=Math.min(V.instanceCount,Gt);Jt.renderInstances(jt,Se,De)}else Jt.render(jt,Se)};function ot(E,O,V){E.transparent===!0&&E.side===Me&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,Ce(E,O,V),E.side=ji,E.needsUpdate=!0,Ce(E,O,V),E.side=Me):Ce(E,O,V)}this.compile=function(E,O,V=null){V===null&&(V=E),f=se.get(V),f.init(O),v.push(f),V.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),E!==V&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const W=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ct=z.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){const Tt=ct[Mt];ot(Tt,V,z),W.add(Tt)}else ot(ct,V,z),W.add(ct)}),v.pop(),f=null,W},this.compileAsync=function(E,O,V=null){const W=this.compile(E,O,V);return new Promise(z=>{function ct(){if(W.forEach(function(Mt){Ct.get(Mt).currentProgram.isReady()&&W.delete(Mt)}),W.size===0){z(E);return}setTimeout(ct,10)}K.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ut=null;function Yt(E){Ut&&Ut(E)}function $t(){ae.stop()}function me(){ae.start()}const ae=new Nh;ae.setAnimationLoop(Yt),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(E){Ut=E,Y.setAnimationLoop(E),E===null?ae.stop():ae.start()},Y.addEventListener("sessionstart",$t),Y.addEventListener("sessionend",me),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,A),f=se.get(E,v.length),f.init(O),v.push(f),Pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(Pt),at=this.localClippingEnabled,rt=ut.init(this.clippingPlanes,at),m=Lt.get(E,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ct=y.xr.getDepthSensingMesh();ct!==null&&ee(ct,O,-1/0,y.sortObjects)}ee(E,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(lt,mt),ne=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ne&&Wt.addToRenderList(m,E),this.info.render.frame++,rt===!0&&ut.beginShadows();const V=f.state.shadowsArray;Dt.render(V,E,O),rt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ct=O.cameras;if(z.length>0)for(let Mt=0,Tt=ct.length;Mt<Tt;Mt++){const vt=ct[Mt];li(W,z,E,vt)}ne&&Wt.render(E);for(let Mt=0,Tt=ct.length;Mt<Tt;Mt++){const vt=ct[Mt];Ie(m,E,vt,vt.viewport)}}else z.length>0&&li(W,z,E,O),ne&&Wt.render(E),Ie(m,E,O);A!==null&&w===0&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,O),fe.resetDefaultState(),T=-1,_=null,v.pop(),v.length>0?(f=v[v.length-1],rt===!0&&ut.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ee(E,O,V,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){W&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);const Mt=Z.update(E),Tt=E.material;Tt.visible&&m.push(E,Mt,Tt,V,Vt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const Mt=Z.update(E),Tt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Vt.copy(Mt.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(Tt)){const vt=Mt.groups;for(let Ot=0,zt=vt.length;Ot<zt;Ot++){const It=vt[Ot],jt=Tt[It.materialIndex];jt&&jt.visible&&m.push(E,Mt,jt,V,Vt.z,It)}}else Tt.visible&&m.push(E,Mt,Tt,V,Vt.z,null)}}const ct=E.children;for(let Mt=0,Tt=ct.length;Mt<Tt;Mt++)ee(ct[Mt],O,V,W)}function Ie(E,O,V,W){const z=E.opaque,ct=E.transmissive,Mt=E.transparent;f.setupLightsView(V),rt===!0&&ut.setGlobalState(y.clippingPlanes,V),W&&ft.viewport(C.copy(W)),z.length>0&&qe(z,O,V),ct.length>0&&qe(ct,O,V),Mt.length>0&&qe(Mt,O,V),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function li(E,O,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new _i(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Di:Ji,minFilter:Xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const ct=f.state.transmissionRenderTarget[W.id],Mt=W.viewport||C;ct.setSize(Mt.z*y.transmissionResolutionScale,Mt.w*y.transmissionResolutionScale);const Tt=y.getRenderTarget();y.setRenderTarget(ct),y.getClearColor(F),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),ne&&Wt.render(V);const vt=y.toneMapping;y.toneMapping=mn;const Ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),rt===!0&&ut.setGlobalState(y.clippingPlanes,W),qe(E,V,W),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),K.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let It=0,jt=O.length;It<jt;It++){const re=O[It],Se=re.object,be=re.geometry,Jt=re.material,Gt=re.group;if(Jt.side===Me&&Se.layers.test(W.layers)){const De=Jt.side;Jt.side=$e,Jt.needsUpdate=!0,ht(Se,V,W,be,Jt,Gt),Jt.side=De,Jt.needsUpdate=!0,zt=!0}}zt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}y.setRenderTarget(Tt),y.setClearColor(F,k),Ot!==void 0&&(W.viewport=Ot),y.toneMapping=vt}function qe(E,O,V){const W=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ct=E.length;z<ct;z++){const Mt=E[z],Tt=Mt.object,vt=Mt.geometry,Ot=W===null?Mt.material:W,zt=Mt.group;Tt.layers.test(V.layers)&&ht(Tt,O,V,vt,Ot,zt)}}function ht(E,O,V,W,z,ct){E.onBeforeRender(y,O,V,W,z,ct),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(y,O,V,W,E,ct),z.transparent===!0&&z.side===Me&&z.forceSinglePass===!1?(z.side=$e,z.needsUpdate=!0,y.renderBufferDirect(V,O,W,z,E,ct),z.side=ji,z.needsUpdate=!0,y.renderBufferDirect(V,O,W,z,E,ct),z.side=Me):y.renderBufferDirect(V,O,W,z,E,ct),E.onAfterRender(y,O,V,W,z,ct)}function Ce(E,O,V){O.isScene!==!0&&(O=ge);const W=Ct.get(E),z=f.state.lights,ct=f.state.shadowsArray,Mt=z.state.version,Tt=Ft.getParameters(E,z.state,ct,O,V),vt=Ft.getProgramCacheKey(Tt);let Ot=W.programs;W.environment=E.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(E.isMeshStandardMaterial?G:S).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Q),Ot=new Map,W.programs=Ot);let zt=Ot.get(vt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===Mt)return si(E,Tt),zt}else Tt.uniforms=Ft.getUniforms(E),E.onBeforeCompile(Tt,y),zt=Ft.acquireProgram(Tt,vt),Ot.set(vt,zt),W.uniforms=Tt.uniforms;const It=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=ut.uniform),si(E,Tt),W.needsLights=Ln(E),W.lightsStateVersion=Mt,W.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function vn(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=zo.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function si(E,O){const V=Ct.get(E);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function tn(E,O,V,W,z){O.isScene!==!0&&(O=ge),P.resetTextureUnits();const ct=O.fog,Mt=W.isMeshStandardMaterial?O.environment:null,Tt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ni,vt=(W.isMeshStandardMaterial?G:S).get(W.envMap||Mt),Ot=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!V.morphAttributes.position,jt=!!V.morphAttributes.normal,re=!!V.morphAttributes.color;let Se=mn;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=y.toneMapping);const be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Jt=be!==void 0?be.length:0,Gt=Ct.get(W),De=f.state.lights;if(rt===!0&&(at===!0||E!==_)){const Je=E===_&&W.id===T;ut.setState(W,E,Je)}let le=!1;W.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==De.state.version||Gt.outputColorSpace!==Tt||z.isBatchedMesh&&Gt.batching===!1||!z.isBatchedMesh&&Gt.batching===!0||z.isBatchedMesh&&Gt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Gt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Gt.instancing===!1||!z.isInstancedMesh&&Gt.instancing===!0||z.isSkinnedMesh&&Gt.skinning===!1||!z.isSkinnedMesh&&Gt.skinning===!0||z.isInstancedMesh&&Gt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Gt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Gt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Gt.instancingMorph===!1&&z.morphTexture!==null||Gt.envMap!==vt||W.fog===!0&&Gt.fog!==ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ut.numPlanes||Gt.numIntersection!==ut.numIntersection)||Gt.vertexAlphas!==Ot||Gt.vertexTangents!==zt||Gt.morphTargets!==It||Gt.morphNormals!==jt||Gt.morphColors!==re||Gt.toneMapping!==Se||Gt.morphTargetsCount!==Jt)&&(le=!0):(le=!0,Gt.__version=W.version);let oi=Gt.currentProgram;le===!0&&(oi=Ce(W,O,z));let Nn=!1,ci=!1,As=!1;const Le=oi.getUniforms(),fi=Gt.uniforms;if(ft.useProgram(oi.program)&&(Nn=!0,ci=!0,As=!0),W.id!==T&&(T=W.id,ci=!0),Nn||_!==E){ft.buffers.depth.getReversed()?(dt.copy(E.projectionMatrix),Wd(dt),Xd(dt),Le.setValue(D,"projectionMatrix",dt)):Le.setValue(D,"projectionMatrix",E.projectionMatrix),Le.setValue(D,"viewMatrix",E.matrixWorldInverse);const ai=Le.map.cameraPosition;ai!==void 0&&ai.setValue(D,Bt.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Le.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,ci=!0,As=!0)}if(z.isSkinnedMesh){Le.setOptional(D,z,"bindMatrix"),Le.setOptional(D,z,"bindMatrixInverse");const Je=z.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Le.setValue(D,"boneTexture",Je.boneTexture,P))}z.isBatchedMesh&&(Le.setOptional(D,z,"batchingTexture"),Le.setValue(D,"batchingTexture",z._matricesTexture,P),Le.setOptional(D,z,"batchingIdTexture"),Le.setValue(D,"batchingIdTexture",z._indirectTexture,P),Le.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Le.setValue(D,"batchingColorTexture",z._colorsTexture,P));const mi=V.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&qt.update(z,V,oi),(ci||Gt.receiveShadow!==z.receiveShadow)&&(Gt.receiveShadow=z.receiveShadow,Le.setValue(D,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(fi.envMap.value=vt,fi.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(fi.envMapIntensity.value=O.environmentIntensity),ci&&(Le.setValue(D,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&Ti(fi,As),ct&&W.fog===!0&&xt.refreshFogUniforms(fi,ct),xt.refreshMaterialUniforms(fi,W,H,$,f.state.transmissionRenderTarget[E.id]),zo.upload(D,vn(Gt),fi,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(zo.upload(D,vn(Gt),fi,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Le.setValue(D,"center",z.center),Le.setValue(D,"modelViewMatrix",z.modelViewMatrix),Le.setValue(D,"normalMatrix",z.normalMatrix),Le.setValue(D,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Je=W.uniformsGroups;for(let ai=0,sa=Je.length;ai<sa;ai++){const yn=Je[ai];U.update(yn,oi),U.bind(yn,oi)}}return oi}function Ti(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Ln(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,O,V){Ct.get(E.texture).__webglTexture=O,Ct.get(E.depthTexture).__webglTexture=V;const W=Ct.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const V=Ct.get(E);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const js=D.createFramebuffer();this.setRenderTarget=function(E,O=0,V=0){A=E,b=O,w=V;let W=!0,z=null,ct=!1,Mt=!1;if(E){const vt=Ct.get(E);if(vt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(vt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(vt.__hasExternalTextures)P.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const It=E.depthTexture;if(vt.__boundDepthTexture!==It){if(It!==null&&Ct.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Mt=!0);const zt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?z=zt[O][V]:z=zt[O],ct=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?z=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[V]:z=zt,C.copy(E.viewport),N.copy(E.scissor),B=E.scissorTest}else C.copy(St).multiplyScalar(H).floor(),N.copy(Xt).multiplyScalar(H).floor(),B=Zt;if(V!==0&&(z=js),ft.bindFramebuffer(D.FRAMEBUFFER,z)&&W&&ft.drawBuffers(E,z),ft.viewport(C),ft.scissor(N),ft.setScissorTest(B),ct){const vt=Ct.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,vt.__webglTexture,V)}else if(Mt){const vt=Ct.get(E.texture),Ot=O;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,V,Ot)}else if(E!==null&&V!==0){const vt=Ct.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,V)}T=-1},this.readRenderTargetPixels=function(E,O,V,W,z,ct,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){ft.bindFramebuffer(D.FRAMEBUFFER,Tt);try{const vt=E.texture,Ot=vt.format,zt=vt.type;if(!st.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&V>=0&&V<=E.height-z&&D.readPixels(O,V,W,z,Qt.convert(Ot),Qt.convert(zt),ct)}finally{const vt=A!==null?Ct.get(A).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(E,O,V,W,z,ct,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){const vt=E.texture,Ot=vt.format,zt=vt.type;if(!st.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-W&&V>=0&&V<=E.height-z){ft.bindFramebuffer(D.FRAMEBUFFER,Tt);const It=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,It),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),D.readPixels(O,V,W,z,Qt.convert(Ot),Qt.convert(zt),0);const jt=A!==null?Ct.get(A).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,jt);const re=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Vd(D,re,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,It),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(It),D.deleteSync(re),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,V=0){E.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-V),z=Math.floor(E.image.width*W),ct=Math.floor(E.image.height*W),Mt=O!==null?O.x:0,Tt=O!==null?O.y:0;P.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Mt,Tt,z,ct),ft.unbindTexture()};const Es=D.createFramebuffer(),Dn=D.createFramebuffer();this.copyTextureToTexture=function(E,O,V=null,W=null,z=0,ct=null){E.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],O=arguments[2],ct=arguments[3]||0,V=null),ct===null&&(z!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=z,z=0):ct=0);let Mt,Tt,vt,Ot,zt,It,jt,re,Se;const be=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(V!==null)Mt=V.max.x-V.min.x,Tt=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,zt=V.min.y,It=V.isBox3?V.min.z:0;else{const mi=Math.pow(2,-z);Mt=Math.floor(be.width*mi),Tt=Math.floor(be.height*mi),E.isDataArrayTexture?vt=be.depth:E.isData3DTexture?vt=Math.floor(be.depth*mi):vt=1,Ot=0,zt=0,It=0}W!==null?(jt=W.x,re=W.y,Se=W.z):(jt=0,re=0,Se=0);const Jt=Qt.convert(O.format),Gt=Qt.convert(O.type);let De;O.isData3DTexture?(P.setTexture3D(O,0),De=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),De=D.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const le=D.getParameter(D.UNPACK_ROW_LENGTH),oi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Nn=D.getParameter(D.UNPACK_SKIP_PIXELS),ci=D.getParameter(D.UNPACK_SKIP_ROWS),As=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,It);const Le=E.isDataArrayTexture||E.isData3DTexture,fi=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const mi=Ct.get(E),Je=Ct.get(O),ai=Ct.get(mi.__renderTarget),sa=Ct.get(Je.__renderTarget);ft.bindFramebuffer(D.READ_FRAMEBUFFER,ai.__webglFramebuffer),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,sa.__webglFramebuffer);for(let yn=0;yn<vt;yn++)Le&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,z,It+yn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,ct,Se+yn)),D.blitFramebuffer(Ot,zt,Mt,Tt,jt,re,Mt,Tt,D.DEPTH_BUFFER_BIT,D.NEAREST);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||Ct.has(E)){const mi=Ct.get(E),Je=Ct.get(O);ft.bindFramebuffer(D.READ_FRAMEBUFFER,Es),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,Dn);for(let ai=0;ai<vt;ai++)Le?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mi.__webglTexture,z,It+ai):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mi.__webglTexture,z),fi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,ct,Se+ai):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,ct),z!==0?D.blitFramebuffer(Ot,zt,Mt,Tt,jt,re,Mt,Tt,D.COLOR_BUFFER_BIT,D.NEAREST):fi?D.copyTexSubImage3D(De,ct,jt,re,Se+ai,Ot,zt,Mt,Tt):D.copyTexSubImage2D(De,ct,jt,re,Ot,zt,Mt,Tt);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else fi?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(De,ct,jt,re,Se,Mt,Tt,vt,Jt,Gt,be.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(De,ct,jt,re,Se,Mt,Tt,vt,Jt,be.data):D.texSubImage3D(De,ct,jt,re,Se,Mt,Tt,vt,Jt,Gt,be):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,jt,re,Mt,Tt,Jt,Gt,be.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,jt,re,be.width,be.height,Jt,be.data):D.texSubImage2D(D.TEXTURE_2D,ct,jt,re,Mt,Tt,Jt,Gt,be);D.pixelStorei(D.UNPACK_ROW_LENGTH,le),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Nn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ci),D.pixelStorei(D.UNPACK_SKIP_IMAGES,As),ct===0&&O.generateMipmaps&&D.generateMipmap(De),ft.unbindTexture()},this.copyTextureToTexture3D=function(E,O,V=null,W=null,z=0){return E.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,E=arguments[2],O=arguments[3],z=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,V,W,z)},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){b=0,w=0,A=null,ft.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const Bh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ws{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Bg=new $o(-1,1,1,-1,0,1);class kg extends Fe{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}}const Gg=new kg;class ll{constructor(t){this._mesh=new L(Gg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class kh extends ws{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ps.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ll(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Rc extends ws{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class Hg extends ws{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Vg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new kt);this._width=i.width,this._height=i.height,e=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Di}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kh(Bh),this.copyPass.material.blending=Ki,this.clock=new Xu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Rc!==void 0&&(a instanceof Rc?i=!0:a instanceof Hg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Wg extends ws{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new tt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const Xg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class vs extends ws{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new kt(t.x,t.y):new kt(256,256),this.clearColor=new tt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(s,a,{type:Di}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new _i(s,a,{type:Di});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new _i(s,a,{type:Di});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}const r=Xg;this.highPassUniforms=ps.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new kt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Bh;this.copyUniforms=ps.clone(d.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:ve,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new tt,this.oldClearAlpha=1,this.basic=new Ht,this.fsQuad=new ll(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new kt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=vs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new kt(.5,.5)},direction:{value:new kt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}vs.BlurDirectionX=new kt(1,0);vs.BlurDirectionY=new kt(0,1);const qg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Yg extends ws{constructor(){super();const t=qg;this.uniforms=ps.clone(t.uniforms),this.material=new Mu({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ll(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kg{listeners=new Map;on(t,e){let i=this.listeners.get(t);return i||(i=new Set,this.listeners.set(t,i)),i.add(e),()=>this.off(t,e)}once(t,e){const i=n=>{this.off(t,i),e(n)};return this.on(t,i)}off(t,e){const i=this.listeners.get(t);i&&(i.delete(e),i.size===0&&this.listeners.delete(t))}emit(t,e){const i=this.listeners.get(t);if(i)for(const n of Array.from(i))n(e)}}class Zg{events=new Kg;_state="MENU";_activeAct="ACT1_TAXI";_teaserTarget;cash=0;rating=5;ratingTag="";ratingOverride="";faresCompleted=0;contractsCompleted=0;weirdness=0;muted=!1;runStartTimeMs=Date.now();score=0;combo=1;comboTimer=0;comboMaxTime=4.6;overdriveRemaining=0;addComboScore(t,e,i="gold"){this.comboTimer=this.comboMaxTime;const n=Math.round(e*this.combo);return this.score+=n,this.events.emit("combo:popup",{label:t,points:n,combo:this.combo,tone:i}),this.combo<5&&this.combo++,n}tickCombo(t){this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=1)),this.overdriveRemaining>0&&(this.overdriveRemaining=Math.max(0,this.overdriveRemaining-t))}getElapsedSeconds(){return Math.max(1,Math.round((Date.now()-this.runStartTimeMs)/1e3))}get state(){return this._state}get activeAct(){return this._activeAct}get teaserTarget(){return this._teaserTarget}setState(t,e){const i=this._state;this._state=t,this._teaserTarget=e,(t==="FREE_ROAM"||t==="ACT1_TAXI"||t==="ACT2_HITMAN"||t==="ACT3_UFO"||t==="ACT4_GLITCH")&&(this._activeAct=t),this.events.emit("state:change",{from:i,to:t,teaserTarget:e})}startShift(){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.setState("ACT1_TAXI")}startFreeRoam(){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.setState("FREE_ROAM")}returnToMenu(){this.ratingOverride="",this.ratingTag="",this.setState("MENU")}advanceNextAct(){if(this._activeAct==="ACT1_TAXI"){this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT2_HITMAN"){this.setState("ACT3_UFO");return}if(this._activeAct==="ACT3_UFO"){this.weirdness=999,this.setState("ACT4_GLITCH");return}if(this._activeAct==="ACT4_GLITCH"){this.weirdness=999,this.setState("ENDING");return}this.triggerNextActTeaser()}triggerNextActTeaser(){if(this._state==="FREE_ROAM")return;if(this._activeAct==="ACT1_TAXI"&&this._state==="ACT1_TAXI"){this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT2_HITMAN"&&this._state==="ACT2_HITMAN"){this.setState("ACT3_UFO");return}if(this._activeAct==="ACT3_UFO"&&this._state==="ACT3_UFO"){this.weirdness=999,this.setState("ACT4_GLITCH");return}if(this._activeAct==="ACT4_GLITCH"&&this._state==="ACT4_GLITCH"){this.weirdness=999,this.setState("ENDING");return}const e={MENU:"ACT2_HITMAN",FREE_ROAM:"FREE_ROAM",ACT1_TAXI:"ACT2_HITMAN",ACT2_HITMAN:"ACT3_UFO",ACT3_UFO:"ACT4_GLITCH",ACT4_GLITCH:"ENDING",TRANSITION:"ACT4_GLITCH",ENDING:"MENU"}[this._activeAct];if(e==="ENDING"){this.weirdness=999,this.setState("ENDING");return}this.setState("TRANSITION",e)}restartCurrentAct(){if(this._activeAct==="FREE_ROAM"){this.events.emit("act:restart",{act:"FREE_ROAM"}),this.setState("FREE_ROAM");return}if(this._activeAct==="ACT1_TAXI"){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.events.emit("act:restart",{act:"ACT1_TAXI"}),this.setState("ACT1_TAXI");return}if(this._activeAct==="ACT2_HITMAN"){this.contractsCompleted=0,this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT2_HITMAN"}),this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT3_UFO"){this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT3_UFO"}),this.setState("ACT3_UFO");return}if(this._activeAct==="ACT4_GLITCH"){this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT4_GLITCH"}),this.setState("ACT4_GLITCH");return}this.events.emit("act:restart",{act:this._activeAct}),this.setState(this._activeAct)}addCash(t){this.cash=Math.max(0,Math.round(this.cash+t))}adjustRating(t){const e=this.rating;return this.rating=Math.min(5,Math.max(1,Math.round((this.rating+t)*100)/100)),this.rating-e}incrementWeirdness(t=1){this.weirdness=Math.max(0,this.weirdness+t)}setMuted(t){this.muted=t,this.events.emit("audio:mute",{muted:t})}resetAct1Stats(){this.cash=0,this.rating=5,this.ratingTag="",this.ratingOverride="",this.faresCompleted=0,this.contractsCompleted=0,this.weirdness=0,this.score=0,this.combo=1,this.comboTimer=0,this.overdriveRemaining=0}}class $g{keys=new Set;keyPressHandlers=new Map;mouseButtons=new Set;mouseDeltaX=0;mouseDeltaY=0;lockedElement=null;disposed=!1;onKeyDownBound=t=>this.handleKeyDown(t);onKeyUpBound=t=>this.handleKeyUp(t);onBlurBound=()=>this.handleBlur();onMouseMoveBound=t=>this.handleMouseMove(t);onMouseDownBound=t=>this.mouseButtons.add(t.button);onMouseUpBound=t=>this.mouseButtons.delete(t.button);onPointerLockChangeBound=()=>{this.lockedElement=document.pointerLockElement};constructor(){window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("mousemove",this.onMouseMoveBound),window.addEventListener("mousedown",this.onMouseDownBound),window.addEventListener("mouseup",this.onMouseUpBound),document.addEventListener("pointerlockchange",this.onPointerLockChangeBound)}onKeyPress(t,e){let i=this.keyPressHandlers.get(t);return i||(i=new Set,this.keyPressHandlers.set(t,i)),i.add(e),()=>{const n=this.keyPressHandlers.get(t);n&&(n.delete(e),n.size===0&&this.keyPressHandlers.delete(t))}}isKeyDown(t){return this.keys.has(t)}getDriveInput(){const t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,i=this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0,n=this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0,s=this.keys.has("Space"),a=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");return{throttle:t,brake:e,steer:i-n,handbrake:s,boost:a}}requestPointerLock(t){if(document.pointerLockElement!==t&&typeof t.requestPointerLock=="function")try{const e=t.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitPointerLock(){document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}isPointerLocked(){return this.lockedElement!==null}consumeMouseDelta(){const t=this.mouseDeltaX,e=this.mouseDeltaY;return this.mouseDeltaX=0,this.mouseDeltaY=0,{dx:t,dy:e}}isMouseButtonDown(t){return this.mouseButtons.has(t)}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("mousemove",this.onMouseMoveBound),window.removeEventListener("mousedown",this.onMouseDownBound),window.removeEventListener("mouseup",this.onMouseUpBound),document.removeEventListener("pointerlockchange",this.onPointerLockChangeBound))}handleKeyDown(t){const e=t.target;if(!(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))&&((t.code==="Space"||t.code==="ArrowUp"||t.code==="ArrowDown"||t.code==="ArrowLeft"||t.code==="ArrowRight")&&t.preventDefault(),this.keys.add(t.code),!t.repeat)){const i=this.keyPressHandlers.get(t.code);if(i)for(const n of Array.from(i))n()}}handleKeyUp(t){this.keys.delete(t.code)}handleBlur(){this.keys.clear(),this.mouseButtons.clear(),this.mouseDeltaX=0,this.mouseDeltaY=0}handleMouseMove(t){this.lockedElement&&(this.mouseDeltaX+=t.movementX,this.mouseDeltaY+=t.movementY)}}class jg{ctx=null;masterGain=null;engineOscMain=null;engineOscSub=null;engineFilter=null;engineGain=null;rainGain=null;screechFilter=null;screechTone=null;screechGain=null;muted=!1;lastCollisionMs=0;tensionTimer=0;ufoHumTimer=0;glitchStutterTimer=0;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination),this.setupEngineLayer(),this.setupRainLayer(),this.setupScreechLayer()}this.ctx.state==="suspended"&&this.ctx.resume()}isMuted(){return this.muted}setMuted(t){if(this.muted=t,this.masterGain&&this.ctx){const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(t?0:.72,e,.04)}}toggleMute(){return this.setMuted(!this.muted),this.muted}updateVehicleAudio(t,e,i,n,s=!1,a=-1,r=1){if(!this.ctx||this.ctx.state!=="running")return;const l=this.ctx.currentTime;if(this.engineOscMain&&this.engineOscSub&&this.engineFilter&&this.engineGain){const c=Math.min(1.5,Math.max(0,t/150));let d;if(n&&a>=0)d=(48+a*124+(s?36:0))*r;else{const p=c<.34?c/.34:c<.68?(c-.34)/.34:(c-.68)/.32;d=n?(52+c*82+p*30+Math.abs(e)*18+(s?38:0))*r:40}const h=n?220+(a>=0?a*1250:c*950)+Math.abs(e)*380+(s?650:0):150,u=n?.068+(a>=0?a*.085:c*.08)+Math.abs(e)*.03+(s?.048:0):.025;this.engineOscMain.frequency.setTargetAtTime(d,l,.045),this.engineOscSub.frequency.setTargetAtTime(d*.5,l,.045),this.engineFilter.frequency.setTargetAtTime(h,l,.055),this.engineGain.gain.setTargetAtTime(u,l,.055)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(n?.14:.11,l,.25),this.screechGain&&this.screechFilter&&this.screechTone){const c=n?Math.min(1,Math.max(0,i)):0,d=c>.08?c*.15:0;this.screechGain.gain.setTargetAtTime(d,l,.035),this.screechFilter.frequency.setTargetAtTime(1380+c*480,l,.05),this.screechTone.frequency.setTargetAtTime(890+c*200,l,.05)}}playCollision(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=performance.now();if(e-this.lastCollisionMs<180)return;this.lastCollisionMs=e;const i=this.ctx.currentTime,n=Math.min(1,Math.max(.2,t/22)),s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(118+n*30,i),s.frequency.exponentialRampToValueAtTime(34,i+.22),a.gain.setValueAtTime(.32*n,i),a.gain.exponentialRampToValueAtTime(.001,i+.25),s.connect(a),a.connect(this.masterGain),s.start(i),s.stop(i+.26);const r=.16,l=Math.floor(this.ctx.sampleRate*r),c=this.ctx.createBuffer(1,l,this.ctx.sampleRate),d=c.getChannelData(0);for(let g=0;g<l;g++)d[g]=(Math.random()*2-1)*Math.exp(-g/(l*.28));const h=this.ctx.createBufferSource();h.buffer=c;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=520+n*650;const p=this.ctx.createGain();p.gain.setValueAtTime(.24*n,i),p.gain.exponentialRampToValueAtTime(.001,i+r),h.connect(u),u.connect(p),p.connect(this.masterGain),h.start(i)}playPickup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(329.63,t,.38,.11,"triangle"),this.playTone(493.88,t+.08,.45,.09,"sine"),this.playTone(739.99,t+.16,.55,.06,"sine")}playDropoff(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(392,t,.26,.1,"triangle"),this.playTone(493.88,t+.07,.28,.1,"triangle"),this.playTone(587.33,t+.14,.34,.11,"sine"),this.playTone(783.99,t+.21,.52,.1,"sine")}playTeaserSting(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(55,t),e.frequency.exponentialRampToValueAtTime(41.2,t+1.6);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(95,t+1.7),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.24,t+.08),i.gain.exponentialRampToValueAtTime(.001,t+1.8),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.85),this.playTone(110,t+.02,1.4,.07,"triangle"),this.playTone(155.56,t+.05,1.5,.06,"sine")}playGunshot(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(195,t),e.frequency.exponentialRampToValueAtTime(42,t+.095),i.gain.setValueAtTime(.28,t),i.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.12);const n=.09,s=Math.floor(this.ctx.sampleRate*n),a=this.ctx.createBuffer(1,s,this.ctx.sampleRate),r=a.getChannelData(0);for(let h=0;h<s;h++)r[h]=(Math.random()*2-1)*Math.exp(-h/(s*.2));const l=this.ctx.createBufferSource();l.buffer=a;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1450+Math.random()*280,t),c.Q.value=.85;const d=this.ctx.createGain();d.gain.setValueAtTime(.26,t),d.gain.exponentialRampToValueAtTime(.001,t+n),l.connect(c),c.connect(d),d.connect(this.masterGain),l.start(t)}playEnemyShot(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.08,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(i*.24));const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=980,r.Q.value=1.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.14,t),l.gain.exponentialRampToValueAtTime(.001,t+e),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t),this.playTone(130,t,.06,.09,"sine")}playReload(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(620,t,.06,.09,"square"),this.playTone(440,t+.52,.08,.1,"triangle"),this.playTone(780,t+.96,.07,.09,"sawtooth"),this.playTone(960,t+1.01,.06,.07,"square")}playHitMarker(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(2400,t,.036,.085,"triangle")}playPlayerDamage(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(98,t),e.frequency.exponentialRampToValueAtTime(30,t+.18);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=260,i.gain.setValueAtTime(.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.21)}playCashPickup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(880,t,.12,.08,"sine"),this.playTone(1318.5,t+.07,.22,.08,"sine")}updateShootoutTension(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.tensionTimer=0;return}if(this.tensionTimer-=e,this.tensionTimer<=0){this.tensionTimer=.625;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),a=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(55,i),n.frequency.exponentialRampToValueAtTime(48,i+.22),s.type="lowpass",s.frequency.value=160,a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.085,i+.025),a.gain.exponentialRampToValueAtTime(.001,i+.28),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(i),n.stop(i+.3)}}playAlienHorn(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=[55,58.27,82.41];for(const i of e){const n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),a=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*.72,t+2.2),s.type="lowpass",s.frequency.setValueAtTime(160,t),s.frequency.exponentialRampToValueAtTime(640,t+.55),s.frequency.exponentialRampToValueAtTime(140,t+2.2),a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.11,t+.25),a.gain.exponentialRampToValueAtTime(.001,t+2.35),n.connect(s),s.connect(a),a.connect(this.masterGain),n.start(t),n.stop(t+2.4)}}updateUfoHum(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.ufoHumTimer=0;return}if(this.ufoHumTimer-=e,this.ufoHumTimer<=0){this.ufoHumTimer=.85;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(74,i),n.frequency.linearRampToValueAtTime(92,i+.42),n.frequency.linearRampToValueAtTime(70,i+.84),s.gain.setValueAtTime(.001,i),s.gain.linearRampToValueAtTime(.045,i+.22),s.gain.exponentialRampToValueAtTime(.001,i+.86),n.connect(s),s.connect(this.masterGain),n.start(i),n.stop(i+.88)}}playLaserCharge(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(210,t),e.frequency.exponentialRampToValueAtTime(1180,t+1.15);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(1900,t+1.15),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.075,t+.9),i.gain.exponentialRampToValueAtTime(.001,t+1.2),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.22)}playLaserZap(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(860,t),e.frequency.exponentialRampToValueAtTime(55,t+.35),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.4)}playPortalWhoosh(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.9,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=Math.random()*2-1;const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(220,t),r.frequency.exponentialRampToValueAtTime(1600,t+.42),r.frequency.exponentialRampToValueAtTime(260,t+e),r.Q.value=3.2;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.22,t+.28),l.gain.exponentialRampToValueAtTime(.001,t+e),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t)}playExplosion(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(110,t),e.frequency.exponentialRampToValueAtTime(24,t+1.1),i.gain.setValueAtTime(.38,t),i.gain.exponentialRampToValueAtTime(.001,t+1.2),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.25);const n=1,s=Math.floor(this.ctx.sampleRate*n),a=this.ctx.createBuffer(1,s,this.ctx.sampleRate),r=a.getChannelData(0);for(let h=0;h<s;h++)r[h]=(Math.random()*2-1)*Math.exp(-h/(s*.36));const l=this.ctx.createBufferSource();l.buffer=a;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(980,t),c.frequency.exponentialRampToValueAtTime(120,t+n);const d=this.ctx.createGain();d.gain.setValueAtTime(.3,t),d.gain.exponentialRampToValueAtTime(.001,t+n),l.connect(c),c.connect(d),d.connect(this.masterGain),l.start(t)}playBossSting(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(73.42,t,1.5,.16,"sawtooth"),this.playTone(110,t+.04,1.4,.11,"triangle"),this.playTone(155.56,t+.08,1.5,.1,"sawtooth")}updateGlitchStutter(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.glitchStutterTimer=0;return}if(this.glitchStutterTimer-=e,this.glitchStutterTimer<=0){this.glitchStutterTimer=.28+Math.random()*.24;const i=this.ctx.currentTime,n=[55,110,61.74,82.41,146.83],s=n[Math.floor(Math.random()*n.length)],a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(s,i),a.frequency.setValueAtTime(s*(Math.random()>.5?1.5:.75),i+.055);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=420,r.gain.setValueAtTime(.032,i),r.gain.exponentialRampToValueAtTime(.001,i+.12),a.connect(l),l.connect(r),r.connect(this.masterGain),a.start(i),a.stop(i+.13)}}playDistortedChime(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(587.33,t,.14,.075,"square"),this.playTone(622.25,t+.03,.18,.065,"sawtooth"),this.playTone(1046.5,t+.07,.12,.045,"square")}playErrorBeep(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(880,t,.07,.08,"square"),this.playTone(440,t+.08,.11,.09,"square")}playBrokenFanfare(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(261.63,t,.18,.1,"sawtooth"),this.playTone(329.63,t+.16,.18,.1,"sawtooth"),this.playTone(392,t+.32,.22,.11,"sawtooth"),this.playTone(523.25,t+.52,.32,.12,"square");const e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(518,t+.82),e.frequency.linearRampToValueAtTime(212,t+1.45),e.frequency.setValueAtTime(311,t+1.48),e.frequency.exponentialRampToValueAtTime(72,t+2),i.gain.setValueAtTime(.11,t+.82),i.gain.exponentialRampToValueAtTime(.001,t+2.05),e.connect(i),i.connect(this.masterGain),e.start(t+.82),e.stop(t+2.08)}playBoostWhoosh(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.55,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let h=0;h<i;h++)s[h]=(Math.random()*2-1)*Math.exp(-h/(i*.5));const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(280,t),r.frequency.exponentialRampToValueAtTime(1950,t+.22),r.frequency.exponentialRampToValueAtTime(520,t+e),r.Q.value=1.6;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.28,t+.05),l.gain.exponentialRampToValueAtTime(.001,t+e),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t);const c=this.ctx.createOscillator(),d=this.ctx.createGain();c.type="sawtooth",c.frequency.setValueAtTime(65,t),c.frequency.exponentialRampToValueAtTime(185,t+.28),d.gain.setValueAtTime(.14,t),d.gain.exponentialRampToValueAtTime(.001,t+.35),c.connect(d),d.connect(this.masterGain),c.start(t),c.stop(t+.36)}playPropSmash(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.14,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(i*.22));const a=this.ctx.createBufferSource();a.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(750+Math.random()*420,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.18,t),l.gain.exponentialRampToValueAtTime(.001,t+e),a.connect(r),r.connect(l),l.connect(this.masterGain),a.start(t),this.playTone(220+Math.random()*90,t,.08,.09,"triangle")}playCarHorn(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(349.23,t,.24,.075,"sawtooth"),this.playTone(440,t,.24,.065,"sawtooth")}playComboUp(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,i=440+Math.min(5,t)*95;this.playTone(i,e,.1,.065,"triangle"),this.playTone(i*1.25,e+.05,.14,.055,"sine")}playPickupPowerup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(523.25,t,.12,.09,"triangle"),this.playTone(659.25,t+.06,.14,.09,"triangle"),this.playTone(1046.5,t+.12,.24,.09,"sine")}playTone(t,e,i,n,s){if(!this.ctx||!this.masterGain)return;const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type=s,a.frequency.setValueAtTime(t,e),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(n,e+.02),r.gain.exponentialRampToValueAtTime(.001,e+i),a.connect(r),r.connect(this.masterGain),a.start(e),a.stop(e+i+.02)}setupEngineLayer(){!this.ctx||!this.masterGain||(this.engineOscMain=this.ctx.createOscillator(),this.engineOscMain.type="sawtooth",this.engineOscMain.frequency.value=46,this.engineOscSub=this.ctx.createOscillator(),this.engineOscSub.type="triangle",this.engineOscSub.frequency.value=23,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=180,this.engineFilter.Q.value=2,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=.02,this.engineOscMain.connect(this.engineFilter),this.engineOscSub.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOscMain.start(),this.engineOscSub.start())}setupRainLayer(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.sampleRate*3,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);let n=0,s=0,a=0,r=0,l=0,c=0,d=0;for(let g=0;g<t;g++){const x=Math.random()*2-1;n=.99886*n+x*.0555179,s=.99332*s+x*.0750759,a=.969*a+x*.153852,r=.8665*r+x*.3104856,l=.55*l+x*.5329522,c=-.7616*c-x*.016898,i[g]=(n+s+a+r+l+c+d+x*.5362)*.09,d=x*.115926}const h=this.ctx.createBufferSource();h.buffer=e,h.loop=!0;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=1150,u.Q.value=.55;const p=this.ctx.createBiquadFilter();p.type="highshelf",p.frequency.value=3200,p.gain.value=3.5,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=.11,h.connect(u),u.connect(p),p.connect(this.rainGain),this.rainGain.connect(this.masterGain),h.start()}setupScreechLayer(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.sampleRate*1.5,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);for(let a=0;a<t;a++)i[a]=Math.random()*2-1;const n=this.ctx.createBufferSource();n.buffer=e,n.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1450,this.screechFilter.Q.value=9,this.screechTone=this.ctx.createOscillator(),this.screechTone.type="triangle",this.screechTone.frequency.value=920;const s=this.ctx.createGain();s.gain.value=.08,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,n.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechTone.connect(s),s.connect(this.screechGain),this.screechGain.connect(this.masterGain),n.start(),this.screechTone.start()}playGearShift(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.075),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let l=0;l<e;l++)n[l]=(Math.random()*2-1)*Math.exp(-l/(e*.25));const s=this.ctx.createBufferSource();s.buffer=i;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const r=this.ctx.createGain();r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(.001,t+.08),s.connect(a),a.connect(r),r.connect(this.masterGain),s.start(t)}playCarSwitch(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(440,t,.1,.09,"triangle"),this.playTone(659.25,t+.06,.16,.1,"sine")}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}function Cc(o){let t=o;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class Jg{camera;chaseHeading=0;currentPos=new I(0,8,-14);currentLook=new I(0,1.5,4);currentFov=58;shakeTrauma=0;menuAngle=.45;bobPhase=0;viewMode="CHASE_CLOSE";constructor(t){this.camera=t}cycleViewMode(){const t=["CHASE_CLOSE","CHASE_FAR","HOOD"],e=t.indexOf(this.viewMode);return this.viewMode=t[(e+1)%t.length],this.viewMode}getViewModeLabel(){return this.viewMode==="CHASE_CLOSE"?"CLOSE CHASE":this.viewMode==="CHASE_FAR"?"FAR CHASE":"HOOD CAM"}snapBehind(t,e){this.chaseHeading=e;const i=Math.sin(e),n=Math.cos(e);this.currentPos.set(t.x-i*10.6,t.y+4.9,t.z-n*10.6),this.currentLook.set(t.x+i*6.5,t.y+1.5,t.z+n*6.5),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}addShake(t){this.shakeTrauma=Math.min(1,this.shakeTrauma+t)}updateMenuOrbit(t,e){this.menuAngle+=t*.14;const i=11.2,n=e.x+Math.sin(this.menuAngle)*i,s=e.z+Math.cos(this.menuAngle)*i,a=3.45+Math.sin(this.menuAngle*1.4)*.35,r=1-Math.exp(-3*t);this.currentPos.x+=(n-this.currentPos.x)*r,this.currentPos.y+=(a-this.currentPos.y)*r,this.currentPos.z+=(s-this.currentPos.z)*r,this.currentLook.x+=(e.x-this.currentLook.x)*r,this.currentLook.y+=(e.y+1.25-this.currentLook.y)*r,this.currentLook.z+=(e.z-this.currentLook.z)*r,this.currentFov+=(54-this.currentFov)*r,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}updateChase(t,e,i,n,s=!1,a=0,r=0){const l=Math.min(1,Math.abs(n)/48);this.bobPhase+=t*(4.8+l*14+(s?8:0));const c=Math.sin(this.bobPhase)*(.04*l+(s?.025:0));if(this.viewMode==="HOOD"){const X=Math.sin(i),$=Math.cos(i),H=Math.min(84,62+l*12+(s?10:0));this.currentFov+=(H-this.currentFov)*(1-Math.exp(-8*t)),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let lt=0,mt=0;if(this.shakeTrauma>.001||s){const St=this.shakeTrauma*this.shakeTrauma*.25+(s?.022:0);lt=(Math.random()*2-1)*St,mt=(Math.random()*2-1)*St,this.shakeTrauma=Math.max(0,this.shakeTrauma-t*2.8)}this.camera.position.set(e.x+X*1.15+lt,e.y+1.32+c*.4+mt,e.z+$*1.15),this.camera.lookAt(e.x+X*24,e.y+1.12,e.z+$*24);return}let d=i;const h=Math.hypot(a,r);if(h>8.5){const X=Math.atan2(a,r);if(Math.sin(i)*(a/h)+Math.cos(i)*(r/h)>.25){const H=Cc(X-i);d=i+H*.48}}const u=Cc(d-this.chaseHeading),p=1-Math.exp((s?-7.2:-5.8)*t);this.chaseHeading+=u*p;const g=Math.sin(this.chaseHeading),x=Math.cos(this.chaseHeading),m=this.viewMode==="CHASE_CLOSE",f=(m?7.3:10.2)+l*(m?1.9:2.1)+(s?.7:0),M=(m?2.85:4.25)+l*.25+c,v=e.x-g*f,y=e.y+M,R=e.z-x*f,b=1-Math.exp(-9.5*t);this.currentPos.x+=(v-this.currentPos.x)*b,this.currentPos.y+=(y-this.currentPos.y)*b,this.currentPos.z+=(R-this.currentPos.z)*b;const w=6.8+l*4.6+(s?2:0),A=e.x+Math.sin(i)*w,T=e.y+(m?1.2:1.45),_=e.z+Math.cos(i)*w,C=1-Math.exp(-11.5*t);this.currentLook.x+=(A-this.currentLook.x)*C,this.currentLook.y+=(T-this.currentLook.y)*C,this.currentLook.z+=(_-this.currentLook.z)*C;const N=Math.min(82,56+l*16+(s?10:0)),B=1-Math.exp((s?-8.5:-5.2)*t);this.currentFov+=(N-this.currentFov)*B,Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let F=0,k=0;if(this.shakeTrauma>.001||s){const X=this.shakeTrauma*this.shakeTrauma*.62+(s?.042:0);F=(Math.random()*2-1)*X,k=(Math.random()*2-1)*X,this.shakeTrauma=Math.max(0,this.shakeTrauma-t*2.8)}this.camera.position.set(this.currentPos.x+F,this.currentPos.y+k,this.currentPos.z),this.camera.lookAt(this.currentLook.x+F*.45,this.currentLook.y+k*.45,this.currentLook.z)}}class Jo extends L{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ze;const i=this,n=e.color!==void 0?new tt(e.color):new tt(8355711),s=e.textureWidth||512,a=e.textureHeight||512,r=e.clipBias||0,l=e.shader||Jo.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,d=new hn,h=new I,u=new I,p=new I,g=new Kt,x=new I(0,0,-1),m=new ye,f=new I,M=new I,v=new ye,y=new Kt,R=this.camera,b=new _i(s,a,{samples:c,type:Di}),w=new Pe({name:l.name!==void 0?l.name:"unspecified",uniforms:ps.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=n,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(A,T,_){if(u.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(_.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),f.subVectors(u,p),f.dot(h)>0)return;f.reflect(h).negate(),f.add(u),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),M.subVectors(u,x),M.reflect(h).negate(),M.add(u),R.position.copy(f),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(h),R.lookAt(M),R.far=_.far,R.updateMatrixWorld(),R.projectionMatrix.copy(_.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(R.projectionMatrix),y.multiply(R.matrixWorldInverse),y.multiply(i.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(R.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const C=R.projectionMatrix;v.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],v.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],v.z=-1,v.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(v)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-r,C.elements[14]=m.w,i.visible=!1;const N=A.getRenderTarget(),B=A.xr.enabled,F=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(b),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(T,R),A.xr.enabled=B,A.shadowMap.autoUpdate=F,A.setRenderTarget(N);const k=_.viewport;k!==void 0&&A.state.viewport(k),i.visible=!0},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}}Jo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const ti=32,Ba=[-72,-24,24,72],Qg=[-96,-48,0,48,96],ln=104;function bs(o){let t=o>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function tx(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const n=i.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const l=r.getContext("2d");e.fillStyle="#202633",e.fillRect(0,0,512,512),n.fillStyle="#aeaeae",n.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512),l.fillStyle="#f6f6f6",l.fillRect(0,0,512,512);const c=bs(1949);for(let h=0;h<12e3;h++){const u=c()*512,p=c()*512,g=22+Math.floor(c()*30),x=c()>.88?3:c()>.5?2:1;e.fillStyle=`rgb(${g}, ${g+4}, ${g+12})`,e.fillRect(u,p,x,x);const m=95+Math.floor(c()*68);a.fillStyle=`rgb(${m},${m},${m})`,a.fillRect(u,p,x,x)}for(let h=0;h<14;h++){const u=c()*512,p=c()*512,g=24+c()*64,x=16+c()*44;e.fillStyle=`rgba(14, 17, 24, ${.18+c()*.22})`,e.fillRect(u,p,g,x),n.fillStyle="rgba(92, 92, 92, 0.35)",n.fillRect(u,p,g,x)}for(let h=0;h<8;h++){const u=c()*512;e.fillStyle="rgba(15, 19, 28, 0.16)",e.fillRect(u,0,12+c()*16,512),n.fillStyle="rgba(65, 65, 65, 0.28)",n.fillRect(u,0,12+c()*16,512)}for(let h=0;h<22;h++){let u=c()*512,p=c()*512,g=c()*Math.PI*2;const x=6+Math.floor(c()*9),m=[[u,p]];for(let M=0;M<x;M++){g+=(c()-.5)*.95;const v=9+c()*18;u+=Math.cos(g)*v,p+=Math.sin(g)*v,m.push([u,p])}const f=M=>{M.beginPath(),M.moveTo(m[0][0],m[0][1]);for(let v=1;v<m.length;v++)M.lineTo(m[v][0],m[v][1]);M.stroke()};e.strokeStyle="rgba(68, 80, 102, 0.24)",e.lineWidth=2.6,f(e),e.strokeStyle="rgba(8, 10, 15, 0.72)",e.lineWidth=1.25,f(e),n.strokeStyle="rgba(30, 30, 30, 0.72)",n.lineWidth=2,f(n),a.strokeStyle="rgba(18, 18, 18, 0.92)",a.lineWidth=2.2,f(a)}for(let h=0;h<20;h++){const u=c()*512,p=c()*512,g=34+c()*76,x=26+c()*58,m=(f,M,v,y)=>{const R=f.createRadialGradient(u,p,g*.1,u,p,g);R.addColorStop(0,M),R.addColorStop(.62,v),R.addColorStop(1,y),f.save(),f.translate(u,p),f.scale(1,x/g),f.translate(-u,-p),f.fillStyle=R,f.beginPath(),f.arc(u,p,g,0,Math.PI*2),f.fill(),f.restore()};m(n,"rgba(12,12,12,0.96)","rgba(26,26,26,0.85)","rgba(174,174,174,0)"),m(a,"rgba(128,128,128,0.95)","rgba(128,128,128,0.65)","rgba(128,128,128,0)"),m(e,"rgba(10,13,20,0.48)","rgba(12,16,25,0.28)","rgba(10,13,20,0)"),m(l,"rgba(154,154,154,0.9)","rgba(206,206,206,0.65)","rgba(246,246,246,0)")}const d=(h,u)=>{const p=new ri(h);return u&&(p.colorSpace=_e),p.wrapS=je,p.wrapT=je,p.repeat.set(7,7),p.anisotropy=8,p};return{albedo:d(t,!0),roughness:d(i,!1),bump:d(s,!1),alpha:d(r,!1)}}function Pc(o,t){const n=document.createElement("canvas");n.width=256,n.height=64;const s=n.getContext("2d"),a=bs(t);s.fillStyle=o,s.fillRect(0,0,256,64);for(let l=0;l<420;l++){const c=a()*256,d=a()*64,h=3+a()*14,u=2+a()*8;s.globalCompositeOperation=a()>.35?"destination-out":"source-atop",s.fillStyle=s.globalCompositeOperation==="destination-out"?`rgba(0,0,0,${.18+a()*.45})`:`rgba(18,22,30,${.25+a()*.35})`,s.fillRect(c,d,h,u)}s.globalCompositeOperation="source-over";const r=new ri(n);return r.colorSpace=_e,r.wrapS=je,r.wrapT=je,r.anisotropy=4,r}function ex(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const n=i.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d");e.fillStyle="#3d4554",e.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),a.fillStyle="#a0a0a0",a.fillRect(0,0,512,512);const r=bs(991);for(let d=0;d<6500;d++){const h=r()*512,u=r()*512,p=46+Math.floor(r()*28);e.fillStyle=`rgb(${p}, ${p+5}, ${p+12})`,e.fillRect(h,u,2,2);const g=105+Math.floor(r()*55);n.fillStyle=`rgb(${g},${g},${g})`,n.fillRect(h,u,2,2)}for(let d=0;d<12;d++){const h=r()*512,u=r()*512,p=28+r()*58,g=a.createRadialGradient(h,u,4,h,u,p);g.addColorStop(0,"rgba(32,32,32,0.8)"),g.addColorStop(1,"rgba(160,160,160,0)"),a.fillStyle=g,a.beginPath(),a.arc(h,u,p,0,Math.PI*2),a.fill();const x=e.createRadialGradient(h,u,4,h,u,p);x.addColorStop(0,"rgba(18,22,30,0.28)"),x.addColorStop(1,"rgba(18,22,30,0)"),e.fillStyle=x,e.beginPath(),e.arc(h,u,p,0,Math.PI*2),e.fill()}const l=128;for(let d=0;d<=512;d+=l)e.fillStyle="rgba(14, 17, 24, 0.72)",e.fillRect(d-2,0,4,512),e.fillRect(0,d-2,512,4),e.fillStyle="rgba(128, 144, 172, 0.2)",e.fillRect(d+2,0,2,512),e.fillRect(0,d+2,512,2),n.fillStyle="#202020",n.fillRect(d-2,0,4,512),n.fillRect(0,d-2,512,4);const c=(d,h)=>{const u=new ri(d);return h&&(u.colorSpace=_e),u.wrapS=je,u.wrapT=je,u.repeat.set(3,3),u.anisotropy=4,u};return{map:c(t,!0),bumpMap:c(i,!1),roughnessMap:c(s,!1)}}function Co(o,t){const n=bs(o),s=document.createElement("canvas");s.width=512,s.height=512;const a=s.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const l=r.getContext("2d"),c=document.createElement("canvas");c.width=512,c.height=512;const d=c.getContext("2d"),h=document.createElement("canvas");h.width=512,h.height=512;const u=h.getContext("2d"),p=[{base:[64,52,50],brick:[78,60,56],mortar:"#2a2426",trim:"#4e484a"},{base:[56,62,74],brick:[70,77,92],mortar:"#262b35",trim:"#525b6d"},{base:[74,67,58],brick:[88,79,68],mortar:"#332f29",trim:"#665d52"},{base:[52,56,66],brick:[64,70,82],mortar:"#222630",trim:"#474f5e"}],g=p[t%p.length];a.fillStyle=g.mortar,a.fillRect(0,0,512,512),l.fillStyle="#555555",l.fillRect(0,0,512,512),d.fillStyle="#c4c4c4",d.fillRect(0,0,512,512),u.fillStyle="#000000",u.fillRect(0,0,512,512);const x=t%2===0?10:16,m=t%2===0?24:36;for(let C=0;C*x<512;C++){const N=C*x,B=C%2*(m*.5);for(let F=-m;F<512+m;F+=m){const k=Math.floor((n()-.5)*18),X=Math.max(20,Math.min(125,g.brick[0]+k)),$=Math.max(20,Math.min(125,g.brick[1]+k)),H=Math.max(20,Math.min(130,g.brick[2]+k));a.fillStyle=`rgb(${X},${$},${H})`,a.fillRect(F+B+1,N+1,m-2,x-2);const lt=128+Math.floor((n()-.5)*44);l.fillStyle=`rgb(${lt},${lt},${lt})`,l.fillRect(F+B+1,N+1,m-2,x-2)}}for(let C=0;C<42;C++){const N=n()*512,B=4+n()*18,F=a.createLinearGradient(0,0,0,512);F.addColorStop(0,`rgba(14,18,26,${.08+n()*.14})`),F.addColorStop(1,`rgba(14,18,26,${.18+n()*.22})`),a.fillStyle=F,a.fillRect(N,0,B,512),d.fillStyle=`rgba(58,58,58,${.25+n()*.3})`,d.fillRect(N,0,B,512)}const f=t===2?4:5,M=t===0?7:6,v=28,y=26,R=(512-v*2)/f,b=(512-y*2)/M,w=R*.56,A=b*.62;for(let C=0;C<M;C++){const N=y+C*b;a.fillStyle=g.trim,a.fillRect(0,N-8,512,6),a.fillStyle="rgba(0,0,0,0.45)",a.fillRect(0,N-2,512,4),l.fillStyle="#d8d8d8",l.fillRect(0,N-8,512,6);for(let B=0;B<f;B++){const F=v+B*R+(R-w)*.5,k=N+(b-A)*.48;if(a.fillStyle=g.trim,a.fillRect(F-5,k-8,w+10,7),a.fillRect(F-6,k+A+1,w+12,7),l.fillStyle="#eaeaea",l.fillRect(F-5,k-8,w+10,7),l.fillRect(F-6,k+A+1,w+12,7),a.fillStyle="rgba(8, 10, 14, 0.55)",a.fillRect(F-4,k+A+8,w+8,12),a.fillStyle="#181c24",a.fillRect(F-3,k-2,w+6,A+4),l.fillStyle="#1e1e1e",l.fillRect(F,k,w,A),d.fillStyle="#1a1a1a",d.fillRect(F,k,w,A),n()<(t===1?.34:.38)){const H=n();let lt="#f2c78c",mt="#5c3718",St="#e0ab66",Xt="#2d1a0a";H>.72?(lt="#d69752",mt="#3b200f",St="#bd7b38",Xt="#1e0e06"):H>.56?(lt="#9fc4d4",mt="#2c424f",St="#7da9be",Xt="#14232d"):H>.48&&(lt="#bf858d",mt="#3d2026",St="#996069",Xt="#1e0f12");const Zt=a.createLinearGradient(F,k,F,k+A);Zt.addColorStop(0,lt),Zt.addColorStop(.55,mt),Zt.addColorStop(1,"#141114"),a.fillStyle=Zt,a.fillRect(F,k,w,A);const q=u.createLinearGradient(F,k,F,k+A);q.addColorStop(0,St),q.addColorStop(.58,Xt),q.addColorStop(1,"#000000"),u.globalAlpha=.55+n()*.32,u.fillStyle=q,u.fillRect(F,k,w,A),u.globalAlpha=1;const rt=F+w*(.3+n()*.4),at=k+A*.28,dt=u.createRadialGradient(rt,at,2,rt,at,w*.45);if(dt.addColorStop(0,"rgba(255, 232, 190, 0.52)"),dt.addColorStop(1,"rgba(0, 0, 0, 0)"),u.fillStyle=dt,u.fillRect(F,k,w,A),n()>.35){const Pt=A*(.22+n()*.28);a.fillStyle="rgba(18, 16, 20, 0.65)",a.fillRect(F,k,w,Pt),u.fillStyle="rgba(0, 0, 0, 0.72)",u.fillRect(F,k,w,Pt);for(let Bt=k+3;Bt<k+Pt;Bt+=5)a.fillStyle="rgba(200, 175, 130, 0.14)",a.fillRect(F,Bt,w,1)}else a.fillStyle="rgba(20, 16, 22, 0.7)",a.fillRect(F,k,w*.18,A),a.fillRect(F+w*.82,k,w*.18,A),u.fillStyle="rgba(0, 0, 0, 0.78)",u.fillRect(F,k,w*.18,A),u.fillRect(F+w*.82,k,w*.18,A)}else{const H=a.createLinearGradient(F,k,F+w,k+A);H.addColorStop(0,"#1f2b3f"),H.addColorStop(.45,"#121926"),H.addColorStop(1,"#0d121c"),a.fillStyle=H,a.fillRect(F,k,w,A)}a.fillStyle="#14171f",a.fillRect(F+w*.5-1.5,k,3,A),a.fillRect(F,k+A*.5-1.5,w,3),u.fillStyle="#000000",u.fillRect(F+w*.5-2,k,4,A),u.fillRect(F,k+A*.5-2,w,4),l.fillStyle="#999999",l.fillRect(F+w*.5-1.5,k,3,A),l.fillRect(F,k+A*.5-1.5,w,3)}}const T=a.createLinearGradient(0,512*.72,0,512);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,"rgba(10,12,18,0.45)"),a.fillStyle=T,a.fillRect(0,512*.72,512,512*.28);const _=(C,N)=>{const B=new ri(C);return N&&(B.colorSpace=_e),B.wrapS=je,B.wrapT=je,B.anisotropy=4,B};return{map:_(s,!0),bumpMap:_(r,!1),roughnessMap:_(c,!1),emissiveMap:_(h,!0)}}function ka(o){const i=bs(o),n=document.createElement("canvas");n.width=512,n.height=160;const s=n.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=160;const r=a.getContext("2d");s.fillStyle="#252934",s.fillRect(0,0,512,160);for(let d=0;d<600;d++){const h=30+Math.floor(i()*18);s.fillStyle=`rgba(${h},${h+2},${h+8},0.45)`,s.fillRect(i()*512,i()*160,6,4)}r.fillStyle="#000000",r.fillRect(0,0,512,160),s.fillStyle="#181b22",s.fillRect(0,130,512,30),s.fillStyle="#363c4b",s.fillRect(0,0,512,16);for(let d=0;d<4;d++){const h=16+d*124,u=104,p=98,g=26;if(i()>.35){const m=i()>.25,f=s.createLinearGradient(h,g,h,g+p);f.addColorStop(0,m?"#9b7345":"#4a687a"),f.addColorStop(.55,m?"#3b2616":"#1e2f3b"),f.addColorStop(1,"#121014"),s.fillStyle=f,s.fillRect(h,g,u,p);const M=r.createLinearGradient(h,g,h,g+p);M.addColorStop(0,m?"#7a542d":"#355060"),M.addColorStop(.65,m?"#26160a":"#101d26"),M.addColorStop(1,"#000000"),r.globalAlpha=.55+i()*.2,r.fillStyle=M,r.fillRect(h,g,u,p),r.globalAlpha=1;const v=r.createRadialGradient(h+u*.5,g+18,2,h+u*.5,g+28,u*.45);v.addColorStop(0,m?"rgba(235, 190, 120, 0.42)":"rgba(155, 200, 225, 0.32)"),v.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=v,r.fillRect(h,g,u,p),s.fillStyle="rgba(10, 12, 16, 0.65)",s.fillRect(h,g+p-18,u,18),r.fillStyle="rgba(0, 0, 0, 0.72)",r.fillRect(h,g+p-18,u,18)}else s.fillStyle="#121722",s.fillRect(h,g,u,p);s.strokeStyle="#12151c",s.lineWidth=5,s.strokeRect(h,g,u,p),s.fillStyle="#12151c",s.fillRect(h+u*.5-1.5,g,3,p),s.fillRect(h,g+26,u,3),r.fillStyle="#000000",r.fillRect(h+u*.5-2,g,4,p),r.fillRect(h,g+26,u,4)}const l=new ri(n);l.colorSpace=_e;const c=new ri(a);return c.colorSpace=_e,{map:l,emissiveMap:c}}function Ga(o,t){const e=document.createElement("canvas");e.width=256,e.height=64;const i=e.getContext("2d"),n=24;for(let r=0;r<256;r+=n)i.fillStyle=r/n%2===0?o:t,i.fillRect(r,0,n,64);const s=i.createLinearGradient(0,0,0,64);s.addColorStop(0,"rgba(0,0,0,0.35)"),s.addColorStop(1,"rgba(0,0,0,0.12)"),i.fillStyle=s,i.fillRect(0,0,256,64);const a=new ri(e);return a.colorSpace=_e,a}function Ha(o,t,e=!1){const i=document.createElement("canvas");i.width=e?160:512,i.height=e?512:160;const n=i.getContext("2d");n.fillStyle="#0c0f17",n.fillRect(0,0,i.width,i.height),n.strokeStyle="rgba(255,255,255,0.04)",n.lineWidth=2;for(let a=0;a<i.height;a+=16)n.beginPath(),n.moveTo(0,a),n.lineTo(i.width,a),n.stroke();if(n.strokeStyle=t,n.lineWidth=6,n.shadowColor=t,n.shadowBlur=16,n.strokeRect(12,12,i.width-24,i.height-24),n.lineWidth=2,n.strokeStyle="rgba(255,255,255,0.6)",n.shadowBlur=0,n.strokeRect(12,12,i.width-24,i.height-24),n.textAlign="center",n.textBaseline="middle",e){const a=o.replace(/\s+/g,"").slice(0,8).split(""),r=(i.height-64)/Math.max(1,a.length);n.font='bold 48px "Georgia", "Times New Roman", serif',a.forEach((l,c)=>{const d=32+r*(c+.5);n.shadowColor=t,n.shadowBlur=14,n.fillStyle=t,n.fillText(l,i.width/2,d),n.shadowBlur=0,n.fillStyle="#ffffff",n.globalAlpha=.72,n.fillText(l,i.width/2,d),n.globalAlpha=1})}else n.font='bold 60px "Georgia", "Times New Roman", serif',n.shadowColor=t,n.shadowBlur=16,n.fillStyle=t,n.fillText(o,i.width/2,i.height/2+2),n.shadowBlur=0,n.fillStyle="#ffffff",n.globalAlpha=.72,n.fillText(o,i.width/2,i.height/2+2),n.globalAlpha=1;const s=new ri(i);return s.colorSpace=_e,s.anisotropy=4,s}const Po=[{text:"HOTEL NOIR",color:"#ff4fa3"},{text:"BLUE MOON",color:"#4de3ff"},{text:"JAZZ LOUNGE",color:"#ffbe4a"},{text:"PAWN 24H",color:"#ff4d5a"},{text:"MIDNIGHT",color:"#6ae8ff"},{text:"VELVET CLUB",color:"#ff52a2"},{text:"COCKTAILS",color:"#ffbf52"},{text:"THEATER",color:"#70f0ff"},{text:"MOTEL",color:"#ff5666"},{text:"CASINO",color:"#ffd166"},{text:"GARAGE",color:"#ff9e44"}],Ic=["Blue Moon Jazz Club","Grand Noir Hotel","5th & Mercer","Midnight Diner","St. Jude Pawn","Velvet Lounge","Pier 9 Overpass","Black Cat Motel","Clocktower Plaza","Red Lantern Bar","Union Arcade","Gilded Casino","Harbor Street","Mercer Loans","Rainy 4th Ave","Old Theater Row"];function ix(){const o=new Rt,t=[],e=[],i=[],n=[],s=[],a=bs(5050),r=new Jo(new Ue(240,240),{clipBias:.003,textureWidth:512,textureHeight:512,color:2502722});r.rotation.x=-Math.PI/2,r.position.y=0,o.add(r);const l=new L(new Ii(118,220,32),new nt({color:922400,roughness:.92}));l.rotation.x=-Math.PI/2,l.position.y=-.01,o.add(l);const{albedo:c,roughness:d,bump:h,alpha:u}=tx(),p=new Xe({map:c,roughnessMap:d,bumpMap:h,bumpScale:.055,alphaMap:u,transparent:!0,depthWrite:!0,roughness:1,metalness:.14,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.25}),g=new L(new Ue(240,240),p);g.rotation.x=-Math.PI/2,g.position.y=.014,g.receiveShadow=!0,o.add(g);const x=Pc("#b5903d",311),m=Pc("#8d97aa",419),f=new nt({map:x,roughness:.56,metalness:.08,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),M=new nt({map:m,roughness:.58,metalness:.06,transparent:!0,opacity:.54,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),v=new Ue(ti,.18),y=new Ue(.18,ti),R=new Ue(.76,2.7),b=new Ue(2.7,.76);for(const Q of Qg)for(const gt of Ba){const pt=new L(v,f);pt.rotation.x=-Math.PI/2,pt.position.set(gt,.024,Q-.22),o.add(pt);const ot=new L(v,f);ot.rotation.x=-Math.PI/2,ot.position.set(gt,.024,Q+.22),o.add(ot);const Ut=new L(y,f);Ut.rotation.x=-Math.PI/2,Ut.position.set(Q-.22,.024,gt),o.add(Ut);const Yt=new L(y,f);Yt.rotation.x=-Math.PI/2,Yt.position.set(Q+.22,.024,gt),o.add(Yt);for(let $t=-3;$t<=3;$t++){const me=new L(b,M);me.rotation.x=-Math.PI/2,me.position.set(Q+$t*1.9,.026,gt-ti*.5-1.7),o.add(me);const ae=new L(b,M);ae.rotation.x=-Math.PI/2,ae.position.set(Q+$t*1.9,.026,gt+ti*.5+1.7),o.add(ae);const ee=new L(R,M);ee.rotation.x=-Math.PI/2,ee.position.set(gt-ti*.5-1.7,.026,Q+$t*1.9),o.add(ee);const Ie=new L(R,M);Ie.rotation.x=-Math.PI/2,Ie.position.set(gt+ti*.5+1.7,.026,Q+$t*1.9),o.add(Ie)}}const w=ex(),A=new nt({map:w.map,bumpMap:w.bumpMap,bumpScale:.04,roughnessMap:w.roughnessMap,roughness:.9,metalness:.12,envMapIntensity:1.05}),T=new nt({color:6055546,bumpMap:w.bumpMap,bumpScale:.05,roughness:.48,metalness:.18,envMapIntensity:1.15}),_=new nt({color:3882829,roughness:.68,metalness:.15,envMapIntensity:.9}),C=new nt({color:1909036,roughness:.85,metalness:.12}),N=new nt({color:1580068,roughness:.42,metalness:.78}),B=new nt({color:4928806,roughness:.82,metalness:.05}),F=new nt({color:1448484,roughness:.45,metalness:.72}),X=[Co(101,0),Co(202,1),Co(303,2),Co(404,3)].map(Q=>new nt({map:Q.map,bumpMap:Q.bumpMap,bumpScale:.08,roughnessMap:Q.roughnessMap,emissive:new tt(16777215),emissiveMap:Q.emissiveMap,emissiveIntensity:1.05,roughness:.95,metalness:.16,envMapIntensity:1.05})),$=[ka(601),ka(602),ka(603)].map(Q=>new nt({map:Q.map,emissive:new tt(16777215),emissiveMap:Q.emissiveMap,emissiveIntensity:.62,roughness:.42,metalness:.25})),H=[new nt({map:Ga("#5e1d26","#28151a"),roughness:.82}),new nt({map:Ga("#1b3c3c","#122424"),roughness:.82}),new nt({map:Ga("#222d4a","#161c2e"),roughness:.82})],lt=new nt({color:16766856,emissive:new tt(16758860),emissiveIntensity:2.5,roughness:.15}),mt=new Pe({uniforms:{uColor:{value:new tt(16763243)},uOpacity:{value:.048}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 2.9);
        float verticalFade = smoothstep(0.0, 0.5, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        float tipBoost = 0.35 + 0.65 * vUv.y;
        float alpha = clamp(fresnel * verticalFade * tipBoost * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,blending:ve,depthWrite:!1,side:Me}),St=new wt(.11,.18,7.2,7),Xt=new et(.14,.14,2.35),Zt=new wt(.14,.42,.24,10),q=new ze(.22,10,10),rt=new gn(3.4,7,22,1,!0),at=new Ht({color:16726843}),dt=new ze(.22,6,6),Pt=Po.map(Q=>{const gt=Ha(Q.text,Q.color,!1);return new nt({map:gt,emissive:new tt(16777215),emissiveMap:gt,emissiveIntensity:1.75,roughness:.22})}),Bt=Po.map(Q=>{const gt=Ha(Q.text,Q.color,!0);return new nt({map:gt,emissive:new tt(16777215),emissiveMap:gt,emissiveIntensity:1.8,roughness:.22})}),Vt=(Q,gt,pt,ot)=>{const Ut=new Rt;Ut.position.set(Q,.3,gt);const Yt=new L(St,N);Yt.position.y=3.6,Yt.castShadow=!0,Ut.add(Yt);const $t=new L(new wt(.24,.32,.7,8),N);$t.position.y=.35,Ut.add($t);const me=new L(Xt,N);me.position.set(pt*1.05,7.1,ot*1.05),Math.abs(pt)>Math.abs(ot)&&(me.rotation.y=Math.PI/2),Ut.add(me);const ae=pt*2.15,ee=ot*2.15,Ie=new L(Zt,N);Ie.position.set(ae,7.02,ee),Ut.add(Ie);const li=new L(q,lt);li.position.set(ae,6.84,ee),Ut.add(li);const qe=new L(rt,mt);qe.position.set(ae,3.1,ee),Ut.add(qe),o.add(Ut),e.push({x:Q+ae,y:6.5,z:gt+ee})},ge=(Q,gt,pt,ot)=>{const Ut=new Rt;Ut.position.set(Q,0,gt),Ut.rotation.y=pt;const Yt=Math.min(4,Math.floor((ot-6)/4.2));for(let $t=0;$t<Yt;$t++){const me=5.4+$t*4.2,ae=new L(new et(3.4,.1,1.05),N);ae.position.set(0,me,.52),Ut.add(ae);const ee=new L(new et(3.4,.08,.06),N);ee.position.set(0,me+.9,1),Ut.add(ee);for(const Ie of[-1.6,-.5,.5,1.6]){const li=new L(new et(.06,.92,.06),N);li.position.set(Ie,me+.45,1),Ut.add(li)}if($t<Yt-1){const Ie=new L(new et(.12,4.4,.1),N);Ie.position.set($t%2===0?.25:-.25,me+2.1,.72),Ie.rotation.z=$t%2===0?.46:-.46,Ut.add(Ie)}}o.add(Ut)},ne=(Q,gt,pt)=>{const ot=new Rt;ot.position.set(Q,gt,pt);for(const[$t,me]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){const ae=new L(new et(.14,2.2,.14),N);ae.position.set($t,1.1,me),ot.add(ae)}const Ut=new L(new wt(1.35,1.35,2.5,12),B);Ut.position.y=3.45,ot.add(Ut);const Yt=new L(new gn(1.55,1.15,12),N);Yt.position.y=5.25,ot.add(Yt),o.add(ot)},we=[],D=[],Ne=[],K=[],st=[],ft=[],te=new Kt,Ct=new Qi,P=new I,S=new I(1,1,1),G=(Q,gt,pt,ot,Ut=0,Yt=1)=>{P.set(gt,pt,ot),Ct.setFromAxisAngle(de.DEFAULT_UP,Ut),S.set(Yt,Yt,Yt),te.compose(P,Ct,S),Q.push(te.clone())},J=new et(ti,.3,ti),it=new et(ti+.36,.34,.42),Z=new et(.42,.34,ti+.36);let Ft=0;const xt=[];for(let Q=0;Q<4;Q++)for(let gt=0;gt<4;gt++){const pt=Ba[Q],ot=Ba[gt],Ut=new L(J,A);Ut.position.set(pt,.15,ot),Ut.receiveShadow=!0,o.add(Ut);const Yt=new L(it,T);Yt.position.set(pt,.17,ot-ti*.5),Yt.receiveShadow=!0,o.add(Yt);const $t=new L(it,T);$t.position.set(pt,.17,ot+ti*.5),$t.receiveShadow=!0,o.add($t);const me=new L(Z,T);me.position.set(pt-ti*.5,.17,ot),me.receiveShadow=!0,o.add(me);const ae=new L(Z,T);ae.position.set(pt+ti*.5,.17,ot),ae.receiveShadow=!0,o.add(ae);const ee=ti*.5-1.05;Vt(pt-ee,ot-ee,-1,0),Vt(pt+ee,ot+ee,1,0),G(we,pt+ee,.3,ot-ee+1.8),G(D,pt-ee+.5,.3,ot+ee-1.2),G(D,pt+ee-.6,.3,ot+ee-.6),G(K,pt-ee+.6,.3,ot-3.6,Math.PI/2),G(st,pt+6.5,.3,ot-ee+.8,0),G(ft,pt-8.2,.3,ot+ee-1.1,.2),G(ft,pt-7.3,.3,ot+ee-1.1,-.15);for(const[ht,Ce]of[[pt-ee+.4,ot-ee+.4],[pt+ee-.4,ot-ee+.4],[pt-ee+.4,ot+ee-.4],[pt+ee-.4,ot+ee-.4]])G(Ne,ht,.3,Ce);if((Q+gt)%3===0){const ht=new Rt;ht.position.set(pt-ee+.9,.3,ot+6.2);const Ce=new L(new et(1.75,.12,4.2),N);Ce.position.y=2.45,ht.add(Ce);for(const tn of[-1.85,1.85]){const Ti=new L(new et(.1,2.45,.1),N);Ti.position.set(.75,1.22,tn),ht.add(Ti)}const vn=new L(new et(.08,2.2,3.9),new nt({color:3886950,transparent:!0,opacity:.42,roughness:.1,metalness:.8}));vn.position.set(.75,1.2,0),ht.add(vn);const si=new L(new et(.12,1.5,1.05),new nt({color:16768678,emissive:new tt(16758872),emissiveIntensity:1.15,roughness:.25}));si.position.set(.72,1.25,-1.25),ht.add(si),o.add(ht)}const Ie=12.8,li=Math.floor(a()*3),qe=[];if(li===0){const ht=Ie-.6,Ce=ht-.6;qe.push({x:pt-ht*.5-.3,z:ot-ht*.5-.3,w:Ce,d:Ce},{x:pt+ht*.5+.3,z:ot-ht*.5-.3,w:Ce,d:Ce},{x:pt-ht*.5-.3,z:ot+ht*.5+.3,w:Ce,d:Ce},{x:pt+ht*.5+.3,z:ot+ht*.5+.3,w:Ce,d:Ce})}else li===1?qe.push({x:pt-5.8,z:ot,w:12.2,d:24.4},{x:pt+6.8,z:ot-6.3,w:10.6,d:11.4},{x:pt+6.8,z:ot+6.3,w:10.6,d:11.4}):qe.push({x:pt,z:ot-6.6,w:24.4,d:11.4},{x:pt,z:ot+6.6,w:24.4,d:11.4});for(const ht of qe){const Ce=16+a()*26,vn=Math.floor(a()*X.length),si=X[vn],tn=$[Math.floor(a()*$.length)],Ti=3.8,Ln=new L(new et(ht.w,Ti,ht.d),[tn,tn,C,C,tn,tn]);Ln.position.set(ht.x,.3+Ti*.5,ht.z),Ln.castShadow=!0,Ln.receiveShadow=!0,o.add(Ln);const js=new L(new et(ht.w+.65,.42,ht.d+.65),_);js.position.set(ht.x,.3+Ti+.08,ht.z),o.add(js);const Es=Ce-Ti,Dn=new L(new et(ht.w-.12,Es,ht.d-.12),[si,si,C,C,si,si]);if(Dn.position.set(ht.x,.3+Ti+Es*.5,ht.z),Dn.castShadow=!0,Dn.receiveShadow=!0,o.add(Dn),Ce>20){const vt=new L(new et(ht.w+.45,.34,ht.d+.45),_);vt.position.set(ht.x,.3+Ti+Es*.52,ht.z),o.add(vt)}const E=new L(new et(ht.w+.95,.68,ht.d+.95),_);E.position.set(ht.x,.3+Ce+.1,ht.z),o.add(E);const O=new L(new et(ht.w+.5,.95,ht.d+.5),C);O.position.set(ht.x,.3+Ce+.72,ht.z),o.add(O);let V=.3+Ce+.7;if(Ce>27){const vt=ht.w*.66,Ot=ht.d*.66,zt=4.2+a()*3.8,It=new L(new et(vt,zt,Ot),[si,si,C,C,si,si]);It.position.set(ht.x,V+zt*.5,ht.z),It.castShadow=!0,o.add(It);const jt=new L(new et(vt+.65,.52,Ot+.65),_);jt.position.set(ht.x,V+zt,ht.z),o.add(jt),V+=zt+.25}if(a()>.58)ne(ht.x+(a()-.5)*2.4,V,ht.z+(a()-.5)*2.4);else if(a()>.25){const vt=Math.min(ht.w*.3,3.4),Ot=Math.min(ht.d*.3,3.4),zt=1.6+a()*1.8,It=new L(new et(vt,zt,Ot),_);It.position.set(ht.x+(a()-.5)*(ht.w*.28),V+zt*.5,ht.z+(a()-.5)*(ht.d*.28)),o.add(It)}if(Ce>28&&a()>.35){const vt=new L(new wt(.06,.14,6.2,6),N);vt.position.set(ht.x,V+3.1,ht.z),o.add(vt);const Ot=new L(dt,at);Ot.position.set(ht.x,V+6.25,ht.z),o.add(Ot),i.push(Ot)}t.push({minX:ht.x-ht.w*.5,maxX:ht.x+ht.w*.5,minZ:ht.z-ht.d*.5,maxZ:ht.z+ht.d*.5,height:Ce+.3});const W=Math.abs(ht.x-ht.w*.5-(pt-Ie)),z=Math.abs(ht.x+ht.w*.5-(pt+Ie)),ct=Math.abs(ht.z-ht.d*.5-(ot-Ie)),Mt=Math.abs(ht.z+ht.d*.5-(ot+Ie));let Tt=null;if(Mt<1?Tt="S":ct<1?Tt="N":z<1?Tt="E":W<1&&(Tt="W"),Tt){const vt=H[Math.floor(a()*H.length)];let Ot=ht.x,zt=ht.z,It=0,jt=0,re=0;if(Tt==="S"?(zt=ht.z+ht.d*.5,It=0,re=1):Tt==="N"?(zt=ht.z-ht.d*.5,It=Math.PI,re=-1):Tt==="E"?(Ot=ht.x+ht.w*.5,It=Math.PI/2,jt=1):(Ot=ht.x-ht.w*.5,It=-Math.PI/2,jt=-1),a()>.3){const Se=new L(new et(Math.min(ht.w,ht.d)*.52,.14,1.55),vt);Se.position.set(Ot+jt*.65,3.25,zt+re*.65),Se.rotation.y=It,Se.rotation.x=.28,o.add(Se)}if(a()>.58&&ge(Ot,zt,It,Ce),a()>.38){const Se=Po[Ft%Po.length],be=Pt[Ft%Pt.length];Ft++;const Jt=new Rt,Gt=4.4+a()*2.1,De=new L(new et(5.6,1.84,.36),F),le=new L(new Ue(5.3,1.56),be);le.position.z=.19,Jt.add(De,le),Jt.position.set(Ot+jt*.28,Gt,zt+re*.28),Jt.rotation.y=It,o.add(Jt),xt.push({sign:le,outX:jt,outZ:re,distSq:Jt.position.x*Jt.position.x+Jt.position.z*Jt.position.z,colorHex:Se.color})}if(a()>.68){const Se=Bt[Ft%Bt.length].clone();Ft++;const be=new Rt,Jt=new L(new et(.28,5.2,1.55),F),Gt=new L(new Ue(1.42,4.9),Se);Gt.position.x=.15,Gt.rotation.y=Math.PI/2;const De=new L(new Ue(1.42,4.9),Se);De.position.x=-.15,De.rotation.y=-Math.PI/2;const le=new L(new et(.1,.1,1),N);le.position.set(0,1.6,-1.1);const oi=new L(new et(.1,.1,1),N);oi.position.set(0,-1.6,-1.1),be.add(Jt,Gt,De,le,oi),be.position.set(Ot+jt*1.4,8.2+a()*3,zt+re*1.4),be.rotation.y=It,o.add(be),n.length<3&&n.push({material:Se,baseIntensity:1.85,seed:a()*100})}}}}const Lt=[{text:"BLUE MOON",color:"#4de3ff"},{text:"HOTEL NOIR",color:"#ff4fa3"},{text:"JAZZ LOUNGE",color:"#ffbe4a"},{text:"PAWN 24H",color:"#ff4d5a"}];xt.sort((Q,gt)=>Q.distSq-gt.distSq);for(let Q=0;Q<Math.min(4,xt.length);Q++){const gt=xt[Q],pt=Lt[Q],ot=Ha(pt.text,pt.color,!1),Ut=new nt({map:ot,emissive:new tt(16777215),emissiveMap:ot,emissiveIntensity:1.9,roughness:.2});gt.sign.material=Ut;const Yt=gt.sign.getWorldPosition(new I),$t=new Mi(new tt(pt.color),12.5,19,1.9);$t.position.set(Yt.x+gt.outX*1.6,Yt.y-.6,Yt.z+gt.outZ*1.6),o.add($t)}const se=(Q,gt,pt,ot=!1)=>{if(pt.length===0)return;const Ut=new Eh(Q,gt,pt.length);Ut.castShadow=ot,Ut.receiveShadow=!0,pt.forEach((Yt,$t)=>Ut.setMatrixAt($t,Yt)),Ut.instanceMatrix.needsUpdate=!0,o.add(Ut)};se(new wt(.22,.26,.85,8),new nt({color:6037793,roughness:.52,metalness:.48}),we,!0),se(new wt(.32,.28,.92,10),new nt({color:3884110,roughness:.46,metalness:.72}),D,!0),se(new wt(.14,.16,.9,8),N,Ne),se(new et(.55,1.05,.48),new nt({color:2508899,roughness:.48,metalness:.35}),K,!0),se(new et(1.9,.52,.62),B,st,!0),se(new et(.75,.72,.75),new nt({color:6046252,roughness:.84,metalness:.05}),ft,!0);const ut=(Q,gt,pt)=>{const ot=new Rt;ot.position.set(Q,.3,gt),ot.rotation.y=pt;const Ut=new L(new wt(.1,.14,5.4,7),N);Ut.position.y=2.7,ot.add(Ut);const Yt=new L(new et(.12,.12,2.8),N);Yt.position.set(0,5.2,1.4),ot.add(Yt);const $t=new L(new et(.42,1.05,.38),N);$t.position.set(0,4.9,2.65),ot.add($t);const me=[16723512,16758832,2678896],ae=Math.floor(a()*3);me.forEach((ee,Ie)=>{const li=Ie===ae,qe=new L(new fs(.11,10),new Ht({color:li?ee:1711652}));qe.position.set(.22,5.22-Ie*.32,2.65),qe.rotation.y=Math.PI/2,ot.add(qe)}),o.add(ot)};for(const Q of[-48,0,48])for(const gt of[-48,0,48])ut(Q+8.6,gt+8.6,Math.PI*.5),ut(Q-8.6,gt-8.6,-Math.PI*.5);const Dt=[1844534,3021346,2238256,1977382],Wt=[{x:-6.2,z:-20,heading:0},{x:6.2,z:-32,heading:Math.PI},{x:-28,z:-6.2,heading:Math.PI*.5},{x:22,z:6.2,heading:-Math.PI*.5},{x:6.2,z:68,heading:0},{x:-41.8,z:22,heading:Math.PI}],qt=new wt(.36,.36,.26,12),Nt=new nt({color:1316636,roughness:.85}),ue=new Ht({color:12722736}),Qt=new Ht({color:14464108});for(let Q=0;Q<Wt.length;Q++){const gt=Wt[Q],pt=new Rt,ot=new Xe({color:Dt[Q%Dt.length],roughness:.32,metalness:.45,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.35}),Ut=new L(new et(1.9,.72,4.35),ot);Ut.position.y=.68,Ut.castShadow=!0,Ut.receiveShadow=!0,pt.add(Ut);const Yt=new L(new et(1.62,.58,2.1),ot);Yt.position.set(0,1.3,-.18),Yt.castShadow=!0,pt.add(Yt);for(const[$t,me]of[[-.92,1.35],[.92,1.35],[-.92,-1.35],[.92,-1.35]]){const ae=new L(qt,Nt);ae.rotation.z=Math.PI/2,ae.position.set($t,.36,me),pt.add(ae)}for(const $t of[-.65,.65]){const me=new L(new et(.24,.1,.05),ue);me.position.set($t,.74,-2.18),pt.add(me);const ae=new L(new fs(.11,8),Qt);ae.position.set($t,.74,2.19),pt.add(ae)}pt.position.set(gt.x,0,gt.z),pt.rotation.y=gt.heading,o.add(pt)}s.push({x:3.4,z:10},{x:-4.2,z:-12},{x:18,z:2.5},{x:-20,z:-2.2},{x:3,z:36},{x:44.5,z:26},{x:-44.2,z:-18},{x:26,z:-44.5},{x:-16,z:45.2},{x:52,z:54});const fe=18,U=ln*2+fe*2,_t=new nt({color:2501949,roughness:.72,metalness:.1});for(const[Q,gt,pt,ot]of[[0,-113,U,fe],[0,ln+fe*.5,U,fe],[-113,0,fe,U],[ln+fe*.5,0,fe,U]]){const Ut=new L(new et(pt,.35,ot),_t);Ut.position.set(Q,.175,gt),o.add(Ut)}const Y=new nt({color:1450035,roughness:.85,metalness:.15});for(let Q=0;Q<44;Q++){const gt=Q%4,pt=-118+Q*21%236,ot=16+a()*18,Ut=14+a()*14,Yt=28+a()*52;let $t=0,me=0;gt===0?($t=pt,me=-(ln+20+a()*10)):gt===1?($t=pt,me=ln+20+a()*10):gt===2?($t=-(ln+20+a()*10),me=pt):($t=ln+20+a()*10,me=pt);const ae=new L(new et(ot,Yt,Ut),Y);ae.position.set($t,Yt*.5,me),o.add(ae)}const j=ln-.2;t.push({minX:-140,maxX:140,minZ:-140,maxZ:-j,height:12,isBoundary:!0},{minX:-140,maxX:140,minZ:j,maxZ:140,height:12,isBoundary:!0},{minX:-140,maxX:-j,minZ:-140,maxZ:140,height:12,isBoundary:!0},{minX:j,maxX:140,minZ:-140,maxZ:140,height:12,isBoundary:!0});const bt=[{x:-3.8,z:24,sx:-9.8,sz:24,heading:0},{x:3.8,z:-24,sx:9.8,sz:-24,heading:Math.PI},{x:24,z:-3.8,sx:24,sz:-9.8,heading:Math.PI*.5},{x:-24,z:3.8,sx:-24,sz:9.8,heading:-Math.PI*.5},{x:44.2,z:24,sx:38.2,sz:24,heading:0},{x:-44.2,z:-24,sx:-38.2,sz:-24,heading:Math.PI},{x:24,z:44.2,sx:24,sz:38.2,heading:Math.PI*.5},{x:-24,z:-44.2,sx:-24,sz:-38.2,heading:-Math.PI*.5},{x:51.8,z:-24,sx:57.8,sz:-24,heading:Math.PI},{x:-51.8,z:24,sx:-57.8,sz:24,heading:0},{x:72,z:-44.2,sx:72,sz:-38.2,heading:Math.PI*.5},{x:-72,z:44.2,sx:-72,sz:38.2,heading:-Math.PI*.5},{x:44.2,z:72,sx:38.2,sz:72,heading:0},{x:-44.2,z:-72,sx:-38.2,sz:-72,heading:Math.PI},{x:72,z:51.8,sx:72,sz:57.8,heading:Math.PI*.5},{x:-72,z:-51.8,sx:-72,sz:-57.8,heading:-Math.PI*.5}].map((Q,gt)=>({x:Q.x,z:Q.z,heading:Q.heading,sidewalkX:Q.sx,sidewalkZ:Q.sz,label:Ic[gt%Ic.length]}));return{group:o,aabbs:t,pickupSpots:bt,streetlights:e,blinkingLights:i,flickeringNeons:n,manholePositions:s,boundsLimit:j}}class nx{group=new Rt;propsGroup=new Rt;trafficGroup=new Rt;pickupGroup=new Rt;navChevron=new Rt;navMat;props=[];traffic=[];pickups=[];gameState;audio;cameraRig;particles;hud;repairGeo=new $i(.45,0);repairMat=new nt({color:3735436,emissive:new tt(1497450),emissiveIntensity:1.8});ammoMat=new nt({color:16765514,emissive:new tt(16752410),emissiveIntensity:1.8});overMat=new nt({color:3532543,emissive:new tt(51455),emissiveIntensity:2});constructor(t,e,i,n,s){this.gameState=t,this.audio=e,this.cameraRig=i,this.particles=n,this.hud=s,this.group.add(this.propsGroup,this.trafficGroup,this.pickupGroup),this.navMat=new Ht({color:5104639,transparent:!0,opacity:.9});const a=new L(new et(.28,.14,.85),this.navMat),r=new L(new gn(.42,.72,4),this.navMat);r.rotation.x=Math.PI/2,r.position.z=.65,this.navChevron.add(a,r),this.navChevron.visible=!1,this.group.add(this.navChevron),this.populateBreakableProps(),this.populateTrafficCars()}populateBreakableProps(){const t=new gn(.28,.72,8),e=new nt({color:16739106,emissive:new tt(4856320),emissiveIntensity:.4,roughness:.45}),i=new wt(.32,.28,.88,8),n=new nt({color:4871522,roughness:.42,metalness:.72}),s=new et(.76,.72,.76),a=new nt({color:7556912,roughness:.8}),r=new et(.6,1.15,.36),l=new nt({color:2282478,emissive:new tt(959942),emissiveIntensity:1.2,roughness:.25}),c=(h,u,p)=>{const g=p==="cone"?t:p==="can"?i:p==="crate"?s:r,x=p==="cone"?e:p==="can"?n:p==="crate"?a:l,m=p==="cone"?.36:p==="can"?.44:p==="crate"?.36:.58,f=new L(g,x);f.position.set(h,m,u),f.castShadow=!0,this.propsGroup.add(f),this.props.push({mesh:f,homeX:h,homeY:m,homeZ:u,x:h,y:m,z:u,vx:0,vy:0,vz:0,rx:0,rz:0,smashed:!1,radius:.55,respawnTimer:0})},d=[[-6.8,12,"cone"],[-6.8,14,"cone"],[-6.8,16,"cone"],[6.8,12,"cone"],[6.8,14,"cone"],[7.4,17,"can"],[-7.4,-10,"can"],[-7.4,-12,"crate"],[7.4,-10,"sign"],[12,6.8,"cone"],[14,6.8,"cone"],[17,7.3,"crate"],[-12,-6.8,"cone"],[-14,-6.8,"can"],[-17,-7.3,"sign"],[7.4,32,"can"],[-7.4,34,"crate"],[7.4,36,"cone"],[34,7.2,"sign"],[36,7.2,"cone"],[-34,-7.2,"crate"],[40.6,14,"cone"],[40.6,16,"can"],[-40.6,-14,"cone"],[14,40.6,"can"],[16,40.6,"sign"],[-14,-40.6,"crate"],[55.2,16,"cone"],[55.2,18,"crate"],[-55.2,-16,"can"],[16,-40.6,"cone"],[18,-40.6,"sign"],[-16,40.6,"crate"],[6.8,-36,"cone"],[-6.8,-38,"can"],[7.2,-40,"crate"],[38,-7.2,"cone"],[40,-7.2,"can"],[-38,7.2,"sign"],[-40,7.2,"crate"],[54,-7.2,"cone"],[56,-7.2,"can"],[-54,7.2,"cone"],[-56,7.2,"crate"],[40.6,-16,"sign"],[-40.6,16,"can"],[7.2,56,"cone"],[-7.2,56,"crate"],[7.2,-56,"sign"],[-7.2,-56,"cone"]];for(const[h,u,p]of d)c(h,u,p)}populateTrafficCars(){const t=[9119285,2774128,3894866,7035710,4996974,8142630,1976635,10033947,1013358,3621201,11817737,1920728,7153881,12456508,4674921,13358561],e=new wt(.35,.35,.25,10),i=new nt({color:1382172,roughness:.85}),n=new Ht({color:16773314}),s=new nt({color:791588,roughness:.14,metalness:.82}),a=["sedan","coupe","suv","van","exotic"];[{axis:"Z",dir:1,lane:-3.6,pos:-58,speed:12.8,style:"coupe"},{axis:"Z",dir:1,lane:-3.6,pos:34,speed:12,style:"sedan"},{axis:"Z",dir:-1,lane:3.6,pos:66,speed:11.6,style:"suv"},{axis:"Z",dir:-1,lane:3.6,pos:-32,speed:12.4,style:"exotic"},{axis:"X",dir:1,lane:3.6,pos:-64,speed:12.2,style:"suv"},{axis:"X",dir:1,lane:3.6,pos:28,speed:11.5,style:"van"},{axis:"X",dir:-1,lane:-3.6,pos:68,speed:13,style:"coupe"},{axis:"X",dir:-1,lane:-3.6,pos:-34,speed:12.5,style:"sedan"},{axis:"Z",dir:1,lane:44.4,pos:-56,speed:12,style:"exotic"},{axis:"Z",dir:1,lane:44.4,pos:18,speed:11.2,style:"sedan"},{axis:"Z",dir:-1,lane:51.6,pos:54,speed:12.6,style:"coupe"},{axis:"Z",dir:-1,lane:-44.4,pos:50,speed:12.2,style:"van"},{axis:"Z",dir:-1,lane:-44.4,pos:-26,speed:11.8,style:"suv"},{axis:"Z",dir:1,lane:-51.6,pos:-42,speed:13.1,style:"coupe"},{axis:"X",dir:1,lane:-44.4,pos:-44,speed:11.6,style:"sedan"},{axis:"X",dir:1,lane:-44.4,pos:38,speed:12.8,style:"exotic"},{axis:"X",dir:-1,lane:-51.6,pos:62,speed:11.2,style:"suv"},{axis:"X",dir:-1,lane:44.4,pos:58,speed:12.5,style:"sedan"},{axis:"X",dir:-1,lane:44.4,pos:-18,speed:11.8,style:"van"},{axis:"X",dir:1,lane:51.6,pos:-60,speed:13.2,style:"coupe"},{axis:"Z",dir:1,lane:92.4,pos:-30,speed:13.5,style:"exotic"},{axis:"Z",dir:-1,lane:-92.4,pos:28,speed:12.4,style:"suv"},{axis:"X",dir:1,lane:92.4,pos:-28,speed:11.8,style:"van"},{axis:"X",dir:-1,lane:-92.4,pos:32,speed:13,style:"coupe"}].forEach((l,c)=>{const d=new Rt,h=l.style??a[c%a.length],u=new Xe({color:t[c%t.length],roughness:h==="van"?.52:.28,metalness:h==="van"?.2:.52,clearcoat:h==="van"?.25:.9,clearcoatRoughness:.16}),p=new nt({color:16720435,emissive:new tt(16716836),emissiveIntensity:1.5,roughness:.2}),g=h==="coupe"||h==="exotic"?.56:h==="van"?1.48:h==="suv"?.82:.7,x=h==="van"?4.85:h==="suv"?4.45:h==="exotic"?4.4:4.18,m=h==="exotic"?2.02:h==="van"?2:1.9,f=h==="van"?1.02:h==="exotic"||h==="coupe"?.56:.68,M=new L(new et(m,g,x),u);if(M.position.y=f,M.castShadow=!0,d.add(M),h!=="van"){const b=m*.84,w=h==="suv"?.64:h==="exotic"||h==="coupe"?.42:.54,A=h==="suv"?2.85:h==="coupe"||h==="exotic"?1.72:2.05,T=h==="suv"?-.32:-.15,_=new L(new et(b,w,A),u);_.position.set(0,f+g*.5+w*.46,T),_.castShadow=!0,d.add(_);const C=new L(new et(b*.94,w*.72,.06),s);C.position.set(0,f+g*.5+w*.46,T+A*.5+.01),C.rotation.x=-.35,d.add(C)}else{const b=new L(new et(m*.88,.62,.06),s);b.position.set(0,1.32,x*.5+.01),d.add(b)}if(h==="exotic"){const b=new L(new et(m*.94,.06,.3),new nt({color:1119e3,roughness:.4}));b.position.set(0,f+.48,-x*.46),d.add(b)}const v=x*.31;for(const[b,w]of[[-m*.48,v],[m*.48,v],[-m*.48,-v],[m*.48,-v]]){const A=new L(e,i);A.rotation.z=Math.PI/2,A.position.set(b,.35,w),d.add(A)}for(const b of[-m*.34,m*.34]){const w=new L(new fs(.13,8),n);w.position.set(b,f,x*.5+.02),d.add(w);const A=new L(new et(.32,.1,.05),p);A.position.set(b,f+.04,-x*.5-.02),d.add(A)}const y=l.axis==="Z"?l.lane:l.pos,R=l.axis==="X"?l.lane:l.pos;d.position.set(y,0,R),d.rotation.y=l.axis==="Z"?l.dir===1?0:Math.PI:l.dir===1?Math.PI/2:-Math.PI/2,this.trafficGroup.add(d),this.traffic.push({group:d,brakeMat:p,axis:l.axis,dir:l.dir,laneCoord:l.lane,pos:l.pos,baseSpeed:l.speed,speed:l.speed,x:y,z:R,vx:0,vy:0,vz:0,spinY:0,wrecked:!1,exploded:!1,nearMissCooldown:0,hornCooldown:0,respawnTimer:0})})}reset(){for(const t of this.props)t.smashed=!1,t.respawnTimer=0,t.x=t.homeX,t.y=t.homeY,t.z=t.homeZ,t.vx=0,t.vy=0,t.vz=0,t.mesh.position.set(t.homeX,t.homeY,t.homeZ),t.mesh.rotation.set(0,0,0),t.mesh.visible=!0;for(const t of this.traffic)this.resetTrafficCar(t);this.pickupGroup.clear(),this.pickups.length=0,this.navChevron.visible=!1}resetTrafficCar(t){t.wrecked=!1,t.exploded=!1,t.respawnTimer=0,t.speed=t.baseSpeed,t.pos=t.dir===1?-90:90,t.x=t.axis==="Z"?t.laneCoord:t.pos,t.z=t.axis==="X"?t.laneCoord:t.pos,t.vx=0,t.vy=0,t.vz=0,t.spinY=0,t.group.position.set(t.x,0,t.z),t.group.rotation.set(0,t.axis==="Z"?t.dir===1?0:Math.PI:t.dir===1?Math.PI/2:-Math.PI/2,0),t.group.visible=!0}spawnPickup(t,e,i){const n=i??(Math.random()<.35?"REPAIR":Math.random()<.65?"AMMO":"OVERDRIVE"),s=n==="REPAIR"?this.repairMat:n==="AMMO"?this.ammoMat:this.overMat,a=new L(this.repairGeo,s);a.position.set(t,.72,e),this.pickupGroup.add(a),this.pickups.push({mesh:a,kind:n,x:t,z:e,age:0,collected:!1})}hitPropByRay(t,e,i,n,s,a,r){for(const l of this.props){if(l.smashed)continue;const c=t-l.x,d=e-l.y,h=i-l.z,u=c*n+d*s+h*a,p=c*c+d*d+h*h-(l.radius+.35)*(l.radius+.35),g=u*u-p;if(g<0)continue;const x=-u-Math.sqrt(g);if(x>=0&&x<r)return this.launchProp(l,n*16,7.5,a*16),!0}return!1}launchProp(t,e,i,n){t.smashed=!0,t.respawnTimer=18,t.vx=e+(Math.random()-.5)*4,t.vy=i+Math.random()*4,t.vz=n+(Math.random()-.5)*4,t.rx=(Math.random()-.5)*14,t.rz=(Math.random()-.5)*14,this.particles.emitCollisionSparks(t.x,t.y,t.z,0,1),this.audio.playPropSmash();const s=this.gameState.combo;this.gameState.addComboScore("SMASH",100,"cyan"),s>=2&&this.audio.playComboUp(this.gameState.combo),Math.random()<.22&&this.spawnPickup(t.x,t.z)}updateNavChevron(t,e,i,n,s,a){if(this.navChevron.visible=a,!a)return;this.navMat.color.setHex(n);const r=e-t.x,l=i-t.z;if(Math.hypot(r,l)<6.5){this.navChevron.visible=!1;return}this.navChevron.position.set(t.x,3.55+Math.sin(s*4.5)*.28,t.z),this.navChevron.rotation.y=Math.atan2(r,l)}updateDriving(t,e,i,n){const s=e.root.position.x,a=e.root.position.z,r=e.getSpeedMs();this.updateProps(t,s,a,e.vx,e.vz,r>2.5);for(const l of this.traffic){if(l.nearMissCooldown>0&&(l.nearMissCooldown-=t),l.hornCooldown>0&&(l.hornCooldown-=t),l.wrecked){l.respawnTimer-=t,l.vy-=18*t,l.x+=l.vx*t,l.z+=l.vz*t,l.group.position.set(l.x,Math.max(0,l.group.position.y+l.vy*t),l.z),l.group.rotation.y+=l.spinY*t,l.vx*=Math.exp(-1.5*t),l.vz*=Math.exp(-1.5*t),l.respawnTimer<=0&&this.resetTrafficCar(l);continue}const c=s-l.x,d=a-l.z,h=Math.hypot(c,d),u=l.axis==="Z"?(a-l.z)*l.dir>0&&Math.abs(s-l.x)<3.2&&h<13:(s-l.x)*l.dir>0&&Math.abs(a-l.z)<3.2&&h<13;let p=!1;for(let x=0;x<this.traffic.length;x++){const m=this.traffic[x];if(m===l||m.wrecked||m.axis!==l.axis||m.dir!==l.dir||Math.abs(m.laneCoord-l.laneCoord)>2.2)continue;const f=(m.pos-l.pos)*l.dir;if(f>0&&f<11.5){p=!0;break}}if(u||p?(l.speed=Math.max(0,l.speed-22*t),l.brakeMat.emissiveIntensity=4.2,u&&l.hornCooldown<=0&&h<10&&(l.hornCooldown=2.8,this.audio.playCarHorn())):(l.speed=Math.min(l.baseSpeed,l.speed+10*t),l.brakeMat.emissiveIntensity=1.5),l.pos+=l.dir*l.speed*t,l.pos>96&&(l.pos=-96),l.pos<-96&&(l.pos=96),l.x=l.axis==="Z"?l.laneCoord:l.pos,l.z=l.axis==="X"?l.laneCoord:l.pos,l.group.position.set(l.x,0,l.z),h<2.95){l.wrecked=!0,l.respawnTimer=11;const x=h>.01?-c/h:1,m=h>.01?-d/h:0,f=i||r>24;l.vx=x*(f?28:14)+e.vx*.45,l.vz=m*(f?28:14)+e.vz*.45,l.vy=f?9.5:3.2,l.spinY=(Math.random()>.5?1:-1)*(f?9.5:4.5),this.cameraRig.addShake(f?.62:.35),this.particles.emitCollisionSparks((s+l.x)*.5,.8,(a+l.z)*.5,x,m),f?(l.exploded=!0,this.audio.playExplosion(),this.particles.emitPlasmaBurst(l.x,1,l.z,1,.55,.14,24),this.gameState.addComboScore("WRECKED",350,"crimson"),this.gameState.addCash(40),this.spawnPickup(l.x,l.z)):(this.audio.playCollision(r),this.gameState.addComboScore("SIDE-SWIPE",150,"gold"))}else h<5&&r>18&&l.nearMissCooldown<=0&&(l.nearMissCooldown=3.2,this.gameState.addComboScore("NEAR MISS",200,"cyan"),this.audio.playComboUp(this.gameState.combo))}this.updatePickups(t,s,a,3.2,l=>{l==="OVERDRIVE"?(e.boostCharge=1,this.hud.showToast("NITRO REFILLED!","info")):l==="REPAIR"&&(this.gameState.adjustRating(.4),this.hud.flashRating("boost"),this.hud.showToast("REPAIR +0.4 ★","gold")),n?.(l)})}updateOnFoot(t,e,i,n){this.updateProps(t,e,i,0,0,!1),this.updatePickups(t,e,i,2.2,n)}updateProps(t,e,i,n,s,a){for(const r of this.props){if(!r.smashed){a&&Math.hypot(e-r.x,i-r.z)<2.1&&this.launchProp(r,n*1.35,6.2,s*1.35);continue}if(r.respawnTimer-=t,r.respawnTimer<=0){r.smashed=!1,r.x=r.homeX,r.y=r.homeY,r.z=r.homeZ,r.mesh.position.set(r.x,r.y,r.z),r.mesh.rotation.set(0,0,0);continue}r.vy-=19*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.y<.25&&(r.y=.25,r.vy=-r.vy*.35,r.vx*=.72,r.vz*=.72,r.rx*=.72,r.rz*=.72),r.mesh.position.set(r.x,r.y,r.z),r.mesh.rotation.x+=r.rx*t,r.mesh.rotation.z+=r.rz*t}}updatePickups(t,e,i,n,s){for(const a of this.pickups)a.collected||(a.age+=t,a.mesh.position.y=.72+Math.sin(a.age*4.2)*.16,a.mesh.rotation.y+=t*2.6,Math.hypot(e-a.x,i-a.z)<n&&(a.collected=!0,a.mesh.visible=!1,this.audio.playPickupPowerup(),s(a.kind)))}}class sx{mesh;material;constructor(){const t=new ze(225,32,20);this.material=new Pe({uniforms:{uTime:{value:0},uMoonDir:{value:new I(.45,.56,-.35).normalize()},uAlienMix:{value:0},uLightning:{value:0},uSlopMix:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uMoonDir;
        uniform float uAlienMix;
        uniform float uLightning;
        uniform float uSlopMix;
        varying vec3 vDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.04 + vec2(1.7, 9.2);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);

          // Deep indigo-slate zenith -> slate mid -> warm sodium + cool haze horizon
          vec3 zenith = vec3(0.035, 0.055, 0.125);
          vec3 midSky = vec3(0.082, 0.135, 0.245);
          vec3 horizonCool = vec3(0.165, 0.215, 0.335);
          vec3 horizonWarm = vec3(0.26, 0.19, 0.22);

          // Act 3 alien invasion sky: toxic emerald + crimson-violet storm
          vec3 alienZenith = vec3(0.025, 0.11, 0.08);
          vec3 alienMid = vec3(0.05, 0.23, 0.145);
          vec3 alienHorizEmerald = vec3(0.075, 0.31, 0.19);
          vec3 alienHorizViolet = vec3(0.32, 0.085, 0.23);

          zenith = mix(zenith, alienZenith, uAlienMix);
          midSky = mix(midSky, alienMid, uAlienMix);
          horizonCool = mix(horizonCool, alienHorizEmerald, uAlienMix);
          horizonWarm = mix(horizonWarm, alienHorizViolet, uAlienMix);

          vec3 col = mix(midSky, zenith, pow(max(h, 0.001), 0.58));
          float horizBand = exp(-h * 5.2);
          float cityWarmSide = 0.5 + 0.5 * sin(atan(d.z, d.x) * 2.0 + 0.6 + uTime * 0.18 * uAlienMix);
          vec3 horizCol = mix(horizonCool, horizonWarm, cityWarmSide * mix(0.48, 0.72, uAlienMix));
          col = mix(col, horizCol, horizBand);

          // Drifting overcast noir clouds under-lit by city / alien storm glow
          if (d.y > 0.01) {
            vec2 cloudUv = d.xz / (d.y + 0.28) * 1.45;
            cloudUv += vec2(uTime * (0.012 + uAlienMix * 0.02), uTime * 0.006);
            float c1 = fbm(cloudUv);
            float c2 = fbm(cloudUv * 2.1 - vec2(uTime * 0.009, 0.0));
            float cloud = smoothstep(0.36, 0.82, c1 * 0.7 + c2 * 0.3);
            float cloudFade = smoothstep(0.01, 0.22, d.y);

            vec3 cloudDark = mix(vec3(0.045, 0.068, 0.13), vec3(0.04, 0.13, 0.08), uAlienMix);
            vec3 noirLit = mix(vec3(0.19, 0.23, 0.34), vec3(0.31, 0.22, 0.21), horizBand * 0.72);
            vec3 alienLit = mix(vec3(0.12, 0.42, 0.24), vec3(0.42, 0.12, 0.31), cityWarmSide);
            vec3 cloudLit = mix(noirLit, alienLit, uAlienMix);
            vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.25, 0.9, c1));
            col = mix(col, cloudCol, cloud * cloudFade * 0.74);

            // Storm lightning flash across alien cloud deck
            col += vec3(0.38, 0.95, 0.62) * uLightning * cloudFade * (0.25 + 0.75 * cloud) * 0.55;
          }

          // Subtle diffused cold moon halo behind storm clouds
          float moonDot = max(dot(d, uMoonDir), 0.001);
          vec3 moonCol = mix(vec3(0.28, 0.39, 0.62), vec3(0.35, 0.72, 0.46), uAlienMix);
          col += moonCol * pow(moonDot, 24.0) * 0.38;
          col += mix(vec3(0.68, 0.79, 0.98), vec3(0.55, 1.0, 0.72), uAlienMix) * pow(moonDot, 320.0) * 0.55;

          // Keep below-horizon dark slate for seamless fog blend
          if (d.y < 0.0) {
            col = mix(horizonCool * 0.75, vec3(0.03, 0.045, 0.09), clamp(-d.y * 4.0, 0.0, 1.0));
          }

          // Act 4 AI-Slop Apocalypse fever-dream magenta/cyan/gold sky & glitch artifacts
          if (uSlopMix > 0.001) {
            float cyc = uTime * 0.65;
            vec3 slopA = vec3(0.76, 0.09, 0.58); // oversaturated magenta
            vec3 slopB = vec3(0.03, 0.72, 0.85); // electric cyan
            vec3 slopC = vec3(0.88, 0.62, 0.06); // fever-dream gold

            float w1 = 0.5 + 0.5 * sin(d.y * 5.0 + cyc + sin(atan(d.z, d.x) * 3.0));
            float w2 = 0.5 + 0.5 * cos(atan(d.z, d.x) * 2.0 - cyc * 1.3 + d.y * 3.5);
            vec3 slopCol = mix(slopA, slopB, w1);
            slopCol = mix(slopCol, slopC, smoothstep(0.45, 0.95, w2) * 0.72);
            // Darken lower zenith slightly so distant buildings/road stay super readable
            slopCol *= mix(0.32, 0.92, smoothstep(-0.08, 0.42, d.y));

            // Flickering blocky geometry artifacts in the sky dome
            vec2 blockUv = floor(vec2(atan(d.z, d.x) * 9.0, d.y * 18.0));
            float blockRand = hash(blockUv + floor(uTime * 8.0));
            float artifact = step(0.92, blockRand) * smoothstep(0.02, 0.25, d.y);
            slopCol += mix(slopB, slopC, fract(blockRand * 7.3)) * artifact * 0.65;

            // Faint glowing synth-grid lines overhead
            float gridLat = step(0.94, fract(d.y * 16.0 - uTime * 0.5));
            float gridLon = step(0.96, fract(atan(d.z, d.x) * 6.0));
            slopCol += vec3(0.95, 0.35, 0.9) * max(gridLat, gridLon) * smoothstep(0.05, 0.35, d.y) * 0.28;

            col = mix(col, slopCol, clamp(uSlopMix, 0.0, 1.0));
          }

          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), 1.0);
        }
      `,side:$e,depthWrite:!1,fog:!1}),this.mesh=new L(t,this.material),this.mesh.frustumCulled=!1}setAlienAtmosphere(t,e){this.material.uniforms.uAlienMix.value=t,this.material.uniforms.uLightning.value=e}setSlopMix(t){this.material.uniforms.uSlopMix.value=t}update(t,e){this.material.uniforms.uTime.value=t,this.mesh.position.copy(e)}}function ox(o){const t=new _h;t.background=new tt(725538);const e=new Pe({vertexShader:`
      varying vec3 vPos;
      void main() {
        vPos = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vPos;
      void main() {
        float h = clamp(vPos.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 bottom = vec3(0.04, 0.05, 0.09);
        vec3 horizon = vec3(0.18, 0.22, 0.34);
        vec3 top = vec3(0.09, 0.16, 0.30);
        vec3 col = h < 0.5
          ? mix(bottom, horizon, h * 2.0)
          : mix(horizon, top, (h - 0.5) * 2.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `,side:$e}),i=new L(new ze(20,16,12),e);t.add(i);const n=(r,l,c,d,h,u,p)=>{const g=new Ht({color:new tt(u).multiplyScalar(p),side:Me}),x=new L(new Ue(d,h),g);x.position.set(r,l,c),x.lookAt(0,0,0),t.add(x)};n(5,11,-4,9,9,10076159,1.85),n(-7,9,6,8,6,6063574,1.05),n(10,2.5,4,4.5,1.8,16758860,2.8),n(-10,2.5,-5,4.5,1.8,16755261,2.6),n(3,2.8,-11,5,1.6,16763506,2.3),n(-4,2.2,10,4.2,1.6,16752184,2.1),n(9,1.6,-7,3.8,1.3,4577023,2.1),n(-9,1.8,7,3.6,1.3,16731290,1.8),n(0,1.5,11,4,1,6475775,1.5);for(let r=0;r<8;r++){const l=r/8*Math.PI*2+.25;n(Math.cos(l)*12,4.5+r%2*1.8,Math.sin(l)*12,2.2,2.8,r%3===0?9224928:16763778,1.15)}const s=new Or(o);s.compileEquirectangularShader();const a=s.fromScene(t,.045);return t.traverse(r=>{r instanceof L&&(r.geometry.dispose(),Array.isArray(r.material)?r.material.forEach(l=>l.dispose()):r.material.dispose())}),s.dispose(),a.texture}function ax(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);i.addColorStop(0,"rgba(215, 228, 245, 0.55)"),i.addColorStop(.4,"rgba(182, 200, 224, 0.30)"),i.addColorStop(.75,"rgba(140, 160, 190, 0.08)"),i.addColorStop(1,"rgba(140, 160, 190, 0.0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const n=new ri(t);return n.colorSpace=_e,n}class rx{group=new Rt;puffs=[];constructor(t){const e=ax(),i=new wt(.62,.62,.03,14),n=new nt({color:1974827,roughness:.45,metalness:.78}),s=new Ii(.56,.66,16),a=new nt({color:3883602,roughness:.55,metalness:.65,side:Me});for(const r of t){const l=new L(i,n);l.position.set(r.x,.025,r.z),this.group.add(l);const c=new L(s,a);c.rotation.x=-Math.PI/2,c.position.set(r.x,.036,r.z),this.group.add(c);const d=4;for(let h=0;h<d;h++){const u=new Jr({map:e,color:13162734,transparent:!0,opacity:0,depthWrite:!1}),p=new Sh(u),g=3.2+Math.random()*1.6,x={sprite:p,mat:u,originX:r.x,originZ:r.z,age:h/d*g,maxAge:g,riseSpeed:.95+Math.random()*.45,driftX:.32+Math.random()*.25,driftZ:.14+(Math.random()-.5)*.2,baseScale:1.1+Math.random()*.45};this.group.add(p),this.puffs.push(x)}}}update(t){for(const e of this.puffs){e.age+=t,e.age>=e.maxAge&&(e.age-=e.maxAge);const i=e.age/e.maxAge;e.sprite.position.set(e.originX+e.driftX*e.age+Math.sin(i*5+e.originX)*.22,.18+e.riseSpeed*e.age,e.originZ+e.driftZ*e.age+Math.cos(i*4.2+e.originZ)*.18);const n=e.baseScale*(.75+i*2.4);e.sprite.scale.set(n,n,1);const s=Math.min(1,i/.14),a=1-Math.pow(i,1.25);e.mat.opacity=s*a*.48}}}class lx{group=new Rt;streakMaterial;splashMaterial;constructor(t=2800,e=190){const i=new Fe,n=6,s=t*n,a=new Float32Array(s*3),r=new Float32Array(s*3),l=new Float32Array(s*2),c=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];for(let x=0;x<t;x++){const m=Math.random(),f=Math.random(),M=Math.random();for(let v=0;v<n;v++){const y=x*n+v;r[y*3]=m,r[y*3+1]=f,r[y*3+2]=M,l[y*2]=c[v][0],l[y*2+1]=c[v][1]}}i.setAttribute("position",new Be(a,3)),i.setAttribute("aSeed",new Be(r,3)),i.setAttribute("uv",new Be(l,2)),this.streakMaterial=new Pe({uniforms:{uTime:{value:0},uCameraPos:{value:new I},uBoxSize:{value:new I(62,26,62)},uWind:{value:new I(.7,0,.32)}},vertexShader:`
        attribute vec3 aSeed;
        uniform float uTime;
        uniform vec3 uCameraPos;
        uniform vec3 uBoxSize;
        uniform vec3 uWind;

        varying vec2 vUv;
        varying float vDistFade;

        void main() {
          vUv = uv;

          float fallSpeed = 26.0 + aSeed.x * 10.0;
          vec3 offset = aSeed * uBoxSize;
          offset.y -= uTime * fallSpeed;
          offset.x += uTime * uWind.x * 2.4;
          offset.z += uTime * uWind.z * 2.4;

          vec3 center;
          center.x = mod(offset.x - uCameraPos.x + uBoxSize.x * 0.5, uBoxSize.x) - uBoxSize.x * 0.5 + uCameraPos.x;
          center.y = mod(offset.y - uCameraPos.y + uBoxSize.y * 0.5, uBoxSize.y) - uBoxSize.y * 0.5 + uCameraPos.y;
          center.z = mod(offset.z - uCameraPos.z + uBoxSize.z * 0.5, uBoxSize.z) - uBoxSize.z * 0.5 + uCameraPos.z;

          // Billboard horizontally toward camera while preserving falling wind direction
          vec3 toCam = normalize(vec3(uCameraPos.x - center.x, 0.0, uCameraPos.z - center.z) + vec3(0.0001, 0.0, 0.0));
          vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
          vec3 streakDir = normalize(vec3(-uWind.x * 0.14, 1.0, -uWind.z * 0.14));

          float width = 0.018 + aSeed.y * 0.012;
          float dropLen = 0.95 + aSeed.z * 0.85;

          vec3 worldPos = center
            + side * (uv.x - 0.5) * width
            + streakDir * uv.y * dropLen;

          vec3 d = abs(center - uCameraPos) / (uBoxSize * 0.5);
          float edgeFade = 1.0 - smoothstep(0.58, 1.0, max(d.x, d.z));
          float groundFade = smoothstep(-0.1, 1.0, worldPos.y);
          float nearFade = smoothstep(1.2, 4.5, length(center - uCameraPos));
          vDistFade = edgeFade * groundFade * nearFade * (0.55 + aSeed.z * 0.45);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vDistFade;

        void main() {
          // Thin soft core + motion-blurred tip-to-tail fade
          float horiz = 1.0 - abs(vUv.x - 0.5) * 2.0;
          horiz = pow(max(horiz, 0.001), 1.6);
          float vert = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.12, vUv.y);
          float alpha = horiz * vert * vDistFade * 0.34;
          if (alpha < 0.01) discard;
          vec3 rainCol = mix(vec3(0.62, 0.76, 0.96), vec3(0.92, 0.89, 0.85), vUv.y * 0.35);
          gl_FragColor = vec4(rainCol, alpha);
        }
      `,transparent:!0,depthWrite:!1,side:Me,blending:ve});const d=new L(i,this.streakMaterial);d.frustumCulled=!1,this.group.add(d);const h=new Ue(1,1);h.rotateX(-Math.PI/2);const u=new Hu;u.index=h.index,u.attributes.position=h.attributes.position,u.attributes.uv=h.attributes.uv;const p=new Float32Array(e*3);for(let x=0;x<e;x++)p[x*3]=Math.random(),p[x*3+1]=Math.random(),p[x*3+2]=Math.random();u.setAttribute("aSeed",new Ho(p,3)),u.instanceCount=e,this.splashMaterial=new Pe({uniforms:{uTime:{value:0},uCenter:{value:new I},uArea:{value:38}},vertexShader:`
        attribute vec3 aSeed;
        uniform float uTime;
        uniform vec3 uCenter;
        uniform float uArea;

        varying vec2 vUv;
        varying float vLife;
        varying float vDistFade;

        void main() {
          vUv = uv;
          float period = 0.55 + aSeed.z * 0.55;
          float life = fract(uTime / period + aSeed.x * 7.13 + aSeed.y * 3.71);
          vLife = life;

          // Jump spawn position each cycle wrapped around the camera/car
          float cycle = floor(uTime / period + aSeed.x * 7.13 + aSeed.y * 3.71);
          vec2 jitter = fract(sin(vec2(cycle * 12.98 + aSeed.x * 78.23, cycle * 45.12 + aSeed.y * 19.31)) * 43758.5);
          vec2 worldXZ = jitter * uArea;
          worldXZ.x = mod(worldXZ.x - uCenter.x + uArea * 0.5, uArea) - uArea * 0.5 + uCenter.x;
          worldXZ.y = mod(worldXZ.y - uCenter.z + uArea * 0.5, uArea) - uArea * 0.5 + uCenter.z;

          float radius = 0.14 + life * (0.42 + aSeed.z * 0.24);
          vec3 worldPos = vec3(
            worldXZ.x + position.x * radius,
            0.036,
            worldXZ.y + position.z * radius
          );

          float dist = length(worldXZ - uCenter.xz) / (uArea * 0.5);
          vDistFade = 1.0 - smoothstep(0.55, 1.0, dist);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vLife;
        varying float vDistFade;

        void main() {
          float r = length(vUv - 0.5) * 2.0;
          float ringPos = 0.22 + vLife * 0.68;
          float ring = exp(-pow((r - ringPos) / 0.085, 2.0));
          float alpha = ring * (1.0 - vLife) * vDistFade * 0.26;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(0.72, 0.84, 0.98, alpha);
        }
      `,transparent:!0,depthWrite:!1,blending:ve});const g=new L(u,this.splashMaterial);g.frustumCulled=!1,this.group.add(g),h.dispose()}update(t,e){this.streakMaterial.uniforms.uTime.value=t,this.streakMaterial.uniforms.uCameraPos.value.copy(e),this.splashMaterial.uniforms.uTime.value=t,this.splashMaterial.uniforms.uCenter.value.copy(e)}}function cx(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);i.addColorStop(0,"rgba(255, 255, 255, 0.95)"),i.addColorStop(.35,"rgba(215, 226, 245, 0.55)"),i.addColorStop(1,"rgba(215, 226, 245, 0.0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const n=new ri(t);return n.colorSpace=_e,n}class hx{points;maxParticles;slots=[];positions;colors;cursor=0;constructor(t=280){this.maxParticles=t,this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3);for(let n=0;n<t;n++)this.slots.push({active:!1,life:0,maxLife:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,baseR:1,baseG:1,baseB:1,drag:1.5,gravity:0}),this.positions[n*3+1]=-999;const e=new Fe;e.setAttribute("position",new Be(this.positions,3)),e.setAttribute("color",new Be(this.colors,3));const i=new il({size:1.55,map:cx(),vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,blending:ve,sizeAttenuation:!0});this.points=new Rh(e,i),this.points.frustumCulled=!1}emitDriftSmoke(t,e,i,n,s,a){const r=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,r.active=!0,r.life=0,r.maxLife=.45+Math.random()*.4,r.x=t+(Math.random()-.5)*.25,r.y=e+.1,r.z=i+(Math.random()-.5)*.25,r.vx=n*.25+(Math.random()-.5)*2.2,r.vy=.9+Math.random()*1.4,r.vz=s*.25+(Math.random()-.5)*2.2,r.drag=2.6,r.gravity=-.3;const l=.35+a*.35;r.baseR=l*.88,r.baseG=l*.94,r.baseB=l*1.15}emitCollisionSparks(t,e,i,n,s){for(let r=0;r<12;r++){const l=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.life=0,l.maxLife=.2+Math.random()*.25,l.x=t,l.y=e+.55,l.z=i,l.vx=n*(3+Math.random()*6)+(Math.random()-.5)*5,l.vy=2+Math.random()*5,l.vz=s*(3+Math.random()*6)+(Math.random()-.5)*5,l.drag=1.2,l.gravity=12,l.baseR=1,l.baseG=.72+Math.random()*.2,l.baseB=.28}}emitBloodBurst(t,e,i,n,s){for(let r=0;r<10;r++){const l=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.life=0,l.maxLife=.26+Math.random()*.22,l.x=t+(Math.random()-.5)*.16,l.y=e+(Math.random()-.5)*.18,l.z=i+(Math.random()-.5)*.16,l.vx=n*(2+Math.random()*4.5)+(Math.random()-.5)*3.8,l.vy=1.2+Math.random()*3.5,l.vz=s*(2+Math.random()*4.5)+(Math.random()-.5)*3.8,l.drag=2,l.gravity=9.5,l.baseR=.92+Math.random()*.08,l.baseG=.08+Math.random()*.06,l.baseB=.12}}emitPlasmaBurst(t,e,i,n,s,a,r=16){for(let l=0;l<r;l++){const c=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles;const d=Math.random()*Math.PI*2,h=2.5+Math.random()*9.5;c.active=!0,c.life=0,c.maxLife=.35+Math.random()*.45,c.x=t+(Math.random()-.5)*.35,c.y=e+(Math.random()-.5)*.35,c.z=i+(Math.random()-.5)*.35,c.vx=Math.cos(d)*h,c.vy=1.5+Math.random()*8.5,c.vz=Math.sin(d)*h,c.drag=1.4,c.gravity=5.5,c.baseR=n,c.baseG=s,c.baseB=a}}emitExhaustFlame(t,e,i,n,s){const a=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,a.active=!0,a.life=0,a.maxLife=.16+Math.random()*.12,a.x=t+(Math.random()-.5)*.18,a.y=e+(Math.random()-.5)*.12,a.z=i+(Math.random()-.5)*.18,a.vx=-n*.35+(Math.random()-.5)*1.4,a.vy=.25+Math.random()*.8,a.vz=-s*.35+(Math.random()-.5)*1.4,a.drag=3.5,a.gravity=-.8;const r=Math.random()>.45;a.baseR=r?.25:1,a.baseG=r?.92:.65,a.baseB=r?1:.18}emitShellSpark(t,e,i,n,s){const a=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,a.active=!0,a.life=0,a.maxLife=.22+Math.random()*.16,a.x=t,a.y=e,a.z=i,a.vx=n*(2.6+Math.random()*1.8)+(Math.random()-.5)*.8,a.vy=2+Math.random()*1.6,a.vz=s*(2.6+Math.random()*1.8)+(Math.random()-.5)*.8,a.drag=.8,a.gravity=13,a.baseR=1,a.baseG=.82,a.baseB=.24}update(t){const e=this.points.geometry.getAttribute("position"),i=this.points.geometry.getAttribute("color");for(let n=0;n<this.maxParticles;n++){const s=this.slots[n];if(!s.active)continue;if(s.life+=t,s.life>=s.maxLife){s.active=!1,this.positions[n*3+1]=-999,this.colors[n*3]=0,this.colors[n*3+1]=0,this.colors[n*3+2]=0;continue}const a=Math.exp(-s.drag*t);s.vx*=a,s.vz*=a,s.vy-=s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;const r=1-s.life/s.maxLife,l=n*3;this.positions[l]=s.x,this.positions[l+1]=s.y,this.positions[l+2]=s.z,this.colors[l]=s.baseR*r,this.colors[l+1]=s.baseG*r,this.colors[l+2]=s.baseB*r}e.needsUpdate=!0,i.needsUpdate=!0}clear(){for(let t=0;t<this.maxParticles;t++)this.slots[t].active=!1,this.positions[t*3+1]=-999,this.colors[t*3]=0,this.colors[t*3+1]=0,this.colors[t*3+2]=0;this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("color").needsUpdate=!0}}function Lc(o,t){if(t===fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(t===Dr||t===rh){let e=o.getIndex();if(e===null){const a=[],r=o.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)a.push(l);o.setIndex(a),e=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const i=e.count-2,n=[];if(t===Dr)for(let a=1;a<=i;a++)n.push(e.getX(0)),n.push(e.getX(a)),n.push(e.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(e.getX(a)),n.push(e.getX(a+1)),n.push(e.getX(a+2))):(n.push(e.getX(a+2)),n.push(e.getX(a+1)),n.push(e.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=o.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),o}class dx extends Ts{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new gx(e)}),this.register(function(e){return new xx(e)}),this.register(function(e){return new Ex(e)}),this.register(function(e){return new Ax(e)}),this.register(function(e){return new Rx(e)}),this.register(function(e){return new yx(e)}),this.register(function(e){return new _x(e)}),this.register(function(e){return new Mx(e)}),this.register(function(e){return new Tx(e)}),this.register(function(e){return new mx(e)}),this.register(function(e){return new Sx(e)}),this.register(function(e){return new vx(e)}),this.register(function(e){return new bx(e)}),this.register(function(e){return new wx(e)}),this.register(function(e){return new px(e)}),this.register(function(e){return new Cx(e)}),this.register(function(e){return new Px(e)})}load(t,e,i,n){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ws.extractUrlBase(t);a=Ws.resolveURL(c,this.path)}else a=Ws.extractUrlBase(t);this.manager.itemStart(t);const r=function(c){n?n(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Lh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(d){e(d),s.manager.itemEnd(t)},r)}catch(d){r(d)}},i,r)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,n){let s;const a={},r={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Gh){try{a[he.KHR_BINARY_GLTF]=new Ix(t)}catch(h){n&&n(h);return}s=JSON.parse(a[he.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Wx(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){const h=s.extensionsUsed[d],u=s.extensionsRequired||[];switch(h){case he.KHR_MATERIALS_UNLIT:a[h]=new fx;break;case he.KHR_DRACO_MESH_COMPRESSION:a[h]=new Lx(s,this.dracoLoader);break;case he.KHR_TEXTURE_TRANSFORM:a[h]=new Dx;break;case he.KHR_MESH_QUANTIZATION:a[h]=new Nx;break;default:u.indexOf(h)>=0&&r[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(r),c.parse(i,n)}parseAsync(t,e){const i=this;return new Promise(function(n,s){i.parse(t,e,n,s)})}}function ux(){let o={};return{get:function(t){return o[t]},add:function(t,e){o[t]=e},remove:function(t){delete o[t]},removeAll:function(){o={}}}}const he={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class px{constructor(t){this.parser=t,this.name=he.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let i=0,n=e.length;i<n;i++){const s=e[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,i="light:"+t;let n=e.cache.get(i);if(n)return n;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const d=new tt(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],ni);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ur(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Mi(d),c.distance=h;break;case"spot":c=new Dh(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),n=Promise.resolve(c),e.cache.add(i,n),n}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,i=this.parser,s=i.json.nodes[t],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return i._getNodeRef(e.cache,r,l)})}}class fx{constructor(){this.name=he.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(t,e,i){const n=[];t.color=new tt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],ni),t.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(t,"map",s.baseColorTexture,_e))}return Promise.all(n)}}class mx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class gx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const r=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new kt(r,r)}return Promise.all(s)}}class xx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_DISPERSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class vx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class yx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_SHEEN}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new tt(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=n.extensions[this.name];if(a.sheenColorFactor!==void 0){const r=a.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],ni)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(e,"sheenColorMap",a.sheenColorTexture,_e)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class _x{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class Mx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_VOLUME}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const r=a.attenuationColor||[1,1,1];return e.attenuationColor=new tt().setRGB(r[0],r[1],r[2],ni),Promise.all(s)}}class Tx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_IOR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Sx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_SPECULAR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(e,"specularIntensityMap",a.specularTexture));const r=a.specularColorFactor||[1,1,1];return e.specularColor=new tt().setRGB(r[0],r[1],r[2],ni),a.specularColorTexture!==void 0&&s.push(i.assignTexture(e,"specularColorMap",a.specularColorTexture,_e)),Promise.all(s)}}class wx{constructor(t){this.parser=t,this.name=he.EXT_MATERIALS_BUMP}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class bx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Xe}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class Ex{constructor(t){this.parser=t,this.name=he.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,i=e.json,n=i.textures[t];if(!n.extensions||!n.extensions[this.name])return null;const s=n.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class Ax{constructor(t){this.parser=t,this.name=he.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,s=n.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],r=n.images[a.source];let l=i.textureLoader;if(r.uri){const c=i.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,a.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Rx{constructor(t){this.parser=t,this.name=he.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,s=n.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],r=n.images[a.source];let l=i.textureLoader;if(r.uri){const c=i.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,a.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Cx{constructor(t){this.name=he.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(r){const l=n.byteOffset||0,c=n.byteLength||0,d=n.count,h=n.byteStride,u=new Uint8Array(r,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,u,n.mode,n.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(p),d,h,u,n.mode,n.filter),p})})}else return null}}class Px{constructor(t){this.name=he.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=e.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==xi.TRIANGLES&&c.mode!==xi.TRIANGLE_STRIP&&c.mode!==xi.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,r=[],l={};for(const c in a)r.push(this.parser.getDependency("accessor",a[c]).then(d=>(l[c]=d,l[c])));return r.length<1?null:(r.push(this.parser.createNodeMesh(t)),Promise.all(r).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],u=c[0].count,p=[];for(const g of h){const x=new Kt,m=new I,f=new Qi,M=new I(1,1,1),v=new Eh(g.geometry,g.material,u);for(let y=0;y<u;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(m,f,M));for(const y in l)if(y==="_COLOR_0"){const R=l[y];v.instanceColor=new Ho(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);de.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}}const Gh="glTF",Bs=12,Dc={JSON:1313821514,BIN:5130562};class Ix{constructor(t){this.name=he.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Bs),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Gh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-Bs,s=new DataView(t,Bs);let a=0;for(;a<n;){const r=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===Dc.JSON){const c=new Uint8Array(t,Bs+a,r);this.content=i.decode(c)}else if(l===Dc.BIN){const c=Bs+a;this.body=t.slice(c,c+r)}a+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Lx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=he.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const i=this.json,n=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,r={},l={},c={};for(const d in a){const h=Br[d]||d.toLowerCase();r[h]=a[d]}for(const d in t.attributes){const h=Br[d]||d.toLowerCase();if(a[d]!==void 0){const u=i.accessors[t.attributes[d]],p=os[u.componentType];c[h]=p.name,l[h]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(d){return new Promise(function(h,u){n.decodeDracoFile(d,function(p){for(const g in p.attributes){const x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(p)},r,c,ni,u)})})}}class Dx{constructor(){this.name=he.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Nx{constructor(){this.name=he.KHR_MESH_QUANTIZATION}}class Hh extends $s{constructor(t,e,i,n){super(t,e,i,n)}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n*3+n;for(let a=0;a!==n;a++)e[a]=i[s+a];return e}interpolate_(t,e,i,n){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=r*2,c=r*3,d=n-e,h=(i-e)/d,u=h*h,p=u*h,g=t*c,x=g-c,m=-2*p+3*u,f=p-u,M=1-m,v=f-u+h;for(let y=0;y!==r;y++){const R=a[x+y+r],b=a[x+y+l]*d,w=a[g+y+r],A=a[g+y]*d;s[y]=M*R+v*b+m*w+f*A}return s}}const Fx=new Qi;class Ux extends Hh{interpolate_(t,e,i,n){const s=super.interpolate_(t,e,i,n);return Fx.fromArray(s).normalize().toArray(s),s}}const xi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},os={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nc={9728:ii,9729:ui,9984:jc,9985:Lo,9986:ks,9987:Xi},Fc={33071:un,33648:Bo,10497:je},Va={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Br={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ox={CUBICSPLINE:void 0,LINEAR:Ys,STEP:qs},Wa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zx(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ji})),o.DefaultMaterial}function En(o,t,e){for(const i in e.extensions)o[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function Wi(o,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(o.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Bx(o,t,e){let i=!1,n=!1,s=!1;for(let c=0,d=t.length;c<d;c++){const h=t[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(n=!0),h.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(o);const a=[],r=[],l=[];for(let c=0,d=t.length;c<d;c++){const h=t[c];if(i){const u=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):o.attributes.position;a.push(u)}if(n){const u=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):o.attributes.normal;r.push(u)}if(s){const u=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):o.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(r),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],u=c[2];return i&&(o.morphAttributes.position=d),n&&(o.morphAttributes.normal=h),s&&(o.morphAttributes.color=u),o.morphTargetsRelative=!0,o})}function kx(o,t){if(o.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)o.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(o.morphTargetInfluences.length===e.length){o.morphTargetDictionary={};for(let i=0,n=e.length;i<n;i++)o.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gx(o){let t;const e=o.extensions&&o.extensions[he.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Xa(e.attributes):t=o.indices+":"+Xa(o.attributes)+":"+o.mode,o.targets!==void 0)for(let i=0,n=o.targets.length;i<n;i++)t+=":"+Xa(o.targets[i]);return t}function Xa(o){let t="";const e=Object.keys(o).sort();for(let i=0,n=e.length;i<n;i++)t+=e[i]+":"+o[e[i]]+";";return t}function kr(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hx(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Vx=new Kt;class Wx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new ux,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator<"u"){const r=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(r)===!0;const l=r.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=r.indexOf("Firefox")>-1,a=s?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&a<98?this.textureLoader=new Ou(this.options.manager):this.textureLoader=new Vu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const r={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return En(s,r,n),Wi(r,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(const l of r.scenes)l.updateMatrixWorld();t(r)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=e.length;n<s;n++){const a=e[n].joints;for(let r=0,l=a.length;r<l;r++)t[a[r]].isBone=!0}for(let n=0,s=t.length;n<s;n++){const a=t[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;const n=i.clone(),s=(a,r)=>{const l=this.associations.get(a);l!=null&&this.associations.set(r,l);for(const[c,d]of a.children.entries())s(d,r.children[c])};return s(i,n),n.name+="_instance_"+t.uses[e]++,n}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const n=t(e[i]);if(n)return n}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let n=0;n<e.length;n++){const s=t(e[n]);s&&i.push(s)}return i}getDependency(t,e){const i=t+":"+e;let n=this.cache.get(i);if(!n){switch(t){case"scene":n=this.loadScene(e);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":n=this.loadAccessor(e);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":n=this.loadBuffer(e);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":n=this.loadSkin(e);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":n=this.loadCamera(e);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!n)throw new Error("Unknown type: "+t);break}this.cache.add(i,n)}return n}getDependencies(t){let e=this.cache.get(t);if(!e){const i=this,n=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(n.map(function(s,a){return i.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[he.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(s,a){i.load(Ws.resolveURL(e.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){const n=e.byteLength||0,s=e.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(t){const e=this,i=this.json,n=this.json.accessors[t];if(n.bufferView===void 0&&n.sparse===void 0){const a=Va[n.type],r=os[n.componentType],l=n.normalized===!0,c=new r(n.count*a);return Promise.resolve(new Be(c,a,l))}const s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){const r=a[0],l=Va[n.type],c=os[n.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,u=n.byteOffset||0,p=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,g=n.normalized===!0;let x,m;if(p&&p!==h){const f=Math.floor(u/p),M="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+f+":"+n.count;let v=e.cache.get(M);v||(x=new c(r,f*p,n.count*p/d),v=new Mh(x,p/d),e.cache.add(M,v)),m=new Zs(v,l,u%p/d,g)}else r===null?x=new c(n.count*l):x=new c(r,u,n.count*l),m=new Be(x,l,g);if(n.sparse!==void 0){const f=Va.SCALAR,M=os[n.sparse.indices.componentType],v=n.sparse.indices.byteOffset||0,y=n.sparse.values.byteOffset||0,R=new M(a[1],v,n.sparse.count*f),b=new c(a[2],y,n.sparse.count*l);r!==null&&(m=new Be(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,A=R.length;w<A;w++){const T=R[w];if(m.setX(T,b[w*l]),l>=2&&m.setY(T,b[w*l+1]),l>=3&&m.setZ(T,b[w*l+2]),l>=4&&m.setW(T,b[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,i=this.options,s=e.textures[t].source,a=e.images[s];let r=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(r=l)}return this.loadTextureImage(t,s,r)}loadTextureImage(t,e,i){const n=this,s=this.json,a=s.textures[t],r=s.images[e],l=(r.uri||r.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,i).then(function(d){d.flipY=!1,d.name=a.name||r.name||"",d.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(d.name=r.uri);const u=(s.samplers||{})[a.sampler]||{};return d.magFilter=Nc[u.magFilter]||ui,d.minFilter=Nc[u.minFilter]||Xi,d.wrapS=Fc[u.wrapS]||je,d.wrapT=Fc[u.wrapT]||je,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==ii&&d.minFilter!==ui,n.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const i=this,n=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());const a=n.images[t],r=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const u=new Blob([h],{type:a.mimeType});return l=r.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(h){return new Promise(function(u,p){let g=u;e.isImageBitmapLoader===!0&&(g=function(x){const m=new Ge(x);m.needsUpdate=!0,u(m)}),e.load(Ws.resolveURL(h,s.path),g,void 0,p)})}).then(function(h){return c===!0&&r.revokeObjectURL(l),Wi(h,a),h.userData.mimeType=a.mimeType||Hx(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[t]=d,d}assignTexture(t,e,i,n){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[he.KHR_TEXTURE_TRANSFORM]){const r=i.extensions!==void 0?i.extensions[he.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const l=s.associations.get(a);a=s.extensions[he.KHR_TEXTURE_TRANSFORM].extendTexture(a,r),s.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let i=t.material;const n=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const r="PointsMaterial:"+i.uuid;let l=this.cache.get(r);l||(l=new il,Pi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(r,l)),i=l}else if(t.isLine){const r="LineBasicMaterial:"+i.uuid;let l=this.cache.get(r);l||(l=new Ah,Pi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(r,l)),i=l}if(n||s||a){let r="ClonedMaterial:"+i.uuid+":";n&&(r+="derivative-tangents:"),s&&(r+="vertex-colors:"),a&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return nt}loadMaterial(t){const e=this,i=this.json,n=this.extensions,s=i.materials[t];let a;const r={},l=s.extensions||{},c=[];if(l[he.KHR_MATERIALS_UNLIT]){const h=n[he.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(r,s,e))}else{const h=s.pbrMetallicRoughness||{};if(r.color=new tt(1,1,1),r.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],ni),r.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(e.assignTexture(r,"map",h.baseColorTexture,_e)),r.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,r.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(r,"metalnessMap",h.metallicRoughnessTexture)),c.push(e.assignTexture(r,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,r)})))}s.doubleSided===!0&&(r.side=Me);const d=s.alphaMode||Wa.OPAQUE;if(d===Wa.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,d===Wa.MASK&&(r.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Ht&&(c.push(e.assignTexture(r,"normalMap",s.normalTexture)),r.normalScale=new kt(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;r.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==Ht&&(c.push(e.assignTexture(r,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Ht){const h=s.emissiveFactor;r.emissive=new tt().setRGB(h[0],h[1],h[2],ni)}return s.emissiveTexture!==void 0&&a!==Ht&&c.push(e.assignTexture(r,"emissiveMap",s.emissiveTexture,_e)),Promise.all(c).then(function(){const h=new a(r);return s.name&&(h.name=s.name),Wi(h,s),e.associations.set(h,{materials:t}),s.extensions&&En(n,h,s),h})}createUniqueName(t){const e=Re.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,i=this.extensions,n=this.primitiveCache;function s(r){return i[he.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,e).then(function(l){return Uc(l,r,e)})}const a=[];for(let r=0,l=t.length;r<l;r++){const c=t[r],d=Gx(c),h=n[d];if(h)a.push(h.promise);else{let u;c.extensions&&c.extensions[he.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Uc(new Fe,c,e),n[d]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(t){const e=this,i=this.json,n=this.extensions,s=i.meshes[t],a=s.primitives,r=[];for(let l=0,c=a.length;l<c;l++){const d=a[l].material===void 0?zx(this.cache):this.getDependency("material",a[l].material);r.push(d)}return r.push(e.loadGeometries(a)),Promise.all(r).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let p=0,g=d.length;p<g;p++){const x=d[p],m=a[p];let f;const M=c[p];if(m.mode===xi.TRIANGLES||m.mode===xi.TRIANGLE_STRIP||m.mode===xi.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new fu(x,M):new L(x,M),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===xi.TRIANGLE_STRIP?f.geometry=Lc(f.geometry,rh):m.mode===xi.TRIANGLE_FAN&&(f.geometry=Lc(f.geometry,Dr));else if(m.mode===xi.LINES)f=new yu(x,M);else if(m.mode===xi.LINE_STRIP)f=new el(x,M);else if(m.mode===xi.LINE_LOOP)f=new _u(x,M);else if(m.mode===xi.POINTS)f=new Rh(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&kx(f,s),f.name=e.createUniqueName(s.name||"mesh_"+t),Wi(f,s),m.extensions&&En(n,f,m),e.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)e.associations.set(h[p],{meshes:t,primitives:p});if(h.length===1)return s.extensions&&En(n,h[0],s),h[0];const u=new Rt;s.extensions&&En(n,u,s),e.associations.set(u,{meshes:t});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}loadCamera(t){let e;const i=this.json.cameras[t],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new Ze(Gd.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(e=new $o(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),Wi(e,i),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],i=[];for(let n=0,s=e.joints.length;n<s;n++)i.push(this._loadNodeShallow(e.joints[n]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const s=n.pop(),a=n,r=[],l=[];for(let c=0,d=a.length;c<d;c++){const h=a[c];if(h){r.push(h);const u=new Kt;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Qr(r,l)})}loadAnimation(t){const e=this.json,i=this,n=e.animations[t],s=n.name?n.name:"animation_"+t,a=[],r=[],l=[],c=[],d=[];for(let h=0,u=n.channels.length;h<u;h++){const p=n.channels[h],g=n.samplers[p.sampler],x=p.target,m=x.node,f=n.parameters!==void 0?n.parameters[g.input]:g.input,M=n.parameters!==void 0?n.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),r.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",M)),c.push(g),d.push(x))}return Promise.all([Promise.all(a),Promise.all(r),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const u=h[0],p=h[1],g=h[2],x=h[3],m=h[4],f=[];for(let M=0,v=u.length;M<v;M++){const y=u[M],R=p[M],b=g[M],w=x[M],A=m[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const T=i._createAnimationTracks(y,R,b,w,A);if(T)for(let _=0;_<T.length;_++)f.push(T[_])}return new Pu(s,void 0,f)})}createNodeMesh(t){const e=this.json,i=this,n=e.nodes[t];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(r){if(r.isMesh)for(let l=0,c=n.weights.length;l<c;l++)r.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(t){const e=this.json,i=this,n=e.nodes[t],s=i._loadNodeShallow(t),a=[],r=n.children||[];for(let c=0,d=r.length;c<d;c++)a.push(i.getDependency("node",r[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const d=c[0],h=c[1],u=c[2];u!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Vx)});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}_loadNodeShallow(t){const e=this.json,i=this.extensions,n=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?n.createUniqueName(s.name):"",r=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&r.push(l),s.camera!==void 0&&r.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){r.push(c)}),this.nodeCache[t]=Promise.all(r).then(function(c){let d;if(s.isBone===!0?d=new wh:c.length>1?d=new Rt:c.length===1?d=c[0]:d=new de,d!==c[0])for(let h=0,u=c.length;h<u;h++)d.add(c[h]);if(s.name&&(d.userData.name=s.name,d.name=a),Wi(d,s),s.extensions&&En(i,d,s),s.matrix!==void 0){const h=new Kt;h.fromArray(s.matrix),d.applyMatrix4(h)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return n.associations.has(d)||n.associations.set(d,{}),n.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){const e=this.extensions,i=this.json.scenes[t],n=this,s=new Rt;i.name&&(s.name=n.createUniqueName(i.name)),Wi(s,i),i.extensions&&En(e,s,i);const a=i.nodes||[],r=[];for(let l=0,c=a.length;l<c;l++)r.push(n.getDependency("node",a[l]));return Promise.all(r).then(function(l){for(let d=0,h=l.length;d<h;d++)s.add(l[d]);const c=d=>{const h=new Map;for(const[u,p]of n.associations)(u instanceof Pi||u instanceof Ge)&&h.set(u,p);return d.traverse(u=>{const p=n.associations.get(u);p!=null&&h.set(u,p)}),h};return n.associations=c(s),s})}_createAnimationTracks(t,e,i,n,s){const a=[],r=t.name?t.name:t.uuid,l=[];cn[s.path]===cn.weights?t.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(r);let c;switch(cn[s.path]){case cn.weights:c=ms;break;case cn.rotation:c=gs;break;case cn.position:case cn.scale:c=xs;break;default:switch(i.itemSize){case 1:c=ms;break;case 2:case 3:default:c=xs;break}break}const d=n.interpolation!==void 0?Ox[n.interpolation]:Ys,h=this._getArrayFromAccessor(i);for(let u=0,p=l.length;u<p;u++){const g=new c(l[u]+"."+cn[s.path],e.array,h,d);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const i=kr(e.constructor),n=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)n[s]=e[s]*i;e=n}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const n=this instanceof gs?Ux:Hh;return new n(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Xx(o,t,e){const i=t.attributes,n=new pi;if(i.POSITION!==void 0){const r=e.json.accessors[i.POSITION],l=r.min,c=r.max;if(l!==void 0&&c!==void 0){if(n.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),r.normalized){const d=kr(os[r.componentType]);n.min.multiplyScalar(d),n.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const r=new I,l=new I;for(let c=0,d=s.length;c<d;c++){const h=s[c];if(h.POSITION!==void 0){const u=e.json.accessors[h.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){const x=kr(os[u.componentType]);l.multiplyScalar(x)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(r)}o.boundingBox=n;const a=new Fi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,o.boundingSphere=a}function Uc(o,t,e){const i=t.attributes,n=[];function s(a,r){return e.getDependency("accessor",a).then(function(l){o.setAttribute(r,l)})}for(const a in i){const r=Br[a]||a.toLowerCase();r in o.attributes||n.push(s(i[a],r))}if(t.indices!==void 0&&!o.index){const a=e.getDependency("accessor",t.indices).then(function(r){o.setIndex(r)});n.push(a)}return pe.workingColorSpace!==ni&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Wi(o,t),Xx(o,t,e),Promise.all(n).then(function(){return t.targets!==void 0?Bx(o,t.targets,e):o})}const Yi=[{id:"taxi",name:"Yellow Cab",shortName:"YELLOW CAB",drivetrain:"RWD",tagline:"Rain-soaked classic · Five stars or die",accentHex:"#f5b942",maxForward:35,boostMaxForward:47,accel:18,boostAccel:42,brakeForce:32,steerRate:2.35,highSpeedSteerDamp:.013,grip:8,driftGrip:2.3,driftAssist:5.5,bodyRollScale:1,enginePitchScale:.92,maxDisplayKmh:175,headlightX:.66,headlightY:.86,headlightZ:2.22,taillightX:.68,taillightY:.78,taillightZ:-2.18,exhaustX:.52,exhaustY:.34,exhaustZ:-2.35,rearWheelZ:-1.42,wheelHalfWidth:.95},{id:"audi_rs6",name:"Audi RS6 Avant",shortName:"AUDI RS6",drivetrain:"QUATTRO AWD",tagline:"Nardo Grey twin-turbo V8 wagon · Unstoppable grip",accentHex:"#c8d4e3",maxForward:48,boostMaxForward:62,accel:26,boostAccel:54,brakeForce:40,steerRate:2.55,highSpeedSteerDamp:.011,grip:9.8,driftGrip:2.8,driftAssist:4.8,bodyRollScale:.68,enginePitchScale:1.05,maxDisplayKmh:230,headlightX:.74,headlightY:.68,headlightZ:2.32,taillightX:.72,taillightY:.82,taillightZ:-2.34,exhaustX:.58,exhaustY:.3,exhaustZ:-2.4,rearWheelZ:-1.46,wheelHalfWidth:.96},{id:"porsche_911",name:"Porsche 911 GT3",shortName:"PORSCHE 911",drivetrain:"RWD",tagline:"Guards Red flat-six scalpel · Razor cornering",accentHex:"#ff3b4f",maxForward:50,boostMaxForward:64,accel:27,boostAccel:56,brakeForce:42,steerRate:2.68,highSpeedSteerDamp:.0105,grip:9.4,driftGrip:2.5,driftAssist:5.4,bodyRollScale:.58,enginePitchScale:1.24,maxDisplayKmh:240,headlightX:.72,headlightY:.66,headlightZ:2.18,taillightX:.7,taillightY:.74,taillightZ:-2.24,exhaustX:.22,exhaustY:.3,exhaustZ:-2.28,rearWheelZ:-1.36,wheelHalfWidth:.96},{id:"ferrari_488",name:"Ferrari 488 Pista",shortName:"FERRARI 488",drivetrain:"RWD",tagline:"Rosso Corsa mid-engine V8 · Pure drift theater",accentHex:"#ff2b2b",maxForward:52,boostMaxForward:67,accel:29,boostAccel:60,brakeForce:43,steerRate:2.72,highSpeedSteerDamp:.0108,grip:8.8,driftGrip:2.2,driftAssist:6.2,bodyRollScale:.52,enginePitchScale:1.32,maxDisplayKmh:250,headlightX:.76,headlightY:.62,headlightZ:2.22,taillightX:.68,taillightY:.74,taillightZ:-2.24,exhaustX:.36,exhaustY:.34,exhaustZ:-2.3,rearWheelZ:-1.38,wheelHalfWidth:.98},{id:"bugatti_chiron",name:"Bugatti Chiron",shortName:"BUGATTI",drivetrain:"AWD",tagline:"French Racing Blue W16 · Brutal hypercar velocity",accentHex:"#2e90ff",maxForward:58,boostMaxForward:75,accel:34,boostAccel:68,brakeForce:46,steerRate:2.48,highSpeedSteerDamp:.01,grip:9.6,driftGrip:2.7,driftAssist:5,bodyRollScale:.48,enginePitchScale:.86,maxDisplayKmh:280,headlightX:.74,headlightY:.62,headlightZ:2.24,taillightX:.72,taillightY:.72,taillightZ:-2.28,exhaustX:.26,exhaustY:.32,exhaustZ:-2.34,rearWheelZ:-1.42,wheelHalfWidth:1}];function qa(o){return Yi.find(t=>t.id===o)??Yi[0]}function Io(o,t,e,i,n){const s=new Rt,a=new Rt,r=new L(new wt(o,o,t,20),i);r.rotation.z=Math.PI/2,r.castShadow=!0,a.add(r);const l=new L(new wt(o*.72,o*.72,t+.02,16),new nt({color:1448226,roughness:.4,metalness:.8}));l.rotation.z=Math.PI/2,a.add(l);const c=new et(t+.04,o*1.32,.055);for(let u=0;u<5;u++){const p=new L(c,n);p.rotation.x=u/5*Math.PI,a.add(p)}const d=new L(new wt(o*.19,o*.19,t+.055,12),n);d.rotation.z=Math.PI/2,a.add(d),s.add(a);const h=new L(new et(t*.7,o*.42,o*.34),new nt({color:e,roughness:.28,metalness:.45}));return h.position.set(0,o*.08,-o*.42),s.add(h),{pivot:s,spin:a}}function Qo(o,t,e,i,n,s,a,r=13292512){const l=new nt({color:1119e3,roughness:.86,metalness:.08}),c=new nt({color:r,roughness:.2,metalness:.92}),d=Io(n,s,a,l,c);d.pivot.position.set(t,n,e),o.add(d.pivot);const h=Io(n,s,a,l,c);h.pivot.position.set(-t,n,e),o.add(h.pivot);const u=Io(n,s+.04,a,l,c);u.pivot.position.set(t,n,i),o.add(u.pivot);const p=Io(n,s+.04,a,l,c);return p.pivot.position.set(-t,n,i),o.add(p.pivot),{frontLeftPivot:d.pivot,frontRightPivot:h.pivot,wheelSpinMeshes:[d.spin,h.spin,u.spin,p.spin]}}function fn(o,t=.22,e=.55){return new Xe({color:o,roughness:t,metalness:e,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.25})}function cl(o=1119001){return new nt({color:o,roughness:.26,metalness:.65})}function ta(){return new Xe({color:725536,roughness:.08,metalness:.85,clearcoat:1,clearcoatRoughness:.06})}function ea(){return new nt({color:14870768,roughness:.15,metalness:.96})}function ia(){return new nt({color:16777215,emissive:new tt(15398399),emissiveIntensity:3.1,roughness:.1})}function na(){return new nt({color:16720435,emissive:new tt(16717862),emissiveIntensity:2.3,roughness:.16})}function Et(o,t,e,i,n,s,a,r,l=0,c=0,d=0){const h=new L(new et(t,e,i),r);return h.position.set(n,s,a),l&&(h.rotation.x=l),c&&(h.rotation.y=c),d&&(h.rotation.z=d),h.castShadow=!0,h.receiveShadow=!0,o.add(h),h}function qx(){const o=new Rt,t=fn(8555414,.2,.42),e=cl(856086),i=ea(),n=ta(),s=ia(),a=na();Et(o,2.02,.18,4.62,0,.28,0,e),Et(o,1.98,.08,.34,0,.22,2.24,e),Et(o,1.92,.24,.3,0,.3,-2.26,e),Et(o,1.98,.56,4.58,0,.62,0,t);for(const d of[-1,1])Et(o,.16,.42,1.18,d*1.01,.56,1.44,t),Et(o,.18,.44,1.24,d*1.02,.58,-1.46,t),Et(o,.1,.1,1.85,d*1.03,.26,-.02,e);Et(o,1.84,.16,1.62,0,.94,1.42,t,.06);for(const d of[-.42,.42])Et(o,.06,.04,1.45,d,1.02,1.4,t,.06);Et(o,1.68,.52,2.72,0,1.16,-.58,t),Et(o,1.6,.08,2.66,0,1.42,-.62,t),Et(o,1.56,.48,.08,0,1.15,.78,n,-.58),Et(o,1.52,.4,.08,0,1.15,-1.96,n,.46);for(const d of[-1,1])Et(o,.05,.34,2.26,d*.85,1.17,-.62,n),Et(o,.07,.38,.09,d*.86,1.17,-.25,e),Et(o,.07,.38,.11,d*.86,1.17,-1.18,e),Et(o,.24,.11,.16,d*1.04,.98,.62,e),Et(o,.045,.045,2.15,d*.66,1.48,-.78,i);Et(o,1.54,.08,.36,0,1.43,-2.04,e,-.08),Et(o,1.18,.46,.12,0,.52,2.28,e);for(const d of[-1,1])Et(o,.36,.28,.12,d*.76,.45,2.26,e),Et(o,.32,.035,.06,d*.76,.45,2.31,i);const r=new xn(.058,.011,8,18);for(let d=0;d<4;d++){const h=new L(r,i);h.position.set((d-1.5)*.086,.58,2.355),o.add(h)}for(const d of[-1,1]){Et(o,.42,.1,.08,d*.74,.72,2.28,e),Et(o,.36,.038,.05,d*.74,.69,2.32,s);for(let h=0;h<3;h++)Et(o,.06,.038,.05,d*(.62+h*.1),.74,2.32,s)}Et(o,1.82,.065,.06,0,.82,-2.31,a);for(const d of[-1,1])Et(o,.26,.12,.07,d*.72,.83,-2.31,a);const l=new wt(.11,.11,.22,14);for(const d of[-1,1]){const h=new L(l,i);h.rotation.x=Math.PI/2,h.scale.set(1.38,1,.82),h.position.set(d*.58,.29,-2.35),o.add(h);const u=new L(new wt(.088,.088,.24,12),e);u.rotation.x=Math.PI/2,u.scale.set(1.32,1,.78),u.position.set(d*.58,.29,-2.36),o.add(u)}const c=Qo(o,.96,1.44,-1.46,.39,.3,14228516,14015718);return{group:o,...c,brakeMat:a}}function Yx(){const o=new Rt,t=fn(14228516,.2,.48),e=cl(1119001),i=ta(),n=ia(),s=na(),a=ea();Et(o,1.98,.14,4.46,0,.24,0,e),Et(o,1.94,.44,4.42,0,.52,-.02,t),Et(o,1.72,.22,1.5,0,.7,1.38,t,.16);for(const l of[-1,1])Et(o,.24,.42,1.15,l*.92,.58,1.36,t),Et(o,.3,.48,1.36,l*.92,.62,-1.32,t);Et(o,1.56,.46,1.88,0,1,-.18,t),Et(o,1.48,.12,1.38,0,1.24,-.1,t),Et(o,1.48,.38,.08,0,.98,.78,i,-.68),Et(o,1.44,.1,1.18,0,.98,-1.24,i,.36);for(const l of[-1,1])Et(o,.05,.3,1.48,l*.79,1.01,-.14,i),Et(o,.22,.1,.14,l*.95,.88,.55,t);for(const l of[-.36,.36])Et(o,.06,.42,.22,l,.96,-1.86,e,-.2);Et(o,1.92,.06,.36,0,1.16,-2.02,e,-.12);for(const l of[-.96,.96])Et(o,.04,.24,.42,l,1.14,-2.02,e);Et(o,1.52,.22,.1,0,.34,2.18,e);for(const l of[-1,1]){const c=new L(new wt(.16,.18,.16,16),n);c.rotation.x=Math.PI/2-.36,c.position.set(l*.72,.72,2.02),o.add(c)}Et(o,1.76,.065,.06,0,.74,-2.23,s);for(const l of[-.14,.14]){const c=new L(new wt(.065,.065,.18,12),a);c.rotation.x=Math.PI/2,c.position.set(l,.3,-2.26),o.add(c)}const r=Qo(o,.95,1.38,-1.36,.38,.3,16106496,2501430);return{group:o,...r,brakeMat:s}}function Kx(){const o=new Rt,t=fn(14685718,.18,.45),e=fn(16054009,.2,.2),i=fn(1057098,.22,.4),n=cl(1053464),s=ta(),a=ia(),r=na(),l=ea();Et(o,2.04,.12,4.5,0,.22,0,n),Et(o,2,.38,4.44,0,.46,-.02,t),Et(o,1.88,.18,1.48,0,.61,1.44,t,.14),Et(o,.26,.015,4.42,0,.67,0,e),Et(o,.1,.018,4.42,0,.67,0,i),Et(o,1.56,.38,1.46,0,.9,.08,t),Et(o,.26,.02,1.44,0,1.1,.08,e),Et(o,1.5,.36,.08,0,.88,.88,s,-.82),Et(o,.72,.14,1,0,.74,-1.24,fn(12062222,.3,.6)),Et(o,1.18,.06,1.16,0,.84,-1.24,s,.1);for(const d of[-1,1])Et(o,.2,.3,.88,d*.95,.62,-.92,n),Et(o,.24,.12,.6,d*.94,.68,-.95,t),Et(o,.05,.26,1.24,d*.79,.92,.1,s);Et(o,1.92,.12,.24,0,.76,-2.18,t,-.18);for(const d of[-1,1]){Et(o,.14,.06,.56,d*.78,.62,1.96,a,.2,d*-.12);const h=new L(new wt(.11,.11,.08,16),r);h.rotation.x=Math.PI/2,h.position.set(d*.68,.72,-2.23),o.add(h);const u=new L(new wt(.068,.068,.18,12),l);u.rotation.x=Math.PI/2,u.position.set(d*.36,.32,-2.28),o.add(u)}Et(o,1.72,.18,.22,0,.26,-2.2,n);const c=Qo(o,.97,1.4,-1.38,.37,.3,15251761,13358561);return{group:o,...c,brakeMat:r}}function Zx(){const o=new Rt,t=fn(942808,.18,.65),e=fn(1250847,.18,.72),i=ea(),n=ta(),s=ia(),a=na();Et(o,2.1,.14,4.58,0,.24,0,e),Et(o,2.08,.44,2.38,0,.52,1.08,t),Et(o,2.12,.48,2.3,0,.54,-1.16,e),Et(o,1.62,.4,1.72,0,.92,.02,t),Et(o,1.56,.36,.08,0,.91,.92,n,-.78),Et(o,1.5,.1,1.15,0,.88,-1.12,e,.24);for(const c of[-1,1]){const d=new L(new xn(.46,.036,8,20,Math.PI*1.12),i);d.rotation.y=Math.PI/2,d.rotation.z=-Math.PI*.56,d.position.set(c*1.06,.68,-.05),o.add(d),Et(o,.05,.28,1.32,c*.83,.93,.02,n)}const r=new L(new xn(.28,.04,8,20,Math.PI*1.35),i);r.rotation.z=Math.PI*.82,r.position.set(0,.42,2.28),o.add(r),Et(o,.52,.4,.06,0,.41,2.24,e);for(const c of[-1,1])for(let d=0;d<4;d++)Et(o,.055,.055,.06,c*(.58+d*.085),.64,2.25,s);Et(o,1.94,.045,.06,0,.72,-2.31,a);for(const c of[-.52,.52])Et(o,.06,.24,.2,c,.88,-2.02,e);Et(o,1.88,.055,.36,0,1.02,-2.08,e,-.1);for(const c of[-.26,-.09,.09,.26]){const d=new L(new wt(.052,.052,.16,10),i);d.rotation.x=Math.PI/2,d.position.set(c,.32,-2.34),o.add(d)}const l=Qo(o,1,1.42,-1.42,.39,.32,3051775,14870768);return{group:o,...l,brakeMat:a}}function $x(o){switch(o){case"audi_rs6":return qx();case"porsche_911":return Yx();case"ferrari_488":return Kx();case"bugatti_chiron":return Zx()}}const Oc="./models/taxi.glb",jx=4.65,Jx=2.25,Qx=0;function tv(){const o=document.createElement("canvas");o.width=256,o.height=32;const t=o.getContext("2d"),e=16;for(let n=0;n<o.width;n+=e)for(let s=0;s<o.height;s+=e){const a=(n/e+s/e)%2===0;t.fillStyle=a?"#111216":"#f2c144",t.fillRect(n,s,e,e)}const i=new ri(o);return i.colorSpace=_e,i.wrapS=je,i.wrapT=je,i}function ev(){const o=document.createElement("canvas");o.width=256,o.height=96;const t=o.getContext("2d");t.fillStyle="#ffcb57",t.fillRect(0,0,o.width,o.height),t.strokeStyle="#18181b",t.lineWidth=8,t.strokeRect(4,4,o.width-8,o.height-8),t.fillStyle="#141418",t.font='bold 60px "Consolas", "Arial", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI",o.width/2,o.height/2+2);const e=new ri(o);return e.colorSpace=_e,e}class iv{root=new Rt;bodyPivot=new Rt;proceduralBodyGroup=new Rt;proceduralWheelsGroup=new Rt;glbWrapper=new Rt;frontLeftPivot=new Rt;frontRightPivot=new Rt;wheelSpinMeshes=[];roofSignMat;roofBeaconLight;brakeLightMat;tailGlowLight;headlightCones=[];headSpotLights=[];rearBrakeLenses=[];rearBrakeHalos=[];heading=0;vx=0;vz=0;forwardSpeed=0;lateralSpeed=0;driftIntensity=0;boostCharge=.55;isBoosting=!1;vehicleId="taxi";gear=1;rpm=.2;customCarVisuals=new Map;glbLoaded=!1;prevGear=1;boostTimer=0;driftAccum=0;wasHandbraking=!1;exhaustFlames=[];steerVisual=0;rollVisual=0;pitchVisual=0;idleTime=0;occupied=!1;wheelRadius=.42;rearLeftLocal=new I(.95,.08,-1.42);rearRightLocal=new I(-.95,.08,-1.42);rearLeftWorld=new I;rearRightWorld=new I;constructor(){this.root.add(this.bodyPivot),this.bodyPivot.add(this.proceduralBodyGroup),this.bodyPivot.add(this.glbWrapper),this.root.add(this.proceduralWheelsGroup);const t=new nt({color:15906077,emissive:new tt(3810816),emissiveIntensity:.35,roughness:.34,metalness:.38}),e=new nt({color:12748046,emissive:new tt(2627584),emissiveIntensity:.25,roughness:.42,metalness:.34}),i=new nt({color:13358561,roughness:.2,metalness:.88}),n=new nt({color:988970,roughness:.12,metalness:.82}),s=new nt({color:1382172,roughness:.88,metalness:.06}),a=new nt({color:14210508,roughness:.65,metalness:.05}),r=new nt({color:1184794,roughness:.75,metalness:.3}),l=new L(new et(1.92,.32,4.45),r);l.position.set(0,.42,0),l.castShadow=!0,l.receiveShadow=!0,this.proceduralBodyGroup.add(l);const c=new L(new et(1.88,.56,4.32),t);c.position.set(0,.82,0),c.castShadow=!0,c.receiveShadow=!0,this.proceduralBodyGroup.add(c);const d=new L(new et(1.42,.34,1.52),t);d.position.set(0,1.18,1.24),d.rotation.x=.05,d.castShadow=!0,this.proceduralBodyGroup.add(d);const h=new L(new et(1.62,.28,1.05),t);h.position.set(0,1.13,-1.55),h.rotation.x=-.1,h.castShadow=!0,this.proceduralBodyGroup.add(h);const u=new L(new et(1.68,.68,2.02),t);u.position.set(0,1.44,-.12),u.castShadow=!0,u.receiveShadow=!0,this.proceduralBodyGroup.add(u);const p=new L(new et(1.56,.14,1.88),e);p.position.set(0,1.82,-.12),p.castShadow=!0,this.proceduralBodyGroup.add(p);const g=new L(new et(1.52,.46,.08),n);g.position.set(0,1.46,.88),g.rotation.x=-.18,this.proceduralBodyGroup.add(g);const x=new L(new et(1.46,.42,.08),n);x.position.set(0,1.46,-1.12),x.rotation.x=.22,this.proceduralBodyGroup.add(x);const m=new et(.06,.42,1.56),f=new L(m,n);f.position.set(.84,1.47,-.12),this.proceduralBodyGroup.add(f);const M=new L(m,n);M.position.set(-.84,1.47,-.12),this.proceduralBodyGroup.add(M);const v=tv(),y=new nt({map:v,roughness:.45,metalness:.15}),R=new et(.03,.18,2.35),b=new L(R,y);b.position.set(.955,.88,-.05),this.proceduralBodyGroup.add(b);const w=new L(R,y);w.position.set(-.955,.88,-.05),this.proceduralBodyGroup.add(w);const A=new et(.38,.42,1.15),T=[[.92,1.38],[-.92,1.38],[.92,-1.42],[-.92,-1.42]];for(const[K,st]of T){const ft=new L(A,e);ft.position.set(K,.62,st),ft.castShadow=!0,this.proceduralBodyGroup.add(ft)}const _=new et(.24,.08,1.68),C=new L(_,r);C.position.set(.98,.34,-.02),this.proceduralBodyGroup.add(C);const N=new L(_,r);N.position.set(-.98,.34,-.02),this.proceduralBodyGroup.add(N);const B=new L(new et(.98,.56,.12),i);B.position.set(0,.88,2.15),this.proceduralBodyGroup.add(B);const F=new L(new et(2.14,.18,.24),i);F.position.set(0,.48,2.28),this.proceduralBodyGroup.add(F);const k=new L(new et(2.12,.18,.24),i);k.position.set(0,.48,-2.28),this.proceduralBodyGroup.add(k);const X=ev();this.roofSignMat=new nt({map:X,emissive:new tt(16758835),emissiveMap:X,emissiveIntensity:2,roughness:.25});const $=new L(new et(.76,.08,.34),r);$.position.set(0,1.91,.2),this.proceduralBodyGroup.add($);const H=new L(new et(.68,.24,.26),this.roofSignMat);H.position.set(0,2.06,.2),this.proceduralBodyGroup.add(H),this.roofBeaconLight=new Mi(16760388,.72,2.1,2),this.roofBeaconLight.position.set(0,2.22,.2),this.bodyPivot.add(this.roofBeaconLight);const lt=new nt({color:16775393,emissive:new tt(16772016),emissiveIntensity:3.1,roughness:.1}),mt=new wt(.18,.18,.22,10),St=new fs(.15,10),Xt=new gn(2.15,13.5,20,1,!0),Zt=new Pe({uniforms:{uColor:{value:new tt(16772290)},uOpacity:{value:.17}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        void main() {
          // Tip is at vUv.y = 1.0 (at headlight), wide end fades out at vUv.y = 0.0
          float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 2.4);
          float lengthFade = smoothstep(0.0, 0.6, vUv.y) * smoothstep(1.0, 0.9, vUv.y);
          float alpha = clamp(fresnel * lengthFade * uOpacity, 0.0, 1.0);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,transparent:!0,blending:ve,depthWrite:!1,side:Me});for(const K of[-1,1]){const st=K*.66,ft=new L(mt,i);ft.rotation.x=Math.PI/2,ft.position.set(st,.86,2.1),this.proceduralBodyGroup.add(ft);const te=new L(St,lt);te.position.set(st,.86,2.22),this.bodyPivot.add(te);const Ct=new Dh(16773324,30,56,.52,.86,1.55);Ct.position.set(st,.92,2.18),Ct.castShadow=!1;const P=new de;P.position.set(st*.65,-.35,19),this.bodyPivot.add(P),Ct.target=P,this.bodyPivot.add(Ct);const S=new L(Xt,Zt);S.rotation.x=-Math.PI/2+.05,S.position.set(st,.56,8.95),this.bodyPivot.add(S),this.headlightCones.push(S),this.headSpotLights.push({light:Ct,target:P,lens:te,cone:S,side:K})}this.brakeLightMat=new nt({color:16722742,emissive:new tt(16717862),emissiveIntensity:1.65,roughness:.16});const q=document.createElement("canvas");q.width=64,q.height=64;const rt=q.getContext("2d"),at=rt.createRadialGradient(32,32,2,32,32,32);at.addColorStop(0,"rgba(255, 70, 80, 0.95)"),at.addColorStop(.35,"rgba(255, 24, 38, 0.45)"),at.addColorStop(1,"rgba(255, 16, 28, 0)"),rt.fillStyle=at,rt.fillRect(0,0,64,64);const dt=new ri(q);dt.colorSpace=_e;const Pt=new et(.26,.085,.04);for(const K of[-1,1]){const st=new L(Pt,this.brakeLightMat);st.position.set(K*.68,.78,-2.18),this.bodyPivot.add(st),this.rearBrakeLenses.push({mesh:st,side:K});const ft=new Sh(new Jr({map:dt,transparent:!0,opacity:.55,blending:ve,depthWrite:!1}));ft.position.set(K*.68,.78,-2.23),ft.scale.set(.68,.42,1),this.bodyPivot.add(ft),this.rearBrakeHalos.push({sprite:ft,side:K})}this.tailGlowLight=new Mi(16720434,1.35,6.8,2),this.tailGlowLight.position.set(0,.36,-3.15),this.bodyPivot.add(this.tailGlowLight);const Bt=new gn(.18,1.35,10,1,!0),Vt=new Ht({color:3532543,transparent:!0,opacity:.9,blending:ve,depthWrite:!1,side:Me});for(const K of[-.52,.52]){const st=new L(Bt,Vt);st.rotation.x=Math.PI/2,st.position.set(K,.34,-2.85),st.visible=!1,this.bodyPivot.add(st),this.exhaustFlames.push(st)}const ge=()=>{const K=new Rt,st=new L(new wt(this.wheelRadius,this.wheelRadius,.28,16),s);st.rotation.z=Math.PI/2,st.castShadow=!0,K.add(st);const ft=new L(new wt(.3,.3,.29,14),a);ft.rotation.z=Math.PI/2,K.add(ft);const te=new L(new wt(.16,.16,.31,10),i);return te.rotation.z=Math.PI/2,K.add(te),K},ne=ge();this.frontLeftPivot.position.set(.95,this.wheelRadius,1.38),this.frontLeftPivot.add(ne),this.proceduralWheelsGroup.add(this.frontLeftPivot),this.wheelSpinMeshes.push(ne);const we=ge();this.frontRightPivot.position.set(-.95,this.wheelRadius,1.38),this.frontRightPivot.add(we),this.proceduralWheelsGroup.add(this.frontRightPivot),this.wheelSpinMeshes.push(we);const D=ge();D.position.set(.95,this.wheelRadius,-1.42),this.proceduralWheelsGroup.add(D),this.wheelSpinMeshes.push(D);const Ne=ge();Ne.position.set(-.95,this.wheelRadius,-1.42),this.proceduralWheelsGroup.add(Ne),this.wheelSpinMeshes.push(Ne),this.loadTaxiModel(Oc)}loadTaxiModel(t){new dx().load(t,i=>{const n=i.scene,a=new pi().setFromObject(n).getSize(new I);a.x>a.z&&(n.rotation.y+=Math.PI/2),n.rotation.y+=Qx,n.updateMatrixWorld(!0);const l=new pi().setFromObject(n).getSize(new I),c=jx/Math.max(.001,l.z),d=Jx/Math.max(.001,l.x),h=Math.min(c,d);n.scale.setScalar(h),n.updateMatrixWorld(!0);const u=new pi().setFromObject(n),p=u.getCenter(new I);n.position.set(-p.x,-u.min.y,-p.z),n.updateMatrixWorld(!0);const g=new tt(2037510),x=new tt(1,.85,.48);n.traverse(_=>{if(!(_ instanceof L))return;_.castShadow=!0,_.receiveShadow=!0;const C=N=>{if(N instanceof nt){const B=N.emissive.r+N.emissive.g+N.emissive.b>.01||!!N.emissiveMap,F=N.color.clone();F.r>.45&&F.g>.35&&F.multiply(x);const k=new Xe({color:F,map:N.map,normalMap:N.normalMap,roughnessMap:N.roughnessMap,metalnessMap:N.metalnessMap,emissive:B?N.emissive.clone():g.clone(),emissiveMap:N.emissiveMap,emissiveIntensity:B?N.emissiveIntensity:.03,roughness:Math.min(N.roughness,.52),metalness:Math.min(N.metalness,.38),clearcoat:.62,clearcoatRoughness:.28,envMapIntensity:.58,transparent:N.transparent,opacity:N.opacity});return N.dispose(),k}return N};Array.isArray(_.material)?_.material=_.material.map(C):_.material&&(_.material=C(_.material))}),this.glbWrapper.clear(),this.glbWrapper.add(n),this.glbWrapper.updateMatrixWorld(!0);const m=new pi().setFromObject(n),f=m.getSize(new I),M=m.min,v=m.max,y=f.x*.34,R=f.y*.42,b=v.z-.05;for(const _ of this.headSpotLights){const C=_.side*y;_.lens.position.set(C,R,b+.02),_.lens.scale.setScalar(.85),_.light.position.set(C,R+.04,b),_.target.position.set(C*.65,-.35,b+17),_.cone.position.set(C,R-.28,b+6.75)}const w=f.x*.34,A=f.y*.4,T=M.z-.02;for(const _ of this.rearBrakeLenses)_.mesh.position.set(_.side*w,A,T),_.mesh.scale.set(1.05,.95,.9);for(const _ of this.rearBrakeHalos)_.sprite.position.set(_.side*w,A,T-.07);this.tailGlowLight.position.set(0,f.y*.22,M.z-.82),this.roofBeaconLight.position.set(0,v.y+.22,f.z*.04),this.rearLeftLocal.set(f.x*.44,.08,M.z+f.z*.22),this.rearRightLocal.set(-f.x*.44,.08,M.z+f.z*.22),this.glbLoaded=!0,this.vehicleId==="taxi"?(this.proceduralBodyGroup.visible=!1,this.proceduralWheelsGroup.visible=!1,this.glbWrapper.visible=!0):this.glbWrapper.visible=!1},void 0,i=>{console.warn(`Could not load ${Oc}, keeping procedural taxi fallback.`,i)})}setOccupied(t){this.occupied=t,this.roofSignMat.emissiveIntensity=t?.22:2.1,this.roofBeaconLight.intensity=t||this.vehicleId!=="taxi"?0:.72}getVehicleSpec(){return qa(this.vehicleId)}setVehicle(t){this.vehicleId=t;const e=qa(t),i=t==="taxi";if(i){this.glbWrapper.visible=this.glbLoaded,this.proceduralBodyGroup.visible=!this.glbLoaded,this.proceduralWheelsGroup.visible=!this.glbLoaded,this.roofBeaconLight.intensity=this.occupied?0:.72;for(const[,n]of this.customCarVisuals)n.group.visible=!1}else{if(this.glbWrapper.visible=!1,this.proceduralBodyGroup.visible=!1,this.proceduralWheelsGroup.visible=!1,this.roofBeaconLight.intensity=0,!this.customCarVisuals.has(t)){const n=$x(t);this.customCarVisuals.set(t,n),this.bodyPivot.add(n.group)}for(const[n,s]of this.customCarVisuals)s.group.visible=n===t}for(const n of this.headSpotLights)n.lens.visible=i,n.lens.position.set(n.side*e.headlightX,e.headlightY,e.headlightZ),n.light.position.set(n.side*e.headlightX,e.headlightY+.06,e.headlightZ),n.cone.position.set(n.side*e.headlightX,e.headlightY-.3,e.headlightZ+6.7);for(const n of this.rearBrakeLenses)n.mesh.visible=i,n.mesh.position.set(n.side*e.taillightX,e.taillightY,e.taillightZ);for(const n of this.rearBrakeHalos)n.sprite.position.set(n.side*e.taillightX,e.taillightY,e.taillightZ-.06);this.tailGlowLight.position.set(0,e.taillightY-.32,e.taillightZ-.9);for(let n=0;n<this.exhaustFlames.length;n++){const s=n===0?-1:1;this.exhaustFlames[n].position.set(s*e.exhaustX,e.exhaustY,e.exhaustZ-.55)}return this.rearLeftLocal.set(e.wheelHalfWidth,.08,e.rearWheelZ),this.rearRightLocal.set(-e.wheelHalfWidth,.08,e.rearWheelZ),e}cycleVehicle(){const t=Yi.findIndex(i=>i.id===this.vehicleId),e=Yi[(t+1)%Yi.length];return this.setVehicle(e.id)}isOccupied(){return this.occupied}reset(t=0,e=0,i=0){this.root.position.set(t,0,e),this.heading=i,this.root.rotation.y=i,this.vx=0,this.vz=0,this.forwardSpeed=0,this.lateralSpeed=0,this.driftIntensity=0,this.boostCharge=.55,this.isBoosting=!1,this.boostTimer=0,this.driftAccum=0,this.wasHandbraking=!1,this.gear=1,this.prevGear=1,this.rpm=.2;for(const n of this.exhaustFlames)n.visible=!1;this.steerVisual=0,this.rollVisual=0,this.pitchVisual=0,this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.y=0,this.setOccupied(!1)}getSpeedMs(){return Math.hypot(this.vx,this.vz)}getSpeedKmh(){return this.getSpeedMs()*3.6}update(t,e,i){this.idleTime+=t;const n=qa(this.vehicleId),s=Math.sin(this.heading),a=Math.cos(this.heading);let r=this.vx*s+this.vz*a,l=this.vx*a-this.vz*s;const c=Math.hypot(this.vx,this.vz);let d=!1,h=0;e.handbrake&&Math.abs(r)>6.5&&(this.driftAccum+=t,this.boostCharge=Math.min(1,this.boostCharge+t*.46)),!e.handbrake&&this.wasHandbraking&&(this.driftAccum>.35&&(h=Math.min(450,Math.round(this.driftAccum*190)),e.throttle>0&&this.boostCharge>=.22&&(this.boostTimer=Math.max(this.boostTimer,.7),this.boostCharge=Math.max(0,this.boostCharge-.22),d=!0)),this.driftAccum=0),this.wasHandbraking=e.handbrake,e.boost&&this.boostCharge>.08&&!e.handbrake&&(!this.isBoosting&&this.boostCharge>=.18&&(d=!0),this.boostTimer=Math.max(this.boostTimer,.14),this.boostCharge=Math.max(0,this.boostCharge-t*.42)),this.boostTimer>0?(this.boostTimer=Math.max(0,this.boostTimer-t),this.isBoosting=!0):this.isBoosting=!1;const u=1-Math.exp(-10.5*t);this.steerVisual+=(e.steer-this.steerVisual)*u;const p=Math.abs(r),g=Math.min(1,p/5)*(r>=-.2?1:-1),x=1/(1+c*n.highSpeedSteerDamp),m=(e.handbrake?n.steerRate*1.32:n.steerRate)*this.steerVisual*g*x;this.heading+=m*t;const f=Math.sin(this.heading),M=Math.cos(this.heading);r=this.vx*f+this.vz*M,l=this.vx*M-this.vz*f;const v=this.isBoosting?n.boostMaxForward:n.maxForward,y=-14,R=Math.min(1,Math.max(0,r/Math.max(1,n.maxForward))),b=1-.34*R*R;let w=0;if(this.isBoosting)w=n.boostAccel;else if(e.throttle>0)w=r<-.5?n.brakeForce*1.2:n.accel*b*e.throttle;else if(e.brake>0)r>.6?w=-n.brakeForce*e.brake:w=-16*e.brake;else{const at=Math.exp(-.95*t);r*=at,Math.abs(r)<.08&&(r=0)}if(e.handbrake){const at=5.2*t;r>0?r=Math.max(0,r-at):r<0&&(r=Math.min(0,r+at))}r=Math.max(y,Math.min(v,r+w*t));const A=e.handbrake?n.driftGrip:n.grip;l*=Math.exp(-A*t),e.handbrake&&p>6.5&&Math.abs(this.steerVisual)>.08&&(l-=this.steerVisual*n.driftAssist*t),l=Math.max(-19,Math.min(19,l)),this.vx=f*r+M*l,this.vz=M*r-f*l,this.root.position.x+=this.vx*t,this.root.position.z+=this.vz*t;const T=this.resolveCollisions(i);this.forwardSpeed=this.vx*f+this.vz*M,this.lateralSpeed=this.vx*M-this.vz*f;const _=Math.min(1,Math.max(0,Math.abs(this.forwardSpeed)/n.maxForward));if(this.forwardSpeed<-.5)this.gear=1,this.rpm=.25+Math.min(.6,Math.abs(this.forwardSpeed)/14*.6);else{const at=Math.min(6,Math.max(1,Math.floor(_*5.8)+1));this.gear=at;const dt=(at-1)/5.8,Pt=Math.min(1,Math.max(0,(_-dt)*5.8)),Bt=Math.min(1,.22+Pt*.72+(this.isBoosting?.14:0));this.rpm+=(Bt-this.rpm)*(1-Math.exp(-10*t))}this.prevGear=this.gear,this.prevGear;const C=Math.abs(this.lateralSpeed),N=Math.min(1,Math.hypot(this.vx,this.vz)/14),B=(e.handbrake&&N>.3?.52:0)+Math.min(1,C/7.2);this.driftIntensity=Math.min(1,B*N),this.root.rotation.y=this.heading;const F=this.forwardSpeed*t/this.wheelRadius,k=this.vehicleId==="taxi"?void 0:this.customCarVisuals.get(this.vehicleId);if(k){for(const at of k.wheelSpinMeshes)at.rotation.x+=F;k.frontLeftPivot.rotation.y=this.steerVisual*.44,k.frontRightPivot.rotation.y=this.steerVisual*.44}else{for(const at of this.wheelSpinMeshes)at.rotation.x+=F;this.frontLeftPivot.rotation.y=this.steerVisual*.46,this.frontRightPivot.rotation.y=this.steerVisual*.46}const X=Math.min(1,Math.abs(this.forwardSpeed)/15),$=(this.steerVisual*X*.125+this.lateralSpeed/16*.065)*n.bodyRollScale,H=e.brake>0&&this.forwardSpeed>.5||e.handbrake&&this.forwardSpeed>1.5,lt=(this.isBoosting?-.08:H?.075:e.throttle>0?-.045*e.throttle:0)*Math.max(.55,n.bodyRollScale),mt=1-Math.exp(-10.5*t);this.rollVisual+=($-this.rollVisual)*mt,this.pitchVisual+=(lt-this.pitchVisual)*mt;for(const at of this.exhaustFlames)if(at.visible=this.isBoosting,this.isBoosting){const dt=.8+Math.random()*.65;at.scale.set(.85+Math.random()*.3,dt,.85+Math.random()*.3),at.material.color.setHex(Math.random()>.35?3532543:16755234)}this.bodyPivot.rotation.z=this.rollVisual,this.bodyPivot.rotation.x=this.pitchVisual,this.bodyPivot.position.y=Math.sin(this.idleTime*22)*.006;const St=H?4.4:2.25;this.brakeLightMat.emissiveIntensity=St,k&&(k.brakeMat.emissiveIntensity=St),this.tailGlowLight.intensity=H?4.2:1.5;for(const at of this.rearBrakeHalos){const dt=at.sprite.material;dt.opacity=H?.92:.54;const Pt=H?.95:.68;at.sprite.scale.set(Pt,H?.54:.4,1)}const Xt=this.getForwardWallDistance(i,7.5),Zt=Math.min(1,Math.max(0,Xt/7.5)),q=9+Zt*21;for(const at of this.headSpotLights)at.light.intensity=q;const rt=.03+Zt*.075+Math.sin(this.idleTime*11)*.005;for(const at of this.headlightCones){const dt=at.material;dt.uniforms?.uOpacity&&(dt.uniforms.uOpacity.value=rt)}return this.rearLeftWorld.copy(this.rearLeftLocal).applyAxisAngle(de.DEFAULT_UP,this.heading).add(this.root.position),this.rearRightWorld.copy(this.rearRightLocal).applyAxisAngle(de.DEFAULT_UP,this.heading).add(this.root.position),{speedMs:Math.hypot(this.vx,this.vz),speedKmh:this.getSpeedKmh(),forwardSpeed:this.forwardSpeed,lateralSpeed:this.lateralSpeed,driftIntensity:this.driftIntensity,boostCharge:this.boostCharge,isBoosting:this.isBoosting,boostJustTriggered:d,driftCompletedPoints:h,gear:this.gear,rpm:this.rpm,rearLeftWorld:this.rearLeftWorld,rearRightWorld:this.rearRightWorld,collisions:T}}resolveCollisions(t){const e=[-1.15,0,1.15],i=1.12,n=[];let s=0,a=null;const r=Math.sin(this.heading),l=Math.cos(this.heading);for(let c=0;c<3;c++)for(const d of e){const h=this.root.position.x+r*d,u=this.root.position.z+l*d;for(const p of t){const g=Math.max(p.minX,Math.min(h,p.maxX)),x=Math.max(p.minZ,Math.min(u,p.maxZ)),m=h-g,f=u-x,M=m*m+f*f;if(M>=i*i)continue;let v=0,y=0,R=0;if(M>1e-6){const w=Math.sqrt(M);v=m/w,y=f/w,R=i-w}else{const w=h-p.minX,A=p.maxX-h,T=u-p.minZ,_=p.maxZ-u,C=Math.min(w,A,T,_);C===w?(v=-1,R=w+i):C===A?(v=1,R=A+i):C===T?(y=-1,R=T+i):(y=1,R=_+i)}this.root.position.x+=v*R,this.root.position.z+=y*R;const b=this.vx*v+this.vz*y;if(b<0){const w=-b,A=-y,T=v,_=this.vx*A+this.vz*T,C=w*.14,N=_*.88;this.vx=v*C+A*N,this.vz=y*C+T*N,c===0&&w>3.2&&w>s&&(s=w,a={impactSpeed:w,point:{x:g,z:x},normal:{x:v,z:y}})}}}return a&&n.push(a),n}getForwardWallDistance(t,e){const i=Math.sin(this.heading),n=Math.cos(this.heading),s=this.root.position.x+i*2.2,a=this.root.position.z+n*2.2,r=Math.abs(i)>1e-5?1/i:1e9,l=Math.abs(n)>1e-5?1/n:1e9;let c=e;for(const d of t){const h=(d.minX-s)*r,u=(d.maxX-s)*r,p=(d.minZ-a)*l,g=(d.maxZ-a)*l,x=Math.max(Math.min(h,u),Math.min(p,g)),m=Math.min(Math.max(h,u),Math.max(p,g));m>=0&&x<=m&&x<c&&(c=Math.max(0,x))}return c}getTaxiAABB(){const t=Math.abs(Math.sin(this.heading)),e=Math.abs(Math.cos(this.heading)),i=e*1.15+t*2.35,n=t*1.15+e*2.35;return{minX:this.root.position.x-i,maxX:this.root.position.x+i,minZ:this.root.position.z-n,maxZ:this.root.position.z+n,height:1.75}}}const An=[{passengerName:"Arthur Vance",subtitle:"Nervous Accountant",basePayout:40,parTimeSec:45,weirdnessGain:1,pickupSpotIdx:0,dropoffSpotIdx:4,lines:[`"Don't take Mercer. The streetlamps blinked out twice before I got in."`,'"Funny thing... I could swear the same guy walked past me on three corners."',`"Keep the change, pal. Tonight this city feels like it's holding its breath."`]},{passengerName:"Evelyn Cross",subtitle:"The Dame in Red",basePayout:55,parTimeSec:40,weirdnessGain:2,pickupSpotIdx:2,dropoffSpotIdx:1,lines:[`"Step on it. My husband thinks I'm dead, and the police agree with him."`,'"Look up through the windshield—did the clouds always hum like that?"',`"They're watching the cabbies, darling. Stay on five stars, or disappear."`]},{passengerName:"Mr. Grey",subtitle:"The Quiet Man",basePayout:75,parTimeSec:42,weirdnessGain:3,pickupSpotIdx:3,dropoffSpotIdx:0,lines:['"Your odometer reads zero, driver. Mine stopped at midnight ten years ago."',`"Notice the rain? It doesn't fall on the alleys behind the Velvet Lounge."`,'"Pull over here. Someone upstairs just moved your name to the red ledger."']}];function zc(o){return new Pe({uniforms:{uColor:{value:new tt(o)},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 1.85);
        float verticalFade = pow(max(1.0 - vUv.y, 0.001), 2.25);
        float pulse = 0.78 + 0.22 * sin(uTime * 3.4 + vUv.y * 6.0);
        float alpha = clamp(fresnel * verticalFade * pulse * 0.20, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function nv(){const o=new Rt,t=new nt({color:1448484,roughness:.65,metalness:.15}),e=new nt({color:2502208,emissive:new tt(2044746),emissiveIntensity:.55,roughness:.55}),i=new L(new wt(.24,.38,1.32,8),t);i.position.y=.66,i.castShadow=!0,o.add(i);const n=new L(new et(.68,.22,.32),e);n.position.y=1.24,o.add(n);const s=new L(new ze(.18,10,10),t);s.position.y=1.54,o.add(s);const a=new L(new wt(.32,.32,.04,12),e);a.position.y=1.66,o.add(a);const r=new L(new wt(.16,.2,.16,10),t);r.position.y=1.75,o.add(r);const l=new Rt;l.position.set(.36,1.28,0);const c=new L(new et(.12,.56,.12),t);return c.position.y=.24,l.add(c),o.add(l),{group:o,arm:l}}class sv{group=new Rt;spots;gameState;markerGroup=new Rt;beamMatPickup;beamMatDropoff;beamMesh;ringMesh;ringMat;innerRingMesh;innerRingMat;markerLight;passengerRig;fareIndex=0;phase="PICKUP";activeSpot;timerRemaining=45;rideElapsed=0;dialogueStep=0;hadHardCollisionOnRide=!1;tooFastInZone=!1;animTime=0;completeDelayTimer=-1;constructor(t,e){this.spots=t,this.gameState=e,this.activeSpot=t[0],this.beamMatPickup=zc(5104639),this.beamMatDropoff=zc(16763210),this.beamMesh=new L(new wt(.6,1.35,18,24,1,!0),this.beamMatPickup),this.beamMesh.position.y=9,this.markerGroup.add(this.beamMesh),this.ringMat=new Ht({color:5104639,transparent:!0,opacity:.58,side:Me,blending:ve,depthWrite:!1}),this.ringMesh=new L(new Ii(3.55,3.92,40),this.ringMat),this.ringMesh.rotation.x=-Math.PI/2,this.ringMesh.position.y=.08,this.markerGroup.add(this.ringMesh),this.innerRingMat=new Ht({color:5104639,transparent:!0,opacity:.28,side:Me,blending:ve,depthWrite:!1}),this.innerRingMesh=new L(new Ii(2.6,2.74,40),this.innerRingMat),this.innerRingMesh.rotation.x=-Math.PI/2,this.innerRingMesh.position.y=.085,this.markerGroup.add(this.innerRingMesh),this.markerLight=new Mi(5104639,11,18,1.8),this.markerLight.position.y=2.8,this.markerGroup.add(this.markerLight),this.group.add(this.markerGroup),this.passengerRig=nv(),this.group.add(this.passengerRig.group),this.reset()}setVisible(t){this.group.visible=t}reset(){this.fareIndex=0,this.phase="PICKUP",this.rideElapsed=0,this.dialogueStep=0,this.hadHardCollisionOnRide=!1,this.tooFastInZone=!1,this.completeDelayTimer=-1,this.markerGroup.visible=!0,this.placePickupTarget()}notifyCollision(t){this.phase==="DROPOFF"&&t>7&&(this.hadHardCollisionOnRide=!0)}getSnapshot(t){const e=An[Math.min(this.fareIndex,An.length-1)],i=Math.hypot(t.x-this.activeSpot.x,t.z-this.activeSpot.z);return{phase:this.phase,fareIndex:this.fareIndex,totalFares:An.length,targetX:this.activeSpot.x,targetZ:this.activeSpot.z,targetLabel:this.activeSpot.label,passengerName:e.passengerName,distance:i,timerRemaining:this.timerRemaining,tooFastInZone:this.tooFastInZone}}update(t,e,i,n){this.animTime+=t,this.beamMatPickup.uniforms.uTime.value=this.animTime,this.beamMatDropoff.uniforms.uTime.value=this.animTime;const s=Math.sin(this.animTime*3.2),a=.96+s*.05;this.ringMesh.scale.set(a,a,1),this.ringMat.opacity=.46+s*.14;const r=Math.sin(this.animTime*3.2+1.1),l=.93+r*.07;if(this.innerRingMesh.scale.set(l,l,1),this.innerRingMat.opacity=.22+r*.1,this.passengerRig.group.visible&&(this.passengerRig.arm.rotation.z=-.35+Math.sin(this.animTime*5.2)*.48,this.passengerRig.group.lookAt(e.x,this.passengerRig.group.position.y,e.z)),this.phase==="COMPLETE"){this.completeDelayTimer>0&&(this.completeDelayTimer-=t,this.completeDelayTimer<=0&&this.gameState.advanceNextAct());return}const c=An[this.fareIndex],h=Math.hypot(e.x-this.activeSpot.x,e.z-this.activeSpot.z)<=5.4,u=i<11.5;if(this.tooFastInZone=h&&!u,this.phase==="PICKUP"){h&&u&&(this.phase="DROPOFF",this.rideElapsed=0,this.dialogueStep=0,this.hadHardCollisionOnRide=!1,this.timerRemaining=c.parTimeSec,this.tooFastInZone=!1,this.passengerRig.group.visible=!1,n(!0),this.placeDropoffTarget(),this.gameState.events.emit("fare:pickup",{fareIndex:this.fareIndex,passengerName:c.passengerName,destinationName:this.activeSpot.label}),this.gameState.events.emit("hud:toast",{text:`${c.passengerName} aboard — head to ${this.activeSpot.label}`,tone:"gold"}));return}this.rideElapsed+=t,this.timerRemaining=Math.max(0,this.timerRemaining-t);const p=[.45,6.2,12.2];if(this.dialogueStep<3&&this.rideElapsed>=p[this.dialogueStep]&&(this.gameState.events.emit("fare:dialogue",{speaker:`${c.passengerName} · ${c.subtitle}`,line:c.lines[this.dialogueStep],lineIndex:this.dialogueStep}),this.dialogueStep++),h&&u){this.dialogueStep<3&&this.gameState.events.emit("fare:dialogue",{speaker:`${c.passengerName} · ${c.subtitle}`,line:c.lines[2],lineIndex:2});const g=this.timerRemaining>0?Math.round(this.timerRemaining/c.parTimeSec*30):0,x=c.basePayout+g,m=this.hadHardCollisionOnRide?.1:.3;this.gameState.addCash(x);const f=this.gameState.adjustRating(m);this.gameState.faresCompleted=this.fareIndex+1,this.gameState.incrementWeirdness(c.weirdnessGain),n(!1),this.gameState.events.emit("fare:dropoff",{fareIndex:this.fareIndex,payout:c.basePayout,bonus:g,ratingDelta:f,weirdness:this.gameState.weirdness}),this.fareIndex++,this.fareIndex>=An.length?(this.phase="COMPLETE",this.markerGroup.visible=!1,this.completeDelayTimer=.75,this.gameState.events.emit("hud:toast",{text:`Shift complete · +$${x} · Something is coming...`,tone:"gold"})):(this.phase="PICKUP",this.placePickupTarget(),this.gameState.events.emit("hud:toast",{text:`Fare complete · +$${x} (${g>0?`+$${g} fast bonus`:"on time"})`,tone:"gold"}))}}placePickupTarget(){const t=An[this.fareIndex];this.activeSpot=this.spots[t.pickupSpotIdx%this.spots.length],this.markerGroup.position.set(this.activeSpot.x,0,this.activeSpot.z),this.beamMesh.material=this.beamMatPickup,this.ringMat.color.setHex(5104639),this.innerRingMat.color.setHex(5104639),this.markerLight.color.setHex(5104639),this.passengerRig.group.position.set(this.activeSpot.sidewalkX,.3,this.activeSpot.sidewalkZ),this.passengerRig.group.visible=!0}placeDropoffTarget(){const t=An[this.fareIndex];this.activeSpot=this.spots[t.dropoffSpotIdx%this.spots.length],this.markerGroup.position.set(this.activeSpot.x,0,this.activeSpot.z),this.beamMesh.material=this.beamMatDropoff,this.ringMat.color.setHex(16763210),this.innerRingMat.color.setHex(16763210),this.markerLight.color.setHex(16763210)}}const Ya=[{kind:"synth",title:"94.5 NIGHT PHONK FM",subtitle:"Built-in Drift Synth · 128 BPM",bpm:128,bassNotes:[41.2,41.2,49,41.2,36.7,36.7,43.65,38.89],leadNotes:[329.63,392,329.63,493.88,293.66,329.63,392,261.63],style:"phonk"},{kind:"synth",title:"101.8 MIDNIGHT HOUSE FM",subtitle:"Built-in Deep Club Groove · 122 BPM",bpm:122,bassNotes:[55,55,65.41,73.42,49,49,65.41,58.27],leadNotes:[220,261.63,329.63,392,246.94,293.66,329.63,392],style:"house"},{kind:"synth",title:"88.2 NOIR LOUNGE FM",subtitle:"Built-in Rainy Midnight R&B · 94 BPM",bpm:94,bassNotes:[43.65,43.65,49,55,38.89,38.89,43.65,49],leadNotes:[261.63,311.13,392,466.16,233.08,293.66,349.23,415.3],style:"lounge"}];function Bc(o){const t=o.trim();if(!t)return null;if(/^[A-Za-z0-9_-]{11}$/.test(t))return{videoId:t};if(/^(PL|OLAK5uy_|RD|UU|FL)[A-Za-z0-9_-]{8,}$/.test(t))return{listId:t};try{const e=new URL(t.startsWith("http")?t:`https://${t}`),i=e.hostname.replace(/^www\.|^m\.|^music\./,""),n=e.searchParams.get("list")||void 0;if(i==="youtu.be"){const s=e.pathname.replace(/^\//,"").split("/")[0];return/^[A-Za-z0-9_-]{11}$/.test(s)?n?{videoId:s,listId:n}:{videoId:s}:n?{listId:n}:null}if(i==="youtube.com"||i==="youtube-nocookie.com"){const s=e.searchParams.get("v");if(s&&/^[A-Za-z0-9_-]{11}$/.test(s))return n?{videoId:s,listId:n}:{videoId:s};const a=e.pathname.match(/^\/(shorts|embed|live)\/([A-Za-z0-9_-]{11})/);if(a)return n?{videoId:a[2],listId:n}:{videoId:a[2]};if(n&&/^[A-Za-z0-9_-]{8,}$/.test(n))return{listId:n}}}catch{return null}return null}class ov{fmEntries=[...Ya];localEntries=[];ytEntries=[];mode="fm";fmIndex=0;localIndex=0;ytIndex=0;playing=!1;muted=!1;volume=.52;initialized=!1;statusMessage="";audioEl;ctx=null;busGain=null;stepTimer=null;step=0;ytContainer=null;ytPlayer=null;ytReady=!1;ytApiPromise=null;ytConsecutiveErrors=0;listeners=new Set;noticeListeners=new Set;constructor(){this.audioEl=new Audio,this.audioEl.preload="auto",this.audioEl.volume=this.volume,this.audioEl.addEventListener("ended",()=>{this.playing&&this.mode==="local"&&this.next()}),this.audioEl.addEventListener("error",()=>{this.mode==="local"&&this.localEntries.length>0&&(this.emitNotice("Local audio failed — switching to FM","warn"),this.setMode("fm"))})}onChange(t){return this.listeners.add(t),t(this.getState()),()=>this.listeners.delete(t)}onNotice(t){return this.noticeListeners.add(t),()=>this.noticeListeners.delete(t)}emitNotice(t,e="info"){this.statusMessage=t;for(const i of this.noticeListeners)i(t,e)}emit(){const t=this.getState();for(const e of this.listeners)e(t)}mountYouTubeContainer(t){this.ytContainer=t}async init(){if(!this.initialized){this.initialized=!0;try{const t=await fetch("./music/playlist.json");if(!t.ok)return;const e=await t.json();if(!Array.isArray(e))return;let i=0,n=0;for(const s of e){const a=s.file?.trim();if(a){const l=`./music/${encodeURIComponent(a).replace(/%2F/g,"/")}`;try{(await fetch(l,{method:"HEAD"})).ok&&(this.localEntries.push({kind:"audio",title:s.title||a,subtitle:s.artist?`${s.artist} · Local Track`:"Local Playlist",url:l}),i++)}catch{}}const r=s.youtubeId?.trim();if(r){const l=Bc(r);l&&(this.ytEntries.push({kind:"youtube",title:s.title||"YouTube Track",subtitle:s.artist?`${s.artist} · YouTube`:"YouTube Stream",videoId:l.videoId,listId:l.listId}),n++)}}(i>0||n>0)&&(n>0&&this.mode==="yt"&&this.playing&&this.startCurrentEntry(),this.emit())}catch{}}}addLocalFiles(t){const e=Array.from(t).filter(n=>n.type.startsWith("audio/")?!0:/\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(n.name));if(e.length===0)return 0;const i=this.localEntries.length;for(const n of e){const s=n.name.replace(/\.[^/.]+$/,"").replace(/[_]+/g," ");this.localEntries.push({kind:"audio",title:s,subtitle:"Custom Local Track",url:URL.createObjectURL(n)})}return this.localIndex=i,this.mode="local",this.playing=!0,this.statusMessage="",this.startCurrentEntry(),this.emit(),e.length}loadYouTubeUrl(t){const e=Bc(t);if(!e)return this.emitNotice("Invalid YouTube URL or ID","warn"),{ok:!1,error:"Invalid YouTube URL or ID"};const i=e.listId&&!e.videoId?"YouTube Playlist":`YouTube Track (${e.videoId??e.listId})`,n={kind:"youtube",title:i,subtitle:e.listId?"Streaming Playlist · YouTube":"Streaming Audio · YouTube",videoId:e.videoId,listId:e.listId};return this.ytEntries.push(n),this.ytIndex=this.ytEntries.length-1,this.ytConsecutiveErrors=0,this.mode="yt",this.playing=!0,this.statusMessage="Connecting to YouTube...",this.emit(),this.startYouTubeEntry(n,!0),{ok:!0,label:i}}setMode(t){if(this.mode!==t){if(this.stopSynth(),this.audioEl.pause(),this.pauseYouTube(),this.mode=t,this.statusMessage="",this.ytConsecutiveErrors=0,t==="local"&&this.localEntries.length===0){this.emit();return}if(t==="yt"&&this.ytEntries.length===0){this.emit();return}if(t==="yt"&&this.ytEntries.length>0){this.playing=!0,this.startCurrentEntry(),this.emit();return}this.playing&&this.startCurrentEntry(),this.emit()}}ensureAudioContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=4,this.busGain=this.ctx.createGain(),this.busGain.gain.value=this.muted?0:this.volume*.42,this.busGain.connect(e),e.connect(this.ctx.destination)}this.ctx.state==="suspended"&&this.ctx.resume()}ensureYouTubeApi(){return window.YT&&typeof window.YT.Player=="function"?Promise.resolve(!0):this.ytApiPromise?this.ytApiPromise:(this.ytApiPromise=new Promise(t=>{let e=!1;const i=l=>{e||(e=!0,window.clearTimeout(n),l||(this.ytApiPromise=null),t(l))},n=window.setTimeout(()=>i(!1),6e3),s=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=()=>{typeof s=="function"&&s(),i(!!(window.YT&&typeof window.YT.Player=="function"))},document.querySelector('script[data-yt-iframe-api="1"]'))return;const r=document.createElement("script");r.src="https://www.youtube.com/iframe_api",r.async=!0,r.dataset.ytIframeApi="1",r.onerror=()=>i(!1),document.head.appendChild(r)}),this.ytApiPromise)}async startYouTubeEntry(t,e){if(!this.ytContainer)return;if(!await this.ensureYouTubeApi()||!window.YT){this.mode==="yt"&&(this.emitNotice("YouTube unavailable offline — falling back to FM","warn"),this.mode="fm",this.playing=!0,this.startCurrentEntry(),this.emit());return}if(this.mode==="yt"){if(!this.ytPlayer){const n=document.createElement("div");this.ytContainer.innerHTML="",this.ytContainer.appendChild(n),this.ytReady=!1,this.ytPlayer=new window.YT.Player(n,{width:"100%",height:"118",videoId:t.listId?void 0:t.videoId,playerVars:{autoplay:e?1:0,controls:1,modestbranding:1,rel:0,playsinline:1,origin:window.location.origin},events:{onReady:()=>{if(this.ytReady=!0,this.applyYouTubeVolume(),this.mode!=="yt"){this.pauseYouTube();return}const s=this.ytEntries[this.ytIndex];s&&this.dispatchYouTubeLoad(s,this.playing)},onStateChange:s=>{if(s.data===1){this.ytConsecutiveErrors=0,this.statusMessage="";const a=this.ytPlayer?.getVideoData?.(),r=this.ytEntries[this.ytIndex];r&&a?.title&&r.title.startsWith("YouTube ")&&(r.title=a.title,a.author&&(r.subtitle=`${a.author} · YouTube`)),this.emit()}else s.data===0&&this.playing&&this.mode==="yt"&&this.next()},onError:()=>{this.handleYouTubeError()}}});return}this.ytReady&&this.dispatchYouTubeLoad(t,e)}}dispatchYouTubeLoad(t,e){!this.ytPlayer||!this.ytReady||(this.applyYouTubeVolume(),t.listId?e?this.ytPlayer.loadPlaylist({list:t.listId,listType:"playlist",index:0}):this.ytPlayer.cuePlaylist({list:t.listId,listType:"playlist",index:0}):t.videoId&&(e?this.ytPlayer.loadVideoById(t.videoId):this.ytPlayer.cueVideoById(t.videoId)))}handleYouTubeError(){if(this.mode==="yt"){if(this.ytConsecutiveErrors++,this.ytEntries.length>1&&this.ytConsecutiveErrors<this.ytEntries.length){this.ytIndex=(this.ytIndex+1)%this.ytEntries.length;const t=this.ytEntries[this.ytIndex];this.statusMessage="Track blocked — skipping...",this.emit(),this.startYouTubeEntry(t,this.playing);return}this.ytConsecutiveErrors=0,this.pauseYouTube(),this.emitNotice("YouTube embed failed — falling back to FM","warn"),this.mode="fm",this.playing=!0,this.startCurrentEntry(),this.emit()}}applyYouTubeVolume(){!this.ytPlayer||!this.ytReady||(this.ytPlayer.setVolume(Math.round(this.volume*100)),this.muted?this.ytPlayer.mute():this.ytPlayer.unMute())}pauseYouTube(){if(this.ytPlayer&&this.ytReady)try{this.ytPlayer.pauseVideo()}catch{}}play(){this.playing=!0,this.startCurrentEntry(),this.emit()}pause(){this.playing=!1,this.stopSynth(),this.audioEl.pause(),this.pauseYouTube(),this.emit()}togglePlay(){return this.playing?this.pause():this.play(),this.playing}next(){if(this.mode==="fm")this.fmIndex=(this.fmIndex+1)%this.fmEntries.length;else if(this.mode==="local"){if(this.localEntries.length===0)return;this.localIndex=(this.localIndex+1)%this.localEntries.length}else{if(this.ytEntries.length===0)return;if(this.ytEntries[this.ytIndex]?.listId&&this.ytPlayer&&this.ytReady&&this.ytEntries.length===1){this.ytPlayer.nextVideo(),this.emit();return}this.ytIndex=(this.ytIndex+1)%this.ytEntries.length}this.playing&&this.startCurrentEntry(),this.emit()}prev(){if(this.mode==="fm")this.fmIndex=(this.fmIndex-1+this.fmEntries.length)%this.fmEntries.length;else if(this.mode==="local"){if(this.localEntries.length===0)return;this.localIndex=(this.localIndex-1+this.localEntries.length)%this.localEntries.length}else{if(this.ytEntries.length===0)return;if(this.ytEntries[this.ytIndex]?.listId&&this.ytPlayer&&this.ytReady&&this.ytEntries.length===1){this.ytPlayer.previousVideo(),this.emit();return}this.ytIndex=(this.ytIndex-1+this.ytEntries.length)%this.ytEntries.length}this.playing&&this.startCurrentEntry(),this.emit()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.audioEl.volume=this.muted?0:this.volume,this.busGain&&this.ctx&&this.busGain.gain.setTargetAtTime(this.muted?0:this.volume*.42,this.ctx.currentTime,.04),this.applyYouTubeVolume(),this.emit()}setMuted(t){this.muted=t,this.audioEl.muted=t,this.audioEl.volume=t?0:this.volume,this.busGain&&this.ctx&&this.busGain.gain.setTargetAtTime(t?0:this.volume*.42,this.ctx.currentTime,.04),this.applyYouTubeVolume(),this.emit()}getState(){if(this.mode==="local"){const e=this.localEntries[this.localIndex];return{mode:"local",playing:this.playing&&!!e,muted:this.muted,volume:this.volume,title:e?e.title:"LOCAL PLAYLIST EMPTY",subtitle:e?e.subtitle:"No local files yet — click + MP3 or drop files",isCustomTrack:!!e,ytActive:!1,localCount:this.localEntries.length,ytCount:this.ytEntries.length,customCount:this.localEntries.length+this.ytEntries.length,trackIndex:e?this.localIndex:0,totalTracks:this.localEntries.length,statusMessage:this.statusMessage}}if(this.mode==="yt"){const e=this.ytEntries[this.ytIndex],i=e&&this.ytEntries.length>1?`${e.subtitle} (${this.ytIndex+1}/${this.ytEntries.length})`:e?.subtitle??"";return{mode:"yt",playing:this.playing&&!!e,muted:this.muted,volume:this.volume,title:e?e.title:"YOUTUBE STREAM",subtitle:this.statusMessage?this.statusMessage:e?i:"Paste a YouTube video or playlist URL below",isCustomTrack:!!e,ytActive:!!e,localCount:this.localEntries.length,ytCount:this.ytEntries.length,customCount:this.localEntries.length+this.ytEntries.length,trackIndex:e?this.ytIndex:0,totalTracks:this.ytEntries.length,statusMessage:this.statusMessage}}const t=this.fmEntries[this.fmIndex]??Ya[0];return{mode:"fm",playing:this.playing,muted:this.muted,volume:this.volume,title:t.title,subtitle:t.subtitle,isCustomTrack:!1,ytActive:!1,localCount:this.localEntries.length,ytCount:this.ytEntries.length,customCount:this.localEntries.length+this.ytEntries.length,trackIndex:this.fmIndex,totalTracks:this.fmEntries.length,statusMessage:this.statusMessage}}stopSynth(){this.stepTimer!==null&&(window.clearInterval(this.stepTimer),this.stepTimer=null)}startCurrentEntry(){if(this.stopSynth(),this.mode==="local"){this.pauseYouTube();const i=this.localEntries[this.localIndex];if(!i)return;this.audioEl.src=i.url,this.audioEl.muted=this.muted,this.audioEl.volume=this.muted?0:this.volume,this.audioEl.play().catch(()=>{});return}if(this.mode==="yt"){this.audioEl.pause();const i=this.ytEntries[this.ytIndex];if(!i)return;this.ytPlayer&&this.ytReady?this.dispatchYouTubeLoad(i,!0):this.startYouTubeEntry(i,!0);return}this.audioEl.pause(),this.pauseYouTube();const t=this.fmEntries[this.fmIndex]??Ya[0];this.ensureAudioContext(),this.step=0;const e=60/t.bpm/2*1e3;this.triggerSynthStep(t),this.stepTimer=window.setInterval(()=>{this.playing&&this.mode==="fm"&&this.triggerSynthStep(t)},e)}triggerSynthStep(t){if(!this.ctx||!this.busGain||this.ctx.state!=="running")return;const e=this.ctx.currentTime,i=this.step%16,n=Math.floor(i/2)%t.bassNotes.length;if(this.step++,t.style==="house"?i%2===0:t.style==="phonk"?i===0||i===6||i===10:i===0||i===7||i===10){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t.style==="phonk"?135:112,e),r.frequency.exponentialRampToValueAtTime(34,e+.14),l.gain.setValueAtTime(t.style==="lounge"?.34:.48,e),l.gain.exponentialRampToValueAtTime(.001,e+.18),r.connect(l),l.connect(this.busGain),r.start(e),r.stop(e+.2)}if(i%2===1||t.style==="phonk"&&i%4===2){const r=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.035),this.ctx.sampleRate),l=r.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=(Math.random()*2-1)*Math.exp(-u/(l.length*.3));const c=this.ctx.createBufferSource();c.buffer=r;const d=this.ctx.createBiquadFilter();d.type="highpass",d.frequency.value=t.style==="house"?7500:5800;const h=this.ctx.createGain();h.gain.setValueAtTime(t.style==="lounge"?.05:.09,e),c.connect(d),d.connect(h),h.connect(this.busGain),c.start(e)}if(i===4||i===12){const r=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.11),this.ctx.sampleRate),l=r.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=(Math.random()*2-1)*Math.exp(-u/(l.length*.32));const c=this.ctx.createBufferSource();c.buffer=r;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=1850;const h=this.ctx.createGain();h.gain.setValueAtTime(t.style==="lounge"?.1:.16,e),c.connect(d),d.connect(h),h.connect(this.busGain),c.start(e)}if(i%2===0||t.style==="house"&&i%4===3){const r=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();r.type=t.style==="phonk"?"sawtooth":"triangle",r.frequency.setValueAtTime(t.bassNotes[n],e),l.type="lowpass",l.frequency.setValueAtTime(t.style==="phonk"?280:380,e),c.gain.setValueAtTime(.28,e),c.gain.exponentialRampToValueAtTime(.001,e+.34),r.connect(l),l.connect(c),c.connect(this.busGain),r.start(e),r.stop(e+.36)}if(t.style==="phonk"?i===0||i===3||i===6||i===10||i===14:t.style==="house"?i===0||i===6||i===12:i===0||i===8){const r=t.leadNotes[n],l=this.ctx.createOscillator(),c=this.ctx.createBiquadFilter(),d=this.ctx.createGain();l.type=t.style==="phonk"?"square":t.style==="house"?"sawtooth":"sine",l.frequency.setValueAtTime(r,e),c.type="lowpass",c.frequency.value=t.style==="phonk"?1450:t.style==="house"?1800:950;const h=t.style==="lounge"?.85:.24;d.gain.setValueAtTime(t.style==="phonk"?.08:.09,e),d.gain.exponentialRampToValueAtTime(.001,e+h),l.connect(c),c.connect(d),d.connect(this.busGain),l.start(e),l.stop(e+h+.02)}}}class av{root;gameState;titleScreen;hudLayer;teaserScreen;flatlinedScreen;endingScreen;cookieToastEl;cookieTextEl;endingCashEl;endingTimeEl;endingRatingEl;damageFlashEl;cookieIdx=0;ratingValueEl;ratingTagEl;starEls=[];cashEl;fareProgressEl;objectiveBadgeEl;objectiveTextEl;compassCardEl;compassArrowEl;compassLabelEl;compassDistEl;timerPillEl;slowdownPillEl;contextPromptEl;bossBarEl;bossNameEl;bossHpFillEl;bossHpTextEl;flatlinedHintEl;flatlinedBtnEl;actPillEl;audioPillEl;speedPanelEl;speedNumEl;speedFillEl;vehicleTagEl;gearBadgeEl;rpmFillEl;nitroFillEl;nitroLabelEl;driftBadgeEl;storyTopLeftEl;freeRoamPanelEl;frCarNameEl;frDrivetrainEl;frTopSpeedEl;frCamLabelEl;radioWidgetEl;radioTitleEl;radioSubtitleEl;radioPlayBtnEl;radioEqEl;radioVolInputEl;radioFileInputEl;radioYtMountEl;radioYtBarEl;radioYtInputEl;radioModeEls=[];comboBadgeEl;comboMultEl;comboFillEl;popupStackEl;overdriveBadgeEl;controlsHintEl;titleTaglineEl;carPillEls=[];crosshairEl;hitmarkerEl;combatPanelEl;hpValEl;hpFillEl;ammoNumEl;reloadBadgeEl;targetsValEl;toastEl;dialogueBoxEl;dialogueSpeakerEl;dialogueLineEl;teaserEyebrowEl;teaserTitleEl;teaserCopyEl;teaserHintEl;replayBtnEl;summaryCashEl;summaryRatingEl;summaryWeirdEl;toastTimeout;dialogueTimeout;ratingFlashTimeout;hitmarkerTimeout;damageTimeout;constructor(t,e,i){this.root=t,this.gameState=e;const n=Yi.map((r,l)=>`<button type="button" class="car-pill${l===0?" active":""}" data-car-id="${r.id}" style="--car-accent:${r.accentHex}">${r.shortName}</button>`).join("");this.root.innerHTML=`
      <div class="vignette"></div>
      <div class="damage-flash" data-el="damageFlash"></div>

      <!-- TITLE SCREEN -->
      <section class="overlay-screen title-screen" data-screen="title">
        <div class="title-card">
          <div class="title-eyebrow">Act I &bull; Midnight Shift</div>
          <h1 class="title-logo">
            FIVE STARS
            <span class="or-die">OR DIE</span>
          </h1>
          <p class="title-subtitle">
            Rain-soaked streets. Five stars on the dash. Three late-night fares who know more about this city than you do.
          </p>
          <div class="garage-picker">
            <div class="garage-label">Select Vehicle</div>
            <div class="car-pills-row">${n}</div>
            <div class="garage-tagline" data-el="titleTagline">${Yi[0].tagline}</div>
          </div>
          <div class="title-cta-row">
            <button type="button" class="noir-btn" data-action="start">Start Shift</button>
            <button type="button" class="noir-btn freeroam-btn" data-action="freeroam">Free Roam</button>
          </div>
          <div class="title-controls">
            <span><kbd class="kbd">WASD</kbd> Drive</span>
            <span><kbd class="kbd">SPACE</kbd> Drift</span>
            <span><kbd class="kbd">SHIFT</kbd> Nitro</span>
            <span><kbd class="kbd">V</kbd> Car</span>
            <span><kbd class="kbd">C</kbd> Cam</span>
            <span><kbd class="kbd">[ ]</kbd> Radio</span>
            <span><kbd class="kbd">M</kbd> Mute</span>
          </div>
        </div>
      </section>

      <!-- ACTIVE GAME HUD -->
      <section class="hud-layer hidden" data-screen="hud">
        <!-- Crosshair & hit-marker (Act 2 on-foot) -->
        <div class="crosshair hidden" data-el="crosshair">
          <span class="ch-tick ch-top"></span>
          <span class="ch-tick ch-bottom"></span>
          <span class="ch-tick ch-left"></span>
          <span class="ch-tick ch-right"></span>
          <span class="ch-dot"></span>
          <div class="hitmarker" data-el="hitmarker"></div>
        </div>

        <div class="hud-panel hud-top-left" data-el="storyTopLeft">
          <div class="rating-row">
            <div class="stars" data-el="stars">
              <span class="star filled">&#9733;</span>
              <span class="star filled">&#9733;</span>
              <span class="star filled">&#9733;</span>
              <span class="star filled">&#9733;</span>
              <span class="star filled">&#9733;</span>
            </div>
            <div class="rating-value" data-el="rating">5.0 &#9733;</div>
          </div>
          <div class="rating-tag hidden" data-el="ratingTag">NO WITNESSES</div>
          <div class="stats-row">
            <div class="cash-display" data-el="cash">$0</div>
            <div class="fare-progress" data-el="fares">FARE 1 / 3</div>
          </div>
          <div class="objective-badge" data-el="objBadge">
            <span class="objective-dot"></span>
            <span data-el="objText">Pick up passenger</span>
          </div>
        </div>

        <div class="hud-top-center">
          <div class="hud-panel compass-card" data-el="compassCard">
            <div class="compass-ring">
              <svg class="compass-arrow" data-el="compassArrow" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L20 20L12 15.8L4 20L12 2Z" fill="#4de3ff" stroke="#ffffff" stroke-width="1"/>
              </svg>
            </div>
            <div class="compass-meta">
              <span class="compass-label" data-el="compassLabel">Pickup</span>
              <span class="compass-dist" data-el="compassDist">0m</span>
            </div>
          </div>
          <div class="timer-pill hidden" data-el="timer">00:45</div>
          <div class="slowdown-pill" data-el="slowdown">SLOW DOWN TO STOP</div>
          <div class="boss-bar hidden" data-el="bossBar">
            <div class="boss-meta">
              <span data-el="bossName">DON CORLEONE PRIME</span>
              <span data-el="bossHpText">560 / 560</span>
            </div>
            <div class="boss-track">
              <div class="boss-fill" data-el="bossHpFill"></div>
            </div>
          </div>
          <div class="context-prompt" data-el="contextPrompt"></div>
        </div>

        <div class="hud-top-right">
          <div class="hud-panel act-pill" data-el="actPill">ACT I &bull; NOIR TAXI</div>
          <div class="audio-pill" data-el="audio">SOUND ON [M]</div>
          <div class="cookie-toast hidden" data-el="cookieToast">
            <div class="cookie-title">PRIVACY SYNERGY NOTICE</div>
            <div class="cookie-text" data-el="cookieText">We use 4,291 tracking cookies &amp; 1 haunted soul to personalize your cab ride.</div>
            <button type="button" class="cookie-btn" data-action="acceptCookies">Accept All (+$5)</button>
          </div>
          <div class="combo-badge hidden" data-el="comboBadge">
            <div class="combo-top">
              <span class="combo-label">COMBO</span>
              <span class="combo-mult" data-el="comboMult">x1</span>
            </div>
            <div class="combo-track">
              <div class="combo-fill" data-el="comboFill"></div>
            </div>
          </div>
          <div class="popup-stack" data-el="popupStack"></div>
        </div>

        <div class="hud-bottom-center">
          <div class="toast-banner" data-el="toast"></div>
          <div class="dialogue-box" data-el="dialogueBox">
            <div class="dialogue-speaker" data-el="dialogueSpeaker"></div>
            <div class="dialogue-line" data-el="dialogueLine"></div>
          </div>
        </div>

        <div class="hud-bottom-left" data-el="controlsHint">
          WASD Drive &bull; SPACE Drift &bull; M Mute &bull; N Next Act &bull; R Restart
        </div>

        <div class="hud-panel hud-freeroam-panel hidden" data-el="freeRoamPanel">
          <div class="fr-header">
            <div>
              <div class="fr-car-name" data-el="frCarName">Yellow Cab</div>
              <div class="fr-drivetrain" data-el="frDrivetrain">RWD</div>
            </div>
            <button type="button" class="fr-menu-btn" data-action="frMenu">MENU</button>
          </div>
          <div class="fr-stats-row">
            <span>TOP SPEED <strong data-el="frTopSpeed">0 KM/H</strong></span>
            <span>CAM <strong data-el="frCamLabel">CLOSE CHASE</strong></span>
          </div>
          <div class="car-pills-row compact">${n}</div>
        </div>

        <div class="hud-panel radio-widget" data-el="radioWidget">
          <div class="radio-modes">
            <button type="button" class="radio-mode-pill active" data-radio-mode="fm">FM</button>
            <button type="button" class="radio-mode-pill" data-radio-mode="local">LOCAL</button>
            <button type="button" class="radio-mode-pill yt" data-radio-mode="yt">YT</button>
          </div>
          <div class="radio-yt-frame" data-el="radioYtMount"></div>
          <div class="radio-yt-bar hidden" data-el="radioYtBar">
            <input type="text" class="radio-yt-input" data-el="radioYtInput" placeholder="Paste YouTube video / playlist URL..." />
            <button type="button" class="radio-yt-go" data-action="radioYtLoad">GO</button>
          </div>
          <div class="radio-top">
            <div class="radio-eq" data-el="radioEq">
              <span></span><span></span><span></span><span></span>
            </div>
            <div class="radio-meta">
              <div class="radio-title" data-el="radioTitle">94.5 NIGHT PHONK FM</div>
              <div class="radio-sub" data-el="radioSubtitle">Built-in Drift Synth · 128 BPM</div>
            </div>
          </div>
          <div class="radio-controls">
            <button type="button" class="radio-btn" data-action="radioPrev" title="Previous [">&#9664;</button>
            <button type="button" class="radio-btn play" data-action="radioToggle" data-el="radioPlayBtn" title="Play/Pause [P]">&#9654;</button>
            <button type="button" class="radio-btn" data-action="radioNext" title="Next ]">&#9654;&#9654;</button>
            <input type="range" min="0" max="100" value="52" class="radio-vol" data-el="radioVol" title="Radio Volume" />
            <button type="button" class="radio-add-btn" data-action="radioAdd" title="Add local MP3/WAV/OGG files">+ MP3</button>
            <input type="file" accept="audio/*" multiple class="hidden-file-input" data-el="radioFileInput" />
          </div>
        </div>

        <div class="hud-panel hud-bottom-right" data-el="speedPanel">
          <div class="speed-header-row">
            <span class="vehicle-tag" data-el="vehicleTag">YELLOW CAB</span>
            <span class="gear-badge" data-el="gearBadge">G1</span>
          </div>
          <div class="rpm-bar-track">
            <div class="rpm-bar-fill" data-el="rpmFill"></div>
          </div>
          <div class="drift-badge" data-el="drift">DRIFT</div>
          <div class="speed-line">
            <span class="speed-num" data-el="speedNum">0</span>
            <span class="speed-unit">KM/H</span>
          </div>
          <div class="speed-bar-track">
            <div class="speed-bar-fill" data-el="speedFill"></div>
          </div>
          <div class="nitro-row">
            <span class="nitro-label" data-el="nitroLabel">NITRO [SHIFT]</span>
          </div>
          <div class="nitro-bar-track">
            <div class="nitro-bar-fill" data-el="nitroFill"></div>
          </div>
        </div>

        <div class="hud-panel hud-combat-panel hidden" data-el="combatPanel">
          <div class="overdrive-badge hidden" data-el="overdriveBadge">OVERDRIVE 2X</div>
          <div class="combat-row">
            <span class="combat-label">HP</span>
            <span class="combat-val" data-el="hpVal">100</span>
          </div>
          <div class="hp-bar-track">
            <div class="hp-bar-fill" data-el="hpFill"></div>
          </div>
          <div class="combat-ammo-line">
            <span class="ammo-num" data-el="ammoNum">24</span>
            <span class="ammo-sep">/ 24</span>
          </div>
          <div class="reload-badge" data-el="reloadBadge">LOW AMMO [F]</div>
          <div class="targets-pill" data-el="targetsVal">TARGETS: 4</div>
        </div>
      </section>

      <!-- FLATLINED DEATH OVERLAY -->
      <section class="overlay-screen teaser-screen hidden" data-screen="flatlined">
        <div class="teaser-card">
          <div class="teaser-eyebrow">Shift Terminated</div>
          <h2 class="teaser-title flatlined-title">FLATLINED</h2>
          <p class="teaser-copy">The rain washes the avenue clean. The cab meter keeps ticking.</p>
          <div class="teaser-hint" data-el="flatlinedHint">Press R to retry Act 2</div>
          <button type="button" class="noir-btn" data-action="retry">Retry Act 2</button>
        </div>
      </section>

      <!-- ACT TRANSITION / TEASER OVERLAY -->
      <section class="overlay-screen teaser-screen hidden" data-screen="teaser">
        <div class="teaser-card">
          <div class="teaser-eyebrow" data-el="teaserEyebrow">Coming Next</div>
          <h2 class="teaser-title" data-el="teaserTitle">ACT 3: FIRST CONTACT</h2>
          <p class="teaser-copy" data-el="teaserCopy">
            The sky hums louder than the engine.
          </p>
          <div class="teaser-summary">
            <div class="summary-item">
              <span class="summary-label">Cash</span>
              <span class="summary-val" data-el="summaryCash">$0</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Rating</span>
              <span class="summary-val" data-el="summaryRating">5.0 &#9733;</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Weirdness</span>
              <span class="summary-val" data-el="summaryWeird">0 / 13</span>
            </div>
          </div>
          <div class="teaser-hint" data-el="teaserHint">Press R to replay Act 2</div>
          <button type="button" class="noir-btn" data-action="replay">Replay Act 2</button>
        </div>
      </section>

      <!-- PARODY CORPORATE-REVIEW ENDING SCREEN -->
      <section class="overlay-screen ending-screen hidden" data-screen="ending">
        <div class="teaser-card ending-card">
          <div class="teaser-eyebrow">Algorithm Cab&trade; &bull; Shift Evaluation</div>
          <div class="ending-rating-badge" data-el="endingRating">5.00 &#9733; / 0.00 &#9733;</div>
          <h2 class="teaser-title">RIDE COMPLETED!</h2>
          <p class="teaser-copy">
            &ldquo;Driver was very prompt and only exploded one interdimensional mafia boss. Slight rain damage. GENERATED IN 0.04s &bull; NO REFUNDS.&rdquo;
          </p>
          <div class="teaser-summary">
            <div class="summary-item">
              <span class="summary-label">Total Cash</span>
              <span class="summary-val" data-el="endingCash">$0</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Shift Time</span>
              <span class="summary-val" data-el="endingTime">0:00</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Weirdness</span>
              <span class="summary-val">&infin;</span>
            </div>
          </div>
          <div class="ending-actions">
            <button type="button" class="noir-btn" data-action="replayEnding">Replay Act 4</button>
            <button type="button" class="noir-btn secondary-btn" data-action="backMenu">Back to Menu</button>
          </div>
          <div class="teaser-hint">Press R to replay Act 4</div>
        </div>
      </section>
    `,this.titleScreen=this.q('[data-screen="title"]'),this.hudLayer=this.q('[data-screen="hud"]'),this.teaserScreen=this.q('[data-screen="teaser"]'),this.flatlinedScreen=this.q('[data-screen="flatlined"]'),this.endingScreen=this.q('[data-screen="ending"]'),this.cookieToastEl=this.q('[data-el="cookieToast"]'),this.cookieTextEl=this.q('[data-el="cookieText"]'),this.endingCashEl=this.q('[data-el="endingCash"]'),this.endingTimeEl=this.q('[data-el="endingTime"]'),this.endingRatingEl=this.q('[data-el="endingRating"]'),this.damageFlashEl=this.q('[data-el="damageFlash"]'),this.ratingValueEl=this.q('[data-el="rating"]'),this.ratingTagEl=this.q('[data-el="ratingTag"]');const s=this.q('[data-el="stars"]');this.starEls=Array.from(s.querySelectorAll(".star")),this.cashEl=this.q('[data-el="cash"]'),this.fareProgressEl=this.q('[data-el="fares"]'),this.objectiveBadgeEl=this.q('[data-el="objBadge"]'),this.objectiveTextEl=this.q('[data-el="objText"]'),this.compassCardEl=this.q('[data-el="compassCard"]'),this.compassArrowEl=this.q('[data-el="compassArrow"]'),this.compassLabelEl=this.q('[data-el="compassLabel"]'),this.compassDistEl=this.q('[data-el="compassDist"]'),this.timerPillEl=this.q('[data-el="timer"]'),this.slowdownPillEl=this.q('[data-el="slowdown"]'),this.bossBarEl=this.q('[data-el="bossBar"]'),this.bossNameEl=this.q('[data-el="bossName"]'),this.bossHpFillEl=this.q('[data-el="bossHpFill"]'),this.bossHpTextEl=this.q('[data-el="bossHpText"]'),this.contextPromptEl=this.q('[data-el="contextPrompt"]'),this.flatlinedHintEl=this.q('[data-el="flatlinedHint"]'),this.flatlinedBtnEl=this.q('[data-action="retry"]'),this.actPillEl=this.q('[data-el="actPill"]'),this.audioPillEl=this.q('[data-el="audio"]'),this.speedPanelEl=this.q('[data-el="speedPanel"]'),this.speedNumEl=this.q('[data-el="speedNum"]'),this.speedFillEl=this.q('[data-el="speedFill"]'),this.vehicleTagEl=this.q('[data-el="vehicleTag"]'),this.gearBadgeEl=this.q('[data-el="gearBadge"]'),this.rpmFillEl=this.q('[data-el="rpmFill"]'),this.nitroFillEl=this.q('[data-el="nitroFill"]'),this.nitroLabelEl=this.q('[data-el="nitroLabel"]'),this.driftBadgeEl=this.q('[data-el="drift"]'),this.storyTopLeftEl=this.q('[data-el="storyTopLeft"]'),this.freeRoamPanelEl=this.q('[data-el="freeRoamPanel"]'),this.frCarNameEl=this.q('[data-el="frCarName"]'),this.frDrivetrainEl=this.q('[data-el="frDrivetrain"]'),this.frTopSpeedEl=this.q('[data-el="frTopSpeed"]'),this.frCamLabelEl=this.q('[data-el="frCamLabel"]'),this.radioWidgetEl=this.q('[data-el="radioWidget"]'),this.radioTitleEl=this.q('[data-el="radioTitle"]'),this.radioSubtitleEl=this.q('[data-el="radioSubtitle"]'),this.radioPlayBtnEl=this.q('[data-el="radioPlayBtn"]'),this.radioEqEl=this.q('[data-el="radioEq"]'),this.radioVolInputEl=this.q('[data-el="radioVol"]'),this.radioFileInputEl=this.q('[data-el="radioFileInput"]'),this.radioYtMountEl=this.q('[data-el="radioYtMount"]'),this.radioYtBarEl=this.q('[data-el="radioYtBar"]'),this.radioYtInputEl=this.q('[data-el="radioYtInput"]'),this.radioModeEls=Array.from(this.root.querySelectorAll(".radio-mode-pill")),this.comboBadgeEl=this.q('[data-el="comboBadge"]'),this.comboMultEl=this.q('[data-el="comboMult"]'),this.comboFillEl=this.q('[data-el="comboFill"]'),this.popupStackEl=this.q('[data-el="popupStack"]'),this.overdriveBadgeEl=this.q('[data-el="overdriveBadge"]'),this.controlsHintEl=this.q('[data-el="controlsHint"]'),this.titleTaglineEl=this.q('[data-el="titleTagline"]'),this.carPillEls=Array.from(this.root.querySelectorAll(".car-pill")),this.crosshairEl=this.q('[data-el="crosshair"]'),this.hitmarkerEl=this.q('[data-el="hitmarker"]'),this.combatPanelEl=this.q('[data-el="combatPanel"]'),this.hpValEl=this.q('[data-el="hpVal"]'),this.hpFillEl=this.q('[data-el="hpFill"]'),this.ammoNumEl=this.q('[data-el="ammoNum"]'),this.reloadBadgeEl=this.q('[data-el="reloadBadge"]'),this.targetsValEl=this.q('[data-el="targetsVal"]'),this.toastEl=this.q('[data-el="toast"]'),this.dialogueBoxEl=this.q('[data-el="dialogueBox"]'),this.dialogueSpeakerEl=this.q('[data-el="dialogueSpeaker"]'),this.dialogueLineEl=this.q('[data-el="dialogueLine"]'),this.teaserEyebrowEl=this.q('[data-el="teaserEyebrow"]'),this.teaserTitleEl=this.q('[data-el="teaserTitle"]'),this.teaserCopyEl=this.q('[data-el="teaserCopy"]'),this.teaserHintEl=this.q('[data-el="teaserHint"]'),this.replayBtnEl=this.q('[data-action="replay"]'),this.summaryCashEl=this.q('[data-el="summaryCash"]'),this.summaryRatingEl=this.q('[data-el="summaryRating"]'),this.summaryWeirdEl=this.q('[data-el="summaryWeird"]'),this.q('[data-action="start"]').addEventListener("click",i.onStartShift),this.q('[data-action="freeroam"]').addEventListener("click",i.onStartFreeRoam),this.q('[data-action="frMenu"]').addEventListener("click",i.onReturnToMenu),this.replayBtnEl.addEventListener("click",i.onReplayAct),this.q('[data-action="retry"]').addEventListener("click",i.onReplayAct),this.q('[data-action="replayEnding"]').addEventListener("click",i.onReplayAct),this.q('[data-action="backMenu"]').addEventListener("click",i.onReturnToMenu),this.q('[data-action="acceptCookies"]').addEventListener("click",()=>{i.onAcceptCookies(),this.cycleCookieCopy()});for(const r of this.carPillEls)r.addEventListener("click",()=>{const l=r.getAttribute("data-car-id");l&&i.onSelectVehicle(l)});this.q('[data-action="radioPrev"]').addEventListener("click",i.onRadioPrev),this.q('[data-action="radioToggle"]').addEventListener("click",i.onRadioToggle),this.q('[data-action="radioNext"]').addEventListener("click",i.onRadioNext),this.radioVolInputEl.addEventListener("input",()=>{i.onRadioVolume(Number(this.radioVolInputEl.value)/100)}),this.q('[data-action="radioAdd"]').addEventListener("click",()=>{this.radioFileInputEl.click()}),this.radioFileInputEl.addEventListener("change",()=>{this.radioFileInputEl.files&&this.radioFileInputEl.files.length>0&&(i.onRadioFiles(this.radioFileInputEl.files),this.radioFileInputEl.value="")});for(const r of this.radioModeEls)r.addEventListener("click",()=>{const l=r.getAttribute("data-radio-mode");l&&i.onRadioMode(l)});const a=()=>{const r=this.radioYtInputEl.value.trim();r&&(i.onRadioYouTubeUrl(r),this.radioYtInputEl.value="",this.radioYtInputEl.blur())};this.q('[data-action="radioYtLoad"]').addEventListener("click",a),this.radioYtInputEl.addEventListener("keydown",r=>{r.key==="Enter"?(r.preventDefault(),a()):r.key==="Escape"&&this.radioYtInputEl.blur()}),this.bindEvents()}q(t){const e=this.root.querySelector(t);if(!e)throw new Error(`Missing HUD element: ${t}`);return e}bindEvents(){this.gameState.events.on("state:change",({to:t,teaserTarget:e})=>{this.syncScreens(t,e)}),this.gameState.events.on("fare:dialogue",({speaker:t,line:e})=>{this.showDialogue(t,e)}),this.gameState.events.on("hud:toast",({text:t,tone:e})=>{this.showToast(t,e??"info")}),this.gameState.events.on("audio:mute",({muted:t})=>{this.audioPillEl.textContent=t?"MUTED [M]":"SOUND ON [M]",this.audioPillEl.classList.toggle("muted",t)}),this.gameState.events.on("fare:dropoff",({ratingDelta:t})=>{t>0&&this.flashRating("boost"),this.renderStats()}),this.gameState.events.on("act:restart",()=>{this.clearTransients(),this.renderStats()}),this.gameState.events.on("combo:popup",({label:t,points:e,combo:i,tone:n})=>{this.spawnArcadePopup(`${t} +${e}`,i,n)})}spawnArcadePopup(t,e,i){const n=document.createElement("div");for(n.className=`arcade-popup ${i}`,n.textContent=e>=2?`${t} (x${e})`:t,this.popupStackEl.prepend(n);this.popupStackEl.children.length>4;)this.popupStackEl.lastElementChild?.remove();window.setTimeout(()=>n.remove(),1250)}updateNitroBar(t,e){const i=Math.max(0,Math.min(100,t*100));this.nitroFillEl.style.width=`${i.toFixed(1)}%`,this.nitroFillEl.classList.toggle("boosting",e),this.nitroFillEl.classList.toggle("ready",!e&&t>=.25),this.nitroLabelEl.textContent=e?"TURBO BOOST!":t>=.25?"NITRO [SHIFT]":"CHARGING [SPACE]",this.nitroLabelEl.classList.toggle("boosting",e)}updateComboDisplay(){const t=this.gameState.combo,e=this.gameState.comboTimer,i=e>0&&t>=1;if(this.comboBadgeEl.classList.toggle("hidden",!i),!i)return;this.comboMultEl.textContent=`x${t}`;const n=Math.max(0,Math.min(100,e/this.gameState.comboMaxTime*100));this.comboFillEl.style.width=`${n.toFixed(1)}%`}flashRating(t){this.ratingValueEl.classList.remove("hurt","boost"),this.ratingValueEl.offsetWidth,this.ratingValueEl.classList.add(t),window.clearTimeout(this.ratingFlashTimeout),this.ratingFlashTimeout=window.setTimeout(()=>{this.ratingValueEl.classList.remove("hurt","boost")},520)}showToast(t,e="info"){this.toastEl.textContent=t,this.toastEl.className=`toast-banner visible ${e}`,window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.remove("visible")},3100)}showDialogue(t,e){this.dialogueSpeakerEl.textContent=t,this.dialogueLineEl.textContent=e,this.dialogueBoxEl.classList.add("visible"),window.clearTimeout(this.dialogueTimeout),this.dialogueTimeout=window.setTimeout(()=>{this.dialogueBoxEl.classList.remove("visible")},5200)}clearTransients(){window.clearTimeout(this.toastTimeout),window.clearTimeout(this.dialogueTimeout),this.toastEl.classList.remove("visible"),this.dialogueBoxEl.classList.remove("visible")}setActiveVehicleUI(t){const e=Yi.find(i=>i.id===t)??Yi[0];this.titleTaglineEl.textContent=e.tagline,this.vehicleTagEl.textContent=e.shortName,this.frCarNameEl.textContent=e.name,this.frDrivetrainEl.textContent=e.drivetrain;for(const i of this.carPillEls)i.classList.toggle("active",i.getAttribute("data-car-id")===t)}getYouTubeMountElement(){return this.radioYtMountEl}updateRadioState(t){this.radioTitleEl.textContent=t.title,this.radioSubtitleEl.textContent=t.subtitle,this.radioPlayBtnEl.innerHTML=t.playing?"&#10074;&#10074;":"&#9654;",this.radioEqEl.classList.toggle("playing",t.playing&&!t.muted),this.radioVolInputEl.value=String(Math.round(t.volume*100)),this.radioYtBarEl.classList.toggle("hidden",t.mode!=="yt"),this.radioYtMountEl.classList.toggle("open",t.mode==="yt"&&t.ytActive);for(const e of this.radioModeEls)e.classList.toggle("active",e.getAttribute("data-radio-mode")===t.mode)}updateGearRpm(t,e,i){this.gearBadgeEl.textContent=`G${t}`;const n=Math.max(8,Math.min(100,e*100));this.rpmFillEl.style.width=`${n.toFixed(1)}%`,this.rpmFillEl.classList.toggle("redline",e>.84),i&&(this.vehicleTagEl.textContent=i)}updateFreeRoam(t){this.updateComboDisplay(),this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/t.vehicle.maxDisplayKmh*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting),this.updateGearRpm(t.gear,t.rpm,t.vehicle.shortName),this.frTopSpeedEl.textContent=`${Math.round(t.maxSpeedKmh)} KM/H`,this.frCamLabelEl.textContent=t.cameraModeLabel}syncScreens(t,e){this.titleScreen.classList.toggle("hidden",t!=="MENU");const i=t==="FREE_ROAM"||t==="ACT1_TAXI"||t==="ACT2_HITMAN"||t==="ACT3_UFO"||t==="ACT4_GLITCH";this.hudLayer.classList.toggle("hidden",!i);const n=t==="FREE_ROAM";this.freeRoamPanelEl.classList.toggle("hidden",!n),this.storyTopLeftEl.classList.toggle("hidden",n),this.radioWidgetEl.classList.toggle("hidden",!i),this.radioWidgetEl.classList.remove("fps-hidden");const s=t==="TRANSITION";if(this.teaserScreen.classList.toggle("hidden",!s),this.endingScreen.classList.toggle("hidden",t!=="ENDING"),this.flatlinedScreen.classList.add("hidden"),this.bossBarEl.classList.add("hidden"),t!=="ACT4_GLITCH"&&this.cookieToastEl.classList.add("hidden"),s&&(this.populateTeaser(e??t),this.summaryCashEl.textContent=`$${this.gameState.cash}`,this.summaryRatingEl.textContent=this.gameState.ratingOverride||`${this.gameState.rating.toFixed(1)} ★`,this.summaryWeirdEl.textContent=this.gameState.weirdness>=999?"MAX":`${this.gameState.weirdness} / 13`),t==="ENDING"){const a=this.gameState.getElapsedSeconds(),r=Math.floor(a/60),l=String(a%60).padStart(2,"0");this.endingCashEl.textContent=`$${this.gameState.cash}`,this.endingTimeEl.textContent=`${r}:${l}`,this.endingRatingEl.textContent="5.00 ★ / 0.00 ★"}n?(this.actPillEl.textContent="FREE ROAM • MIDNIGHT CRUISE",this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; V Car &bull; C Cam &bull; [ ] Radio &bull; M Mute",this.crosshairEl.classList.add("hidden"),this.combatPanelEl.classList.add("hidden"),this.speedPanelEl.classList.remove("hidden"),this.compassCardEl.classList.add("hidden"),this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.contextPromptEl.classList.remove("visible"),this.ratingTagEl.classList.add("hidden")):t==="ACT1_TAXI"?(this.actPillEl.textContent="ACT I • NOIR TAXI",this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; V Car &bull; C Cam &bull; [ ] Radio &bull; N Next Act",this.crosshairEl.classList.add("hidden"),this.combatPanelEl.classList.add("hidden"),this.speedPanelEl.classList.remove("hidden"),this.compassCardEl.classList.remove("hidden"),this.contextPromptEl.classList.remove("visible"),this.ratingTagEl.classList.add("hidden"),this.renderStats()):t==="ACT2_HITMAN"?(this.actPillEl.textContent="ACT II • THE SETUP",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats()):t==="ACT3_UFO"?(this.actPillEl.textContent="ACT III • FIRST CONTACT",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats()):t==="ACT4_GLITCH"&&(this.actPillEl.textContent="ACT IV • AI-SLOP APOCALYPSE",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats())}setCookieSpamVisible(t){this.cookieToastEl.classList.toggle("hidden",!t)}cycleCookieCopy(){const t=["Thank you! Now consenting to 9,812 extra hallucinated cookies.","By braking near a curb you agreed to our 6-finger arbitration clause.","NEW TOS: All five-star reviews are legally binding until heat death."];this.cookieIdx=(this.cookieIdx+1)%t.length,this.cookieTextEl.textContent=t[this.cookieIdx]}setFlatlinedVisible(t,e="ACT 2"){this.flatlinedScreen.classList.toggle("hidden",!t);const i=e==="ACT 4"?"Act 4":e==="ACT 3"?"Act 3":"Act 2";this.flatlinedHintEl.textContent=`Press R to retry ${i}`,this.flatlinedBtnEl.textContent=`Retry ${i}`,t&&(this.crosshairEl.classList.add("hidden"),this.contextPromptEl.classList.remove("visible"))}triggerHitMarker(t){this.hitmarkerEl.classList.remove("visible","kill"),this.hitmarkerEl.offsetWidth,this.hitmarkerEl.classList.add("visible"),t&&this.hitmarkerEl.classList.add("kill"),window.clearTimeout(this.hitmarkerTimeout),this.hitmarkerTimeout=window.setTimeout(()=>{this.hitmarkerEl.classList.remove("visible","kill")},t?180:110)}flashDamage(){this.damageFlashEl.classList.remove("visible"),this.damageFlashEl.offsetWidth,this.damageFlashEl.classList.add("visible"),window.clearTimeout(this.damageTimeout),this.damageTimeout=window.setTimeout(()=>{this.damageFlashEl.classList.remove("visible")},240)}populateTeaser(t){if(t==="ACT3_UFO"){this.teaserEyebrowEl.textContent="Act II Complete · Next Act Locked",this.teaserTitleEl.textContent="ACT 3: FIRST CONTACT",this.teaserCopyEl.textContent="The gunsmoke barely settles before the sky hums louder than the engine. Searchlights pierce the rain—and they aren't police.",this.teaserHintEl.textContent="Press R to replay Act 2",this.replayBtnEl.textContent="Replay Act 2";return}if(t==="ACT4_GLITCH"){this.teaserEyebrowEl.textContent="Reality Integrity: 0%",this.teaserTitleEl.textContent="ACT 4: AI-SLOP APOCALYPSE",this.teaserCopyEl.textContent="The mothership erupts in green pixels. The Don's fedora dissolves into polygons. Five stars wasn't a rating—it was a prompt.",this.teaserHintEl.textContent="Press R to replay Act 3",this.replayBtnEl.textContent="Replay Act 3";return}this.teaserEyebrowEl.textContent="Shift Over · Next Act Locked",this.teaserTitleEl.textContent="ACT 2: THE SETUP",this.teaserCopyEl.textContent="The streetlamps flicker dead. Three black sedans block the avenue. Whatever Mr. Grey signed tonight, you are no longer just the wheelman.",this.teaserHintEl.textContent="Press R to replay Act 1",this.replayBtnEl.textContent="Replay Act 1"}renderStats(){const t=this.gameState.rating,e=this.gameState.state==="ACT3_UFO"||this.gameState.state==="ACT4_GLITCH";this.ratingValueEl.textContent=this.gameState.ratingOverride&&e?this.gameState.ratingOverride:`${t.toFixed(1)} ★`;const i=e?5:Math.round(t);this.starEls.forEach((n,s)=>{n.classList.toggle("filled",s<i)}),this.cashEl.textContent=`$${this.gameState.cash}`,this.gameState.ratingTag&&(this.gameState.state==="ACT2_HITMAN"||e)?(this.ratingTagEl.textContent=this.gameState.ratingTag,this.ratingTagEl.classList.remove("hidden")):this.ratingTagEl.classList.add("hidden")}updateAct4(t){this.renderStats();const e=t.stage==="STAGE2_CORE";this.fareProgressEl.textContent=e?t.coreExposed?"CORE EXPOSED":`NODES ${t.nodesRemaining} / 3`:`DRONES ${t.dronesRemaining}`;const i=t.mode==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.radioWidgetEl.classList.toggle("fps-hidden",i),this.compassCardEl.classList.toggle("hidden",e||i),this.bossBarEl.classList.toggle("hidden",!e),e&&(this.bossNameEl.textContent=t.coreExposed?"THE PROMPT CORE [EXPOSED]":"THE PROMPT CORE [SHIELDED]",this.bossHpTextEl.textContent=`${t.coreHp} / ${t.coreMaxHp}`,this.bossHpFillEl.style.width=`${Math.max(0,t.coreHp/t.coreMaxHp*100)}%`),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=e?t.coreExposed?"Shatter the Prompt Core!":`Destroy ${t.nodesRemaining} Hallucination Nodes`:`Purge glitch drones (${t.dronesRemaining})`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=String(t.ammo);const n=t.isReloading||t.ammo<=6;n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=e?t.coreExposed?`CORE HP: ${t.coreHp}`:`NODES: ${t.nodesRemaining}`:`DRONES: ${t.dronesRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; E Exit Cab &bull; M Mute &bull; N Ending &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/122*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,a=Math.sin(t.taxiHeading),r=Math.cos(t.taxiHeading),l=n*a+s*r,c=n*-r+s*a,d=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${d.toFixed(1)}deg)`;const h=this.compassArrowEl.querySelector("path");h&&h.setAttribute("fill","#ff3da6"),this.compassLabelEl.textContent="Core",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}updateAct3(t){this.renderStats(),this.updateComboDisplay();const e=t.stage==="BOSS";this.fareProgressEl.textContent=e?"BOSS FIGHT":`PYLONS ${t.pylonsRemaining} / 3`;const i=t.mode==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.radioWidgetEl.classList.toggle("fps-hidden",i),this.compassCardEl.classList.toggle("hidden",e||i),this.overdriveBadgeEl.classList.toggle("hidden",t.overdriveRemaining<=0),this.bossBarEl.classList.toggle("hidden",!e),e&&(this.bossNameEl.textContent=t.bossName,this.bossHpTextEl.textContent=`${t.bossHp} / ${t.bossMaxHp}`,this.bossHpFillEl.style.width=`${Math.max(0,t.bossHp/t.bossMaxHp*100)}%`),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=e?"Defeat Don Corleone Prime":`UFO Shields: ${Math.round(t.ufoHp/t.ufoMaxHp*100)}%`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=t.overdriveRemaining>0?"∞":String(t.ammo);const n=t.overdriveRemaining<=0&&(t.isReloading||t.ammo<=6);n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=e?`BOSS HP: ${t.bossHp}`:`PYLONS: ${t.pylonsRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; E Exit Cab &bull; N Next Act &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/160*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,a=Math.sin(t.taxiHeading),r=Math.cos(t.taxiHeading),l=n*a+s*r,c=n*-r+s*a,d=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${d.toFixed(1)}deg)`;const h=this.compassArrowEl.querySelector("path");h&&h.setAttribute("fill","#28ff99"),this.compassLabelEl.textContent=e?"Boss":"UFO",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}updateAct2(t){this.renderStats(),this.updateComboDisplay();const e=Math.min(t.contractIndex+1,t.totalContracts);this.fareProgressEl.textContent=`HIT ${e} / ${t.totalContracts}`;const i=t.phase==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.radioWidgetEl.classList.toggle("fps-hidden",i),this.compassCardEl.classList.toggle("hidden",i&&!t.contractCleared),this.overdriveBadgeEl.classList.toggle("hidden",t.overdriveRemaining<=0),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=t.contractCleared?"Return to cab [E]":i?`Eliminate targets (${t.targetsRemaining})`:`Hit · ${t.contractLocation}`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=t.overdriveRemaining>0?"∞":String(t.ammo);const n=t.overdriveRemaining<=0&&(t.isReloading||t.ammo<=6);n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=t.contractCleared?"AREA CLEAR":`TARGETS: ${t.targetsRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; E Exit Cab &bull; N Next Act &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/160*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,a=Math.sin(t.taxiHeading),r=Math.cos(t.taxiHeading),l=n*a+s*r,c=n*-r+s*a,d=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${d.toFixed(1)}deg)`;const h=this.compassArrowEl.querySelector("path");h&&h.setAttribute("fill","#ff2e44"),this.compassLabelEl.textContent="Contract",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}update(t){this.renderStats(),this.updateComboDisplay();const e=Math.round(t.speedKmh),i=t.maxDisplayKmh??175;this.speedNumEl.textContent=String(e),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/i*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting),t.gear!==void 0&&t.rpm!==void 0&&this.updateGearRpm(t.gear,t.rpm,t.vehicleName);const n=t.passenger,s=Math.min(n.fareIndex+1,n.totalFares);this.fareProgressEl.textContent=`FARE ${s} / ${n.totalFares}`;const a=n.phase==="DROPOFF";this.objectiveBadgeEl.classList.toggle("dropoff",a),this.objectiveTextEl.textContent=n.phase==="COMPLETE"?"Shift complete":a?`Drop off · ${n.targetLabel}`:`Pickup · ${n.targetLabel}`;const r=n.targetX-t.taxiX,l=n.targetZ-t.taxiZ,c=Math.sin(t.taxiHeading),d=Math.cos(t.taxiHeading),h=r*c+l*d,u=r*-d+l*c,p=Math.atan2(u,h)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${p.toFixed(1)}deg)`;const g=this.compassArrowEl.querySelector("path");if(g&&g.setAttribute("fill",a?"#f5b942":"#4de3ff"),this.compassLabelEl.textContent=a?"Dropoff":"Pickup",this.compassDistEl.textContent=`${Math.round(n.distance)}m`,a){const x=Math.ceil(n.timerRemaining),m=String(Math.floor(x/60)).padStart(2,"0"),f=String(x%60).padStart(2,"0");this.timerPillEl.textContent=`${m}:${f}`,this.timerPillEl.classList.remove("hidden"),this.timerPillEl.classList.toggle("urgent",x<=10)}else this.timerPillEl.classList.add("hidden");this.slowdownPillEl.classList.toggle("visible",n.tooFastInZone)}}class rv{id="FREE_ROAM";deps;smokeTimer=0;lightUpdateTimer=0;maxSpeedKmh=0;lastGear=1;nearestLamps=[];constructor(t){this.deps=t}enter(){this.reset();const t=this.deps.taxi.getVehicleSpec();this.deps.hud.showToast(`FREE ROAM — ${t.name} (${t.drivetrain}) · Press [V] to swap cars`,"info")}reset(){this.deps.taxi.reset(0,0,0),this.deps.cityChaos.reset(),this.deps.cityChaos.updateNavChevron(this.deps.taxi.root.position,0,0,5104639,0,!1),this.deps.particles.clear(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.smokeTimer=0,this.maxSpeedKmh=0,this.lastGear=1,this.updateStreetlightPool()}update(t){const{input:e,taxi:i,city:n,cityChaos:s,particles:a,audio:r,cameraRig:l,hud:c,gameState:d}=this.deps;d.tickCombo(t);const h=e.getDriveInput(),u=i.update(t,h,n.aabbs),p=i.getVehicleSpec();u.speedKmh>this.maxSpeedKmh&&(this.maxSpeedKmh=u.speedKmh),u.gear>this.lastGear&&h.throttle>0&&u.speedMs>6&&r.playGearShift(),this.lastGear=u.gear,u.boostJustTriggered&&(r.playBoostWhoosh(),l.addShake(.22)),u.driftCompletedPoints>0&&(d.addComboScore("DRIFT",u.driftCompletedPoints,"gold"),r.playComboUp(d.combo)),u.isBoosting&&(a.emitExhaustFlame(u.rearLeftWorld.x,u.rearLeftWorld.y+.16,u.rearLeftWorld.z,i.vx,i.vz),a.emitExhaustFlame(u.rearRightWorld.x,u.rearRightWorld.y+.16,u.rearRightWorld.z,i.vx,i.vz)),s.updateDriving(t,i,u.isBoosting),s.updateNavChevron(i.root.position,0,0,5104639,0,!1);for(const g of u.collisions)a.emitCollisionSparks(g.point.x,.2,g.point.z,g.normal.x,g.normal.z),r.playCollision(g.impactSpeed),l.addShake(Math.min(1,g.impactSpeed/18));if(u.driftIntensity>.16&&u.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,a.emitDriftSmoke(u.rearLeftWorld.x,u.rearLeftWorld.y,u.rearLeftWorld.z,i.vx,i.vz,u.driftIntensity),a.emitDriftSmoke(u.rearRightWorld.x,u.rearRightWorld.y,u.rearRightWorld.z,i.vx,i.vz,u.driftIntensity);else this.smokeTimer=0;this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.12,this.updateStreetlightPool()),r.updateVehicleAudio(u.speedKmh,Math.max(h.throttle,h.brake),u.driftIntensity,!0,u.isBoosting,u.rpm,p.enginePitchScale),l.updateChase(t,i.root.position,i.heading,u.speedMs,u.isBoosting,i.vx,i.vz),c.updateFreeRoam({speedKmh:u.speedKmh,maxSpeedKmh:this.maxSpeedKmh,driftIntensity:u.driftIntensity,boostCharge:u.boostCharge,isBoosting:u.isBoosting,gear:u.gear,rpm:u.rpm,vehicle:p,cameraModeLabel:l.getViewModeLabel()})}exit(){this.deps.audio.updateVehicleAudio(0,0,0,!1)}updateStreetlightPool(){const t=this.deps.taxi.root.position.x,e=this.deps.taxi.root.position.z,i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const a=i[s],r=a.x-t,l=a.z-e;this.nearestLamps.push({anchor:a,distSq:r*r+l*l})}this.nearestLamps.sort((s,a)=>s.distSq-a.distSq);for(let s=0;s<n.length;s++){const a=this.nearestLamps[s];a&&n[s].position.set(a.anchor.x,a.anchor.y,a.anchor.z)}}}class lv{id="ACT1_TAXI";deps;smokeTimer=0;ratingPenaltyCooldown=0;lightUpdateTimer=0;animTime=0;lastGear=1;nearestLamps=[];constructor(t){this.deps=t}enter(){this.deps.passengers.setVisible(!0),this.reset(),this.deps.hud.showToast("Follow the cyan beam to pick up your first fare","info")}reset(){this.deps.taxi.reset(0,0,0),this.deps.cityChaos.reset(),this.deps.particles.clear(),this.deps.passengers.reset(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.smokeTimer=0,this.ratingPenaltyCooldown=0,this.updateStreetlightPool()}update(t){this.animTime+=t;const{input:e,taxi:i,city:n,cityChaos:s,particles:a,audio:r,passengers:l,cameraRig:c,hud:d,gameState:h}=this.deps;h.tickCombo(t);const u=e.getDriveInput(),p=i.update(t,u,n.aabbs),g=i.getVehicleSpec();p.gear>this.lastGear&&u.throttle>0&&p.speedMs>6&&r.playGearShift(),this.lastGear=p.gear,p.boostJustTriggered&&(r.playBoostWhoosh(),c.addShake(.22)),p.driftCompletedPoints>0&&(h.addComboScore("DRIFT",p.driftCompletedPoints,"gold"),r.playComboUp(h.combo)),p.isBoosting&&(a.emitExhaustFlame(p.rearLeftWorld.x,p.rearLeftWorld.y+.16,p.rearLeftWorld.z,i.vx,i.vz),a.emitExhaustFlame(p.rearRightWorld.x,p.rearRightWorld.y+.16,p.rearRightWorld.z,i.vx,i.vz)),s.updateDriving(t,i,p.isBoosting),this.ratingPenaltyCooldown>0&&(this.ratingPenaltyCooldown-=t);for(const m of p.collisions)if(a.emitCollisionSparks(m.point.x,.2,m.point.z,m.normal.x,m.normal.z),r.playCollision(m.impactSpeed),c.addShake(Math.min(1,m.impactSpeed/18)),l.notifyCollision(m.impactSpeed),h.events.emit("taxi:collision",{impactSpeed:m.impactSpeed,point:m.point,normal:m.normal}),m.impactSpeed>6.8&&this.ratingPenaltyCooldown<=0){const f=m.impactSpeed>15?-.35:-.2,M=h.adjustRating(f);this.ratingPenaltyCooldown=1,M<0&&(d.flashRating("hurt"),d.showToast(`Rough driving! Rating ${M.toFixed(1)} ★`,"warn"))}if(p.driftIntensity>.16&&p.speedMs>4){this.smokeTimer+=t;const m=.028;for(;this.smokeTimer>=m;)this.smokeTimer-=m,a.emitDriftSmoke(p.rearLeftWorld.x,p.rearLeftWorld.y,p.rearLeftWorld.z,i.vx,i.vz,p.driftIntensity),a.emitDriftSmoke(p.rearRightWorld.x,p.rearRightWorld.y,p.rearRightWorld.z,i.vx,i.vz,p.driftIntensity)}else this.smokeTimer=0;l.update(t,i.root.position,p.speedMs,m=>{i.setOccupied(m)}),this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.12,this.updateStreetlightPool()),r.updateVehicleAudio(p.speedKmh,Math.max(u.throttle,u.brake),p.driftIntensity,!0,p.isBoosting,p.rpm,g.enginePitchScale),c.updateChase(t,i.root.position,i.heading,p.speedMs,p.isBoosting,i.vx,i.vz);const x=l.getSnapshot(i.root.position);s.updateNavChevron(i.root.position,x.targetX,x.targetZ,x.phase==="DROPOFF"?16763210:5104639,this.animTime,x.phase!=="COMPLETE"),d.update({speedKmh:p.speedKmh,driftIntensity:p.driftIntensity,boostCharge:p.boostCharge,isBoosting:p.isBoosting,gear:p.gear,rpm:p.rpm,vehicleName:g.shortName,maxDisplayKmh:g.maxDisplayKmh,taxiHeading:i.heading,taxiX:i.root.position.x,taxiZ:i.root.position.z,passenger:x})}exit(){this.deps.passengers.setVisible(!1),this.deps.audio.updateVehicleAudio(0,0,0,!1)}updateStreetlightPool(){const t=this.deps.taxi.root.position.x,e=this.deps.taxi.root.position.z,i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const a=i[s],r=a.x-t,l=a.z-e;this.nearestLamps.push({anchor:a,distSq:r*r+l*l})}this.nearestLamps.sort((s,a)=>s.distSq-a.distSq);for(let s=0;s<n.length;s++){const a=this.nearestLamps[s];a&&n[s].position.set(a.anchor.x,a.anchor.y,a.anchor.z)}}}const Ei=[{title:"Alleyway Snitch",location:"5th & Mercer",briefing:'"He sold your plate to the Syndicate. Park by the crimson beacon and finish it."',payout:150,weirdnessGain:2,ratingTag:"NO WITNESSES",parkX:0,parkZ:28,arenaX:0,arenaZ:48,cover:[{x:-4.2,z:42.5,w:2.4,h:1.25,d:1.3,kind:"crate"},{x:4.5,z:44.5,w:2.8,h:1.35,d:1.5,kind:"dumpster"},{x:-2,z:51.5,w:2.5,h:1.25,d:1.25,kind:"crate"},{x:5.2,z:53,w:2.2,h:1.2,d:1.2,kind:"crate"}],enemies:[{x:-3.8,z:46.5,hp:70},{x:3.8,z:47.2,hp:70},{x:.2,z:52.2,hp:80},{x:6.2,z:49.5,hp:65,isFlanker:!0}]},{title:"Neon Corner Ambush",location:"Velvet Crossroads",briefing:`"Five shooters waiting in the rain. Use the dumpsters—don't drop your stars."`,payout:250,weirdnessGain:2,ratingTag:"CLEAN HIT",parkX:30,parkZ:48,arenaX:48,arenaZ:48,cover:[{x:41.5,z:44.2,w:1.4,h:1.25,d:2.4,kind:"crate"},{x:42.5,z:52,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:48,z:46.5,w:2,h:1.25,d:1.4,kind:"crate"},{x:52.5,z:43.2,w:2.6,h:1.35,d:1.5,kind:"dumpster"},{x:53,z:52.8,w:2.2,h:1.25,d:1.4,kind:"crate"},{x:55.2,z:48,w:1.4,h:1.25,d:2.5,kind:"crate"}],enemies:[{x:45.2,z:43.5,hp:75},{x:45.8,z:53.2,hp:75},{x:50.8,z:45,hp:80,isFlanker:!0},{x:51.5,z:51.4,hp:80},{x:54,z:48,hp:90,isFlanker:!0}]},{title:"Syndicate Captain",location:"Midnight Plaza",briefing:'"The Captain himself. Four guards and a steel vest. Ends tonight."',payout:500,weirdnessGain:3,ratingTag:"5★ HITMAN",parkX:-30,parkZ:0,arenaX:-48,arenaZ:0,cover:[{x:-41.5,z:-3.8,w:1.4,h:1.25,d:2.6,kind:"crate"},{x:-41.5,z:4,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:-47.5,z:-5.2,w:2.4,h:1.25,d:1.4,kind:"crate"},{x:-47.5,z:5.2,w:2.4,h:1.25,d:1.4,kind:"crate"},{x:-53.2,z:-2.8,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:-53.2,z:2.8,w:1.5,h:1.35,d:2.8,kind:"dumpster"}],enemies:[{x:-45.5,z:-5.8,hp:85},{x:-45.5,z:5.8,hp:85},{x:-51.5,z:-5.2,hp:90,isFlanker:!0},{x:-51.5,z:5.2,hp:90,isFlanker:!0},{x:-52,z:0,hp:260,isBoss:!0}]}];function cv(){return new Pe({uniforms:{uColor:{value:new tt(16723524)},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 1.8);
        float verticalFade = pow(max(1.0 - vUv.y, 0.001), 2.1);
        float pulse = 0.72 + 0.28 * sin(uTime * 4.2 + vUv.y * 6.0);
        float alpha = clamp(fresnel * verticalFade * pulse * 0.24, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function Ka(o,t,e,i,n,s,a,r){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,d=Math.abs(s)>1e-6?1/s:1e9,h=(a.minX-o)*l,u=(a.maxX-o)*l,p=(0-t)*c,g=(a.height-t)*c,x=(a.minZ-e)*d,m=(a.maxZ-e)*d,f=Math.max(Math.min(h,u),Math.min(p,g),Math.min(x,m)),M=Math.min(Math.max(h,u),Math.max(p,g),Math.max(x,m));return M>=0&&f<=M&&f<=r?f>=0?f:0:null}class hv{id="ACT2_HITMAN";deps;worldGroup=new Rt;arenaGroup=new Rt;tracerGroup=new Rt;pickupGroup=new Rt;beaconGroup=new Rt;beaconBeamMat;beaconOuterRing;beaconOuterMat;beaconInnerRing;beaconInnerMat;beaconLight;weaponRoot=new Rt;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;phase="DRIVING";contractIndex=0;contractCleared=!1;enemies=[];coverAABBs=[];allSolidAABBs=[];tracers=[];cashPickups=[];barrels=[];hitstopTimer=0;playerX=0;playerZ=0;playerYaw=0;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;muzzleFlashTimer=0;fpsShakeTrauma=0;animTime=0;smokeTimer=0;lightUpdateTimer=0;ratingPenaltyCooldown=0;completeDelayTimer=-1;nearestLamps=[];tmpOrigin=new I;tmpDir=new I;tmpEnd=new I;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.arenaGroup),this.worldGroup.add(this.tracerGroup),this.worldGroup.add(this.pickupGroup),this.beaconBeamMat=cv();const e=new L(new wt(.65,1.5,18,24,1,!0),this.beaconBeamMat);e.position.y=9,this.beaconGroup.add(e),this.beaconOuterMat=new Ht({color:16723524,transparent:!0,opacity:.62,side:Me,blending:ve,depthWrite:!1}),this.beaconOuterRing=new L(new Ii(4.1,4.55,40),this.beaconOuterMat),this.beaconOuterRing.rotation.x=-Math.PI/2,this.beaconOuterRing.position.y=.08,this.beaconGroup.add(this.beaconOuterRing),this.beaconInnerMat=new Ht({color:16739194,transparent:!0,opacity:.32,side:Me,blending:ve,depthWrite:!1}),this.beaconInnerRing=new L(new Ii(2.9,3.08,40),this.beaconInnerMat),this.beaconInnerRing.rotation.x=-Math.PI/2,this.beaconInnerRing.position.y=.085,this.beaconGroup.add(this.beaconInnerRing),this.beaconLight=new Mi(16723524,14,20,1.7),this.beaconLight.position.y=2.6,this.beaconGroup.add(this.beaconLight),this.worldGroup.add(this.beaconGroup),this.deps.scene.add(this.worldGroup);const{muzzleFlash:i,muzzleLight:n}=this.buildTommyGunViewmodel();this.muzzleFlashMesh=i,this.muzzleLight=n,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGunViewmodel(){const t=new nt({color:2501688,roughness:.32,metalness:.82}),e=new nt({color:1448226,roughness:.45,metalness:.72}),i=new nt({color:6042653,roughness:.62,metalness:.08}),n=new nt({color:13935690,roughness:.35,metalness:.8}),s=new L(new et(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const a=new L(new wt(.018,.022,.46,10),e);a.rotation.x=Math.PI/2,a.position.set(0,.012,-.5),this.weaponRoot.add(a);for(let M=0;M<6;M++){const v=new L(new wt(.026,.026,.012,10),t);v.rotation.x=Math.PI/2,v.position.set(0,.012,-.34-M*.026),this.weaponRoot.add(v)}const r=new L(new wt(.024,.024,.075,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.012,-.74),this.weaponRoot.add(r);const l=new L(new wt(.095,.095,.072,16),e);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new L(new wt(.025,.025,.078,12),n);c.rotation.x=Math.PI/2,c.position.set(0,-.11,-.2),this.weaponRoot.add(c);const d=new L(new et(.068,.11,.28),i);d.position.set(0,-.04,.2),d.rotation.x=-.14,this.weaponRoot.add(d);const h=new L(new et(.044,.135,.055),i);h.position.set(0,-.095,-.46),h.rotation.x=.2,this.weaponRoot.add(h);const u=new L(new et(.012,.036,.018),n);u.position.set(0,.052,-.71),this.weaponRoot.add(u);const p=new L(new et(.055,.025,.022),t);p.position.set(0,.058,.06),this.weaponRoot.add(p);const g=new $i(.14,0),x=new Ht({color:16765546,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}),m=new L(g,x);m.scale.set(.95,.95,2.2),m.position.set(0,.012,-.82),m.visible=!1,this.weaponRoot.add(m);const f=new Mi(16758861,0,8.5,2);return f.position.set(0,.04,-.9),this.weaponRoot.add(f),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:m,muzzleLight:f}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.hud.showDialogue("Act II · The Setup",Ei[0].briefing),this.deps.hud.showToast("Drive to the crimson contract beacon","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateShootoutTension(!1,0),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearDynamicEntities()}reset(){this.clearDynamicEntities(),this.contractIndex=0,this.contractCleared=!1,this.phase="DRIVING",this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.completeDelayTimer=-1,this.ratingPenaltyCooldown=0,this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=56,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.taxi.reset(0,0,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.deps.hud.setFlatlinedVisible(!1),this.setupContract(0),this.updateStreetlightPool()}getSnapshot(){const t=Ei[Math.min(this.contractIndex,Ei.length-1)],e=this.deps.taxi.root.position,i=this.phase==="DRIVING",n=i?t.parkX:this.contractCleared?e.x:t.arenaX,s=i?t.parkZ:this.contractCleared?e.z:t.arenaZ,a=i?e.x:this.playerX,r=i?e.z:this.playerZ,l=Math.hypot(a-n,r-s),c=i&&Math.hypot(e.x-t.parkX,e.z-t.parkZ)<=9.5&&this.deps.taxi.getSpeedMs()<12.5,d=this.phase==="ON_FOOT"&&this.contractCleared&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<=6.2,h=c?"PRESS [E] TO EXIT CAB":d?"PRESS [E] TO RETURN TO CAB":"";let u=0;for(const p of this.enemies)p.alive&&u++;return{phase:this.phase,contractIndex:this.contractIndex,totalContracts:Ei.length,contractTitle:t.title,contractLocation:t.location,targetX:n,targetZ:s,distance:l,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,targetsRemaining:u,contractCleared:this.contractCleared,canToggleCab:c||d,promptText:h,speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:e.x,taxiZ:e.z,boostCharge:this.deps.taxi.boostCharge,isBoosting:this.deps.taxi.isBoosting,overdriveRemaining:this.deps.gameState.overdriveRemaining}}clearDynamicEntities(){this.arenaGroup.clear(),this.tracerGroup.clear(),this.pickupGroup.clear(),this.enemies.length=0,this.coverAABBs.length=0,this.tracers.length=0,this.cashPickups.length=0,this.barrels.length=0,this.rebuildSolidAABBs()}rebuildSolidAABBs(){this.allSolidAABBs=[...this.deps.city.aabbs,...this.coverAABBs]}setupContract(t){this.clearDynamicEntities(),this.contractIndex=t,this.contractCleared=!1;const e=Ei[t];this.beaconGroup.position.set(e.parkX,0,e.parkZ),this.beaconGroup.visible=!0;const i=new nt({color:6111529,roughness:.78,metalness:.08}),n=new nt({color:3876888,roughness:.82,metalness:.1}),s=new nt({color:2507068,roughness:.56,metalness:.45}),a=new nt({color:1448224,roughness:.7,metalness:.25});for(const u of e.cover){const p=new L(new et(u.w,u.h,u.d),u.kind==="dumpster"?s:i);p.position.set(u.x,u.h*.5,u.z),p.castShadow=!0,p.receiveShadow=!0,this.arenaGroup.add(p);const g=new L(new et(u.w+.1,.12,u.d+.1),u.kind==="dumpster"?a:n);g.position.set(u.x,u.h+.04,u.z),this.arenaGroup.add(g),this.coverAABBs.push({minX:u.x-u.w*.5,maxX:u.x+u.w*.5,minZ:u.z-u.d*.5,maxZ:u.z+u.d*.5,height:u.h})}this.rebuildSolidAABBs();for(const u of e.enemies)this.spawnMobster(u);const r=new wt(.46,.48,1.15,12),l=new nt({color:13378088,emissive:new tt(5900296),emissiveIntensity:.45,roughness:.42,metalness:.35}),c=new wt(.49,.49,.16,12),d=new Ht({color:16765514}),h=[[e.arenaX-3.2,e.arenaZ-1.5],[e.arenaX+3.2,e.arenaZ-.8],[e.arenaX+.5,e.arenaZ+2.8]];for(const[u,p]of h){const g=new L(r,l);g.position.set(u,.58,p),g.castShadow=!0;const x=new L(c,d);x.position.y=.08,g.add(x),this.arenaGroup.add(g),this.barrels.push({mesh:g,x:u,z:p,exploded:!1})}}spawnMobster(t){const e=new Rt,i=t.isBoss?1.24:1,n=new nt({color:t.isBoss?3872032:1580070,roughness:.62,metalness:.18}),s=new nt({color:t.isBoss?7022645:2765122,emissive:new tt(t.isBoss?3804182:725019),emissiveIntensity:.45,roughness:.55}),a=new Ht({color:16723524}),r=new nt({color:1843240,roughness:.35,metalness:.8}),l=new L(new wt(.28,.44,1.38,10),n);l.position.y=.69,l.castShadow=!0,e.add(l);const c=new L(new et(.76,.24,.34),s);c.position.y=1.28,c.castShadow=!0,e.add(c);const d=new L(new ze(.2,10,10),n);d.position.y=1.56,e.add(d);const h=new ze(.036,6,6),u=new L(h,a);u.position.set(.075,1.58,.17),e.add(u);const p=new L(h,a);p.position.set(-.075,1.58,.17),e.add(p);const g=new L(new wt(.35,.35,.045,12),s);g.position.y=1.69,e.add(g);const x=new L(new wt(.18,.22,.18,10),n);x.position.y=1.79,e.add(x);const m=new L(new et(.09,.11,.68),r);m.position.set(-.34,1.18,.34),e.add(m);const f=new L(new ze(.12,8,8),new Ht({color:16755251,transparent:!0,opacity:.95,blending:ve}));f.position.set(-.34,1.18,.72),f.visible=!1,e.add(f);let M,v;if(t.isBoss){M=new Rt,M.position.set(0,2.25,0);const y=new L(new Ue(1.35,.16),new Ht({color:724502,side:Me}));M.add(y),v=new L(new Ue(1.26,.1),new Ht({color:16723524,side:Me})),v.position.z=.01,M.add(v),e.add(M)}e.scale.setScalar(i),e.position.set(t.x,0,t.z),this.arenaGroup.add(e),this.enemies.push({group:e,muzzleGlint:f,muzzleWorld:new I,hpBarFill:v,hpBarGroup:M,x:t.x,z:t.z,hp:t.hp,maxHp:t.hp,alive:!0,isBoss:!!t.isBoss,isFlanker:!!t.isFlanker,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.5,fireCooldown:.9+Math.random()*1.1,telegraphTimer:0,deathTilt:0,flashTimer:0,bodyMat:n})}handleInteract(){if(this.deps.gameState.state!=="ACT2_HITMAN"||this.phase==="DEAD")return;const t=Ei[this.contractIndex],e=this.deps.taxi.root.position;this.phase==="DRIVING"?Math.hypot(e.x-t.parkX,e.z-t.parkZ)<=9.5&&this.deps.taxi.getSpeedMs()<12.5&&this.exitCab():this.phase==="ON_FOOT"&&this.contractCleared&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<=6.2&&this.returnToCab()}exitCab(){const t=Ei[this.contractIndex],e=this.deps.taxi;e.vx=0,e.vz=0,e.forwardSpeed=0,e.lateralSpeed=0,e.driftIntensity=0;const i=Math.cos(e.heading),n=-Math.sin(e.heading);this.playerX=e.root.position.x+i*2.5,this.playerZ=e.root.position.z+n*2.5,this.resolveCircleCollisions(.55);const s=t.arenaX-this.playerX,a=t.arenaZ-this.playerZ;this.playerYaw=Math.atan2(-s,-a),this.playerPitch=0,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=66,this.deps.camera.updateProjectionMatrix(),this.phase="ON_FOOT",this.beaconGroup.visible=!1,this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas),this.deps.hud.showToast("Eliminate all targets · Left Click Shoot · F Reload","warn")}returnToCab(){if(this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.phase="DRIVING",this.deps.camera.fov=56,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.contractIndex+1>=Ei.length){this.deps.hud.showToast("All contracts cleared — something watches from above...","gold"),this.deps.gameState.triggerNextActTeaser();return}this.setupContract(this.contractIndex+1);const t=Ei[this.contractIndex];this.deps.hud.showDialogue(`Contract ${this.contractIndex+1} · ${t.title}`,t.briefing),this.deps.hud.showToast(`Head to ${t.location} (crimson beacon)`,"warn")}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT2_HITMAN"||this.phase!=="ON_FOOT"||t.button===0&&(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT2_HITMAN"||this.phase!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.25,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.phase!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;if(this.ammo<=0){this.startReload();return}const t=this.deps.gameState.overdriveRemaining>0;t||this.ammo--,this.fireCooldown=t?.058:.11,this.muzzleFlashTimer=.05,this.recoilKick=Math.min(.12,this.recoilKick+(t?.048:.072)),this.recoilPitch+=(t?.011:.018)+(Math.random()-.5)*.004,this.fpsShakeTrauma=Math.min(.7,this.fpsShakeTrauma+.25),this.deps.audio.playGunshot();const e=Math.cos(this.playerYaw),i=-Math.sin(this.playerYaw),n=this.muzzleTipAnchor.getWorldPosition(new I);this.deps.particles.emitShellSpark(n.x-this.tmpDir.x*.2,n.y-.04,n.z-this.tmpDir.z*.2,e,i),!t&&this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);let s=90;for(const h of this.allSolidAABBs){const u=Ka(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,h,s);u!==null&&u<s&&(s=u)}let a=null,r=s,l=!1;for(const h of this.enemies){if(!h.alive)continue;const u=h.isBoss?1.24:1,p=.52*u,g=1.92*u,x=this.tmpOrigin.x-h.x,m=this.tmpOrigin.z-h.z,f=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(f<1e-6)continue;const M=2*(x*this.tmpDir.x+m*this.tmpDir.z),v=x*x+m*m-p*p,y=M*M-4*f*v;if(y<0)continue;const R=(-M-Math.sqrt(y))/(2*f);if(R<0||R>=r)continue;const b=this.tmpOrigin.y+this.tmpDir.y*R;b>=0&&b<=g&&(r=R,a=h,l=b>=1.38*u)}let c=null;for(const h of this.barrels){if(h.exploded)continue;const u=this.tmpOrigin.x-h.x,p=this.tmpOrigin.y-.6,g=this.tmpOrigin.z-h.z,x=u*this.tmpDir.x+p*this.tmpDir.y+g*this.tmpDir.z,m=u*u+p*p+g*g-.72*.72,f=x*x-m;if(f>=0){const M=-x-Math.sqrt(f);M>=0&&M<r&&(r=M,c=h,a=null)}}const d=this.muzzleTipAnchor.getWorldPosition(new I);if(c)this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,r),this.detonateBarrel(c);else if(a){this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,r);const h=l?58:30;this.damageMobster(a,h,this.tmpEnd,-this.tmpDir.x,-this.tmpDir.z,l)}else this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,s),this.deps.cityChaos.hitPropByRay(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,s),s<89.5&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.55),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z);this.spawnTracer(d,this.tmpEnd,t?3532543:16769126,.085,t?.032:.024)}detonateBarrel(t){t.exploded=!0,t.mesh.visible=!1,this.hitstopTimer=.062,this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.72),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(t.x,.9,t.z,1,.52,.14,34),this.deps.gameState.addComboScore("BOOM",300,"crimson");const e=new I(t.x,1,t.z);for(const i of this.enemies){if(!i.alive)continue;const n=Math.hypot(i.x-t.x,i.z-t.z);if(n<7.8){const s=n>.01?(t.x-i.x)/n:1,a=n>.01?(t.z-i.z)/n:0;this.damageMobster(i,120,e,s,a,!1)}}}damageMobster(t,e,i,n,s,a=!1){if(t.hp-=e,t.flashTimer=.09,t.x-=n*.45,t.z-=s*.45,t.group.position.set(t.x,0,t.z),this.deps.particles.emitBloodBurst(i.x,i.y,i.z,n,s),this.deps.audio.playHitMarker(),t.hpBarFill){const l=Math.max(0,t.hp/t.maxHp);t.hpBarFill.scale.x=Math.max(.001,l),t.hpBarFill.position.x=-(1-l)*.63}const r=t.hp<=0;if(this.deps.hud.triggerHitMarker(r),r&&t.alive){t.alive=!1,t.muzzleGlint.visible=!1,t.hpBarGroup&&(t.hpBarGroup.visible=!1),this.hitstopTimer=Math.max(this.hitstopTimer,.042),this.fpsShakeTrauma=Math.min(.85,this.fpsShakeTrauma+.28);const l=t.isBoss?"OVERKILL":a?"HEADSHOT":"KILL",c=t.isBoss?500:a?300:200;this.deps.gameState.addComboScore(l,c,t.isBoss?"crimson":"gold"),this.deps.audio.playComboUp(this.deps.gameState.combo),this.spawnCashPickup(t.x,t.z,t.isBoss?120:35),(Math.random()<.45||t.isBoss)&&this.deps.cityChaos.spawnPickup(t.x+.6,t.z+.4),this.enemies.filter(h=>h.alive).length===0&&this.onContractCleared()}}onContractCleared(){this.contractCleared=!0;const t=Ei[this.contractIndex];this.deps.gameState.addCash(t.payout),this.deps.gameState.contractsCompleted=this.contractIndex+1,this.deps.gameState.incrementWeirdness(t.weirdnessGain),this.deps.gameState.ratingTag=t.ratingTag,this.hp=Math.min(this.maxHp,this.hp+35),this.deps.audio.playDropoff(),this.deps.hud.flashRating("boost"),this.deps.hud.showToast(`Contract clear · +$${t.payout} · ${t.ratingTag} · Return to cab [E]`,"gold")}spawnCashPickup(t,e,i){const n=new L(new et(.42,.14,.24),new nt({color:5698189,emissive:new tt(2278750),emissiveIntensity:1.5,roughness:.3}));n.position.set(t,.45,e),this.pickupGroup.add(n),this.cashPickups.push({mesh:n,x:t,z:e,value:i,collected:!1,phase:Math.random()*Math.PI*2})}spawnTracer(t,e,i,n,s){const a=new I().subVectors(e,t),r=a.length();if(r<.1)return;const l=new Ht({color:i,transparent:!0,opacity:.92,blending:ve,depthWrite:!1}),c=new wt(s,s,r,5,1,!0),d=new L(c,l);d.position.copy(t).addScaledVector(a,.5),d.quaternion.setFromUnitVectors(de.DEFAULT_UP,a.normalize()),this.tracerGroup.add(d),this.tracers.push({mesh:d,life:0,maxLife:n,mat:l})}update(t){if(this.animTime+=t,this.deps.gameState.tickCombo(t),this.beaconBeamMat.uniforms.uTime.value=this.animTime,this.hitstopTimer>0){this.hitstopTimer-=t,this.deps.hud.updateAct2(this.getSnapshot());return}const e=t,i=Math.sin(this.animTime*3.8);this.beaconOuterRing.scale.setScalar(.95+i*.06),this.beaconOuterMat.opacity=.48+i*.16,this.beaconInnerRing.scale.setScalar(.93+Math.sin(this.animTime*3.8+1.2)*.07),this.updateTracers(e),this.updateCashPickups(e),this.phase==="DRIVING"?this.updateDrivingPhase(e):this.phase==="ON_FOOT"?this.updateOnFootPhase(e):(this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateShootoutTension(!1,e)),this.completeDelayTimer>0&&(this.completeDelayTimer-=e,this.completeDelayTimer<=0&&this.deps.gameState.triggerNextActTeaser()),this.deps.hud.updateAct2(this.getSnapshot())}updateDrivingPhase(t){const{input:e,taxi:i,cityChaos:n,particles:s,audio:a,cameraRig:r,hud:l,gameState:c}=this.deps;a.updateShootoutTension(!1,t);const d=e.getDriveInput(),h=i.update(t,d,this.allSolidAABBs);h.boostJustTriggered&&(a.playBoostWhoosh(),r.addShake(.22)),h.driftCompletedPoints>0&&(c.addComboScore("DRIFT",h.driftCompletedPoints,"gold"),a.playComboUp(c.combo)),h.isBoosting&&(s.emitExhaustFlame(h.rearLeftWorld.x,h.rearLeftWorld.y+.16,h.rearLeftWorld.z,i.vx,i.vz),s.emitExhaustFlame(h.rearRightWorld.x,h.rearRightWorld.y+.16,h.rearRightWorld.z,i.vx,i.vz)),n.updateDriving(t,i,h.isBoosting);const u=Ei[this.contractIndex];n.updateNavChevron(i.root.position,u.parkX,u.parkZ,16723524,this.animTime,!0),this.ratingPenaltyCooldown>0&&(this.ratingPenaltyCooldown-=t);for(const g of h.collisions)if(s.emitCollisionSparks(g.point.x,.2,g.point.z,g.normal.x,g.normal.z),a.playCollision(g.impactSpeed),r.addShake(Math.min(1,g.impactSpeed/18)),g.impactSpeed>6.8&&this.ratingPenaltyCooldown<=0){const x=c.adjustRating(-.15);this.ratingPenaltyCooldown=1,x<0&&l.flashRating("hurt")}if(h.driftIntensity>.16&&h.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,s.emitDriftSmoke(h.rearLeftWorld.x,h.rearLeftWorld.y,h.rearLeftWorld.z,i.vx,i.vz,h.driftIntensity),s.emitDriftSmoke(h.rearRightWorld.x,h.rearRightWorld.y,h.rearRightWorld.z,i.vx,i.vz,h.driftIntensity);else this.smokeTimer=0;this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.12,this.updateStreetlightPool());const p=i.getVehicleSpec();a.updateVehicleAudio(h.speedKmh,Math.max(d.throttle,d.brake),h.driftIntensity,!0,h.isBoosting,h.rpm,p.enginePitchScale),r.updateChase(t,i.root.position,i.heading,h.speedMs,h.isBoosting,i.vx,i.vz)}updateOnFootPhase(t){const{input:e,camera:i,audio:n,cityChaos:s,gameState:a,hud:r}=this.deps;n.updateVehicleAudio(0,0,0,!1),n.updateShootoutTension(!this.contractCleared,t),s.updateNavChevron(this.deps.taxi.root.position,0,0,16723524,this.animTime,!1),s.updateOnFoot(t,this.playerX,this.playerZ,w=>{w==="REPAIR"?(this.hp=Math.min(this.maxHp,this.hp+35),r.showToast("REPAIR +35 HP","gold")):w==="AMMO"?(this.ammo=this.maxAmmo,this.reloadTimer=0,r.showToast("AMMO REFILLED!","gold")):(a.overdriveRemaining=7,r.showToast("OVERDRIVE! 2x FIRE RATE","info"))});const{dx:l,dy:c}=e.consumeMouseDelta(),d=.0022;this.playerYaw-=l*d,this.playerPitch=Math.max(-.85,Math.min(.85,this.playerPitch-c*d));const h=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),u=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),p=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),g=p?9.2:5.6;let x=-Math.sin(this.playerYaw)*h+Math.cos(this.playerYaw)*u,m=-Math.cos(this.playerYaw)*h-Math.sin(this.playerYaw)*u;const f=Math.hypot(x,m);f>1e-4&&(x=x/f*g,m=m/f*g,this.bobPhase+=t*(p?13:8.5)),this.playerX+=x*t,this.playerZ+=m*t,this.resolveCircleCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-l*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(c*4e-4-this.swayY)*(1-Math.exp(-12*t));const M=f>1e-4?Math.cos(this.bobPhase*.5)*.012:0,v=f>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,y=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.25)*Math.PI):0;this.weaponRoot.position.set(.28+M+this.swayX,-.26-v+this.swayY-y*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-y*.65,this.swayX*2,y*.35);let R=0,b=0;if(this.fpsShakeTrauma>.001){const w=this.fpsShakeTrauma*this.fpsShakeTrauma*.12;R=(Math.random()*2-1)*w,b=(Math.random()*2-1)*w,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+R,1.65+v*.6+b,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,i.rotation.z=0,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ)),this.updateEnemies(t)}updateEnemies(t){const e=this.deps.camera.position;for(const i of this.enemies){if(i.flashTimer>0&&(i.flashTimer-=t,i.bodyMat.emissive.setHex(i.flashTimer>0?16729156:i.isBoss?3804182:0)),!i.alive){i.deathTilt<Math.PI/2-.05&&(i.deathTilt=Math.min(Math.PI/2-.05,i.deathTilt+t*4.5),i.group.rotation.x=-i.deathTilt,i.group.position.y=Math.sin(i.deathTilt)*.2);continue}const n=this.playerX-i.x,s=this.playerZ-i.z,a=Math.hypot(n,s);a>.01&&(i.group.rotation.y=Math.atan2(n,s)),i.hpBarGroup&&i.hpBarGroup.lookAt(e),i.strafeTimer-=t,i.strafeTimer<=0&&(i.strafeDir*=-1,i.strafeTimer=1.2+Math.random()*1.4);const r=i.isFlanker?3.2:i.isBoss?1.8:2.1,l=a>.01?n/a:0,c=a>.01?s/a:1,d=-c*i.strafeDir,h=l*i.strafeDir,u=i.x,p=i.z;i.x+=d*r*t,i.z+=h*r*t,i.isFlanker&&a>11&&(i.x+=l*2.2*t,i.z+=c*2.2*t);for(const g of this.allSolidAABBs){const x=Math.max(g.minX,Math.min(i.x,g.maxX)),m=Math.max(g.minZ,Math.min(i.z,g.maxZ)),f=i.x-x,M=i.z-m;if(f*f+M*M<.65*.65){i.x=u,i.z=p,i.strafeDir*=-1;break}}i.group.position.set(i.x,0,i.z),this.phase==="ON_FOOT"&&a<34&&(i.telegraphTimer>0?(i.telegraphTimer-=t,i.muzzleGlint.visible=!0,i.telegraphTimer<=0&&(i.muzzleGlint.visible=!1,this.enemyFire(i),i.fireCooldown=i.isBoss?.68:1.35+Math.random()*.9)):(i.fireCooldown-=t,i.fireCooldown<=0&&this.hasLineOfSight(i.x,1.35,i.z,this.playerX,1.35,this.playerZ)&&(i.telegraphTimer=.32)))}}hasLineOfSight(t,e,i,n,s,a){const r=n-t,l=s-e,c=a-i,d=Math.hypot(r,l,c);if(d<.1)return!0;const h=r/d,u=l/d,p=c/d;for(const g of this.allSolidAABBs)if(Ka(t,e,i,h,u,p,g,d-.3)!==null)return!1;return!0}enemyFire(t){t.muzzleGlint.getWorldPosition(t.muzzleWorld),this.deps.audio.playEnemyShot();const e=t.isBoss?.05:.095,i=this.playerX+(Math.random()-.5)*e*14,n=1.25+(Math.random()-.5)*.6,s=this.playerZ+(Math.random()-.5)*e*14,a=i-t.muzzleWorld.x,r=n-t.muzzleWorld.y,l=s-t.muzzleWorld.z,c=Math.hypot(a,r,l);if(c<.1)return;const d=a/c,h=r/c,u=l/c;let p=c,g=!1;for(const m of this.allSolidAABBs){const f=Ka(t.muzzleWorld.x,t.muzzleWorld.y,t.muzzleWorld.z,d,h,u,m,p);f!==null&&f<p&&(p=f,g=!0)}const x=new I(t.muzzleWorld.x+d*p,t.muzzleWorld.y+h*p,t.muzzleWorld.z+u*p);this.spawnTracer(t.muzzleWorld,x,16742178,.12,.022),!g&&Math.hypot(x.x-this.playerX,x.z-this.playerZ)<1.15&&this.damagePlayer(t.isBoss?14:8)}damagePlayer(t){this.phase==="ON_FOOT"&&(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.42),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.phase="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0)))}resolveCircleCollisions(t){const e=[...this.allSolidAABBs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),a=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),r=this.playerX-s,l=this.playerZ-a,c=r*r+l*l;if(!(c>=t*t))if(c>1e-6){const d=Math.sqrt(c),h=t-d;this.playerX+=r/d*h,this.playerZ+=l/d*h}else this.playerX+=t}}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}updateCashPickups(t){for(const e of this.cashPickups)e.collected||(e.phase+=t*3.5,e.mesh.position.y=.48+Math.sin(e.phase)*.14,e.mesh.rotation.y+=t*1.8,this.phase==="ON_FOOT"&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<2.2&&(e.collected=!0,e.mesh.visible=!1,this.deps.gameState.addCash(e.value),this.deps.audio.playCashPickup(),this.deps.hud.showToast(`+$${e.value} cash drop`,"gold")))}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const a=i[s],r=a.x-t,l=a.z-e;this.nearestLamps.push({anchor:a,distSq:r*r+l*l})}this.nearestLamps.sort((s,a)=>s.distSq-a.distSq);for(let s=0;s<n.length;s++){const a=this.nearestLamps[s];a&&n[s].position.set(a.anchor.x,a.anchor.y,a.anchor.z)}}}const ke={x:0,y:17.5,z:8},dv=[{x:-9.5,z:8},{x:9.5,z:8},{x:0,z:22}];function kc(o,t){return new Pe({uniforms:{uColor:{value:new tt(o)},uOpacity:{value:t},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 2.2);
        float vertical = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float pulse = 0.8 + 0.2 * sin(uTime * 5.0 + vUv.y * 12.0);
        float alpha = clamp(fresnel * vertical * pulse * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function uv(o,t){return new Pe({uniforms:{uTime:{value:0},uColorA:{value:new tt(o)},uColorB:{value:new tt(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float a = atan(p.y, p.x);
        float swirl = sin(a * 5.0 + r * 14.0 - uTime * 5.2) * 0.5 + 0.5;
        float ring = exp(-pow(max(abs(r - 0.74), 0.001) / 0.14, 2.0));
        float inner = smoothstep(0.92, 0.12, r);
        vec3 col = mix(uColorA, uColorB, swirl * 0.75 + ring * 0.25);
        col += vec3(1.0, 0.85, 0.65) * ring * 0.7;
        float alpha = clamp((inner * (0.45 + 0.45 * swirl) + ring * 0.85) * smoothstep(1.0, 0.78, r), 0.0, 1.0);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function pv(o,t,e,i,n,s,a,r){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,d=Math.abs(s)>1e-6?1/s:1e9,h=(a.minX-o)*l,u=(a.maxX-o)*l,p=(0-t)*c,g=(a.height-t)*c,x=(a.minZ-e)*d,m=(a.maxZ-e)*d,f=Math.max(Math.min(h,u),Math.min(p,g),Math.min(x,m)),M=Math.min(Math.max(h,u),Math.max(p,g),Math.max(x,m));return M>=0&&f<=M&&f<=r?f>=0?f:0:null}class fv{id="ACT3_UFO";deps;worldGroup=new Rt;dynamicGroup=new Rt;tracerGroup=new Rt;ufoGroup=new Rt;ufoSpinRing=new Rt;ufoCoreMesh;ufoCoreMat;ufoTractorMat;ufoLight;ufoHp=360;ufoMaxHp=360;ufoCoreFlash=0;portalGroup=new Rt;portalMats=[];bossGroup=new Rt;bossCoatMat;bossMuzzleGlint;bossX=0;bossZ=18;bossHp=560;bossMaxHp=560;bossAlive=!1;bossFlash=0;bossFireCooldown=1.6;bossTelegraph=0;bossSummonCooldown=6.5;bossShockwaveCooldown=5;bossStrafeDir=1;bossDeathTilt=0;weaponRoot=new Rt;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;pylons=[];minions=[];lasers=[];shockwaves=[];tracers=[];cashBills=[];barrels=[];hitstopTimer=0;mode="DRIVING";stage="INVASION";alienMix=0;lightning=0;lightningTimer=3;glitchIntensity=0;victoryTimer=-1;laserCooldown=2.8;ratingGagTimer=4;ratingGagIndex=0;elapsed=0;playerX=0;playerZ=-20;playerYaw=Math.PI;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;muzzleFlashTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;fpsShakeTrauma=0;smokeTimer=0;lightUpdateTimer=0;nearestLamps=[];tmpOrigin=new I;tmpDir=new I;tmpEnd=new I;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.dynamicGroup),this.worldGroup.add(this.tracerGroup),this.worldGroup.add(this.portalGroup);const e=new nt({color:3885145,roughness:.28,metalness:.85,envMapIntensity:1.4}),i=new L(new wt(7.8,12.2,2.3,32),e);i.castShadow=!0,this.ufoGroup.add(i);const n=new L(new xn(11.8,.55,10,32),e);n.rotation.x=Math.PI/2,n.position.y=-.95,this.ufoGroup.add(n);const s=new L(new ze(5.2,24,16,0,Math.PI*2,0,Math.PI/2),new Xe({color:2112306,emissive:new tt(669730),emissiveIntensity:.85,roughness:.14,metalness:.3,clearcoat:1}));s.position.y=1.1,this.ufoGroup.add(s);const a=new ze(.45,8,8),r=new Ht({color:2686873}),l=new Ht({color:16727462});for(let _=0;_<16;_++){const C=_/16*Math.PI*2,N=new L(a,_%2===0?r:l);N.position.set(Math.cos(C)*11.4,-.78,Math.sin(C)*11.4),this.ufoSpinRing.add(N)}this.ufoGroup.add(this.ufoSpinRing),this.ufoCoreMat=new nt({color:7403775,emissive:new tt(2879231),emissiveIntensity:2.2,roughness:.2}),this.ufoCoreMesh=new L(new ze(2.35,16,12),this.ufoCoreMat),this.ufoCoreMesh.position.y=-1.75,this.ufoGroup.add(this.ufoCoreMesh),this.ufoTractorMat=kc(2686873,.22);const c=new L(new wt(2.6,8.8,17.5,28,1,!0),this.ufoTractorMat);c.position.y=-10,this.ufoGroup.add(c),this.ufoLight=new Mi(2686873,28,42,1.5),this.ufoLight.position.y=-3,this.ufoGroup.add(this.ufoLight),this.ufoGroup.position.set(ke.x,ke.y,ke.z),this.worldGroup.add(this.ufoGroup),this.bossCoatMat=new nt({color:2102566,roughness:.56,metalness:.25});const d=new nt({color:5185078,emissive:new tt(2624022),emissiveIntensity:.5,roughness:.45}),h=new nt({color:16103746,roughness:.28,metalness:.85}),u=new L(new wt(.62,.96,2.55,12),this.bossCoatMat);u.position.y=1.28,u.castShadow=!0,this.bossGroup.add(u);const p=new L(new et(1.75,.55,.78),d);p.position.y=2.4,p.castShadow=!0,this.bossGroup.add(p);const g=new L(new ze(.42,12,12),this.bossCoatMat);g.position.y=2.98,this.bossGroup.add(g);const x=new Ht({color:16762939});for(const _ of[-.15,.15]){const C=new L(new ze(.075,8,8),x);C.position.set(_,3.02,.35),this.bossGroup.add(C)}const m=new L(new wt(.035,.035,.34,8),new nt({color:6042653,roughness:.8}));m.rotation.x=Math.PI/2,m.position.set(.18,2.84,.44),this.bossGroup.add(m);const f=new L(new ze(.055,8,8),new Ht({color:16734754}));f.position.set(.18,2.84,.62),this.bossGroup.add(f);const M=new L(new wt(.95,.95,.09,16),d);M.position.y=3.24,this.bossGroup.add(M);const v=new L(new wt(.42,.52,.42,12),this.bossCoatMat);v.position.y=3.46,this.bossGroup.add(v);const y=new L(new wt(.48,.49,.09,12),h);y.position.y=3.31,this.bossGroup.add(y);const R=new L(new et(.22,.28,1.85),h);R.position.set(-.78,2.05,.88),this.bossGroup.add(R);const b=new L(new wt(.26,.26,.18,12),d);b.rotation.x=Math.PI/2,b.position.set(-.78,1.78,.95),this.bossGroup.add(b),this.bossMuzzleGlint=new L(new ze(.26,8,8),new Ht({color:16762939,transparent:!0,opacity:.95,blending:ve})),this.bossMuzzleGlint.position.set(-.78,2.05,1.85),this.bossMuzzleGlint.visible=!1,this.bossGroup.add(this.bossMuzzleGlint),this.bossGroup.visible=!1,this.worldGroup.add(this.bossGroup);const w=[{x:0,y:2.6,z:19.5,r:3.1,cA:16723622,cB:3532543},{x:-12,y:2.1,z:12,r:2.2,cA:2686873,cB:9125375},{x:12,y:2.1,z:12,r:2.2,cA:16755234,cB:16723594}];for(const _ of w){const C=uv(_.cA,_.cB);this.portalMats.push(C);const N=new L(new Ue(_.r*2,_.r*2),C);N.position.set(_.x,_.y,_.z),this.portalGroup.add(N)}this.portalGroup.visible=!1,this.deps.scene.add(this.worldGroup);const{muzzleFlash:A,muzzleLight:T}=this.buildTommyGun();this.muzzleFlashMesh=A,this.muzzleLight=T,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGun(){const t=new nt({color:2501688,roughness:.32,metalness:.82}),e=new nt({color:1448226,roughness:.45,metalness:.72}),i=new nt({color:6042653,roughness:.62,metalness:.08}),n=new nt({color:13935690,roughness:.35,metalness:.8}),s=new L(new et(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const a=new L(new wt(.018,.022,.46,10),e);a.rotation.x=Math.PI/2,a.position.set(0,.012,-.5),this.weaponRoot.add(a);for(let p=0;p<6;p++){const g=new L(new wt(.026,.026,.012,10),t);g.rotation.x=Math.PI/2,g.position.set(0,.012,-.34-p*.026),this.weaponRoot.add(g)}const r=new L(new wt(.095,.095,.072,16),e);r.rotation.x=Math.PI/2,r.position.set(0,-.11,-.2),this.weaponRoot.add(r);const l=new L(new wt(.025,.025,.078,12),n);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new L(new et(.044,.135,.055),i);c.position.set(0,-.095,-.46),c.rotation.x=.2,this.weaponRoot.add(c);const d=new L(new et(.012,.036,.018),n);d.position.set(0,.052,-.71),this.weaponRoot.add(d);const h=new L(new $i(.14,0),new Ht({color:16765546,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}));h.scale.set(.95,.95,2.2),h.position.set(0,.012,-.82),h.visible=!1,this.weaponRoot.add(h);const u=new Mi(16758861,0,8.5,2);return u.position.set(0,.04,-.9),this.weaponRoot.add(u),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:h,muzzleLight:u}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.audio.playAlienHorn(),this.deps.hud.showDialogue("Act III · First Contact",'"The sky just tore open over 5th & Mercer. Exit the cab [E] and shatter the 3 cyan pylons!"'),this.deps.hud.showToast("FIRST CONTACT — Dodge orbital lasers or press [E] to fight","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateUfoHum(!1,0),this.deps.onAtmosphereChange(0,0,0),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearEntities()}reset(){this.clearEntities(),this.mode="DRIVING",this.stage="INVASION",this.alienMix=.35,this.lightning=0,this.lightningTimer=2.8,this.glitchIntensity=0,this.victoryTimer=-1,this.laserCooldown=2.6,this.ufoHp=this.ufoMaxHp,this.ufoCoreFlash=0,this.ufoGroup.visible=!0,this.ufoGroup.position.set(ke.x,ke.y,ke.z),this.portalGroup.visible=!1,this.bossGroup.visible=!1,this.bossAlive=!1,this.bossHp=this.bossMaxHp,this.bossDeathTilt=0,this.bossFlash=0,this.bossTelegraph=0,this.bossFireCooldown=1.6,this.bossSummonCooldown=6.5,this.bossShockwaveCooldown=5,this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.deps.gameState.ratingOverride="6.66 ★",this.deps.gameState.ratingTag="REALITY: 12%",this.deps.hud.setFlatlinedVisible(!1),this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=58,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.cityChaos.reset(),this.hitstopTimer=0,this.deps.taxi.reset(0,-24,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading);for(const t of dv)this.spawnPylon(t.x,t.z);this.spawnBarrel(-7.2,5),this.spawnBarrel(7.2,5),this.spawnBarrel(-6.5,16),this.spawnBarrel(6.5,16),this.spawnMinion(-5.5,13.5,!0),this.spawnMinion(5.5,13.5,!0),this.spawnMinion(0,17,!0),this.deps.onAtmosphereChange(this.alienMix,0,0),this.updateStreetlightPool()}clearEntities(){this.dynamicGroup.clear(),this.tracerGroup.clear(),this.pylons.length=0,this.minions.length=0,this.lasers.length=0,this.shockwaves.length=0,this.tracers.length=0,this.cashBills.length=0,this.barrels.length=0}spawnBarrel(t,e){const i=new nt({color:13378082,emissive:new tt(5572616),emissiveIntensity:.7,roughness:.45,metalness:.35}),n=new Ht({color:16765514}),s=new L(new wt(.46,.46,1.18,12),i);s.position.set(t,.59,e),s.castShadow=!0;const a=new L(new wt(.48,.48,.14,12),n);a.position.y=.18,s.add(a),this.dynamicGroup.add(s),this.barrels.push({mesh:s,x:t,z:e,hp:20,alive:!0})}detonateBarrel(t){if(!t.alive)return;t.alive=!1,t.mesh.visible=!1,this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.58),this.deps.cameraRig.addShake(.62),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(t.x,1.1,t.z,1,.48,.12,32),this.deps.gameState.addComboScore("BOOM",300,"crimson"),this.deps.hud.showToast("BARREL DETONATED!","gold");const e=7.8;for(const i of this.minions){if(!i.alive)continue;const n=Math.hypot(i.x-t.x,i.z-t.z);n<=e&&(i.hp-=120,i.flashTimer=.12,n>.05&&(i.x+=(i.x-t.x)/n*1.4,i.z+=(i.z-t.z)/n*1.4,i.group.position.set(i.x,0,i.z)),i.hp<=0&&(i.alive=!1,i.muzzleGlint.visible=!1,this.spawnCashBill(i.x,1,i.z),this.deps.cityChaos.spawnPickup(i.x+.4,i.z),this.deps.gameState.addComboScore("OVERKILL",250,"gold")))}for(const i of this.pylons)i.alive&&Math.hypot(i.x-t.x,i.z-t.z)<=e+1&&(i.hp-=95,i.flashTimer=.14,i.hp<=0&&(i.alive=!1,i.group.visible=!1,i.tether.visible=!1,this.ufoHp-=120,this.deps.particles.emitPlasmaBurst(i.x,2.4,i.z,.2,.95,1,22),this.deps.gameState.addCash(125),this.deps.cityChaos.spawnPickup(i.x,i.z),this.deps.hud.showToast("Pylon shattered! UFO shields dropping!","gold"),(this.ufoHp<=0||this.pylons.every(n=>!n.alive))&&this.triggerPhase2Boss()));this.bossAlive&&Math.hypot(this.bossX-t.x,this.bossZ-t.z)<=e+1&&(this.bossHp-=110,this.bossFlash=.14,this.bossHp<=0&&this.triggerVictoryClimax())}spawnPylon(t,e){const i=new Rt,n=new nt({color:5697791,emissive:new tt(2025215),emissiveIntensity:2.1,roughness:.2}),s=new nt({color:2502205,roughness:.45,metalness:.78}),a=new L(new wt(1.05,1.35,.7,6),s);a.position.y=.35,i.add(a);const r=new L(new $i(.95,0),n);r.scale.set(.75,2.25,.75),r.position.y=2.6,i.add(r);const l=new L(new xn(1.35,.08,8,24),new Ht({color:7403775}));l.position.y=2.6,i.add(l);const c=new I(t,3.8,e),d=new I(ke.x,ke.y-1.8,ke.z),h=new I().subVectors(d,c),u=new L(new wt(.08,.08,h.length(),6,1,!0),new Ht({color:3532543,transparent:!0,opacity:.48,blending:ve,depthWrite:!1}));u.position.copy(c).addScaledVector(h,.5),u.quaternion.setFromUnitVectors(de.DEFAULT_UP,h.normalize()),this.dynamicGroup.add(u),i.position.set(t,0,e),this.dynamicGroup.add(i),this.pylons.push({group:i,ring:l,tether:u,coreMat:n,x:t,z:e,hp:120,maxHp:120,alive:!0,flashTimer:0})}spawnMinion(t,e,i){const n=new Rt,s=new nt({color:i?1452838:2496292,emissive:new tt(i?602146:2362140),emissiveIntensity:.45,roughness:.55}),a=new Ht({color:i?2686873:16727462}),r=new L(new wt(.28,.44,1.38,8),s);r.position.y=.69,r.castShadow=!0,n.add(r);const l=new L(new ze(.2,8,8),s);l.position.y=1.56,n.add(l);for(const h of[-.075,.075]){const u=new L(new ze(.038,6,6),a);u.position.set(h,1.58,.17),n.add(u)}const c=new L(new wt(.35,.35,.045,10),s);c.position.y=1.69,n.add(c);const d=new L(new ze(.11,6,6),new Ht({color:i?2686873:16733610,blending:ve}));d.position.set(-.3,1.18,.55),d.visible=!1,n.add(d),n.position.set(t,0,e),this.dynamicGroup.add(n),this.minions.push({group:n,bodyMat:s,muzzleGlint:d,x:t,z:e,hp:65,alive:!0,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.4,fireCooldown:1.2+Math.random()*1.2,telegraphTimer:0,flashTimer:0,deathTilt:0})}triggerPhase2Boss(){this.stage!=="BOSS"&&(this.stage="BOSS",this.deps.audio.playPortalWhoosh(),this.deps.audio.playBossSting(),this.portalGroup.visible=!0,this.bossX=0,this.bossZ=18,this.bossHp=this.bossMaxHp,this.bossAlive=!0,this.bossDeathTilt=0,this.bossGroup.position.set(this.bossX,0,this.bossZ),this.bossGroup.rotation.set(0,Math.PI,0),this.bossGroup.visible=!0,this.deps.particles.emitPlasmaBurst(0,2.6,18,1,.25,.85,28),this.deps.gameState.ratingTag="FEDORA DETECTED",this.deps.hud.showDialogue("Don Corleone Prime",`"You drove through MY rift without a five-star rating. Make him an offer he can't survive."`),this.deps.hud.showToast("BOSS: DON CORLEONE PRIME","warn"))}triggerVictoryClimax(){this.bossAlive=!1,this.mode="VICTORY",this.victoryTimer=2.4,this.ufoGroup.visible=!1,this.portalGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(ke.x,ke.y-3,ke.z,.2,1,.65,42),this.deps.particles.emitPlasmaBurst(this.bossX,2.2,this.bossZ,1,.65,.2,30),this.deps.gameState.addCash(1e3),this.deps.gameState.weirdness=999,this.deps.gameState.ratingOverride="99999 ★",this.deps.gameState.ratingTag="REALITY: 0%",this.deps.hud.showToast("MOTHERSHIP DESTROYED — REALITY COLLAPSING...","gold")}getSnapshot(){const t=this.deps.taxi.root.position,e=this.mode==="DRIVING",i=e?t.x:this.playerX,n=e?t.z:this.playerZ,s=this.stage==="BOSS"?this.bossX:ke.x,a=this.stage==="BOSS"?this.bossZ:ke.z,r=e&&this.deps.taxi.getSpeedMs()<14,l=this.mode==="ON_FOOT"&&Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8,c=r?"PRESS [E] TO EXIT CAB & FIGHT":l?"PRESS [E] TO RETURN TO CAB":"";return{mode:this.mode,stage:this.stage,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,pylonsRemaining:this.pylons.filter(d=>d.alive).length,ufoHp:Math.ceil(Math.max(0,this.ufoHp)),ufoMaxHp:this.ufoMaxHp,bossName:"DON CORLEONE PRIME",bossHp:Math.ceil(Math.max(0,this.bossHp)),bossMaxHp:this.bossMaxHp,enemiesRemaining:this.minions.filter(d=>d.alive).length,canToggleCab:r||l,promptText:c,speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:t.x,taxiZ:t.z,targetX:s,targetZ:a,distance:Math.hypot(i-s,n-a),boostCharge:this.deps.taxi.boostCharge,isBoosting:this.deps.taxi.isBoosting,overdriveRemaining:this.deps.gameState.overdriveRemaining}}handleInteract(){if(this.deps.gameState.state==="ACT3_UFO"&&!(this.mode==="DEAD"||this.mode==="VICTORY")){if(this.mode==="DRIVING")this.deps.taxi.getSpeedMs()<14&&this.exitCab();else if(this.mode==="ON_FOOT"){const t=this.deps.taxi.root.position;Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8&&this.returnToCab()}}}exitCab(){const t=this.deps.taxi;t.vx=0,t.vz=0,t.forwardSpeed=0,t.lateralSpeed=0,t.driftIntensity=0;const e=Math.cos(t.heading),i=-Math.sin(t.heading);this.playerX=t.root.position.x+e*2.5,this.playerZ=t.root.position.z+i*2.5,this.resolvePlayerCollisions(.55);const n=this.stage==="BOSS"?this.bossX:ke.x,s=this.stage==="BOSS"?this.bossZ:ke.z;this.playerYaw=Math.atan2(-(n-this.playerX),-(s-this.playerZ)),this.playerPitch=.08,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=68,this.deps.camera.updateProjectionMatrix(),this.mode="ON_FOOT",this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas)}returnToCab(){this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.mode="DRIVING",this.deps.camera.fov=58,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading)}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT3_UFO"||this.mode!=="ON_FOOT"||t.button!==0||(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT3_UFO"||this.mode!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.2,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.mode!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;const t=this.deps.gameState.overdriveRemaining>0;if(!t&&this.ammo<=0){this.startReload();return}t||this.ammo--,this.fireCooldown=t?.055:.11,this.muzzleFlashTimer=.048,this.recoilKick=Math.min(.12,this.recoilKick+(t?.046:.068)),this.recoilPitch+=t?.01:.017,this.fpsShakeTrauma=Math.min(.7,this.fpsShakeTrauma+(t?.14:.22)),this.deps.audio.playGunshot(),!t&&this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);const e=Math.cos(this.playerYaw),i=-Math.sin(this.playerYaw);this.deps.particles.emitShellSpark(this.playerX+e*.34,1.48,this.playerZ+i*.34,e,i);let n=95;for(const u of this.deps.city.aabbs){const p=pv(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,u,n);p!==null&&p<n&&(n=p)}let s=!1,a=n,r="NONE",l=null,c=null,d=null;for(const u of this.barrels){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-.68*.68,M=m*m-4*x*f;if(M<0)continue;const v=(-m-Math.sqrt(M))/(2*x),y=this.tmpOrigin.y+this.tmpDir.y*v;v>=0&&v<a&&y>=0&&y<=1.35&&(a=v,r="BARREL",d=u)}if(this.bossAlive){const u=this.tmpOrigin.x-this.bossX,p=this.tmpOrigin.z-this.bossZ,g=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(g>1e-6){const x=2*(u*this.tmpDir.x+p*this.tmpDir.z),m=u*u+p*p-1.15*1.15,f=x*x-4*g*m;if(f>=0){const M=(-x-Math.sqrt(f))/(2*g),v=this.tmpOrigin.y+this.tmpDir.y*M;M>=0&&M<a&&v>=0&&v<=3.7&&(a=M,r="BOSS")}}}for(const u of this.pylons){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-1.2*1.2,M=m*m-4*x*f;if(M<0)continue;const v=(-m-Math.sqrt(M))/(2*x),y=this.tmpOrigin.y+this.tmpDir.y*v;v>=0&&v<a&&y>=0&&y<=4.8&&(a=v,r="PYLON",l=u)}for(const u of this.minions){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-.56*.56,M=m*m-4*x*f;if(M<0)continue;const v=(-m-Math.sqrt(M))/(2*x),y=this.tmpOrigin.y+this.tmpDir.y*v;v>=0&&v<a&&y>=0&&y<=1.95&&(a=v,r="MINION",c=u)}if(this.stage==="INVASION"&&this.ufoGroup.visible){const u=this.ufoGroup.position.x,p=this.ufoGroup.position.y-1.75,g=this.ufoGroup.position.z,x=this.tmpOrigin.x-u,m=this.tmpOrigin.y-p,f=this.tmpOrigin.z-g,M=x*this.tmpDir.x+m*this.tmpDir.y+f*this.tmpDir.z,v=x*x+m*m+f*f-3.2*3.2,y=M*M-v;if(y>=0){const R=-M-Math.sqrt(y);R>=0&&R<a&&(a=R,r="UFO")}}const h=this.muzzleTipAnchor.getWorldPosition(new I);this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,a),r==="BARREL"&&d?(d.hp-=26,this.deps.audio.playHitMarker(),this.deps.hud.triggerHitMarker(d.hp<=0),this.deps.particles.emitCollisionSparks(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z),s=!0,d.hp<=0&&this.detonateBarrel(d)):r==="BOSS"&&this.bossAlive?(this.bossHp-=t?34:28,this.bossFlash=.08,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.72,.2,8),Math.random()<.45&&this.spawnCashBill(this.bossX,2.2,this.bossZ),this.deps.hud.triggerHitMarker(this.bossHp<=0),s=!0,this.bossHp<=0&&(this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.deps.gameState.addComboScore("OVERKILL",500,"gold"),this.triggerVictoryClimax())):r==="PYLON"&&l?(l.hp-=t?38:32,l.flashTimer=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.22,.94,1,9),this.deps.hud.triggerHitMarker(l.hp<=0),s=!0,l.hp<=0&&(l.alive=!1,l.group.visible=!1,l.tether.visible=!1,this.ufoHp-=120,this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(l.x,2.4,l.z,.2,.95,1,22),this.deps.gameState.addCash(125),this.deps.gameState.addComboScore("SHATTERED",400,"cyan"),this.deps.cityChaos.spawnPickup(l.x,l.z),this.deps.hud.showToast("Pylon shattered! UFO shields dropping!","gold"),(this.ufoHp<=0||this.pylons.every(u=>!u.alive))&&this.triggerPhase2Boss())):r==="MINION"&&c?(c.hp-=30,c.flashTimer=.08,c.x+=this.tmpDir.x*.42,c.z+=this.tmpDir.z*.42,c.group.position.set(c.x,0,c.z),this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.2,1,.6,8),this.deps.hud.triggerHitMarker(c.hp<=0),s=!0,c.hp<=0&&(c.alive=!1,c.muzzleGlint.visible=!1,this.hitstopTimer=Math.max(this.hitstopTimer,.042),this.deps.gameState.addComboScore("OVERKILL",250,"gold"),this.spawnCashBill(c.x,1,c.z),Math.random()<.42&&this.deps.cityChaos.spawnPickup(c.x+.5,c.z))):r==="UFO"&&(this.ufoHp-=22,this.ufoCoreFlash=.1,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.35,.95,1,10),this.deps.hud.triggerHitMarker(this.ufoHp<=0),s=!0,this.ufoHp<=0&&this.triggerPhase2Boss()),s||(this.deps.cityChaos.hitPropByRay(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,a),a<94&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.4),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z)),this.spawnTracer(h,this.tmpEnd,t?3532543:16769126,.085,t?.032:.024)}spawnCashBill(t,e,i){const n=new L(new et(.45,.08,.24),new Ht({color:5046152}));n.position.set(t,e,i),this.dynamicGroup.add(n);const s=Math.random()*Math.PI*2;this.cashBills.push({mesh:n,x:t,y:e,z:i,vx:Math.cos(s)*(2.5+Math.random()*4),vy:3.5+Math.random()*3.5,vz:Math.sin(s)*(2.5+Math.random()*4),collected:!1,age:0})}spawnOrbitalLaser(){const t=this.mode==="DRIVING"?this.deps.taxi.root.position:new I(this.playerX,0,this.playerZ),e=t.x+(Math.random()-.5)*9,i=t.z+(Math.random()-.5)*9,n=new Ht({color:16723524,transparent:!0,opacity:.72,side:Me,blending:ve,depthWrite:!1}),s=new L(new Ii(2.1,2.75,28),n);s.rotation.x=-Math.PI/2,s.position.set(e,.06,i),this.dynamicGroup.add(s);const a=kc(16723558,.85),r=new L(new wt(1.1,1.5,26,20,1,!0),a);r.position.set(e,13,i),r.visible=!1,this.dynamicGroup.add(r),this.deps.audio.playLaserCharge(),this.lasers.push({targetRing:s,targetMat:n,beam:r,beamMat:a,x:e,z:i,sweepVx:(Math.random()-.5)*3.2,sweepVz:(Math.random()-.5)*3.2,phase:"TELEGRAPH",timer:1.35,damageTick:0})}spawnShockwave(t,e){const i=new Ht({color:16755234,transparent:!0,opacity:.85,side:Me,blending:ve,depthWrite:!1}),n=new L(new Ii(.85,1.25,36),i);n.rotation.x=-Math.PI/2,n.position.set(t,.09,e),this.dynamicGroup.add(n),this.shockwaves.push({mesh:n,mat:i,x:t,z:e,radius:1.2,maxRadius:24,hitPlayer:!1})}spawnTracer(t,e,i,n,s){const a=new I().subVectors(e,t),r=a.length();if(r<.1)return;const l=new Ht({color:i,transparent:!0,opacity:.92,blending:ve,depthWrite:!1}),c=new L(new wt(s,s,r,5,1,!0),l);c.position.copy(t).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(de.DEFAULT_UP,a.normalize()),this.tracerGroup.add(c),this.tracers.push({mesh:c,mat:l,life:0,maxLife:n})}update(t){if(this.hitstopTimer>0){this.hitstopTimer-=t,this.deps.hud.updateAct3(this.getSnapshot());return}const e=t;if(this.elapsed+=e,this.deps.gameState.tickCombo(e),this.alienMix=Math.min(1,this.alienMix+e*.45),this.lightningTimer-=e,this.lightningTimer<=0&&(this.lightning=1,this.lightningTimer=3.2+Math.random()*4.5),this.lightning*=Math.exp(-5.5*e),this.ratingGagTimer-=e,this.ratingGagTimer<=0&&this.mode!=="VICTORY"){this.ratingGagTimer=4.2;const i=[["6.66 ★","REALITY: 12%"],["4.99 ★","FEDORA DETECTED"],["ERROR ★","ALIEN SURGE FEE"]];this.ratingGagIndex=(this.ratingGagIndex+1)%i.length,this.deps.gameState.ratingOverride=i[this.ratingGagIndex][0],this.deps.gameState.ratingTag=i[this.ratingGagIndex][1]}this.mode==="VICTORY"&&(this.glitchIntensity=Math.min(1,this.glitchIntensity+e*1.1),this.victoryTimer-=e,this.victoryTimer<=0&&this.deps.gameState.triggerNextActTeaser()),this.deps.onAtmosphereChange(this.alienMix,this.lightning,this.glitchIntensity),this.deps.audio.updateUfoHum(this.mode!=="VICTORY"&&this.mode!=="DEAD",e),this.ufoGroup.visible&&(this.ufoSpinRing.rotation.y+=e*1.15,this.ufoGroup.position.y=ke.y+Math.sin(this.elapsed*1.3)*.75,this.ufoTractorMat.uniforms.uTime.value=this.elapsed,this.ufoCoreFlash>0&&(this.ufoCoreFlash-=e,this.ufoCoreMat.emissive.setHex(this.ufoCoreFlash>0?16777215:2879231)));for(const i of this.pylons)i.alive&&(i.ring.rotation.y+=e*2.4,i.ring.rotation.x=Math.sin(this.elapsed*2+i.x)*.35,i.flashTimer>0&&(i.flashTimer-=e,i.coreMat.emissive.setHex(i.flashTimer>0?16777215:2025215)));if(this.portalGroup.visible)for(const i of this.portalMats)i.uniforms.uTime.value=this.elapsed;(this.mode==="DRIVING"||this.mode==="ON_FOOT")&&(this.laserCooldown-=e,this.laserCooldown<=0&&this.lasers.length<2&&(this.spawnOrbitalLaser(),this.laserCooldown=this.stage==="BOSS"?3.8:3.2)),this.updateLasers(e),this.updateShockwaves(e),this.updateTracers(e),this.updateCashBills(e),this.updateMinions(e),this.bossGroup.visible&&this.updateBoss(e),this.mode==="DRIVING"?this.updateDriving(e):this.mode==="ON_FOOT"?this.updateOnFoot(e):this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.hud.updateAct3(this.getSnapshot())}updateDriving(t){const{input:e,taxi:i,city:n,cityChaos:s,particles:a,audio:r,cameraRig:l,gameState:c}=this.deps,d=e.getDriveInput(),h=i.update(t,d,n.aabbs);h.boostJustTriggered&&(r.playBoostWhoosh(),l.addShake(.22)),h.driftCompletedPoints>0&&(c.addComboScore("DRIFT",h.driftCompletedPoints,"gold"),r.playComboUp(c.combo)),h.isBoosting&&(a.emitExhaustFlame(h.rearLeftWorld.x,h.rearLeftWorld.y+.16,h.rearLeftWorld.z,i.vx,i.vz),a.emitExhaustFlame(h.rearRightWorld.x,h.rearRightWorld.y+.16,h.rearRightWorld.z,i.vx,i.vz)),s.updateDriving(t,i,h.isBoosting,x=>{x==="REPAIR"&&(this.hp=Math.min(this.maxHp,this.hp+25)),x==="AMMO"&&(this.ammo=this.maxAmmo),x==="OVERDRIVE"&&(c.overdriveRemaining=7)});const u=this.stage==="BOSS"?this.bossX:ke.x,p=this.stage==="BOSS"?this.bossZ:ke.z;s.updateNavChevron(i.root.position,u,p,2686873,this.elapsed,this.mode==="DRIVING");for(const x of h.collisions)a.emitCollisionSparks(x.point.x,.2,x.point.z,x.normal.x,x.normal.z),r.playCollision(x.impactSpeed),l.addShake(Math.min(1,x.impactSpeed/18));if(h.driftIntensity>.16&&h.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,a.emitDriftSmoke(h.rearLeftWorld.x,h.rearLeftWorld.y,h.rearLeftWorld.z,i.vx,i.vz,h.driftIntensity),a.emitDriftSmoke(h.rearRightWorld.x,h.rearRightWorld.y,h.rearRightWorld.z,i.vx,i.vz,h.driftIntensity);this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.14,this.updateStreetlightPool());const g=i.getVehicleSpec();r.updateVehicleAudio(h.speedKmh,Math.max(d.throttle,d.brake),h.driftIntensity,!0,h.isBoosting,h.rpm,g.enginePitchScale),l.updateChase(t,i.root.position,i.heading,h.speedMs,h.isBoosting,i.vx,i.vz)}updateOnFoot(t){const{input:e,camera:i,audio:n,cityChaos:s,gameState:a,hud:r}=this.deps;n.updateVehicleAudio(0,0,0,!1),s.updateNavChevron(this.deps.taxi.root.position,0,0,2686873,this.elapsed,!1),s.updateOnFoot(t,this.playerX,this.playerZ,w=>{w==="REPAIR"?(this.hp=Math.min(this.maxHp,this.hp+30),r.showToast("REPAIR +30 HP","gold")):w==="AMMO"?(this.ammo=this.maxAmmo,this.reloadTimer=0,r.showToast("AMMO FULL","info")):w==="OVERDRIVE"&&(a.overdriveRemaining=7,this.ammo=this.maxAmmo,this.reloadTimer=0,r.showToast("OVERDRIVE! 2X FIRE RATE","info"))});const{dx:l,dy:c}=e.consumeMouseDelta(),d=.0022;this.playerYaw-=l*d,this.playerPitch=Math.max(-.8,Math.min(.95,this.playerPitch-c*d));const h=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),u=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),p=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),g=p?9.4:5.8;let x=-Math.sin(this.playerYaw)*h+Math.cos(this.playerYaw)*u,m=-Math.cos(this.playerYaw)*h-Math.sin(this.playerYaw)*u;const f=Math.hypot(x,m);f>1e-4&&(x=x/f*g,m=m/f*g,this.bobPhase+=t*(p?13:8.5)),this.playerX+=x*t,this.playerZ+=m*t,this.resolvePlayerCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-l*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(c*4e-4-this.swayY)*(1-Math.exp(-12*t));const M=f>1e-4?Math.cos(this.bobPhase*.5)*.012:0,v=f>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,y=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.2)*Math.PI):0;this.weaponRoot.position.set(.28+M+this.swayX,-.26-v+this.swayY-y*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-y*.65,this.swayX*2,y*.35);let R=0,b=0;if(this.fpsShakeTrauma>.001){const w=this.fpsShakeTrauma*this.fpsShakeTrauma*.14;R=(Math.random()*2-1)*w,b=(Math.random()*2-1)*w,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+R,1.65+v*.6+b,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,i.rotation.z=0,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ))}updateLasers(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.lasers.length-1;n>=0;n--){const s=this.lasers[n];if(s.timer-=t,s.beamMat.uniforms.uTime.value=this.elapsed,s.phase==="TELEGRAPH"){const a=.8+Math.sin(this.elapsed*18)*.14;s.targetRing.scale.setScalar(a),s.timer<=0&&(s.phase="FIRE",s.timer=.85,s.beam.visible=!0,this.deps.audio.playLaserZap(),this.deps.cameraRig.addShake(.32),this.fpsShakeTrauma=Math.max(this.fpsShakeTrauma,.35),this.deps.particles.emitPlasmaBurst(s.x,.6,s.z,1,.22,.45,16))}else s.x+=s.sweepVx*t,s.z+=s.sweepVz*t,s.targetRing.position.set(s.x,.06,s.z),s.beam.position.set(s.x,13,s.z),s.damageTick-=t,s.damageTick<=0&&Math.hypot(e-s.x,i-s.z)<2.8&&(s.damageTick=.35,this.damagePlayer(10)),s.timer<=0&&(this.dynamicGroup.remove(s.targetRing),this.dynamicGroup.remove(s.beam),s.targetRing.geometry.dispose(),s.targetMat.dispose(),s.beam.geometry.dispose(),s.beamMat.dispose(),this.lasers.splice(n,1))}}updateShockwaves(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.shockwaves.length-1;n>=0;n--){const s=this.shockwaves[n];s.radius+=t*13.5,s.mesh.scale.setScalar(s.radius),s.mat.opacity=Math.max(0,(1-s.radius/s.maxRadius)*.85),!s.hitPlayer&&Math.abs(Math.hypot(e-s.x,i-s.z)-s.radius)<1.15&&(s.hitPlayer=!0,this.damagePlayer(12)),s.radius>=s.maxRadius&&(this.dynamicGroup.remove(s.mesh),s.mesh.geometry.dispose(),s.mat.dispose(),this.shockwaves.splice(n,1))}}updateBoss(t){if(!this.bossAlive){this.bossDeathTilt<Math.PI/2-.05&&(this.bossDeathTilt+=t*2.8,this.bossGroup.rotation.x=-this.bossDeathTilt);return}const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;if(this.bossGroup.rotation.y=Math.atan2(e-this.bossX,i-this.bossZ),this.bossX+=this.bossStrafeDir*2.6*t,Math.abs(this.bossX)>7.5&&(this.bossStrafeDir*=-1),this.bossGroup.position.set(this.bossX,0,this.bossZ),this.bossFlash>0&&(this.bossFlash-=t,this.bossCoatMat.emissive.setHex(this.bossFlash>0?16759603:0)),!(this.mode!=="DRIVING"&&this.mode!=="ON_FOOT")&&(this.bossTelegraph>0?(this.bossTelegraph-=t,this.bossMuzzleGlint.visible=!0,this.bossTelegraph<=0&&(this.bossMuzzleGlint.visible=!1,this.bossFireVolley(e,i),this.bossFireCooldown=2)):(this.bossFireCooldown-=t,this.bossFireCooldown<=0&&(this.bossTelegraph=.4)),this.bossShockwaveCooldown-=t,this.bossShockwaveCooldown<=0&&(this.bossShockwaveCooldown=5.4,this.spawnShockwave(this.bossX,this.bossZ),this.deps.audio.playLaserZap()),this.bossSummonCooldown-=t,this.bossSummonCooldown<=0&&this.minions.filter(n=>n.alive).length<3)){this.bossSummonCooldown=7.5;const n=Math.random()>.5?-10.5:10.5;this.spawnMinion(n,12,!1),this.deps.particles.emitPlasmaBurst(n,1.5,12,1,.25,.85,12),this.deps.audio.playPortalWhoosh()}}bossFireVolley(t,e){this.deps.audio.playEnemyShot();const i=new I(this.bossX,2.05,this.bossZ),n=Math.atan2(t-this.bossX,e-this.bossZ);for(let s=-2;s<=2;s++){const a=n+s*.12,r=new I(this.bossX+Math.sin(a)*38,1.2,this.bossZ+Math.cos(a)*38);this.spawnTracer(i,r,16755234,.16,.036)}Math.hypot(t-this.bossX,e-this.bossZ)<28&&Math.random()<.55&&this.damagePlayer(9)}updateMinions(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.minions){if(n.flashTimer>0&&(n.flashTimer-=t,n.bodyMat.emissive.setHex(n.flashTimer>0?16777215:602146)),!n.alive){n.deathTilt<Math.PI/2-.05&&(n.deathTilt+=t*4.2,n.group.rotation.x=-n.deathTilt);continue}const s=e-n.x,a=i-n.z,r=Math.hypot(s,a);n.group.rotation.y=Math.atan2(s,a),n.strafeTimer-=t,n.strafeTimer<=0&&(n.strafeDir*=-1,n.strafeTimer=1.2+Math.random()*1.3);const l=r>.01?s/r:0,c=r>.01?a/r:1;if(n.x+=-c*n.strafeDir*2.2*t,n.z+=l*n.strafeDir*2.2*t,n.x=Math.max(-14,Math.min(14,n.x)),n.z=Math.max(-28,Math.min(28,n.z)),n.group.position.set(n.x,0,n.z),this.mode==="ON_FOOT"&&r<34)if(n.telegraphTimer>0){if(n.telegraphTimer-=t,n.muzzleGlint.visible=!0,n.telegraphTimer<=0){n.muzzleGlint.visible=!1,this.deps.audio.playEnemyShot();const d=new I(e+(Math.random()-.5)*1.6,1.35,i+(Math.random()-.5)*1.6);this.spawnTracer(new I(n.x,1.2,n.z),d,2686873,.12,.022),Math.hypot(d.x-e,d.z-i)<1.1&&this.damagePlayer(6),n.fireCooldown=1.6+Math.random()*1}}else n.fireCooldown-=t,n.fireCooldown<=0&&(n.telegraphTimer=.34)}}damagePlayer(t){this.mode!=="DRIVING"&&this.mode!=="ON_FOOT"||(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.38),this.deps.cameraRig.addShake(.28),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.mode="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0,"ACT 3")))}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}updateCashBills(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.cashBills)n.collected||(n.age+=t,n.y>.35&&(n.vy-=9.5*t,n.x+=n.vx*t,n.y=Math.max(.35,n.y+n.vy*t),n.z+=n.vz*t),n.mesh.position.set(n.x,n.y+Math.sin(n.age*4)*.06,n.z),n.mesh.rotation.y+=t*3,Math.hypot(e-n.x,i-n.z)<2.6&&(n.collected=!0,n.mesh.visible=!1,this.deps.gameState.addCash(15),this.deps.audio.playCashPickup()))}resolvePlayerCollisions(t){const e=[...this.deps.city.aabbs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),a=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),r=this.playerX-s,l=this.playerZ-a,c=r*r+l*l;if(!(c>=t*t))if(c>1e-6){const d=Math.sqrt(c),h=t-d;this.playerX+=r/d*h,this.playerZ+=l/d*h}else this.playerX+=t}}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const a=i[s],r=a.x-t,l=a.z-e;this.nearestLamps.push({anchor:a,distSq:r*r+l*l})}this.nearestLamps.sort((s,a)=>s.distSq-a.distSq);for(let s=0;s<n.length;s++){const a=this.nearestLamps[s];a&&n[s].position.set(a.anchor.x,a.anchor.y,a.anchor.z)}}}const xe={x:0,y:7.5,z:14};function Za(o,t,e,i,n){const s=document.createElement("canvas");s.width=512,s.height=192;const a=s.getContext("2d");a.fillStyle=e,a.fillRect(0,0,s.width,s.height),a.strokeStyle=i,a.lineWidth=10,a.strokeRect(8,8,s.width-16,s.height-16),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(0,42,s.width,8),a.fillRect(0,128,s.width,6),a.textAlign="center",a.textBaseline="middle",a.fillStyle=n,a.font='bold 48px "Impact", "Arial Black", sans-serif',a.fillText(o,s.width/2,t?78:96),t&&(a.fillStyle="#ffffff",a.font='bold 26px "Consolas", monospace',a.fillText(t,s.width/2,134));const r=new ri(s);return r.colorSpace=_e,r}function mv(o,t){return new Pe({uniforms:{uTime:{value:0},uColorA:{value:new tt(o)},uColorB:{value:new tt(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float a = atan(p.y, p.x);
        float swirl = sin(a * 6.0 + r * 16.0 - uTime * 6.0) * 0.5 + 0.5;
        float ring = exp(-pow(max(abs(r - 0.72), 0.001) / 0.14, 2.0));
        vec3 col = mix(uColorA, uColorB, swirl);
        float alpha = clamp((smoothstep(0.95, 0.12, r) * (0.42 + 0.48 * swirl) + ring * 0.85) * smoothstep(1.0, 0.8, r), 0.0, 1.0);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function Gc(){const o=new Rt,t=new nt({color:16765514,emissive:new tt(6699776),emissiveIntensity:.45,roughness:.35,metalness:.2}),e=new L(new et(1.75,1.85,.72),t);o.add(e);const i=new L(new wt(.32,.38,1.65,8),t);i.position.set(-.78,1.55,0),i.rotation.z=.22,o.add(i);for(let s=0;s<6;s++){const a=-.68+s*.28,r=new L(new wt(.14,.14,.92,6),t);r.rotation.z=Math.PI/2,r.position.set(.98,a,.12+s%2*.08),o.add(r)}const n=new L(new et(1.9,.55,.9),new Ht({color:16723622}));return n.position.set(-.1,-1.2,0),o.add(n),o}function gv(){const o=new Rt,t=new nt({color:16105512,emissive:new tt(4861952),emissiveIntensity:.35,roughness:.32}),e=new Ht({color:3532543,wireframe:!0}),i=new L(new et(1.9,.72,4.1),t),n=new L(new et(1.6,.62,1.9),t);n.position.set(0,.62,-.15);const s=new L(new et(2.1,1.45,4.3),e);return s.position.y=.3,o.add(i,n,s),o}function xv(o,t,e,i,n,s,a,r){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,d=Math.abs(s)>1e-6?1/s:1e9,h=(a.minX-o)*l,u=(a.maxX-o)*l,p=(0-t)*c,g=(a.height-t)*c,x=(a.minZ-e)*d,m=(a.maxZ-e)*d,f=Math.max(Math.min(h,u),Math.min(p,g),Math.min(x,m)),M=Math.min(Math.max(h,u),Math.max(p,g),Math.max(x,m));return M>=0&&f<=M&&f<=r?f>=0?f:0:null}class vv{id="ACT4_GLITCH";deps;worldGroup=new Rt;propsGroup=new Rt;dynamicGroup=new Rt;tracerGroup=new Rt;finaleGroup=new Rt;floatingHands=[];floatingCabs=[];wireRings=[];portalMats=[];coreGroup=new Rt;coreMesh;coreCage;coreMat;coreLight;coreHp=480;coreMaxHp=480;coreFlash=0;coreShockwaveCd=4.6;coreSummonCd=6.5;weaponRoot=new Rt;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;drones=[];popups=[];nodes=[];shockwaves=[];tracers=[];confetti=[];mode="DRIVING";stage="STAGE1_SWARM";elapsed=0;slopMix=0;glitchLevel=.25;finaleTimer=-1;gagTimer=3.2;gagIndex=0;playerX=0;playerZ=-20;playerYaw=Math.PI;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;muzzleFlashTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;fpsShakeTrauma=0;smokeTimer=0;lightUpdateTimer=0;nearestLamps=[];tmpOrigin=new I;tmpDir=new I;tmpEnd=new I;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.propsGroup,this.dynamicGroup,this.tracerGroup,this.finaleGroup);const e=Gc();e.position.set(-10.5,8.2,6),this.propsGroup.add(e),this.floatingHands.push(e);const i=Gc();i.position.set(10.5,9.4,15),i.scale.x=-1,this.propsGroup.add(i),this.floatingHands.push(i);const n=[{text:"DELVERABLE!",sub:"Q4 SYNERGY 8K HDR",x:-11,y:12.2,z:20,ry:.35,bg:"#260822",b:"#ff3da6",fg:"#ffd24a"},{text:"5 STARS SYNERGY",sub:"MANDATORY ENTHUSIASM",x:11.5,y:12.8,z:10,ry:-.45,bg:"#071f2b",b:"#35e6ff",fg:"#35e6ff"},{text:"PROMPT: TAXI COOL 8K",sub:"REALISTIC RAIN NO HANDS",x:0,y:14.5,z:26,ry:0,bg:"#211805",b:"#ffd24a",fg:"#ff52a2"},{text:"TRENDNG DRIVER #1",sub:"NO REFUNDS GENERATED",x:-14,y:6.2,z:-2,ry:.85,bg:"#160b2e",b:"#a855f7",fg:"#4aff9d"}];for(const d of n){const h=Za(d.text,d.sub,d.bg,d.b,d.fg),u=new L(new et(7.2,2.7,.28),new Ht({map:h}));u.position.set(d.x,d.y,d.z),u.rotation.y=d.ry,this.propsGroup.add(u)}const s=[{x:-8.5,y:6.8,z:-8,rx:.25,rz:2.9},{x:9,y:7.5,z:2,rx:-.3,rz:.5},{x:3.5,y:10.6,z:21,rx:.15,rz:-.4}];for(const d of s){const h=gv();h.position.set(d.x,d.y,d.z),h.rotation.set(d.rx,Math.random()*Math.PI,d.rz),this.propsGroup.add(h),this.floatingCabs.push(h)}const a=[3532543,16727462,16765514];for(let d=0;d<3;d++){const h=d===1?new nl(2.6,.25,48,8):new xn(5.5+d*2.2,.18,8,28),u=new L(h,new Ht({color:a[d],wireframe:!0,transparent:!0,opacity:.65}));u.position.set(0,12.5+d*1.6,12),this.propsGroup.add(u),this.wireRings.push(u)}const r=[{x:-9.5,y:2.2,z:12,cA:16723622,cB:3532543},{x:9.5,y:2.2,z:12,cA:16765514,cB:10173951}];for(const d of r){const h=mv(d.cA,d.cB);this.portalMats.push(h);const u=new L(new Ue(4.4,4.4),h);u.position.set(d.x,d.y,d.z),this.propsGroup.add(u)}this.coreMat=new nt({color:16732067,emissive:new tt(16723622),emissiveIntensity:1.85,roughness:.18,metalness:.65}),this.coreMesh=new L(new Xo(2.1,1),this.coreMat),this.coreGroup.add(this.coreMesh),this.coreCage=new L(new Xo(2.95,0),new Ht({color:3532543,wireframe:!0})),this.coreGroup.add(this.coreCage),this.coreLight=new Mi(16727462,26,36,1.5),this.coreGroup.add(this.coreLight),this.coreGroup.position.set(xe.x,xe.y,xe.z),this.coreGroup.visible=!1,this.worldGroup.add(this.coreGroup),this.deps.scene.add(this.worldGroup);const{muzzleFlash:l,muzzleLight:c}=this.buildTommyGun();this.muzzleFlashMesh=l,this.muzzleLight=c,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGun(){const t=new nt({color:2501688,roughness:.32,metalness:.82}),e=new nt({color:1448226,roughness:.45,metalness:.72}),i=new nt({color:6042653,roughness:.62,metalness:.08}),n=new nt({color:13935690,roughness:.35,metalness:.8}),s=new L(new et(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const a=new L(new wt(.018,.022,.46,10),e);a.rotation.x=Math.PI/2,a.position.set(0,.012,-.5),this.weaponRoot.add(a);const r=new L(new wt(.095,.095,.072,16),e);r.rotation.x=Math.PI/2,r.position.set(0,-.11,-.2),this.weaponRoot.add(r);const l=new L(new wt(.025,.025,.078,12),n);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new L(new et(.044,.135,.055),i);c.position.set(0,-.095,-.46),c.rotation.x=.2,this.weaponRoot.add(c);const d=new L(new $i(.14,0),new Ht({color:3532543,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}));d.scale.set(.95,.95,2.2),d.position.set(0,.012,-.82),d.visible=!1,this.weaponRoot.add(d);const h=new Mi(3532543,0,8.5,2);return h.position.set(0,.04,-.9),this.weaponRoot.add(h),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:d,muzzleLight:h}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.audio.playDistortedChime(),this.deps.audio.playErrorBeep(),this.deps.hud.showDialogue("Act IV · AI-Slop Apocalypse",'"The city has been fine-tuned too far. Exit [E] and purge the T-posing passengers & the Prompt Core!"'),this.deps.hud.showToast("WARNING: REALITY HALLUCINATING — PRESS [E] TO FIGHT","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateGlitchStutter(!1,0),this.deps.onAtmosphereChange(0,0,0,0),this.deps.hud.setCookieSpamVisible(!1),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearDynamic()}reset(){this.clearDynamic(),this.mode="DRIVING",this.stage="STAGE1_SWARM",this.slopMix=.65,this.glitchLevel=.22,this.finaleTimer=-1,this.coreGroup.visible=!1,this.coreHp=this.coreMaxHp,this.coreFlash=0,this.coreShockwaveCd=4.6,this.coreSummonCd=6.5,this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.deps.gameState.ratingOverride="NaN ★",this.deps.gameState.ratingTag="RATE US 5 STARS OR ELSE",this.deps.gameState.weirdness=999,this.deps.hud.setFlatlinedVisible(!1),this.deps.hud.setCookieSpamVisible(!0),this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=58,this.deps.camera.rotation.z=0,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.taxi.reset(0,-24,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading);const t=[{x:-6.5,z:10},{x:6.5,z:10},{x:-3.5,z:15},{x:3.5,z:15},{x:0,z:19},{x:0,z:8}];for(const i of t)this.spawnGlitchDrone(i.x,i.z);const e=[{title:"ACCEPT 4,291",sub:"COOKIES? [SHOOT TO CLOSE]",x:-5.5,y:3.1,z:4.5,bg:"#1e1030",b:"#ff3da6",fg:"#ffd24a"},{title:"UPGRADE TO",sub:"5★ PRO+ ($99.99/SEC)",x:5.5,y:3.3,z:4.5,bg:"#082430",b:"#35e6ff",fg:"#4aff9d"},{title:"VERIFY HUMAN",sub:"SELECT ALL TAXIS (0/9)",x:0,y:4.2,z:10.5,bg:"#2c1905",b:"#ffd24a",fg:"#ff6b7a"}];for(const i of e){const n=Za(i.title,i.sub,i.bg,i.b,i.fg),s=new L(new Ue(3.4,1.35),new Ht({map:n,side:Me}));s.position.set(i.x,i.y,i.z),this.dynamicGroup.add(s),this.popups.push({mesh:s,x:i.x,y:i.y,z:i.z,alive:!0,phase:Math.random()*6.28})}this.deps.onAtmosphereChange(this.slopMix,this.glitchLevel,0,0),this.updateStreetlightPool()}clearDynamic(){this.dynamicGroup.clear(),this.tracerGroup.clear(),this.finaleGroup.clear(),this.drones.length=0,this.popups.length=0,this.nodes.length=0,this.shockwaves.length=0,this.tracers.length=0,this.confetti.length=0}spawnGlitchDrone(t,e){const i=new Rt,n=[16723622,3532543,16765514],s=n[Math.floor(Math.random()*n.length)],a=new nt({color:2102568,emissive:new tt(s),emissiveIntensity:.42,roughness:.45}),r=new Ht({color:s,wireframe:!0}),l=new L(new et(.68,1.35,.36),a);l.position.y=1.05,i.add(l);const c=new L(new et(2.15,.2,.2),a);c.position.y=1.48,i.add(c);for(const u of[-1,1])for(let p=0;p<6;p++){const g=new L(new et(.18,.04,.04),new Ht({color:16765514}));g.position.set(u*1.15,1.34+p*.055,(p-2.5)*.035),i.add(g)}const d=new L(new et(.42,.42,.42),a);d.position.y=1.96,i.add(d);const h=new L(new et(.9,2.2,.6),r);h.position.y=1.12,i.add(h),i.position.set(t,0,e),this.dynamicGroup.add(i),this.drones.push({group:i,bodyMat:a,x:t,z:e,hp:60,alive:!0,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.4,fireCooldown:1.4+Math.random()*1.4,flashTimer:0,deathTilt:0})}enterStage2Core(){if(this.stage==="STAGE2_CORE")return;this.stage="STAGE2_CORE",this.coreGroup.visible=!0,this.coreHp=this.coreMaxHp,this.deps.audio.playBossSting(),this.deps.particles.emitPlasmaBurst(xe.x,xe.y,xe.z,1,.25,.85,30);const t=[3532543,16727462,16765514];for(let e=0;e<3;e++){const i=new nt({color:t[e],emissive:new tt(t[e]),emissiveIntensity:2,roughness:.2}),n=new L(new $i(.95,0),i);this.dynamicGroup.add(n);const s=new L(new wt(.08,.08,1,6,1,!0),new Ht({color:t[e],transparent:!0,opacity:.6,blending:ve,depthWrite:!1}));this.dynamicGroup.add(s),this.nodes.push({mesh:n,mat:i,tether:s,angle:e/3*Math.PI*2,x:xe.x,y:xe.y-2.2,z:xe.z,hp:110,alive:!0,flashTimer:0})}this.deps.hud.showDialogue("THE PROMPT CORE",'"ERROR: TOO MANY FINGERS DETECTED. Destroy the 3 orbiting Hallucination Nodes to expose the Core!"'),this.deps.hud.showToast("STAGE 2: DESTROY THE 3 HALLUCINATION NODES","warn")}triggerFinale(){this.mode="FINALE",this.finaleTimer=2.6,this.coreGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setCookieSpamVisible(!1),this.deps.audio.playBrokenFanfare(),this.deps.gameState.addCash(5e3),this.deps.gameState.weirdness=999,this.deps.particles.emitPlasmaBurst(xe.x,xe.y,xe.z,1,.85,.2,48),this.deps.particles.emitPlasmaBurst(xe.x,xe.y,xe.z,.2,.95,1,42);const t=new et(.65,.08,.34),e=new Ht({color:3735418}),i=new $i(.45,0),n=new Ht({color:16765514});for(let a=0;a<64;a++){const r=a%2===0,l=new L(r?i:t,r?n:e);l.position.set(xe.x,xe.y,xe.z),this.finaleGroup.add(l);const c=Math.random()*Math.PI*2,d=4+Math.random()*14;this.confetti.push({mesh:l,vx:Math.cos(c)*d,vy:3+Math.random()*11,vz:Math.sin(c)*d,rx:(Math.random()-.5)*6,ry:(Math.random()-.5)*6})}const s=[{t:"GENERATED IN 0.04s",y:6.2,x:-4.5,bg:"#160926",b:"#35e6ff",fg:"#ffd24a"},{t:"NO REFUNDS",y:4.8,x:4.8,bg:"#260814",b:"#ff3da6",fg:"#ffffff"},{t:"5.00 ★ SYNERGY",y:8,x:0,bg:"#211904",b:"#ffd24a",fg:"#38ff7a"}];for(const a of s){const r=Za(a.t,"",a.bg,a.b,a.fg),l=new L(new Ue(5.6,1.8),new Ht({map:r,side:Me}));l.position.set(a.x,a.y,12),this.finaleGroup.add(l)}this.deps.hud.showToast("CORE SHATTERED · GENERATED IN 0.04s · NO REFUNDS","gold")}getSnapshot(){const t=this.deps.taxi.root.position,e=this.mode==="DRIVING",i=e?t.x:this.playerX,n=e?t.z:this.playerZ,s=this.nodes.filter(c=>c.alive).length,a=this.stage==="STAGE2_CORE"&&s===0,r=e&&this.deps.taxi.getSpeedMs()<14,l=this.mode==="ON_FOOT"&&Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8;return{mode:this.mode,stage:this.stage,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,dronesRemaining:this.drones.filter(c=>c.alive).length,nodesRemaining:s,coreHp:Math.ceil(Math.max(0,this.coreHp)),coreMaxHp:this.coreMaxHp,coreExposed:a,canToggleCab:r||l,promptText:r?"PRESS [E] TO EXIT CAB & PURGE":l?"PRESS [E] TO RETURN TO CAB":"",speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:t.x,taxiZ:t.z,targetX:xe.x,targetZ:xe.z,distance:Math.hypot(i-xe.x,n-xe.z)}}handleInteract(){if(this.deps.gameState.state==="ACT4_GLITCH"&&!(this.mode==="DEAD"||this.mode==="FINALE")){if(this.mode==="DRIVING")this.deps.taxi.getSpeedMs()<14&&this.exitCab();else if(this.mode==="ON_FOOT"){const t=this.deps.taxi.root.position;Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8&&this.returnToCab()}}}exitCab(){const t=this.deps.taxi;t.vx=0,t.vz=0,t.forwardSpeed=0,t.lateralSpeed=0,t.driftIntensity=0;const e=Math.cos(t.heading),i=-Math.sin(t.heading);this.playerX=t.root.position.x+e*2.5,this.playerZ=t.root.position.z+i*2.5,this.resolvePlayerCollisions(.55),this.playerYaw=Math.atan2(-(xe.x-this.playerX),-(xe.z-this.playerZ)),this.playerPitch=.08,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=68,this.deps.camera.updateProjectionMatrix(),this.mode="ON_FOOT",this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas)}returnToCab(){this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.mode="DRIVING",this.deps.camera.fov=58,this.deps.camera.rotation.z=0,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading)}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT4_GLITCH"||this.mode!=="ON_FOOT"||t.button!==0||(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT4_GLITCH"||this.mode!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.15,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.mode!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;if(this.ammo<=0){this.startReload();return}this.ammo--,this.fireCooldown=.11,this.muzzleFlashTimer=.048,this.recoilKick=Math.min(.11,this.recoilKick+.068),this.recoilPitch+=.017,this.fpsShakeTrauma=Math.min(.65,this.fpsShakeTrauma+.22),this.deps.audio.playGunshot(),this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);let t=95;for(const c of this.deps.city.aabbs){const d=xv(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,c,t);d!==null&&d<t&&(t=d)}let e=t,i="NONE",n=null,s=null,a=null;for(const c of this.drones){if(!c.alive)continue;const d=this.tmpOrigin.x-c.x,h=this.tmpOrigin.z-c.z,u=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(u<1e-6)continue;const p=2*(d*this.tmpDir.x+h*this.tmpDir.z),g=d*d+h*h-.85*.85,x=p*p-4*u*g;if(x<0)continue;const m=(-p-Math.sqrt(x))/(2*u),f=this.tmpOrigin.y+this.tmpDir.y*m;m>=0&&m<e&&f>=0&&f<=2.3&&(e=m,i="DRONE",n=c)}for(const c of this.popups){if(!c.alive)continue;const d=this.tmpOrigin.x-c.x,h=this.tmpOrigin.y-c.y,u=this.tmpOrigin.z-c.z,p=d*this.tmpDir.x+h*this.tmpDir.y+u*this.tmpDir.z,g=d*d+h*h+u*u-1.55*1.55,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="POPUP",s=c)}}for(const c of this.nodes){if(!c.alive)continue;const d=this.tmpOrigin.x-c.x,h=this.tmpOrigin.y-c.y,u=this.tmpOrigin.z-c.z,p=d*this.tmpDir.x+h*this.tmpDir.y+u*this.tmpDir.z,g=d*d+h*h+u*u-1.35*1.35,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="NODE",a=c)}}if(this.stage==="STAGE2_CORE"&&this.coreGroup.visible){const c=this.coreGroup.position.y,d=this.tmpOrigin.x-xe.x,h=this.tmpOrigin.y-c,u=this.tmpOrigin.z-xe.z,p=d*this.tmpDir.x+h*this.tmpDir.y+u*this.tmpDir.z,g=d*d+h*h+u*u-2.9*2.9,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="CORE")}}const r=this.muzzleTipAnchor.getWorldPosition(new I);this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,e),i==="DRONE"&&n?(n.hp-=30,n.flashTimer=.08,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.25,.85,8),this.deps.hud.triggerHitMarker(n.hp<=0),n.hp<=0&&(n.alive=!1,this.deps.audio.playDistortedChime(),this.deps.gameState.addCash(75),this.stage==="STAGE1_SWARM"&&this.drones.every(c=>!c.alive)&&this.enterStage2Core())):i==="POPUP"&&s?(s.alive=!1,s.mesh.visible=!1,this.deps.audio.playErrorBeep(),this.deps.particles.emitPlasmaBurst(s.x,s.y,s.z,.2,.95,1,14),this.deps.gameState.addCash(50),this.deps.hud.triggerHitMarker(!0),this.deps.hud.showToast("POP-UP TERMINATED · +$50","gold")):i==="NODE"&&a?(a.hp-=30,a.flashTimer=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.25,.95,1,10),this.deps.hud.triggerHitMarker(a.hp<=0),a.hp<=0&&(a.alive=!1,a.mesh.visible=!1,a.tether.visible=!1,this.deps.audio.playDistortedChime(),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(a.x,a.y,a.z,1,.85,.2,20),this.nodes.every(c=>!c.alive)&&this.deps.hud.showToast("PROMPT CORE EXPOSED — FIRE AT WILL!","gold"))):i==="CORE"?this.nodes.some(d=>d.alive)?(this.deps.audio.playErrorBeep(),this.deps.hud.showToast(`SHIELDED — DESTROY ${this.nodes.filter(d=>d.alive).length} ORBITING NODES FIRST`,"warn")):(this.coreHp-=32,this.coreFlash=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.72,.25,10),this.deps.hud.triggerHitMarker(this.coreHp<=0),this.coreHp<=0&&this.triggerFinale()):e<94&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.4),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z);const l=Math.random()>.5?3532543:16732067;this.spawnTracer(r,this.tmpEnd,l,.085,.026)}spawnShockwave(t,e){const i=new Ht({color:Math.random()>.5?16723622:3532543,transparent:!0,opacity:.82,side:Me,blending:ve,depthWrite:!1}),n=new L(new Ii(.85,1.25,36),i);n.rotation.x=-Math.PI/2,n.position.set(t,.09,e),this.dynamicGroup.add(n),this.shockwaves.push({mesh:n,mat:i,x:t,z:e,radius:1.2,maxRadius:26,hitPlayer:!1})}spawnTracer(t,e,i,n,s){const a=new I().subVectors(e,t),r=a.length();if(r<.1)return;const l=new Ht({color:i,transparent:!0,opacity:.92,blending:ve,depthWrite:!1}),c=new L(new wt(s,s,r,5,1,!0),l);c.position.copy(t).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(de.DEFAULT_UP,a.normalize()),this.tracerGroup.add(c),this.tracers.push({mesh:c,mat:l,life:0,maxLife:n})}update(t){const e=this.mode==="FINALE"?.35:1,i=t*e;this.elapsed+=t,this.slopMix=Math.min(1,this.slopMix+t*.6);const n=this.mode==="FINALE"?.82:this.stage==="STAGE2_CORE"?.34:.2,s=Math.sin(this.elapsed*13.7)*Math.sin(this.elapsed*4.3)>.88?.28:0;this.glitchLevel=Math.min(1,n+s);const a=Math.sin(this.elapsed*1.65)*2.2,r=Math.sin(this.elapsed*1.15)*.028;if(this.deps.onAtmosphereChange(this.slopMix,this.glitchLevel,a,r),this.deps.audio.updateGlitchStutter(this.mode==="DRIVING"||this.mode==="ON_FOOT",t),this.gagTimer-=t,this.gagTimer<=0&&this.mode!=="FINALE"){this.gagTimer=3.2;const l=[["NaN ★","RATE US 5 STARS OR ELSE"],["4.999999 ★","SYNERGY: 404%"],["∞ ★","GENERATED IN 0.04s"],["0.00 ★","ALGORITHM ANGRY"]];this.gagIndex=(this.gagIndex+1)%l.length,this.deps.gameState.ratingOverride=l[this.gagIndex][0],this.deps.gameState.ratingTag=l[this.gagIndex][1]}this.floatingHands.forEach((l,c)=>{l.position.y=(c===0?8.2:9.4)+Math.sin(this.elapsed*1.9+c*2)*.9,l.rotation.y+=i*(c===0?.65:-.55)}),this.floatingCabs.forEach((l,c)=>{l.rotation.x+=i*(.4+c*.2),l.rotation.y+=i*(.6-c*.15),l.position.y+=Math.sin(this.elapsed*3.1+c)*.015}),this.wireRings.forEach((l,c)=>{l.rotation.x+=i*(.5+c*.25),l.rotation.y+=i*(.7-c*.18);const d=.92+Math.sin(this.elapsed*2.2+c)*.14;l.scale.setScalar(d)});for(const l of this.portalMats)l.uniforms.uTime.value=this.elapsed;for(const l of this.popups)l.alive&&(l.phase+=i*2.6,l.mesh.position.y=l.y+Math.sin(l.phase)*.24,l.mesh.lookAt(this.deps.camera.position));if(this.coreGroup.visible){this.coreGroup.position.y=xe.y+Math.sin(this.elapsed*1.8)*.65,this.coreMesh.rotation.x+=i*.9,this.coreMesh.rotation.y+=i*1.3,this.coreCage.rotation.y-=i*1.1,this.coreFlash>0&&(this.coreFlash-=i,this.coreMat.emissive.setHex(this.coreFlash>0?16777215:16723622));for(const l of this.nodes){if(!l.alive)continue;l.angle+=i*1.05,l.x=xe.x+Math.cos(l.angle)*6.8,l.y=this.coreGroup.position.y-2.4+Math.sin(this.elapsed*2.5+l.angle)*.6,l.z=xe.z+Math.sin(l.angle)*6.8,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.y+=i*2.4,l.flashTimer>0&&(l.flashTimer-=i,l.mat.emissive.setHex(l.flashTimer>0?16777215:3532543));const c=new I(l.x,l.y,l.z),d=new I(xe.x,this.coreGroup.position.y,xe.z),h=new I().subVectors(d,c);l.tether.scale.set(1,h.length(),1),l.tether.position.copy(c).addScaledVector(h,.5),l.tether.quaternion.setFromUnitVectors(de.DEFAULT_UP,h.normalize())}if((this.mode==="DRIVING"||this.mode==="ON_FOOT")&&(this.coreShockwaveCd-=i,this.coreShockwaveCd<=0&&(this.coreShockwaveCd=4.8,this.spawnShockwave(xe.x,xe.z),this.deps.audio.playDistortedChime()),this.coreSummonCd-=i,this.coreSummonCd<=0&&this.drones.filter(l=>l.alive).length<2)){this.coreSummonCd=7.2;const l=Math.random()>.5?-9.5:9.5;this.spawnGlitchDrone(l,12),this.deps.audio.playPortalWhoosh()}}if(this.updateDrones(i),this.updateShockwaves(i),this.updateTracers(t),this.mode==="FINALE"){for(const l of this.confetti)l.vy-=6.5*i,l.mesh.position.x+=l.vx*i,l.mesh.position.y+=l.vy*i,l.mesh.position.z+=l.vz*i,l.mesh.rotation.x+=l.rx*i,l.mesh.rotation.y+=l.ry*i;this.finaleTimer-=t,this.finaleTimer<=0&&this.deps.gameState.setState("ENDING")}else this.mode==="DRIVING"?this.updateDriving(i):this.mode==="ON_FOOT"?this.updateOnFoot(i):this.deps.audio.updateVehicleAudio(0,0,0,!1);this.deps.hud.updateAct4(this.getSnapshot())}updateDriving(t){const{input:e,taxi:i,city:n,particles:s,audio:a,cameraRig:r}=this.deps,l=e.getDriveInput(),c=i.update(t,l,n.aabbs);for(const d of c.collisions)s.emitCollisionSparks(d.point.x,.2,d.point.z,d.normal.x,d.normal.z),a.playCollision(d.impactSpeed),r.addShake(Math.min(1,d.impactSpeed/18));if(c.driftIntensity>.16&&c.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,s.emitDriftSmoke(c.rearLeftWorld.x,c.rearLeftWorld.y,c.rearLeftWorld.z,i.vx,i.vz,c.driftIntensity),s.emitDriftSmoke(c.rearRightWorld.x,c.rearRightWorld.y,c.rearRightWorld.z,i.vx,i.vz,c.driftIntensity);this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.16,this.updateStreetlightPool()),a.updateVehicleAudio(c.speedKmh,Math.max(l.throttle,l.brake),c.driftIntensity,!0),r.updateChase(t,i.root.position,i.heading,c.speedMs)}updateOnFoot(t){const{input:e,camera:i,audio:n}=this.deps;n.updateVehicleAudio(0,0,0,!1);const{dx:s,dy:a}=e.consumeMouseDelta(),r=.0022;this.playerYaw-=s*r,this.playerPitch=Math.max(-.8,Math.min(.95,this.playerPitch-a*r));const l=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),c=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),d=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),h=d?9.4:5.8;let u=-Math.sin(this.playerYaw)*l+Math.cos(this.playerYaw)*c,p=-Math.cos(this.playerYaw)*l-Math.sin(this.playerYaw)*c;const g=Math.hypot(u,p);g>1e-4&&(u=u/g*h,p=p/g*h,this.bobPhase+=t*(d?13:8.5)),this.playerX+=u*t,this.playerZ+=p*t,this.resolvePlayerCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-s*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(a*4e-4-this.swayY)*(1-Math.exp(-12*t));const x=g>1e-4?Math.cos(this.bobPhase*.5)*.012:0,m=g>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,f=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.15)*Math.PI):0;this.weaponRoot.position.set(.28+x+this.swayX,-.26-m+this.swayY-f*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-f*.65,this.swayX*2,f*.35);let M=0,v=0;if(this.fpsShakeTrauma>.001){const y=this.fpsShakeTrauma*this.fpsShakeTrauma*.14;M=(Math.random()*2-1)*y,v=(Math.random()*2-1)*y,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+M,1.65+m*.6+v,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ))}updateDrones(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.drones){if(n.flashTimer>0&&(n.flashTimer-=t,n.bodyMat.emissiveIntensity=n.flashTimer>0?2.5:.42),!n.alive){n.deathTilt<Math.PI/2-.05&&(n.deathTilt+=t*4,n.group.rotation.x=-n.deathTilt);continue}const s=e-n.x,a=i-n.z,r=Math.hypot(s,a);n.group.rotation.y=Math.atan2(s,a),n.strafeTimer-=t,n.strafeTimer<=0&&(n.strafeDir*=-1,n.strafeTimer=1.1+Math.random()*1.4);const l=r>.01?s/r:0,c=r>.01?a/r:1;if(n.x+=-c*n.strafeDir*2.4*t,n.z+=l*n.strafeDir*2.4*t,n.x=Math.max(-14,Math.min(14,n.x)),n.z=Math.max(-24,Math.min(26,n.z)),n.group.position.set(n.x,Math.sin(this.elapsed*6+n.x)*.14,n.z),this.mode==="ON_FOOT"&&r<34&&(n.fireCooldown-=t,n.fireCooldown<=0)){n.fireCooldown=1.85+Math.random()*1.1,this.deps.audio.playEnemyShot();const d=new I(e+(Math.random()-.5)*1.8,1.35,i+(Math.random()-.5)*1.8);this.spawnTracer(new I(n.x,1.4,n.z),d,Math.random()>.5?16727462:3532543,.14,.024),Math.hypot(d.x-e,d.z-i)<1.1&&this.damagePlayer(6)}}}updateShockwaves(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.shockwaves.length-1;n>=0;n--){const s=this.shockwaves[n];s.radius+=t*13.5,s.mesh.scale.setScalar(s.radius),s.mat.opacity=Math.max(0,(1-s.radius/s.maxRadius)*.82),!s.hitPlayer&&Math.abs(Math.hypot(e-s.x,i-s.z)-s.radius)<1.15&&(s.hitPlayer=!0,this.damagePlayer(10)),s.radius>=s.maxRadius&&(this.dynamicGroup.remove(s.mesh),s.mesh.geometry.dispose(),s.mat.dispose(),this.shockwaves.splice(n,1))}}damagePlayer(t){this.mode!=="DRIVING"&&this.mode!=="ON_FOOT"||(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.36),this.deps.cameraRig.addShake(.26),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.mode="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0,"ACT 4")))}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}resolvePlayerCollisions(t){const e=[...this.deps.city.aabbs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),a=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),r=this.playerX-s,l=this.playerZ-a,c=r*r+l*l;if(!(c>=t*t))if(c>1e-6){const d=Math.sqrt(c),h=t-d;this.playerX+=r/d*h,this.playerZ+=l/d*h}else this.playerX+=t}}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const a=i[s],r=a.x-t,l=a.z-e;this.nearestLamps.push({anchor:a,distSq:r*r+l*l})}this.nearestLamps.sort((s,a)=>s.distSq-a.distSq);for(let s=0;s<n.length;s++){const a=this.nearestLamps[s];a&&n[s].position.set(a.anchor.x,a.anchor.y,a.anchor.z)}}}function yv(){const o=document.getElementById("game-canvas"),t=document.getElementById("ui-root"),e=new zg({canvas:o,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=Hr,e.toneMappingExposure=1.08,e.outputColorSpace=_e,e.shadowMap.enabled=!0,e.shadowMap.type=Vc;const i=new _h,n=new tt(1450552);i.background=n,i.fog=new jr(1450552,.0072),i.environment=ox(e);const s=new sx;i.add(s.mesh);const a=new Ze(56,window.innerWidth/window.innerHeight,.08,260);a.position.set(0,6,-12),i.add(a);const r=new Vg(e),l=new Wg(i,a);r.addPass(l);const c=new vs(new kt(window.innerWidth,window.innerHeight),.34,.42,.9);r.addPass(c);const d=new Yg;r.addPass(d);const h=new kh({uniforms:{tDiffuse:{value:null},uTime:{value:0},uGlitch:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform float uGlitch;
      varying vec2 vUv;

      float grain(vec2 uv, float t) {
        return fract(sin(dot(uv * 820.0 + t * 17.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      }

      void main() {
        vec2 uv = vUv;
        vec3 col;
        if (uGlitch > 0.01) {
          float jitter = sin(uv.y * 90.0 + uTime * 42.0) * 0.012 * uGlitch;
          float shift = 0.016 * uGlitch;
          float r = texture2D(tDiffuse, clamp(uv + vec2(shift + jitter, 0.0), 0.0, 1.0)).r;
          float g = texture2D(tDiffuse, clamp(uv + vec2(jitter, 0.0), 0.0, 1.0)).g;
          float b = texture2D(tDiffuse, clamp(uv - vec2(shift - jitter, 0.0), 0.0, 1.0)).b;
          col = clamp(vec3(r, g, b), vec3(0.0), vec3(8.0));
        } else {
          col = clamp(texture2D(tDiffuse, uv).rgb, vec3(0.0), vec3(8.0));
        }

        // Subtle cool-shadow / warm-highlight filmic split-tone
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        vec3 shadowTint = vec3(0.95, 0.99, 1.06);
        vec3 highTint = vec3(1.04, 1.0, 0.94);
        col *= mix(shadowTint, highTint, smoothstep(0.18, 0.78, lum));

        // Gentle cinematic contrast & saturation balance
        col = mix(vec3(lum), col, 1.08);
        col = pow(max(col, vec3(0.0)), vec3(0.97));

        // Subtle dark vignette + delicate film grain
        vec2 dv = vUv - 0.5;
        float vig = 1.0 - dot(dv, dv) * 0.52;
        col *= clamp(vig, 0.72, 1.0);
        col += grain(vUv, uTime) * 0.022;

        gl_FragColor = vec4(col, 1.0);
      }
    `});r.addPass(h);const u=new zu(6127298,2826782,.78);i.add(u);const p=new Ur(9812223,1.08);p.position.set(42,68,-28),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.camera.near=10,p.shadow.camera.far=180;const g=56;p.shadow.camera.left=-g,p.shadow.camera.right=g,p.shadow.camera.top=g,p.shadow.camera.bottom=-g,p.shadow.bias=-5e-4,i.add(p),i.add(p.target);const x=new Ur(7182824,.45);x.position.set(-55,38,48),x.castShadow=!1,i.add(x);const m=[];for(let K=0;K<6;K++){const st=new Mi(16757836,18,32,1.75);st.position.set(0,6.5,0),i.add(st),m.push(st)}const f=ix();i.add(f.group);const M=new rx(f.manholePositions);i.add(M.group);const v=new iv;i.add(v.root);const y=new hx(480);i.add(y.points);const R=new lx(2800,190);i.add(R.group);const b=new Zg,w=new $g,A=new jg,T=new ov;T.init();const _=new Jg(a),C=new sv(f.pickupSpots,b);i.add(C.group);const N=()=>A.unlock();window.addEventListener("pointerdown",N,{once:!0}),window.addEventListener("keydown",N,{once:!0});const B=(K,st=!0)=>{const ft=v.setVehicle(K);F.setActiveVehicleUI(K),st&&(A.unlock(),A.playCarSwitch(),F.showToast(`${ft.name} · ${ft.drivetrain}`,"info"))},F=new av(t,b,{onStartShift:()=>{A.unlock(),b.startShift(),T.getState().playing||T.play()},onStartFreeRoam:()=>{A.unlock(),b.startFreeRoam(),T.getState().playing||T.play()},onSelectVehicle:K=>B(K,!0),onReplayAct:()=>{A.unlock(),b.restartCurrentAct()},onReturnToMenu:()=>{A.unlock(),b.returnToMenu()},onAcceptCookies:()=>{A.unlock(),A.playErrorBeep(),b.addCash(5),F.showToast("+$5 data synergy bonus","gold")},onRadioToggle:()=>{A.unlock(),T.togglePlay()},onRadioPrev:()=>{A.unlock(),T.prev()},onRadioNext:()=>{A.unlock(),T.next()},onRadioVolume:K=>T.setVolume(K),onRadioFiles:K=>{A.unlock();const st=T.addLocalFiles(K);st>0&&F.showToast(`Loaded ${st} local track${st>1?"s":""} into radio`,"gold")},onRadioMode:K=>{A.unlock(),T.setMode(K)},onRadioYouTubeUrl:K=>{A.unlock();const st=T.loadYouTubeUrl(K);st.ok&&F.showToast(`Streaming: ${st.label}`,"gold")}});T.mountYouTubeContainer(F.getYouTubeMountElement()),T.onChange(K=>F.updateRadioState(K)),T.onNotice((K,st)=>F.showToast(K,st)),window.addEventListener("dragover",K=>{K.preventDefault()}),window.addEventListener("drop",K=>{if(K.preventDefault(),K.dataTransfer?.files&&K.dataTransfer.files.length>0){A.unlock();const st=T.addLocalFiles(K.dataTransfer.files);st>0&&F.showToast(`Added ${st} track${st>1?"s":""} to radio!`,"gold")}});const k=new nx(b,A,_,y,F);i.add(k.group);const X=new rv({gameState:b,input:w,audio:A,cameraRig:_,city:f,cityChaos:k,particles:y,taxi:v,hud:F,streetLightPool:m}),$=new lv({gameState:b,input:w,audio:A,cameraRig:_,city:f,cityChaos:k,particles:y,taxi:v,passengers:C,hud:F,streetLightPool:m}),H=new hv({scene:i,camera:a,canvas:o,gameState:b,input:w,audio:A,cameraRig:_,city:f,cityChaos:k,particles:y,taxi:v,hud:F,streetLightPool:m});let lt=0,mt=0;const St=new tt(1450552),Xt=new tt(1322020),Zt=new fv({scene:i,camera:a,canvas:o,gameState:b,input:w,audio:A,cameraRig:_,city:f,cityChaos:k,particles:y,taxi:v,hud:F,streetLightPool:m,onAtmosphereChange:(K,st,ft)=>{lt=K,mt=st,s.setAlienAtmosphere(K,st),i.fog.color.copy(St).lerp(Xt,K),i.fog.density=.0072+K*.0022,h.uniforms.uGlitch.value=ft}});let q=0,rt=0,at=0;const dt=f.flickeringNeons.map(K=>K.material.emissive.clone()),Pt=new vv({scene:i,camera:a,canvas:o,gameState:b,input:w,audio:A,cameraRig:_,city:f,particles:y,taxi:v,hud:F,streetLightPool:m,onAtmosphereChange:(K,st,ft,te)=>{if(q=K,at=ft,rt=te,s.setSlopMix(K),K>.01){const Ct=performance.now()*18e-5%1,P=new tt().setHSL(Ct,.58,.14);i.fog.color.copy(St).lerp(P,K*.72),i.fog.density=.0072+K*.0014}else i.fog.color.copy(St),i.fog.density=.0072,f.flickeringNeons.forEach((Ct,P)=>{Ct.material.emissive.copy(dt[P])});h.uniforms.uGlitch.value=st}}),Bt=new Map([["FREE_ROAM",X],["ACT1_TAXI",$],["ACT2_HITMAN",H],["ACT3_UFO",Zt],["ACT4_GLITCH",Pt]]);let Vt=null;b.events.on("act:restart",({act:K})=>{const st=Bt.get(K);st&&st===Vt&&st.reset()}),b.events.on("state:change",({to:K})=>{const st=K==="MENU"||K==="FREE_ROAM"||K==="ACT1_TAXI"||K==="ACT2_HITMAN"||K==="ACT3_UFO";if(k.group.visible=st,(!st||K==="MENU"||K==="FREE_ROAM")&&k.updateNavChevron(v.root.position,0,0,5104639,0,!1),K==="TRANSITION"){Vt?.exit(),Vt=null,A.playTeaserSting();return}if(K==="ENDING"||K==="MENU"){Vt?.exit(),Vt=null,a.rotation.z=0,q=0,rt=0,at=0,s.setSlopMix(0),s.setAlienAtmosphere(0,0),i.fog.color.copy(St),i.fog.density=.0072,h.uniforms.uGlitch.value=0,K==="ENDING"&&A.playBrokenFanfare();return}const ft=Bt.get(K)??null;ft!==Vt&&(Vt?.exit(),Vt=ft,Vt?.enter())}),b.events.on("fare:pickup",()=>A.playPickup()),b.events.on("fare:dropoff",()=>A.playDropoff());const ge=()=>b.state==="ACT2_HITMAN"&&H.getSnapshot().phase==="ON_FOOT"||b.state==="ACT3_UFO"&&Zt.getSnapshot().mode==="ON_FOOT"||b.state==="ACT4_GLITCH"&&Pt.getSnapshot().mode==="ON_FOOT";w.onKeyPress("KeyM",()=>{A.unlock();const K=A.toggleMute();T.setMuted(K),b.setMuted(K)}),w.onKeyPress("KeyV",()=>{if(ge())return;A.unlock();const K=v.cycleVehicle();F.setActiveVehicleUI(K.id),A.playCarSwitch(),F.showToast(`${K.name} · ${K.drivetrain}`,"info")}),w.onKeyPress("KeyC",()=>{ge()||b.state==="MENU"||(_.cycleViewMode(),F.showToast(`CAMERA: ${_.getViewModeLabel()}`,"info"))}),w.onKeyPress("BracketLeft",()=>{A.unlock(),T.prev(),F.showToast(`RADIO: ${T.getState().title}`,"info")}),w.onKeyPress("BracketRight",()=>{A.unlock(),T.next(),F.showToast(`RADIO: ${T.getState().title}`,"info")}),w.onKeyPress("KeyP",()=>{A.unlock();const K=T.togglePlay();F.showToast(K?`PLAYING: ${T.getState().title}`:"RADIO PAUSED","info")}),w.onKeyPress("KeyN",()=>{A.unlock(),b.state!=="TRANSITION"&&b.state!=="FREE_ROAM"&&b.triggerNextActTeaser()}),w.onKeyPress("KeyR",()=>{A.unlock(),b.state==="MENU"?b.startShift():b.restartCurrentAct()}),window.__FIVE_STARS__={getState:()=>({state:b.state,cash:b.cash,score:b.score,combo:b.combo,rating:b.rating,ratingTag:b.ratingTag,faresCompleted:b.faresCompleted,contractsCompleted:b.contractsCompleted,weirdness:b.weirdness,muted:b.muted,speedKmh:v.getSpeedKmh(),driftIntensity:v.driftIntensity,boostCharge:v.boostCharge,vehicleId:v.vehicleId,gear:v.gear,cameraMode:_.getViewModeLabel(),radio:T.getState(),taxi:{x:Math.round(v.root.position.x*100)/100,z:Math.round(v.root.position.z*100)/100,heading:Math.round(v.heading*1e3)/1e3},passenger:C.getSnapshot(v.root.position),act2:H.getSnapshot(),act3:Zt.getSnapshot(),act4:Pt.getSnapshot()}),startShift:()=>{A.unlock(),b.startShift()},startFreeRoam:()=>{A.unlock(),b.startFreeRoam()},nextAct:()=>{A.unlock(),b.triggerNextActTeaser()},restart:()=>{A.unlock(),b.restartCurrentAct()}},v.reset(0,0,0),$.updateStreetlightPool(),_.updateMenuOrbit(.016,v.root.position),F.syncScreens("MENU");const ne=()=>{const K=window.innerWidth,st=window.innerHeight;a.aspect=K/st,a.updateProjectionMatrix(),e.setSize(K,st),r.setSize(K,st),c.setSize(K,st)};window.addEventListener("resize",ne);let we=performance.now(),D=0;const Ne=K=>{requestAnimationFrame(Ne);const st=Math.min(.05,Math.max(.001,(K-we)/1e3));if(we=K,D+=st,b.state==="MENU"||b.state==="TRANSITION"||b.state==="ENDING"?(_.updateMenuOrbit(st,v.root.position),A.updateVehicleAudio(0,0,0,!1)):Vt&&Vt.update(st),b.state==="ACT4_GLITCH"&&q>.05){a.rotation.z=rt*q;const S=Pt.getSnapshot().mode==="ON_FOOT"?68:58;a.fov=S+at*q,a.updateProjectionMatrix()}const te=b.state==="ACT2_HITMAN"&&H.getSnapshot().phase==="ON_FOOT"||b.state==="ACT3_UFO"&&Zt.getSnapshot().mode==="ON_FOOT"||b.state==="ACT4_GLITCH"&&Pt.getSnapshot().mode==="ON_FOOT"?a.position:v.root.position;p.position.set(te.x+42,68,te.z-28),p.target.position.copy(te),p.target.updateMatrixWorld();const Ct=Math.sin(D*3.4)>.35;for(const S of f.blinkingLights)S.visible=Ct;const P=q>.2?.35:lt>.2?.55-mt*.2:.84;for(let S=0;S<f.flickeringNeons.length;S++){const G=f.flickeringNeons[S],J=Math.sin(D*(lt>.2||q>.2?29:19)+G.seed)*Math.sin(D*5.3+G.seed*.4);if(G.material.emissiveIntensity=J>P?G.baseIntensity*.22:G.baseIntensity,q>.1){const it=(D*.7+S*.33)%1;G.material.emissive.setHSL(it,.95,.55)}}s.update(D,a.position),M.update(st),y.update(st),R.update(D,a.position),h.uniforms.uTime.value=D,r.render()};requestAnimationFrame(Ne)}yv();
