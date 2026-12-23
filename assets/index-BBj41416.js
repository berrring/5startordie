(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pa="172",Ch=0,Ja=1,Ph=2,Rc=1,Cc=2,Hi=3,Zi=0,Ke=1,Me=2,qi=0,Jn=1,ve=2,Qa=3,tl=4,Ih=5,bn=100,Lh=101,Dh=102,Nh=103,Fh=104,Uh=200,Oh=201,zh=202,Bh=203,Br=204,kr=205,kh=206,Gh=207,Hh=208,Vh=209,Wh=210,Xh=211,qh=212,Yh=213,Kh=214,Gr=0,Hr=1,Vr=2,is=3,Wr=4,Xr=5,qr=6,Yr=7,Pc=0,Zh=1,jh=2,un=0,Ic=1,Lc=2,Dc=3,Ia=4,$h=5,Nc=6,Fc=7,el="attached",Jh="detached",Uc=300,ns=301,ss=302,Kr=303,Zr=304,Ho=306,Ze=1e3,hn=1001,Fo=1002,ti=1003,Oc=1004,Us=1005,di=1006,Ro=1007,Wi=1008,ji=1009,zc=1010,Bc=1011,Gs=1012,La=1013,An=1014,Ai=1015,Li=1016,Da=1017,Na=1018,os=1020,kc=35902,Gc=1021,Hc=1022,vi=1023,Vc=1024,Wc=1025,Qn=1026,rs=1027,Fa=1028,Ua=1029,Xc=1030,Oa=1031,za=1033,Co=33776,Po=33777,Io=33778,Lo=33779,jr=35840,$r=35841,Jr=35842,Qr=35843,ta=36196,ea=37492,ia=37496,na=37808,sa=37809,oa=37810,ra=37811,aa=37812,la=37813,ca=37814,ha=37815,da=37816,ua=37817,pa=37818,fa=37819,ma=37820,ga=37821,Do=36492,xa=36494,va=36495,qc=36283,_a=36284,ya=36285,Ma=36286,Hs=2300,Vs=2301,jo=2302,il=2400,nl=2401,sl=2402,Qh=2500,td=0,Yc=1,Ta=2,ed=3200,id=3201,Kc=0,nd=1,cn="",ye="srgb",ei="srgb-linear",Uo="linear",be="srgb",In=7680,ol=519,sd=512,od=513,rd=514,Zc=515,ad=516,ld=517,cd=518,hd=519,Sa=35044,rl="300 es",Xi=2e3,Oo=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let al=1234567;const zs=Math.PI/180,as=180/Math.PI;function Ri(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function ce(r,t,e){return Math.max(t,Math.min(e,r))}function Ba(r,t){return(r%t+t)%t}function dd(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function ud(r,t,e){return r!==t?(e-r)/(t-r):0}function Bs(r,t,e){return(1-e)*r+e*t}function pd(r,t,e,i){return Bs(r,t,1-Math.exp(-e*i))}function fd(r,t=1){return t-Math.abs(Ba(r,t*2)-t)}function md(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function gd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function xd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function vd(r,t){return r+Math.random()*(t-r)}function _d(r){return r*(.5-Math.random())}function yd(r){r!==void 0&&(al=r);let t=al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Md(r){return r*zs}function Td(r){return r*as}function Sd(r){return(r&r-1)===0&&r!==0}function wd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function bd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ed(r,t,e,i,n){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),d=o((t+i)/2),h=s((t-i)/2),u=o((t-i)/2),p=s((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":r.set(a*d,l*h,l*u,a*c);break;case"YZY":r.set(l*u,a*d,l*h,a*c);break;case"ZXZ":r.set(l*h,l*u,a*d,a*c);break;case"XZX":r.set(a*d,l*g,l*p,a*c);break;case"YXY":r.set(l*p,a*d,l*g,a*c);break;case"ZYZ":r.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ei(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ad={DEG2RAD:zs,RAD2DEG:as,generateUUID:Ri,clamp:ce,euclideanModulo:Ba,mapLinear:dd,inverseLerp:ud,lerp:Bs,damp:pd,pingpong:fd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:vd,randFloatSpread:_d,seededRandom:yd,degToRad:Md,radToDeg:Td,isPowerOfTwo:Sd,ceilPowerOfTwo:wd,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Ed,normalize:Ee,denormalize:Ei};class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,i,n,s,o,a,l,c){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=n,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],p=i[5],g=i[8],x=n[0],m=n[3],f=n[6],y=n[1],v=n[4],_=n[7],R=n[2],E=n[5],w=n[8];return s[0]=o*x+a*y+l*R,s[3]=o*m+a*v+l*E,s[6]=o*f+a*_+l*w,s[1]=c*x+d*y+h*R,s[4]=c*m+d*v+h*E,s[7]=c*f+d*_+h*w,s[2]=u*x+p*y+g*R,s[5]=u*m+p*v+g*E,s[8]=u*f+p*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-i*s*d+i*a*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,u=a*l-d*s,p=c*s-o*l,g=e*h+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(n*c-d*i)*x,t[2]=(a*i-n*o)*x,t[3]=u*x,t[4]=(d*e-n*l)*x,t[5]=(n*s-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $o=new ne;function jc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ws(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Rd(){const r=Ws("canvas");return r.style.display="block",r}const ll={};function jn(r){r in ll||(ll[r]=!0,console.warn(r))}function Cd(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Pd(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Id(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const cl=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hl=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){const r={enabled:!0,workingColorSpace:ei,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===be&&(n.r=Yi(n.r),n.g=Yi(n.g),n.b=Yi(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(n.r=ts(n.r),n.g=ts(n.g),n.b=ts(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===cn?Uo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[ei]:{primaries:t,whitePoint:i,transfer:Uo,toXYZ:cl,fromXYZ:hl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:i,transfer:be,toXYZ:cl,fromXYZ:hl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),r}const pe=Ld();function Yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ts(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ln;class Dd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ln===void 0&&(Ln=Ws("canvas")),Ln.width=t.width,Ln.height=t.height;const i=Ln.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ln}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nd=0;class $c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Jo(n[o].image)):s.push(Jo(n[o]))}else s=Jo(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Jo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Dd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;class ke extends ms{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,i=hn,n=hn,s=di,o=Wi,a=vi,l=ji,c=ke.DEFAULT_ANISOTROPY,d=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ri(),this.name="",this.source=new $c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ze:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ze:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Uc;ke.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,i=0,n=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(p+1)/2,R=(f+1)/2,E=(d+u)/4,w=(h+x)/4,A=(g+m)/4;return v>_&&v>R?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=E/i,s=w/i):_>R?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=E/n,s=A/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=w/s,n=A/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(u-d)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ud extends ms{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new ke(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new $c(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends Ud{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Jc extends ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ti,this.minFilter=ti,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Od extends ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ti,this.minFilter=ti,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],d=i[n+2],h=i[n+3];const u=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==u||c!==p||d!==g){let m=1-a;const f=l*u+c*p+d*g+h*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const R=Math.sqrt(v),E=Math.atan2(R,f*y);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}const _=a*y;if(l=l*m+u*_,c=c*m+p*_,d=d*m+g*_,h=h*m+x*_,m===1-a){const R=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=R,c*=R,d*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,s,o){const a=i[n],l=i[n+1],c=i[n+2],d=i[n+3],h=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+d*h+l*p-c*u,t[e+1]=l*g+d*u+c*h-a*p,t[e+2]=c*g+d*p+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(n/2),h=a(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(o-n)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-n)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+o*a+n*c-s*l,this._y=n*d+o*l+s*a-i*c,this._z=s*d+o*c+i*l-n*a,this._w=o*d-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=n*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),d=2*(a*e-s*n),h=2*(s*i-o*e);return this.x=e+l*c+o*h-a*d,this.y=i+l*d+a*c-s*h,this.z=n+l*h+s*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qo=new I,dl=new $i;class ui{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(s,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zs.copy(i.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),js.subVectors(this.max,ws),Dn.subVectors(t.a,ws),Nn.subVectors(t.b,ws),Fn.subVectors(t.c,ws),Qi.subVectors(Nn,Dn),tn.subVectors(Fn,Nn),gn.subVectors(Dn,Fn);let e=[0,-Qi.z,Qi.y,0,-tn.z,tn.y,0,-gn.z,gn.y,Qi.z,0,-Qi.x,tn.z,0,-tn.x,gn.z,0,-gn.x,-Qi.y,Qi.x,0,-tn.y,tn.x,0,-gn.y,gn.x,0];return!tr(e,Dn,Nn,Fn,js)||(e=[1,0,0,0,1,0,0,0,1],!tr(e,Dn,Nn,Fn,js))?!1:($s.crossVectors(Qi,tn),e=[$s.x,$s.y,$s.z],tr(e,Dn,Nn,Fn,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ui=[new I,new I,new I,new I,new I,new I,new I,new I],Ti=new I,Zs=new ui,Dn=new I,Nn=new I,Fn=new I,Qi=new I,tn=new I,gn=new I,ws=new I,js=new I,$s=new I,xn=new I;function tr(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){xn.fromArray(r,s);const a=n.x*Math.abs(xn.x)+n.y*Math.abs(xn.y)+n.z*Math.abs(xn.z),l=t.dot(xn),c=e.dot(xn),d=i.dot(xn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const zd=new ui,bs=new I,er=new I;class Ni{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(bs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(er.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(er)),this.expandByPoint(bs.copy(t.center).sub(er))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new I,ir=new I,Js=new I,en=new I,nr=new I,Qs=new I,sr=new I;class Vo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ir.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),en.copy(this.origin).sub(ir);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Js),a=en.dot(this.direction),l=-en.dot(Js),c=en.lengthSq(),d=Math.abs(1-o*o);let h,u,p,g;if(d>0)if(h=o*l-a,u=o*a-l,g=s*d,h>=0)if(u>=-g)if(u<=g){const x=1/d;h*=x,u*=x,p=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ir).addScaledVector(Js,u),p}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);const i=Oi.dot(this.direction),n=Oi.dot(Oi)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),d>=0?(s=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,n,s){nr.subVectors(e,t),Qs.subVectors(i,t),sr.crossVectors(nr,Qs);let o=this.direction.dot(sr),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;en.subVectors(this.origin,t);const l=a*this.direction.dot(Qs.crossVectors(en,Qs));if(l<0)return null;const c=a*this.direction.dot(nr.cross(en));if(c<0||l+c>o)return null;const d=-a*en.dot(sr);return d<0?null:this.at(d/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,i,n,s,o,a,l,c,d,h,u,p,g,x,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,d,h,u,p,g,x,m)}set(t,e,i,n,s,o,a,l,c,d,h,u,p,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Un.setFromMatrixColumn(t,0).length(),s=1/Un.setFromMatrixColumn(t,1).length(),o=1/Un.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const u=o*d,p=o*h,g=a*d,x=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*d,p=l*h,g=c*d,x=c*h;e[0]=u+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*d,p=l*h,g=c*d,x=c*h;e[0]=u-x*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*d,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*d,p=o*h,g=a*d,x=a*h;e[0]=l*d,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*h,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*d,e[4]=x-u*h,e[8]=g*h+p,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+g,e[10]=u-x*h}else if(t.order==="XZY"){const u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+x,e[5]=o*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,kd)}lookAt(t,e,i){const n=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),nn.crossVectors(i,ci),nn.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),nn.crossVectors(i,ci)),nn.normalize(),to.crossVectors(ci,nn),n[0]=nn.x,n[4]=to.x,n[8]=ci.x,n[1]=nn.y,n[5]=to.y,n[9]=ci.y,n[2]=nn.z,n[6]=to.z,n[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],y=i[3],v=i[7],_=i[11],R=i[15],E=n[0],w=n[4],A=n[8],S=n[12],M=n[1],C=n[5],N=n[9],O=n[13],B=n[2],k=n[6],X=n[10],j=n[14],V=n[3],ct=n[7],ut=n[11],Mt=n[15];return s[0]=o*E+a*M+l*B+c*V,s[4]=o*w+a*C+l*k+c*ct,s[8]=o*A+a*N+l*X+c*ut,s[12]=o*S+a*O+l*j+c*Mt,s[1]=d*E+h*M+u*B+p*V,s[5]=d*w+h*C+u*k+p*ct,s[9]=d*A+h*N+u*X+p*ut,s[13]=d*S+h*O+u*j+p*Mt,s[2]=g*E+x*M+m*B+f*V,s[6]=g*w+x*C+m*k+f*ct,s[10]=g*A+x*N+m*X+f*ut,s[14]=g*S+x*O+m*j+f*Mt,s[3]=y*E+v*M+_*B+R*V,s[7]=y*w+v*C+_*k+R*ct,s[11]=y*A+v*N+_*X+R*ut,s[15]=y*S+v*O+_*j+R*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+s*l*h-n*c*h-s*a*u+i*c*u+n*a*p-i*l*p)+x*(+e*l*p-e*c*u+s*o*u-n*o*p+n*c*d-s*l*d)+m*(+e*c*h-e*a*p-s*o*h+i*o*p+s*a*d-i*c*d)+f*(-n*a*d-e*l*h+e*a*u+n*o*h-i*o*u+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],y=h*m*c-x*u*c+x*l*p-a*m*p-h*l*f+a*u*f,v=g*u*c-d*m*c-g*l*p+o*m*p+d*l*f-o*u*f,_=d*x*c-g*h*c+g*a*p-o*x*p-d*a*f+o*h*f,R=g*h*l-d*x*l-g*a*u+o*x*u+d*a*m-o*h*m,E=e*y+i*v+n*_+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=y*w,t[1]=(x*u*s-h*m*s-x*n*p+i*m*p+h*n*f-i*u*f)*w,t[2]=(a*m*s-x*l*s+x*n*c-i*m*c-a*n*f+i*l*f)*w,t[3]=(h*l*s-a*u*s-h*n*c+i*u*c+a*n*p-i*l*p)*w,t[4]=v*w,t[5]=(d*m*s-g*u*s+g*n*p-e*m*p-d*n*f+e*u*f)*w,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*f-e*l*f)*w,t[7]=(o*u*s-d*l*s+d*n*c-e*u*c-o*n*p+e*l*p)*w,t[8]=_*w,t[9]=(g*h*s-d*x*s-g*i*p+e*x*p+d*i*f-e*h*f)*w,t[10]=(o*x*s-g*a*s+g*i*c-e*x*c-o*i*f+e*a*f)*w,t[11]=(d*a*s-o*h*s-d*i*c+e*h*c+o*i*p-e*a*p)*w,t[12]=R*w,t[13]=(d*x*n-g*h*n+g*i*u-e*x*u-d*i*m+e*h*m)*w,t[14]=(g*a*n-o*x*n-g*i*l+e*x*l+o*i*m-e*a*m)*w,t[15]=(o*h*n-d*a*n+d*i*l-e*h*l-o*i*u+e*a*u)*w,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,d=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,d*a+i,d*l-n*o,0,c*l-n*a,d*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,d=o+o,h=a+a,u=s*c,p=s*d,g=s*h,x=o*d,m=o*h,f=a*h,y=l*c,v=l*d,_=l*h,R=i.x,E=i.y,w=i.z;return n[0]=(1-(x+f))*R,n[1]=(p+_)*R,n[2]=(g-v)*R,n[3]=0,n[4]=(p-_)*E,n[5]=(1-(u+f))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(g+v)*w,n[9]=(m-y)*w,n[10]=(1-(u+x))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Un.set(n[0],n[1],n[2]).length();const o=Un.set(n[4],n[5],n[6]).length(),a=Un.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Si.copy(this);const c=1/s,d=1/o,h=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=d,Si.elements[5]*=d,Si.elements[6]*=d,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,e.setFromRotationMatrix(Si),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=Xi){const l=this.elements,c=2*s/(e-t),d=2*s/(i-n),h=(e+t)/(e-t),u=(i+n)/(i-n);let p,g;if(a===Xi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Oo)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Xi){const l=this.elements,c=1/(e-t),d=1/(i-n),h=1/(o-s),u=(e+t)*c,p=(i+n)*d;let g,x;if(a===Xi)g=(o+s)*h,x=-2*h;else if(a===Oo)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Un=new I,Si=new jt,Bd=new I(0,0,0),kd=new I(1,1,1),nn=new I,to=new I,ci=new I,ul=new jt,pl=new $i;class Di{constructor(t=0,e=0,i=0,n=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],d=n[9],h=n[2],u=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ul.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ul,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pl.setFromEuler(this),this.setFromQuaternion(pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class Qc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gd=0;const fl=new I,On=new $i,zi=new jt,eo=new I,Es=new I,Hd=new I,Vd=new $i,ml=new I(1,0,0),gl=new I(0,1,0),xl=new I(0,0,1),vl={type:"added"},Wd={type:"removed"},zn={type:"childadded",child:null},or={type:"childremoved",child:null};class de extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new I,e=new Di,i=new $i,n=new I(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new ne}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.multiply(On),this}rotateOnWorldAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.premultiply(On),this}rotateX(t){return this.rotateOnAxis(ml,t)}rotateY(t){return this.rotateOnAxis(gl,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return fl.copy(t).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ml,t)}translateY(t){return this.translateOnAxis(gl,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?eo.copy(t):eo.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Es,eo,this.up):zi.lookAt(eo,Es,this.up),this.quaternion.setFromRotationMatrix(zi),n&&(zi.extractRotation(n.matrixWorld),On.setFromRotationMatrix(zi),this.quaternion.premultiply(On.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vl),zn.child=t,this.dispatchEvent(zn),zn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),or.child=t,this.dispatchEvent(or),or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vl),zn.child=t,this.dispatchEvent(zn),zn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}de.DEFAULT_UP=new I(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new I,Bi=new I,rr=new I,ki=new I,Bn=new I,kn=new I,_l=new I,ar=new I,lr=new I,cr=new I,hr=new _e,dr=new _e,ur=new _e;class xi{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),wi.subVectors(t,e),n.cross(wi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){wi.subVectors(n,e),Bi.subVectors(i,e),rr.subVectors(t,e);const o=wi.dot(wi),a=wi.dot(Bi),l=wi.dot(rr),c=Bi.dot(Bi),d=Bi.dot(rr),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(c*l-a*d)*u,g=(o*d-a*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return hr.setScalar(0),dr.setScalar(0),ur.setScalar(0),hr.fromBufferAttribute(t,e),dr.fromBufferAttribute(t,i),ur.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(hr,s.x),o.addScaledVector(dr,s.y),o.addScaledVector(ur,s.z),o}static isFrontFacing(t,e,i,n){return wi.subVectors(i,e),Bi.subVectors(t,e),wi.cross(Bi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),wi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return xi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,a;Bn.subVectors(n,i),kn.subVectors(s,i),ar.subVectors(t,i);const l=Bn.dot(ar),c=kn.dot(ar);if(l<=0&&c<=0)return e.copy(i);lr.subVectors(t,n);const d=Bn.dot(lr),h=kn.dot(lr);if(d>=0&&h<=d)return e.copy(n);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(i).addScaledVector(Bn,o);cr.subVectors(t,s);const p=Bn.dot(cr),g=kn.dot(cr);if(g>=0&&p<=g)return e.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(kn,a);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return _l.subVectors(s,n),a=(h-d)/(h-d+(p-g)),e.copy(n).addScaledVector(_l,a);const f=1/(m+x+u);return o=x*f,a=u*f,e.copy(i).addScaledVector(Bn,o).addScaledVector(kn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},io={h:0,s:0,l:0};function pr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Q{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=pe.workingColorSpace){if(t=Ba(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=pr(o,s,t+1/3),this.g=pr(o,s,t),this.b=pr(o,s,t-1/3)}return pe.toWorkingColorSpace(this,n),this}setStyle(t,e=ye){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const i=th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return pe.fromWorkingColorSpace(qe.copy(this),t),Math.round(ce(qe.r*255,0,255))*65536+Math.round(ce(qe.g*255,0,255))*256+Math.round(ce(qe.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(qe.copy(this),e);const i=qe.r,n=qe.g,s=qe.b,o=Math.max(i,n,s),a=Math.min(i,n,s);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=ye){pe.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,i=qe.g,n=qe.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(sn),this.setHSL(sn.h+t,sn.s+e,sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(sn),t.getHSL(io);const i=Bs(sn.h,io.h,e),n=Bs(sn.s,io.s,e),s=Bs(sn.l,io.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Q;Q.NAMES=th;let Xd=0;class Ci extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Jn,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Br,this.blendDst=kr,this.blendEquation=bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=In,this.stencilZFail=In,this.stencilZPass=In,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Br&&(i.blendSrc=this.blendSrc),this.blendDst!==kr&&(i.blendDst=this.blendDst),this.blendEquation!==bn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==In&&(i.stencilFail=this.stencilFail),this.stencilZFail!==In&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==In&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class kt extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new I,no=new Gt;class ze{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sa,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),t}}class eh extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ih extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Te extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}}let qd=0;const mi=new jt,fr=new de,Gn=new I,hi=new ui,As=new ui,Ve=new I;class Ne extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jc(t)?ih:eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ne().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return fr.lookAt(t),fr.updateMatrix(),this.applyMatrix4(fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];hi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(hi.min,As.min),hi.expandByPoint(Ve),Ve.addVectors(hi.max,As.max),hi.expandByPoint(Ve)):(hi.expandByPoint(As.min),hi.expandByPoint(As.max))}hi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Ve.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ve));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Ve.fromBufferAttribute(a,c),l&&(Gn.fromBufferAttribute(t,c),Ve.add(Gn)),n=Math.max(n,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new I,l[A]=new I;const c=new I,d=new I,h=new I,u=new Gt,p=new Gt,g=new Gt,x=new I,m=new I;function f(A,S,M){c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),u.fromBufferAttribute(s,A),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(C),a[A].add(x),a[S].add(x),a[M].add(x),l[A].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){const M=y[A],C=M.start,N=M.count;for(let O=C,B=C+N;O<B;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const v=new I,_=new I,R=new I,E=new I;function w(A){R.fromBufferAttribute(n,A),E.copy(R);const S=a[A];v.copy(S),v.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(E,S);const C=_.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,S=y.length;A<S;++A){const M=y[A],C=M.start,N=M.count;for(let O=C,B=C+N;O<B;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const n=new I,s=new I,o=new I,a=new I,l=new I,c=new I,d=new I,h=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),d.subVectors(o,s),h.subVectors(n,s),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,s),h.subVectors(n,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new ze(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(n[l]=d,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yl=new jt,vn=new Vo,so=new Ni,Ml=new I,oo=new I,ro=new I,ao=new I,mr=new I,lo=new I,Tl=new I,co=new I;class L extends de{constructor(t=new Ne,e=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(s&&a){lo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=a[l],h=s[l];d!==0&&(mr.fromBufferAttribute(h,t),o?lo.addScaledVector(mr,d):lo.addScaledVector(mr.sub(e),d))}e.add(lo)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(s),vn.copy(t.ray).recast(t.near),!(so.containsPoint(vn.origin)===!1&&(vn.intersectSphere(so,Ml)===null||vn.origin.distanceToSquared(Ml)>(t.far-t.near)**2))&&(yl.copy(s).invert(),vn.copy(t.ray).applyMatrix4(yl),!(i.boundingBox!==null&&vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,R=v;_<R;_+=3){const E=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);n=ho(this,f,t,i,c,d,h,E,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);n=ho(this,o,t,i,c,d,h,y,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,R=v;_<R;_+=3){const E=_,w=_+1,A=_+2;n=ho(this,f,t,i,c,d,h,E,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const y=m,v=m+1,_=m+2;n=ho(this,o,t,i,c,d,h,y,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Yd(r,t,e,i,n,s,o,a){let l;if(t.side===Ke?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===Zi,a),l===null)return null;co.copy(a),co.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:r}}function ho(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,oo),r.getVertexPosition(l,ro),r.getVertexPosition(c,ao);const d=Yd(r,t,e,i,oo,ro,ao,Tl);if(d){const h=new I;xi.getBarycoord(Tl,oo,ro,ao,h),n&&(d.uv=xi.getInterpolatedAttribute(n,a,l,c,h,new Gt)),s&&(d.uv1=xi.getInterpolatedAttribute(s,a,l,c,h,new Gt)),o&&(d.normal=xi.getInterpolatedAttribute(o,a,l,c,h,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new I,materialIndex:0};xi.getNormal(oo,ro,ao,u.normal),d.face=u,d.barycoord=h}return d}class it extends Ne{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(h,2));function g(x,m,f,y,v,_,R,E,w,A,S){const M=_/w,C=R/A,N=_/2,O=R/2,B=E/2,k=w+1,X=A+1;let j=0,V=0;const ct=new I;for(let ut=0;ut<X;ut++){const Mt=ut*C-O;for(let Xt=0;Xt<k;Xt++){const Bt=Xt*M-N;ct[x]=Bt*y,ct[m]=Mt*v,ct[f]=B,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[f]=E>0?1:-1,d.push(ct.x,ct.y,ct.z),h.push(Xt/w),h.push(1-ut/A),j+=1}}for(let ut=0;ut<A;ut++)for(let Mt=0;Mt<w;Mt++){const Xt=u+Mt+k*ut,Bt=u+Mt+k*(ut+1),q=u+(Mt+1)+k*(ut+1),nt=u+(Mt+1)+k*ut;l.push(Xt,Bt,nt),l.push(Bt,q,nt),V+=6}a.addGroup(p,V,S),p+=V,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new it(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Qe(r){const t={};for(let e=0;e<r.length;e++){const i=ls(r[e]);for(const n in i)t[n]=i[n]}return t}function Kd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function nh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const cs={clone:ls,merge:Qe};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ce extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sh extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const on=new I,Sl=new Gt,wl=new Gt;class Ye extends sh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){on.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(on.x,on.y).multiplyScalar(-t/on.z),on.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(on.x,on.y).multiplyScalar(-t/on.z)}getViewSize(t,e){return this.getViewBounds(t,Sl,wl),e.subVectors(wl,Sl)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hn=-90,Vn=1;class $d extends de{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ye(Hn,Vn,t,e);n.layers=this.layers,this.add(n);const s=new Ye(Hn,Vn,t,e);s.layers=this.layers,this.add(s);const o=new Ye(Hn,Vn,t,e);o.layers=this.layers,this.add(o);const a=new Ye(Hn,Vn,t,e);a.layers=this.layers,this.add(a);const l=new Ye(Hn,Vn,t,e);l.layers=this.layers,this.add(l);const c=new Ye(Hn,Vn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class oh extends ke{constructor(t,e,i,n,s,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,i,n,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jd extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new oh(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new it(5,5,5),s=new Ce({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:qi});s.uniforms.tEquirect.value=e;const o=new L(n,s),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=di),new $d(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}class ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(t),this.density=e}clone(){return new ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rh extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ah{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new I;class Xs{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ga extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wn;const Rs=new I,Xn=new I,qn=new I,Yn=new Gt,Cs=new Gt,lh=new jt,uo=new I,Ps=new I,po=new I,bl=new Gt,gr=new Gt,El=new Gt;class ch extends de{constructor(t=new Ga){if(super(),this.isSprite=!0,this.type="Sprite",Wn===void 0){Wn=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ah(e,5);Wn.setIndex([0,1,2,0,2,3]),Wn.setAttribute("position",new Xs(i,3,0,!1)),Wn.setAttribute("uv",new Xs(i,2,3,!1))}this.geometry=Wn,this.material=t,this.center=new Gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xn.setFromMatrixScale(this.matrixWorld),lh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xn.multiplyScalar(-qn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;fo(uo.set(-.5,-.5,0),qn,o,Xn,n,s),fo(Ps.set(.5,-.5,0),qn,o,Xn,n,s),fo(po.set(.5,.5,0),qn,o,Xn,n,s),bl.set(0,0),gr.set(1,0),El.set(1,1);let a=t.ray.intersectTriangle(uo,Ps,po,!1,Rs);if(a===null&&(fo(Ps.set(-.5,.5,0),qn,o,Xn,n,s),gr.set(0,1),a=t.ray.intersectTriangle(uo,po,Ps,!1,Rs),a===null))return;const l=t.ray.origin.distanceTo(Rs);l<t.near||l>t.far||e.push({distance:l,point:Rs.clone(),uv:xi.getInterpolation(Rs,uo,Ps,po,bl,gr,El,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fo(r,t,e,i,n,s){Yn.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(Cs.x=s*Yn.x-n*Yn.y,Cs.y=n*Yn.x+s*Yn.y):Cs.copy(Yn),r.copy(t),r.x+=Cs.x,r.y+=Cs.y,r.applyMatrix4(lh)}const Al=new I,Rl=new _e,Cl=new _e,Qd=new I,Pl=new jt,mo=new I,xr=new Ni,Il=new jt,vr=new Vo;class tu extends L{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=el,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,mo),this.boundingBox.expandByPoint(mo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,mo),this.boundingSphere.expandByPoint(mo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1&&(Il.copy(n).invert(),vr.copy(t.ray).applyMatrix4(Il),!(this.boundingBox!==null&&vr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===el?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;Rl.fromBufferAttribute(n.attributes.skinIndex,t),Cl.fromBufferAttribute(n.attributes.skinWeight,t),Al.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Cl.getComponent(s);if(o!==0){const a=Rl.getComponent(s);Pl.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Qd.copy(Al).applyMatrix4(Pl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class hh extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}}class dh extends ke{constructor(t=null,e=1,i=1,n,s,o,a,l,c=ti,d=ti,h,u){super(null,o,a,l,c,d,n,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ll=new jt,eu=new jt;class Ha{constructor(t=[],e=[]){this.uuid=Ri(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new jt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:eu;Ll.multiplyMatrices(a,e[s]),Ll.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Ha(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new dh(e,t,t,vi,Ai);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const s=t.bones[i];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new hh),this.bones.push(o),this.boneInverses.push(new jt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){const o=e[n];t.bones.push(o.uuid);const a=i[n];t.boneInverses.push(a.toArray())}return t}}class zo extends ze{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Kn=new jt,Dl=new jt,go=[],Nl=new ui,iu=new jt,Is=new L,Ls=new Ni;class uh extends L{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,iu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Kn),Nl.copy(t.boundingBox).applyMatrix4(Kn),this.boundingBox.union(Nl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Kn),Ls.copy(t.boundingSphere).applyMatrix4(Kn),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),t.ray.intersectsSphere(Ls)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Kn),Dl.multiplyMatrices(i,Kn),Is.matrixWorld=Dl,Is.raycast(t,go);for(let o=0,a=go.length;o<a;o++){const l=go[o];l.instanceId=s,l.object=this,e.push(l)}go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new dh(new Float32Array(n*this.count),n,this.count,Fa,Ai));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const _r=new I,nu=new I,su=new ne;class ln{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=_r.subVectors(i,e).cross(nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(_r),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||su.getNormalMatrix(t),n=this.coplanarPoint(_r).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _n=new Ni,xo=new I;class Va{constructor(t=new ln,e=new ln,i=new ln,n=new ln,s=new ln,o=new ln){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi){const i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],l=n[3],c=n[4],d=n[5],h=n[6],u=n[7],p=n[8],g=n[9],x=n[10],m=n[11],f=n[12],y=n[13],v=n[14],_=n[15];if(i[0].setComponents(l-s,u-c,m-p,_-f).normalize(),i[1].setComponents(l+s,u+c,m+p,_+f).normalize(),i[2].setComponents(l+o,u+d,m+g,_+y).normalize(),i[3].setComponents(l-o,u-d,m-g,_-y).normalize(),i[4].setComponents(l-a,u-h,m-x,_-v).normalize(),e===Xi)i[5].setComponents(l+a,u+h,m+x,_+v).normalize();else if(e===Oo)i[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(t){return _n.center.set(0,0,0),_n.radius=.7071067811865476,_n.applyMatrix4(t.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(xo.x=n.normal.x>0?t.max.x:t.min.x,xo.y=n.normal.y>0?t.max.y:t.min.y,xo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ph extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Bo=new I,ko=new I,Fl=new jt,Ds=new Vo,vo=new Ni,yr=new I,Ul=new I;class Wa extends de{constructor(t=new Ne,e=new ph){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Bo.fromBufferAttribute(e,n-1),ko.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Bo.distanceTo(ko);t.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(n),vo.radius+=s,t.ray.intersectsSphere(vo)===!1)return;Fl.copy(n).invert(),Ds.copy(t.ray).applyMatrix4(Fl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const f=d.getX(x),y=d.getX(x+1),v=_o(this,t,Ds,l,f,y);v&&e.push(v)}if(this.isLineLoop){const x=d.getX(g-1),m=d.getX(p),f=_o(this,t,Ds,l,x,m);f&&e.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const f=_o(this,t,Ds,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){const x=_o(this,t,Ds,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _o(r,t,e,i,n,s){const o=r.geometry.attributes.position;if(Bo.fromBufferAttribute(o,n),ko.fromBufferAttribute(o,s),e.distanceSqToSegment(Bo,ko,yr,Ul)>i)return;yr.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(yr);if(!(l<t.near||l>t.far))return{distance:l,point:Ul.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}const Ol=new I,zl=new I;class ou extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Ol.fromBufferAttribute(e,n),zl.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Ol.distanceTo(zl);t.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ru extends Wa{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Xa extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bl=new jt,wa=new Vo,yo=new Ni,Mo=new I;class fh extends de{constructor(t=new Ne,e=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(n),yo.radius+=s,t.ray.intersectsSphere(yo)===!1)return;Bl.copy(n).invert(),wa.copy(t.ray).applyMatrix4(Bl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,x=p;g<x;g++){const m=c.getX(g);Mo.fromBufferAttribute(h,m),kl(Mo,m,l,n,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=u,x=p;g<x;g++)Mo.fromBufferAttribute(h,g),kl(Mo,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function kl(r,t,e,i,n,s,o){const a=wa.distanceSqToPoint(r);if(a<e){const l=new I;wa.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class It extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}class oi extends ke{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mh extends ke{constructor(t,e,i,n,s,o,a,l,c,d=Qn){if(d!==Qn&&d!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Qn&&(i=An),i===void 0&&d===rs&&(i=os),super(null,n,s,o,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hs extends Ne{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new I,d=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const p=i+h/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Lt extends Ne{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const d=[],h=[],u=[],p=[];let g=0;const x=[],m=i/2;let f=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(p,2));function y(){const _=new I,R=new I;let E=0;const w=(e-t)/i;for(let A=0;A<=s;A++){const S=[],M=A/s,C=M*(e-t)+t;for(let N=0;N<=n;N++){const O=N/n,B=O*l+a,k=Math.sin(B),X=Math.cos(B);R.x=C*k,R.y=-M*i+m,R.z=C*X,h.push(R.x,R.y,R.z),_.set(k,w,X).normalize(),u.push(_.x,_.y,_.z),p.push(O,1-M),S.push(g++)}x.push(S)}for(let A=0;A<n;A++)for(let S=0;S<s;S++){const M=x[S][A],C=x[S+1][A],N=x[S+1][A+1],O=x[S][A+1];(t>0||S!==0)&&(d.push(M,C,O),E+=3),(e>0||S!==s-1)&&(d.push(C,N,O),E+=3)}c.addGroup(f,E,0),f+=E}function v(_){const R=g,E=new Gt,w=new I;let A=0;const S=_===!0?t:e,M=_===!0?1:-1;for(let N=1;N<=n;N++)h.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=n;N++){const B=N/n*l+a,k=Math.cos(B),X=Math.sin(B);w.x=S*X,w.y=m*M,w.z=S*k,h.push(w.x,w.y,w.z),u.push(0,M,0),E.x=k*.5+.5,E.y=X*.5*M+.5,p.push(E.x,E.y),g++}for(let N=0;N<n;N++){const O=R+N,B=C+N;_===!0?d.push(B,B+1,O):d.push(B+1,B,O),A+=3}c.addGroup(f,A,_===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pn extends Lt{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wo extends Ne{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];a(n),c(i),d(),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(s.slice(),3)),this.setAttribute("uv",new Te(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new I,_=new I,R=new I;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],_),p(e[E+2],R),l(v,_,R,y)}function l(y,v,_,R){const E=R+1,w=[];for(let A=0;A<=E;A++){w[A]=[];const S=y.clone().lerp(_,A/E),M=v.clone().lerp(_,A/E),C=E-A;for(let N=0;N<=C;N++)N===0&&A===E?w[A][N]=S:w[A][N]=S.clone().lerp(M,N/C)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){const M=Math.floor(S/2);S%2===0?(u(w[A][M+1]),u(w[A+1][M]),u(w[A][M])):(u(w[A][M+1]),u(w[A+1][M+1]),u(w[A+1][M]))}}function c(y){const v=new I;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function d(){const y=new I;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];const _=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;o.push(_,1-R)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const v=o[y+0],_=o[y+2],R=o[y+4],E=Math.max(v,_,R),w=Math.min(v,_,R);E>.9&&w<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function p(y,v){const _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const y=new I,v=new I,_=new I,R=new I,E=new Gt,w=new Gt,A=new Gt;for(let S=0,M=0;S<s.length;S+=9,M+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),E.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),R.copy(y).add(v).add(_).divideScalar(3);const C=m(R);x(E,M+0,y,C),x(w,M+2,v,C),x(A,M+4,_,C)}}function x(y,v,_,R){R<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.vertices,t.indices,t.radius,t.details)}}class Go extends Wo{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Go(t.radius,t.detail)}}class Ki extends Wo{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ki(t.radius,t.detail)}}class Fe extends Ne{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,d=l+1,h=t/a,u=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<d;f++){const y=f*u-o;for(let v=0;v<c;v++){const _=v*h-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const v=y+c*f,_=y+c*(f+1),R=y+1+c*(f+1),E=y+1+c*f;p.push(v,_,E),p.push(_,R,E)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pi extends Ne{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],d=[];let h=t;const u=(e-t)/n,p=new I,g=new Gt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){const f=s+m/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let x=0;x<n;x++){const m=x*(i+1);for(let f=0;f<i;f++){const y=f+m,v=y,_=y+i+1,R=y+i+2,E=y+1;a.push(v,_,E),a.push(_,R,E)}}this.setIndex(a),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Oe extends Ne{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new I,u=new I,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const y=[],v=f/i;let _=0;f===0&&o===0?_=.5/e:f===i&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const E=R/e;h.x=-t*Math.cos(n+E*s)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(n+E*s)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(E+_,1-v),y.push(c++)}d.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){const v=d[f][y+1],_=d[f][y],R=d[f+1][y],E=d[f+1][y+1];(f!==0||o>0)&&p.push(v,_,E),(f!==i-1||l<Math.PI)&&p.push(_,R,E)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qs extends Ne{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],a=[],l=[],c=[],d=new I,h=new I,u=new I;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const x=g/n*s,m=p/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const x=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,y=(n+1)*p+g;o.push(x,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qa extends Ne{constructor(t=1,e=.4,i=64,n=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:o},i=Math.floor(i),n=Math.floor(n);const a=[],l=[],c=[],d=[],h=new I,u=new I,p=new I,g=new I,x=new I,m=new I,f=new I;for(let v=0;v<=i;++v){const _=v/i*s*Math.PI*2;y(_,s,o,t,p),y(_+.01,s,o,t,g),m.subVectors(g,p),f.addVectors(g,p),x.crossVectors(m,f),f.crossVectors(x,m),x.normalize(),f.normalize();for(let R=0;R<=n;++R){const E=R/n*Math.PI*2,w=-e*Math.cos(E),A=e*Math.sin(E);h.x=p.x+(w*f.x+A*x.x),h.y=p.y+(w*f.y+A*x.y),h.z=p.z+(w*f.z+A*x.z),l.push(h.x,h.y,h.z),u.subVectors(h,p).normalize(),c.push(u.x,u.y,u.z),d.push(v/i),d.push(R/n)}}for(let v=1;v<=i;v++)for(let _=1;_<=n;_++){const R=(n+1)*(v-1)+(_-1),E=(n+1)*v+(_-1),w=(n+1)*v+_,A=(n+1)*(v-1)+_;a.push(R,E,A),a.push(E,w,A)}this.setIndex(a),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(d,2));function y(v,_,R,E,w){const A=Math.cos(v),S=Math.sin(v),M=R/_*v,C=Math.cos(M);w.x=E*(2+C)*.5*A,w.y=E*(2+C)*S*.5,w.z=E*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class au extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class at extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ri extends at{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lu extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cu extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function To(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function hu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function du(r){function t(n,s){return r[n]-r[s]}const e=r.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function Gl(r,t,e){const i=r.length,n=new r.constructor(i);for(let s=0,o=0;o!==i;++s){const a=e[s]*t;for(let l=0;l!==t;++l)n[o++]=r[a+l]}return n}function gh(r,t,e,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[n++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[n++];while(s!==void 0);else do o=s[i],o!==void 0&&(t.push(s.time),e.push(o)),s=r[n++];while(s!==void 0)}class Ys{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){const a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class uu extends Ys{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:il,endingEnd:il}}intervalChanged_(t,e,i){const n=this.parameterPositions;let s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case nl:s=t,a=2*e-i;break;case sl:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:o=t,l=2*i-e;break;case sl:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}const c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let R=0;R!==a;++R)s[R]=f*o[d+R]+y*o[c+R]+v*o[l+R]+_*o[h+R];return s}}class pu extends Ys{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=(i-e)/(n-e),h=1-d;for(let u=0;u!==a;++u)s[u]=o[c+u]*h+o[l+u]*d;return s}}class fu extends Ys{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}}class Fi{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};const n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case Vs:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){const i=this.times,n=i.length;let s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&hu(n))for(let a=0,l=n.length;a!==l;++a){const c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===jo,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],d=t[a+1];if(c!==d&&(a!==1||c!==t[0]))if(n)l=!0;else{const h=a*i,u=h-i,p=h+i;for(let g=0;g!==i;++g){const x=e[h+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const h=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[h+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Vs;class gs extends Fi{constructor(t,e,i){super(t,e,i)}}gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Hs;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class xh extends Fi{}xh.prototype.ValueTypeName="color";class ds extends Fi{}ds.prototype.ValueTypeName="number";class mu extends Ys{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e);let c=t*a;for(let d=c+a;c!==d;c+=4)$i.slerpFlat(s,0,o,c-a,o,c,l);return s}}class us extends Fi{InterpolantFactoryMethodLinear(t){return new mu(this.times,this.values,this.getValueSize(),t)}}us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends Fi{constructor(t,e,i){super(t,e,i)}}xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Hs;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class ps extends Fi{}ps.prototype.ValueTypeName="vector";class gu{constructor(t="",e=-1,i=[],n=Qh){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=Ri(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,n=1/(t.fps||1);for(let o=0,a=i.length;o!==a;++o)e.push(vu(i[o]).scale(n));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=i.length;s!==o;++s)e.push(Fi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(t,e,i,n){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const d=du(l);l=Gl(l,1,d),c=Gl(c,1,d),!n&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ds(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/i))}return new this(t,-1,o)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const n={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],d=c.name.match(s);if(d&&d.length>1){const h=d[1];let u=n[h];u||(n[h]=u=[]),u.push(c)}}const o=[];for(const a in n)o.push(this.CreateFromMorphTargetSequence(a,n[a],e,i));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(h,u,p,g,x){if(p.length!==0){const m=[],f=[];gh(p,m,f,g),m.length!==0&&x.push(new h(u,m,f))}},n=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let h=0;h<c.length;h++){const u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const p={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)p[u[g].morphTargets[x]]=-1;for(const x in p){const m=[],f=[];for(let y=0;y!==u[g].morphTargets.length;++y){const v=u[g];m.push(v.time),f.push(v.morphTarget===x?1:0)}n.push(new ds(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{const p=".bones["+e[h].name+"]";i(ps,p+".position",u,"pos",n),i(us,p+".quaternion",u,"rot",n),i(ps,p+".scale",u,"scl",n)}}return n.length===0?null:new this(s,l,n,a)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,n=t.length;i!==n;++i){const s=this.tracks[i];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function xu(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return xh;case"quaternion":return us;case"bool":case"boolean":return gs;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function vu(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=xu(r.type);if(r.times===void 0){const e=[],i=[];gh(r.keys,e,i,"value"),r.times=e,r.values=i}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const dn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class _u{constructor(t,e,i){const n=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(d){a++,s===!1&&n.onStart!==void 0&&n.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,n.onProgress!==void 0&&n.onProgress(d,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const yu=new _u;class vs{constructor(t){this.manager=t!==void 0?t:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}vs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi={};class Mu extends Error{constructor(t,e){super(t),this.response=e}}class vh extends vs{constructor(t){super(t)}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=dn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Gi[t]!==void 0){Gi[t].push({onLoad:e,onProgress:i,onError:n});return}Gi[t]=[],Gi[t].push({onLoad:e,onProgress:i,onError:n});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Gi[t],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0;let x=0;const m=new ReadableStream({start(f){y();function y(){h.read().then(({done:v,value:_})=>{if(v)f.close();else{x+=_.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let E=0,w=d.length;E<w;E++){const A=d[E];A.onProgress&&A.onProgress(R)}f.enqueue(_),y()}},v=>{f.error(v)})}}});return new Response(m)}else throw new Mu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{dn.add(t,c);const d=Gi[t];delete Gi[t];for(let h=0,u=d.length;h<u;h++){const p=d[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const d=Gi[t];if(d===void 0)throw this.manager.itemError(t),c;delete Gi[t];for(let h=0,u=d.length;h<u;h++){const p=d[h];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Tu extends vs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=dn.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Ws("img");function l(){d(),dn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(h){d(),n&&n(h),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Su extends vs{constructor(t){super(t)}load(t,e,i,n){const s=new ke,o=new Tu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}}class Xo extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wu extends Xo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Mr=new jt,Hl=new I,Vl=new I;class Ya{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),Mr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class bu extends Ya{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=as*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class _h extends Xo{constructor(t,e,i=0,n=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=i,this.angle=n,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new bu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Wl=new jt,Ns=new I,Tr=new I;class Eu extends Ya{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ns),Tr.copy(i.position),Tr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Tr),i.updateMatrixWorld(),n.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Wl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl)}}class yi extends Xo{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qo extends sh{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Au extends Ya{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ba extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new Au}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ks{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let i=0,n=t.length;i<n;i++)e+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Ru extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Cu extends vs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=dn.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{n&&n(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return dn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){n&&n(c),dn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});dn.add(t,l),s.manager.itemStart(t)}}class Pu extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Iu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Xl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Xl(){return performance.now()}const Ka="\\[\\]\\.:\\/",Lu=new RegExp("["+Ka+"]","g"),Za="[^"+Ka+"]",Du="[^"+Ka.replace("\\.","")+"]",Nu=/((?:WC+[\/:])*)/.source.replace("WC",Za),Fu=/(WCOD+)?/.source.replace("WCOD",Du),Uu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Za),Ou=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Za),zu=new RegExp("^"+Nu+Fu+Uu+Ou+"$"),Bu=["material","materials","bones","map"];class ku{constructor(t,e,i){const n=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class Ae{constructor(t,e,i){this.path=e,this.parsedPath=i||Ae.parseTrackName(e),this.node=Ae.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new Ae.Composite(t,e,i):new Ae(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lu,"")}static parseTrackName(t){const e=zu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const s=i.nodeName.substring(n+1);Bu.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,n=e.propertyName;let s=e.propertyIndex;if(t||(t=Ae.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[n];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ae.Composite=ku;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function ql(r,t,e,i){const n=Gu(i);switch(e){case Gc:return r*t;case Vc:return r*t;case Wc:return r*t*2;case Fa:return r*t/n.components*n.byteLength;case Ua:return r*t/n.components*n.byteLength;case Xc:return r*t*2/n.components*n.byteLength;case Oa:return r*t*2/n.components*n.byteLength;case Hc:return r*t*3/n.components*n.byteLength;case vi:return r*t*4/n.components*n.byteLength;case za:return r*t*4/n.components*n.byteLength;case Co:case Po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $r:case Qr:return Math.max(r,16)*Math.max(t,8)/4;case jr:case Jr:return Math.max(r,8)*Math.max(t,8)/2;case ta:case ea:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ia:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ha:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Do:case xa:case va:return Math.ceil(r/4)*Math.ceil(t/4)*16;case qc:case _a:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ya:case Ma:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gu(r){switch(r){case ji:case zc:return{byteLength:1,components:1};case Gs:case Bc:case Li:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case An:case La:case Ai:return{byteLength:4,components:1};case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yh(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Hu(r){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];r.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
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
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zu=`#ifdef USE_AOMAP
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
#endif`,ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$u=`#ifdef USE_BATCHING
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
#endif`,Ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Gp=`struct PhysicalMaterial {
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
}`,Hp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`#ifdef USE_MORPHTARGETS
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
#endif`,rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uf=`#ifdef USE_NORMALMAP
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
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_f=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rf=`float getShadowMask() {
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
}`,Cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pf=`#ifdef USE_SKINNING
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
#endif`,If=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,Df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Of=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`#include <common>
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
}`,jf=`#if DEPTH_PACKING == 3200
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
}`,$f=`#define DISTANCE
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
}`,Jf=`#define DISTANCE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,sm=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,hm=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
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
}`,xm=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,ym=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Vu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:qu,alphatest_fragment:Yu,alphatest_pars_fragment:Ku,aomap_fragment:Zu,aomap_pars_fragment:ju,batching_pars_vertex:$u,batching_vertex:Ju,begin_vertex:Qu,beginnormal_vertex:tp,bsdfs:ep,iridescence_fragment:ip,bumpmap_pars_fragment:np,clipping_planes_fragment:sp,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:dp,common:up,cube_uv_reflection_fragment:pp,defaultnormal_vertex:fp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:vp,colorspace_fragment:_p,colorspace_pars_fragment:yp,envmap_fragment:Mp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Sp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Fp,envmap_vertex:bp,fog_vertex:Ep,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Up,lights_toon_pars_fragment:Op,lights_phong_fragment:zp,lights_phong_pars_fragment:Bp,lights_physical_fragment:kp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Hp,lights_fragment_maps:Vp,lights_fragment_end:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Kp,map_fragment:Zp,map_pars_fragment:jp,map_particle_fragment:$p,map_particle_pars_fragment:Jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:tf,morphinstance_vertex:ef,morphcolor_vertex:nf,morphnormal_vertex:sf,morphtarget_pars_vertex:of,morphtarget_vertex:rf,normal_fragment_begin:af,normal_fragment_maps:lf,normal_pars_fragment:cf,normal_pars_vertex:hf,normal_vertex:df,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:ff,clearcoat_pars_fragment:mf,iridescence_pars_fragment:gf,opaque_fragment:xf,packing:vf,premultiplied_alpha_fragment:_f,project_vertex:yf,dithering_fragment:Mf,dithering_pars_fragment:Tf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:wf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:Ef,shadowmap_vertex:Af,shadowmask_pars_fragment:Rf,skinbase_vertex:Cf,skinning_pars_vertex:Pf,skinning_vertex:If,skinnormal_vertex:Lf,specularmap_fragment:Df,specularmap_pars_fragment:Nf,tonemapping_fragment:Ff,tonemapping_pars_fragment:Uf,transmission_fragment:Of,transmission_pars_fragment:zf,uv_pars_fragment:Bf,uv_pars_vertex:kf,uv_vertex:Gf,worldpos_vertex:Hf,background_vert:Vf,background_frag:Wf,backgroundCube_vert:Xf,backgroundCube_frag:qf,cube_vert:Yf,cube_frag:Kf,depth_vert:Zf,depth_frag:jf,distanceRGBA_vert:$f,distanceRGBA_frag:Jf,equirect_vert:Qf,equirect_frag:tm,linedashed_vert:em,linedashed_frag:im,meshbasic_vert:nm,meshbasic_frag:sm,meshlambert_vert:om,meshlambert_frag:rm,meshmatcap_vert:am,meshmatcap_frag:lm,meshnormal_vert:cm,meshnormal_frag:hm,meshphong_vert:dm,meshphong_frag:um,meshphysical_vert:pm,meshphysical_frag:fm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:xm,points_frag:vm,shadow_vert:_m,shadow_frag:ym,sprite_vert:Mm,sprite_frag:Tm},xt={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Ii={basic:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Q(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Qe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Qe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Q(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Qe([xt.points,xt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Qe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Qe([xt.common,xt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Qe([xt.sprite,xt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Qe([xt.common,xt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Qe([xt.lights,xt.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Ii.physical={uniforms:Qe([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const So={r:0,b:0,g:0},yn=new Di,Sm=new jt;function wm(r,t,e,i,n,s,o){const a=new Q(0);let l=s===!0?0:1,c,d,h=null,u=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const R=g(v);R===null?f(a,l):R&&R.isColor&&(f(R,1),_=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,_){const R=g(_);R&&(R.isCubeTexture||R.mapping===Ho)?(d===void 0&&(d=new L(new it(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ls(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),yn.copy(_.backgroundRotation),yn.x*=-1,yn.y*=-1,yn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(yn.y*=-1,yn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(yn)),d.material.toneMapped=pe.getTransfer(R.colorSpace)!==be,(h!==R||u!==R.version||p!==r.toneMapping)&&(d.material.needsUpdate=!0,h=R,u=R.version,p=r.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new L(new Fe(2,2),new Ce({name:"BackgroundMaterial",uniforms:ls(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=pe.getTransfer(R.colorSpace)!==be,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||u!==R.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,h=R,u=R.version,p=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,_){v.getRGB(So,nh(r)),i.buffers.color.setClear(So.r,So.g,So.b,_,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:m,dispose:y}}function bm(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function a(M,C,N,O,B){let k=!1;const X=h(O,N,C);s!==X&&(s=X,c(s.object)),k=p(M,O,N,B),k&&g(M,O,N,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(M,C,N,O),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function d(M){return r.deleteVertexArray(M)}function h(M,C,N){const O=N.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let k=B[C.id];k===void 0&&(k={},B[C.id]=k);let X=k[O];return X===void 0&&(X=u(l()),k[O]=X),X}function u(M){const C=[],N=[],O=[];for(let B=0;B<e;B++)C[B]=0,N[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:O,object:M,attributes:{},index:null}}function p(M,C,N,O){const B=s.attributes,k=C.attributes;let X=0;const j=N.getAttributes();for(const V in j)if(j[V].location>=0){const ut=B[V];let Mt=k[V];if(Mt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),ut===void 0||ut.attribute!==Mt||Mt&&ut.data!==Mt.data)return!0;X++}return s.attributesNum!==X||s.index!==O}function g(M,C,N,O){const B={},k=C.attributes;let X=0;const j=N.getAttributes();for(const V in j)if(j[V].location>=0){let ut=k[V];ut===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));const Mt={};Mt.attribute=ut,ut&&ut.data&&(Mt.data=ut.data),B[V]=Mt,X++}s.attributes=B,s.attributesNum=X,s.index=O}function x(){const M=s.newAttributes;for(let C=0,N=M.length;C<N;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){const N=s.newAttributes,O=s.enabledAttributes,B=s.attributeDivisors;N[M]=1,O[M]===0&&(r.enableVertexAttribArray(M),O[M]=1),B[M]!==C&&(r.vertexAttribDivisor(M,C),B[M]=C)}function y(){const M=s.newAttributes,C=s.enabledAttributes;for(let N=0,O=C.length;N<O;N++)C[N]!==M[N]&&(r.disableVertexAttribArray(N),C[N]=0)}function v(M,C,N,O,B,k,X){X===!0?r.vertexAttribIPointer(M,C,N,B,k):r.vertexAttribPointer(M,C,N,O,B,k)}function _(M,C,N,O){x();const B=O.attributes,k=N.getAttributes(),X=C.defaultAttributeValues;for(const j in k){const V=k[j];if(V.location>=0){let ct=B[j];if(ct===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){const ut=ct.normalized,Mt=ct.itemSize,Xt=t.get(ct);if(Xt===void 0)continue;const Bt=Xt.buffer,q=Xt.type,nt=Xt.bytesPerElement,Tt=q===r.INT||q===r.UNSIGNED_INT||ct.gpuType===La;if(ct.isInterleavedBufferAttribute){const ot=ct.data,Ot=ot.stride,Vt=ct.offset;if(ot.isInstancedInterleavedBuffer){for(let Yt=0;Yt<V.locationSize;Yt++)f(V.location+Yt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Yt=0;Yt<V.locationSize;Yt++)m(V.location+Yt);r.bindBuffer(r.ARRAY_BUFFER,Bt);for(let Yt=0;Yt<V.locationSize;Yt++)v(V.location+Yt,Mt/V.locationSize,q,ut,Ot*nt,(Vt+Mt/V.locationSize*Yt)*nt,Tt)}else{if(ct.isInstancedBufferAttribute){for(let ot=0;ot<V.locationSize;ot++)f(V.location+ot,ct.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ot=0;ot<V.locationSize;ot++)m(V.location+ot);r.bindBuffer(r.ARRAY_BUFFER,Bt);for(let ot=0;ot<V.locationSize;ot++)v(V.location+ot,Mt/V.locationSize,q,ut,Mt*nt,Mt/V.locationSize*ot*nt,Tt)}}else if(X!==void 0){const ut=X[j];if(ut!==void 0)switch(ut.length){case 2:r.vertexAttrib2fv(V.location,ut);break;case 3:r.vertexAttrib3fv(V.location,ut);break;case 4:r.vertexAttrib4fv(V.location,ut);break;default:r.vertexAttrib1fv(V.location,ut)}}}}y()}function R(){A();for(const M in i){const C=i[M];for(const N in C){const O=C[N];for(const B in O)d(O[B].object),delete O[B];delete C[N]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const N in C){const O=C[N];for(const B in O)d(O[B].object),delete O[B];delete C[N]}delete i[M.id]}function w(M){for(const C in i){const N=i[C];if(N[M.id]===void 0)continue;const O=N[M.id];for(const B in O)d(O[B].object),delete O[B];delete N[M.id]}}function A(){S(),o=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Em(r,t,e){let i;function n(c){i=c}function s(c,d){r.drawArrays(i,c,d),e.update(d,i,1)}function o(c,d,h){h!==0&&(r.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,i,1)}function l(c,d,h,u){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x]*u[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Am(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(w){return!(w!==vi&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ji&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ai&&!A)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:R,maxSamples:E}}function Rm(r){const t=this;let e=null,i=0,n=!1,s=!1;const o=new ln,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||n;return n=u,i=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=r.get(h);if(!n||g===null||g.length===0||s&&!m)s?d(null):c();else{const y=s?0:i,v=y*4;let _=f.clippingState||null;l.value=_,_=d(g,u,v,p);for(let R=0;R!==v;++R)_[R]=e[R];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,p,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Cm(r){let t=new WeakMap;function e(o,a){return a===Kr?o.mapping=ns:a===Zr&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Kr||a===Zr)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Jd(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const $n=4,Yl=[.125,.215,.35,.446,.526,.582],En=20,Sr=new qo,Kl=new Q;let wr=null,br=0,Er=0,Ar=!1;const wn=(1+Math.sqrt(5))/2,Zn=1/wn,Zl=[new I(-wn,Zn,0),new I(wn,Zn,0),new I(-Zn,0,wn),new I(Zn,0,wn),new I(0,wn,-Zn),new I(0,wn,Zn),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Ea{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){wr=this._renderer.getRenderTarget(),br=this._renderer.getActiveCubeFace(),Er=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wr,br,Er),this._renderer.xr.enabled=Ar,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wr=this._renderer.getRenderTarget(),br=this._renderer.getActiveCubeFace(),Er=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Li,format:vi,colorSpace:ei,depthBuffer:!1},n=jl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pm(s)),this._blurMaterial=Im(s,t,e)}return n}_compileMaterial(t){const e=new L(this._lodPlanes[0],t);this._renderer.compile(e,Sr)}_sceneToCubeUV(t,e,i,n){const a=new Ye(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Kl),d.toneMapping=un,d.autoClear=!1;const p=new kt({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new L(new it,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Kl),x=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):y===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const v=this._cubeSize;wo(n,y*v,f>2?v:0,v,v),d.setRenderTarget(n),x&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===ns||t.mapping===ss;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new L(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;wo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Sr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zl[(n-s-1)%Zl.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new L(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*En-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):En;m>En&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${En}`);const f=[];let y=0;for(let w=0;w<En;++w){const A=w/x,S=Math.exp(-A*A/2);f.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<f.length;w++)f[w]=f[w]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;const _=this._sizeLods[n],R=3*_*(n>v-$n?n-v+$n:0),E=4*(this._cubeSize-_);wo(e,R,E,3*_,2*_),l.setRenderTarget(e),l.render(h,Sr)}}function Pm(r){const t=[],e=[],i=[];let n=r;const s=r-$n+1+Yl.length;for(let o=0;o<s;o++){const a=Math.pow(2,n);e.push(a);let l=1/a;o>r-$n?l=Yl[o-r+$n-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let E=0;E<p;E++){const w=E%3*2/3-1,A=E>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(S,x*g*E),v.set(u,m*g*E);const M=[E,E,E,E,E,E];_.set(M,f*g*E)}const R=new Ne;R.setAttribute("position",new ze(y,x)),R.setAttribute("uv",new ze(v,m)),R.setAttribute("faceIndex",new ze(_,f)),t.push(R),n>$n&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function jl(r,t,e){const i=new _i(r,t,e);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wo(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Im(r,t,e){const i=new Float32Array(En),n=new I(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:En,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ja(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function $l(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Jl(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function Lm(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Kr||l===Zr,d=l===ns||l===ss;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ea(r)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&n(p)?(e===null&&(e=new Ea(r)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function n(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dm(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&jn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Nm(r,t,e,i){const n={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete n[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)t.update(u[p],r.ARRAY_BUFFER)}function c(h){const u=[],p=h.index,g=h.attributes.position;let x=0;if(p!==null){const y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){const R=y[v+0],E=y[v+1],w=y[v+2];u.push(R,E,E,w,w,R)}}else if(g!==void 0){const y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){const R=v+0,E=v+1,w=v+2;u.push(R,E,E,w,w,R)}}else return;const m=new(jc(u)?ih:eh)(u,1);m.version=x;const f=s.get(h);f&&t.remove(f),s.set(h,m)}function d(h){const u=s.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Fm(r,t,e){let i;function n(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,p){r.drawElements(i,p,s,u*o),e.update(p,i,1)}function c(u,p,g){g!==0&&(r.drawElementsInstanced(i,p,s,u*o,g),e.update(p,i,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function h(u,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];e.update(f,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Um(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Om(r,t,e){const i=new WeakMap,n=new _e;function s(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var p=M;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,E=1;R>t.maxTextureSize&&(E=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*E*4*h),A=new Jc(w,R,E,h);A.type=Ai,A.needsUpdate=!0;const S=_*4;for(let C=0;C<h;C++){const N=f[C],O=y[C],B=v[C],k=R*E*4*C;for(let X=0;X<N.count;X++){const j=X*S;g===!0&&(n.fromBufferAttribute(N,X),w[k+j+0]=n.x,w[k+j+1]=n.y,w[k+j+2]=n.z,w[k+j+3]=0),x===!0&&(n.fromBufferAttribute(O,X),w[k+j+4]=n.x,w[k+j+5]=n.y,w[k+j+6]=n.z,w[k+j+7]=0),m===!0&&(n.fromBufferAttribute(B,X),w[k+j+8]=n.x,w[k+j+9]=n.y,w[k+j+10]=n.z,w[k+j+11]=B.itemSize===4?n.w:1)}}u={count:h,texture:A,size:new Gt(R,E)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function zm(r,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return h}function o(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Mh=new ke,Ql=new mh(1,1),Th=new Jc,Sh=new Od,wh=new oh,tc=[],ec=[],ic=new Float32Array(16),nc=new Float32Array(9),sc=new Float32Array(4);function _s(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=tc[n];if(s===void 0&&(s=new Float32Array(n),tc[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ge(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Yo(r,t){let e=ec[t];e===void 0&&(e=new Int32Array(t),ec[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Bm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function km(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function Gm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function Hm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function Vm(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;sc.set(i),r.uniformMatrix2fv(this.addr,!1,sc),He(e,i)}}function Wm(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;nc.set(i),r.uniformMatrix3fv(this.addr,!1,nc),He(e,i)}}function Xm(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;ic.set(i),r.uniformMatrix4fv(this.addr,!1,ic),He(e,i)}}function qm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ym(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function Km(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function Zm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function jm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function $m(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function Jm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function Qm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function t0(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Ql.compareFunction=Zc,s=Ql):s=Mh,e.setTexture2D(t||s,n)}function e0(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Sh,n)}function i0(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||wh,n)}function n0(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Th,n)}function s0(r){switch(r){case 5126:return Bm;case 35664:return km;case 35665:return Gm;case 35666:return Hm;case 35674:return Vm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Km;case 35669:case 35673:return Zm;case 5125:return jm;case 36294:return $m;case 36295:return Jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return n0}}function o0(r,t){r.uniform1fv(this.addr,t)}function r0(r,t){const e=_s(t,this.size,2);r.uniform2fv(this.addr,e)}function a0(r,t){const e=_s(t,this.size,3);r.uniform3fv(this.addr,e)}function l0(r,t){const e=_s(t,this.size,4);r.uniform4fv(this.addr,e)}function c0(r,t){const e=_s(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function h0(r,t){const e=_s(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function d0(r,t){const e=_s(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function u0(r,t){r.uniform1iv(this.addr,t)}function p0(r,t){r.uniform2iv(this.addr,t)}function f0(r,t){r.uniform3iv(this.addr,t)}function m0(r,t){r.uniform4iv(this.addr,t)}function g0(r,t){r.uniform1uiv(this.addr,t)}function x0(r,t){r.uniform2uiv(this.addr,t)}function v0(r,t){r.uniform3uiv(this.addr,t)}function _0(r,t){r.uniform4uiv(this.addr,t)}function y0(r,t,e){const i=this.cache,n=t.length,s=Yo(e,n);Ge(i,s)||(r.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Mh,s[o])}function M0(r,t,e){const i=this.cache,n=t.length,s=Yo(e,n);Ge(i,s)||(r.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Sh,s[o])}function T0(r,t,e){const i=this.cache,n=t.length,s=Yo(e,n);Ge(i,s)||(r.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||wh,s[o])}function S0(r,t,e){const i=this.cache,n=t.length,s=Yo(e,n);Ge(i,s)||(r.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Th,s[o])}function w0(r){switch(r){case 5126:return o0;case 35664:return r0;case 35665:return a0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return d0;case 5124:case 35670:return u0;case 35667:case 35671:return p0;case 35668:case 35672:return f0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return v0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return S0}}class b0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=s0(e.type)}}class E0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w0(e.type)}}class A0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const a=n[s];a.setValue(t,e[a.id],i)}}}const Rr=/(\w+)(\])?(\[|\.)?/g;function oc(r,t){r.seq.push(t),r.map[t.id]=t}function R0(r,t,e){const i=r.name,n=i.length;for(Rr.lastIndex=0;;){const s=Rr.exec(i),o=Rr.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){oc(e,c===void 0?new b0(a,r,t):new E0(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new A0(a),oc(e,h)),e=h}}}class No{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);R0(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function rc(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const C0=37297;let P0=0;function I0(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ac=new ne;function L0(r){pe._getMatrix(ac,pe.workingColorSpace,r);const t=`mat3( ${ac.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(r)){case Uo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function lc(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+I0(r.getShaderSource(t),o)}else return n}function D0(r,t){const e=L0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function N0(r,t){let e;switch(t){case Ic:e="Linear";break;case Lc:e="Reinhard";break;case Dc:e="Cineon";break;case Ia:e="ACESFilmic";break;case Nc:e="AgX";break;case Fc:e="Neutral";break;case $h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bo=new I;function F0(){pe.getLuminanceCoefficients(bo);const r=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function O0(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function z0(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Os(r){return r!==""}function cc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(r){return r.replace(B0,G0)}const k0=new Map;function G0(r,t){let e=oe[t];if(e===void 0){const i=k0.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Aa(e)}const H0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(r){return r.replace(H0,V0)}function V0(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function uc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function W0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Rc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function X0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ns:case ss:t="ENVMAP_TYPE_CUBE";break;case Ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Y0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Pc:t="ENVMAP_BLENDING_MULTIPLY";break;case Zh:t="ENVMAP_BLENDING_MIX";break;case jh:t="ENVMAP_BLENDING_ADD";break}return t}function K0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Z0(r,t,e,i){const n=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=W0(e),c=X0(e),d=q0(e),h=Y0(e),u=K0(e),p=U0(e),g=O0(s),x=n.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),f.length>0&&(f+=`
`)):(m=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),f=[uc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?oe.tonemapping_pars_fragment:"",e.toneMapping!==un?N0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,D0("linearToOutputTexel",e.outputColorSpace),F0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),o=Aa(o),o=cc(o,e),o=hc(o,e),a=Aa(a),a=cc(a,e),a=hc(a,e),o=dc(o),a=dc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=y+m+o,_=y+f+a,R=rc(n,n.VERTEX_SHADER,v),E=rc(n,n.FRAGMENT_SHADER,_);n.attachShader(x,R),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function w(C){if(r.debug.checkShaderErrors){const N=n.getProgramInfoLog(x).trim(),O=n.getShaderInfoLog(R).trim(),B=n.getShaderInfoLog(E).trim();let k=!0,X=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,R,E);else{const j=lc(n,R,"vertex"),V=lc(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+j+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||B==="")&&(X=!1);X&&(C.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:m},fragmentShader:{log:B,prefix:f}})}n.deleteShader(R),n.deleteShader(E),A=new No(n,x),S=z0(n,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,C0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}let j0=0;class $0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new J0(t),e.set(t,i)),i}}class J0{constructor(t){this.id=j0++,this.code=t,this.usedTimes=0}}function Q0(r,t,e,i,n,s,o){const a=new Qc,l=new $0,c=new Set,d=[],h=n.logarithmicDepthBuffer,u=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,N,O){const B=N.fog,k=O.geometry,X=S.isMeshStandardMaterial?N.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),V=j&&j.mapping===Ho?j.image.height:null,ct=g[S.type];S.precision!==null&&(p=n.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ut=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Mt=ut!==void 0?ut.length:0;let Xt=0;k.morphAttributes.position!==void 0&&(Xt=1),k.morphAttributes.normal!==void 0&&(Xt=2),k.morphAttributes.color!==void 0&&(Xt=3);let Bt,q,nt,Tt;if(ct){const et=Ii[ct];Bt=et.vertexShader,q=et.fragmentShader}else Bt=S.vertexShader,q=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),Tt=l.getFragmentShaderID(S);const ot=r.getRenderTarget(),Ot=r.state.buffers.depth.getReversed(),Vt=O.isInstancedMesh===!0,Yt=O.isBatchedMesh===!0,ge=!!S.map,gt=!!S.matcap,Wt=!!j,D=!!S.aoMap,Pe=!!S.lightMap,Ut=!!S.bumpMap,Rt=!!S.normalMap,dt=!!S.displacementMap,te=!!S.emissiveMap,Ct=!!S.metalnessMap,P=!!S.roughnessMap,T=S.anisotropy>0,G=S.clearcoat>0,J=S.dispersion>0,tt=S.iridescence>0,K=S.sheen>0,Dt=S.transmission>0,ft=T&&!!S.anisotropyMap,Et=G&&!!S.clearcoatMap,se=G&&!!S.clearcoatNormalMap,lt=G&&!!S.clearcoatRoughnessMap,At=tt&&!!S.iridescenceMap,qt=tt&&!!S.iridescenceThicknessMap,Kt=K&&!!S.sheenColorMap,Pt=K&&!!S.sheenRoughnessMap,ue=!!S.specularMap,ee=!!S.specularColorMap,fe=!!S.specularIntensityMap,F=Dt&&!!S.transmissionMap,vt=Dt&&!!S.thicknessMap,Y=!!S.gradientMap,Z=!!S.alphaMap,wt=S.alphaTest>0,St=!!S.alphaHash,$=!!S.extensions;let pt=un;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(pt=r.toneMapping);const ht={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:q,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:Tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Yt,batchingColor:Yt&&O._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&O.instanceColor!==null,instancingMorph:Vt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ei,alphaToCoverage:!!S.alphaToCoverage,map:ge,matcap:gt,envMap:Wt,envMapMode:Wt&&j.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:Pe,bumpMap:Ut,normalMap:Rt,displacementMap:u&&dt,emissiveMap:te,normalMapObjectSpace:Rt&&S.normalMapType===nd,normalMapTangentSpace:Rt&&S.normalMapType===Kc,metalnessMap:Ct,roughnessMap:P,anisotropy:T,anisotropyMap:ft,clearcoat:G,clearcoatMap:Et,clearcoatNormalMap:se,clearcoatRoughnessMap:lt,dispersion:J,iridescence:tt,iridescenceMap:At,iridescenceThicknessMap:qt,sheen:K,sheenColorMap:Kt,sheenRoughnessMap:Pt,specularMap:ue,specularColorMap:ee,specularIntensityMap:fe,transmission:Dt,transmissionMap:F,thicknessMap:vt,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Jn&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:wt,alphaHash:St,combine:S.combine,mapUv:ge&&x(S.map.channel),aoMapUv:D&&x(S.aoMap.channel),lightMapUv:Pe&&x(S.lightMap.channel),bumpMapUv:Ut&&x(S.bumpMap.channel),normalMapUv:Rt&&x(S.normalMap.channel),displacementMapUv:dt&&x(S.displacementMap.channel),emissiveMapUv:te&&x(S.emissiveMap.channel),metalnessMapUv:Ct&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:ft&&x(S.anisotropyMap.channel),clearcoatMapUv:Et&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(S.sheenRoughnessMap.channel),specularMapUv:ue&&x(S.specularMap.channel),specularColorMapUv:ee&&x(S.specularColorMap.channel),specularIntensityMapUv:fe&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:vt&&x(S.thicknessMap.channel),alphaMapUv:Z&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Rt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(ge||Z),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ot,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:pt,decodeVideoTexture:ge&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===be,decodeVideoTextureEmissive:te&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Me,flipSided:S.side===Ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&S.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function f(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const M=g[S.type];let C;if(M){const N=Ii[M];C=cs.clone(N.uniforms)}else C=S.uniforms;return C}function R(S,M){let C;for(let N=0,O=d.length;N<O;N++){const B=d[N];if(B.cacheKey===M){C=B,++C.usedTimes;break}}return C===void 0&&(C=new Z0(r,M,S,s),d.push(C)),C}function E(S){if(--S.usedTimes===0){const M=d.indexOf(S);d[M]=d[d.length-1],d.pop(),S.destroy()}}function w(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:R,releaseProgram:E,releaseShaderCache:w,programs:d,dispose:A}}function tg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function eg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function pc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function fc(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(h,u,p,g,x,m){let f=r[t];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},r[t]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=m),t++,f}function a(h,u,p,g,x,m){const f=o(h,u,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):e.push(f)}function l(h,u,p,g,x,m){const f=o(h,u,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):e.unshift(f)}function c(h,u){e.length>1&&e.sort(h||eg),i.length>1&&i.sort(u||pc),n.length>1&&n.sort(u||pc)}function d(){for(let h=t,u=r.length;h<u;h++){const p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:d,sort:c}}function ig(){let r=new WeakMap;function t(i,n){const s=r.get(i);let o;return s===void 0?(o=new fc,r.set(i,[o])):n>=s.length?(o=new fc,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function ng(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Q};break;case"SpotLight":e={position:new I,direction:new I,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function sg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let og=0;function rg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function ag(r){const t=new ng,e=sg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const n=new I,s=new jt,o=new jt;function a(c){let d=0,h=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,v=0,_=0,R=0,E=0,w=0;c.sort(rg);for(let S=0,M=c.length;S<M;S++){const C=c[S],N=C.color,O=C.intensity,B=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=N.r*O,h+=N.g*O,u+=N.b*O;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],O);w++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,V=e.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=C.shadow.matrix,y++}i.directional[p]=X,p++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(O),X.distance=B,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[x]=X;const j=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,j.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[x]=j.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=k,_++}x++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(N).multiplyScalar(O),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const j=C.shadow,V=e.get(C);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(O),X.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[f]=X,f++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==R||A.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=R,A.numLightProbes=w,i.version=og++)}function l(c,d){let h=0,u=0,p=0,g=0,x=0;const m=d.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const v=c[f];if(v.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),h++}else if(v.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function mc(r){const t=new ag(r),e=[],i=[];function n(d){c.camera=d,e.length=0,i.length=0}function s(d){e.push(d)}function o(d){i.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function lg(r){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let a;return o===void 0?(a=new mc(r),t.set(n,[a])):s>=o.length?(a=new mc(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
}`;function dg(r,t,e){let i=new Va;const n=new Gt,s=new Gt,o=new _e,a=new lu({depthPacking:id}),l=new cu,c={},d=e.maxTextureSize,h={[Zi]:Ke,[Ke]:Zi,[Me]:Me},u=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new L(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let f=this.type;this.render=function(E,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),N=r.state;N.setBlending(qi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=f!==Hi&&this.type===Hi,B=f===Hi&&this.type!==Hi;for(let k=0,X=E.length;k<X;k++){const j=E[k],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);const ct=V.getFrameExtents();if(n.multiply(ct),s.copy(V.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(s.x=Math.floor(d/ct.x),n.x=s.x*ct.x,V.mapSize.x=s.x),n.y>d&&(s.y=Math.floor(d/ct.y),n.y=s.y*ct.y,V.mapSize.y=s.y)),V.map===null||O===!0||B===!0){const Mt=this.type!==Hi?{minFilter:ti,magFilter:ti}:{};V.map!==null&&V.map.dispose(),V.map=new _i(n.x,n.y,Mt),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const ut=V.getViewportCount();for(let Mt=0;Mt<ut;Mt++){const Xt=V.getViewport(Mt);o.set(s.x*Xt.x,s.y*Xt.y,s.x*Xt.z,s.y*Xt.w),N.viewport(o),V.updateMatrices(j,Mt),i=V.getFrustum(),_(w,A,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===Hi&&y(V,A),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(S,M,C)};function y(E,w){const A=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _i(n.x,n.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(w,null,A,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(w,null,A,p,x,null)}function v(E,w,A,S){let M=null;const C=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const N=M.uuid,O=w.uuid;let B=c[N];B===void 0&&(B={},c[N]=B);let k=B[O];k===void 0&&(k=M.clone(),B[O]=k,w.addEventListener("dispose",R)),M=k}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Hi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=r.properties.get(M);N.light=A}return M}function _(E,w,A,S,M){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Hi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const O=t.update(E),B=E.material;if(Array.isArray(B)){const k=O.groups;for(let X=0,j=k.length;X<j;X++){const V=k[X],ct=B[V.materialIndex];if(ct&&ct.visible){const ut=v(E,ct,S,M);E.onBeforeShadow(r,E,w,A,O,ut,V),r.renderBufferDirect(A,null,O,ut,E,V),E.onAfterShadow(r,E,w,A,O,ut,V)}}}else if(B.visible){const k=v(E,B,S,M);E.onBeforeShadow(r,E,w,A,O,k,null),r.renderBufferDirect(A,null,O,k,E,null),E.onAfterShadow(r,E,w,A,O,k,null)}}const N=E.children;for(let O=0,B=N.length;O<B;O++)_(N[O],w,A,S,M)}function R(E){E.target.removeEventListener("dispose",R);for(const A in c){const S=c[A],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const ug={[Gr]:Hr,[Vr]:qr,[Wr]:Yr,[is]:Xr,[Hr]:Gr,[qr]:Vr,[Yr]:Wr,[Xr]:is};function pg(r,t){function e(){let F=!1;const vt=new _e;let Y=null;const Z=new _e(0,0,0,0);return{setMask:function(wt){Y!==wt&&!F&&(r.colorMask(wt,wt,wt,wt),Y=wt)},setLocked:function(wt){F=wt},setClear:function(wt,St,$,pt,ht){ht===!0&&(wt*=pt,St*=pt,$*=pt),vt.set(wt,St,$,pt),Z.equals(vt)===!1&&(r.clearColor(wt,St,$,pt),Z.copy(vt))},reset:function(){F=!1,Y=null,Z.set(-1,0,0,0)}}}function i(){let F=!1,vt=!1,Y=null,Z=null,wt=null;return{setReversed:function(St){if(vt!==St){const $=t.get("EXT_clip_control");vt?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT);const pt=wt;wt=null,this.setClear(pt)}vt=St},getReversed:function(){return vt},setTest:function(St){St?ot(r.DEPTH_TEST):Ot(r.DEPTH_TEST)},setMask:function(St){Y!==St&&!F&&(r.depthMask(St),Y=St)},setFunc:function(St){if(vt&&(St=ug[St]),Z!==St){switch(St){case Gr:r.depthFunc(r.NEVER);break;case Hr:r.depthFunc(r.ALWAYS);break;case Vr:r.depthFunc(r.LESS);break;case is:r.depthFunc(r.LEQUAL);break;case Wr:r.depthFunc(r.EQUAL);break;case Xr:r.depthFunc(r.GEQUAL);break;case qr:r.depthFunc(r.GREATER);break;case Yr:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=St}},setLocked:function(St){F=St},setClear:function(St){wt!==St&&(vt&&(St=1-St),r.clearDepth(St),wt=St)},reset:function(){F=!1,Y=null,Z=null,wt=null,vt=!1}}}function n(){let F=!1,vt=null,Y=null,Z=null,wt=null,St=null,$=null,pt=null,ht=null;return{setTest:function(et){F||(et?ot(r.STENCIL_TEST):Ot(r.STENCIL_TEST))},setMask:function(et){vt!==et&&!F&&(r.stencilMask(et),vt=et)},setFunc:function(et,Nt,Zt){(Y!==et||Z!==Nt||wt!==Zt)&&(r.stencilFunc(et,Nt,Zt),Y=et,Z=Nt,wt=Zt)},setOp:function(et,Nt,Zt){(St!==et||$!==Nt||pt!==Zt)&&(r.stencilOp(et,Nt,Zt),St=et,$=Nt,pt=Zt)},setLocked:function(et){F=et},setClear:function(et){ht!==et&&(r.clearStencil(et),ht=et)},reset:function(){F=!1,vt=null,Y=null,Z=null,wt=null,St=null,$=null,pt=null,ht=null}}}const s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,R=null,E=null,w=new Q(0,0,0),A=0,S=!1,M=null,C=null,N=null,O=null,B=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=j>=2);let ct=null,ut={};const Mt=r.getParameter(r.SCISSOR_BOX),Xt=r.getParameter(r.VIEWPORT),Bt=new _e().fromArray(Mt),q=new _e().fromArray(Xt);function nt(F,vt,Y,Z){const wt=new Uint8Array(4),St=r.createTexture();r.bindTexture(F,St),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $=0;$<Y;$++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(vt,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,wt):r.texImage2D(vt+$,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,wt);return St}const Tt={};Tt[r.TEXTURE_2D]=nt(r.TEXTURE_2D,r.TEXTURE_2D,1),Tt[r.TEXTURE_CUBE_MAP]=nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[r.TEXTURE_2D_ARRAY]=nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Tt[r.TEXTURE_3D]=nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(r.DEPTH_TEST),o.setFunc(is),Ut(!1),Rt(Ja),ot(r.CULL_FACE),D(qi);function ot(F){d[F]!==!0&&(r.enable(F),d[F]=!0)}function Ot(F){d[F]!==!1&&(r.disable(F),d[F]=!1)}function Vt(F,vt){return h[F]!==vt?(r.bindFramebuffer(F,vt),h[F]=vt,F===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=vt),F===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=vt),!0):!1}function Yt(F,vt){let Y=p,Z=!1;if(F){Y=u.get(vt),Y===void 0&&(Y=[],u.set(vt,Y));const wt=F.textures;if(Y.length!==wt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let St=0,$=wt.length;St<$;St++)Y[St]=r.COLOR_ATTACHMENT0+St;Y.length=wt.length,Z=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,Z=!0);Z&&r.drawBuffers(Y)}function ge(F){return g!==F?(r.useProgram(F),g=F,!0):!1}const gt={[bn]:r.FUNC_ADD,[Lh]:r.FUNC_SUBTRACT,[Dh]:r.FUNC_REVERSE_SUBTRACT};gt[Nh]=r.MIN,gt[Fh]=r.MAX;const Wt={[Uh]:r.ZERO,[Oh]:r.ONE,[zh]:r.SRC_COLOR,[Br]:r.SRC_ALPHA,[Wh]:r.SRC_ALPHA_SATURATE,[Hh]:r.DST_COLOR,[kh]:r.DST_ALPHA,[Bh]:r.ONE_MINUS_SRC_COLOR,[kr]:r.ONE_MINUS_SRC_ALPHA,[Vh]:r.ONE_MINUS_DST_COLOR,[Gh]:r.ONE_MINUS_DST_ALPHA,[Xh]:r.CONSTANT_COLOR,[qh]:r.ONE_MINUS_CONSTANT_COLOR,[Yh]:r.CONSTANT_ALPHA,[Kh]:r.ONE_MINUS_CONSTANT_ALPHA};function D(F,vt,Y,Z,wt,St,$,pt,ht,et){if(F===qi){x===!0&&(Ot(r.BLEND),x=!1);return}if(x===!1&&(ot(r.BLEND),x=!0),F!==Ih){if(F!==m||et!==S){if((f!==bn||_!==bn)&&(r.blendEquation(r.FUNC_ADD),f=bn,_=bn),et)switch(F){case Jn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ve:r.blendFunc(r.ONE,r.ONE);break;case Qa:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Jn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ve:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Qa:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,v=null,R=null,E=null,w.set(0,0,0),A=0,m=F,S=et}return}wt=wt||vt,St=St||Y,$=$||Z,(vt!==f||wt!==_)&&(r.blendEquationSeparate(gt[vt],gt[wt]),f=vt,_=wt),(Y!==y||Z!==v||St!==R||$!==E)&&(r.blendFuncSeparate(Wt[Y],Wt[Z],Wt[St],Wt[$]),y=Y,v=Z,R=St,E=$),(pt.equals(w)===!1||ht!==A)&&(r.blendColor(pt.r,pt.g,pt.b,ht),w.copy(pt),A=ht),m=F,S=!1}function Pe(F,vt){F.side===Me?Ot(r.CULL_FACE):ot(r.CULL_FACE);let Y=F.side===Ke;vt&&(Y=!Y),Ut(Y),F.blending===Jn&&F.transparent===!1?D(qi):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Z=F.stencilWrite;a.setTest(Z),Z&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):Ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(F){M!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),M=F)}function Rt(F){F!==Ch?(ot(r.CULL_FACE),F!==C&&(F===Ja?r.cullFace(r.BACK):F===Ph?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ot(r.CULL_FACE),C=F}function dt(F){F!==N&&(X&&r.lineWidth(F),N=F)}function te(F,vt,Y){F?(ot(r.POLYGON_OFFSET_FILL),(O!==vt||B!==Y)&&(r.polygonOffset(vt,Y),O=vt,B=Y)):Ot(r.POLYGON_OFFSET_FILL)}function Ct(F){F?ot(r.SCISSOR_TEST):Ot(r.SCISSOR_TEST)}function P(F){F===void 0&&(F=r.TEXTURE0+k-1),ct!==F&&(r.activeTexture(F),ct=F)}function T(F,vt,Y){Y===void 0&&(ct===null?Y=r.TEXTURE0+k-1:Y=ct);let Z=ut[Y];Z===void 0&&(Z={type:void 0,texture:void 0},ut[Y]=Z),(Z.type!==F||Z.texture!==vt)&&(ct!==Y&&(r.activeTexture(Y),ct=Y),r.bindTexture(F,vt||Tt[F]),Z.type=F,Z.texture=vt)}function G(){const F=ut[ct];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Kt(F){Bt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Bt.copy(F))}function Pt(F){q.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function ue(F,vt){let Y=c.get(vt);Y===void 0&&(Y=new WeakMap,c.set(vt,Y));let Z=Y.get(F);Z===void 0&&(Z=r.getUniformBlockIndex(vt,F.name),Y.set(F,Z))}function ee(F,vt){const Z=c.get(vt).get(F);l.get(vt)!==Z&&(r.uniformBlockBinding(vt,Z,F.__bindingPointIndex),l.set(vt,Z))}function fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},ct=null,ut={},h={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,R=null,E=null,w=new Q(0,0,0),A=0,S=!1,M=null,C=null,N=null,O=null,B=null,Bt.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ot,disable:Ot,bindFramebuffer:Vt,drawBuffers:Yt,useProgram:ge,setBlending:D,setMaterial:Pe,setFlipSided:Ut,setCullFace:Rt,setLineWidth:dt,setPolygonOffset:te,setScissorTest:Ct,activeTexture:P,bindTexture:T,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:At,texImage3D:qt,updateUBOMapping:ue,uniformBlockBinding:ee,texStorage2D:se,texStorage3D:lt,texSubImage2D:K,texSubImage3D:Dt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Et,scissor:Kt,viewport:Pt,reset:fe}}function fg(r,t,e,i,n,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return p?new OffscreenCanvas(P,T):Ws("canvas")}function x(P,T,G){let J=1;const tt=Ct(P);if((tt.width>G||tt.height>G)&&(J=G/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(J*tt.width),Dt=Math.floor(J*tt.height);h===void 0&&(h=g(K,Dt));const ft=T?g(K,Dt):h;return ft.width=K,ft.height=Dt,ft.getContext("2d").drawImage(P,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Dt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(P,T,G,J,tt=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=T;if(T===r.RED&&(G===r.FLOAT&&(K=r.R32F),G===r.HALF_FLOAT&&(K=r.R16F),G===r.UNSIGNED_BYTE&&(K=r.R8)),T===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.R8UI),G===r.UNSIGNED_SHORT&&(K=r.R16UI),G===r.UNSIGNED_INT&&(K=r.R32UI),G===r.BYTE&&(K=r.R8I),G===r.SHORT&&(K=r.R16I),G===r.INT&&(K=r.R32I)),T===r.RG&&(G===r.FLOAT&&(K=r.RG32F),G===r.HALF_FLOAT&&(K=r.RG16F),G===r.UNSIGNED_BYTE&&(K=r.RG8)),T===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RG8UI),G===r.UNSIGNED_SHORT&&(K=r.RG16UI),G===r.UNSIGNED_INT&&(K=r.RG32UI),G===r.BYTE&&(K=r.RG8I),G===r.SHORT&&(K=r.RG16I),G===r.INT&&(K=r.RG32I)),T===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGB8UI),G===r.UNSIGNED_SHORT&&(K=r.RGB16UI),G===r.UNSIGNED_INT&&(K=r.RGB32UI),G===r.BYTE&&(K=r.RGB8I),G===r.SHORT&&(K=r.RGB16I),G===r.INT&&(K=r.RGB32I)),T===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),G===r.UNSIGNED_INT&&(K=r.RGBA32UI),G===r.BYTE&&(K=r.RGBA8I),G===r.SHORT&&(K=r.RGBA16I),G===r.INT&&(K=r.RGBA32I)),T===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),T===r.RGBA){const Dt=tt?Uo:pe.getTransfer(J);G===r.FLOAT&&(K=r.RGBA32F),G===r.HALF_FLOAT&&(K=r.RGBA16F),G===r.UNSIGNED_BYTE&&(K=Dt===be?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,T){let G;return P?T===null||T===An||T===os?G=r.DEPTH24_STENCIL8:T===Ai?G=r.DEPTH32F_STENCIL8:T===Gs&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===An||T===os?G=r.DEPTH_COMPONENT24:T===Ai?G=r.DEPTH_COMPONENT32F:T===Gs&&(G=r.DEPTH_COMPONENT16),G}function R(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==di?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){const T=P.target;T.removeEventListener("dispose",E),A(T),T.isVideoTexture&&d.delete(T)}function w(P){const T=P.target;T.removeEventListener("dispose",w),M(T)}function A(P){const T=i.get(P);if(T.__webglInit===void 0)return;const G=P.source,J=u.get(G);if(J){const tt=J[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(P),Object.keys(J).length===0&&u.delete(G)}i.remove(P)}function S(P){const T=i.get(P);r.deleteTexture(T.__webglTexture);const G=P.source,J=u.get(G);delete J[T.__cacheKey],o.memory.textures--}function M(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let tt=0;tt<T.__webglFramebuffer[J].length;tt++)r.deleteFramebuffer(T.__webglFramebuffer[J][tt]);else r.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)r.deleteFramebuffer(T.__webglFramebuffer[J]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=P.textures;for(let J=0,tt=G.length;J<tt;J++){const K=i.get(G[J]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(G[J])}i.remove(P)}let C=0;function N(){C=0}function O(){const P=C;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),C+=1,P}function B(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function k(P,T){const G=i.get(P);if(P.isVideoTexture&&dt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,P,T);return}}e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+T)}function X(P,T){const G=i.get(P);if(P.version>0&&G.__version!==P.version){q(G,P,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+T)}function j(P,T){const G=i.get(P);if(P.version>0&&G.__version!==P.version){q(G,P,T);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+T)}function V(P,T){const G=i.get(P);if(P.version>0&&G.__version!==P.version){nt(G,P,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+T)}const ct={[Ze]:r.REPEAT,[hn]:r.CLAMP_TO_EDGE,[Fo]:r.MIRRORED_REPEAT},ut={[ti]:r.NEAREST,[Oc]:r.NEAREST_MIPMAP_NEAREST,[Us]:r.NEAREST_MIPMAP_LINEAR,[di]:r.LINEAR,[Ro]:r.LINEAR_MIPMAP_NEAREST,[Wi]:r.LINEAR_MIPMAP_LINEAR},Mt={[sd]:r.NEVER,[hd]:r.ALWAYS,[od]:r.LESS,[Zc]:r.LEQUAL,[rd]:r.EQUAL,[cd]:r.GEQUAL,[ad]:r.GREATER,[ld]:r.NOTEQUAL};function Xt(P,T){if(T.type===Ai&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===di||T.magFilter===Ro||T.magFilter===Us||T.magFilter===Wi||T.minFilter===di||T.minFilter===Ro||T.minFilter===Us||T.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,ct[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,ct[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,ct[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ut[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ut[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Mt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ti||T.minFilter!==Us&&T.minFilter!==Wi||T.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));const J=T.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const K=B(T);if(K!==P.__cacheKey){tt[K]===void 0&&(tt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[K].usedTimes++;const Dt=tt[P.__cacheKey];Dt!==void 0&&(tt[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(T)),P.__cacheKey=K,P.__webglTexture=tt[K].texture}return G}function q(P,T,G){let J=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=r.TEXTURE_3D);const tt=Bt(P,T),K=T.source;e.bindTexture(J,P.__webglTexture,r.TEXTURE0+G);const Dt=i.get(K);if(K.version!==Dt.__version||tt===!0){e.activeTexture(r.TEXTURE0+G);const ft=pe.getPrimaries(pe.workingColorSpace),Et=T.colorSpace===cn?null:pe.getPrimaries(T.colorSpace),se=T.colorSpace===cn||ft===Et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let lt=x(T.image,!1,n.maxTextureSize);lt=te(T,lt);const At=s.convert(T.format,T.colorSpace),qt=s.convert(T.type);let Kt=v(T.internalFormat,At,qt,T.colorSpace,T.isVideoTexture);Xt(J,T);let Pt;const ue=T.mipmaps,ee=T.isVideoTexture!==!0,fe=Dt.__version===void 0||tt===!0,F=K.dataReady,vt=R(T,lt);if(T.isDepthTexture)Kt=_(T.format===rs,T.type),fe&&(ee?e.texStorage2D(r.TEXTURE_2D,1,Kt,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Kt,lt.width,lt.height,0,At,qt,null));else if(T.isDataTexture)if(ue.length>0){ee&&fe&&e.texStorage2D(r.TEXTURE_2D,vt,Kt,ue[0].width,ue[0].height);for(let Y=0,Z=ue.length;Y<Z;Y++)Pt=ue[Y],ee?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,At,qt,Pt.data):e.texImage2D(r.TEXTURE_2D,Y,Kt,Pt.width,Pt.height,0,At,qt,Pt.data);T.generateMipmaps=!1}else ee?(fe&&e.texStorage2D(r.TEXTURE_2D,vt,Kt,lt.width,lt.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt.width,lt.height,At,qt,lt.data)):e.texImage2D(r.TEXTURE_2D,0,Kt,lt.width,lt.height,0,At,qt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ee&&fe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,vt,Kt,ue[0].width,ue[0].height,lt.depth);for(let Y=0,Z=ue.length;Y<Z;Y++)if(Pt=ue[Y],T.format!==vi)if(At!==null)if(ee){if(F)if(T.layerUpdates.size>0){const wt=ql(Pt.width,Pt.height,T.format,T.type);for(const St of T.layerUpdates){const $=Pt.data.subarray(St*wt/Pt.data.BYTES_PER_ELEMENT,(St+1)*wt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,St,Pt.width,Pt.height,1,At,$)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Pt.width,Pt.height,lt.depth,At,Pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Kt,Pt.width,Pt.height,lt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Pt.width,Pt.height,lt.depth,At,qt,Pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Kt,Pt.width,Pt.height,lt.depth,0,At,qt,Pt.data)}else{ee&&fe&&e.texStorage2D(r.TEXTURE_2D,vt,Kt,ue[0].width,ue[0].height);for(let Y=0,Z=ue.length;Y<Z;Y++)Pt=ue[Y],T.format!==vi?At!==null?ee?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,At,Pt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,At,qt,Pt.data):e.texImage2D(r.TEXTURE_2D,Y,Kt,Pt.width,Pt.height,0,At,qt,Pt.data)}else if(T.isDataArrayTexture)if(ee){if(fe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,vt,Kt,lt.width,lt.height,lt.depth),F)if(T.layerUpdates.size>0){const Y=ql(lt.width,lt.height,T.format,T.type);for(const Z of T.layerUpdates){const wt=lt.data.subarray(Z*Y/lt.data.BYTES_PER_ELEMENT,(Z+1)*Y/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,lt.width,lt.height,1,At,qt,wt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,qt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Kt,lt.width,lt.height,lt.depth,0,At,qt,lt.data);else if(T.isData3DTexture)ee?(fe&&e.texStorage3D(r.TEXTURE_3D,vt,Kt,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,qt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Kt,lt.width,lt.height,lt.depth,0,At,qt,lt.data);else if(T.isFramebufferTexture){if(fe)if(ee)e.texStorage2D(r.TEXTURE_2D,vt,Kt,lt.width,lt.height);else{let Y=lt.width,Z=lt.height;for(let wt=0;wt<vt;wt++)e.texImage2D(r.TEXTURE_2D,wt,Kt,Y,Z,0,At,qt,null),Y>>=1,Z>>=1}}else if(ue.length>0){if(ee&&fe){const Y=Ct(ue[0]);e.texStorage2D(r.TEXTURE_2D,vt,Kt,Y.width,Y.height)}for(let Y=0,Z=ue.length;Y<Z;Y++)Pt=ue[Y],ee?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,At,qt,Pt):e.texImage2D(r.TEXTURE_2D,Y,Kt,At,qt,Pt);T.generateMipmaps=!1}else if(ee){if(fe){const Y=Ct(lt);e.texStorage2D(r.TEXTURE_2D,vt,Kt,Y.width,Y.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,At,qt,lt)}else e.texImage2D(r.TEXTURE_2D,0,Kt,At,qt,lt);m(T)&&f(J),Dt.__version=K.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function nt(P,T,G){if(T.image.length!==6)return;const J=Bt(P,T),tt=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);const K=i.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(r.TEXTURE0+G);const Dt=pe.getPrimaries(pe.workingColorSpace),ft=T.colorSpace===cn?null:pe.getPrimaries(T.colorSpace),Et=T.colorSpace===cn||Dt===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const se=T.isCompressedTexture||T.image[0].isCompressedTexture,lt=T.image[0]&&T.image[0].isDataTexture,At=[];for(let Z=0;Z<6;Z++)!se&&!lt?At[Z]=x(T.image[Z],!0,n.maxCubemapSize):At[Z]=lt?T.image[Z].image:T.image[Z],At[Z]=te(T,At[Z]);const qt=At[0],Kt=s.convert(T.format,T.colorSpace),Pt=s.convert(T.type),ue=v(T.internalFormat,Kt,Pt,T.colorSpace),ee=T.isVideoTexture!==!0,fe=K.__version===void 0||J===!0,F=tt.dataReady;let vt=R(T,qt);Xt(r.TEXTURE_CUBE_MAP,T);let Y;if(se){ee&&fe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,vt,ue,qt.width,qt.height);for(let Z=0;Z<6;Z++){Y=At[Z].mipmaps;for(let wt=0;wt<Y.length;wt++){const St=Y[wt];T.format!==vi?Kt!==null?ee?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,St.width,St.height,Kt,St.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,ue,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,St.width,St.height,Kt,Pt,St.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,ue,St.width,St.height,0,Kt,Pt,St.data)}}}else{if(Y=T.mipmaps,ee&&fe){Y.length>0&&vt++;const Z=Ct(At[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,vt,ue,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(lt){ee?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,At[Z].width,At[Z].height,Kt,Pt,At[Z].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ue,At[Z].width,At[Z].height,0,Kt,Pt,At[Z].data);for(let wt=0;wt<Y.length;wt++){const $=Y[wt].image[Z].image;ee?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,$.width,$.height,Kt,Pt,$.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,ue,$.width,$.height,0,Kt,Pt,$.data)}}else{ee?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Kt,Pt,At[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ue,Kt,Pt,At[Z]);for(let wt=0;wt<Y.length;wt++){const St=Y[wt];ee?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,Kt,Pt,St.image[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,ue,Kt,Pt,St.image[Z])}}}m(T)&&f(r.TEXTURE_CUBE_MAP),K.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Tt(P,T,G,J,tt,K){const Dt=s.convert(G.format,G.colorSpace),ft=s.convert(G.type),Et=v(G.internalFormat,Dt,ft,G.colorSpace),se=i.get(T),lt=i.get(G);if(lt.__renderTarget=T,!se.__hasExternalTextures){const At=Math.max(1,T.width>>K),qt=Math.max(1,T.height>>K);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,Et,At,qt,T.depth,0,Dt,ft,null):e.texImage2D(tt,K,Et,At,qt,0,Dt,ft,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Rt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,tt,lt.__webglTexture,0,Ut(T)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,tt,lt.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(P,T,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){const J=T.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=_(T.stencilBuffer,tt),Dt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=Ut(T);Rt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,K,T.width,T.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,K,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,K,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Dt,r.RENDERBUFFER,P)}else{const J=T.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],Dt=s.convert(K.format,K.colorSpace),ft=s.convert(K.type),Et=v(K.internalFormat,Dt,ft,K.colorSpace),se=Ut(T);G&&Rt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,se,Et,T.width,T.height):Rt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se,Et,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Et,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ot(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);const tt=J.__webglTexture,K=Ut(T);if(T.depthTexture.format===Qn)Rt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(T.depthTexture.format===rs)Rt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Vt(P){const T=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=J}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ot(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=r.createRenderbuffer(),ot(T.__webglDepthbuffer[J],P,!1);else{const tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ot(T.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Yt(P,T,G){const J=i.get(P);T!==void 0&&Tt(J.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Vt(P)}function ge(P){const T=P.texture,G=i.get(P),J=i.get(T);P.addEventListener("dispose",w);const tt=P.textures,K=P.isWebGLCubeRenderTarget===!0,Dt=tt.length>1;if(Dt||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=T.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let Et=0;Et<T.mipmaps.length;Et++)G.__webglFramebuffer[ft][Et]=r.createFramebuffer()}else G.__webglFramebuffer[ft]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)G.__webglFramebuffer[ft]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Dt)for(let ft=0,Et=tt.length;ft<Et;ft++){const se=i.get(tt[ft]);se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&Rt(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){const Et=tt[ft];G.__webglColorRenderbuffer[ft]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);const se=s.convert(Et.format,Et.colorSpace),lt=s.convert(Et.type),At=v(Et.internalFormat,se,lt,Et.colorSpace,P.isXRRenderTarget===!0),qt=Ut(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,At,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),Xt(r.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)Tt(G.__webglFramebuffer[ft][Et],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Et);else Tt(G.__webglFramebuffer[ft],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(T)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,Et=tt.length;ft<Et;ft++){const se=tt[ft],lt=i.get(se);e.bindTexture(r.TEXTURE_2D,lt.__webglTexture),Xt(r.TEXTURE_2D,se),Tt(G.__webglFramebuffer,P,se,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,0),m(se)&&f(r.TEXTURE_2D)}e.unbindTexture()}else{let ft=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),Xt(ft,T),T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)Tt(G.__webglFramebuffer[Et],P,T,r.COLOR_ATTACHMENT0,ft,Et);else Tt(G.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,ft,0);m(T)&&f(ft),e.unbindTexture()}P.depthBuffer&&Vt(P)}function gt(P){const T=P.textures;for(let G=0,J=T.length;G<J;G++){const tt=T[G];if(m(tt)){const K=y(P),Dt=i.get(tt).__webglTexture;e.bindTexture(K,Dt),f(K),e.unbindTexture()}}}const Wt=[],D=[];function Pe(P){if(P.samples>0){if(Rt(P)===!1){const T=P.textures,G=P.width,J=P.height;let tt=r.COLOR_BUFFER_BIT;const K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Dt=i.get(P),ft=T.length>1;if(ft)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),ft){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const se=i.get(T[Et]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,se,0)}r.blitFramebuffer(0,0,G,J,0,0,G,J,tt,r.NEAREST),l===!0&&(Wt.length=0,D.length=0,Wt.push(r.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Wt.push(K),D.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const se=i.get(T[Et]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,se,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Ut(P){return Math.min(n.maxSamples,P.samples)}function Rt(P){const T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function dt(P){const T=o.render.frame;d.get(P)!==T&&(d.set(P,T),P.update())}function te(P,T){const G=P.colorSpace,J=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==ei&&G!==cn&&(pe.getTransfer(G)===be?(J!==vi||tt!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Yt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Rt}function mg(r,t){function e(i,n=cn){let s;const o=pe.getTransfer(n);if(i===ji)return r.UNSIGNED_BYTE;if(i===Da)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Na)return r.UNSIGNED_SHORT_5_5_5_1;if(i===kc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===zc)return r.BYTE;if(i===Bc)return r.SHORT;if(i===Gs)return r.UNSIGNED_SHORT;if(i===La)return r.INT;if(i===An)return r.UNSIGNED_INT;if(i===Ai)return r.FLOAT;if(i===Li)return r.HALF_FLOAT;if(i===Gc)return r.ALPHA;if(i===Hc)return r.RGB;if(i===vi)return r.RGBA;if(i===Vc)return r.LUMINANCE;if(i===Wc)return r.LUMINANCE_ALPHA;if(i===Qn)return r.DEPTH_COMPONENT;if(i===rs)return r.DEPTH_STENCIL;if(i===Fa)return r.RED;if(i===Ua)return r.RED_INTEGER;if(i===Xc)return r.RG;if(i===Oa)return r.RG_INTEGER;if(i===za)return r.RGBA_INTEGER;if(i===Co||i===Po||i===Io||i===Lo)if(o===be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jr||i===$r||i===Jr||i===Qr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===jr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$r)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ta||i===ea||i===ia)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ta||i===ea)return o===be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ia)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===na||i===sa||i===oa||i===ra||i===aa||i===la||i===ca||i===ha||i===da||i===ua||i===pa||i===fa||i===ma||i===ga)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===na)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sa)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oa)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ra)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===aa)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===la)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ca)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ha)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===da)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ua)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pa)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fa)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ma)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ga)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===xa||i===va)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Do)return o===be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===va)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===_a||i===ya||i===Ma)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Do)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_a)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ma)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}const gg={type:"move"};class Cr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new It;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`;class _g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ke,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ce({vertexShader:xg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new L(new Fe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yg extends ms{constructor(t,e){super();const i=this;let n=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const x=new _g,m=e.getContextAttributes();let f=null,y=null;const v=[],_=[],R=new Gt;let E=null;const w=new Ye;w.viewport=new _e;const A=new Ye;A.viewport=new _e;const S=[w,A],M=new Pu;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let nt=v[q];return nt===void 0&&(nt=new Cr,v[q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(q){let nt=v[q];return nt===void 0&&(nt=new Cr,v[q]=nt),nt.getGripSpace()},this.getHand=function(q){let nt=v[q];return nt===void 0&&(nt=new Cr,v[q]=nt),nt.getHandSpace()};function O(q){const nt=_.indexOf(q.inputSource);if(nt===-1)return;const Tt=v[nt];Tt!==void 0&&(Tt.update(q.inputSource,q.frame,c||o),Tt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",k);for(let q=0;q<v.length;q++){const nt=_[q];nt!==null&&(_[q]=null,v[q].disconnect(nt))}C=null,N=null,x.reset(),t.setRenderTarget(f),p=null,u=null,h=null,n=null,y=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",B),n.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let Tt=null,ot=null,Ot=null;m.depth&&(Ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=m.stencil?rs:Qn,ot=m.stencil?os:An);const Vt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:s};h=new XRWebGLBinding(n,e),u=h.createProjectionLayer(Vt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new _i(u.textureWidth,u.textureHeight,{format:vi,type:ji,depthTexture:new mh(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const Tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,Tt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new _i(p.framebufferWidth,p.framebufferHeight,{format:vi,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Bt.setContext(n),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(q){for(let nt=0;nt<q.removed.length;nt++){const Tt=q.removed[nt],ot=_.indexOf(Tt);ot>=0&&(_[ot]=null,v[ot].disconnect(Tt))}for(let nt=0;nt<q.added.length;nt++){const Tt=q.added[nt];let ot=_.indexOf(Tt);if(ot===-1){for(let Vt=0;Vt<v.length;Vt++)if(Vt>=_.length){_.push(Tt),ot=Vt;break}else if(_[Vt]===null){_[Vt]=Tt,ot=Vt;break}if(ot===-1)break}const Ot=v[ot];Ot&&Ot.connect(Tt)}}const X=new I,j=new I;function V(q,nt,Tt){X.setFromMatrixPosition(nt.matrixWorld),j.setFromMatrixPosition(Tt.matrixWorld);const ot=X.distanceTo(j),Ot=nt.projectionMatrix.elements,Vt=Tt.projectionMatrix.elements,Yt=Ot[14]/(Ot[10]-1),ge=Ot[14]/(Ot[10]+1),gt=(Ot[9]+1)/Ot[5],Wt=(Ot[9]-1)/Ot[5],D=(Ot[8]-1)/Ot[0],Pe=(Vt[8]+1)/Vt[0],Ut=Yt*D,Rt=Yt*Pe,dt=ot/(-D+Pe),te=dt*-D;if(nt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(te),q.translateZ(dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ot[10]===-1)q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Ct=Yt+dt,P=ge+dt,T=Ut-te,G=Rt+(ot-te),J=gt*ge/P*Ct,tt=Wt*ge/P*Ct;q.projectionMatrix.makePerspective(T,G,J,tt,Ct,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ct(q,nt){nt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(nt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let nt=q.near,Tt=q.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),M.near=A.near=w.near=nt,M.far=A.far=w.far=Tt,(C!==M.near||N!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,N=M.far),w.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,M.layers.mask=w.layers.mask|A.layers.mask;const ot=q.parent,Ot=M.cameras;ct(M,ot);for(let Vt=0;Vt<Ot.length;Vt++)ct(Ot[Vt],ot);Ot.length===2?V(M,w,A):M.projectionMatrix.copy(w.projectionMatrix),ut(q,M,ot)};function ut(q,nt,Tt){Tt===null?q.matrix.copy(nt.matrixWorld):(q.matrix.copy(Tt.matrixWorld),q.matrix.invert(),q.matrix.multiply(nt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=as*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Mt=null;function Xt(q,nt){if(d=nt.getViewerPose(c||o),g=nt,d!==null){const Tt=d.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ot=!1;Tt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let Vt=0;Vt<Tt.length;Vt++){const Yt=Tt[Vt];let ge=null;if(p!==null)ge=p.getViewport(Yt);else{const Wt=h.getViewSubImage(u,Yt);ge=Wt.viewport,Vt===0&&(t.setRenderTargetTextures(y,Wt.colorTexture,u.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(y))}let gt=S[Vt];gt===void 0&&(gt=new Ye,gt.layers.enable(Vt),gt.viewport=new _e,S[Vt]=gt),gt.matrix.fromArray(Yt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Yt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ge.x,ge.y,ge.width,ge.height),Vt===0&&(M.matrix.copy(gt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(gt)}const Ot=n.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const Vt=h.getDepthInformation(Tt[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,n.renderState)}}for(let Tt=0;Tt<v.length;Tt++){const ot=_[Tt],Ot=v[Tt];ot!==null&&Ot!==void 0&&Ot.update(ot,nt,c||o)}Mt&&Mt(q,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Bt=new yh;Bt.setAnimationLoop(Xt),this.setAnimationLoop=function(q){Mt=q},this.dispose=function(){}}}const Mn=new Di,Mg=new jt;function Tg(r,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,nh(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,y,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Mn.copy(_),Mn.x*=-1,Mn.y*=-1,Mn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mn.y*=-1,Mn.z*=-1),m.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Mn)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ke&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Sg(r,t,e,i){let n={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){const _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=n[y.id];_===void 0&&(g(y),_=d(y),n[y.id]=_,y.addEventListener("dispose",m));const R=v.program;i.updateUBOMapping(y,R);const E=t.render.frame;s[y.id]!==E&&(u(y),s[y.id]=E)}function d(y){const v=h();y.__bindingPointIndex=v;const _=r.createBuffer(),R=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,R,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const v=n[y.id],_=y.uniforms,R=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,w=_.length;E<w;E++){const A=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,M=A.length;S<M;S++){const C=A[S];if(p(C,E,S,R)===!0){const N=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let k=0;k<O.length;k++){const X=O[k],j=x(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,N+B,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(y,v,_,R){const E=y.value,w=v+"_"+_;if(R[w]===void 0)return typeof E=="number"||typeof E=="boolean"?R[w]=E:R[w]=E.clone(),!0;{const A=R[w];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return R[w]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(y){const v=y.uniforms;let _=0;const R=16;for(let w=0,A=v.length;w<A;w++){const S=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,C=S.length;M<C;M++){const N=S[M],O=Array.isArray(N.value)?N.value:[N.value];for(let B=0,k=O.length;B<k;B++){const X=O[B],j=x(X),V=_%R,ct=V%j.boundary,ut=V+ct;_+=ct,ut!==0&&R-ut<j.storage&&(_+=R-ut),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=j.storage}}}const E=_%R;return E>0&&(_+=R-E),y.__size=_,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function f(){for(const y in n)r.deleteBuffer(n[y]);o=[],n={},s={}}return{bind:l,update:c,dispose:f}}class wg{constructor(t={}){const{canvas:e=Rd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=un,this.toneMappingExposure=1;const _=this;let R=!1,E=0,w=0,A=null,S=-1,M=null;const C=new _e,N=new _e;let O=null;const B=new Q(0);let k=0,X=e.width,j=e.height,V=1,ct=null,ut=null;const Mt=new _e(0,0,X,j),Xt=new _e(0,0,X,j);let Bt=!1;const q=new Va;let nt=!1,Tt=!1;this.transmissionResolutionScale=1;const ot=new jt,Ot=new jt,Vt=new I,Yt=new _e,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Wt(){return A===null?V:1}let D=i;function Pe(b,U){return e.getContext(b,U)}try{const b={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pa}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",St,!1),D===null){const U="webgl2";if(D=Pe(U,b),D===null)throw Pe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ut,Rt,dt,te,Ct,P,T,G,J,tt,K,Dt,ft,Et,se,lt,At,qt,Kt,Pt,ue,ee,fe,F;function vt(){Ut=new Dm(D),Ut.init(),ee=new mg(D,Ut),Rt=new Am(D,Ut,t,ee),dt=new pg(D,Ut),Rt.reverseDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),te=new Um(D),Ct=new tg,P=new fg(D,Ut,dt,Ct,Rt,ee,te),T=new Cm(_),G=new Lm(_),J=new Hu(D),fe=new bm(D,J),tt=new Nm(D,J,te,fe),K=new zm(D,tt,J,te),Kt=new Om(D,Rt,P),lt=new Rm(Ct),Dt=new Q0(_,T,G,Ut,Rt,fe,lt),ft=new Tg(_,Ct),Et=new ig,se=new lg(Ut),qt=new wm(_,T,G,dt,K,p,l),At=new dg(_,K,Rt),F=new Sg(D,te,Rt,dt),Pt=new Em(D,Ut,te),ue=new Fm(D,Ut,te),te.programs=Dt.programs,_.capabilities=Rt,_.extensions=Ut,_.properties=Ct,_.renderLists=Et,_.shadowMap=At,_.state=dt,_.info=te}vt();const Y=new yg(_,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Ut.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ut.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(X,j,!1))},this.getSize=function(b){return b.set(X,j)},this.setSize=function(b,U,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,j=U,e.width=Math.floor(b*V),e.height=Math.floor(U*V),H===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(X*V,j*V).floor()},this.setDrawingBufferSize=function(b,U,H){X=b,j=U,V=H,e.width=Math.floor(b*H),e.height=Math.floor(U*H),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(Mt)},this.setViewport=function(b,U,H,W){b.isVector4?Mt.set(b.x,b.y,b.z,b.w):Mt.set(b,U,H,W),dt.viewport(C.copy(Mt).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Xt)},this.setScissor=function(b,U,H,W){b.isVector4?Xt.set(b.x,b.y,b.z,b.w):Xt.set(b,U,H,W),dt.scissor(N.copy(Xt).multiplyScalar(V).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(b){dt.setScissorTest(Bt=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){ut=b},this.getClearColor=function(b){return b.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(b=!0,U=!0,H=!0){let W=0;if(b){let z=!1;if(A!==null){const st=A.texture.format;z=st===za||st===Oa||st===Ua}if(z){const st=A.texture.type,_t=st===ji||st===An||st===Gs||st===os||st===Da||st===Na,yt=qt.getClearColor(),mt=qt.getClearAlpha(),Ft=yt.r,zt=yt.g,bt=yt.b;_t?(g[0]=Ft,g[1]=zt,g[2]=bt,g[3]=mt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ft,x[1]=zt,x[2]=bt,x[3]=mt,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}U&&(W|=D.DEPTH_BUFFER_BIT),H&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),qt.dispose(),Et.dispose(),se.dispose(),Ct.dispose(),T.dispose(),G.dispose(),K.dispose(),fe.dispose(),F.dispose(),Dt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",$t),Y.removeEventListener("sessionend",me),re.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=te.autoReset,U=At.enabled,H=At.autoUpdate,W=At.needsUpdate,z=At.type;vt(),te.autoReset=b,At.enabled=U,At.autoUpdate=H,At.needsUpdate=W,At.type=z}function St(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){const U=b.target;U.removeEventListener("dispose",$),pt(U)}function pt(b){ht(b),Ct.remove(b)}function ht(b){const U=Ct.get(b).programs;U!==void 0&&(U.forEach(function(H){Dt.releaseProgram(H)}),b.isShaderMaterial&&Dt.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,H,W,z,st){U===null&&(U=ge);const _t=z.isMesh&&z.matrixWorld.determinant()<0,yt=Ji(b,U,H,W,z);dt.setMaterial(W,_t);let mt=H.index,Ft=1;if(W.wireframe===!0){if(mt=tt.getWireframeAttribute(H),mt===void 0)return;Ft=2}const zt=H.drawRange,bt=H.attributes.position;let Jt=zt.start*Ft,ae=(zt.start+zt.count)*Ft;st!==null&&(Jt=Math.max(Jt,st.start*Ft),ae=Math.min(ae,(st.start+st.count)*Ft)),mt!==null?(Jt=Math.max(Jt,0),ae=Math.min(ae,mt.count)):bt!=null&&(Jt=Math.max(Jt,0),ae=Math.min(ae,bt.count));const Se=ae-Jt;if(Se<0||Se===1/0)return;fe.setup(z,W,yt,H,mt);let we,Qt=Pt;if(mt!==null&&(we=J.get(mt),Qt=ue,Qt.setIndex(we)),z.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*Wt()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(z.isLine){let Ht=W.linewidth;Ht===void 0&&(Ht=1),dt.setLineWidth(Ht*Wt()),z.isLineSegments?Qt.setMode(D.LINES):z.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else z.isPoints?Qt.setMode(D.POINTS):z.isSprite&&Qt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ht=z._multiDrawStarts,De=z._multiDrawCounts,le=z._multiDrawCount,ni=mt?J.get(mt).bytesPerElement:1,Pn=Ct.get(W).currentProgram.getUniforms();for(let li=0;li<le;li++)Pn.setValue(D,"_gl_DrawID",li),Qt.render(Ht[li]/ni,De[li])}else if(z.isInstancedMesh)Qt.renderInstances(Jt,Se,z.count);else if(H.isInstancedBufferGeometry){const Ht=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,De=Math.min(H.instanceCount,Ht);Qt.renderInstances(Jt,Se,De)}else Qt.render(Jt,Se)};function et(b,U,H){b.transparent===!0&&b.side===Me&&b.forceSinglePass===!1?(b.side=Ke,b.needsUpdate=!0,Re(b,U,H),b.side=Zi,b.needsUpdate=!0,Re(b,U,H),b.side=Me):Re(b,U,H)}this.compile=function(b,U,H=null){H===null&&(H=b),f=se.get(H),f.init(U),v.push(f),H.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),b!==H&&b.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const W=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const st=z.material;if(st)if(Array.isArray(st))for(let _t=0;_t<st.length;_t++){const yt=st[_t];et(yt,H,z),W.add(yt)}else et(st,H,z),W.add(st)}),v.pop(),f=null,W},this.compileAsync=function(b,U,H=null){const W=this.compile(b,U,H);return new Promise(z=>{function st(){if(W.forEach(function(_t){Ct.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){z(b);return}setTimeout(st,10)}Ut.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Nt=null;function Zt(b){Nt&&Nt(b)}function $t(){re.stop()}function me(){re.start()}const re=new yh;re.setAnimationLoop(Zt),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(b){Nt=b,Y.setAnimationLoop(b),b===null?re.stop():re.start()},Y.addEventListener("sessionstart",$t),Y.addEventListener("sessionend",me),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,U,A),f=se.get(b,v.length),f.init(U),v.push(f),Ot.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ot),Tt=this.localClippingEnabled,nt=lt.init(this.clippingPlanes,Tt),m=Et.get(b,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const st=_.xr.getDepthSensingMesh();st!==null&&ie(st,U,-1/0,_.sortObjects)}ie(b,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,ut),gt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,gt&&qt.addToRenderList(m,b),this.info.render.frame++,nt===!0&&lt.beginShadows();const H=f.state.shadowsArray;At.render(H,b,U),nt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(f.setupLights(),U.isArrayCamera){const st=U.cameras;if(z.length>0)for(let _t=0,yt=st.length;_t<yt;_t++){const mt=st[_t];ai(W,z,b,mt)}gt&&qt.render(b);for(let _t=0,yt=st.length;_t<yt;_t++){const mt=st[_t];Ie(m,b,mt,mt.viewport)}}else z.length>0&&ai(W,z,b,U),gt&&qt.render(b),Ie(m,b,U);A!==null&&w===0&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(_,b,U),fe.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],nt===!0&&lt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ie(b,U,H,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){W&&Yt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ot);const _t=K.update(b),yt=b.material;yt.visible&&m.push(b,_t,yt,H,Yt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){const _t=K.update(b),yt=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Yt.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Yt.copy(_t.boundingSphere.center)),Yt.applyMatrix4(b.matrixWorld).applyMatrix4(Ot)),Array.isArray(yt)){const mt=_t.groups;for(let Ft=0,zt=mt.length;Ft<zt;Ft++){const bt=mt[Ft],Jt=yt[bt.materialIndex];Jt&&Jt.visible&&m.push(b,_t,Jt,H,Yt.z,bt)}}else yt.visible&&m.push(b,_t,yt,H,Yt.z,null)}}const st=b.children;for(let _t=0,yt=st.length;_t<yt;_t++)ie(st[_t],U,H,W)}function Ie(b,U,H,W){const z=b.opaque,st=b.transmissive,_t=b.transparent;f.setupLightsView(H),nt===!0&&lt.setGlobalState(_.clippingPlanes,H),W&&dt.viewport(C.copy(W)),z.length>0&&We(z,U,H),st.length>0&&We(st,U,H),_t.length>0&&We(_t,U,H),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ai(b,U,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new _i(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?Li:ji,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const st=f.state.transmissionRenderTarget[W.id],_t=W.viewport||C;st.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const yt=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(B),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),gt&&qt.render(H);const mt=_.toneMapping;_.toneMapping=un;const Ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),nt===!0&&lt.setGlobalState(_.clippingPlanes,W),We(b,H,W),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let bt=0,Jt=U.length;bt<Jt;bt++){const ae=U[bt],Se=ae.object,we=ae.geometry,Qt=ae.material,Ht=ae.group;if(Qt.side===Me&&Se.layers.test(W.layers)){const De=Qt.side;Qt.side=Ke,Qt.needsUpdate=!0,rt(Se,H,W,we,Qt,Ht),Qt.side=De,Qt.needsUpdate=!0,zt=!0}}zt===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}_.setRenderTarget(yt),_.setClearColor(B,k),Ft!==void 0&&(W.viewport=Ft),_.toneMapping=mt}function We(b,U,H){const W=U.isScene===!0?U.overrideMaterial:null;for(let z=0,st=b.length;z<st;z++){const _t=b[z],yt=_t.object,mt=_t.geometry,Ft=W===null?_t.material:W,zt=_t.group;yt.layers.test(H.layers)&&rt(yt,U,H,mt,Ft,zt)}}function rt(b,U,H,W,z,st){b.onBeforeRender(_,U,H,W,z,st),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(_,U,H,W,b,st),z.transparent===!0&&z.side===Me&&z.forceSinglePass===!1?(z.side=Ke,z.needsUpdate=!0,_.renderBufferDirect(H,U,W,z,b,st),z.side=Zi,z.needsUpdate=!0,_.renderBufferDirect(H,U,W,z,b,st),z.side=Me):_.renderBufferDirect(H,U,W,z,b,st),b.onAfterRender(_,U,H,W,z,st)}function Re(b,U,H){U.isScene!==!0&&(U=ge);const W=Ct.get(b),z=f.state.lights,st=f.state.shadowsArray,_t=z.state.version,yt=Dt.getParameters(b,z.state,st,U,H),mt=Dt.getProgramCacheKey(yt);let Ft=W.programs;W.environment=b.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(b.isMeshStandardMaterial?G:T).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ft===void 0&&(b.addEventListener("dispose",$),Ft=new Map,W.programs=Ft);let zt=Ft.get(mt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===_t)return ii(b,yt),zt}else yt.uniforms=Dt.getUniforms(b),b.onBeforeCompile(yt,_),zt=Dt.acquireProgram(yt,mt),Ft.set(mt,zt),W.uniforms=yt.uniforms;const bt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=lt.uniform),ii(b,yt),W.needsLights=Rn(b),W.lightsStateVersion=_t,W.needsLights&&(bt.ambientLightColor.value=z.state.ambient,bt.lightProbe.value=z.state.probe,bt.directionalLights.value=z.state.directional,bt.directionalLightShadows.value=z.state.directionalShadow,bt.spotLights.value=z.state.spot,bt.spotLightShadows.value=z.state.spotShadow,bt.rectAreaLights.value=z.state.rectArea,bt.ltc_1.value=z.state.rectAreaLTC1,bt.ltc_2.value=z.state.rectAreaLTC2,bt.pointLights.value=z.state.point,bt.pointLightShadows.value=z.state.pointShadow,bt.hemisphereLights.value=z.state.hemi,bt.directionalShadowMap.value=z.state.directionalShadowMap,bt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,bt.spotShadowMap.value=z.state.spotShadowMap,bt.spotLightMatrix.value=z.state.spotLightMatrix,bt.spotLightMap.value=z.state.spotLightMap,bt.pointShadowMap.value=z.state.pointShadowMap,bt.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function fn(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=No.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function ii(b,U){const H=Ct.get(b);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Ji(b,U,H,W,z){U.isScene!==!0&&(U=ge),P.resetTextureUnits();const st=U.fog,_t=W.isMeshStandardMaterial?U.environment:null,yt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ei,mt=(W.isMeshStandardMaterial?G:T).get(W.envMap||_t),Ft=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,zt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),bt=!!H.morphAttributes.position,Jt=!!H.morphAttributes.normal,ae=!!H.morphAttributes.color;let Se=un;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=_.toneMapping);const we=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qt=we!==void 0?we.length:0,Ht=Ct.get(W),De=f.state.lights;if(nt===!0&&(Tt===!0||b!==M)){const je=b===M&&W.id===S;lt.setState(W,b,je)}let le=!1;W.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==De.state.version||Ht.outputColorSpace!==yt||z.isBatchedMesh&&Ht.batching===!1||!z.isBatchedMesh&&Ht.batching===!0||z.isBatchedMesh&&Ht.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ht.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ht.instancing===!1||!z.isInstancedMesh&&Ht.instancing===!0||z.isSkinnedMesh&&Ht.skinning===!1||!z.isSkinnedMesh&&Ht.skinning===!0||z.isInstancedMesh&&Ht.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ht.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ht.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ht.instancingMorph===!1&&z.morphTexture!==null||Ht.envMap!==mt||W.fog===!0&&Ht.fog!==st||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==lt.numPlanes||Ht.numIntersection!==lt.numIntersection)||Ht.vertexAlphas!==Ft||Ht.vertexTangents!==zt||Ht.morphTargets!==bt||Ht.morphNormals!==Jt||Ht.morphColors!==ae||Ht.toneMapping!==Se||Ht.morphTargetsCount!==Qt)&&(le=!0):(le=!0,Ht.__version=W.version);let ni=Ht.currentProgram;le===!0&&(ni=Re(W,U,z));let Pn=!1,li=!1,Ss=!1;const Le=ni.getUniforms(),pi=Ht.uniforms;if(dt.useProgram(ni.program)&&(Pn=!0,li=!0,Ss=!0),W.id!==S&&(S=W.id,li=!0),Pn||M!==b){dt.buffers.depth.getReversed()?(ot.copy(b.projectionMatrix),Pd(ot),Id(ot),Le.setValue(D,"projectionMatrix",ot)):Le.setValue(D,"projectionMatrix",b.projectionMatrix),Le.setValue(D,"viewMatrix",b.matrixWorldInverse);const si=Le.map.cameraPosition;si!==void 0&&si.setValue(D,Vt.setFromMatrixPosition(b.matrixWorld)),Rt.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Le.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,li=!0,Ss=!0)}if(z.isSkinnedMesh){Le.setOptional(D,z,"bindMatrix"),Le.setOptional(D,z,"bindMatrixInverse");const je=z.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Le.setValue(D,"boneTexture",je.boneTexture,P))}z.isBatchedMesh&&(Le.setOptional(D,z,"batchingTexture"),Le.setValue(D,"batchingTexture",z._matricesTexture,P),Le.setOptional(D,z,"batchingIdTexture"),Le.setValue(D,"batchingIdTexture",z._indirectTexture,P),Le.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Le.setValue(D,"batchingColorTexture",z._colorsTexture,P));const fi=H.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&Kt.update(z,H,ni),(li||Ht.receiveShadow!==z.receiveShadow)&&(Ht.receiveShadow=z.receiveShadow,Le.setValue(D,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(pi.envMap.value=mt,pi.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(pi.envMapIntensity.value=U.environmentIntensity),li&&(Le.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&Mi(pi,Ss),st&&W.fog===!0&&ft.refreshFogUniforms(pi,st),ft.refreshMaterialUniforms(pi,W,V,j,f.state.transmissionRenderTarget[b.id]),No.upload(D,fn(Ht),pi,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(No.upload(D,fn(Ht),pi,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Le.setValue(D,"center",z.center),Le.setValue(D,"modelViewMatrix",z.modelViewMatrix),Le.setValue(D,"normalMatrix",z.normalMatrix),Le.setValue(D,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const je=W.uniformsGroups;for(let si=0,Zo=je.length;si<Zo;si++){const mn=je[si];F.update(mn,ni),F.bind(mn,ni)}}return ni}function Mi(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Rn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,U,H){Ct.get(b.texture).__webglTexture=U,Ct.get(b.depthTexture).__webglTexture=H;const W=Ct.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const H=Ct.get(b);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const Ks=D.createFramebuffer();this.setRenderTarget=function(b,U=0,H=0){A=b,E=U,w=H;let W=!0,z=null,st=!1,_t=!1;if(b){const mt=Ct.get(b);if(mt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)P.setupRenderTarget(b);else if(mt.__hasExternalTextures)P.rebindTextures(b,Ct.get(b.texture).__webglTexture,Ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const bt=b.depthTexture;if(mt.__boundDepthTexture!==bt){if(bt!==null&&Ct.has(bt)&&(b.width!==bt.image.width||b.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(b)}}const Ft=b.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(_t=!0);const zt=Ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?z=zt[U][H]:z=zt[U],st=!0):b.samples>0&&P.useMultisampledRTT(b)===!1?z=Ct.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[H]:z=zt,C.copy(b.viewport),N.copy(b.scissor),O=b.scissorTest}else C.copy(Mt).multiplyScalar(V).floor(),N.copy(Xt).multiplyScalar(V).floor(),O=Bt;if(H!==0&&(z=Ks),dt.bindFramebuffer(D.FRAMEBUFFER,z)&&W&&dt.drawBuffers(b,z),dt.viewport(C),dt.scissor(N),dt.setScissorTest(O),st){const mt=Ct.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,H)}else if(_t){const mt=Ct.get(b.texture),Ft=U;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.__webglTexture,H,Ft)}else if(b!==null&&H!==0){const mt=Ct.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(b,U,H,W,z,st,_t){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(yt=yt[_t]),yt){dt.bindFramebuffer(D.FRAMEBUFFER,yt);try{const mt=b.texture,Ft=mt.format,zt=mt.type;if(!Rt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-W&&H>=0&&H<=b.height-z&&D.readPixels(U,H,W,z,ee.convert(Ft),ee.convert(zt),st)}finally{const mt=A!==null?Ct.get(A).__webglFramebuffer:null;dt.bindFramebuffer(D.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(b,U,H,W,z,st,_t){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(yt=yt[_t]),yt){const mt=b.texture,Ft=mt.format,zt=mt.type;if(!Rt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-W&&H>=0&&H<=b.height-z){dt.bindFramebuffer(D.FRAMEBUFFER,yt);const bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.bufferData(D.PIXEL_PACK_BUFFER,st.byteLength,D.STREAM_READ),D.readPixels(U,H,W,z,ee.convert(Ft),ee.convert(zt),0);const Jt=A!==null?Ct.get(A).__webglFramebuffer:null;dt.bindFramebuffer(D.FRAMEBUFFER,Jt);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Cd(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,st),D.deleteBuffer(bt),D.deleteSync(ae),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,H=0){b.isTexture!==!0&&(jn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-H),z=Math.floor(b.image.width*W),st=Math.floor(b.image.height*W),_t=U!==null?U.x:0,yt=U!==null?U.y:0;P.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,_t,yt,z,st),dt.unbindTexture()};const Ts=D.createFramebuffer(),Cn=D.createFramebuffer();this.copyTextureToTexture=function(b,U,H=null,W=null,z=0,st=null){b.isTexture!==!0&&(jn("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],U=arguments[2],st=arguments[3]||0,H=null),st===null&&(z!==0?(jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=z,z=0):st=0);let _t,yt,mt,Ft,zt,bt,Jt,ae,Se;const we=b.isCompressedTexture?b.mipmaps[st]:b.image;if(H!==null)_t=H.max.x-H.min.x,yt=H.max.y-H.min.y,mt=H.isBox3?H.max.z-H.min.z:1,Ft=H.min.x,zt=H.min.y,bt=H.isBox3?H.min.z:0;else{const fi=Math.pow(2,-z);_t=Math.floor(we.width*fi),yt=Math.floor(we.height*fi),b.isDataArrayTexture?mt=we.depth:b.isData3DTexture?mt=Math.floor(we.depth*fi):mt=1,Ft=0,zt=0,bt=0}W!==null?(Jt=W.x,ae=W.y,Se=W.z):(Jt=0,ae=0,Se=0);const Qt=ee.convert(U.format),Ht=ee.convert(U.type);let De;U.isData3DTexture?(P.setTexture3D(U,0),De=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),De=D.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const le=D.getParameter(D.UNPACK_ROW_LENGTH),ni=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Pn=D.getParameter(D.UNPACK_SKIP_PIXELS),li=D.getParameter(D.UNPACK_SKIP_ROWS),Ss=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,we.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,we.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,bt);const Le=b.isDataArrayTexture||b.isData3DTexture,pi=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const fi=Ct.get(b),je=Ct.get(U),si=Ct.get(fi.__renderTarget),Zo=Ct.get(je.__renderTarget);dt.bindFramebuffer(D.READ_FRAMEBUFFER,si.__webglFramebuffer),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Zo.__webglFramebuffer);for(let mn=0;mn<mt;mn++)Le&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(b).__webglTexture,z,bt+mn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(U).__webglTexture,st,Se+mn)),D.blitFramebuffer(Ft,zt,_t,yt,Jt,ae,_t,yt,D.DEPTH_BUFFER_BIT,D.NEAREST);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||Ct.has(b)){const fi=Ct.get(b),je=Ct.get(U);dt.bindFramebuffer(D.READ_FRAMEBUFFER,Ts),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Cn);for(let si=0;si<mt;si++)Le?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fi.__webglTexture,z,bt+si):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fi.__webglTexture,z),pi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,st,Se+si):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,st),z!==0?D.blitFramebuffer(Ft,zt,_t,yt,Jt,ae,_t,yt,D.COLOR_BUFFER_BIT,D.NEAREST):pi?D.copyTexSubImage3D(De,st,Jt,ae,Se+si,Ft,zt,_t,yt):D.copyTexSubImage2D(De,st,Jt,ae,Ft,zt,_t,yt);dt.bindFramebuffer(D.READ_FRAMEBUFFER,null),dt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pi?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(De,st,Jt,ae,Se,_t,yt,mt,Qt,Ht,we.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(De,st,Jt,ae,Se,_t,yt,mt,Qt,we.data):D.texSubImage3D(De,st,Jt,ae,Se,_t,yt,mt,Qt,Ht,we):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,st,Jt,ae,_t,yt,Qt,Ht,we.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,st,Jt,ae,we.width,we.height,Qt,we.data):D.texSubImage2D(D.TEXTURE_2D,st,Jt,ae,_t,yt,Qt,Ht,we);D.pixelStorei(D.UNPACK_ROW_LENGTH,le),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ni),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pn),D.pixelStorei(D.UNPACK_SKIP_ROWS,li),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ss),st===0&&U.generateMipmaps&&D.generateMipmap(De),dt.unbindTexture()},this.copyTextureToTexture3D=function(b,U,H=null,W=null,z=0){return b.isTexture!==!0&&(jn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,b=arguments[2],U=arguments[3],z=arguments[4]||0),jn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,H,W,z)},this.initRenderTarget=function(b){Ct.get(b).__webglFramebuffer===void 0&&P.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?P.setTextureCube(b,0):b.isData3DTexture?P.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?P.setTexture2DArray(b,0):P.setTexture2D(b,0),dt.unbindTexture()},this.resetState=function(){E=0,w=0,A=null,dt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const bh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ys{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const bg=new qo(-1,1,1,-1,0,1);class Eg extends Ne{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}}const Ag=new Eg;class $a{constructor(t){this._mesh=new L(Ag,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,bg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Eh extends ys{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=cs.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $a(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class gc extends ys{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class Rg extends ys{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Cg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Gt);this._width=i.width,this._height=i.height,e=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Eh(bh),this.copyPass.material.blending=qi,this.clock=new Iu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}gc!==void 0&&(o instanceof gc?i=!0:o instanceof Rg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Pg extends ys{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const Ig={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class fs extends ys{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Gt(t.x,t.y):new Gt(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(s,o,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new _i(s,o,{type:Li});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new _i(s,o,{type:Li});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}const a=Ig;this.highPassUniforms=cs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Gt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=bh;this.copyUniforms=cs.clone(d.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:ve,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new kt,this.fsQuad=new $a(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Gt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=fs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=fs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ce({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Gt(.5,.5)},direction:{value:new Gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}fs.BlurDirectionX=new Gt(1,0);fs.BlurDirectionY=new Gt(0,1);const Lg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Dg extends ys{constructor(){super();const t=Lg;this.uniforms=cs.clone(t.uniforms),this.material=new au({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $a(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ng{listeners=new Map;on(t,e){let i=this.listeners.get(t);return i||(i=new Set,this.listeners.set(t,i)),i.add(e),()=>this.off(t,e)}once(t,e){const i=n=>{this.off(t,i),e(n)};return this.on(t,i)}off(t,e){const i=this.listeners.get(t);i&&(i.delete(e),i.size===0&&this.listeners.delete(t))}emit(t,e){const i=this.listeners.get(t);if(i)for(const n of Array.from(i))n(e)}}class Fg{events=new Ng;_state="MENU";_activeAct="ACT1_TAXI";_teaserTarget;cash=0;rating=5;ratingTag="";ratingOverride="";faresCompleted=0;contractsCompleted=0;weirdness=0;muted=!1;runStartTimeMs=Date.now();score=0;combo=1;comboTimer=0;comboMaxTime=4.6;overdriveRemaining=0;addComboScore(t,e,i="gold"){this.comboTimer=this.comboMaxTime;const n=Math.round(e*this.combo);return this.score+=n,this.events.emit("combo:popup",{label:t,points:n,combo:this.combo,tone:i}),this.combo<5&&this.combo++,n}tickCombo(t){this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=1)),this.overdriveRemaining>0&&(this.overdriveRemaining=Math.max(0,this.overdriveRemaining-t))}getElapsedSeconds(){return Math.max(1,Math.round((Date.now()-this.runStartTimeMs)/1e3))}get state(){return this._state}get activeAct(){return this._activeAct}get teaserTarget(){return this._teaserTarget}setState(t,e){const i=this._state;this._state=t,this._teaserTarget=e,(t==="ACT1_TAXI"||t==="ACT2_HITMAN"||t==="ACT3_UFO"||t==="ACT4_GLITCH")&&(this._activeAct=t),this.events.emit("state:change",{from:i,to:t,teaserTarget:e})}startShift(){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.setState("ACT1_TAXI")}returnToMenu(){this.ratingOverride="",this.ratingTag="",this.setState("MENU")}advanceNextAct(){if(this._activeAct==="ACT1_TAXI"){this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT2_HITMAN"){this.setState("ACT3_UFO");return}if(this._activeAct==="ACT3_UFO"){this.weirdness=999,this.setState("ACT4_GLITCH");return}if(this._activeAct==="ACT4_GLITCH"){this.weirdness=999,this.setState("ENDING");return}this.triggerNextActTeaser()}triggerNextActTeaser(){if(this._activeAct==="ACT1_TAXI"&&this._state==="ACT1_TAXI"){this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT2_HITMAN"&&this._state==="ACT2_HITMAN"){this.setState("ACT3_UFO");return}if(this._activeAct==="ACT3_UFO"&&this._state==="ACT3_UFO"){this.weirdness=999,this.setState("ACT4_GLITCH");return}if(this._activeAct==="ACT4_GLITCH"&&this._state==="ACT4_GLITCH"){this.weirdness=999,this.setState("ENDING");return}const e={MENU:"ACT2_HITMAN",ACT1_TAXI:"ACT2_HITMAN",ACT2_HITMAN:"ACT3_UFO",ACT3_UFO:"ACT4_GLITCH",ACT4_GLITCH:"ENDING",TRANSITION:"ACT4_GLITCH",ENDING:"MENU"}[this._activeAct];if(e==="ENDING"){this.weirdness=999,this.setState("ENDING");return}this.setState("TRANSITION",e)}restartCurrentAct(){if(this._activeAct==="ACT1_TAXI"){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.events.emit("act:restart",{act:"ACT1_TAXI"}),this.setState("ACT1_TAXI");return}if(this._activeAct==="ACT2_HITMAN"){this.contractsCompleted=0,this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT2_HITMAN"}),this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT3_UFO"){this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT3_UFO"}),this.setState("ACT3_UFO");return}if(this._activeAct==="ACT4_GLITCH"){this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT4_GLITCH"}),this.setState("ACT4_GLITCH");return}this.events.emit("act:restart",{act:this._activeAct}),this.setState(this._activeAct)}addCash(t){this.cash=Math.max(0,Math.round(this.cash+t))}adjustRating(t){const e=this.rating;return this.rating=Math.min(5,Math.max(1,Math.round((this.rating+t)*100)/100)),this.rating-e}incrementWeirdness(t=1){this.weirdness=Math.max(0,this.weirdness+t)}setMuted(t){this.muted=t,this.events.emit("audio:mute",{muted:t})}resetAct1Stats(){this.cash=0,this.rating=5,this.ratingTag="",this.ratingOverride="",this.faresCompleted=0,this.contractsCompleted=0,this.weirdness=0,this.score=0,this.combo=1,this.comboTimer=0,this.overdriveRemaining=0}}class Ug{keys=new Set;keyPressHandlers=new Map;mouseButtons=new Set;mouseDeltaX=0;mouseDeltaY=0;lockedElement=null;disposed=!1;onKeyDownBound=t=>this.handleKeyDown(t);onKeyUpBound=t=>this.handleKeyUp(t);onBlurBound=()=>this.handleBlur();onMouseMoveBound=t=>this.handleMouseMove(t);onMouseDownBound=t=>this.mouseButtons.add(t.button);onMouseUpBound=t=>this.mouseButtons.delete(t.button);onPointerLockChangeBound=()=>{this.lockedElement=document.pointerLockElement};constructor(){window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("mousemove",this.onMouseMoveBound),window.addEventListener("mousedown",this.onMouseDownBound),window.addEventListener("mouseup",this.onMouseUpBound),document.addEventListener("pointerlockchange",this.onPointerLockChangeBound)}onKeyPress(t,e){let i=this.keyPressHandlers.get(t);return i||(i=new Set,this.keyPressHandlers.set(t,i)),i.add(e),()=>{const n=this.keyPressHandlers.get(t);n&&(n.delete(e),n.size===0&&this.keyPressHandlers.delete(t))}}isKeyDown(t){return this.keys.has(t)}getDriveInput(){const t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,i=this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0,n=this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0,s=this.keys.has("Space"),o=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");return{throttle:t,brake:e,steer:i-n,handbrake:s,boost:o}}requestPointerLock(t){if(document.pointerLockElement!==t&&typeof t.requestPointerLock=="function")try{const e=t.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitPointerLock(){document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}isPointerLocked(){return this.lockedElement!==null}consumeMouseDelta(){const t=this.mouseDeltaX,e=this.mouseDeltaY;return this.mouseDeltaX=0,this.mouseDeltaY=0,{dx:t,dy:e}}isMouseButtonDown(t){return this.mouseButtons.has(t)}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("mousemove",this.onMouseMoveBound),window.removeEventListener("mousedown",this.onMouseDownBound),window.removeEventListener("mouseup",this.onMouseUpBound),document.removeEventListener("pointerlockchange",this.onPointerLockChangeBound))}handleKeyDown(t){if((t.code==="Space"||t.code==="ArrowUp"||t.code==="ArrowDown"||t.code==="ArrowLeft"||t.code==="ArrowRight")&&t.preventDefault(),this.keys.add(t.code),!t.repeat){const e=this.keyPressHandlers.get(t.code);if(e)for(const i of Array.from(e))i()}}handleKeyUp(t){this.keys.delete(t.code)}handleBlur(){this.keys.clear(),this.mouseButtons.clear(),this.mouseDeltaX=0,this.mouseDeltaY=0}handleMouseMove(t){this.lockedElement&&(this.mouseDeltaX+=t.movementX,this.mouseDeltaY+=t.movementY)}}class Og{ctx=null;masterGain=null;engineOscMain=null;engineOscSub=null;engineFilter=null;engineGain=null;rainGain=null;screechFilter=null;screechTone=null;screechGain=null;muted=!1;lastCollisionMs=0;tensionTimer=0;ufoHumTimer=0;glitchStutterTimer=0;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination),this.setupEngineLayer(),this.setupRainLayer(),this.setupScreechLayer()}this.ctx.state==="suspended"&&this.ctx.resume()}isMuted(){return this.muted}setMuted(t){if(this.muted=t,this.masterGain&&this.ctx){const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(t?0:.72,e,.04)}}toggleMute(){return this.setMuted(!this.muted),this.muted}updateVehicleAudio(t,e,i,n,s=!1){if(!this.ctx||this.ctx.state!=="running")return;const o=this.ctx.currentTime;if(this.engineOscMain&&this.engineOscSub&&this.engineFilter&&this.engineGain){const a=Math.min(1.25,Math.max(0,t/140)),l=a<.34?a/.34:a<.68?(a-.34)/.34:(a-.68)/.32,c=n?52+a*82+l*30+Math.abs(e)*18+(s?38:0):40,d=n?220+a*950+Math.abs(e)*380+(s?650:0):150,h=n?.068+a*.08+Math.abs(e)*.035+(s?.05:0):.025;this.engineOscMain.frequency.setTargetAtTime(c,o,.05),this.engineOscSub.frequency.setTargetAtTime(c*.5,o,.05),this.engineFilter.frequency.setTargetAtTime(d,o,.06),this.engineGain.gain.setTargetAtTime(h,o,.06)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(n?.14:.11,o,.25),this.screechGain&&this.screechFilter&&this.screechTone){const a=n?Math.min(1,Math.max(0,i)):0,l=a>.08?a*.15:0;this.screechGain.gain.setTargetAtTime(l,o,.035),this.screechFilter.frequency.setTargetAtTime(1380+a*480,o,.05),this.screechTone.frequency.setTargetAtTime(890+a*200,o,.05)}}playCollision(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=performance.now();if(e-this.lastCollisionMs<180)return;this.lastCollisionMs=e;const i=this.ctx.currentTime,n=Math.min(1,Math.max(.2,t/22)),s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(118+n*30,i),s.frequency.exponentialRampToValueAtTime(34,i+.22),o.gain.setValueAtTime(.32*n,i),o.gain.exponentialRampToValueAtTime(.001,i+.25),s.connect(o),o.connect(this.masterGain),s.start(i),s.stop(i+.26);const a=.16,l=Math.floor(this.ctx.sampleRate*a),c=this.ctx.createBuffer(1,l,this.ctx.sampleRate),d=c.getChannelData(0);for(let g=0;g<l;g++)d[g]=(Math.random()*2-1)*Math.exp(-g/(l*.28));const h=this.ctx.createBufferSource();h.buffer=c;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=520+n*650;const p=this.ctx.createGain();p.gain.setValueAtTime(.24*n,i),p.gain.exponentialRampToValueAtTime(.001,i+a),h.connect(u),u.connect(p),p.connect(this.masterGain),h.start(i)}playPickup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(329.63,t,.38,.11,"triangle"),this.playTone(493.88,t+.08,.45,.09,"sine"),this.playTone(739.99,t+.16,.55,.06,"sine")}playDropoff(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(392,t,.26,.1,"triangle"),this.playTone(493.88,t+.07,.28,.1,"triangle"),this.playTone(587.33,t+.14,.34,.11,"sine"),this.playTone(783.99,t+.21,.52,.1,"sine")}playTeaserSting(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(55,t),e.frequency.exponentialRampToValueAtTime(41.2,t+1.6);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(95,t+1.7),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.24,t+.08),i.gain.exponentialRampToValueAtTime(.001,t+1.8),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.85),this.playTone(110,t+.02,1.4,.07,"triangle"),this.playTone(155.56,t+.05,1.5,.06,"sine")}playGunshot(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(195,t),e.frequency.exponentialRampToValueAtTime(42,t+.095),i.gain.setValueAtTime(.28,t),i.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.12);const n=.09,s=Math.floor(this.ctx.sampleRate*n),o=this.ctx.createBuffer(1,s,this.ctx.sampleRate),a=o.getChannelData(0);for(let h=0;h<s;h++)a[h]=(Math.random()*2-1)*Math.exp(-h/(s*.2));const l=this.ctx.createBufferSource();l.buffer=o;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1450+Math.random()*280,t),c.Q.value=.85;const d=this.ctx.createGain();d.gain.setValueAtTime(.26,t),d.gain.exponentialRampToValueAtTime(.001,t+n),l.connect(c),c.connect(d),d.connect(this.masterGain),l.start(t)}playEnemyShot(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.08,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(i*.24));const o=this.ctx.createBufferSource();o.buffer=n;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=980,a.Q.value=1.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.14,t),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(a),a.connect(l),l.connect(this.masterGain),o.start(t),this.playTone(130,t,.06,.09,"sine")}playReload(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(620,t,.06,.09,"square"),this.playTone(440,t+.52,.08,.1,"triangle"),this.playTone(780,t+.96,.07,.09,"sawtooth"),this.playTone(960,t+1.01,.06,.07,"square")}playHitMarker(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(2400,t,.036,.085,"triangle")}playPlayerDamage(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(98,t),e.frequency.exponentialRampToValueAtTime(30,t+.18);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=260,i.gain.setValueAtTime(.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.21)}playCashPickup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(880,t,.12,.08,"sine"),this.playTone(1318.5,t+.07,.22,.08,"sine")}updateShootoutTension(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.tensionTimer=0;return}if(this.tensionTimer-=e,this.tensionTimer<=0){this.tensionTimer=.625;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(55,i),n.frequency.exponentialRampToValueAtTime(48,i+.22),s.type="lowpass",s.frequency.value=160,o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.085,i+.025),o.gain.exponentialRampToValueAtTime(.001,i+.28),n.connect(s),s.connect(o),o.connect(this.masterGain),n.start(i),n.stop(i+.3)}}playAlienHorn(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=[55,58.27,82.41];for(const i of e){const n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*.72,t+2.2),s.type="lowpass",s.frequency.setValueAtTime(160,t),s.frequency.exponentialRampToValueAtTime(640,t+.55),s.frequency.exponentialRampToValueAtTime(140,t+2.2),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.11,t+.25),o.gain.exponentialRampToValueAtTime(.001,t+2.35),n.connect(s),s.connect(o),o.connect(this.masterGain),n.start(t),n.stop(t+2.4)}}updateUfoHum(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.ufoHumTimer=0;return}if(this.ufoHumTimer-=e,this.ufoHumTimer<=0){this.ufoHumTimer=.85;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(74,i),n.frequency.linearRampToValueAtTime(92,i+.42),n.frequency.linearRampToValueAtTime(70,i+.84),s.gain.setValueAtTime(.001,i),s.gain.linearRampToValueAtTime(.045,i+.22),s.gain.exponentialRampToValueAtTime(.001,i+.86),n.connect(s),s.connect(this.masterGain),n.start(i),n.stop(i+.88)}}playLaserCharge(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(210,t),e.frequency.exponentialRampToValueAtTime(1180,t+1.15);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(1900,t+1.15),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.075,t+.9),i.gain.exponentialRampToValueAtTime(.001,t+1.2),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.22)}playLaserZap(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(860,t),e.frequency.exponentialRampToValueAtTime(55,t+.35),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.4)}playPortalWhoosh(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.9,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=n;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(220,t),a.frequency.exponentialRampToValueAtTime(1600,t+.42),a.frequency.exponentialRampToValueAtTime(260,t+e),a.Q.value=3.2;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.22,t+.28),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(a),a.connect(l),l.connect(this.masterGain),o.start(t)}playExplosion(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(110,t),e.frequency.exponentialRampToValueAtTime(24,t+1.1),i.gain.setValueAtTime(.38,t),i.gain.exponentialRampToValueAtTime(.001,t+1.2),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.25);const n=1,s=Math.floor(this.ctx.sampleRate*n),o=this.ctx.createBuffer(1,s,this.ctx.sampleRate),a=o.getChannelData(0);for(let h=0;h<s;h++)a[h]=(Math.random()*2-1)*Math.exp(-h/(s*.36));const l=this.ctx.createBufferSource();l.buffer=o;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(980,t),c.frequency.exponentialRampToValueAtTime(120,t+n);const d=this.ctx.createGain();d.gain.setValueAtTime(.3,t),d.gain.exponentialRampToValueAtTime(.001,t+n),l.connect(c),c.connect(d),d.connect(this.masterGain),l.start(t)}playBossSting(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(73.42,t,1.5,.16,"sawtooth"),this.playTone(110,t+.04,1.4,.11,"triangle"),this.playTone(155.56,t+.08,1.5,.1,"sawtooth")}updateGlitchStutter(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.glitchStutterTimer=0;return}if(this.glitchStutterTimer-=e,this.glitchStutterTimer<=0){this.glitchStutterTimer=.28+Math.random()*.24;const i=this.ctx.currentTime,n=[55,110,61.74,82.41,146.83],s=n[Math.floor(Math.random()*n.length)],o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="square",o.frequency.setValueAtTime(s,i),o.frequency.setValueAtTime(s*(Math.random()>.5?1.5:.75),i+.055);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=420,a.gain.setValueAtTime(.032,i),a.gain.exponentialRampToValueAtTime(.001,i+.12),o.connect(l),l.connect(a),a.connect(this.masterGain),o.start(i),o.stop(i+.13)}}playDistortedChime(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(587.33,t,.14,.075,"square"),this.playTone(622.25,t+.03,.18,.065,"sawtooth"),this.playTone(1046.5,t+.07,.12,.045,"square")}playErrorBeep(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(880,t,.07,.08,"square"),this.playTone(440,t+.08,.11,.09,"square")}playBrokenFanfare(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(261.63,t,.18,.1,"sawtooth"),this.playTone(329.63,t+.16,.18,.1,"sawtooth"),this.playTone(392,t+.32,.22,.11,"sawtooth"),this.playTone(523.25,t+.52,.32,.12,"square");const e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(518,t+.82),e.frequency.linearRampToValueAtTime(212,t+1.45),e.frequency.setValueAtTime(311,t+1.48),e.frequency.exponentialRampToValueAtTime(72,t+2),i.gain.setValueAtTime(.11,t+.82),i.gain.exponentialRampToValueAtTime(.001,t+2.05),e.connect(i),i.connect(this.masterGain),e.start(t+.82),e.stop(t+2.08)}playBoostWhoosh(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.55,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let h=0;h<i;h++)s[h]=(Math.random()*2-1)*Math.exp(-h/(i*.5));const o=this.ctx.createBufferSource();o.buffer=n;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(280,t),a.frequency.exponentialRampToValueAtTime(1950,t+.22),a.frequency.exponentialRampToValueAtTime(520,t+e),a.Q.value=1.6;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.28,t+.05),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(a),a.connect(l),l.connect(this.masterGain),o.start(t);const c=this.ctx.createOscillator(),d=this.ctx.createGain();c.type="sawtooth",c.frequency.setValueAtTime(65,t),c.frequency.exponentialRampToValueAtTime(185,t+.28),d.gain.setValueAtTime(.14,t),d.gain.exponentialRampToValueAtTime(.001,t+.35),c.connect(d),d.connect(this.masterGain),c.start(t),c.stop(t+.36)}playPropSmash(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.14,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(i*.22));const o=this.ctx.createBufferSource();o.buffer=n;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(750+Math.random()*420,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.18,t),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(a),a.connect(l),l.connect(this.masterGain),o.start(t),this.playTone(220+Math.random()*90,t,.08,.09,"triangle")}playCarHorn(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(349.23,t,.24,.075,"sawtooth"),this.playTone(440,t,.24,.065,"sawtooth")}playComboUp(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,i=440+Math.min(5,t)*95;this.playTone(i,e,.1,.065,"triangle"),this.playTone(i*1.25,e+.05,.14,.055,"sine")}playPickupPowerup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(523.25,t,.12,.09,"triangle"),this.playTone(659.25,t+.06,.14,.09,"triangle"),this.playTone(1046.5,t+.12,.24,.09,"sine")}playTone(t,e,i,n,s){if(!this.ctx||!this.masterGain)return;const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=s,o.frequency.setValueAtTime(t,e),a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(n,e+.02),a.gain.exponentialRampToValueAtTime(.001,e+i),o.connect(a),a.connect(this.masterGain),o.start(e),o.stop(e+i+.02)}setupEngineLayer(){!this.ctx||!this.masterGain||(this.engineOscMain=this.ctx.createOscillator(),this.engineOscMain.type="sawtooth",this.engineOscMain.frequency.value=46,this.engineOscSub=this.ctx.createOscillator(),this.engineOscSub.type="triangle",this.engineOscSub.frequency.value=23,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=180,this.engineFilter.Q.value=2,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=.02,this.engineOscMain.connect(this.engineFilter),this.engineOscSub.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOscMain.start(),this.engineOscSub.start())}setupRainLayer(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.sampleRate*3,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);let n=0,s=0,o=0,a=0,l=0,c=0,d=0;for(let g=0;g<t;g++){const x=Math.random()*2-1;n=.99886*n+x*.0555179,s=.99332*s+x*.0750759,o=.969*o+x*.153852,a=.8665*a+x*.3104856,l=.55*l+x*.5329522,c=-.7616*c-x*.016898,i[g]=(n+s+o+a+l+c+d+x*.5362)*.09,d=x*.115926}const h=this.ctx.createBufferSource();h.buffer=e,h.loop=!0;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=1150,u.Q.value=.55;const p=this.ctx.createBiquadFilter();p.type="highshelf",p.frequency.value=3200,p.gain.value=3.5,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=.11,h.connect(u),u.connect(p),p.connect(this.rainGain),this.rainGain.connect(this.masterGain),h.start()}setupScreechLayer(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.sampleRate*1.5,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);for(let o=0;o<t;o++)i[o]=Math.random()*2-1;const n=this.ctx.createBufferSource();n.buffer=e,n.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1450,this.screechFilter.Q.value=9,this.screechTone=this.ctx.createOscillator(),this.screechTone.type="triangle",this.screechTone.frequency.value=920;const s=this.ctx.createGain();s.gain.value=.08,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,n.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechTone.connect(s),s.connect(this.screechGain),this.screechGain.connect(this.masterGain),n.start(),this.screechTone.start()}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}function zg(r){let t=r;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class Bg{camera;chaseHeading=0;currentPos=new I(0,8,-14);currentLook=new I(0,1.5,4);currentFov=58;shakeTrauma=0;menuAngle=.45;bobPhase=0;constructor(t){this.camera=t}snapBehind(t,e){this.chaseHeading=e;const i=Math.sin(e),n=Math.cos(e);this.currentPos.set(t.x-i*10.6,t.y+4.9,t.z-n*10.6),this.currentLook.set(t.x+i*6.5,t.y+1.5,t.z+n*6.5),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}addShake(t){this.shakeTrauma=Math.min(1,this.shakeTrauma+t)}updateMenuOrbit(t,e){this.menuAngle+=t*.14;const i=11.2,n=e.x+Math.sin(this.menuAngle)*i,s=e.z+Math.cos(this.menuAngle)*i,o=3.45+Math.sin(this.menuAngle*1.4)*.35,a=1-Math.exp(-3*t);this.currentPos.x+=(n-this.currentPos.x)*a,this.currentPos.y+=(o-this.currentPos.y)*a,this.currentPos.z+=(s-this.currentPos.z)*a,this.currentLook.x+=(e.x-this.currentLook.x)*a,this.currentLook.y+=(e.y+1.25-this.currentLook.y)*a,this.currentLook.z+=(e.z-this.currentLook.z)*a,this.currentFov+=(54-this.currentFov)*a,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}updateChase(t,e,i,n,s=!1){const o=zg(i-this.chaseHeading),a=1-Math.exp((s?-6.2:-5)*t);this.chaseHeading+=o*a;const l=Math.sin(this.chaseHeading),c=Math.cos(this.chaseHeading),d=Math.min(1,Math.abs(n)/38);this.bobPhase+=t*(4.6+d*14+(s?8:0));const h=Math.sin(this.bobPhase)*(.045*d+(s?.03:0)),u=9.6+d*2.4+(s?.9:0),p=4.55+d*.4+h,g=e.x-l*u,x=e.y+p,m=e.z-c*u,f=1-Math.exp(-8.5*t);this.currentPos.x+=(g-this.currentPos.x)*f,this.currentPos.y+=(x-this.currentPos.y)*f,this.currentPos.z+=(m-this.currentPos.z)*f;const y=6.5+d*4.2+(s?2:0),v=e.x+Math.sin(i)*y,_=e.y+1.4,R=e.z+Math.cos(i)*y,E=1-Math.exp(-10.5*t);this.currentLook.x+=(v-this.currentLook.x)*E,this.currentLook.y+=(_-this.currentLook.y)*E,this.currentLook.z+=(R-this.currentLook.z)*E;const w=Math.min(80,56+d*14+(s?10:0)),A=1-Math.exp((s?-8.5:-5)*t);this.currentFov+=(w-this.currentFov)*A,Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let S=0,M=0;if(this.shakeTrauma>.001||s){const C=this.shakeTrauma*this.shakeTrauma*.65+(s?.045:0);S=(Math.random()*2-1)*C,M=(Math.random()*2-1)*C,this.shakeTrauma=Math.max(0,this.shakeTrauma-t*2.8)}this.camera.position.set(this.currentPos.x+S,this.currentPos.y+M,this.currentPos.z),this.camera.lookAt(this.currentLook.x+S*.45,this.currentLook.y+M*.45,this.currentLook.z)}}class Ko extends L{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ye;const i=this,n=e.color!==void 0?new Q(e.color):new Q(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Ko.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,d=new ln,h=new I,u=new I,p=new I,g=new jt,x=new I(0,0,-1),m=new _e,f=new I,y=new I,v=new _e,_=new jt,R=this.camera,E=new _i(s,o,{samples:c,type:Li}),w=new Ce({name:l.name!==void 0?l.name:"unspecified",uniforms:cs.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=E.texture,w.uniforms.color.value=n,w.uniforms.textureMatrix.value=_,this.material=w,this.onBeforeRender=function(A,S,M){if(u.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),f.subVectors(u,p),f.dot(h)>0)return;f.reflect(h).negate(),f.add(u),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),y.subVectors(u,x),y.reflect(h).negate(),y.add(u),R.position.copy(f),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(h),R.lookAt(y),R.far=M.far,R.updateMatrixWorld(),R.projectionMatrix.copy(M.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(R.projectionMatrix),_.multiply(R.matrixWorldInverse),_.multiply(i.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(R.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const C=R.projectionMatrix;v.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],v.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],v.z=-1,v.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(v)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-a,C.elements[14]=m.w,i.visible=!1;const N=A.getRenderTarget(),O=A.xr.enabled,B=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(E),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(S,R),A.xr.enabled=O,A.shadowMap.autoUpdate=B,A.setRenderTarget(N);const k=M.viewport;k!==void 0&&A.state.viewport(k),i.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}}Ko.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Je=32,Pr=[-72,-24,24,72],kg=[-96,-48,0,48,96],rn=104;function Ms(r){let t=r>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Gg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const n=i.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=512;const l=a.getContext("2d");e.fillStyle="#202633",e.fillRect(0,0,512,512),n.fillStyle="#aeaeae",n.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512),l.fillStyle="#f6f6f6",l.fillRect(0,0,512,512);const c=Ms(1949);for(let h=0;h<12e3;h++){const u=c()*512,p=c()*512,g=22+Math.floor(c()*30),x=c()>.88?3:c()>.5?2:1;e.fillStyle=`rgb(${g}, ${g+4}, ${g+12})`,e.fillRect(u,p,x,x);const m=95+Math.floor(c()*68);o.fillStyle=`rgb(${m},${m},${m})`,o.fillRect(u,p,x,x)}for(let h=0;h<14;h++){const u=c()*512,p=c()*512,g=24+c()*64,x=16+c()*44;e.fillStyle=`rgba(14, 17, 24, ${.18+c()*.22})`,e.fillRect(u,p,g,x),n.fillStyle="rgba(92, 92, 92, 0.35)",n.fillRect(u,p,g,x)}for(let h=0;h<8;h++){const u=c()*512;e.fillStyle="rgba(15, 19, 28, 0.16)",e.fillRect(u,0,12+c()*16,512),n.fillStyle="rgba(65, 65, 65, 0.28)",n.fillRect(u,0,12+c()*16,512)}for(let h=0;h<22;h++){let u=c()*512,p=c()*512,g=c()*Math.PI*2;const x=6+Math.floor(c()*9),m=[[u,p]];for(let y=0;y<x;y++){g+=(c()-.5)*.95;const v=9+c()*18;u+=Math.cos(g)*v,p+=Math.sin(g)*v,m.push([u,p])}const f=y=>{y.beginPath(),y.moveTo(m[0][0],m[0][1]);for(let v=1;v<m.length;v++)y.lineTo(m[v][0],m[v][1]);y.stroke()};e.strokeStyle="rgba(68, 80, 102, 0.24)",e.lineWidth=2.6,f(e),e.strokeStyle="rgba(8, 10, 15, 0.72)",e.lineWidth=1.25,f(e),n.strokeStyle="rgba(30, 30, 30, 0.72)",n.lineWidth=2,f(n),o.strokeStyle="rgba(18, 18, 18, 0.92)",o.lineWidth=2.2,f(o)}for(let h=0;h<20;h++){const u=c()*512,p=c()*512,g=34+c()*76,x=26+c()*58,m=(f,y,v,_)=>{const R=f.createRadialGradient(u,p,g*.1,u,p,g);R.addColorStop(0,y),R.addColorStop(.62,v),R.addColorStop(1,_),f.save(),f.translate(u,p),f.scale(1,x/g),f.translate(-u,-p),f.fillStyle=R,f.beginPath(),f.arc(u,p,g,0,Math.PI*2),f.fill(),f.restore()};m(n,"rgba(12,12,12,0.96)","rgba(26,26,26,0.85)","rgba(174,174,174,0)"),m(o,"rgba(128,128,128,0.95)","rgba(128,128,128,0.65)","rgba(128,128,128,0)"),m(e,"rgba(10,13,20,0.48)","rgba(12,16,25,0.28)","rgba(10,13,20,0)"),m(l,"rgba(154,154,154,0.9)","rgba(206,206,206,0.65)","rgba(246,246,246,0)")}const d=(h,u)=>{const p=new oi(h);return u&&(p.colorSpace=ye),p.wrapS=Ze,p.wrapT=Ze,p.repeat.set(7,7),p.anisotropy=8,p};return{albedo:d(t,!0),roughness:d(i,!1),bump:d(s,!1),alpha:d(a,!1)}}function xc(r,t){const n=document.createElement("canvas");n.width=256,n.height=64;const s=n.getContext("2d"),o=Ms(t);s.fillStyle=r,s.fillRect(0,0,256,64);for(let l=0;l<420;l++){const c=o()*256,d=o()*64,h=3+o()*14,u=2+o()*8;s.globalCompositeOperation=o()>.35?"destination-out":"source-atop",s.fillStyle=s.globalCompositeOperation==="destination-out"?`rgba(0,0,0,${.18+o()*.45})`:`rgba(18,22,30,${.25+o()*.35})`,s.fillRect(c,d,h,u)}s.globalCompositeOperation="source-over";const a=new oi(n);return a.colorSpace=ye,a.wrapS=Ze,a.wrapT=Ze,a.anisotropy=4,a}function Hg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const n=i.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d");e.fillStyle="#3d4554",e.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),o.fillStyle="#a0a0a0",o.fillRect(0,0,512,512);const a=Ms(991);for(let d=0;d<6500;d++){const h=a()*512,u=a()*512,p=46+Math.floor(a()*28);e.fillStyle=`rgb(${p}, ${p+5}, ${p+12})`,e.fillRect(h,u,2,2);const g=105+Math.floor(a()*55);n.fillStyle=`rgb(${g},${g},${g})`,n.fillRect(h,u,2,2)}for(let d=0;d<12;d++){const h=a()*512,u=a()*512,p=28+a()*58,g=o.createRadialGradient(h,u,4,h,u,p);g.addColorStop(0,"rgba(32,32,32,0.8)"),g.addColorStop(1,"rgba(160,160,160,0)"),o.fillStyle=g,o.beginPath(),o.arc(h,u,p,0,Math.PI*2),o.fill();const x=e.createRadialGradient(h,u,4,h,u,p);x.addColorStop(0,"rgba(18,22,30,0.28)"),x.addColorStop(1,"rgba(18,22,30,0)"),e.fillStyle=x,e.beginPath(),e.arc(h,u,p,0,Math.PI*2),e.fill()}const l=128;for(let d=0;d<=512;d+=l)e.fillStyle="rgba(14, 17, 24, 0.72)",e.fillRect(d-2,0,4,512),e.fillRect(0,d-2,512,4),e.fillStyle="rgba(128, 144, 172, 0.2)",e.fillRect(d+2,0,2,512),e.fillRect(0,d+2,512,2),n.fillStyle="#202020",n.fillRect(d-2,0,4,512),n.fillRect(0,d-2,512,4);const c=(d,h)=>{const u=new oi(d);return h&&(u.colorSpace=ye),u.wrapS=Ze,u.wrapT=Ze,u.repeat.set(3,3),u.anisotropy=4,u};return{map:c(t,!0),bumpMap:c(i,!1),roughnessMap:c(s,!1)}}function Eo(r,t){const n=Ms(r),s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d"),a=document.createElement("canvas");a.width=512,a.height=512;const l=a.getContext("2d"),c=document.createElement("canvas");c.width=512,c.height=512;const d=c.getContext("2d"),h=document.createElement("canvas");h.width=512,h.height=512;const u=h.getContext("2d"),p=[{base:[64,52,50],brick:[78,60,56],mortar:"#2a2426",trim:"#4e484a"},{base:[56,62,74],brick:[70,77,92],mortar:"#262b35",trim:"#525b6d"},{base:[74,67,58],brick:[88,79,68],mortar:"#332f29",trim:"#665d52"},{base:[52,56,66],brick:[64,70,82],mortar:"#222630",trim:"#474f5e"}],g=p[t%p.length];o.fillStyle=g.mortar,o.fillRect(0,0,512,512),l.fillStyle="#555555",l.fillRect(0,0,512,512),d.fillStyle="#c4c4c4",d.fillRect(0,0,512,512),u.fillStyle="#000000",u.fillRect(0,0,512,512);const x=t%2===0?10:16,m=t%2===0?24:36;for(let C=0;C*x<512;C++){const N=C*x,O=C%2*(m*.5);for(let B=-m;B<512+m;B+=m){const k=Math.floor((n()-.5)*18),X=Math.max(20,Math.min(125,g.brick[0]+k)),j=Math.max(20,Math.min(125,g.brick[1]+k)),V=Math.max(20,Math.min(130,g.brick[2]+k));o.fillStyle=`rgb(${X},${j},${V})`,o.fillRect(B+O+1,N+1,m-2,x-2);const ct=128+Math.floor((n()-.5)*44);l.fillStyle=`rgb(${ct},${ct},${ct})`,l.fillRect(B+O+1,N+1,m-2,x-2)}}for(let C=0;C<42;C++){const N=n()*512,O=4+n()*18,B=o.createLinearGradient(0,0,0,512);B.addColorStop(0,`rgba(14,18,26,${.08+n()*.14})`),B.addColorStop(1,`rgba(14,18,26,${.18+n()*.22})`),o.fillStyle=B,o.fillRect(N,0,O,512),d.fillStyle=`rgba(58,58,58,${.25+n()*.3})`,d.fillRect(N,0,O,512)}const f=t===2?4:5,y=t===0?7:6,v=28,_=26,R=(512-v*2)/f,E=(512-_*2)/y,w=R*.56,A=E*.62;for(let C=0;C<y;C++){const N=_+C*E;o.fillStyle=g.trim,o.fillRect(0,N-8,512,6),o.fillStyle="rgba(0,0,0,0.45)",o.fillRect(0,N-2,512,4),l.fillStyle="#d8d8d8",l.fillRect(0,N-8,512,6);for(let O=0;O<f;O++){const B=v+O*R+(R-w)*.5,k=N+(E-A)*.48;if(o.fillStyle=g.trim,o.fillRect(B-5,k-8,w+10,7),o.fillRect(B-6,k+A+1,w+12,7),l.fillStyle="#eaeaea",l.fillRect(B-5,k-8,w+10,7),l.fillRect(B-6,k+A+1,w+12,7),o.fillStyle="rgba(8, 10, 14, 0.55)",o.fillRect(B-4,k+A+8,w+8,12),o.fillStyle="#181c24",o.fillRect(B-3,k-2,w+6,A+4),l.fillStyle="#1e1e1e",l.fillRect(B,k,w,A),d.fillStyle="#1a1a1a",d.fillRect(B,k,w,A),n()<(t===1?.34:.38)){const V=n();let ct="#f2c78c",ut="#5c3718",Mt="#e0ab66",Xt="#2d1a0a";V>.72?(ct="#d69752",ut="#3b200f",Mt="#bd7b38",Xt="#1e0e06"):V>.56?(ct="#9fc4d4",ut="#2c424f",Mt="#7da9be",Xt="#14232d"):V>.48&&(ct="#bf858d",ut="#3d2026",Mt="#996069",Xt="#1e0f12");const Bt=o.createLinearGradient(B,k,B,k+A);Bt.addColorStop(0,ct),Bt.addColorStop(.55,ut),Bt.addColorStop(1,"#141114"),o.fillStyle=Bt,o.fillRect(B,k,w,A);const q=u.createLinearGradient(B,k,B,k+A);q.addColorStop(0,Mt),q.addColorStop(.58,Xt),q.addColorStop(1,"#000000"),u.globalAlpha=.55+n()*.32,u.fillStyle=q,u.fillRect(B,k,w,A),u.globalAlpha=1;const nt=B+w*(.3+n()*.4),Tt=k+A*.28,ot=u.createRadialGradient(nt,Tt,2,nt,Tt,w*.45);if(ot.addColorStop(0,"rgba(255, 232, 190, 0.52)"),ot.addColorStop(1,"rgba(0, 0, 0, 0)"),u.fillStyle=ot,u.fillRect(B,k,w,A),n()>.35){const Ot=A*(.22+n()*.28);o.fillStyle="rgba(18, 16, 20, 0.65)",o.fillRect(B,k,w,Ot),u.fillStyle="rgba(0, 0, 0, 0.72)",u.fillRect(B,k,w,Ot);for(let Vt=k+3;Vt<k+Ot;Vt+=5)o.fillStyle="rgba(200, 175, 130, 0.14)",o.fillRect(B,Vt,w,1)}else o.fillStyle="rgba(20, 16, 22, 0.7)",o.fillRect(B,k,w*.18,A),o.fillRect(B+w*.82,k,w*.18,A),u.fillStyle="rgba(0, 0, 0, 0.78)",u.fillRect(B,k,w*.18,A),u.fillRect(B+w*.82,k,w*.18,A)}else{const V=o.createLinearGradient(B,k,B+w,k+A);V.addColorStop(0,"#1f2b3f"),V.addColorStop(.45,"#121926"),V.addColorStop(1,"#0d121c"),o.fillStyle=V,o.fillRect(B,k,w,A)}o.fillStyle="#14171f",o.fillRect(B+w*.5-1.5,k,3,A),o.fillRect(B,k+A*.5-1.5,w,3),u.fillStyle="#000000",u.fillRect(B+w*.5-2,k,4,A),u.fillRect(B,k+A*.5-2,w,4),l.fillStyle="#999999",l.fillRect(B+w*.5-1.5,k,3,A),l.fillRect(B,k+A*.5-1.5,w,3)}}const S=o.createLinearGradient(0,512*.72,0,512);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,"rgba(10,12,18,0.45)"),o.fillStyle=S,o.fillRect(0,512*.72,512,512*.28);const M=(C,N)=>{const O=new oi(C);return N&&(O.colorSpace=ye),O.wrapS=Ze,O.wrapT=Ze,O.anisotropy=4,O};return{map:M(s,!0),bumpMap:M(a,!1),roughnessMap:M(c,!1),emissiveMap:M(h,!0)}}function Ir(r){const i=Ms(r),n=document.createElement("canvas");n.width=512,n.height=160;const s=n.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=160;const a=o.getContext("2d");s.fillStyle="#252934",s.fillRect(0,0,512,160);for(let d=0;d<600;d++){const h=30+Math.floor(i()*18);s.fillStyle=`rgba(${h},${h+2},${h+8},0.45)`,s.fillRect(i()*512,i()*160,6,4)}a.fillStyle="#000000",a.fillRect(0,0,512,160),s.fillStyle="#181b22",s.fillRect(0,130,512,30),s.fillStyle="#363c4b",s.fillRect(0,0,512,16);for(let d=0;d<4;d++){const h=16+d*124,u=104,p=98,g=26;if(i()>.35){const m=i()>.25,f=s.createLinearGradient(h,g,h,g+p);f.addColorStop(0,m?"#9b7345":"#4a687a"),f.addColorStop(.55,m?"#3b2616":"#1e2f3b"),f.addColorStop(1,"#121014"),s.fillStyle=f,s.fillRect(h,g,u,p);const y=a.createLinearGradient(h,g,h,g+p);y.addColorStop(0,m?"#7a542d":"#355060"),y.addColorStop(.65,m?"#26160a":"#101d26"),y.addColorStop(1,"#000000"),a.globalAlpha=.55+i()*.2,a.fillStyle=y,a.fillRect(h,g,u,p),a.globalAlpha=1;const v=a.createRadialGradient(h+u*.5,g+18,2,h+u*.5,g+28,u*.45);v.addColorStop(0,m?"rgba(235, 190, 120, 0.42)":"rgba(155, 200, 225, 0.32)"),v.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=v,a.fillRect(h,g,u,p),s.fillStyle="rgba(10, 12, 16, 0.65)",s.fillRect(h,g+p-18,u,18),a.fillStyle="rgba(0, 0, 0, 0.72)",a.fillRect(h,g+p-18,u,18)}else s.fillStyle="#121722",s.fillRect(h,g,u,p);s.strokeStyle="#12151c",s.lineWidth=5,s.strokeRect(h,g,u,p),s.fillStyle="#12151c",s.fillRect(h+u*.5-1.5,g,3,p),s.fillRect(h,g+26,u,3),a.fillStyle="#000000",a.fillRect(h+u*.5-2,g,4,p),a.fillRect(h,g+26,u,4)}const l=new oi(n);l.colorSpace=ye;const c=new oi(o);return c.colorSpace=ye,{map:l,emissiveMap:c}}function Lr(r,t){const e=document.createElement("canvas");e.width=256,e.height=64;const i=e.getContext("2d"),n=24;for(let a=0;a<256;a+=n)i.fillStyle=a/n%2===0?r:t,i.fillRect(a,0,n,64);const s=i.createLinearGradient(0,0,0,64);s.addColorStop(0,"rgba(0,0,0,0.35)"),s.addColorStop(1,"rgba(0,0,0,0.12)"),i.fillStyle=s,i.fillRect(0,0,256,64);const o=new oi(e);return o.colorSpace=ye,o}function Dr(r,t,e=!1){const i=document.createElement("canvas");i.width=e?160:512,i.height=e?512:160;const n=i.getContext("2d");n.fillStyle="#0c0f17",n.fillRect(0,0,i.width,i.height),n.strokeStyle="rgba(255,255,255,0.04)",n.lineWidth=2;for(let o=0;o<i.height;o+=16)n.beginPath(),n.moveTo(0,o),n.lineTo(i.width,o),n.stroke();if(n.strokeStyle=t,n.lineWidth=6,n.shadowColor=t,n.shadowBlur=16,n.strokeRect(12,12,i.width-24,i.height-24),n.lineWidth=2,n.strokeStyle="rgba(255,255,255,0.6)",n.shadowBlur=0,n.strokeRect(12,12,i.width-24,i.height-24),n.textAlign="center",n.textBaseline="middle",e){const o=r.replace(/\s+/g,"").slice(0,8).split(""),a=(i.height-64)/Math.max(1,o.length);n.font='bold 48px "Georgia", "Times New Roman", serif',o.forEach((l,c)=>{const d=32+a*(c+.5);n.shadowColor=t,n.shadowBlur=14,n.fillStyle=t,n.fillText(l,i.width/2,d),n.shadowBlur=0,n.fillStyle="#ffffff",n.globalAlpha=.72,n.fillText(l,i.width/2,d),n.globalAlpha=1})}else n.font='bold 60px "Georgia", "Times New Roman", serif',n.shadowColor=t,n.shadowBlur=16,n.fillStyle=t,n.fillText(r,i.width/2,i.height/2+2),n.shadowBlur=0,n.fillStyle="#ffffff",n.globalAlpha=.72,n.fillText(r,i.width/2,i.height/2+2),n.globalAlpha=1;const s=new oi(i);return s.colorSpace=ye,s.anisotropy=4,s}const Ao=[{text:"HOTEL NOIR",color:"#ff4fa3"},{text:"BLUE MOON",color:"#4de3ff"},{text:"JAZZ LOUNGE",color:"#ffbe4a"},{text:"PAWN 24H",color:"#ff4d5a"},{text:"MIDNIGHT",color:"#6ae8ff"},{text:"VELVET CLUB",color:"#ff52a2"},{text:"COCKTAILS",color:"#ffbf52"},{text:"THEATER",color:"#70f0ff"},{text:"MOTEL",color:"#ff5666"},{text:"CASINO",color:"#ffd166"},{text:"GARAGE",color:"#ff9e44"}],vc=["Blue Moon Jazz Club","Grand Noir Hotel","5th & Mercer","Midnight Diner","St. Jude Pawn","Velvet Lounge","Pier 9 Overpass","Black Cat Motel","Clocktower Plaza","Red Lantern Bar","Union Arcade","Gilded Casino","Harbor Street","Mercer Loans","Rainy 4th Ave","Old Theater Row"];function Vg(){const r=new It,t=[],e=[],i=[],n=[],s=[],o=Ms(5050),a=new Ko(new Fe(240,240),{clipBias:.003,textureWidth:512,textureHeight:512,color:2502722});a.rotation.x=-Math.PI/2,a.position.y=0,r.add(a);const l=new L(new Pi(118,220,32),new at({color:922400,roughness:.92}));l.rotation.x=-Math.PI/2,l.position.y=-.01,r.add(l);const{albedo:c,roughness:d,bump:h,alpha:u}=Gg(),p=new ri({map:c,roughnessMap:d,bumpMap:h,bumpScale:.055,alphaMap:u,transparent:!0,depthWrite:!0,roughness:1,metalness:.14,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.25}),g=new L(new Fe(240,240),p);g.rotation.x=-Math.PI/2,g.position.y=.014,g.receiveShadow=!0,r.add(g);const x=xc("#b5903d",311),m=xc("#8d97aa",419),f=new at({map:x,roughness:.56,metalness:.08,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),y=new at({map:m,roughness:.58,metalness:.06,transparent:!0,opacity:.54,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),v=new Fe(Je,.18),_=new Fe(.18,Je),R=new Fe(.76,2.7),E=new Fe(2.7,.76);for(const $ of kg)for(const pt of Pr){const ht=new L(v,f);ht.rotation.x=-Math.PI/2,ht.position.set(pt,.024,$-.22),r.add(ht);const et=new L(v,f);et.rotation.x=-Math.PI/2,et.position.set(pt,.024,$+.22),r.add(et);const Nt=new L(_,f);Nt.rotation.x=-Math.PI/2,Nt.position.set($-.22,.024,pt),r.add(Nt);const Zt=new L(_,f);Zt.rotation.x=-Math.PI/2,Zt.position.set($+.22,.024,pt),r.add(Zt);for(let $t=-3;$t<=3;$t++){const me=new L(E,y);me.rotation.x=-Math.PI/2,me.position.set($+$t*1.9,.026,pt-Je*.5-1.7),r.add(me);const re=new L(E,y);re.rotation.x=-Math.PI/2,re.position.set($+$t*1.9,.026,pt+Je*.5+1.7),r.add(re);const ie=new L(R,y);ie.rotation.x=-Math.PI/2,ie.position.set(pt-Je*.5-1.7,.026,$+$t*1.9),r.add(ie);const Ie=new L(R,y);Ie.rotation.x=-Math.PI/2,Ie.position.set(pt+Je*.5+1.7,.026,$+$t*1.9),r.add(Ie)}}const w=Hg(),A=new at({map:w.map,bumpMap:w.bumpMap,bumpScale:.04,roughnessMap:w.roughnessMap,roughness:.9,metalness:.12,envMapIntensity:1.05}),S=new at({color:6055546,bumpMap:w.bumpMap,bumpScale:.05,roughness:.48,metalness:.18,envMapIntensity:1.15}),M=new at({color:3882829,roughness:.68,metalness:.15,envMapIntensity:.9}),C=new at({color:1909036,roughness:.85,metalness:.12}),N=new at({color:1580068,roughness:.42,metalness:.78}),O=new at({color:4928806,roughness:.82,metalness:.05}),B=new at({color:1448484,roughness:.45,metalness:.72}),X=[Eo(101,0),Eo(202,1),Eo(303,2),Eo(404,3)].map($=>new at({map:$.map,bumpMap:$.bumpMap,bumpScale:.08,roughnessMap:$.roughnessMap,emissive:new Q(16777215),emissiveMap:$.emissiveMap,emissiveIntensity:1.05,roughness:.95,metalness:.16,envMapIntensity:1.05})),j=[Ir(601),Ir(602),Ir(603)].map($=>new at({map:$.map,emissive:new Q(16777215),emissiveMap:$.emissiveMap,emissiveIntensity:.62,roughness:.42,metalness:.25})),V=[new at({map:Lr("#5e1d26","#28151a"),roughness:.82}),new at({map:Lr("#1b3c3c","#122424"),roughness:.82}),new at({map:Lr("#222d4a","#161c2e"),roughness:.82})],ct=new at({color:16766856,emissive:new Q(16758860),emissiveIntensity:2.5,roughness:.15}),ut=new Ce({uniforms:{uColor:{value:new Q(16763243)},uOpacity:{value:.048}},vertexShader:`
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
    `,transparent:!0,blending:ve,depthWrite:!1,side:Me}),Mt=new Lt(.11,.18,7.2,7),Xt=new it(.14,.14,2.35),Bt=new Lt(.14,.42,.24,10),q=new Oe(.22,10,10),nt=new pn(3.4,7,22,1,!0),Tt=new kt({color:16726843}),ot=new Oe(.22,6,6),Ot=Ao.map($=>{const pt=Dr($.text,$.color,!1);return new at({map:pt,emissive:new Q(16777215),emissiveMap:pt,emissiveIntensity:1.75,roughness:.22})}),Vt=Ao.map($=>{const pt=Dr($.text,$.color,!0);return new at({map:pt,emissive:new Q(16777215),emissiveMap:pt,emissiveIntensity:1.8,roughness:.22})}),Yt=($,pt,ht,et)=>{const Nt=new It;Nt.position.set($,.3,pt);const Zt=new L(Mt,N);Zt.position.y=3.6,Zt.castShadow=!0,Nt.add(Zt);const $t=new L(new Lt(.24,.32,.7,8),N);$t.position.y=.35,Nt.add($t);const me=new L(Xt,N);me.position.set(ht*1.05,7.1,et*1.05),Math.abs(ht)>Math.abs(et)&&(me.rotation.y=Math.PI/2),Nt.add(me);const re=ht*2.15,ie=et*2.15,Ie=new L(Bt,N);Ie.position.set(re,7.02,ie),Nt.add(Ie);const ai=new L(q,ct);ai.position.set(re,6.84,ie),Nt.add(ai);const We=new L(nt,ut);We.position.set(re,3.1,ie),Nt.add(We),r.add(Nt),e.push({x:$+re,y:6.5,z:pt+ie})},ge=($,pt,ht,et)=>{const Nt=new It;Nt.position.set($,0,pt),Nt.rotation.y=ht;const Zt=Math.min(4,Math.floor((et-6)/4.2));for(let $t=0;$t<Zt;$t++){const me=5.4+$t*4.2,re=new L(new it(3.4,.1,1.05),N);re.position.set(0,me,.52),Nt.add(re);const ie=new L(new it(3.4,.08,.06),N);ie.position.set(0,me+.9,1),Nt.add(ie);for(const Ie of[-1.6,-.5,.5,1.6]){const ai=new L(new it(.06,.92,.06),N);ai.position.set(Ie,me+.45,1),Nt.add(ai)}if($t<Zt-1){const Ie=new L(new it(.12,4.4,.1),N);Ie.position.set($t%2===0?.25:-.25,me+2.1,.72),Ie.rotation.z=$t%2===0?.46:-.46,Nt.add(Ie)}}r.add(Nt)},gt=($,pt,ht)=>{const et=new It;et.position.set($,pt,ht);for(const[$t,me]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){const re=new L(new it(.14,2.2,.14),N);re.position.set($t,1.1,me),et.add(re)}const Nt=new L(new Lt(1.35,1.35,2.5,12),O);Nt.position.y=3.45,et.add(Nt);const Zt=new L(new pn(1.55,1.15,12),N);Zt.position.y=5.25,et.add(Zt),r.add(et)},Wt=[],D=[],Pe=[],Ut=[],Rt=[],dt=[],te=new jt,Ct=new $i,P=new I,T=new I(1,1,1),G=($,pt,ht,et,Nt=0,Zt=1)=>{P.set(pt,ht,et),Ct.setFromAxisAngle(de.DEFAULT_UP,Nt),T.set(Zt,Zt,Zt),te.compose(P,Ct,T),$.push(te.clone())},J=new it(Je,.3,Je),tt=new it(Je+.36,.34,.42),K=new it(.42,.34,Je+.36);let Dt=0;const ft=[];for(let $=0;$<4;$++)for(let pt=0;pt<4;pt++){const ht=Pr[$],et=Pr[pt],Nt=new L(J,A);Nt.position.set(ht,.15,et),Nt.receiveShadow=!0,r.add(Nt);const Zt=new L(tt,S);Zt.position.set(ht,.17,et-Je*.5),Zt.receiveShadow=!0,r.add(Zt);const $t=new L(tt,S);$t.position.set(ht,.17,et+Je*.5),$t.receiveShadow=!0,r.add($t);const me=new L(K,S);me.position.set(ht-Je*.5,.17,et),me.receiveShadow=!0,r.add(me);const re=new L(K,S);re.position.set(ht+Je*.5,.17,et),re.receiveShadow=!0,r.add(re);const ie=Je*.5-1.05;Yt(ht-ie,et-ie,-1,0),Yt(ht+ie,et+ie,1,0),G(Wt,ht+ie,.3,et-ie+1.8),G(D,ht-ie+.5,.3,et+ie-1.2),G(D,ht+ie-.6,.3,et+ie-.6),G(Ut,ht-ie+.6,.3,et-3.6,Math.PI/2),G(Rt,ht+6.5,.3,et-ie+.8,0),G(dt,ht-8.2,.3,et+ie-1.1,.2),G(dt,ht-7.3,.3,et+ie-1.1,-.15);for(const[rt,Re]of[[ht-ie+.4,et-ie+.4],[ht+ie-.4,et-ie+.4],[ht-ie+.4,et+ie-.4],[ht+ie-.4,et+ie-.4]])G(Pe,rt,.3,Re);if(($+pt)%3===0){const rt=new It;rt.position.set(ht-ie+.9,.3,et+6.2);const Re=new L(new it(1.75,.12,4.2),N);Re.position.y=2.45,rt.add(Re);for(const Ji of[-1.85,1.85]){const Mi=new L(new it(.1,2.45,.1),N);Mi.position.set(.75,1.22,Ji),rt.add(Mi)}const fn=new L(new it(.08,2.2,3.9),new at({color:3886950,transparent:!0,opacity:.42,roughness:.1,metalness:.8}));fn.position.set(.75,1.2,0),rt.add(fn);const ii=new L(new it(.12,1.5,1.05),new at({color:16768678,emissive:new Q(16758872),emissiveIntensity:1.15,roughness:.25}));ii.position.set(.72,1.25,-1.25),rt.add(ii),r.add(rt)}const Ie=12.8,ai=Math.floor(o()*3),We=[];if(ai===0){const rt=Ie-.6,Re=rt-.6;We.push({x:ht-rt*.5-.3,z:et-rt*.5-.3,w:Re,d:Re},{x:ht+rt*.5+.3,z:et-rt*.5-.3,w:Re,d:Re},{x:ht-rt*.5-.3,z:et+rt*.5+.3,w:Re,d:Re},{x:ht+rt*.5+.3,z:et+rt*.5+.3,w:Re,d:Re})}else ai===1?We.push({x:ht-5.8,z:et,w:12.2,d:24.4},{x:ht+6.8,z:et-6.3,w:10.6,d:11.4},{x:ht+6.8,z:et+6.3,w:10.6,d:11.4}):We.push({x:ht,z:et-6.6,w:24.4,d:11.4},{x:ht,z:et+6.6,w:24.4,d:11.4});for(const rt of We){const Re=16+o()*26,fn=Math.floor(o()*X.length),ii=X[fn],Ji=j[Math.floor(o()*j.length)],Mi=3.8,Rn=new L(new it(rt.w,Mi,rt.d),[Ji,Ji,C,C,Ji,Ji]);Rn.position.set(rt.x,.3+Mi*.5,rt.z),Rn.castShadow=!0,Rn.receiveShadow=!0,r.add(Rn);const Ks=new L(new it(rt.w+.65,.42,rt.d+.65),M);Ks.position.set(rt.x,.3+Mi+.08,rt.z),r.add(Ks);const Ts=Re-Mi,Cn=new L(new it(rt.w-.12,Ts,rt.d-.12),[ii,ii,C,C,ii,ii]);if(Cn.position.set(rt.x,.3+Mi+Ts*.5,rt.z),Cn.castShadow=!0,Cn.receiveShadow=!0,r.add(Cn),Re>20){const mt=new L(new it(rt.w+.45,.34,rt.d+.45),M);mt.position.set(rt.x,.3+Mi+Ts*.52,rt.z),r.add(mt)}const b=new L(new it(rt.w+.95,.68,rt.d+.95),M);b.position.set(rt.x,.3+Re+.1,rt.z),r.add(b);const U=new L(new it(rt.w+.5,.95,rt.d+.5),C);U.position.set(rt.x,.3+Re+.72,rt.z),r.add(U);let H=.3+Re+.7;if(Re>27){const mt=rt.w*.66,Ft=rt.d*.66,zt=4.2+o()*3.8,bt=new L(new it(mt,zt,Ft),[ii,ii,C,C,ii,ii]);bt.position.set(rt.x,H+zt*.5,rt.z),bt.castShadow=!0,r.add(bt);const Jt=new L(new it(mt+.65,.52,Ft+.65),M);Jt.position.set(rt.x,H+zt,rt.z),r.add(Jt),H+=zt+.25}if(o()>.58)gt(rt.x+(o()-.5)*2.4,H,rt.z+(o()-.5)*2.4);else if(o()>.25){const mt=Math.min(rt.w*.3,3.4),Ft=Math.min(rt.d*.3,3.4),zt=1.6+o()*1.8,bt=new L(new it(mt,zt,Ft),M);bt.position.set(rt.x+(o()-.5)*(rt.w*.28),H+zt*.5,rt.z+(o()-.5)*(rt.d*.28)),r.add(bt)}if(Re>28&&o()>.35){const mt=new L(new Lt(.06,.14,6.2,6),N);mt.position.set(rt.x,H+3.1,rt.z),r.add(mt);const Ft=new L(ot,Tt);Ft.position.set(rt.x,H+6.25,rt.z),r.add(Ft),i.push(Ft)}t.push({minX:rt.x-rt.w*.5,maxX:rt.x+rt.w*.5,minZ:rt.z-rt.d*.5,maxZ:rt.z+rt.d*.5,height:Re+.3});const W=Math.abs(rt.x-rt.w*.5-(ht-Ie)),z=Math.abs(rt.x+rt.w*.5-(ht+Ie)),st=Math.abs(rt.z-rt.d*.5-(et-Ie)),_t=Math.abs(rt.z+rt.d*.5-(et+Ie));let yt=null;if(_t<1?yt="S":st<1?yt="N":z<1?yt="E":W<1&&(yt="W"),yt){const mt=V[Math.floor(o()*V.length)];let Ft=rt.x,zt=rt.z,bt=0,Jt=0,ae=0;if(yt==="S"?(zt=rt.z+rt.d*.5,bt=0,ae=1):yt==="N"?(zt=rt.z-rt.d*.5,bt=Math.PI,ae=-1):yt==="E"?(Ft=rt.x+rt.w*.5,bt=Math.PI/2,Jt=1):(Ft=rt.x-rt.w*.5,bt=-Math.PI/2,Jt=-1),o()>.3){const Se=new L(new it(Math.min(rt.w,rt.d)*.52,.14,1.55),mt);Se.position.set(Ft+Jt*.65,3.25,zt+ae*.65),Se.rotation.y=bt,Se.rotation.x=.28,r.add(Se)}if(o()>.58&&ge(Ft,zt,bt,Re),o()>.38){const Se=Ao[Dt%Ao.length],we=Ot[Dt%Ot.length];Dt++;const Qt=new It,Ht=4.4+o()*2.1,De=new L(new it(5.6,1.84,.36),B),le=new L(new Fe(5.3,1.56),we);le.position.z=.19,Qt.add(De,le),Qt.position.set(Ft+Jt*.28,Ht,zt+ae*.28),Qt.rotation.y=bt,r.add(Qt),ft.push({sign:le,outX:Jt,outZ:ae,distSq:Qt.position.x*Qt.position.x+Qt.position.z*Qt.position.z,colorHex:Se.color})}if(o()>.68){const Se=Vt[Dt%Vt.length].clone();Dt++;const we=new It,Qt=new L(new it(.28,5.2,1.55),B),Ht=new L(new Fe(1.42,4.9),Se);Ht.position.x=.15,Ht.rotation.y=Math.PI/2;const De=new L(new Fe(1.42,4.9),Se);De.position.x=-.15,De.rotation.y=-Math.PI/2;const le=new L(new it(.1,.1,1),N);le.position.set(0,1.6,-1.1);const ni=new L(new it(.1,.1,1),N);ni.position.set(0,-1.6,-1.1),we.add(Qt,Ht,De,le,ni),we.position.set(Ft+Jt*1.4,8.2+o()*3,zt+ae*1.4),we.rotation.y=bt,r.add(we),n.length<3&&n.push({material:Se,baseIntensity:1.85,seed:o()*100})}}}}const Et=[{text:"BLUE MOON",color:"#4de3ff"},{text:"HOTEL NOIR",color:"#ff4fa3"},{text:"JAZZ LOUNGE",color:"#ffbe4a"},{text:"PAWN 24H",color:"#ff4d5a"}];ft.sort(($,pt)=>$.distSq-pt.distSq);for(let $=0;$<Math.min(4,ft.length);$++){const pt=ft[$],ht=Et[$],et=Dr(ht.text,ht.color,!1),Nt=new at({map:et,emissive:new Q(16777215),emissiveMap:et,emissiveIntensity:1.9,roughness:.2});pt.sign.material=Nt;const Zt=pt.sign.getWorldPosition(new I),$t=new yi(new Q(ht.color),12.5,19,1.9);$t.position.set(Zt.x+pt.outX*1.6,Zt.y-.6,Zt.z+pt.outZ*1.6),r.add($t)}const se=($,pt,ht,et=!1)=>{if(ht.length===0)return;const Nt=new uh($,pt,ht.length);Nt.castShadow=et,Nt.receiveShadow=!0,ht.forEach((Zt,$t)=>Nt.setMatrixAt($t,Zt)),Nt.instanceMatrix.needsUpdate=!0,r.add(Nt)};se(new Lt(.22,.26,.85,8),new at({color:6037793,roughness:.52,metalness:.48}),Wt,!0),se(new Lt(.32,.28,.92,10),new at({color:3884110,roughness:.46,metalness:.72}),D,!0),se(new Lt(.14,.16,.9,8),N,Pe),se(new it(.55,1.05,.48),new at({color:2508899,roughness:.48,metalness:.35}),Ut,!0),se(new it(1.9,.52,.62),O,Rt,!0),se(new it(.75,.72,.75),new at({color:6046252,roughness:.84,metalness:.05}),dt,!0);const lt=($,pt,ht)=>{const et=new It;et.position.set($,.3,pt),et.rotation.y=ht;const Nt=new L(new Lt(.1,.14,5.4,7),N);Nt.position.y=2.7,et.add(Nt);const Zt=new L(new it(.12,.12,2.8),N);Zt.position.set(0,5.2,1.4),et.add(Zt);const $t=new L(new it(.42,1.05,.38),N);$t.position.set(0,4.9,2.65),et.add($t);const me=[16723512,16758832,2678896],re=Math.floor(o()*3);me.forEach((ie,Ie)=>{const ai=Ie===re,We=new L(new hs(.11,10),new kt({color:ai?ie:1711652}));We.position.set(.22,5.22-Ie*.32,2.65),We.rotation.y=Math.PI/2,et.add(We)}),r.add(et)};for(const $ of[-48,0,48])for(const pt of[-48,0,48])lt($+8.6,pt+8.6,Math.PI*.5),lt($-8.6,pt-8.6,-Math.PI*.5);const At=[1844534,3021346,2238256,1977382],qt=[{x:-6.2,z:-20,heading:0},{x:6.2,z:-32,heading:Math.PI},{x:-28,z:-6.2,heading:Math.PI*.5},{x:22,z:6.2,heading:-Math.PI*.5},{x:6.2,z:68,heading:0},{x:-41.8,z:22,heading:Math.PI}],Kt=new Lt(.36,.36,.26,12),Pt=new at({color:1316636,roughness:.85}),ue=new kt({color:12722736}),ee=new kt({color:14464108});for(let $=0;$<qt.length;$++){const pt=qt[$],ht=new It,et=new ri({color:At[$%At.length],roughness:.32,metalness:.45,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.35}),Nt=new L(new it(1.9,.72,4.35),et);Nt.position.y=.68,Nt.castShadow=!0,Nt.receiveShadow=!0,ht.add(Nt);const Zt=new L(new it(1.62,.58,2.1),et);Zt.position.set(0,1.3,-.18),Zt.castShadow=!0,ht.add(Zt);for(const[$t,me]of[[-.92,1.35],[.92,1.35],[-.92,-1.35],[.92,-1.35]]){const re=new L(Kt,Pt);re.rotation.z=Math.PI/2,re.position.set($t,.36,me),ht.add(re)}for(const $t of[-.65,.65]){const me=new L(new it(.24,.1,.05),ue);me.position.set($t,.74,-2.18),ht.add(me);const re=new L(new hs(.11,8),ee);re.position.set($t,.74,2.19),ht.add(re)}ht.position.set(pt.x,0,pt.z),ht.rotation.y=pt.heading,r.add(ht)}s.push({x:3.4,z:10},{x:-4.2,z:-12},{x:18,z:2.5},{x:-20,z:-2.2},{x:3,z:36},{x:44.5,z:26},{x:-44.2,z:-18},{x:26,z:-44.5},{x:-16,z:45.2},{x:52,z:54});const fe=18,F=rn*2+fe*2,vt=new at({color:2501949,roughness:.72,metalness:.1});for(const[$,pt,ht,et]of[[0,-113,F,fe],[0,rn+fe*.5,F,fe],[-113,0,fe,F],[rn+fe*.5,0,fe,F]]){const Nt=new L(new it(ht,.35,et),vt);Nt.position.set($,.175,pt),r.add(Nt)}const Y=new at({color:1450035,roughness:.85,metalness:.15});for(let $=0;$<44;$++){const pt=$%4,ht=-118+$*21%236,et=16+o()*18,Nt=14+o()*14,Zt=28+o()*52;let $t=0,me=0;pt===0?($t=ht,me=-(rn+20+o()*10)):pt===1?($t=ht,me=rn+20+o()*10):pt===2?($t=-(rn+20+o()*10),me=ht):($t=rn+20+o()*10,me=ht);const re=new L(new it(et,Zt,Nt),Y);re.position.set($t,Zt*.5,me),r.add(re)}const Z=rn-.2;t.push({minX:-140,maxX:140,minZ:-140,maxZ:-Z,height:12,isBoundary:!0},{minX:-140,maxX:140,minZ:Z,maxZ:140,height:12,isBoundary:!0},{minX:-140,maxX:-Z,minZ:-140,maxZ:140,height:12,isBoundary:!0},{minX:Z,maxX:140,minZ:-140,maxZ:140,height:12,isBoundary:!0});const St=[{x:-3.8,z:24,sx:-9.8,sz:24,heading:0},{x:3.8,z:-24,sx:9.8,sz:-24,heading:Math.PI},{x:24,z:-3.8,sx:24,sz:-9.8,heading:Math.PI*.5},{x:-24,z:3.8,sx:-24,sz:9.8,heading:-Math.PI*.5},{x:44.2,z:24,sx:38.2,sz:24,heading:0},{x:-44.2,z:-24,sx:-38.2,sz:-24,heading:Math.PI},{x:24,z:44.2,sx:24,sz:38.2,heading:Math.PI*.5},{x:-24,z:-44.2,sx:-24,sz:-38.2,heading:-Math.PI*.5},{x:51.8,z:-24,sx:57.8,sz:-24,heading:Math.PI},{x:-51.8,z:24,sx:-57.8,sz:24,heading:0},{x:72,z:-44.2,sx:72,sz:-38.2,heading:Math.PI*.5},{x:-72,z:44.2,sx:-72,sz:38.2,heading:-Math.PI*.5},{x:44.2,z:72,sx:38.2,sz:72,heading:0},{x:-44.2,z:-72,sx:-38.2,sz:-72,heading:Math.PI},{x:72,z:51.8,sx:72,sz:57.8,heading:Math.PI*.5},{x:-72,z:-51.8,sx:-72,sz:-57.8,heading:-Math.PI*.5}].map(($,pt)=>({x:$.x,z:$.z,heading:$.heading,sidewalkX:$.sx,sidewalkZ:$.sz,label:vc[pt%vc.length]}));return{group:r,aabbs:t,pickupSpots:St,streetlights:e,blinkingLights:i,flickeringNeons:n,manholePositions:s,boundsLimit:Z}}class Wg{group=new It;propsGroup=new It;trafficGroup=new It;pickupGroup=new It;navChevron=new It;navMat;props=[];traffic=[];pickups=[];gameState;audio;cameraRig;particles;hud;repairGeo=new Ki(.45,0);repairMat=new at({color:3735436,emissive:new Q(1497450),emissiveIntensity:1.8});ammoMat=new at({color:16765514,emissive:new Q(16752410),emissiveIntensity:1.8});overMat=new at({color:3532543,emissive:new Q(51455),emissiveIntensity:2});constructor(t,e,i,n,s){this.gameState=t,this.audio=e,this.cameraRig=i,this.particles=n,this.hud=s,this.group.add(this.propsGroup,this.trafficGroup,this.pickupGroup),this.navMat=new kt({color:5104639,transparent:!0,opacity:.9});const o=new L(new it(.28,.14,.85),this.navMat),a=new L(new pn(.42,.72,4),this.navMat);a.rotation.x=Math.PI/2,a.position.z=.65,this.navChevron.add(o,a),this.navChevron.visible=!1,this.group.add(this.navChevron),this.populateBreakableProps(),this.populateTrafficCars()}populateBreakableProps(){const t=new pn(.28,.72,8),e=new at({color:16739106,emissive:new Q(4856320),emissiveIntensity:.4,roughness:.45}),i=new Lt(.32,.28,.88,8),n=new at({color:4871522,roughness:.42,metalness:.72}),s=new it(.76,.72,.76),o=new at({color:7556912,roughness:.8}),a=new it(.6,1.15,.36),l=new at({color:2282478,emissive:new Q(959942),emissiveIntensity:1.2,roughness:.25}),c=(h,u,p)=>{const g=p==="cone"?t:p==="can"?i:p==="crate"?s:a,x=p==="cone"?e:p==="can"?n:p==="crate"?o:l,m=p==="cone"?.36:p==="can"?.44:p==="crate"?.36:.58,f=new L(g,x);f.position.set(h,m,u),f.castShadow=!0,this.propsGroup.add(f),this.props.push({mesh:f,homeX:h,homeY:m,homeZ:u,x:h,y:m,z:u,vx:0,vy:0,vz:0,rx:0,rz:0,smashed:!1,radius:.55,respawnTimer:0})},d=[[-6.8,12,"cone"],[-6.8,14,"cone"],[-6.8,16,"cone"],[6.8,12,"cone"],[6.8,14,"cone"],[7.4,17,"can"],[-7.4,-10,"can"],[-7.4,-12,"crate"],[7.4,-10,"sign"],[12,6.8,"cone"],[14,6.8,"cone"],[17,7.3,"crate"],[-12,-6.8,"cone"],[-14,-6.8,"can"],[-17,-7.3,"sign"],[7.4,32,"can"],[-7.4,34,"crate"],[7.4,36,"cone"],[34,7.2,"sign"],[36,7.2,"cone"],[-34,-7.2,"crate"],[40.6,14,"cone"],[40.6,16,"can"],[-40.6,-14,"cone"],[14,40.6,"can"],[16,40.6,"sign"],[-14,-40.6,"crate"],[55.2,16,"cone"],[55.2,18,"crate"],[-55.2,-16,"can"],[16,-40.6,"cone"],[18,-40.6,"sign"],[-16,40.6,"crate"],[6.8,-36,"cone"],[-6.8,-38,"can"],[7.2,-40,"crate"],[38,-7.2,"cone"],[40,-7.2,"can"],[-38,7.2,"sign"],[-40,7.2,"crate"],[54,-7.2,"cone"],[56,-7.2,"can"],[-54,7.2,"cone"],[-56,7.2,"crate"],[40.6,-16,"sign"],[-40.6,16,"can"],[7.2,56,"cone"],[-7.2,56,"crate"],[7.2,-56,"sign"],[-7.2,-56,"cone"]];for(const[h,u,p]of d)c(h,u,p)}populateTrafficCars(){const t=[9119285,2774128,3894866,7035710,4996974,8142630],e=new it(1.9,.72,4.15),i=new it(1.6,.56,2),n=new Lt(.35,.35,.25,10),s=new at({color:1382172,roughness:.85}),o=new kt({color:16773314}),a=new kt({color:16723512});[{axis:"Z",dir:1,lane:-3.6,pos:-52,speed:12.5},{axis:"Z",dir:-1,lane:3.6,pos:64,speed:11.8},{axis:"X",dir:1,lane:3.6,pos:-60,speed:12.2},{axis:"X",dir:-1,lane:-3.6,pos:66,speed:13},{axis:"Z",dir:1,lane:44.4,pos:-40,speed:11.2},{axis:"Z",dir:-1,lane:-44.4,pos:48,speed:12},{axis:"X",dir:1,lane:-44.4,pos:-36,speed:11.5},{axis:"X",dir:-1,lane:44.4,pos:52,speed:12.8}].forEach((c,d)=>{const h=new It,u=new at({color:t[d%t.length],roughness:.36,metalness:.42}),p=new L(e,u);p.position.y=.68,p.castShadow=!0,h.add(p);const g=new L(i,u);g.position.set(0,1.28,-.15),g.castShadow=!0,h.add(g);for(const[f,y]of[[-.92,1.25],[.92,1.25],[-.92,-1.25],[.92,-1.25]]){const v=new L(n,s);v.rotation.z=Math.PI/2,v.position.set(f,.35,y),h.add(v)}for(const f of[-.65,.65]){const y=new L(new hs(.13,8),o);y.position.set(f,.72,2.09),h.add(y);const v=new L(new it(.24,.1,.05),a);v.position.set(f,.72,-2.08),h.add(v)}const x=c.axis==="Z"?c.lane:c.pos,m=c.axis==="X"?c.lane:c.pos;h.position.set(x,0,m),h.rotation.y=c.axis==="Z"?c.dir===1?0:Math.PI:c.dir===1?Math.PI/2:-Math.PI/2,this.trafficGroup.add(h),this.traffic.push({group:h,axis:c.axis,dir:c.dir,laneCoord:c.lane,pos:c.pos,baseSpeed:c.speed,speed:c.speed,x,z:m,vx:0,vy:0,vz:0,spinY:0,wrecked:!1,exploded:!1,nearMissCooldown:0,hornCooldown:0,respawnTimer:0})})}reset(){for(const t of this.props)t.smashed=!1,t.respawnTimer=0,t.x=t.homeX,t.y=t.homeY,t.z=t.homeZ,t.vx=0,t.vy=0,t.vz=0,t.mesh.position.set(t.homeX,t.homeY,t.homeZ),t.mesh.rotation.set(0,0,0),t.mesh.visible=!0;for(const t of this.traffic)this.resetTrafficCar(t);this.pickupGroup.clear(),this.pickups.length=0,this.navChevron.visible=!1}resetTrafficCar(t){t.wrecked=!1,t.exploded=!1,t.respawnTimer=0,t.speed=t.baseSpeed,t.pos=t.dir===1?-90:90,t.x=t.axis==="Z"?t.laneCoord:t.pos,t.z=t.axis==="X"?t.laneCoord:t.pos,t.vx=0,t.vy=0,t.vz=0,t.spinY=0,t.group.position.set(t.x,0,t.z),t.group.rotation.set(0,t.axis==="Z"?t.dir===1?0:Math.PI:t.dir===1?Math.PI/2:-Math.PI/2,0),t.group.visible=!0}spawnPickup(t,e,i){const n=i??(Math.random()<.35?"REPAIR":Math.random()<.65?"AMMO":"OVERDRIVE"),s=n==="REPAIR"?this.repairMat:n==="AMMO"?this.ammoMat:this.overMat,o=new L(this.repairGeo,s);o.position.set(t,.72,e),this.pickupGroup.add(o),this.pickups.push({mesh:o,kind:n,x:t,z:e,age:0,collected:!1})}hitPropByRay(t,e,i,n,s,o,a){for(const l of this.props){if(l.smashed)continue;const c=t-l.x,d=e-l.y,h=i-l.z,u=c*n+d*s+h*o,p=c*c+d*d+h*h-(l.radius+.35)*(l.radius+.35),g=u*u-p;if(g<0)continue;const x=-u-Math.sqrt(g);if(x>=0&&x<a)return this.launchProp(l,n*16,7.5,o*16),!0}return!1}launchProp(t,e,i,n){t.smashed=!0,t.respawnTimer=18,t.vx=e+(Math.random()-.5)*4,t.vy=i+Math.random()*4,t.vz=n+(Math.random()-.5)*4,t.rx=(Math.random()-.5)*14,t.rz=(Math.random()-.5)*14,this.particles.emitCollisionSparks(t.x,t.y,t.z,0,1),this.audio.playPropSmash();const s=this.gameState.combo;this.gameState.addComboScore("SMASH",100,"cyan"),s>=2&&this.audio.playComboUp(this.gameState.combo),Math.random()<.22&&this.spawnPickup(t.x,t.z)}updateNavChevron(t,e,i,n,s,o){if(this.navChevron.visible=o,!o)return;this.navMat.color.setHex(n);const a=e-t.x,l=i-t.z;if(Math.hypot(a,l)<6.5){this.navChevron.visible=!1;return}this.navChevron.position.set(t.x,3.55+Math.sin(s*4.5)*.28,t.z),this.navChevron.rotation.y=Math.atan2(a,l)}updateDriving(t,e,i,n){const s=e.root.position.x,o=e.root.position.z,a=e.getSpeedMs();this.updateProps(t,s,o,e.vx,e.vz,a>2.5);for(const l of this.traffic){if(l.nearMissCooldown>0&&(l.nearMissCooldown-=t),l.hornCooldown>0&&(l.hornCooldown-=t),l.wrecked){l.respawnTimer-=t,l.vy-=18*t,l.x+=l.vx*t,l.z+=l.vz*t,l.group.position.set(l.x,Math.max(0,l.group.position.y+l.vy*t),l.z),l.group.rotation.y+=l.spinY*t,l.vx*=Math.exp(-1.5*t),l.vz*=Math.exp(-1.5*t),l.respawnTimer<=0&&this.resetTrafficCar(l);continue}const c=s-l.x,d=o-l.z,h=Math.hypot(c,d);if((l.axis==="Z"?(o-l.z)*l.dir>0&&Math.abs(s-l.x)<3.2&&h<13:(s-l.x)*l.dir>0&&Math.abs(o-l.z)<3.2&&h<13)?(l.speed=Math.max(0,l.speed-22*t),l.hornCooldown<=0&&h<10&&(l.hornCooldown=2.8,this.audio.playCarHorn())):l.speed=Math.min(l.baseSpeed,l.speed+10*t),l.pos+=l.dir*l.speed*t,l.pos>96&&(l.pos=-96),l.pos<-96&&(l.pos=96),l.x=l.axis==="Z"?l.laneCoord:l.pos,l.z=l.axis==="X"?l.laneCoord:l.pos,l.group.position.set(l.x,0,l.z),h<2.95){l.wrecked=!0,l.respawnTimer=11;const p=h>.01?-c/h:1,g=h>.01?-d/h:0,x=i||a>24;l.vx=p*(x?28:14)+e.vx*.45,l.vz=g*(x?28:14)+e.vz*.45,l.vy=x?9.5:3.2,l.spinY=(Math.random()>.5?1:-1)*(x?9.5:4.5),this.cameraRig.addShake(x?.62:.35),this.particles.emitCollisionSparks((s+l.x)*.5,.8,(o+l.z)*.5,p,g),x?(l.exploded=!0,this.audio.playExplosion(),this.particles.emitPlasmaBurst(l.x,1,l.z,1,.55,.14,24),this.gameState.addComboScore("WRECKED",350,"crimson"),this.gameState.addCash(40),this.spawnPickup(l.x,l.z)):(this.audio.playCollision(a),this.gameState.addComboScore("SIDE-SWIPE",150,"gold"))}else h<5&&a>18&&l.nearMissCooldown<=0&&(l.nearMissCooldown=3.2,this.gameState.addComboScore("NEAR MISS",200,"cyan"),this.audio.playComboUp(this.gameState.combo))}this.updatePickups(t,s,o,3.2,l=>{l==="OVERDRIVE"?(e.boostCharge=1,this.hud.showToast("NITRO REFILLED!","info")):l==="REPAIR"&&(this.gameState.adjustRating(.4),this.hud.flashRating("boost"),this.hud.showToast("REPAIR +0.4 ★","gold")),n?.(l)})}updateOnFoot(t,e,i,n){this.updateProps(t,e,i,0,0,!1),this.updatePickups(t,e,i,2.2,n)}updateProps(t,e,i,n,s,o){for(const a of this.props){if(!a.smashed){o&&Math.hypot(e-a.x,i-a.z)<2.1&&this.launchProp(a,n*1.35,6.2,s*1.35);continue}if(a.respawnTimer-=t,a.respawnTimer<=0){a.smashed=!1,a.x=a.homeX,a.y=a.homeY,a.z=a.homeZ,a.mesh.position.set(a.x,a.y,a.z),a.mesh.rotation.set(0,0,0);continue}a.vy-=19*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<.25&&(a.y=.25,a.vy=-a.vy*.35,a.vx*=.72,a.vz*=.72,a.rx*=.72,a.rz*=.72),a.mesh.position.set(a.x,a.y,a.z),a.mesh.rotation.x+=a.rx*t,a.mesh.rotation.z+=a.rz*t}}updatePickups(t,e,i,n,s){for(const o of this.pickups)o.collected||(o.age+=t,o.mesh.position.y=.72+Math.sin(o.age*4.2)*.16,o.mesh.rotation.y+=t*2.6,Math.hypot(e-o.x,i-o.z)<n&&(o.collected=!0,o.mesh.visible=!1,this.audio.playPickupPowerup(),s(o.kind)))}}class Xg{mesh;material;constructor(){const t=new Oe(225,32,20);this.material=new Ce({uniforms:{uTime:{value:0},uMoonDir:{value:new I(.45,.56,-.35).normalize()},uAlienMix:{value:0},uLightning:{value:0},uSlopMix:{value:0}},vertexShader:`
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
      `,side:Ke,depthWrite:!1,fog:!1}),this.mesh=new L(t,this.material),this.mesh.frustumCulled=!1}setAlienAtmosphere(t,e){this.material.uniforms.uAlienMix.value=t,this.material.uniforms.uLightning.value=e}setSlopMix(t){this.material.uniforms.uSlopMix.value=t}update(t,e){this.material.uniforms.uTime.value=t,this.mesh.position.copy(e)}}function qg(r){const t=new rh;t.background=new Q(725538);const e=new Ce({vertexShader:`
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
    `,side:Ke}),i=new L(new Oe(20,16,12),e);t.add(i);const n=(a,l,c,d,h,u,p)=>{const g=new kt({color:new Q(u).multiplyScalar(p),side:Me}),x=new L(new Fe(d,h),g);x.position.set(a,l,c),x.lookAt(0,0,0),t.add(x)};n(5,11,-4,9,9,10076159,1.85),n(-7,9,6,8,6,6063574,1.05),n(10,2.5,4,4.5,1.8,16758860,2.8),n(-10,2.5,-5,4.5,1.8,16755261,2.6),n(3,2.8,-11,5,1.6,16763506,2.3),n(-4,2.2,10,4.2,1.6,16752184,2.1),n(9,1.6,-7,3.8,1.3,4577023,2.1),n(-9,1.8,7,3.6,1.3,16731290,1.8),n(0,1.5,11,4,1,6475775,1.5);for(let a=0;a<8;a++){const l=a/8*Math.PI*2+.25;n(Math.cos(l)*12,4.5+a%2*1.8,Math.sin(l)*12,2.2,2.8,a%3===0?9224928:16763778,1.15)}const s=new Ea(r);s.compileEquirectangularShader();const o=s.fromScene(t,.045);return t.traverse(a=>{a instanceof L&&(a.geometry.dispose(),Array.isArray(a.material)?a.material.forEach(l=>l.dispose()):a.material.dispose())}),s.dispose(),o.texture}function Yg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);i.addColorStop(0,"rgba(215, 228, 245, 0.55)"),i.addColorStop(.4,"rgba(182, 200, 224, 0.30)"),i.addColorStop(.75,"rgba(140, 160, 190, 0.08)"),i.addColorStop(1,"rgba(140, 160, 190, 0.0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const n=new oi(t);return n.colorSpace=ye,n}class Kg{group=new It;puffs=[];constructor(t){const e=Yg(),i=new Lt(.62,.62,.03,14),n=new at({color:1974827,roughness:.45,metalness:.78}),s=new Pi(.56,.66,16),o=new at({color:3883602,roughness:.55,metalness:.65,side:Me});for(const a of t){const l=new L(i,n);l.position.set(a.x,.025,a.z),this.group.add(l);const c=new L(s,o);c.rotation.x=-Math.PI/2,c.position.set(a.x,.036,a.z),this.group.add(c);const d=4;for(let h=0;h<d;h++){const u=new Ga({map:e,color:13162734,transparent:!0,opacity:0,depthWrite:!1}),p=new ch(u),g=3.2+Math.random()*1.6,x={sprite:p,mat:u,originX:a.x,originZ:a.z,age:h/d*g,maxAge:g,riseSpeed:.95+Math.random()*.45,driftX:.32+Math.random()*.25,driftZ:.14+(Math.random()-.5)*.2,baseScale:1.1+Math.random()*.45};this.group.add(p),this.puffs.push(x)}}}update(t){for(const e of this.puffs){e.age+=t,e.age>=e.maxAge&&(e.age-=e.maxAge);const i=e.age/e.maxAge;e.sprite.position.set(e.originX+e.driftX*e.age+Math.sin(i*5+e.originX)*.22,.18+e.riseSpeed*e.age,e.originZ+e.driftZ*e.age+Math.cos(i*4.2+e.originZ)*.18);const n=e.baseScale*(.75+i*2.4);e.sprite.scale.set(n,n,1);const s=Math.min(1,i/.14),o=1-Math.pow(i,1.25);e.mat.opacity=s*o*.48}}}class Zg{group=new It;streakMaterial;splashMaterial;constructor(t=2800,e=190){const i=new Ne,n=6,s=t*n,o=new Float32Array(s*3),a=new Float32Array(s*3),l=new Float32Array(s*2),c=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];for(let x=0;x<t;x++){const m=Math.random(),f=Math.random(),y=Math.random();for(let v=0;v<n;v++){const _=x*n+v;a[_*3]=m,a[_*3+1]=f,a[_*3+2]=y,l[_*2]=c[v][0],l[_*2+1]=c[v][1]}}i.setAttribute("position",new ze(o,3)),i.setAttribute("aSeed",new ze(a,3)),i.setAttribute("uv",new ze(l,2)),this.streakMaterial=new Ce({uniforms:{uTime:{value:0},uCameraPos:{value:new I},uBoxSize:{value:new I(62,26,62)},uWind:{value:new I(.7,0,.32)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,side:Me,blending:ve});const d=new L(i,this.streakMaterial);d.frustumCulled=!1,this.group.add(d);const h=new Fe(1,1);h.rotateX(-Math.PI/2);const u=new Ru;u.index=h.index,u.attributes.position=h.attributes.position,u.attributes.uv=h.attributes.uv;const p=new Float32Array(e*3);for(let x=0;x<e;x++)p[x*3]=Math.random(),p[x*3+1]=Math.random(),p[x*3+2]=Math.random();u.setAttribute("aSeed",new zo(p,3)),u.instanceCount=e,this.splashMaterial=new Ce({uniforms:{uTime:{value:0},uCenter:{value:new I},uArea:{value:38}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:ve});const g=new L(u,this.splashMaterial);g.frustumCulled=!1,this.group.add(g),h.dispose()}update(t,e){this.streakMaterial.uniforms.uTime.value=t,this.streakMaterial.uniforms.uCameraPos.value.copy(e),this.splashMaterial.uniforms.uTime.value=t,this.splashMaterial.uniforms.uCenter.value.copy(e)}}function jg(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);i.addColorStop(0,"rgba(255, 255, 255, 0.95)"),i.addColorStop(.35,"rgba(215, 226, 245, 0.55)"),i.addColorStop(1,"rgba(215, 226, 245, 0.0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const n=new oi(t);return n.colorSpace=ye,n}class $g{points;maxParticles;slots=[];positions;colors;cursor=0;constructor(t=280){this.maxParticles=t,this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3);for(let n=0;n<t;n++)this.slots.push({active:!1,life:0,maxLife:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,baseR:1,baseG:1,baseB:1,drag:1.5,gravity:0}),this.positions[n*3+1]=-999;const e=new Ne;e.setAttribute("position",new ze(this.positions,3)),e.setAttribute("color",new ze(this.colors,3));const i=new Xa({size:1.55,map:jg(),vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,blending:ve,sizeAttenuation:!0});this.points=new fh(e,i),this.points.frustumCulled=!1}emitDriftSmoke(t,e,i,n,s,o){const a=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,a.active=!0,a.life=0,a.maxLife=.45+Math.random()*.4,a.x=t+(Math.random()-.5)*.25,a.y=e+.1,a.z=i+(Math.random()-.5)*.25,a.vx=n*.25+(Math.random()-.5)*2.2,a.vy=.9+Math.random()*1.4,a.vz=s*.25+(Math.random()-.5)*2.2,a.drag=2.6,a.gravity=-.3;const l=.35+o*.35;a.baseR=l*.88,a.baseG=l*.94,a.baseB=l*1.15}emitCollisionSparks(t,e,i,n,s){for(let a=0;a<12;a++){const l=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.life=0,l.maxLife=.2+Math.random()*.25,l.x=t,l.y=e+.55,l.z=i,l.vx=n*(3+Math.random()*6)+(Math.random()-.5)*5,l.vy=2+Math.random()*5,l.vz=s*(3+Math.random()*6)+(Math.random()-.5)*5,l.drag=1.2,l.gravity=12,l.baseR=1,l.baseG=.72+Math.random()*.2,l.baseB=.28}}emitBloodBurst(t,e,i,n,s){for(let a=0;a<10;a++){const l=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.life=0,l.maxLife=.26+Math.random()*.22,l.x=t+(Math.random()-.5)*.16,l.y=e+(Math.random()-.5)*.18,l.z=i+(Math.random()-.5)*.16,l.vx=n*(2+Math.random()*4.5)+(Math.random()-.5)*3.8,l.vy=1.2+Math.random()*3.5,l.vz=s*(2+Math.random()*4.5)+(Math.random()-.5)*3.8,l.drag=2,l.gravity=9.5,l.baseR=.92+Math.random()*.08,l.baseG=.08+Math.random()*.06,l.baseB=.12}}emitPlasmaBurst(t,e,i,n,s,o,a=16){for(let l=0;l<a;l++){const c=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles;const d=Math.random()*Math.PI*2,h=2.5+Math.random()*9.5;c.active=!0,c.life=0,c.maxLife=.35+Math.random()*.45,c.x=t+(Math.random()-.5)*.35,c.y=e+(Math.random()-.5)*.35,c.z=i+(Math.random()-.5)*.35,c.vx=Math.cos(d)*h,c.vy=1.5+Math.random()*8.5,c.vz=Math.sin(d)*h,c.drag=1.4,c.gravity=5.5,c.baseR=n,c.baseG=s,c.baseB=o}}emitExhaustFlame(t,e,i,n,s){const o=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,o.active=!0,o.life=0,o.maxLife=.16+Math.random()*.12,o.x=t+(Math.random()-.5)*.18,o.y=e+(Math.random()-.5)*.12,o.z=i+(Math.random()-.5)*.18,o.vx=-n*.35+(Math.random()-.5)*1.4,o.vy=.25+Math.random()*.8,o.vz=-s*.35+(Math.random()-.5)*1.4,o.drag=3.5,o.gravity=-.8;const a=Math.random()>.45;o.baseR=a?.25:1,o.baseG=a?.92:.65,o.baseB=a?1:.18}emitShellSpark(t,e,i,n,s){const o=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,o.active=!0,o.life=0,o.maxLife=.22+Math.random()*.16,o.x=t,o.y=e,o.z=i,o.vx=n*(2.6+Math.random()*1.8)+(Math.random()-.5)*.8,o.vy=2+Math.random()*1.6,o.vz=s*(2.6+Math.random()*1.8)+(Math.random()-.5)*.8,o.drag=.8,o.gravity=13,o.baseR=1,o.baseG=.82,o.baseB=.24}update(t){const e=this.points.geometry.getAttribute("position"),i=this.points.geometry.getAttribute("color");for(let n=0;n<this.maxParticles;n++){const s=this.slots[n];if(!s.active)continue;if(s.life+=t,s.life>=s.maxLife){s.active=!1,this.positions[n*3+1]=-999,this.colors[n*3]=0,this.colors[n*3+1]=0,this.colors[n*3+2]=0;continue}const o=Math.exp(-s.drag*t);s.vx*=o,s.vz*=o,s.vy-=s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;const a=1-s.life/s.maxLife,l=n*3;this.positions[l]=s.x,this.positions[l+1]=s.y,this.positions[l+2]=s.z,this.colors[l]=s.baseR*a,this.colors[l+1]=s.baseG*a,this.colors[l+2]=s.baseB*a}e.needsUpdate=!0,i.needsUpdate=!0}clear(){for(let t=0;t<this.maxParticles;t++)this.slots[t].active=!1,this.positions[t*3+1]=-999,this.colors[t*3]=0,this.colors[t*3+1]=0,this.colors[t*3+2]=0;this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("color").needsUpdate=!0}}function _c(r,t){if(t===td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Ta||t===Yc){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const i=e.count-2,n=[];if(t===Ta)for(let o=1;o<=i;o++)n.push(e.getX(0)),n.push(e.getX(o)),n.push(e.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(n.push(e.getX(o)),n.push(e.getX(o+1)),n.push(e.getX(o+2))):(n.push(e.getX(o+2)),n.push(e.getX(o+1)),n.push(e.getX(o)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class Jg extends vs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new nx(e)}),this.register(function(e){return new sx(e)}),this.register(function(e){return new px(e)}),this.register(function(e){return new fx(e)}),this.register(function(e){return new mx(e)}),this.register(function(e){return new rx(e)}),this.register(function(e){return new ax(e)}),this.register(function(e){return new lx(e)}),this.register(function(e){return new cx(e)}),this.register(function(e){return new ix(e)}),this.register(function(e){return new hx(e)}),this.register(function(e){return new ox(e)}),this.register(function(e){return new ux(e)}),this.register(function(e){return new dx(e)}),this.register(function(e){return new tx(e)}),this.register(function(e){return new gx(e)}),this.register(function(e){return new xx(e)})}load(t,e,i,n){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=ks.extractUrlBase(t);o=ks.resolveURL(c,this.path)}else o=ks.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){n?n(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new vh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(d){e(d),s.manager.itemEnd(t)},a)}catch(d){a(d)}},i,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,n){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Ah){try{o[he.KHR_BINARY_GLTF]=new vx(t)}catch(h){n&&n(h);return}s=JSON.parse(o[he.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ix(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){const h=s.extensionsUsed[d],u=s.extensionsRequired||[];switch(h){case he.KHR_MATERIALS_UNLIT:o[h]=new ex;break;case he.KHR_DRACO_MESH_COMPRESSION:o[h]=new _x(s,this.dracoLoader);break;case he.KHR_TEXTURE_TRANSFORM:o[h]=new yx;break;case he.KHR_MESH_QUANTIZATION:o[h]=new Mx;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,n)}parseAsync(t,e){const i=this;return new Promise(function(n,s){i.parse(t,e,n,s)})}}function Qg(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const he={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tx{constructor(t){this.parser=t,this.name=he.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let i=0,n=e.length;i<n;i++){const s=e[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,i="light:"+t;let n=e.cache.get(i);if(n)return n;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const d=new Q(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],ei);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ba(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yi(d),c.distance=h;break;case"spot":c=new _h(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),n=Promise.resolve(c),e.cache.add(i,n),n}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,i=this.parser,s=i.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(e.cache,a,l)})}}class ex{constructor(){this.name=he.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(t,e,i){const n=[];t.color=new Q(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],ei),t.opacity=o[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(t,"map",s.baseColorTexture,ye))}return Promise.all(n)}}class ix{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class nx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Gt(a,a)}return Promise.all(s)}}class sx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_DISPERSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class ox{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class rx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_SHEEN}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Q(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=n.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],ei)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ye)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class ax{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class lx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_VOLUME}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Q().setRGB(a[0],a[1],a[2],ei),Promise.all(s)}}class cx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_IOR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class hx{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_SPECULAR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Q().setRGB(a[0],a[1],a[2],ei),o.specularColorTexture!==void 0&&s.push(i.assignTexture(e,"specularColorMap",o.specularColorTexture,ye)),Promise.all(s)}}class dx{constructor(t){this.parser=t,this.name=he.EXT_MATERIALS_BUMP}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class ux{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class px{constructor(t){this.parser=t,this.name=he.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,i=e.json,n=i.textures[t];if(!n.extensions||!n.extensions[this.name])return null;const s=n.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class fx{constructor(t){this.parser=t,this.name=he.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,s=n.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=n.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,o.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class mx{constructor(t){this.parser=t,this.name=he.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,s=n.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=n.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,o.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class gx{constructor(t){this.name=he.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=n.byteOffset||0,c=n.byteLength||0,d=n.count,h=n.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,h,u,n.mode,n.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(d*h);return o.decodeGltfBuffer(new Uint8Array(p),d,h,u,n.mode,n.filter),p})})}else return null}}class xx{constructor(t){this.name=he.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=e.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==gi.TRIANGLES&&c.mode!==gi.TRIANGLE_STRIP&&c.mode!==gi.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=i.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],u=c[0].count,p=[];for(const g of h){const x=new jt,m=new I,f=new $i,y=new I(1,1,1),v=new uh(g.geometry,g.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,f,y));for(const _ in l)if(_==="_COLOR_0"){const R=l[_];v.instanceColor=new zo(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);de.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}}const Ah="glTF",Fs=12,yc={JSON:1313821514,BIN:5130562};class vx{constructor(t){this.name=he.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Fs),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ah)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-Fs,s=new DataView(t,Fs);let o=0;for(;o<n;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===yc.JSON){const c=new Uint8Array(t,Fs+o,a);this.content=i.decode(c)}else if(l===yc.BIN){const c=Fs+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class _x{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=he.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const i=this.json,n=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const d in o){const h=Ra[d]||d.toLowerCase();a[h]=o[d]}for(const d in t.attributes){const h=Ra[d]||d.toLowerCase();if(o[d]!==void 0){const u=i.accessors[t.attributes[d]],p=es[u.componentType];c[h]=p.name,l[h]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(d){return new Promise(function(h,u){n.decodeDracoFile(d,function(p){for(const g in p.attributes){const x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(p)},a,c,ei,u)})})}}class yx{constructor(){this.name=he.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Mx{constructor(){this.name=he.KHR_MESH_QUANTIZATION}}class Rh extends Ys{constructor(t,e,i,n){super(t,e,i,n)}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n*3+n;for(let o=0;o!==n;o++)e[o]=i[s+o];return e}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=n-e,h=(i-e)/d,u=h*h,p=u*h,g=t*c,x=g-c,m=-2*p+3*u,f=p-u,y=1-m,v=f-u+h;for(let _=0;_!==a;_++){const R=o[x+_+a],E=o[x+_+l]*d,w=o[g+_+a],A=o[g+_]*d;s[_]=y*R+v*E+m*w+f*A}return s}}const Tx=new $i;class Sx extends Rh{interpolate_(t,e,i,n){const s=super.interpolate_(t,e,i,n);return Tx.fromArray(s).normalize().toArray(s),s}}const gi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mc={9728:ti,9729:di,9984:Oc,9985:Ro,9986:Us,9987:Wi},Tc={33071:hn,33648:Fo,10497:Ze},Nr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ra={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},an={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wx={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Hs},Fr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zi})),r.DefaultMaterial}function Tn(r,t,e){for(const i in e.extensions)r[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function Vi(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Ex(r,t,e){let i=!1,n=!1,s=!1;for(let c=0,d=t.length;c<d;c++){const h=t[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(n=!0),h.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,d=t.length;c<d;c++){const h=t[c];if(i){const u=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):r.attributes.position;o.push(u)}if(n){const u=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(u)}if(s){const u=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],u=c[2];return i&&(r.morphAttributes.position=d),n&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Ax(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let i=0,n=e.length;i<n;i++)r.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rx(r){let t;const e=r.extensions&&r.extensions[he.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ur(e.attributes):t=r.indices+":"+Ur(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)t+=":"+Ur(r.targets[i]);return t}function Ur(r){let t="";const e=Object.keys(r).sort();for(let i=0,n=e.length;i<n;i++)t+=e[i]+":"+r[e[i]]+";";return t}function Ca(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Px=new jt;class Ix{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Qg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&o<98?this.textureLoader=new Su(this.options.manager):this.textureLoader=new Cu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const a={scene:o[0][n.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:n.asset,parser:i,userData:{}};return Tn(s,a,n),Vi(a,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=e.length;n<s;n++){const o=e[n].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let n=0,s=t.length;n<s;n++){const o=t[n];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;const n=i.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,d]of o.children.entries())s(d,a.children[c])};return s(i,n),n.name+="_instance_"+t.uses[e]++,n}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const n=t(e[i]);if(n)return n}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let n=0;n<e.length;n++){const s=t(e[n]);s&&i.push(s)}return i}getDependency(t,e){const i=t+":"+e;let n=this.cache.get(i);if(!n){switch(t){case"scene":n=this.loadScene(e);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":n=this.loadAccessor(e);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":n=this.loadBuffer(e);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":n=this.loadSkin(e);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":n=this.loadCamera(e);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!n)throw new Error("Unknown type: "+t);break}this.cache.add(i,n)}return n}getDependencies(t){let e=this.cache.get(t);if(!e){const i=this,n=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(n.map(function(s,o){return i.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[he.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(s,o){i.load(ks.resolveURL(e.uri,n.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){const n=e.byteLength||0,s=e.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(t){const e=this,i=this.json,n=this.json.accessors[t];if(n.bufferView===void 0&&n.sparse===void 0){const o=Nr[n.type],a=es[n.componentType],l=n.normalized===!0,c=new a(n.count*o);return Promise.resolve(new ze(c,o,l))}const s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Nr[n.type],c=es[n.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,u=n.byteOffset||0,p=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,g=n.normalized===!0;let x,m;if(p&&p!==h){const f=Math.floor(u/p),y="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+f+":"+n.count;let v=e.cache.get(y);v||(x=new c(a,f*p,n.count*p/d),v=new ah(x,p/d),e.cache.add(y,v)),m=new Xs(v,l,u%p/d,g)}else a===null?x=new c(n.count*l):x=new c(a,u,n.count*l),m=new ze(x,l,g);if(n.sparse!==void 0){const f=Nr.SCALAR,y=es[n.sparse.indices.componentType],v=n.sparse.indices.byteOffset||0,_=n.sparse.values.byteOffset||0,R=new y(o[1],v,n.sparse.count*f),E=new c(o[2],_,n.sparse.count*l);a!==null&&(m=new ze(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,A=R.length;w<A;w++){const S=R[w];if(m.setX(S,E[w*l]),l>=2&&m.setY(S,E[w*l+1]),l>=3&&m.setZ(S,E[w*l+2]),l>=4&&m.setW(S,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,i=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,i){const n=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,i).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);const u=(s.samplers||{})[o.sampler]||{};return d.magFilter=Mc[u.magFilter]||di,d.minFilter=Mc[u.minFilter]||Wi,d.wrapS=Tc[u.wrapS]||Ze,d.wrapT=Tc[u.wrapT]||Ze,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==ti&&d.minFilter!==di,n.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const i=this,n=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());const o=n.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const u=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(h){return new Promise(function(u,p){let g=u;e.isImageBitmapLoader===!0&&(g=function(x){const m=new ke(x);m.needsUpdate=!0,u(m)}),e.load(ks.resolveURL(h,s.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Vi(h,o),h.userData.mimeType=o.mimeType||Cx(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[t]=d,d}assignTexture(t,e,i,n){const s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[he.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[he.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[he.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return n!==void 0&&(o.colorSpace=n),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let i=t.material;const n=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new Xa,Ci.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(t.isLine){const a="LineBasicMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new ph,Ci.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(n||s||o){let a="ClonedMaterial:"+i.uuid+":";n&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return at}loadMaterial(t){const e=this,i=this.json,n=this.extensions,s=i.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[he.KHR_MATERIALS_UNLIT]){const h=n[he.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,e))}else{const h=s.pbrMetallicRoughness||{};if(a.color=new Q(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],ei),a.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",h.baseColorTexture,ye)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Me);const d=s.alphaMode||Fr.OPAQUE;if(d===Fr.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===Fr.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==kt&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Gt(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==kt&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==kt){const h=s.emissiveFactor;a.emissive=new Q().setRGB(h[0],h[1],h[2],ei)}return s.emissiveTexture!==void 0&&o!==kt&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,ye)),Promise.all(c).then(function(){const h=new o(a);return s.name&&(h.name=s.name),Vi(h,s),e.associations.set(h,{materials:t}),s.extensions&&Tn(n,h,s),h})}createUniqueName(t){const e=Ae.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,i=this.extensions,n=this.primitiveCache;function s(a){return i[he.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Sc(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],d=Rx(c),h=n[d];if(h)o.push(h.promise);else{let u;c.extensions&&c.extensions[he.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Sc(new Ne,c,e),n[d]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){const e=this,i=this.json,n=this.extensions,s=i.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const d=o[l].material===void 0?bx(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let p=0,g=d.length;p<g;p++){const x=d[p],m=o[p];let f;const y=c[p];if(m.mode===gi.TRIANGLES||m.mode===gi.TRIANGLE_STRIP||m.mode===gi.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new tu(x,y):new L(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===gi.TRIANGLE_STRIP?f.geometry=_c(f.geometry,Yc):m.mode===gi.TRIANGLE_FAN&&(f.geometry=_c(f.geometry,Ta));else if(m.mode===gi.LINES)f=new ou(x,y);else if(m.mode===gi.LINE_STRIP)f=new Wa(x,y);else if(m.mode===gi.LINE_LOOP)f=new ru(x,y);else if(m.mode===gi.POINTS)f=new fh(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Ax(f,s),f.name=e.createUniqueName(s.name||"mesh_"+t),Vi(f,s),m.extensions&&Tn(n,f,m),e.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)e.associations.set(h[p],{meshes:t,primitives:p});if(h.length===1)return s.extensions&&Tn(n,h[0],s),h[0];const u=new It;s.extensions&&Tn(n,u,s),e.associations.set(u,{meshes:t});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}loadCamera(t){let e;const i=this.json.cameras[t],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new Ye(Ad.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(e=new qo(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),Vi(e,i),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],i=[];for(let n=0,s=e.joints.length;n<s;n++)i.push(this._loadNodeShallow(e.joints[n]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const s=n.pop(),o=n,a=[],l=[];for(let c=0,d=o.length;c<d;c++){const h=o[c];if(h){a.push(h);const u=new jt;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ha(a,l)})}loadAnimation(t){const e=this.json,i=this,n=e.animations[t],s=n.name?n.name:"animation_"+t,o=[],a=[],l=[],c=[],d=[];for(let h=0,u=n.channels.length;h<u;h++){const p=n.channels[h],g=n.samplers[p.sampler],x=p.target,m=x.node,f=n.parameters!==void 0?n.parameters[g.input]:g.input,y=n.parameters!==void 0?n.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(g),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const u=h[0],p=h[1],g=h[2],x=h[3],m=h[4],f=[];for(let y=0,v=u.length;y<v;y++){const _=u[y],R=p[y],E=g[y],w=x[y],A=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=i._createAnimationTracks(_,R,E,w,A);if(S)for(let M=0;M<S.length;M++)f.push(S[M])}return new gu(s,void 0,f)})}createNodeMesh(t){const e=this.json,i=this,n=e.nodes[t];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){const o=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=n.weights.length;l<c;l++)a.morphTargetInfluences[l]=n.weights[l]}),o})}loadNode(t){const e=this.json,i=this,n=e.nodes[t],s=i._loadNodeShallow(t),o=[],a=n.children||[];for(let c=0,d=a.length;c<d;c++)o.push(i.getDependency("node",a[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const d=c[0],h=c[1],u=c[2];u!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Px)});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}_loadNodeShallow(t){const e=this.json,i=this.extensions,n=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?n.createUniqueName(s.name):"",a=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let d;if(s.isBone===!0?d=new hh:c.length>1?d=new It:c.length===1?d=c[0]:d=new de,d!==c[0])for(let h=0,u=c.length;h<u;h++)d.add(c[h]);if(s.name&&(d.userData.name=s.name,d.name=o),Vi(d,s),s.extensions&&Tn(i,d,s),s.matrix!==void 0){const h=new jt;h.fromArray(s.matrix),d.applyMatrix4(h)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return n.associations.has(d)||n.associations.set(d,{}),n.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){const e=this.extensions,i=this.json.scenes[t],n=this,s=new It;i.name&&(s.name=n.createUniqueName(i.name)),Vi(s,i),i.extensions&&Tn(e,s,i);const o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(n.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,h=l.length;d<h;d++)s.add(l[d]);const c=d=>{const h=new Map;for(const[u,p]of n.associations)(u instanceof Ci||u instanceof ke)&&h.set(u,p);return d.traverse(u=>{const p=n.associations.get(u);p!=null&&h.set(u,p)}),h};return n.associations=c(s),s})}_createAnimationTracks(t,e,i,n,s){const o=[],a=t.name?t.name:t.uuid,l=[];an[s.path]===an.weights?t.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(an[s.path]){case an.weights:c=ds;break;case an.rotation:c=us;break;case an.position:case an.scale:c=ps;break;default:switch(i.itemSize){case 1:c=ds;break;case 2:case 3:default:c=ps;break}break}const d=n.interpolation!==void 0?wx[n.interpolation]:Vs,h=this._getArrayFromAccessor(i);for(let u=0,p=l.length;u<p;u++){const g=new c(l[u]+"."+an[s.path],e.array,h,d);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const i=Ca(e.constructor),n=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)n[s]=e[s]*i;e=n}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const n=this instanceof us?Sx:Rh;return new n(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Lx(r,t,e){const i=t.attributes,n=new ui;if(i.POSITION!==void 0){const a=e.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(n.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const d=Ca(es[a.componentType]);n.min.multiplyScalar(d),n.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new I,l=new I;for(let c=0,d=s.length;c<d;c++){const h=s[c];if(h.POSITION!==void 0){const u=e.json.accessors[h.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){const x=Ca(es[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(a)}r.boundingBox=n;const o=new Ni;n.getCenter(o.center),o.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=o}function Sc(r,t,e){const i=t.attributes,n=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in i){const a=Ra[o]||o.toLowerCase();a in r.attributes||n.push(s(i[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});n.push(o)}return pe.workingColorSpace!==ei&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Vi(r,t),Lx(r,t,e),Promise.all(n).then(function(){return t.targets!==void 0?Ex(r,t.targets,e):r})}const wc="./models/taxi.glb",Dx=4.65,Nx=2.25,Fx=0;function Ux(){const r=document.createElement("canvas");r.width=256,r.height=32;const t=r.getContext("2d"),e=16;for(let n=0;n<r.width;n+=e)for(let s=0;s<r.height;s+=e){const o=(n/e+s/e)%2===0;t.fillStyle=o?"#111216":"#f2c144",t.fillRect(n,s,e,e)}const i=new oi(r);return i.colorSpace=ye,i.wrapS=Ze,i.wrapT=Ze,i}function Ox(){const r=document.createElement("canvas");r.width=256,r.height=96;const t=r.getContext("2d");t.fillStyle="#ffcb57",t.fillRect(0,0,r.width,r.height),t.strokeStyle="#18181b",t.lineWidth=8,t.strokeRect(4,4,r.width-8,r.height-8),t.fillStyle="#141418",t.font='bold 60px "Consolas", "Arial", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI",r.width/2,r.height/2+2);const e=new oi(r);return e.colorSpace=ye,e}class zx{root=new It;bodyPivot=new It;proceduralBodyGroup=new It;proceduralWheelsGroup=new It;glbWrapper=new It;frontLeftPivot=new It;frontRightPivot=new It;wheelSpinMeshes=[];roofSignMat;roofBeaconLight;brakeLightMat;tailGlowLight;headlightCones=[];headSpotLights=[];rearBrakeLenses=[];rearBrakeHalos=[];heading=0;vx=0;vz=0;forwardSpeed=0;lateralSpeed=0;driftIntensity=0;boostCharge=.55;isBoosting=!1;boostTimer=0;driftAccum=0;wasHandbraking=!1;exhaustFlames=[];steerVisual=0;rollVisual=0;pitchVisual=0;idleTime=0;occupied=!1;wheelRadius=.42;rearLeftLocal=new I(.95,.08,-1.42);rearRightLocal=new I(-.95,.08,-1.42);rearLeftWorld=new I;rearRightWorld=new I;constructor(){this.root.add(this.bodyPivot),this.bodyPivot.add(this.proceduralBodyGroup),this.bodyPivot.add(this.glbWrapper),this.root.add(this.proceduralWheelsGroup);const t=new at({color:15906077,emissive:new Q(3810816),emissiveIntensity:.35,roughness:.34,metalness:.38}),e=new at({color:12748046,emissive:new Q(2627584),emissiveIntensity:.25,roughness:.42,metalness:.34}),i=new at({color:13358561,roughness:.2,metalness:.88}),n=new at({color:988970,roughness:.12,metalness:.82}),s=new at({color:1382172,roughness:.88,metalness:.06}),o=new at({color:14210508,roughness:.65,metalness:.05}),a=new at({color:1184794,roughness:.75,metalness:.3}),l=new L(new it(1.92,.32,4.45),a);l.position.set(0,.42,0),l.castShadow=!0,l.receiveShadow=!0,this.proceduralBodyGroup.add(l);const c=new L(new it(1.88,.56,4.32),t);c.position.set(0,.82,0),c.castShadow=!0,c.receiveShadow=!0,this.proceduralBodyGroup.add(c);const d=new L(new it(1.42,.34,1.52),t);d.position.set(0,1.18,1.24),d.rotation.x=.05,d.castShadow=!0,this.proceduralBodyGroup.add(d);const h=new L(new it(1.62,.28,1.05),t);h.position.set(0,1.13,-1.55),h.rotation.x=-.1,h.castShadow=!0,this.proceduralBodyGroup.add(h);const u=new L(new it(1.68,.68,2.02),t);u.position.set(0,1.44,-.12),u.castShadow=!0,u.receiveShadow=!0,this.proceduralBodyGroup.add(u);const p=new L(new it(1.56,.14,1.88),e);p.position.set(0,1.82,-.12),p.castShadow=!0,this.proceduralBodyGroup.add(p);const g=new L(new it(1.52,.46,.08),n);g.position.set(0,1.46,.88),g.rotation.x=-.18,this.proceduralBodyGroup.add(g);const x=new L(new it(1.46,.42,.08),n);x.position.set(0,1.46,-1.12),x.rotation.x=.22,this.proceduralBodyGroup.add(x);const m=new it(.06,.42,1.56),f=new L(m,n);f.position.set(.84,1.47,-.12),this.proceduralBodyGroup.add(f);const y=new L(m,n);y.position.set(-.84,1.47,-.12),this.proceduralBodyGroup.add(y);const v=Ux(),_=new at({map:v,roughness:.45,metalness:.15}),R=new it(.03,.18,2.35),E=new L(R,_);E.position.set(.955,.88,-.05),this.proceduralBodyGroup.add(E);const w=new L(R,_);w.position.set(-.955,.88,-.05),this.proceduralBodyGroup.add(w);const A=new it(.38,.42,1.15),S=[[.92,1.38],[-.92,1.38],[.92,-1.42],[-.92,-1.42]];for(const[Ut,Rt]of S){const dt=new L(A,e);dt.position.set(Ut,.62,Rt),dt.castShadow=!0,this.proceduralBodyGroup.add(dt)}const M=new it(.24,.08,1.68),C=new L(M,a);C.position.set(.98,.34,-.02),this.proceduralBodyGroup.add(C);const N=new L(M,a);N.position.set(-.98,.34,-.02),this.proceduralBodyGroup.add(N);const O=new L(new it(.98,.56,.12),i);O.position.set(0,.88,2.15),this.proceduralBodyGroup.add(O);const B=new L(new it(2.14,.18,.24),i);B.position.set(0,.48,2.28),this.proceduralBodyGroup.add(B);const k=new L(new it(2.12,.18,.24),i);k.position.set(0,.48,-2.28),this.proceduralBodyGroup.add(k);const X=Ox();this.roofSignMat=new at({map:X,emissive:new Q(16758835),emissiveMap:X,emissiveIntensity:2,roughness:.25});const j=new L(new it(.76,.08,.34),a);j.position.set(0,1.91,.2),this.proceduralBodyGroup.add(j);const V=new L(new it(.68,.24,.26),this.roofSignMat);V.position.set(0,2.06,.2),this.proceduralBodyGroup.add(V),this.roofBeaconLight=new yi(16760388,.72,2.1,2),this.roofBeaconLight.position.set(0,2.22,.2),this.bodyPivot.add(this.roofBeaconLight);const ct=new at({color:16775393,emissive:new Q(16772016),emissiveIntensity:3.1,roughness:.1}),ut=new Lt(.18,.18,.22,10),Mt=new hs(.15,10),Xt=new pn(2.15,13.5,20,1,!0),Bt=new Ce({uniforms:{uColor:{value:new Q(16772290)},uOpacity:{value:.17}},vertexShader:`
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
      `,transparent:!0,blending:ve,depthWrite:!1,side:Me});for(const Ut of[-1,1]){const Rt=Ut*.66,dt=new L(ut,i);dt.rotation.x=Math.PI/2,dt.position.set(Rt,.86,2.1),this.proceduralBodyGroup.add(dt);const te=new L(Mt,ct);te.position.set(Rt,.86,2.22),this.bodyPivot.add(te);const Ct=new _h(16773324,30,56,.52,.86,1.55);Ct.position.set(Rt,.92,2.18),Ct.castShadow=!1;const P=new de;P.position.set(Rt*.65,-.35,19),this.bodyPivot.add(P),Ct.target=P,this.bodyPivot.add(Ct);const T=new L(Xt,Bt);T.rotation.x=-Math.PI/2+.05,T.position.set(Rt,.56,8.95),this.bodyPivot.add(T),this.headlightCones.push(T),this.headSpotLights.push({light:Ct,target:P,lens:te,cone:T,side:Ut})}this.brakeLightMat=new at({color:16722742,emissive:new Q(16717862),emissiveIntensity:1.65,roughness:.16});const q=document.createElement("canvas");q.width=64,q.height=64;const nt=q.getContext("2d"),Tt=nt.createRadialGradient(32,32,2,32,32,32);Tt.addColorStop(0,"rgba(255, 70, 80, 0.95)"),Tt.addColorStop(.35,"rgba(255, 24, 38, 0.45)"),Tt.addColorStop(1,"rgba(255, 16, 28, 0)"),nt.fillStyle=Tt,nt.fillRect(0,0,64,64);const ot=new oi(q);ot.colorSpace=ye;const Ot=new it(.26,.085,.04);for(const Ut of[-1,1]){const Rt=new L(Ot,this.brakeLightMat);Rt.position.set(Ut*.68,.78,-2.18),this.bodyPivot.add(Rt),this.rearBrakeLenses.push({mesh:Rt,side:Ut});const dt=new ch(new Ga({map:ot,transparent:!0,opacity:.55,blending:ve,depthWrite:!1}));dt.position.set(Ut*.68,.78,-2.23),dt.scale.set(.68,.42,1),this.bodyPivot.add(dt),this.rearBrakeHalos.push({sprite:dt,side:Ut})}this.tailGlowLight=new yi(16720434,1.35,6.8,2),this.tailGlowLight.position.set(0,.36,-3.15),this.bodyPivot.add(this.tailGlowLight);const Vt=new pn(.18,1.35,10,1,!0),Yt=new kt({color:3532543,transparent:!0,opacity:.9,blending:ve,depthWrite:!1,side:Me});for(const Ut of[-.52,.52]){const Rt=new L(Vt,Yt);Rt.rotation.x=Math.PI/2,Rt.position.set(Ut,.34,-2.85),Rt.visible=!1,this.bodyPivot.add(Rt),this.exhaustFlames.push(Rt)}const ge=()=>{const Ut=new It,Rt=new L(new Lt(this.wheelRadius,this.wheelRadius,.28,16),s);Rt.rotation.z=Math.PI/2,Rt.castShadow=!0,Ut.add(Rt);const dt=new L(new Lt(.3,.3,.29,14),o);dt.rotation.z=Math.PI/2,Ut.add(dt);const te=new L(new Lt(.16,.16,.31,10),i);return te.rotation.z=Math.PI/2,Ut.add(te),Ut},gt=ge();this.frontLeftPivot.position.set(.95,this.wheelRadius,1.38),this.frontLeftPivot.add(gt),this.proceduralWheelsGroup.add(this.frontLeftPivot),this.wheelSpinMeshes.push(gt);const Wt=ge();this.frontRightPivot.position.set(-.95,this.wheelRadius,1.38),this.frontRightPivot.add(Wt),this.proceduralWheelsGroup.add(this.frontRightPivot),this.wheelSpinMeshes.push(Wt);const D=ge();D.position.set(.95,this.wheelRadius,-1.42),this.proceduralWheelsGroup.add(D),this.wheelSpinMeshes.push(D);const Pe=ge();Pe.position.set(-.95,this.wheelRadius,-1.42),this.proceduralWheelsGroup.add(Pe),this.wheelSpinMeshes.push(Pe),this.loadTaxiModel(wc)}loadTaxiModel(t){new Jg().load(t,i=>{const n=i.scene,o=new ui().setFromObject(n).getSize(new I);o.x>o.z&&(n.rotation.y+=Math.PI/2),n.rotation.y+=Fx,n.updateMatrixWorld(!0);const l=new ui().setFromObject(n).getSize(new I),c=Dx/Math.max(.001,l.z),d=Nx/Math.max(.001,l.x),h=Math.min(c,d);n.scale.setScalar(h),n.updateMatrixWorld(!0);const u=new ui().setFromObject(n),p=u.getCenter(new I);n.position.set(-p.x,-u.min.y,-p.z),n.updateMatrixWorld(!0);const g=new Q(2037510),x=new Q(1,.85,.48);n.traverse(M=>{if(!(M instanceof L))return;M.castShadow=!0,M.receiveShadow=!0;const C=N=>{if(N instanceof at){const O=N.emissive.r+N.emissive.g+N.emissive.b>.01||!!N.emissiveMap,B=N.color.clone();B.r>.45&&B.g>.35&&B.multiply(x);const k=new ri({color:B,map:N.map,normalMap:N.normalMap,roughnessMap:N.roughnessMap,metalnessMap:N.metalnessMap,emissive:O?N.emissive.clone():g.clone(),emissiveMap:N.emissiveMap,emissiveIntensity:O?N.emissiveIntensity:.03,roughness:Math.min(N.roughness,.52),metalness:Math.min(N.metalness,.38),clearcoat:.62,clearcoatRoughness:.28,envMapIntensity:.58,transparent:N.transparent,opacity:N.opacity});return N.dispose(),k}return N};Array.isArray(M.material)?M.material=M.material.map(C):M.material&&(M.material=C(M.material))}),this.glbWrapper.clear(),this.glbWrapper.add(n),this.glbWrapper.updateMatrixWorld(!0);const m=new ui().setFromObject(n),f=m.getSize(new I),y=m.min,v=m.max,_=f.x*.34,R=f.y*.42,E=v.z-.05;for(const M of this.headSpotLights){const C=M.side*_;M.lens.position.set(C,R,E+.02),M.lens.scale.setScalar(.85),M.light.position.set(C,R+.04,E),M.target.position.set(C*.65,-.35,E+17),M.cone.position.set(C,R-.28,E+6.75)}const w=f.x*.34,A=f.y*.4,S=y.z-.02;for(const M of this.rearBrakeLenses)M.mesh.position.set(M.side*w,A,S),M.mesh.scale.set(1.05,.95,.9);for(const M of this.rearBrakeHalos)M.sprite.position.set(M.side*w,A,S-.07);this.tailGlowLight.position.set(0,f.y*.22,y.z-.82),this.roofBeaconLight.position.set(0,v.y+.22,f.z*.04),this.rearLeftLocal.set(f.x*.44,.08,y.z+f.z*.22),this.rearRightLocal.set(-f.x*.44,.08,y.z+f.z*.22),this.proceduralBodyGroup.visible=!1,this.proceduralWheelsGroup.visible=!1},void 0,i=>{console.warn(`Could not load ${wc}, keeping procedural taxi fallback.`,i)})}setOccupied(t){this.occupied=t,this.roofSignMat.emissiveIntensity=t?.22:2.1,this.roofBeaconLight.intensity=t?0:.72}isOccupied(){return this.occupied}reset(t=0,e=0,i=0){this.root.position.set(t,0,e),this.heading=i,this.root.rotation.y=i,this.vx=0,this.vz=0,this.forwardSpeed=0,this.lateralSpeed=0,this.driftIntensity=0,this.boostCharge=.55,this.isBoosting=!1,this.boostTimer=0,this.driftAccum=0,this.wasHandbraking=!1;for(const n of this.exhaustFlames)n.visible=!1;this.steerVisual=0,this.rollVisual=0,this.pitchVisual=0,this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.y=0,this.setOccupied(!1)}getSpeedMs(){return Math.hypot(this.vx,this.vz)}getSpeedKmh(){return this.getSpeedMs()*3.6}update(t,e,i){this.idleTime+=t;const n=Math.sin(this.heading),s=Math.cos(this.heading),o=n,a=s,l=s,c=-n;let d=this.vx*o+this.vz*a,h=this.vx*l+this.vz*c,u=!1,p=0;e.handbrake&&Math.abs(d)>7&&(this.driftAccum+=t,this.boostCharge=Math.min(1,this.boostCharge+t*.44)),!e.handbrake&&this.wasHandbraking&&(this.driftAccum>.35&&(p=Math.min(450,Math.round(this.driftAccum*180)),e.throttle>0&&this.boostCharge>=.22&&(this.boostTimer=Math.max(this.boostTimer,.65),this.boostCharge=Math.max(0,this.boostCharge-.22),u=!0)),this.driftAccum=0),this.wasHandbraking=e.handbrake,e.boost&&this.boostCharge>.08&&!e.handbrake&&(!this.isBoosting&&this.boostCharge>=.18&&(u=!0),this.boostTimer=Math.max(this.boostTimer,.14),this.boostCharge=Math.max(0,this.boostCharge-t*.48)),this.boostTimer>0?(this.boostTimer=Math.max(0,this.boostTimer-t),this.isBoosting=!0):this.isBoosting=!1;const g=this.isBoosting?52:39,x=-12;let m=0;if(this.isBoosting)m=56;else if(e.throttle>0)m=d<0?42:31*e.throttle;else if(e.brake>0)m=d>.5?-38*e.brake:-18*e.brake;else{const Bt=Math.exp(-1.45*t);d*=Bt,Math.abs(d)<.08&&(d=0)}if(e.handbrake){const Bt=11.5*t;d>0?d=Math.max(0,d-Bt):d<0&&(d=Math.min(0,d+Bt))}d=Math.max(x,Math.min(g,d+m*t));const f=1-Math.exp(-13*t);this.steerVisual+=(e.steer-this.steerVisual)*f;const y=Math.abs(d),v=Math.min(1,y/4.2)*(d>=-.05?1:-1),_=1/(1+y*.011),R=(e.handbrake?3.25:2.45)*this.steerVisual*v*_;this.heading+=R*t;const E=e.handbrake?1.55:9.4;h*=Math.exp(-E*t),e.handbrake&&y>6&&Math.abs(this.steerVisual)>.1?h-=this.steerVisual*9.5*t:y>16&&Math.abs(this.steerVisual)>.35&&(h-=this.steerVisual*3.2*t);const w=Math.sin(this.heading),A=Math.cos(this.heading);this.vx=w*d+A*h,this.vz=A*d-w*h,this.root.position.x+=this.vx*t,this.root.position.z+=this.vz*t;const S=this.resolveCollisions(i);this.forwardSpeed=this.vx*w+this.vz*A,this.lateralSpeed=this.vx*A-this.vz*w;const M=Math.abs(this.lateralSpeed),C=Math.min(1,Math.hypot(this.vx,this.vz)/14),N=(e.handbrake&&C>.35?.55:0)+Math.min(1,M/7.5);this.driftIntensity=Math.min(1,N*C),this.root.rotation.y=this.heading;const O=this.forwardSpeed*t/this.wheelRadius;for(const Bt of this.wheelSpinMeshes)Bt.rotation.x+=O;this.frontLeftPivot.rotation.y=this.steerVisual*.46,this.frontRightPivot.rotation.y=this.steerVisual*.46;const B=Math.min(1,Math.abs(this.forwardSpeed)/14),k=this.steerVisual*B*.145+this.lateralSpeed/14*.08,X=e.brake>0&&this.forwardSpeed>.5||e.handbrake&&this.forwardSpeed>1.5,j=this.isBoosting?-.095:X?.095:e.throttle>0?-.058*e.throttle:0,V=1-Math.exp(-10.5*t);this.rollVisual+=(k-this.rollVisual)*V,this.pitchVisual+=(j-this.pitchVisual)*V;for(const Bt of this.exhaustFlames)if(Bt.visible=this.isBoosting,this.isBoosting){const q=.8+Math.random()*.65;Bt.scale.set(.85+Math.random()*.3,q,.85+Math.random()*.3),Bt.material.color.setHex(Math.random()>.35?3532543:16755234)}this.bodyPivot.rotation.z=this.rollVisual,this.bodyPivot.rotation.x=this.pitchVisual,this.bodyPivot.position.y=Math.sin(this.idleTime*22)*.008,this.brakeLightMat.emissiveIntensity=X?4.2:2.25,this.tailGlowLight.intensity=X?4:1.5;for(const Bt of this.rearBrakeHalos){const q=Bt.sprite.material;q.opacity=X?.95:.62;const nt=X?.98:.72;Bt.sprite.scale.set(nt,X?.56:.42,1)}const ct=this.getForwardWallDistance(i,7.5),ut=Math.min(1,Math.max(0,ct/7.5)),Mt=9+ut*21;for(const Bt of this.headSpotLights)Bt.light.intensity=Mt;const Xt=.03+ut*.075+Math.sin(this.idleTime*11)*.005;for(const Bt of this.headlightCones){const q=Bt.material;q.uniforms?.uOpacity&&(q.uniforms.uOpacity.value=Xt)}return this.rearLeftWorld.copy(this.rearLeftLocal).applyAxisAngle(de.DEFAULT_UP,this.heading).add(this.root.position),this.rearRightWorld.copy(this.rearRightLocal).applyAxisAngle(de.DEFAULT_UP,this.heading).add(this.root.position),{speedMs:Math.hypot(this.vx,this.vz),speedKmh:this.getSpeedKmh(),forwardSpeed:this.forwardSpeed,lateralSpeed:this.lateralSpeed,driftIntensity:this.driftIntensity,boostCharge:this.boostCharge,isBoosting:this.isBoosting,boostJustTriggered:u,driftCompletedPoints:p,rearLeftWorld:this.rearLeftWorld,rearRightWorld:this.rearRightWorld,collisions:S}}resolveCollisions(t){const e=[-1.15,0,1.15],i=1.12,n=[];let s=0,o=null;const a=Math.sin(this.heading),l=Math.cos(this.heading);for(let c=0;c<3;c++)for(const d of e){const h=this.root.position.x+a*d,u=this.root.position.z+l*d;for(const p of t){const g=Math.max(p.minX,Math.min(h,p.maxX)),x=Math.max(p.minZ,Math.min(u,p.maxZ)),m=h-g,f=u-x,y=m*m+f*f;if(y>=i*i)continue;let v=0,_=0,R=0;if(y>1e-6){const w=Math.sqrt(y);v=m/w,_=f/w,R=i-w}else{const w=h-p.minX,A=p.maxX-h,S=u-p.minZ,M=p.maxZ-u,C=Math.min(w,A,S,M);C===w?(v=-1,R=w+i):C===A?(v=1,R=A+i):C===S?(_=-1,R=S+i):(_=1,R=M+i)}this.root.position.x+=v*R,this.root.position.z+=_*R;const E=this.vx*v+this.vz*_;if(E<0){const w=-E,A=-_,S=v,M=this.vx*A+this.vz*S,C=w*.14,N=M*.88;this.vx=v*C+A*N,this.vz=_*C+S*N,c===0&&w>3.2&&w>s&&(s=w,o={impactSpeed:w,point:{x:g,z:x},normal:{x:v,z:_}})}}}return o&&n.push(o),n}getForwardWallDistance(t,e){const i=Math.sin(this.heading),n=Math.cos(this.heading),s=this.root.position.x+i*2.2,o=this.root.position.z+n*2.2,a=Math.abs(i)>1e-5?1/i:1e9,l=Math.abs(n)>1e-5?1/n:1e9;let c=e;for(const d of t){const h=(d.minX-s)*a,u=(d.maxX-s)*a,p=(d.minZ-o)*l,g=(d.maxZ-o)*l,x=Math.max(Math.min(h,u),Math.min(p,g)),m=Math.min(Math.max(h,u),Math.max(p,g));m>=0&&x<=m&&x<c&&(c=Math.max(0,x))}return c}getTaxiAABB(){const t=Math.abs(Math.sin(this.heading)),e=Math.abs(Math.cos(this.heading)),i=e*1.15+t*2.35,n=t*1.15+e*2.35;return{minX:this.root.position.x-i,maxX:this.root.position.x+i,minZ:this.root.position.z-n,maxZ:this.root.position.z+n,height:1.75}}}const Sn=[{passengerName:"Arthur Vance",subtitle:"Nervous Accountant",basePayout:40,parTimeSec:45,weirdnessGain:1,pickupSpotIdx:0,dropoffSpotIdx:4,lines:[`"Don't take Mercer. The streetlamps blinked out twice before I got in."`,'"Funny thing... I could swear the same guy walked past me on three corners."',`"Keep the change, pal. Tonight this city feels like it's holding its breath."`]},{passengerName:"Evelyn Cross",subtitle:"The Dame in Red",basePayout:55,parTimeSec:40,weirdnessGain:2,pickupSpotIdx:2,dropoffSpotIdx:1,lines:[`"Step on it. My husband thinks I'm dead, and the police agree with him."`,'"Look up through the windshield—did the clouds always hum like that?"',`"They're watching the cabbies, darling. Stay on five stars, or disappear."`]},{passengerName:"Mr. Grey",subtitle:"The Quiet Man",basePayout:75,parTimeSec:42,weirdnessGain:3,pickupSpotIdx:3,dropoffSpotIdx:0,lines:['"Your odometer reads zero, driver. Mine stopped at midnight ten years ago."',`"Notice the rain? It doesn't fall on the alleys behind the Velvet Lounge."`,'"Pull over here. Someone upstairs just moved your name to the red ledger."']}];function bc(r){return new Ce({uniforms:{uColor:{value:new Q(r)},uTime:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function Bx(){const r=new It,t=new at({color:1448484,roughness:.65,metalness:.15}),e=new at({color:2502208,emissive:new Q(2044746),emissiveIntensity:.55,roughness:.55}),i=new L(new Lt(.24,.38,1.32,8),t);i.position.y=.66,i.castShadow=!0,r.add(i);const n=new L(new it(.68,.22,.32),e);n.position.y=1.24,r.add(n);const s=new L(new Oe(.18,10,10),t);s.position.y=1.54,r.add(s);const o=new L(new Lt(.32,.32,.04,12),e);o.position.y=1.66,r.add(o);const a=new L(new Lt(.16,.2,.16,10),t);a.position.y=1.75,r.add(a);const l=new It;l.position.set(.36,1.28,0);const c=new L(new it(.12,.56,.12),t);return c.position.y=.24,l.add(c),r.add(l),{group:r,arm:l}}class kx{group=new It;spots;gameState;markerGroup=new It;beamMatPickup;beamMatDropoff;beamMesh;ringMesh;ringMat;innerRingMesh;innerRingMat;markerLight;passengerRig;fareIndex=0;phase="PICKUP";activeSpot;timerRemaining=45;rideElapsed=0;dialogueStep=0;hadHardCollisionOnRide=!1;tooFastInZone=!1;animTime=0;completeDelayTimer=-1;constructor(t,e){this.spots=t,this.gameState=e,this.activeSpot=t[0],this.beamMatPickup=bc(5104639),this.beamMatDropoff=bc(16763210),this.beamMesh=new L(new Lt(.6,1.35,18,24,1,!0),this.beamMatPickup),this.beamMesh.position.y=9,this.markerGroup.add(this.beamMesh),this.ringMat=new kt({color:5104639,transparent:!0,opacity:.58,side:Me,blending:ve,depthWrite:!1}),this.ringMesh=new L(new Pi(3.55,3.92,40),this.ringMat),this.ringMesh.rotation.x=-Math.PI/2,this.ringMesh.position.y=.08,this.markerGroup.add(this.ringMesh),this.innerRingMat=new kt({color:5104639,transparent:!0,opacity:.28,side:Me,blending:ve,depthWrite:!1}),this.innerRingMesh=new L(new Pi(2.6,2.74,40),this.innerRingMat),this.innerRingMesh.rotation.x=-Math.PI/2,this.innerRingMesh.position.y=.085,this.markerGroup.add(this.innerRingMesh),this.markerLight=new yi(5104639,11,18,1.8),this.markerLight.position.y=2.8,this.markerGroup.add(this.markerLight),this.group.add(this.markerGroup),this.passengerRig=Bx(),this.group.add(this.passengerRig.group),this.reset()}setVisible(t){this.group.visible=t}reset(){this.fareIndex=0,this.phase="PICKUP",this.rideElapsed=0,this.dialogueStep=0,this.hadHardCollisionOnRide=!1,this.tooFastInZone=!1,this.completeDelayTimer=-1,this.markerGroup.visible=!0,this.placePickupTarget()}notifyCollision(t){this.phase==="DROPOFF"&&t>7&&(this.hadHardCollisionOnRide=!0)}getSnapshot(t){const e=Sn[Math.min(this.fareIndex,Sn.length-1)],i=Math.hypot(t.x-this.activeSpot.x,t.z-this.activeSpot.z);return{phase:this.phase,fareIndex:this.fareIndex,totalFares:Sn.length,targetX:this.activeSpot.x,targetZ:this.activeSpot.z,targetLabel:this.activeSpot.label,passengerName:e.passengerName,distance:i,timerRemaining:this.timerRemaining,tooFastInZone:this.tooFastInZone}}update(t,e,i,n){this.animTime+=t,this.beamMatPickup.uniforms.uTime.value=this.animTime,this.beamMatDropoff.uniforms.uTime.value=this.animTime;const s=Math.sin(this.animTime*3.2),o=.96+s*.05;this.ringMesh.scale.set(o,o,1),this.ringMat.opacity=.46+s*.14;const a=Math.sin(this.animTime*3.2+1.1),l=.93+a*.07;if(this.innerRingMesh.scale.set(l,l,1),this.innerRingMat.opacity=.22+a*.1,this.passengerRig.group.visible&&(this.passengerRig.arm.rotation.z=-.35+Math.sin(this.animTime*5.2)*.48,this.passengerRig.group.lookAt(e.x,this.passengerRig.group.position.y,e.z)),this.phase==="COMPLETE"){this.completeDelayTimer>0&&(this.completeDelayTimer-=t,this.completeDelayTimer<=0&&this.gameState.advanceNextAct());return}const c=Sn[this.fareIndex],h=Math.hypot(e.x-this.activeSpot.x,e.z-this.activeSpot.z)<=5.4,u=i<11.5;if(this.tooFastInZone=h&&!u,this.phase==="PICKUP"){h&&u&&(this.phase="DROPOFF",this.rideElapsed=0,this.dialogueStep=0,this.hadHardCollisionOnRide=!1,this.timerRemaining=c.parTimeSec,this.tooFastInZone=!1,this.passengerRig.group.visible=!1,n(!0),this.placeDropoffTarget(),this.gameState.events.emit("fare:pickup",{fareIndex:this.fareIndex,passengerName:c.passengerName,destinationName:this.activeSpot.label}),this.gameState.events.emit("hud:toast",{text:`${c.passengerName} aboard — head to ${this.activeSpot.label}`,tone:"gold"}));return}this.rideElapsed+=t,this.timerRemaining=Math.max(0,this.timerRemaining-t);const p=[.45,6.2,12.2];if(this.dialogueStep<3&&this.rideElapsed>=p[this.dialogueStep]&&(this.gameState.events.emit("fare:dialogue",{speaker:`${c.passengerName} · ${c.subtitle}`,line:c.lines[this.dialogueStep],lineIndex:this.dialogueStep}),this.dialogueStep++),h&&u){this.dialogueStep<3&&this.gameState.events.emit("fare:dialogue",{speaker:`${c.passengerName} · ${c.subtitle}`,line:c.lines[2],lineIndex:2});const g=this.timerRemaining>0?Math.round(this.timerRemaining/c.parTimeSec*30):0,x=c.basePayout+g,m=this.hadHardCollisionOnRide?.1:.3;this.gameState.addCash(x);const f=this.gameState.adjustRating(m);this.gameState.faresCompleted=this.fareIndex+1,this.gameState.incrementWeirdness(c.weirdnessGain),n(!1),this.gameState.events.emit("fare:dropoff",{fareIndex:this.fareIndex,payout:c.basePayout,bonus:g,ratingDelta:f,weirdness:this.gameState.weirdness}),this.fareIndex++,this.fareIndex>=Sn.length?(this.phase="COMPLETE",this.markerGroup.visible=!1,this.completeDelayTimer=.75,this.gameState.events.emit("hud:toast",{text:`Shift complete · +$${x} · Something is coming...`,tone:"gold"})):(this.phase="PICKUP",this.placePickupTarget(),this.gameState.events.emit("hud:toast",{text:`Fare complete · +$${x} (${g>0?`+$${g} fast bonus`:"on time"})`,tone:"gold"}))}}placePickupTarget(){const t=Sn[this.fareIndex];this.activeSpot=this.spots[t.pickupSpotIdx%this.spots.length],this.markerGroup.position.set(this.activeSpot.x,0,this.activeSpot.z),this.beamMesh.material=this.beamMatPickup,this.ringMat.color.setHex(5104639),this.innerRingMat.color.setHex(5104639),this.markerLight.color.setHex(5104639),this.passengerRig.group.position.set(this.activeSpot.sidewalkX,.3,this.activeSpot.sidewalkZ),this.passengerRig.group.visible=!0}placeDropoffTarget(){const t=Sn[this.fareIndex];this.activeSpot=this.spots[t.dropoffSpotIdx%this.spots.length],this.markerGroup.position.set(this.activeSpot.x,0,this.activeSpot.z),this.beamMesh.material=this.beamMatDropoff,this.ringMat.color.setHex(16763210),this.innerRingMat.color.setHex(16763210),this.markerLight.color.setHex(16763210)}}class Gx{root;gameState;titleScreen;hudLayer;teaserScreen;flatlinedScreen;endingScreen;cookieToastEl;cookieTextEl;endingCashEl;endingTimeEl;endingRatingEl;damageFlashEl;cookieIdx=0;ratingValueEl;ratingTagEl;starEls=[];cashEl;fareProgressEl;objectiveBadgeEl;objectiveTextEl;compassCardEl;compassArrowEl;compassLabelEl;compassDistEl;timerPillEl;slowdownPillEl;contextPromptEl;bossBarEl;bossNameEl;bossHpFillEl;bossHpTextEl;flatlinedHintEl;flatlinedBtnEl;actPillEl;audioPillEl;speedPanelEl;speedNumEl;speedFillEl;nitroFillEl;nitroLabelEl;driftBadgeEl;comboBadgeEl;comboMultEl;comboFillEl;popupStackEl;overdriveBadgeEl;controlsHintEl;crosshairEl;hitmarkerEl;combatPanelEl;hpValEl;hpFillEl;ammoNumEl;reloadBadgeEl;targetsValEl;toastEl;dialogueBoxEl;dialogueSpeakerEl;dialogueLineEl;teaserEyebrowEl;teaserTitleEl;teaserCopyEl;teaserHintEl;replayBtnEl;summaryCashEl;summaryRatingEl;summaryWeirdEl;toastTimeout;dialogueTimeout;ratingFlashTimeout;hitmarkerTimeout;damageTimeout;constructor(t,e,i){this.root=t,this.gameState=e,this.root.innerHTML=`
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
          <button type="button" class="noir-btn" data-action="start">Start Shift</button>
          <div class="title-controls">
            <span><kbd class="kbd">WASD</kbd> / Arrows Drive</span>
            <span><kbd class="kbd">SPACE</kbd> Drift &bull; Charge Nitro</span>
            <span><kbd class="kbd">SHIFT</kbd> Turbo Boost</span>
            <span><kbd class="kbd">M</kbd> Mute</span>
            <span><kbd class="kbd">N</kbd> Next Act</span>
            <span><kbd class="kbd">R</kbd> Restart</span>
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

        <div class="hud-panel hud-top-left">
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

        <div class="hud-panel hud-bottom-right" data-el="speedPanel">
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
    `,this.titleScreen=this.q('[data-screen="title"]'),this.hudLayer=this.q('[data-screen="hud"]'),this.teaserScreen=this.q('[data-screen="teaser"]'),this.flatlinedScreen=this.q('[data-screen="flatlined"]'),this.endingScreen=this.q('[data-screen="ending"]'),this.cookieToastEl=this.q('[data-el="cookieToast"]'),this.cookieTextEl=this.q('[data-el="cookieText"]'),this.endingCashEl=this.q('[data-el="endingCash"]'),this.endingTimeEl=this.q('[data-el="endingTime"]'),this.endingRatingEl=this.q('[data-el="endingRating"]'),this.damageFlashEl=this.q('[data-el="damageFlash"]'),this.ratingValueEl=this.q('[data-el="rating"]'),this.ratingTagEl=this.q('[data-el="ratingTag"]');const n=this.q('[data-el="stars"]');this.starEls=Array.from(n.querySelectorAll(".star")),this.cashEl=this.q('[data-el="cash"]'),this.fareProgressEl=this.q('[data-el="fares"]'),this.objectiveBadgeEl=this.q('[data-el="objBadge"]'),this.objectiveTextEl=this.q('[data-el="objText"]'),this.compassCardEl=this.q('[data-el="compassCard"]'),this.compassArrowEl=this.q('[data-el="compassArrow"]'),this.compassLabelEl=this.q('[data-el="compassLabel"]'),this.compassDistEl=this.q('[data-el="compassDist"]'),this.timerPillEl=this.q('[data-el="timer"]'),this.slowdownPillEl=this.q('[data-el="slowdown"]'),this.bossBarEl=this.q('[data-el="bossBar"]'),this.bossNameEl=this.q('[data-el="bossName"]'),this.bossHpFillEl=this.q('[data-el="bossHpFill"]'),this.bossHpTextEl=this.q('[data-el="bossHpText"]'),this.contextPromptEl=this.q('[data-el="contextPrompt"]'),this.flatlinedHintEl=this.q('[data-el="flatlinedHint"]'),this.flatlinedBtnEl=this.q('[data-action="retry"]'),this.actPillEl=this.q('[data-el="actPill"]'),this.audioPillEl=this.q('[data-el="audio"]'),this.speedPanelEl=this.q('[data-el="speedPanel"]'),this.speedNumEl=this.q('[data-el="speedNum"]'),this.speedFillEl=this.q('[data-el="speedFill"]'),this.nitroFillEl=this.q('[data-el="nitroFill"]'),this.nitroLabelEl=this.q('[data-el="nitroLabel"]'),this.driftBadgeEl=this.q('[data-el="drift"]'),this.comboBadgeEl=this.q('[data-el="comboBadge"]'),this.comboMultEl=this.q('[data-el="comboMult"]'),this.comboFillEl=this.q('[data-el="comboFill"]'),this.popupStackEl=this.q('[data-el="popupStack"]'),this.overdriveBadgeEl=this.q('[data-el="overdriveBadge"]'),this.controlsHintEl=this.q('[data-el="controlsHint"]'),this.crosshairEl=this.q('[data-el="crosshair"]'),this.hitmarkerEl=this.q('[data-el="hitmarker"]'),this.combatPanelEl=this.q('[data-el="combatPanel"]'),this.hpValEl=this.q('[data-el="hpVal"]'),this.hpFillEl=this.q('[data-el="hpFill"]'),this.ammoNumEl=this.q('[data-el="ammoNum"]'),this.reloadBadgeEl=this.q('[data-el="reloadBadge"]'),this.targetsValEl=this.q('[data-el="targetsVal"]'),this.toastEl=this.q('[data-el="toast"]'),this.dialogueBoxEl=this.q('[data-el="dialogueBox"]'),this.dialogueSpeakerEl=this.q('[data-el="dialogueSpeaker"]'),this.dialogueLineEl=this.q('[data-el="dialogueLine"]'),this.teaserEyebrowEl=this.q('[data-el="teaserEyebrow"]'),this.teaserTitleEl=this.q('[data-el="teaserTitle"]'),this.teaserCopyEl=this.q('[data-el="teaserCopy"]'),this.teaserHintEl=this.q('[data-el="teaserHint"]'),this.replayBtnEl=this.q('[data-action="replay"]'),this.summaryCashEl=this.q('[data-el="summaryCash"]'),this.summaryRatingEl=this.q('[data-el="summaryRating"]'),this.summaryWeirdEl=this.q('[data-el="summaryWeird"]'),this.q('[data-action="start"]').addEventListener("click",i.onStartShift),this.replayBtnEl.addEventListener("click",i.onReplayAct),this.q('[data-action="retry"]').addEventListener("click",i.onReplayAct),this.q('[data-action="replayEnding"]').addEventListener("click",i.onReplayAct),this.q('[data-action="backMenu"]').addEventListener("click",i.onReturnToMenu),this.q('[data-action="acceptCookies"]').addEventListener("click",()=>{i.onAcceptCookies(),this.cycleCookieCopy()}),this.bindEvents()}q(t){const e=this.root.querySelector(t);if(!e)throw new Error(`Missing HUD element: ${t}`);return e}bindEvents(){this.gameState.events.on("state:change",({to:t,teaserTarget:e})=>{this.syncScreens(t,e)}),this.gameState.events.on("fare:dialogue",({speaker:t,line:e})=>{this.showDialogue(t,e)}),this.gameState.events.on("hud:toast",({text:t,tone:e})=>{this.showToast(t,e??"info")}),this.gameState.events.on("audio:mute",({muted:t})=>{this.audioPillEl.textContent=t?"MUTED [M]":"SOUND ON [M]",this.audioPillEl.classList.toggle("muted",t)}),this.gameState.events.on("fare:dropoff",({ratingDelta:t})=>{t>0&&this.flashRating("boost"),this.renderStats()}),this.gameState.events.on("act:restart",()=>{this.clearTransients(),this.renderStats()}),this.gameState.events.on("combo:popup",({label:t,points:e,combo:i,tone:n})=>{this.spawnArcadePopup(`${t} +${e}`,i,n)})}spawnArcadePopup(t,e,i){const n=document.createElement("div");for(n.className=`arcade-popup ${i}`,n.textContent=e>=2?`${t} (x${e})`:t,this.popupStackEl.prepend(n);this.popupStackEl.children.length>4;)this.popupStackEl.lastElementChild?.remove();window.setTimeout(()=>n.remove(),1250)}updateNitroBar(t,e){const i=Math.max(0,Math.min(100,t*100));this.nitroFillEl.style.width=`${i.toFixed(1)}%`,this.nitroFillEl.classList.toggle("boosting",e),this.nitroFillEl.classList.toggle("ready",!e&&t>=.25),this.nitroLabelEl.textContent=e?"TURBO BOOST!":t>=.25?"NITRO [SHIFT]":"CHARGING [SPACE]",this.nitroLabelEl.classList.toggle("boosting",e)}updateComboDisplay(){const t=this.gameState.combo,e=this.gameState.comboTimer,i=e>0&&t>=1;if(this.comboBadgeEl.classList.toggle("hidden",!i),!i)return;this.comboMultEl.textContent=`x${t}`;const n=Math.max(0,Math.min(100,e/this.gameState.comboMaxTime*100));this.comboFillEl.style.width=`${n.toFixed(1)}%`}flashRating(t){this.ratingValueEl.classList.remove("hurt","boost"),this.ratingValueEl.offsetWidth,this.ratingValueEl.classList.add(t),window.clearTimeout(this.ratingFlashTimeout),this.ratingFlashTimeout=window.setTimeout(()=>{this.ratingValueEl.classList.remove("hurt","boost")},520)}showToast(t,e="info"){this.toastEl.textContent=t,this.toastEl.className=`toast-banner visible ${e}`,window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.remove("visible")},3100)}showDialogue(t,e){this.dialogueSpeakerEl.textContent=t,this.dialogueLineEl.textContent=e,this.dialogueBoxEl.classList.add("visible"),window.clearTimeout(this.dialogueTimeout),this.dialogueTimeout=window.setTimeout(()=>{this.dialogueBoxEl.classList.remove("visible")},5200)}clearTransients(){window.clearTimeout(this.toastTimeout),window.clearTimeout(this.dialogueTimeout),this.toastEl.classList.remove("visible"),this.dialogueBoxEl.classList.remove("visible")}syncScreens(t,e){this.titleScreen.classList.toggle("hidden",t!=="MENU");const i=t==="ACT1_TAXI"||t==="ACT2_HITMAN"||t==="ACT3_UFO"||t==="ACT4_GLITCH";this.hudLayer.classList.toggle("hidden",!i);const n=t==="TRANSITION";if(this.teaserScreen.classList.toggle("hidden",!n),this.endingScreen.classList.toggle("hidden",t!=="ENDING"),this.flatlinedScreen.classList.add("hidden"),this.bossBarEl.classList.add("hidden"),t!=="ACT4_GLITCH"&&this.cookieToastEl.classList.add("hidden"),n&&(this.populateTeaser(e??t),this.summaryCashEl.textContent=`$${this.gameState.cash}`,this.summaryRatingEl.textContent=this.gameState.ratingOverride||`${this.gameState.rating.toFixed(1)} ★`,this.summaryWeirdEl.textContent=this.gameState.weirdness>=999?"MAX":`${this.gameState.weirdness} / 13`),t==="ENDING"){const s=this.gameState.getElapsedSeconds(),o=Math.floor(s/60),a=String(s%60).padStart(2,"0");this.endingCashEl.textContent=`$${this.gameState.cash}`,this.endingTimeEl.textContent=`${o}:${a}`,this.endingRatingEl.textContent="5.00 ★ / 0.00 ★"}t==="ACT1_TAXI"?(this.actPillEl.textContent="ACT I • NOIR TAXI",this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; M Mute &bull; N Next Act &bull; R Restart",this.crosshairEl.classList.add("hidden"),this.combatPanelEl.classList.add("hidden"),this.speedPanelEl.classList.remove("hidden"),this.compassCardEl.classList.remove("hidden"),this.contextPromptEl.classList.remove("visible"),this.ratingTagEl.classList.add("hidden"),this.renderStats()):t==="ACT2_HITMAN"?(this.actPillEl.textContent="ACT II • THE SETUP",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats()):t==="ACT3_UFO"?(this.actPillEl.textContent="ACT III • FIRST CONTACT",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats()):t==="ACT4_GLITCH"&&(this.actPillEl.textContent="ACT IV • AI-SLOP APOCALYPSE",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats())}setCookieSpamVisible(t){this.cookieToastEl.classList.toggle("hidden",!t)}cycleCookieCopy(){const t=["Thank you! Now consenting to 9,812 extra hallucinated cookies.","By braking near a curb you agreed to our 6-finger arbitration clause.","NEW TOS: All five-star reviews are legally binding until heat death."];this.cookieIdx=(this.cookieIdx+1)%t.length,this.cookieTextEl.textContent=t[this.cookieIdx]}setFlatlinedVisible(t,e="ACT 2"){this.flatlinedScreen.classList.toggle("hidden",!t);const i=e==="ACT 4"?"Act 4":e==="ACT 3"?"Act 3":"Act 2";this.flatlinedHintEl.textContent=`Press R to retry ${i}`,this.flatlinedBtnEl.textContent=`Retry ${i}`,t&&(this.crosshairEl.classList.add("hidden"),this.contextPromptEl.classList.remove("visible"))}triggerHitMarker(t){this.hitmarkerEl.classList.remove("visible","kill"),this.hitmarkerEl.offsetWidth,this.hitmarkerEl.classList.add("visible"),t&&this.hitmarkerEl.classList.add("kill"),window.clearTimeout(this.hitmarkerTimeout),this.hitmarkerTimeout=window.setTimeout(()=>{this.hitmarkerEl.classList.remove("visible","kill")},t?180:110)}flashDamage(){this.damageFlashEl.classList.remove("visible"),this.damageFlashEl.offsetWidth,this.damageFlashEl.classList.add("visible"),window.clearTimeout(this.damageTimeout),this.damageTimeout=window.setTimeout(()=>{this.damageFlashEl.classList.remove("visible")},240)}populateTeaser(t){if(t==="ACT3_UFO"){this.teaserEyebrowEl.textContent="Act II Complete · Next Act Locked",this.teaserTitleEl.textContent="ACT 3: FIRST CONTACT",this.teaserCopyEl.textContent="The gunsmoke barely settles before the sky hums louder than the engine. Searchlights pierce the rain—and they aren't police.",this.teaserHintEl.textContent="Press R to replay Act 2",this.replayBtnEl.textContent="Replay Act 2";return}if(t==="ACT4_GLITCH"){this.teaserEyebrowEl.textContent="Reality Integrity: 0%",this.teaserTitleEl.textContent="ACT 4: AI-SLOP APOCALYPSE",this.teaserCopyEl.textContent="The mothership erupts in green pixels. The Don's fedora dissolves into polygons. Five stars wasn't a rating—it was a prompt.",this.teaserHintEl.textContent="Press R to replay Act 3",this.replayBtnEl.textContent="Replay Act 3";return}this.teaserEyebrowEl.textContent="Shift Over · Next Act Locked",this.teaserTitleEl.textContent="ACT 2: THE SETUP",this.teaserCopyEl.textContent="The streetlamps flicker dead. Three black sedans block the avenue. Whatever Mr. Grey signed tonight, you are no longer just the wheelman.",this.teaserHintEl.textContent="Press R to replay Act 1",this.replayBtnEl.textContent="Replay Act 1"}renderStats(){const t=this.gameState.rating,e=this.gameState.state==="ACT3_UFO"||this.gameState.state==="ACT4_GLITCH";this.ratingValueEl.textContent=this.gameState.ratingOverride&&e?this.gameState.ratingOverride:`${t.toFixed(1)} ★`;const i=e?5:Math.round(t);this.starEls.forEach((n,s)=>{n.classList.toggle("filled",s<i)}),this.cashEl.textContent=`$${this.gameState.cash}`,this.gameState.ratingTag&&(this.gameState.state==="ACT2_HITMAN"||e)?(this.ratingTagEl.textContent=this.gameState.ratingTag,this.ratingTagEl.classList.remove("hidden")):this.ratingTagEl.classList.add("hidden")}updateAct4(t){this.renderStats();const e=t.stage==="STAGE2_CORE";this.fareProgressEl.textContent=e?t.coreExposed?"CORE EXPOSED":`NODES ${t.nodesRemaining} / 3`:`DRONES ${t.dronesRemaining}`;const i=t.mode==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.compassCardEl.classList.toggle("hidden",e||i),this.bossBarEl.classList.toggle("hidden",!e),e&&(this.bossNameEl.textContent=t.coreExposed?"THE PROMPT CORE [EXPOSED]":"THE PROMPT CORE [SHIELDED]",this.bossHpTextEl.textContent=`${t.coreHp} / ${t.coreMaxHp}`,this.bossHpFillEl.style.width=`${Math.max(0,t.coreHp/t.coreMaxHp*100)}%`),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=e?t.coreExposed?"Shatter the Prompt Core!":`Destroy ${t.nodesRemaining} Hallucination Nodes`:`Purge glitch drones (${t.dronesRemaining})`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=String(t.ammo);const n=t.isReloading||t.ammo<=6;n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=e?t.coreExposed?`CORE HP: ${t.coreHp}`:`NODES: ${t.nodesRemaining}`:`DRONES: ${t.dronesRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; E Exit Cab &bull; M Mute &bull; N Ending &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/122*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,o=Math.sin(t.taxiHeading),a=Math.cos(t.taxiHeading),l=n*o+s*a,c=n*-a+s*o,d=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${d.toFixed(1)}deg)`;const h=this.compassArrowEl.querySelector("path");h&&h.setAttribute("fill","#ff3da6"),this.compassLabelEl.textContent="Core",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}updateAct3(t){this.renderStats(),this.updateComboDisplay();const e=t.stage==="BOSS";this.fareProgressEl.textContent=e?"BOSS FIGHT":`PYLONS ${t.pylonsRemaining} / 3`;const i=t.mode==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.compassCardEl.classList.toggle("hidden",e||i),this.overdriveBadgeEl.classList.toggle("hidden",t.overdriveRemaining<=0),this.bossBarEl.classList.toggle("hidden",!e),e&&(this.bossNameEl.textContent=t.bossName,this.bossHpTextEl.textContent=`${t.bossHp} / ${t.bossMaxHp}`,this.bossHpFillEl.style.width=`${Math.max(0,t.bossHp/t.bossMaxHp*100)}%`),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=e?"Defeat Don Corleone Prime":`UFO Shields: ${Math.round(t.ufoHp/t.ufoMaxHp*100)}%`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=t.overdriveRemaining>0?"∞":String(t.ammo);const n=t.overdriveRemaining<=0&&(t.isReloading||t.ammo<=6);n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=e?`BOSS HP: ${t.bossHp}`:`PYLONS: ${t.pylonsRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; E Exit Cab &bull; N Next Act &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/160*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,o=Math.sin(t.taxiHeading),a=Math.cos(t.taxiHeading),l=n*o+s*a,c=n*-a+s*o,d=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${d.toFixed(1)}deg)`;const h=this.compassArrowEl.querySelector("path");h&&h.setAttribute("fill","#28ff99"),this.compassLabelEl.textContent=e?"Boss":"UFO",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}updateAct2(t){this.renderStats(),this.updateComboDisplay();const e=Math.min(t.contractIndex+1,t.totalContracts);this.fareProgressEl.textContent=`HIT ${e} / ${t.totalContracts}`;const i=t.phase==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.compassCardEl.classList.toggle("hidden",i&&!t.contractCleared),this.overdriveBadgeEl.classList.toggle("hidden",t.overdriveRemaining<=0),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=t.contractCleared?"Return to cab [E]":i?`Eliminate targets (${t.targetsRemaining})`:`Hit · ${t.contractLocation}`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=t.overdriveRemaining>0?"∞":String(t.ammo);const n=t.overdriveRemaining<=0&&(t.isReloading||t.ammo<=6);n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=t.contractCleared?"AREA CLEAR":`TARGETS: ${t.targetsRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; E Exit Cab &bull; N Next Act &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/160*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,o=Math.sin(t.taxiHeading),a=Math.cos(t.taxiHeading),l=n*o+s*a,c=n*-a+s*o,d=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${d.toFixed(1)}deg)`;const h=this.compassArrowEl.querySelector("path");h&&h.setAttribute("fill","#ff2e44"),this.compassLabelEl.textContent="Contract",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}update(t){this.renderStats(),this.updateComboDisplay();const e=Math.round(t.speedKmh);this.speedNumEl.textContent=String(e),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/160*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting);const i=t.passenger,n=Math.min(i.fareIndex+1,i.totalFares);this.fareProgressEl.textContent=`FARE ${n} / ${i.totalFares}`;const s=i.phase==="DROPOFF";this.objectiveBadgeEl.classList.toggle("dropoff",s),this.objectiveTextEl.textContent=i.phase==="COMPLETE"?"Shift complete":s?`Drop off · ${i.targetLabel}`:`Pickup · ${i.targetLabel}`;const o=i.targetX-t.taxiX,a=i.targetZ-t.taxiZ,l=Math.sin(t.taxiHeading),c=Math.cos(t.taxiHeading),d=o*l+a*c,h=o*-c+a*l,u=Math.atan2(h,d)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${u.toFixed(1)}deg)`;const p=this.compassArrowEl.querySelector("path");if(p&&p.setAttribute("fill",s?"#f5b942":"#4de3ff"),this.compassLabelEl.textContent=s?"Dropoff":"Pickup",this.compassDistEl.textContent=`${Math.round(i.distance)}m`,s){const g=Math.ceil(i.timerRemaining),x=String(Math.floor(g/60)).padStart(2,"0"),m=String(g%60).padStart(2,"0");this.timerPillEl.textContent=`${x}:${m}`,this.timerPillEl.classList.remove("hidden"),this.timerPillEl.classList.toggle("urgent",g<=10)}else this.timerPillEl.classList.add("hidden");this.slowdownPillEl.classList.toggle("visible",i.tooFastInZone)}}class Hx{id="ACT1_TAXI";deps;smokeTimer=0;ratingPenaltyCooldown=0;lightUpdateTimer=0;animTime=0;nearestLamps=[];constructor(t){this.deps=t}enter(){this.deps.passengers.setVisible(!0),this.reset(),this.deps.hud.showToast("Follow the cyan beam to pick up your first fare","info")}reset(){this.deps.taxi.reset(0,0,0),this.deps.cityChaos.reset(),this.deps.particles.clear(),this.deps.passengers.reset(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.smokeTimer=0,this.ratingPenaltyCooldown=0,this.updateStreetlightPool()}update(t){this.animTime+=t;const{input:e,taxi:i,city:n,cityChaos:s,particles:o,audio:a,passengers:l,cameraRig:c,hud:d,gameState:h}=this.deps;h.tickCombo(t);const u=e.getDriveInput(),p=i.update(t,u,n.aabbs);p.boostJustTriggered&&(a.playBoostWhoosh(),c.addShake(.22)),p.driftCompletedPoints>0&&(h.addComboScore("DRIFT",p.driftCompletedPoints,"gold"),a.playComboUp(h.combo)),p.isBoosting&&(o.emitExhaustFlame(p.rearLeftWorld.x,p.rearLeftWorld.y+.16,p.rearLeftWorld.z,i.vx,i.vz),o.emitExhaustFlame(p.rearRightWorld.x,p.rearRightWorld.y+.16,p.rearRightWorld.z,i.vx,i.vz)),s.updateDriving(t,i,p.isBoosting),this.ratingPenaltyCooldown>0&&(this.ratingPenaltyCooldown-=t);for(const x of p.collisions)if(o.emitCollisionSparks(x.point.x,.2,x.point.z,x.normal.x,x.normal.z),a.playCollision(x.impactSpeed),c.addShake(Math.min(1,x.impactSpeed/18)),l.notifyCollision(x.impactSpeed),h.events.emit("taxi:collision",{impactSpeed:x.impactSpeed,point:x.point,normal:x.normal}),x.impactSpeed>6.8&&this.ratingPenaltyCooldown<=0){const m=x.impactSpeed>15?-.35:-.2,f=h.adjustRating(m);this.ratingPenaltyCooldown=1,f<0&&(d.flashRating("hurt"),d.showToast(`Rough driving! Rating ${f.toFixed(1)} ★`,"warn"))}if(p.driftIntensity>.16&&p.speedMs>4){this.smokeTimer+=t;const x=.028;for(;this.smokeTimer>=x;)this.smokeTimer-=x,o.emitDriftSmoke(p.rearLeftWorld.x,p.rearLeftWorld.y,p.rearLeftWorld.z,i.vx,i.vz,p.driftIntensity),o.emitDriftSmoke(p.rearRightWorld.x,p.rearRightWorld.y,p.rearRightWorld.z,i.vx,i.vz,p.driftIntensity)}else this.smokeTimer=0;l.update(t,i.root.position,p.speedMs,x=>{i.setOccupied(x)}),this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.12,this.updateStreetlightPool()),a.updateVehicleAudio(p.speedKmh,Math.max(u.throttle,u.brake),p.driftIntensity,!0,p.isBoosting),c.updateChase(t,i.root.position,i.heading,p.speedMs,p.isBoosting);const g=l.getSnapshot(i.root.position);s.updateNavChevron(i.root.position,g.targetX,g.targetZ,g.phase==="DROPOFF"?16763210:5104639,this.animTime,g.phase!=="COMPLETE"),d.update({speedKmh:p.speedKmh,driftIntensity:p.driftIntensity,boostCharge:p.boostCharge,isBoosting:p.isBoosting,taxiHeading:i.heading,taxiX:i.root.position.x,taxiZ:i.root.position.z,passenger:g})}exit(){this.deps.passengers.setVisible(!1),this.deps.audio.updateVehicleAudio(0,0,0,!1)}updateStreetlightPool(){const t=this.deps.taxi.root.position.x,e=this.deps.taxi.root.position.z,i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],a=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:a*a+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}const bi=[{title:"Alleyway Snitch",location:"5th & Mercer",briefing:'"He sold your plate to the Syndicate. Park by the crimson beacon and finish it."',payout:150,weirdnessGain:2,ratingTag:"NO WITNESSES",parkX:0,parkZ:28,arenaX:0,arenaZ:48,cover:[{x:-4.2,z:42.5,w:2.4,h:1.25,d:1.3,kind:"crate"},{x:4.5,z:44.5,w:2.8,h:1.35,d:1.5,kind:"dumpster"},{x:-2,z:51.5,w:2.5,h:1.25,d:1.25,kind:"crate"},{x:5.2,z:53,w:2.2,h:1.2,d:1.2,kind:"crate"}],enemies:[{x:-3.8,z:46.5,hp:70},{x:3.8,z:47.2,hp:70},{x:.2,z:52.2,hp:80},{x:6.2,z:49.5,hp:65,isFlanker:!0}]},{title:"Neon Corner Ambush",location:"Velvet Crossroads",briefing:`"Five shooters waiting in the rain. Use the dumpsters—don't drop your stars."`,payout:250,weirdnessGain:2,ratingTag:"CLEAN HIT",parkX:30,parkZ:48,arenaX:48,arenaZ:48,cover:[{x:41.5,z:44.2,w:1.4,h:1.25,d:2.4,kind:"crate"},{x:42.5,z:52,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:48,z:46.5,w:2,h:1.25,d:1.4,kind:"crate"},{x:52.5,z:43.2,w:2.6,h:1.35,d:1.5,kind:"dumpster"},{x:53,z:52.8,w:2.2,h:1.25,d:1.4,kind:"crate"},{x:55.2,z:48,w:1.4,h:1.25,d:2.5,kind:"crate"}],enemies:[{x:45.2,z:43.5,hp:75},{x:45.8,z:53.2,hp:75},{x:50.8,z:45,hp:80,isFlanker:!0},{x:51.5,z:51.4,hp:80},{x:54,z:48,hp:90,isFlanker:!0}]},{title:"Syndicate Captain",location:"Midnight Plaza",briefing:'"The Captain himself. Four guards and a steel vest. Ends tonight."',payout:500,weirdnessGain:3,ratingTag:"5★ HITMAN",parkX:-30,parkZ:0,arenaX:-48,arenaZ:0,cover:[{x:-41.5,z:-3.8,w:1.4,h:1.25,d:2.6,kind:"crate"},{x:-41.5,z:4,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:-47.5,z:-5.2,w:2.4,h:1.25,d:1.4,kind:"crate"},{x:-47.5,z:5.2,w:2.4,h:1.25,d:1.4,kind:"crate"},{x:-53.2,z:-2.8,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:-53.2,z:2.8,w:1.5,h:1.35,d:2.8,kind:"dumpster"}],enemies:[{x:-45.5,z:-5.8,hp:85},{x:-45.5,z:5.8,hp:85},{x:-51.5,z:-5.2,hp:90,isFlanker:!0},{x:-51.5,z:5.2,hp:90,isFlanker:!0},{x:-52,z:0,hp:260,isBoss:!0}]}];function Vx(){return new Ce({uniforms:{uColor:{value:new Q(16723524)},uTime:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function Or(r,t,e,i,n,s,o,a){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,d=Math.abs(s)>1e-6?1/s:1e9,h=(o.minX-r)*l,u=(o.maxX-r)*l,p=(0-t)*c,g=(o.height-t)*c,x=(o.minZ-e)*d,m=(o.maxZ-e)*d,f=Math.max(Math.min(h,u),Math.min(p,g),Math.min(x,m)),y=Math.min(Math.max(h,u),Math.max(p,g),Math.max(x,m));return y>=0&&f<=y&&f<=a?f>=0?f:0:null}class Wx{id="ACT2_HITMAN";deps;worldGroup=new It;arenaGroup=new It;tracerGroup=new It;pickupGroup=new It;beaconGroup=new It;beaconBeamMat;beaconOuterRing;beaconOuterMat;beaconInnerRing;beaconInnerMat;beaconLight;weaponRoot=new It;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;phase="DRIVING";contractIndex=0;contractCleared=!1;enemies=[];coverAABBs=[];allSolidAABBs=[];tracers=[];cashPickups=[];barrels=[];hitstopTimer=0;playerX=0;playerZ=0;playerYaw=0;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;muzzleFlashTimer=0;fpsShakeTrauma=0;animTime=0;smokeTimer=0;lightUpdateTimer=0;ratingPenaltyCooldown=0;completeDelayTimer=-1;nearestLamps=[];tmpOrigin=new I;tmpDir=new I;tmpEnd=new I;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.arenaGroup),this.worldGroup.add(this.tracerGroup),this.worldGroup.add(this.pickupGroup),this.beaconBeamMat=Vx();const e=new L(new Lt(.65,1.5,18,24,1,!0),this.beaconBeamMat);e.position.y=9,this.beaconGroup.add(e),this.beaconOuterMat=new kt({color:16723524,transparent:!0,opacity:.62,side:Me,blending:ve,depthWrite:!1}),this.beaconOuterRing=new L(new Pi(4.1,4.55,40),this.beaconOuterMat),this.beaconOuterRing.rotation.x=-Math.PI/2,this.beaconOuterRing.position.y=.08,this.beaconGroup.add(this.beaconOuterRing),this.beaconInnerMat=new kt({color:16739194,transparent:!0,opacity:.32,side:Me,blending:ve,depthWrite:!1}),this.beaconInnerRing=new L(new Pi(2.9,3.08,40),this.beaconInnerMat),this.beaconInnerRing.rotation.x=-Math.PI/2,this.beaconInnerRing.position.y=.085,this.beaconGroup.add(this.beaconInnerRing),this.beaconLight=new yi(16723524,14,20,1.7),this.beaconLight.position.y=2.6,this.beaconGroup.add(this.beaconLight),this.worldGroup.add(this.beaconGroup),this.deps.scene.add(this.worldGroup);const{muzzleFlash:i,muzzleLight:n}=this.buildTommyGunViewmodel();this.muzzleFlashMesh=i,this.muzzleLight=n,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGunViewmodel(){const t=new at({color:2501688,roughness:.32,metalness:.82}),e=new at({color:1448226,roughness:.45,metalness:.72}),i=new at({color:6042653,roughness:.62,metalness:.08}),n=new at({color:13935690,roughness:.35,metalness:.8}),s=new L(new it(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const o=new L(new Lt(.018,.022,.46,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.012,-.5),this.weaponRoot.add(o);for(let y=0;y<6;y++){const v=new L(new Lt(.026,.026,.012,10),t);v.rotation.x=Math.PI/2,v.position.set(0,.012,-.34-y*.026),this.weaponRoot.add(v)}const a=new L(new Lt(.024,.024,.075,10),t);a.rotation.x=Math.PI/2,a.position.set(0,.012,-.74),this.weaponRoot.add(a);const l=new L(new Lt(.095,.095,.072,16),e);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new L(new Lt(.025,.025,.078,12),n);c.rotation.x=Math.PI/2,c.position.set(0,-.11,-.2),this.weaponRoot.add(c);const d=new L(new it(.068,.11,.28),i);d.position.set(0,-.04,.2),d.rotation.x=-.14,this.weaponRoot.add(d);const h=new L(new it(.044,.135,.055),i);h.position.set(0,-.095,-.46),h.rotation.x=.2,this.weaponRoot.add(h);const u=new L(new it(.012,.036,.018),n);u.position.set(0,.052,-.71),this.weaponRoot.add(u);const p=new L(new it(.055,.025,.022),t);p.position.set(0,.058,.06),this.weaponRoot.add(p);const g=new Ki(.14,0),x=new kt({color:16765546,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}),m=new L(g,x);m.scale.set(.95,.95,2.2),m.position.set(0,.012,-.82),m.visible=!1,this.weaponRoot.add(m);const f=new yi(16758861,0,8.5,2);return f.position.set(0,.04,-.9),this.weaponRoot.add(f),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:m,muzzleLight:f}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.hud.showDialogue("Act II · The Setup",bi[0].briefing),this.deps.hud.showToast("Drive to the crimson contract beacon","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateShootoutTension(!1,0),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearDynamicEntities()}reset(){this.clearDynamicEntities(),this.contractIndex=0,this.contractCleared=!1,this.phase="DRIVING",this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.completeDelayTimer=-1,this.ratingPenaltyCooldown=0,this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=56,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.taxi.reset(0,0,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.deps.hud.setFlatlinedVisible(!1),this.setupContract(0),this.updateStreetlightPool()}getSnapshot(){const t=bi[Math.min(this.contractIndex,bi.length-1)],e=this.deps.taxi.root.position,i=this.phase==="DRIVING",n=i?t.parkX:this.contractCleared?e.x:t.arenaX,s=i?t.parkZ:this.contractCleared?e.z:t.arenaZ,o=i?e.x:this.playerX,a=i?e.z:this.playerZ,l=Math.hypot(o-n,a-s),c=i&&Math.hypot(e.x-t.parkX,e.z-t.parkZ)<=9.5&&this.deps.taxi.getSpeedMs()<12.5,d=this.phase==="ON_FOOT"&&this.contractCleared&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<=6.2,h=c?"PRESS [E] TO EXIT CAB":d?"PRESS [E] TO RETURN TO CAB":"";let u=0;for(const p of this.enemies)p.alive&&u++;return{phase:this.phase,contractIndex:this.contractIndex,totalContracts:bi.length,contractTitle:t.title,contractLocation:t.location,targetX:n,targetZ:s,distance:l,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,targetsRemaining:u,contractCleared:this.contractCleared,canToggleCab:c||d,promptText:h,speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:e.x,taxiZ:e.z,boostCharge:this.deps.taxi.boostCharge,isBoosting:this.deps.taxi.isBoosting,overdriveRemaining:this.deps.gameState.overdriveRemaining}}clearDynamicEntities(){this.arenaGroup.clear(),this.tracerGroup.clear(),this.pickupGroup.clear(),this.enemies.length=0,this.coverAABBs.length=0,this.tracers.length=0,this.cashPickups.length=0,this.barrels.length=0,this.rebuildSolidAABBs()}rebuildSolidAABBs(){this.allSolidAABBs=[...this.deps.city.aabbs,...this.coverAABBs]}setupContract(t){this.clearDynamicEntities(),this.contractIndex=t,this.contractCleared=!1;const e=bi[t];this.beaconGroup.position.set(e.parkX,0,e.parkZ),this.beaconGroup.visible=!0;const i=new at({color:6111529,roughness:.78,metalness:.08}),n=new at({color:3876888,roughness:.82,metalness:.1}),s=new at({color:2507068,roughness:.56,metalness:.45}),o=new at({color:1448224,roughness:.7,metalness:.25});for(const u of e.cover){const p=new L(new it(u.w,u.h,u.d),u.kind==="dumpster"?s:i);p.position.set(u.x,u.h*.5,u.z),p.castShadow=!0,p.receiveShadow=!0,this.arenaGroup.add(p);const g=new L(new it(u.w+.1,.12,u.d+.1),u.kind==="dumpster"?o:n);g.position.set(u.x,u.h+.04,u.z),this.arenaGroup.add(g),this.coverAABBs.push({minX:u.x-u.w*.5,maxX:u.x+u.w*.5,minZ:u.z-u.d*.5,maxZ:u.z+u.d*.5,height:u.h})}this.rebuildSolidAABBs();for(const u of e.enemies)this.spawnMobster(u);const a=new Lt(.46,.48,1.15,12),l=new at({color:13378088,emissive:new Q(5900296),emissiveIntensity:.45,roughness:.42,metalness:.35}),c=new Lt(.49,.49,.16,12),d=new kt({color:16765514}),h=[[e.arenaX-3.2,e.arenaZ-1.5],[e.arenaX+3.2,e.arenaZ-.8],[e.arenaX+.5,e.arenaZ+2.8]];for(const[u,p]of h){const g=new L(a,l);g.position.set(u,.58,p),g.castShadow=!0;const x=new L(c,d);x.position.y=.08,g.add(x),this.arenaGroup.add(g),this.barrels.push({mesh:g,x:u,z:p,exploded:!1})}}spawnMobster(t){const e=new It,i=t.isBoss?1.24:1,n=new at({color:t.isBoss?3872032:1580070,roughness:.62,metalness:.18}),s=new at({color:t.isBoss?7022645:2765122,emissive:new Q(t.isBoss?3804182:725019),emissiveIntensity:.45,roughness:.55}),o=new kt({color:16723524}),a=new at({color:1843240,roughness:.35,metalness:.8}),l=new L(new Lt(.28,.44,1.38,10),n);l.position.y=.69,l.castShadow=!0,e.add(l);const c=new L(new it(.76,.24,.34),s);c.position.y=1.28,c.castShadow=!0,e.add(c);const d=new L(new Oe(.2,10,10),n);d.position.y=1.56,e.add(d);const h=new Oe(.036,6,6),u=new L(h,o);u.position.set(.075,1.58,.17),e.add(u);const p=new L(h,o);p.position.set(-.075,1.58,.17),e.add(p);const g=new L(new Lt(.35,.35,.045,12),s);g.position.y=1.69,e.add(g);const x=new L(new Lt(.18,.22,.18,10),n);x.position.y=1.79,e.add(x);const m=new L(new it(.09,.11,.68),a);m.position.set(-.34,1.18,.34),e.add(m);const f=new L(new Oe(.12,8,8),new kt({color:16755251,transparent:!0,opacity:.95,blending:ve}));f.position.set(-.34,1.18,.72),f.visible=!1,e.add(f);let y,v;if(t.isBoss){y=new It,y.position.set(0,2.25,0);const _=new L(new Fe(1.35,.16),new kt({color:724502,side:Me}));y.add(_),v=new L(new Fe(1.26,.1),new kt({color:16723524,side:Me})),v.position.z=.01,y.add(v),e.add(y)}e.scale.setScalar(i),e.position.set(t.x,0,t.z),this.arenaGroup.add(e),this.enemies.push({group:e,muzzleGlint:f,muzzleWorld:new I,hpBarFill:v,hpBarGroup:y,x:t.x,z:t.z,hp:t.hp,maxHp:t.hp,alive:!0,isBoss:!!t.isBoss,isFlanker:!!t.isFlanker,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.5,fireCooldown:.9+Math.random()*1.1,telegraphTimer:0,deathTilt:0,flashTimer:0,bodyMat:n})}handleInteract(){if(this.deps.gameState.state!=="ACT2_HITMAN"||this.phase==="DEAD")return;const t=bi[this.contractIndex],e=this.deps.taxi.root.position;this.phase==="DRIVING"?Math.hypot(e.x-t.parkX,e.z-t.parkZ)<=9.5&&this.deps.taxi.getSpeedMs()<12.5&&this.exitCab():this.phase==="ON_FOOT"&&this.contractCleared&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<=6.2&&this.returnToCab()}exitCab(){const t=bi[this.contractIndex],e=this.deps.taxi;e.vx=0,e.vz=0,e.forwardSpeed=0,e.lateralSpeed=0,e.driftIntensity=0;const i=Math.cos(e.heading),n=-Math.sin(e.heading);this.playerX=e.root.position.x+i*2.5,this.playerZ=e.root.position.z+n*2.5,this.resolveCircleCollisions(.55);const s=t.arenaX-this.playerX,o=t.arenaZ-this.playerZ;this.playerYaw=Math.atan2(-s,-o),this.playerPitch=0,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=66,this.deps.camera.updateProjectionMatrix(),this.phase="ON_FOOT",this.beaconGroup.visible=!1,this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas),this.deps.hud.showToast("Eliminate all targets · Left Click Shoot · F Reload","warn")}returnToCab(){if(this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.phase="DRIVING",this.deps.camera.fov=56,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.contractIndex+1>=bi.length){this.deps.hud.showToast("All contracts cleared — something watches from above...","gold"),this.deps.gameState.triggerNextActTeaser();return}this.setupContract(this.contractIndex+1);const t=bi[this.contractIndex];this.deps.hud.showDialogue(`Contract ${this.contractIndex+1} · ${t.title}`,t.briefing),this.deps.hud.showToast(`Head to ${t.location} (crimson beacon)`,"warn")}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT2_HITMAN"||this.phase!=="ON_FOOT"||t.button===0&&(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT2_HITMAN"||this.phase!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.25,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.phase!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;if(this.ammo<=0){this.startReload();return}const t=this.deps.gameState.overdriveRemaining>0;t||this.ammo--,this.fireCooldown=t?.058:.11,this.muzzleFlashTimer=.05,this.recoilKick=Math.min(.12,this.recoilKick+(t?.048:.072)),this.recoilPitch+=(t?.011:.018)+(Math.random()-.5)*.004,this.fpsShakeTrauma=Math.min(.7,this.fpsShakeTrauma+.25),this.deps.audio.playGunshot();const e=Math.cos(this.playerYaw),i=-Math.sin(this.playerYaw),n=this.muzzleTipAnchor.getWorldPosition(new I);this.deps.particles.emitShellSpark(n.x-this.tmpDir.x*.2,n.y-.04,n.z-this.tmpDir.z*.2,e,i),!t&&this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);let s=90;for(const h of this.allSolidAABBs){const u=Or(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,h,s);u!==null&&u<s&&(s=u)}let o=null,a=s,l=!1;for(const h of this.enemies){if(!h.alive)continue;const u=h.isBoss?1.24:1,p=.52*u,g=1.92*u,x=this.tmpOrigin.x-h.x,m=this.tmpOrigin.z-h.z,f=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(f<1e-6)continue;const y=2*(x*this.tmpDir.x+m*this.tmpDir.z),v=x*x+m*m-p*p,_=y*y-4*f*v;if(_<0)continue;const R=(-y-Math.sqrt(_))/(2*f);if(R<0||R>=a)continue;const E=this.tmpOrigin.y+this.tmpDir.y*R;E>=0&&E<=g&&(a=R,o=h,l=E>=1.38*u)}let c=null;for(const h of this.barrels){if(h.exploded)continue;const u=this.tmpOrigin.x-h.x,p=this.tmpOrigin.y-.6,g=this.tmpOrigin.z-h.z,x=u*this.tmpDir.x+p*this.tmpDir.y+g*this.tmpDir.z,m=u*u+p*p+g*g-.72*.72,f=x*x-m;if(f>=0){const y=-x-Math.sqrt(f);y>=0&&y<a&&(a=y,c=h,o=null)}}const d=this.muzzleTipAnchor.getWorldPosition(new I);if(c)this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,a),this.detonateBarrel(c);else if(o){this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,a);const h=l?58:30;this.damageMobster(o,h,this.tmpEnd,-this.tmpDir.x,-this.tmpDir.z,l)}else this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,s),this.deps.cityChaos.hitPropByRay(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,s),s<89.5&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.55),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z);this.spawnTracer(d,this.tmpEnd,t?3532543:16769126,.085,t?.032:.024)}detonateBarrel(t){t.exploded=!0,t.mesh.visible=!1,this.hitstopTimer=.062,this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.72),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(t.x,.9,t.z,1,.52,.14,34),this.deps.gameState.addComboScore("BOOM",300,"crimson");const e=new I(t.x,1,t.z);for(const i of this.enemies){if(!i.alive)continue;const n=Math.hypot(i.x-t.x,i.z-t.z);if(n<7.8){const s=n>.01?(t.x-i.x)/n:1,o=n>.01?(t.z-i.z)/n:0;this.damageMobster(i,120,e,s,o,!1)}}}damageMobster(t,e,i,n,s,o=!1){if(t.hp-=e,t.flashTimer=.09,t.x-=n*.45,t.z-=s*.45,t.group.position.set(t.x,0,t.z),this.deps.particles.emitBloodBurst(i.x,i.y,i.z,n,s),this.deps.audio.playHitMarker(),t.hpBarFill){const l=Math.max(0,t.hp/t.maxHp);t.hpBarFill.scale.x=Math.max(.001,l),t.hpBarFill.position.x=-(1-l)*.63}const a=t.hp<=0;if(this.deps.hud.triggerHitMarker(a),a&&t.alive){t.alive=!1,t.muzzleGlint.visible=!1,t.hpBarGroup&&(t.hpBarGroup.visible=!1),this.hitstopTimer=Math.max(this.hitstopTimer,.042),this.fpsShakeTrauma=Math.min(.85,this.fpsShakeTrauma+.28);const l=t.isBoss?"OVERKILL":o?"HEADSHOT":"KILL",c=t.isBoss?500:o?300:200;this.deps.gameState.addComboScore(l,c,t.isBoss?"crimson":"gold"),this.deps.audio.playComboUp(this.deps.gameState.combo),this.spawnCashPickup(t.x,t.z,t.isBoss?120:35),(Math.random()<.45||t.isBoss)&&this.deps.cityChaos.spawnPickup(t.x+.6,t.z+.4),this.enemies.filter(h=>h.alive).length===0&&this.onContractCleared()}}onContractCleared(){this.contractCleared=!0;const t=bi[this.contractIndex];this.deps.gameState.addCash(t.payout),this.deps.gameState.contractsCompleted=this.contractIndex+1,this.deps.gameState.incrementWeirdness(t.weirdnessGain),this.deps.gameState.ratingTag=t.ratingTag,this.hp=Math.min(this.maxHp,this.hp+35),this.deps.audio.playDropoff(),this.deps.hud.flashRating("boost"),this.deps.hud.showToast(`Contract clear · +$${t.payout} · ${t.ratingTag} · Return to cab [E]`,"gold")}spawnCashPickup(t,e,i){const n=new L(new it(.42,.14,.24),new at({color:5698189,emissive:new Q(2278750),emissiveIntensity:1.5,roughness:.3}));n.position.set(t,.45,e),this.pickupGroup.add(n),this.cashPickups.push({mesh:n,x:t,z:e,value:i,collected:!1,phase:Math.random()*Math.PI*2})}spawnTracer(t,e,i,n,s){const o=new I().subVectors(e,t),a=o.length();if(a<.1)return;const l=new kt({color:i,transparent:!0,opacity:.92,blending:ve,depthWrite:!1}),c=new Lt(s,s,a,5,1,!0),d=new L(c,l);d.position.copy(t).addScaledVector(o,.5),d.quaternion.setFromUnitVectors(de.DEFAULT_UP,o.normalize()),this.tracerGroup.add(d),this.tracers.push({mesh:d,life:0,maxLife:n,mat:l})}update(t){if(this.animTime+=t,this.deps.gameState.tickCombo(t),this.beaconBeamMat.uniforms.uTime.value=this.animTime,this.hitstopTimer>0){this.hitstopTimer-=t,this.deps.hud.updateAct2(this.getSnapshot());return}const e=t,i=Math.sin(this.animTime*3.8);this.beaconOuterRing.scale.setScalar(.95+i*.06),this.beaconOuterMat.opacity=.48+i*.16,this.beaconInnerRing.scale.setScalar(.93+Math.sin(this.animTime*3.8+1.2)*.07),this.updateTracers(e),this.updateCashPickups(e),this.phase==="DRIVING"?this.updateDrivingPhase(e):this.phase==="ON_FOOT"?this.updateOnFootPhase(e):(this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateShootoutTension(!1,e)),this.completeDelayTimer>0&&(this.completeDelayTimer-=e,this.completeDelayTimer<=0&&this.deps.gameState.triggerNextActTeaser()),this.deps.hud.updateAct2(this.getSnapshot())}updateDrivingPhase(t){const{input:e,taxi:i,cityChaos:n,particles:s,audio:o,cameraRig:a,hud:l,gameState:c}=this.deps;o.updateShootoutTension(!1,t);const d=e.getDriveInput(),h=i.update(t,d,this.allSolidAABBs);h.boostJustTriggered&&(o.playBoostWhoosh(),a.addShake(.22)),h.driftCompletedPoints>0&&(c.addComboScore("DRIFT",h.driftCompletedPoints,"gold"),o.playComboUp(c.combo)),h.isBoosting&&(s.emitExhaustFlame(h.rearLeftWorld.x,h.rearLeftWorld.y+.16,h.rearLeftWorld.z,i.vx,i.vz),s.emitExhaustFlame(h.rearRightWorld.x,h.rearRightWorld.y+.16,h.rearRightWorld.z,i.vx,i.vz)),n.updateDriving(t,i,h.isBoosting);const u=bi[this.contractIndex];n.updateNavChevron(i.root.position,u.parkX,u.parkZ,16723524,this.animTime,!0),this.ratingPenaltyCooldown>0&&(this.ratingPenaltyCooldown-=t);for(const p of h.collisions)if(s.emitCollisionSparks(p.point.x,.2,p.point.z,p.normal.x,p.normal.z),o.playCollision(p.impactSpeed),a.addShake(Math.min(1,p.impactSpeed/18)),p.impactSpeed>6.8&&this.ratingPenaltyCooldown<=0){const g=c.adjustRating(-.15);this.ratingPenaltyCooldown=1,g<0&&l.flashRating("hurt")}if(h.driftIntensity>.16&&h.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,s.emitDriftSmoke(h.rearLeftWorld.x,h.rearLeftWorld.y,h.rearLeftWorld.z,i.vx,i.vz,h.driftIntensity),s.emitDriftSmoke(h.rearRightWorld.x,h.rearRightWorld.y,h.rearRightWorld.z,i.vx,i.vz,h.driftIntensity);else this.smokeTimer=0;this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.12,this.updateStreetlightPool()),o.updateVehicleAudio(h.speedKmh,Math.max(d.throttle,d.brake),h.driftIntensity,!0,h.isBoosting),a.updateChase(t,i.root.position,i.heading,h.speedMs,h.isBoosting)}updateOnFootPhase(t){const{input:e,camera:i,audio:n,cityChaos:s,gameState:o,hud:a}=this.deps;n.updateVehicleAudio(0,0,0,!1),n.updateShootoutTension(!this.contractCleared,t),s.updateNavChevron(this.deps.taxi.root.position,0,0,16723524,this.animTime,!1),s.updateOnFoot(t,this.playerX,this.playerZ,w=>{w==="REPAIR"?(this.hp=Math.min(this.maxHp,this.hp+35),a.showToast("REPAIR +35 HP","gold")):w==="AMMO"?(this.ammo=this.maxAmmo,this.reloadTimer=0,a.showToast("AMMO REFILLED!","gold")):(o.overdriveRemaining=7,a.showToast("OVERDRIVE! 2x FIRE RATE","info"))});const{dx:l,dy:c}=e.consumeMouseDelta(),d=.0022;this.playerYaw-=l*d,this.playerPitch=Math.max(-.85,Math.min(.85,this.playerPitch-c*d));const h=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),u=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),p=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),g=p?9.2:5.6;let x=-Math.sin(this.playerYaw)*h+Math.cos(this.playerYaw)*u,m=-Math.cos(this.playerYaw)*h-Math.sin(this.playerYaw)*u;const f=Math.hypot(x,m);f>1e-4&&(x=x/f*g,m=m/f*g,this.bobPhase+=t*(p?13:8.5)),this.playerX+=x*t,this.playerZ+=m*t,this.resolveCircleCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-l*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(c*4e-4-this.swayY)*(1-Math.exp(-12*t));const y=f>1e-4?Math.cos(this.bobPhase*.5)*.012:0,v=f>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,_=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.25)*Math.PI):0;this.weaponRoot.position.set(.28+y+this.swayX,-.26-v+this.swayY-_*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-_*.65,this.swayX*2,_*.35);let R=0,E=0;if(this.fpsShakeTrauma>.001){const w=this.fpsShakeTrauma*this.fpsShakeTrauma*.12;R=(Math.random()*2-1)*w,E=(Math.random()*2-1)*w,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+R,1.65+v*.6+E,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,i.rotation.z=0,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ)),this.updateEnemies(t)}updateEnemies(t){const e=this.deps.camera.position;for(const i of this.enemies){if(i.flashTimer>0&&(i.flashTimer-=t,i.bodyMat.emissive.setHex(i.flashTimer>0?16729156:i.isBoss?3804182:0)),!i.alive){i.deathTilt<Math.PI/2-.05&&(i.deathTilt=Math.min(Math.PI/2-.05,i.deathTilt+t*4.5),i.group.rotation.x=-i.deathTilt,i.group.position.y=Math.sin(i.deathTilt)*.2);continue}const n=this.playerX-i.x,s=this.playerZ-i.z,o=Math.hypot(n,s);o>.01&&(i.group.rotation.y=Math.atan2(n,s)),i.hpBarGroup&&i.hpBarGroup.lookAt(e),i.strafeTimer-=t,i.strafeTimer<=0&&(i.strafeDir*=-1,i.strafeTimer=1.2+Math.random()*1.4);const a=i.isFlanker?3.2:i.isBoss?1.8:2.1,l=o>.01?n/o:0,c=o>.01?s/o:1,d=-c*i.strafeDir,h=l*i.strafeDir,u=i.x,p=i.z;i.x+=d*a*t,i.z+=h*a*t,i.isFlanker&&o>11&&(i.x+=l*2.2*t,i.z+=c*2.2*t);for(const g of this.allSolidAABBs){const x=Math.max(g.minX,Math.min(i.x,g.maxX)),m=Math.max(g.minZ,Math.min(i.z,g.maxZ)),f=i.x-x,y=i.z-m;if(f*f+y*y<.65*.65){i.x=u,i.z=p,i.strafeDir*=-1;break}}i.group.position.set(i.x,0,i.z),this.phase==="ON_FOOT"&&o<34&&(i.telegraphTimer>0?(i.telegraphTimer-=t,i.muzzleGlint.visible=!0,i.telegraphTimer<=0&&(i.muzzleGlint.visible=!1,this.enemyFire(i),i.fireCooldown=i.isBoss?.68:1.35+Math.random()*.9)):(i.fireCooldown-=t,i.fireCooldown<=0&&this.hasLineOfSight(i.x,1.35,i.z,this.playerX,1.35,this.playerZ)&&(i.telegraphTimer=.32)))}}hasLineOfSight(t,e,i,n,s,o){const a=n-t,l=s-e,c=o-i,d=Math.hypot(a,l,c);if(d<.1)return!0;const h=a/d,u=l/d,p=c/d;for(const g of this.allSolidAABBs)if(Or(t,e,i,h,u,p,g,d-.3)!==null)return!1;return!0}enemyFire(t){t.muzzleGlint.getWorldPosition(t.muzzleWorld),this.deps.audio.playEnemyShot();const e=t.isBoss?.05:.095,i=this.playerX+(Math.random()-.5)*e*14,n=1.25+(Math.random()-.5)*.6,s=this.playerZ+(Math.random()-.5)*e*14,o=i-t.muzzleWorld.x,a=n-t.muzzleWorld.y,l=s-t.muzzleWorld.z,c=Math.hypot(o,a,l);if(c<.1)return;const d=o/c,h=a/c,u=l/c;let p=c,g=!1;for(const m of this.allSolidAABBs){const f=Or(t.muzzleWorld.x,t.muzzleWorld.y,t.muzzleWorld.z,d,h,u,m,p);f!==null&&f<p&&(p=f,g=!0)}const x=new I(t.muzzleWorld.x+d*p,t.muzzleWorld.y+h*p,t.muzzleWorld.z+u*p);this.spawnTracer(t.muzzleWorld,x,16742178,.12,.022),!g&&Math.hypot(x.x-this.playerX,x.z-this.playerZ)<1.15&&this.damagePlayer(t.isBoss?14:8)}damagePlayer(t){this.phase==="ON_FOOT"&&(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.42),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.phase="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0)))}resolveCircleCollisions(t){const e=[...this.allSolidAABBs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),o=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),a=this.playerX-s,l=this.playerZ-o,c=a*a+l*l;if(!(c>=t*t))if(c>1e-6){const d=Math.sqrt(c),h=t-d;this.playerX+=a/d*h,this.playerZ+=l/d*h}else this.playerX+=t}}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}updateCashPickups(t){for(const e of this.cashPickups)e.collected||(e.phase+=t*3.5,e.mesh.position.y=.48+Math.sin(e.phase)*.14,e.mesh.rotation.y+=t*1.8,this.phase==="ON_FOOT"&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<2.2&&(e.collected=!0,e.mesh.visible=!1,this.deps.gameState.addCash(e.value),this.deps.audio.playCashPickup(),this.deps.hud.showToast(`+$${e.value} cash drop`,"gold")))}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],a=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:a*a+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}const Be={x:0,y:17.5,z:8},Xx=[{x:-9.5,z:8},{x:9.5,z:8},{x:0,z:22}];function Ec(r,t){return new Ce({uniforms:{uColor:{value:new Q(r)},uOpacity:{value:t},uTime:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function qx(r,t){return new Ce({uniforms:{uTime:{value:0},uColorA:{value:new Q(r)},uColorB:{value:new Q(t)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function Yx(r,t,e,i,n,s,o,a){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,d=Math.abs(s)>1e-6?1/s:1e9,h=(o.minX-r)*l,u=(o.maxX-r)*l,p=(0-t)*c,g=(o.height-t)*c,x=(o.minZ-e)*d,m=(o.maxZ-e)*d,f=Math.max(Math.min(h,u),Math.min(p,g),Math.min(x,m)),y=Math.min(Math.max(h,u),Math.max(p,g),Math.max(x,m));return y>=0&&f<=y&&f<=a?f>=0?f:0:null}class Kx{id="ACT3_UFO";deps;worldGroup=new It;dynamicGroup=new It;tracerGroup=new It;ufoGroup=new It;ufoSpinRing=new It;ufoCoreMesh;ufoCoreMat;ufoTractorMat;ufoLight;ufoHp=360;ufoMaxHp=360;ufoCoreFlash=0;portalGroup=new It;portalMats=[];bossGroup=new It;bossCoatMat;bossMuzzleGlint;bossX=0;bossZ=18;bossHp=560;bossMaxHp=560;bossAlive=!1;bossFlash=0;bossFireCooldown=1.6;bossTelegraph=0;bossSummonCooldown=6.5;bossShockwaveCooldown=5;bossStrafeDir=1;bossDeathTilt=0;weaponRoot=new It;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;pylons=[];minions=[];lasers=[];shockwaves=[];tracers=[];cashBills=[];barrels=[];hitstopTimer=0;mode="DRIVING";stage="INVASION";alienMix=0;lightning=0;lightningTimer=3;glitchIntensity=0;victoryTimer=-1;laserCooldown=2.8;ratingGagTimer=4;ratingGagIndex=0;elapsed=0;playerX=0;playerZ=-20;playerYaw=Math.PI;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;muzzleFlashTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;fpsShakeTrauma=0;smokeTimer=0;lightUpdateTimer=0;nearestLamps=[];tmpOrigin=new I;tmpDir=new I;tmpEnd=new I;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.dynamicGroup),this.worldGroup.add(this.tracerGroup),this.worldGroup.add(this.portalGroup);const e=new at({color:3885145,roughness:.28,metalness:.85,envMapIntensity:1.4}),i=new L(new Lt(7.8,12.2,2.3,32),e);i.castShadow=!0,this.ufoGroup.add(i);const n=new L(new qs(11.8,.55,10,32),e);n.rotation.x=Math.PI/2,n.position.y=-.95,this.ufoGroup.add(n);const s=new L(new Oe(5.2,24,16,0,Math.PI*2,0,Math.PI/2),new ri({color:2112306,emissive:new Q(669730),emissiveIntensity:.85,roughness:.14,metalness:.3,clearcoat:1}));s.position.y=1.1,this.ufoGroup.add(s);const o=new Oe(.45,8,8),a=new kt({color:2686873}),l=new kt({color:16727462});for(let M=0;M<16;M++){const C=M/16*Math.PI*2,N=new L(o,M%2===0?a:l);N.position.set(Math.cos(C)*11.4,-.78,Math.sin(C)*11.4),this.ufoSpinRing.add(N)}this.ufoGroup.add(this.ufoSpinRing),this.ufoCoreMat=new at({color:7403775,emissive:new Q(2879231),emissiveIntensity:2.2,roughness:.2}),this.ufoCoreMesh=new L(new Oe(2.35,16,12),this.ufoCoreMat),this.ufoCoreMesh.position.y=-1.75,this.ufoGroup.add(this.ufoCoreMesh),this.ufoTractorMat=Ec(2686873,.22);const c=new L(new Lt(2.6,8.8,17.5,28,1,!0),this.ufoTractorMat);c.position.y=-10,this.ufoGroup.add(c),this.ufoLight=new yi(2686873,28,42,1.5),this.ufoLight.position.y=-3,this.ufoGroup.add(this.ufoLight),this.ufoGroup.position.set(Be.x,Be.y,Be.z),this.worldGroup.add(this.ufoGroup),this.bossCoatMat=new at({color:2102566,roughness:.56,metalness:.25});const d=new at({color:5185078,emissive:new Q(2624022),emissiveIntensity:.5,roughness:.45}),h=new at({color:16103746,roughness:.28,metalness:.85}),u=new L(new Lt(.62,.96,2.55,12),this.bossCoatMat);u.position.y=1.28,u.castShadow=!0,this.bossGroup.add(u);const p=new L(new it(1.75,.55,.78),d);p.position.y=2.4,p.castShadow=!0,this.bossGroup.add(p);const g=new L(new Oe(.42,12,12),this.bossCoatMat);g.position.y=2.98,this.bossGroup.add(g);const x=new kt({color:16762939});for(const M of[-.15,.15]){const C=new L(new Oe(.075,8,8),x);C.position.set(M,3.02,.35),this.bossGroup.add(C)}const m=new L(new Lt(.035,.035,.34,8),new at({color:6042653,roughness:.8}));m.rotation.x=Math.PI/2,m.position.set(.18,2.84,.44),this.bossGroup.add(m);const f=new L(new Oe(.055,8,8),new kt({color:16734754}));f.position.set(.18,2.84,.62),this.bossGroup.add(f);const y=new L(new Lt(.95,.95,.09,16),d);y.position.y=3.24,this.bossGroup.add(y);const v=new L(new Lt(.42,.52,.42,12),this.bossCoatMat);v.position.y=3.46,this.bossGroup.add(v);const _=new L(new Lt(.48,.49,.09,12),h);_.position.y=3.31,this.bossGroup.add(_);const R=new L(new it(.22,.28,1.85),h);R.position.set(-.78,2.05,.88),this.bossGroup.add(R);const E=new L(new Lt(.26,.26,.18,12),d);E.rotation.x=Math.PI/2,E.position.set(-.78,1.78,.95),this.bossGroup.add(E),this.bossMuzzleGlint=new L(new Oe(.26,8,8),new kt({color:16762939,transparent:!0,opacity:.95,blending:ve})),this.bossMuzzleGlint.position.set(-.78,2.05,1.85),this.bossMuzzleGlint.visible=!1,this.bossGroup.add(this.bossMuzzleGlint),this.bossGroup.visible=!1,this.worldGroup.add(this.bossGroup);const w=[{x:0,y:2.6,z:19.5,r:3.1,cA:16723622,cB:3532543},{x:-12,y:2.1,z:12,r:2.2,cA:2686873,cB:9125375},{x:12,y:2.1,z:12,r:2.2,cA:16755234,cB:16723594}];for(const M of w){const C=qx(M.cA,M.cB);this.portalMats.push(C);const N=new L(new Fe(M.r*2,M.r*2),C);N.position.set(M.x,M.y,M.z),this.portalGroup.add(N)}this.portalGroup.visible=!1,this.deps.scene.add(this.worldGroup);const{muzzleFlash:A,muzzleLight:S}=this.buildTommyGun();this.muzzleFlashMesh=A,this.muzzleLight=S,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGun(){const t=new at({color:2501688,roughness:.32,metalness:.82}),e=new at({color:1448226,roughness:.45,metalness:.72}),i=new at({color:6042653,roughness:.62,metalness:.08}),n=new at({color:13935690,roughness:.35,metalness:.8}),s=new L(new it(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const o=new L(new Lt(.018,.022,.46,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.012,-.5),this.weaponRoot.add(o);for(let p=0;p<6;p++){const g=new L(new Lt(.026,.026,.012,10),t);g.rotation.x=Math.PI/2,g.position.set(0,.012,-.34-p*.026),this.weaponRoot.add(g)}const a=new L(new Lt(.095,.095,.072,16),e);a.rotation.x=Math.PI/2,a.position.set(0,-.11,-.2),this.weaponRoot.add(a);const l=new L(new Lt(.025,.025,.078,12),n);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new L(new it(.044,.135,.055),i);c.position.set(0,-.095,-.46),c.rotation.x=.2,this.weaponRoot.add(c);const d=new L(new it(.012,.036,.018),n);d.position.set(0,.052,-.71),this.weaponRoot.add(d);const h=new L(new Ki(.14,0),new kt({color:16765546,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}));h.scale.set(.95,.95,2.2),h.position.set(0,.012,-.82),h.visible=!1,this.weaponRoot.add(h);const u=new yi(16758861,0,8.5,2);return u.position.set(0,.04,-.9),this.weaponRoot.add(u),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:h,muzzleLight:u}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.audio.playAlienHorn(),this.deps.hud.showDialogue("Act III · First Contact",'"The sky just tore open over 5th & Mercer. Exit the cab [E] and shatter the 3 cyan pylons!"'),this.deps.hud.showToast("FIRST CONTACT — Dodge orbital lasers or press [E] to fight","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateUfoHum(!1,0),this.deps.onAtmosphereChange(0,0,0),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearEntities()}reset(){this.clearEntities(),this.mode="DRIVING",this.stage="INVASION",this.alienMix=.35,this.lightning=0,this.lightningTimer=2.8,this.glitchIntensity=0,this.victoryTimer=-1,this.laserCooldown=2.6,this.ufoHp=this.ufoMaxHp,this.ufoCoreFlash=0,this.ufoGroup.visible=!0,this.ufoGroup.position.set(Be.x,Be.y,Be.z),this.portalGroup.visible=!1,this.bossGroup.visible=!1,this.bossAlive=!1,this.bossHp=this.bossMaxHp,this.bossDeathTilt=0,this.bossFlash=0,this.bossTelegraph=0,this.bossFireCooldown=1.6,this.bossSummonCooldown=6.5,this.bossShockwaveCooldown=5,this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.deps.gameState.ratingOverride="6.66 ★",this.deps.gameState.ratingTag="REALITY: 12%",this.deps.hud.setFlatlinedVisible(!1),this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=58,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.cityChaos.reset(),this.hitstopTimer=0,this.deps.taxi.reset(0,-24,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading);for(const t of Xx)this.spawnPylon(t.x,t.z);this.spawnBarrel(-7.2,5),this.spawnBarrel(7.2,5),this.spawnBarrel(-6.5,16),this.spawnBarrel(6.5,16),this.spawnMinion(-5.5,13.5,!0),this.spawnMinion(5.5,13.5,!0),this.spawnMinion(0,17,!0),this.deps.onAtmosphereChange(this.alienMix,0,0),this.updateStreetlightPool()}clearEntities(){this.dynamicGroup.clear(),this.tracerGroup.clear(),this.pylons.length=0,this.minions.length=0,this.lasers.length=0,this.shockwaves.length=0,this.tracers.length=0,this.cashBills.length=0,this.barrels.length=0}spawnBarrel(t,e){const i=new at({color:13378082,emissive:new Q(5572616),emissiveIntensity:.7,roughness:.45,metalness:.35}),n=new kt({color:16765514}),s=new L(new Lt(.46,.46,1.18,12),i);s.position.set(t,.59,e),s.castShadow=!0;const o=new L(new Lt(.48,.48,.14,12),n);o.position.y=.18,s.add(o),this.dynamicGroup.add(s),this.barrels.push({mesh:s,x:t,z:e,hp:20,alive:!0})}detonateBarrel(t){if(!t.alive)return;t.alive=!1,t.mesh.visible=!1,this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.58),this.deps.cameraRig.addShake(.62),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(t.x,1.1,t.z,1,.48,.12,32),this.deps.gameState.addComboScore("BOOM",300,"crimson"),this.deps.hud.showToast("BARREL DETONATED!","gold");const e=7.8;for(const i of this.minions){if(!i.alive)continue;const n=Math.hypot(i.x-t.x,i.z-t.z);n<=e&&(i.hp-=120,i.flashTimer=.12,n>.05&&(i.x+=(i.x-t.x)/n*1.4,i.z+=(i.z-t.z)/n*1.4,i.group.position.set(i.x,0,i.z)),i.hp<=0&&(i.alive=!1,i.muzzleGlint.visible=!1,this.spawnCashBill(i.x,1,i.z),this.deps.cityChaos.spawnPickup(i.x+.4,i.z),this.deps.gameState.addComboScore("OVERKILL",250,"gold")))}for(const i of this.pylons)i.alive&&Math.hypot(i.x-t.x,i.z-t.z)<=e+1&&(i.hp-=95,i.flashTimer=.14,i.hp<=0&&(i.alive=!1,i.group.visible=!1,i.tether.visible=!1,this.ufoHp-=120,this.deps.particles.emitPlasmaBurst(i.x,2.4,i.z,.2,.95,1,22),this.deps.gameState.addCash(125),this.deps.cityChaos.spawnPickup(i.x,i.z),this.deps.hud.showToast("Pylon shattered! UFO shields dropping!","gold"),(this.ufoHp<=0||this.pylons.every(n=>!n.alive))&&this.triggerPhase2Boss()));this.bossAlive&&Math.hypot(this.bossX-t.x,this.bossZ-t.z)<=e+1&&(this.bossHp-=110,this.bossFlash=.14,this.bossHp<=0&&this.triggerVictoryClimax())}spawnPylon(t,e){const i=new It,n=new at({color:5697791,emissive:new Q(2025215),emissiveIntensity:2.1,roughness:.2}),s=new at({color:2502205,roughness:.45,metalness:.78}),o=new L(new Lt(1.05,1.35,.7,6),s);o.position.y=.35,i.add(o);const a=new L(new Ki(.95,0),n);a.scale.set(.75,2.25,.75),a.position.y=2.6,i.add(a);const l=new L(new qs(1.35,.08,8,24),new kt({color:7403775}));l.position.y=2.6,i.add(l);const c=new I(t,3.8,e),d=new I(Be.x,Be.y-1.8,Be.z),h=new I().subVectors(d,c),u=new L(new Lt(.08,.08,h.length(),6,1,!0),new kt({color:3532543,transparent:!0,opacity:.48,blending:ve,depthWrite:!1}));u.position.copy(c).addScaledVector(h,.5),u.quaternion.setFromUnitVectors(de.DEFAULT_UP,h.normalize()),this.dynamicGroup.add(u),i.position.set(t,0,e),this.dynamicGroup.add(i),this.pylons.push({group:i,ring:l,tether:u,coreMat:n,x:t,z:e,hp:120,maxHp:120,alive:!0,flashTimer:0})}spawnMinion(t,e,i){const n=new It,s=new at({color:i?1452838:2496292,emissive:new Q(i?602146:2362140),emissiveIntensity:.45,roughness:.55}),o=new kt({color:i?2686873:16727462}),a=new L(new Lt(.28,.44,1.38,8),s);a.position.y=.69,a.castShadow=!0,n.add(a);const l=new L(new Oe(.2,8,8),s);l.position.y=1.56,n.add(l);for(const h of[-.075,.075]){const u=new L(new Oe(.038,6,6),o);u.position.set(h,1.58,.17),n.add(u)}const c=new L(new Lt(.35,.35,.045,10),s);c.position.y=1.69,n.add(c);const d=new L(new Oe(.11,6,6),new kt({color:i?2686873:16733610,blending:ve}));d.position.set(-.3,1.18,.55),d.visible=!1,n.add(d),n.position.set(t,0,e),this.dynamicGroup.add(n),this.minions.push({group:n,bodyMat:s,muzzleGlint:d,x:t,z:e,hp:65,alive:!0,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.4,fireCooldown:1.2+Math.random()*1.2,telegraphTimer:0,flashTimer:0,deathTilt:0})}triggerPhase2Boss(){this.stage!=="BOSS"&&(this.stage="BOSS",this.deps.audio.playPortalWhoosh(),this.deps.audio.playBossSting(),this.portalGroup.visible=!0,this.bossX=0,this.bossZ=18,this.bossHp=this.bossMaxHp,this.bossAlive=!0,this.bossDeathTilt=0,this.bossGroup.position.set(this.bossX,0,this.bossZ),this.bossGroup.rotation.set(0,Math.PI,0),this.bossGroup.visible=!0,this.deps.particles.emitPlasmaBurst(0,2.6,18,1,.25,.85,28),this.deps.gameState.ratingTag="FEDORA DETECTED",this.deps.hud.showDialogue("Don Corleone Prime",`"You drove through MY rift without a five-star rating. Make him an offer he can't survive."`),this.deps.hud.showToast("BOSS: DON CORLEONE PRIME","warn"))}triggerVictoryClimax(){this.bossAlive=!1,this.mode="VICTORY",this.victoryTimer=2.4,this.ufoGroup.visible=!1,this.portalGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(Be.x,Be.y-3,Be.z,.2,1,.65,42),this.deps.particles.emitPlasmaBurst(this.bossX,2.2,this.bossZ,1,.65,.2,30),this.deps.gameState.addCash(1e3),this.deps.gameState.weirdness=999,this.deps.gameState.ratingOverride="99999 ★",this.deps.gameState.ratingTag="REALITY: 0%",this.deps.hud.showToast("MOTHERSHIP DESTROYED — REALITY COLLAPSING...","gold")}getSnapshot(){const t=this.deps.taxi.root.position,e=this.mode==="DRIVING",i=e?t.x:this.playerX,n=e?t.z:this.playerZ,s=this.stage==="BOSS"?this.bossX:Be.x,o=this.stage==="BOSS"?this.bossZ:Be.z,a=e&&this.deps.taxi.getSpeedMs()<14,l=this.mode==="ON_FOOT"&&Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8,c=a?"PRESS [E] TO EXIT CAB & FIGHT":l?"PRESS [E] TO RETURN TO CAB":"";return{mode:this.mode,stage:this.stage,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,pylonsRemaining:this.pylons.filter(d=>d.alive).length,ufoHp:Math.ceil(Math.max(0,this.ufoHp)),ufoMaxHp:this.ufoMaxHp,bossName:"DON CORLEONE PRIME",bossHp:Math.ceil(Math.max(0,this.bossHp)),bossMaxHp:this.bossMaxHp,enemiesRemaining:this.minions.filter(d=>d.alive).length,canToggleCab:a||l,promptText:c,speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:t.x,taxiZ:t.z,targetX:s,targetZ:o,distance:Math.hypot(i-s,n-o),boostCharge:this.deps.taxi.boostCharge,isBoosting:this.deps.taxi.isBoosting,overdriveRemaining:this.deps.gameState.overdriveRemaining}}handleInteract(){if(this.deps.gameState.state==="ACT3_UFO"&&!(this.mode==="DEAD"||this.mode==="VICTORY")){if(this.mode==="DRIVING")this.deps.taxi.getSpeedMs()<14&&this.exitCab();else if(this.mode==="ON_FOOT"){const t=this.deps.taxi.root.position;Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8&&this.returnToCab()}}}exitCab(){const t=this.deps.taxi;t.vx=0,t.vz=0,t.forwardSpeed=0,t.lateralSpeed=0,t.driftIntensity=0;const e=Math.cos(t.heading),i=-Math.sin(t.heading);this.playerX=t.root.position.x+e*2.5,this.playerZ=t.root.position.z+i*2.5,this.resolvePlayerCollisions(.55);const n=this.stage==="BOSS"?this.bossX:Be.x,s=this.stage==="BOSS"?this.bossZ:Be.z;this.playerYaw=Math.atan2(-(n-this.playerX),-(s-this.playerZ)),this.playerPitch=.08,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=68,this.deps.camera.updateProjectionMatrix(),this.mode="ON_FOOT",this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas)}returnToCab(){this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.mode="DRIVING",this.deps.camera.fov=58,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading)}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT3_UFO"||this.mode!=="ON_FOOT"||t.button!==0||(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT3_UFO"||this.mode!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.2,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.mode!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;const t=this.deps.gameState.overdriveRemaining>0;if(!t&&this.ammo<=0){this.startReload();return}t||this.ammo--,this.fireCooldown=t?.055:.11,this.muzzleFlashTimer=.048,this.recoilKick=Math.min(.12,this.recoilKick+(t?.046:.068)),this.recoilPitch+=t?.01:.017,this.fpsShakeTrauma=Math.min(.7,this.fpsShakeTrauma+(t?.14:.22)),this.deps.audio.playGunshot(),!t&&this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);const e=Math.cos(this.playerYaw),i=-Math.sin(this.playerYaw);this.deps.particles.emitShellSpark(this.playerX+e*.34,1.48,this.playerZ+i*.34,e,i);let n=95;for(const u of this.deps.city.aabbs){const p=Yx(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,u,n);p!==null&&p<n&&(n=p)}let s=!1,o=n,a="NONE",l=null,c=null,d=null;for(const u of this.barrels){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-.68*.68,y=m*m-4*x*f;if(y<0)continue;const v=(-m-Math.sqrt(y))/(2*x),_=this.tmpOrigin.y+this.tmpDir.y*v;v>=0&&v<o&&_>=0&&_<=1.35&&(o=v,a="BARREL",d=u)}if(this.bossAlive){const u=this.tmpOrigin.x-this.bossX,p=this.tmpOrigin.z-this.bossZ,g=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(g>1e-6){const x=2*(u*this.tmpDir.x+p*this.tmpDir.z),m=u*u+p*p-1.15*1.15,f=x*x-4*g*m;if(f>=0){const y=(-x-Math.sqrt(f))/(2*g),v=this.tmpOrigin.y+this.tmpDir.y*y;y>=0&&y<o&&v>=0&&v<=3.7&&(o=y,a="BOSS")}}}for(const u of this.pylons){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-1.2*1.2,y=m*m-4*x*f;if(y<0)continue;const v=(-m-Math.sqrt(y))/(2*x),_=this.tmpOrigin.y+this.tmpDir.y*v;v>=0&&v<o&&_>=0&&_<=4.8&&(o=v,a="PYLON",l=u)}for(const u of this.minions){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-.56*.56,y=m*m-4*x*f;if(y<0)continue;const v=(-m-Math.sqrt(y))/(2*x),_=this.tmpOrigin.y+this.tmpDir.y*v;v>=0&&v<o&&_>=0&&_<=1.95&&(o=v,a="MINION",c=u)}if(this.stage==="INVASION"&&this.ufoGroup.visible){const u=this.ufoGroup.position.x,p=this.ufoGroup.position.y-1.75,g=this.ufoGroup.position.z,x=this.tmpOrigin.x-u,m=this.tmpOrigin.y-p,f=this.tmpOrigin.z-g,y=x*this.tmpDir.x+m*this.tmpDir.y+f*this.tmpDir.z,v=x*x+m*m+f*f-3.2*3.2,_=y*y-v;if(_>=0){const R=-y-Math.sqrt(_);R>=0&&R<o&&(o=R,a="UFO")}}const h=this.muzzleTipAnchor.getWorldPosition(new I);this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,o),a==="BARREL"&&d?(d.hp-=26,this.deps.audio.playHitMarker(),this.deps.hud.triggerHitMarker(d.hp<=0),this.deps.particles.emitCollisionSparks(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z),s=!0,d.hp<=0&&this.detonateBarrel(d)):a==="BOSS"&&this.bossAlive?(this.bossHp-=t?34:28,this.bossFlash=.08,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.72,.2,8),Math.random()<.45&&this.spawnCashBill(this.bossX,2.2,this.bossZ),this.deps.hud.triggerHitMarker(this.bossHp<=0),s=!0,this.bossHp<=0&&(this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.deps.gameState.addComboScore("OVERKILL",500,"gold"),this.triggerVictoryClimax())):a==="PYLON"&&l?(l.hp-=t?38:32,l.flashTimer=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.22,.94,1,9),this.deps.hud.triggerHitMarker(l.hp<=0),s=!0,l.hp<=0&&(l.alive=!1,l.group.visible=!1,l.tether.visible=!1,this.ufoHp-=120,this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(l.x,2.4,l.z,.2,.95,1,22),this.deps.gameState.addCash(125),this.deps.gameState.addComboScore("SHATTERED",400,"cyan"),this.deps.cityChaos.spawnPickup(l.x,l.z),this.deps.hud.showToast("Pylon shattered! UFO shields dropping!","gold"),(this.ufoHp<=0||this.pylons.every(u=>!u.alive))&&this.triggerPhase2Boss())):a==="MINION"&&c?(c.hp-=30,c.flashTimer=.08,c.x+=this.tmpDir.x*.42,c.z+=this.tmpDir.z*.42,c.group.position.set(c.x,0,c.z),this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.2,1,.6,8),this.deps.hud.triggerHitMarker(c.hp<=0),s=!0,c.hp<=0&&(c.alive=!1,c.muzzleGlint.visible=!1,this.hitstopTimer=Math.max(this.hitstopTimer,.042),this.deps.gameState.addComboScore("OVERKILL",250,"gold"),this.spawnCashBill(c.x,1,c.z),Math.random()<.42&&this.deps.cityChaos.spawnPickup(c.x+.5,c.z))):a==="UFO"&&(this.ufoHp-=22,this.ufoCoreFlash=.1,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.35,.95,1,10),this.deps.hud.triggerHitMarker(this.ufoHp<=0),s=!0,this.ufoHp<=0&&this.triggerPhase2Boss()),s||(this.deps.cityChaos.hitPropByRay(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,o),o<94&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.4),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z)),this.spawnTracer(h,this.tmpEnd,t?3532543:16769126,.085,t?.032:.024)}spawnCashBill(t,e,i){const n=new L(new it(.45,.08,.24),new kt({color:5046152}));n.position.set(t,e,i),this.dynamicGroup.add(n);const s=Math.random()*Math.PI*2;this.cashBills.push({mesh:n,x:t,y:e,z:i,vx:Math.cos(s)*(2.5+Math.random()*4),vy:3.5+Math.random()*3.5,vz:Math.sin(s)*(2.5+Math.random()*4),collected:!1,age:0})}spawnOrbitalLaser(){const t=this.mode==="DRIVING"?this.deps.taxi.root.position:new I(this.playerX,0,this.playerZ),e=t.x+(Math.random()-.5)*9,i=t.z+(Math.random()-.5)*9,n=new kt({color:16723524,transparent:!0,opacity:.72,side:Me,blending:ve,depthWrite:!1}),s=new L(new Pi(2.1,2.75,28),n);s.rotation.x=-Math.PI/2,s.position.set(e,.06,i),this.dynamicGroup.add(s);const o=Ec(16723558,.85),a=new L(new Lt(1.1,1.5,26,20,1,!0),o);a.position.set(e,13,i),a.visible=!1,this.dynamicGroup.add(a),this.deps.audio.playLaserCharge(),this.lasers.push({targetRing:s,targetMat:n,beam:a,beamMat:o,x:e,z:i,sweepVx:(Math.random()-.5)*3.2,sweepVz:(Math.random()-.5)*3.2,phase:"TELEGRAPH",timer:1.35,damageTick:0})}spawnShockwave(t,e){const i=new kt({color:16755234,transparent:!0,opacity:.85,side:Me,blending:ve,depthWrite:!1}),n=new L(new Pi(.85,1.25,36),i);n.rotation.x=-Math.PI/2,n.position.set(t,.09,e),this.dynamicGroup.add(n),this.shockwaves.push({mesh:n,mat:i,x:t,z:e,radius:1.2,maxRadius:24,hitPlayer:!1})}spawnTracer(t,e,i,n,s){const o=new I().subVectors(e,t),a=o.length();if(a<.1)return;const l=new kt({color:i,transparent:!0,opacity:.92,blending:ve,depthWrite:!1}),c=new L(new Lt(s,s,a,5,1,!0),l);c.position.copy(t).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(de.DEFAULT_UP,o.normalize()),this.tracerGroup.add(c),this.tracers.push({mesh:c,mat:l,life:0,maxLife:n})}update(t){if(this.hitstopTimer>0){this.hitstopTimer-=t,this.deps.hud.updateAct3(this.getSnapshot());return}const e=t;if(this.elapsed+=e,this.deps.gameState.tickCombo(e),this.alienMix=Math.min(1,this.alienMix+e*.45),this.lightningTimer-=e,this.lightningTimer<=0&&(this.lightning=1,this.lightningTimer=3.2+Math.random()*4.5),this.lightning*=Math.exp(-5.5*e),this.ratingGagTimer-=e,this.ratingGagTimer<=0&&this.mode!=="VICTORY"){this.ratingGagTimer=4.2;const i=[["6.66 ★","REALITY: 12%"],["4.99 ★","FEDORA DETECTED"],["ERROR ★","ALIEN SURGE FEE"]];this.ratingGagIndex=(this.ratingGagIndex+1)%i.length,this.deps.gameState.ratingOverride=i[this.ratingGagIndex][0],this.deps.gameState.ratingTag=i[this.ratingGagIndex][1]}this.mode==="VICTORY"&&(this.glitchIntensity=Math.min(1,this.glitchIntensity+e*1.1),this.victoryTimer-=e,this.victoryTimer<=0&&this.deps.gameState.triggerNextActTeaser()),this.deps.onAtmosphereChange(this.alienMix,this.lightning,this.glitchIntensity),this.deps.audio.updateUfoHum(this.mode!=="VICTORY"&&this.mode!=="DEAD",e),this.ufoGroup.visible&&(this.ufoSpinRing.rotation.y+=e*1.15,this.ufoGroup.position.y=Be.y+Math.sin(this.elapsed*1.3)*.75,this.ufoTractorMat.uniforms.uTime.value=this.elapsed,this.ufoCoreFlash>0&&(this.ufoCoreFlash-=e,this.ufoCoreMat.emissive.setHex(this.ufoCoreFlash>0?16777215:2879231)));for(const i of this.pylons)i.alive&&(i.ring.rotation.y+=e*2.4,i.ring.rotation.x=Math.sin(this.elapsed*2+i.x)*.35,i.flashTimer>0&&(i.flashTimer-=e,i.coreMat.emissive.setHex(i.flashTimer>0?16777215:2025215)));if(this.portalGroup.visible)for(const i of this.portalMats)i.uniforms.uTime.value=this.elapsed;(this.mode==="DRIVING"||this.mode==="ON_FOOT")&&(this.laserCooldown-=e,this.laserCooldown<=0&&this.lasers.length<2&&(this.spawnOrbitalLaser(),this.laserCooldown=this.stage==="BOSS"?3.8:3.2)),this.updateLasers(e),this.updateShockwaves(e),this.updateTracers(e),this.updateCashBills(e),this.updateMinions(e),this.bossGroup.visible&&this.updateBoss(e),this.mode==="DRIVING"?this.updateDriving(e):this.mode==="ON_FOOT"?this.updateOnFoot(e):this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.hud.updateAct3(this.getSnapshot())}updateDriving(t){const{input:e,taxi:i,city:n,cityChaos:s,particles:o,audio:a,cameraRig:l,gameState:c}=this.deps,d=e.getDriveInput(),h=i.update(t,d,n.aabbs);h.boostJustTriggered&&(a.playBoostWhoosh(),l.addShake(.22)),h.driftCompletedPoints>0&&(c.addComboScore("DRIFT",h.driftCompletedPoints,"gold"),a.playComboUp(c.combo)),h.isBoosting&&(o.emitExhaustFlame(h.rearLeftWorld.x,h.rearLeftWorld.y+.16,h.rearLeftWorld.z,i.vx,i.vz),o.emitExhaustFlame(h.rearRightWorld.x,h.rearRightWorld.y+.16,h.rearRightWorld.z,i.vx,i.vz)),s.updateDriving(t,i,h.isBoosting,g=>{g==="REPAIR"&&(this.hp=Math.min(this.maxHp,this.hp+25)),g==="AMMO"&&(this.ammo=this.maxAmmo),g==="OVERDRIVE"&&(c.overdriveRemaining=7)});const u=this.stage==="BOSS"?this.bossX:Be.x,p=this.stage==="BOSS"?this.bossZ:Be.z;s.updateNavChevron(i.root.position,u,p,2686873,this.elapsed,this.mode==="DRIVING");for(const g of h.collisions)o.emitCollisionSparks(g.point.x,.2,g.point.z,g.normal.x,g.normal.z),a.playCollision(g.impactSpeed),l.addShake(Math.min(1,g.impactSpeed/18));if(h.driftIntensity>.16&&h.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,o.emitDriftSmoke(h.rearLeftWorld.x,h.rearLeftWorld.y,h.rearLeftWorld.z,i.vx,i.vz,h.driftIntensity),o.emitDriftSmoke(h.rearRightWorld.x,h.rearRightWorld.y,h.rearRightWorld.z,i.vx,i.vz,h.driftIntensity);this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.14,this.updateStreetlightPool()),a.updateVehicleAudio(h.speedKmh,Math.max(d.throttle,d.brake),h.driftIntensity,!0,h.isBoosting),l.updateChase(t,i.root.position,i.heading,h.speedMs,h.isBoosting)}updateOnFoot(t){const{input:e,camera:i,audio:n,cityChaos:s,gameState:o,hud:a}=this.deps;n.updateVehicleAudio(0,0,0,!1),s.updateNavChevron(this.deps.taxi.root.position,0,0,2686873,this.elapsed,!1),s.updateOnFoot(t,this.playerX,this.playerZ,w=>{w==="REPAIR"?(this.hp=Math.min(this.maxHp,this.hp+30),a.showToast("REPAIR +30 HP","gold")):w==="AMMO"?(this.ammo=this.maxAmmo,this.reloadTimer=0,a.showToast("AMMO FULL","info")):w==="OVERDRIVE"&&(o.overdriveRemaining=7,this.ammo=this.maxAmmo,this.reloadTimer=0,a.showToast("OVERDRIVE! 2X FIRE RATE","info"))});const{dx:l,dy:c}=e.consumeMouseDelta(),d=.0022;this.playerYaw-=l*d,this.playerPitch=Math.max(-.8,Math.min(.95,this.playerPitch-c*d));const h=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),u=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),p=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),g=p?9.4:5.8;let x=-Math.sin(this.playerYaw)*h+Math.cos(this.playerYaw)*u,m=-Math.cos(this.playerYaw)*h-Math.sin(this.playerYaw)*u;const f=Math.hypot(x,m);f>1e-4&&(x=x/f*g,m=m/f*g,this.bobPhase+=t*(p?13:8.5)),this.playerX+=x*t,this.playerZ+=m*t,this.resolvePlayerCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-l*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(c*4e-4-this.swayY)*(1-Math.exp(-12*t));const y=f>1e-4?Math.cos(this.bobPhase*.5)*.012:0,v=f>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,_=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.2)*Math.PI):0;this.weaponRoot.position.set(.28+y+this.swayX,-.26-v+this.swayY-_*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-_*.65,this.swayX*2,_*.35);let R=0,E=0;if(this.fpsShakeTrauma>.001){const w=this.fpsShakeTrauma*this.fpsShakeTrauma*.14;R=(Math.random()*2-1)*w,E=(Math.random()*2-1)*w,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+R,1.65+v*.6+E,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,i.rotation.z=0,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ))}updateLasers(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.lasers.length-1;n>=0;n--){const s=this.lasers[n];if(s.timer-=t,s.beamMat.uniforms.uTime.value=this.elapsed,s.phase==="TELEGRAPH"){const o=.8+Math.sin(this.elapsed*18)*.14;s.targetRing.scale.setScalar(o),s.timer<=0&&(s.phase="FIRE",s.timer=.85,s.beam.visible=!0,this.deps.audio.playLaserZap(),this.deps.cameraRig.addShake(.32),this.fpsShakeTrauma=Math.max(this.fpsShakeTrauma,.35),this.deps.particles.emitPlasmaBurst(s.x,.6,s.z,1,.22,.45,16))}else s.x+=s.sweepVx*t,s.z+=s.sweepVz*t,s.targetRing.position.set(s.x,.06,s.z),s.beam.position.set(s.x,13,s.z),s.damageTick-=t,s.damageTick<=0&&Math.hypot(e-s.x,i-s.z)<2.8&&(s.damageTick=.35,this.damagePlayer(10)),s.timer<=0&&(this.dynamicGroup.remove(s.targetRing),this.dynamicGroup.remove(s.beam),s.targetRing.geometry.dispose(),s.targetMat.dispose(),s.beam.geometry.dispose(),s.beamMat.dispose(),this.lasers.splice(n,1))}}updateShockwaves(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.shockwaves.length-1;n>=0;n--){const s=this.shockwaves[n];s.radius+=t*13.5,s.mesh.scale.setScalar(s.radius),s.mat.opacity=Math.max(0,(1-s.radius/s.maxRadius)*.85),!s.hitPlayer&&Math.abs(Math.hypot(e-s.x,i-s.z)-s.radius)<1.15&&(s.hitPlayer=!0,this.damagePlayer(12)),s.radius>=s.maxRadius&&(this.dynamicGroup.remove(s.mesh),s.mesh.geometry.dispose(),s.mat.dispose(),this.shockwaves.splice(n,1))}}updateBoss(t){if(!this.bossAlive){this.bossDeathTilt<Math.PI/2-.05&&(this.bossDeathTilt+=t*2.8,this.bossGroup.rotation.x=-this.bossDeathTilt);return}const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;if(this.bossGroup.rotation.y=Math.atan2(e-this.bossX,i-this.bossZ),this.bossX+=this.bossStrafeDir*2.6*t,Math.abs(this.bossX)>7.5&&(this.bossStrafeDir*=-1),this.bossGroup.position.set(this.bossX,0,this.bossZ),this.bossFlash>0&&(this.bossFlash-=t,this.bossCoatMat.emissive.setHex(this.bossFlash>0?16759603:0)),!(this.mode!=="DRIVING"&&this.mode!=="ON_FOOT")&&(this.bossTelegraph>0?(this.bossTelegraph-=t,this.bossMuzzleGlint.visible=!0,this.bossTelegraph<=0&&(this.bossMuzzleGlint.visible=!1,this.bossFireVolley(e,i),this.bossFireCooldown=2)):(this.bossFireCooldown-=t,this.bossFireCooldown<=0&&(this.bossTelegraph=.4)),this.bossShockwaveCooldown-=t,this.bossShockwaveCooldown<=0&&(this.bossShockwaveCooldown=5.4,this.spawnShockwave(this.bossX,this.bossZ),this.deps.audio.playLaserZap()),this.bossSummonCooldown-=t,this.bossSummonCooldown<=0&&this.minions.filter(n=>n.alive).length<3)){this.bossSummonCooldown=7.5;const n=Math.random()>.5?-10.5:10.5;this.spawnMinion(n,12,!1),this.deps.particles.emitPlasmaBurst(n,1.5,12,1,.25,.85,12),this.deps.audio.playPortalWhoosh()}}bossFireVolley(t,e){this.deps.audio.playEnemyShot();const i=new I(this.bossX,2.05,this.bossZ),n=Math.atan2(t-this.bossX,e-this.bossZ);for(let s=-2;s<=2;s++){const o=n+s*.12,a=new I(this.bossX+Math.sin(o)*38,1.2,this.bossZ+Math.cos(o)*38);this.spawnTracer(i,a,16755234,.16,.036)}Math.hypot(t-this.bossX,e-this.bossZ)<28&&Math.random()<.55&&this.damagePlayer(9)}updateMinions(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.minions){if(n.flashTimer>0&&(n.flashTimer-=t,n.bodyMat.emissive.setHex(n.flashTimer>0?16777215:602146)),!n.alive){n.deathTilt<Math.PI/2-.05&&(n.deathTilt+=t*4.2,n.group.rotation.x=-n.deathTilt);continue}const s=e-n.x,o=i-n.z,a=Math.hypot(s,o);n.group.rotation.y=Math.atan2(s,o),n.strafeTimer-=t,n.strafeTimer<=0&&(n.strafeDir*=-1,n.strafeTimer=1.2+Math.random()*1.3);const l=a>.01?s/a:0,c=a>.01?o/a:1;if(n.x+=-c*n.strafeDir*2.2*t,n.z+=l*n.strafeDir*2.2*t,n.x=Math.max(-14,Math.min(14,n.x)),n.z=Math.max(-28,Math.min(28,n.z)),n.group.position.set(n.x,0,n.z),this.mode==="ON_FOOT"&&a<34)if(n.telegraphTimer>0){if(n.telegraphTimer-=t,n.muzzleGlint.visible=!0,n.telegraphTimer<=0){n.muzzleGlint.visible=!1,this.deps.audio.playEnemyShot();const d=new I(e+(Math.random()-.5)*1.6,1.35,i+(Math.random()-.5)*1.6);this.spawnTracer(new I(n.x,1.2,n.z),d,2686873,.12,.022),Math.hypot(d.x-e,d.z-i)<1.1&&this.damagePlayer(6),n.fireCooldown=1.6+Math.random()*1}}else n.fireCooldown-=t,n.fireCooldown<=0&&(n.telegraphTimer=.34)}}damagePlayer(t){this.mode!=="DRIVING"&&this.mode!=="ON_FOOT"||(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.38),this.deps.cameraRig.addShake(.28),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.mode="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0,"ACT 3")))}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}updateCashBills(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.cashBills)n.collected||(n.age+=t,n.y>.35&&(n.vy-=9.5*t,n.x+=n.vx*t,n.y=Math.max(.35,n.y+n.vy*t),n.z+=n.vz*t),n.mesh.position.set(n.x,n.y+Math.sin(n.age*4)*.06,n.z),n.mesh.rotation.y+=t*3,Math.hypot(e-n.x,i-n.z)<2.6&&(n.collected=!0,n.mesh.visible=!1,this.deps.gameState.addCash(15),this.deps.audio.playCashPickup()))}resolvePlayerCollisions(t){const e=[...this.deps.city.aabbs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),o=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),a=this.playerX-s,l=this.playerZ-o,c=a*a+l*l;if(!(c>=t*t))if(c>1e-6){const d=Math.sqrt(c),h=t-d;this.playerX+=a/d*h,this.playerZ+=l/d*h}else this.playerX+=t}}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],a=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:a*a+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}const xe={x:0,y:7.5,z:14};function zr(r,t,e,i,n){const s=document.createElement("canvas");s.width=512,s.height=192;const o=s.getContext("2d");o.fillStyle=e,o.fillRect(0,0,s.width,s.height),o.strokeStyle=i,o.lineWidth=10,o.strokeRect(8,8,s.width-16,s.height-16),o.fillStyle="rgba(255,255,255,0.08)",o.fillRect(0,42,s.width,8),o.fillRect(0,128,s.width,6),o.textAlign="center",o.textBaseline="middle",o.fillStyle=n,o.font='bold 48px "Impact", "Arial Black", sans-serif',o.fillText(r,s.width/2,t?78:96),t&&(o.fillStyle="#ffffff",o.font='bold 26px "Consolas", monospace',o.fillText(t,s.width/2,134));const a=new oi(s);return a.colorSpace=ye,a}function Zx(r,t){return new Ce({uniforms:{uTime:{value:0},uColorA:{value:new Q(r)},uColorB:{value:new Q(t)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:Me,blending:ve})}function Ac(){const r=new It,t=new at({color:16765514,emissive:new Q(6699776),emissiveIntensity:.45,roughness:.35,metalness:.2}),e=new L(new it(1.75,1.85,.72),t);r.add(e);const i=new L(new Lt(.32,.38,1.65,8),t);i.position.set(-.78,1.55,0),i.rotation.z=.22,r.add(i);for(let s=0;s<6;s++){const o=-.68+s*.28,a=new L(new Lt(.14,.14,.92,6),t);a.rotation.z=Math.PI/2,a.position.set(.98,o,.12+s%2*.08),r.add(a)}const n=new L(new it(1.9,.55,.9),new kt({color:16723622}));return n.position.set(-.1,-1.2,0),r.add(n),r}function jx(){const r=new It,t=new at({color:16105512,emissive:new Q(4861952),emissiveIntensity:.35,roughness:.32}),e=new kt({color:3532543,wireframe:!0}),i=new L(new it(1.9,.72,4.1),t),n=new L(new it(1.6,.62,1.9),t);n.position.set(0,.62,-.15);const s=new L(new it(2.1,1.45,4.3),e);return s.position.y=.3,r.add(i,n,s),r}function $x(r,t,e,i,n,s,o,a){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,d=Math.abs(s)>1e-6?1/s:1e9,h=(o.minX-r)*l,u=(o.maxX-r)*l,p=(0-t)*c,g=(o.height-t)*c,x=(o.minZ-e)*d,m=(o.maxZ-e)*d,f=Math.max(Math.min(h,u),Math.min(p,g),Math.min(x,m)),y=Math.min(Math.max(h,u),Math.max(p,g),Math.max(x,m));return y>=0&&f<=y&&f<=a?f>=0?f:0:null}class Jx{id="ACT4_GLITCH";deps;worldGroup=new It;propsGroup=new It;dynamicGroup=new It;tracerGroup=new It;finaleGroup=new It;floatingHands=[];floatingCabs=[];wireRings=[];portalMats=[];coreGroup=new It;coreMesh;coreCage;coreMat;coreLight;coreHp=480;coreMaxHp=480;coreFlash=0;coreShockwaveCd=4.6;coreSummonCd=6.5;weaponRoot=new It;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;drones=[];popups=[];nodes=[];shockwaves=[];tracers=[];confetti=[];mode="DRIVING";stage="STAGE1_SWARM";elapsed=0;slopMix=0;glitchLevel=.25;finaleTimer=-1;gagTimer=3.2;gagIndex=0;playerX=0;playerZ=-20;playerYaw=Math.PI;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;muzzleFlashTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;fpsShakeTrauma=0;smokeTimer=0;lightUpdateTimer=0;nearestLamps=[];tmpOrigin=new I;tmpDir=new I;tmpEnd=new I;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.propsGroup,this.dynamicGroup,this.tracerGroup,this.finaleGroup);const e=Ac();e.position.set(-10.5,8.2,6),this.propsGroup.add(e),this.floatingHands.push(e);const i=Ac();i.position.set(10.5,9.4,15),i.scale.x=-1,this.propsGroup.add(i),this.floatingHands.push(i);const n=[{text:"DELVERABLE!",sub:"Q4 SYNERGY 8K HDR",x:-11,y:12.2,z:20,ry:.35,bg:"#260822",b:"#ff3da6",fg:"#ffd24a"},{text:"5 STARS SYNERGY",sub:"MANDATORY ENTHUSIASM",x:11.5,y:12.8,z:10,ry:-.45,bg:"#071f2b",b:"#35e6ff",fg:"#35e6ff"},{text:"PROMPT: TAXI COOL 8K",sub:"REALISTIC RAIN NO HANDS",x:0,y:14.5,z:26,ry:0,bg:"#211805",b:"#ffd24a",fg:"#ff52a2"},{text:"TRENDNG DRIVER #1",sub:"NO REFUNDS GENERATED",x:-14,y:6.2,z:-2,ry:.85,bg:"#160b2e",b:"#a855f7",fg:"#4aff9d"}];for(const d of n){const h=zr(d.text,d.sub,d.bg,d.b,d.fg),u=new L(new it(7.2,2.7,.28),new kt({map:h}));u.position.set(d.x,d.y,d.z),u.rotation.y=d.ry,this.propsGroup.add(u)}const s=[{x:-8.5,y:6.8,z:-8,rx:.25,rz:2.9},{x:9,y:7.5,z:2,rx:-.3,rz:.5},{x:3.5,y:10.6,z:21,rx:.15,rz:-.4}];for(const d of s){const h=jx();h.position.set(d.x,d.y,d.z),h.rotation.set(d.rx,Math.random()*Math.PI,d.rz),this.propsGroup.add(h),this.floatingCabs.push(h)}const o=[3532543,16727462,16765514];for(let d=0;d<3;d++){const h=d===1?new qa(2.6,.25,48,8):new qs(5.5+d*2.2,.18,8,28),u=new L(h,new kt({color:o[d],wireframe:!0,transparent:!0,opacity:.65}));u.position.set(0,12.5+d*1.6,12),this.propsGroup.add(u),this.wireRings.push(u)}const a=[{x:-9.5,y:2.2,z:12,cA:16723622,cB:3532543},{x:9.5,y:2.2,z:12,cA:16765514,cB:10173951}];for(const d of a){const h=Zx(d.cA,d.cB);this.portalMats.push(h);const u=new L(new Fe(4.4,4.4),h);u.position.set(d.x,d.y,d.z),this.propsGroup.add(u)}this.coreMat=new at({color:16732067,emissive:new Q(16723622),emissiveIntensity:1.85,roughness:.18,metalness:.65}),this.coreMesh=new L(new Go(2.1,1),this.coreMat),this.coreGroup.add(this.coreMesh),this.coreCage=new L(new Go(2.95,0),new kt({color:3532543,wireframe:!0})),this.coreGroup.add(this.coreCage),this.coreLight=new yi(16727462,26,36,1.5),this.coreGroup.add(this.coreLight),this.coreGroup.position.set(xe.x,xe.y,xe.z),this.coreGroup.visible=!1,this.worldGroup.add(this.coreGroup),this.deps.scene.add(this.worldGroup);const{muzzleFlash:l,muzzleLight:c}=this.buildTommyGun();this.muzzleFlashMesh=l,this.muzzleLight=c,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGun(){const t=new at({color:2501688,roughness:.32,metalness:.82}),e=new at({color:1448226,roughness:.45,metalness:.72}),i=new at({color:6042653,roughness:.62,metalness:.08}),n=new at({color:13935690,roughness:.35,metalness:.8}),s=new L(new it(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const o=new L(new Lt(.018,.022,.46,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.012,-.5),this.weaponRoot.add(o);const a=new L(new Lt(.095,.095,.072,16),e);a.rotation.x=Math.PI/2,a.position.set(0,-.11,-.2),this.weaponRoot.add(a);const l=new L(new Lt(.025,.025,.078,12),n);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new L(new it(.044,.135,.055),i);c.position.set(0,-.095,-.46),c.rotation.x=.2,this.weaponRoot.add(c);const d=new L(new Ki(.14,0),new kt({color:3532543,transparent:!0,opacity:.95,blending:ve,depthWrite:!1}));d.scale.set(.95,.95,2.2),d.position.set(0,.012,-.82),d.visible=!1,this.weaponRoot.add(d);const h=new yi(3532543,0,8.5,2);return h.position.set(0,.04,-.9),this.weaponRoot.add(h),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:d,muzzleLight:h}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.audio.playDistortedChime(),this.deps.audio.playErrorBeep(),this.deps.hud.showDialogue("Act IV · AI-Slop Apocalypse",'"The city has been fine-tuned too far. Exit [E] and purge the T-posing passengers & the Prompt Core!"'),this.deps.hud.showToast("WARNING: REALITY HALLUCINATING — PRESS [E] TO FIGHT","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateGlitchStutter(!1,0),this.deps.onAtmosphereChange(0,0,0,0),this.deps.hud.setCookieSpamVisible(!1),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearDynamic()}reset(){this.clearDynamic(),this.mode="DRIVING",this.stage="STAGE1_SWARM",this.slopMix=.65,this.glitchLevel=.22,this.finaleTimer=-1,this.coreGroup.visible=!1,this.coreHp=this.coreMaxHp,this.coreFlash=0,this.coreShockwaveCd=4.6,this.coreSummonCd=6.5,this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.deps.gameState.ratingOverride="NaN ★",this.deps.gameState.ratingTag="RATE US 5 STARS OR ELSE",this.deps.gameState.weirdness=999,this.deps.hud.setFlatlinedVisible(!1),this.deps.hud.setCookieSpamVisible(!0),this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=58,this.deps.camera.rotation.z=0,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.taxi.reset(0,-24,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading);const t=[{x:-6.5,z:10},{x:6.5,z:10},{x:-3.5,z:15},{x:3.5,z:15},{x:0,z:19},{x:0,z:8}];for(const i of t)this.spawnGlitchDrone(i.x,i.z);const e=[{title:"ACCEPT 4,291",sub:"COOKIES? [SHOOT TO CLOSE]",x:-5.5,y:3.1,z:4.5,bg:"#1e1030",b:"#ff3da6",fg:"#ffd24a"},{title:"UPGRADE TO",sub:"5★ PRO+ ($99.99/SEC)",x:5.5,y:3.3,z:4.5,bg:"#082430",b:"#35e6ff",fg:"#4aff9d"},{title:"VERIFY HUMAN",sub:"SELECT ALL TAXIS (0/9)",x:0,y:4.2,z:10.5,bg:"#2c1905",b:"#ffd24a",fg:"#ff6b7a"}];for(const i of e){const n=zr(i.title,i.sub,i.bg,i.b,i.fg),s=new L(new Fe(3.4,1.35),new kt({map:n,side:Me}));s.position.set(i.x,i.y,i.z),this.dynamicGroup.add(s),this.popups.push({mesh:s,x:i.x,y:i.y,z:i.z,alive:!0,phase:Math.random()*6.28})}this.deps.onAtmosphereChange(this.slopMix,this.glitchLevel,0,0),this.updateStreetlightPool()}clearDynamic(){this.dynamicGroup.clear(),this.tracerGroup.clear(),this.finaleGroup.clear(),this.drones.length=0,this.popups.length=0,this.nodes.length=0,this.shockwaves.length=0,this.tracers.length=0,this.confetti.length=0}spawnGlitchDrone(t,e){const i=new It,n=[16723622,3532543,16765514],s=n[Math.floor(Math.random()*n.length)],o=new at({color:2102568,emissive:new Q(s),emissiveIntensity:.42,roughness:.45}),a=new kt({color:s,wireframe:!0}),l=new L(new it(.68,1.35,.36),o);l.position.y=1.05,i.add(l);const c=new L(new it(2.15,.2,.2),o);c.position.y=1.48,i.add(c);for(const u of[-1,1])for(let p=0;p<6;p++){const g=new L(new it(.18,.04,.04),new kt({color:16765514}));g.position.set(u*1.15,1.34+p*.055,(p-2.5)*.035),i.add(g)}const d=new L(new it(.42,.42,.42),o);d.position.y=1.96,i.add(d);const h=new L(new it(.9,2.2,.6),a);h.position.y=1.12,i.add(h),i.position.set(t,0,e),this.dynamicGroup.add(i),this.drones.push({group:i,bodyMat:o,x:t,z:e,hp:60,alive:!0,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.4,fireCooldown:1.4+Math.random()*1.4,flashTimer:0,deathTilt:0})}enterStage2Core(){if(this.stage==="STAGE2_CORE")return;this.stage="STAGE2_CORE",this.coreGroup.visible=!0,this.coreHp=this.coreMaxHp,this.deps.audio.playBossSting(),this.deps.particles.emitPlasmaBurst(xe.x,xe.y,xe.z,1,.25,.85,30);const t=[3532543,16727462,16765514];for(let e=0;e<3;e++){const i=new at({color:t[e],emissive:new Q(t[e]),emissiveIntensity:2,roughness:.2}),n=new L(new Ki(.95,0),i);this.dynamicGroup.add(n);const s=new L(new Lt(.08,.08,1,6,1,!0),new kt({color:t[e],transparent:!0,opacity:.6,blending:ve,depthWrite:!1}));this.dynamicGroup.add(s),this.nodes.push({mesh:n,mat:i,tether:s,angle:e/3*Math.PI*2,x:xe.x,y:xe.y-2.2,z:xe.z,hp:110,alive:!0,flashTimer:0})}this.deps.hud.showDialogue("THE PROMPT CORE",'"ERROR: TOO MANY FINGERS DETECTED. Destroy the 3 orbiting Hallucination Nodes to expose the Core!"'),this.deps.hud.showToast("STAGE 2: DESTROY THE 3 HALLUCINATION NODES","warn")}triggerFinale(){this.mode="FINALE",this.finaleTimer=2.6,this.coreGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setCookieSpamVisible(!1),this.deps.audio.playBrokenFanfare(),this.deps.gameState.addCash(5e3),this.deps.gameState.weirdness=999,this.deps.particles.emitPlasmaBurst(xe.x,xe.y,xe.z,1,.85,.2,48),this.deps.particles.emitPlasmaBurst(xe.x,xe.y,xe.z,.2,.95,1,42);const t=new it(.65,.08,.34),e=new kt({color:3735418}),i=new Ki(.45,0),n=new kt({color:16765514});for(let o=0;o<64;o++){const a=o%2===0,l=new L(a?i:t,a?n:e);l.position.set(xe.x,xe.y,xe.z),this.finaleGroup.add(l);const c=Math.random()*Math.PI*2,d=4+Math.random()*14;this.confetti.push({mesh:l,vx:Math.cos(c)*d,vy:3+Math.random()*11,vz:Math.sin(c)*d,rx:(Math.random()-.5)*6,ry:(Math.random()-.5)*6})}const s=[{t:"GENERATED IN 0.04s",y:6.2,x:-4.5,bg:"#160926",b:"#35e6ff",fg:"#ffd24a"},{t:"NO REFUNDS",y:4.8,x:4.8,bg:"#260814",b:"#ff3da6",fg:"#ffffff"},{t:"5.00 ★ SYNERGY",y:8,x:0,bg:"#211904",b:"#ffd24a",fg:"#38ff7a"}];for(const o of s){const a=zr(o.t,"",o.bg,o.b,o.fg),l=new L(new Fe(5.6,1.8),new kt({map:a,side:Me}));l.position.set(o.x,o.y,12),this.finaleGroup.add(l)}this.deps.hud.showToast("CORE SHATTERED · GENERATED IN 0.04s · NO REFUNDS","gold")}getSnapshot(){const t=this.deps.taxi.root.position,e=this.mode==="DRIVING",i=e?t.x:this.playerX,n=e?t.z:this.playerZ,s=this.nodes.filter(c=>c.alive).length,o=this.stage==="STAGE2_CORE"&&s===0,a=e&&this.deps.taxi.getSpeedMs()<14,l=this.mode==="ON_FOOT"&&Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8;return{mode:this.mode,stage:this.stage,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,dronesRemaining:this.drones.filter(c=>c.alive).length,nodesRemaining:s,coreHp:Math.ceil(Math.max(0,this.coreHp)),coreMaxHp:this.coreMaxHp,coreExposed:o,canToggleCab:a||l,promptText:a?"PRESS [E] TO EXIT CAB & PURGE":l?"PRESS [E] TO RETURN TO CAB":"",speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:t.x,taxiZ:t.z,targetX:xe.x,targetZ:xe.z,distance:Math.hypot(i-xe.x,n-xe.z)}}handleInteract(){if(this.deps.gameState.state==="ACT4_GLITCH"&&!(this.mode==="DEAD"||this.mode==="FINALE")){if(this.mode==="DRIVING")this.deps.taxi.getSpeedMs()<14&&this.exitCab();else if(this.mode==="ON_FOOT"){const t=this.deps.taxi.root.position;Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8&&this.returnToCab()}}}exitCab(){const t=this.deps.taxi;t.vx=0,t.vz=0,t.forwardSpeed=0,t.lateralSpeed=0,t.driftIntensity=0;const e=Math.cos(t.heading),i=-Math.sin(t.heading);this.playerX=t.root.position.x+e*2.5,this.playerZ=t.root.position.z+i*2.5,this.resolvePlayerCollisions(.55),this.playerYaw=Math.atan2(-(xe.x-this.playerX),-(xe.z-this.playerZ)),this.playerPitch=.08,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=68,this.deps.camera.updateProjectionMatrix(),this.mode="ON_FOOT",this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas)}returnToCab(){this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.mode="DRIVING",this.deps.camera.fov=58,this.deps.camera.rotation.z=0,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading)}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT4_GLITCH"||this.mode!=="ON_FOOT"||t.button!==0||(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT4_GLITCH"||this.mode!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.15,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.mode!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;if(this.ammo<=0){this.startReload();return}this.ammo--,this.fireCooldown=.11,this.muzzleFlashTimer=.048,this.recoilKick=Math.min(.11,this.recoilKick+.068),this.recoilPitch+=.017,this.fpsShakeTrauma=Math.min(.65,this.fpsShakeTrauma+.22),this.deps.audio.playGunshot(),this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);let t=95;for(const c of this.deps.city.aabbs){const d=$x(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,c,t);d!==null&&d<t&&(t=d)}let e=t,i="NONE",n=null,s=null,o=null;for(const c of this.drones){if(!c.alive)continue;const d=this.tmpOrigin.x-c.x,h=this.tmpOrigin.z-c.z,u=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(u<1e-6)continue;const p=2*(d*this.tmpDir.x+h*this.tmpDir.z),g=d*d+h*h-.85*.85,x=p*p-4*u*g;if(x<0)continue;const m=(-p-Math.sqrt(x))/(2*u),f=this.tmpOrigin.y+this.tmpDir.y*m;m>=0&&m<e&&f>=0&&f<=2.3&&(e=m,i="DRONE",n=c)}for(const c of this.popups){if(!c.alive)continue;const d=this.tmpOrigin.x-c.x,h=this.tmpOrigin.y-c.y,u=this.tmpOrigin.z-c.z,p=d*this.tmpDir.x+h*this.tmpDir.y+u*this.tmpDir.z,g=d*d+h*h+u*u-1.55*1.55,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="POPUP",s=c)}}for(const c of this.nodes){if(!c.alive)continue;const d=this.tmpOrigin.x-c.x,h=this.tmpOrigin.y-c.y,u=this.tmpOrigin.z-c.z,p=d*this.tmpDir.x+h*this.tmpDir.y+u*this.tmpDir.z,g=d*d+h*h+u*u-1.35*1.35,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="NODE",o=c)}}if(this.stage==="STAGE2_CORE"&&this.coreGroup.visible){const c=this.coreGroup.position.y,d=this.tmpOrigin.x-xe.x,h=this.tmpOrigin.y-c,u=this.tmpOrigin.z-xe.z,p=d*this.tmpDir.x+h*this.tmpDir.y+u*this.tmpDir.z,g=d*d+h*h+u*u-2.9*2.9,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="CORE")}}const a=this.muzzleTipAnchor.getWorldPosition(new I);this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,e),i==="DRONE"&&n?(n.hp-=30,n.flashTimer=.08,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.25,.85,8),this.deps.hud.triggerHitMarker(n.hp<=0),n.hp<=0&&(n.alive=!1,this.deps.audio.playDistortedChime(),this.deps.gameState.addCash(75),this.stage==="STAGE1_SWARM"&&this.drones.every(c=>!c.alive)&&this.enterStage2Core())):i==="POPUP"&&s?(s.alive=!1,s.mesh.visible=!1,this.deps.audio.playErrorBeep(),this.deps.particles.emitPlasmaBurst(s.x,s.y,s.z,.2,.95,1,14),this.deps.gameState.addCash(50),this.deps.hud.triggerHitMarker(!0),this.deps.hud.showToast("POP-UP TERMINATED · +$50","gold")):i==="NODE"&&o?(o.hp-=30,o.flashTimer=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.25,.95,1,10),this.deps.hud.triggerHitMarker(o.hp<=0),o.hp<=0&&(o.alive=!1,o.mesh.visible=!1,o.tether.visible=!1,this.deps.audio.playDistortedChime(),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(o.x,o.y,o.z,1,.85,.2,20),this.nodes.every(c=>!c.alive)&&this.deps.hud.showToast("PROMPT CORE EXPOSED — FIRE AT WILL!","gold"))):i==="CORE"?this.nodes.some(d=>d.alive)?(this.deps.audio.playErrorBeep(),this.deps.hud.showToast(`SHIELDED — DESTROY ${this.nodes.filter(d=>d.alive).length} ORBITING NODES FIRST`,"warn")):(this.coreHp-=32,this.coreFlash=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.72,.25,10),this.deps.hud.triggerHitMarker(this.coreHp<=0),this.coreHp<=0&&this.triggerFinale()):e<94&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.4),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z);const l=Math.random()>.5?3532543:16732067;this.spawnTracer(a,this.tmpEnd,l,.085,.026)}spawnShockwave(t,e){const i=new kt({color:Math.random()>.5?16723622:3532543,transparent:!0,opacity:.82,side:Me,blending:ve,depthWrite:!1}),n=new L(new Pi(.85,1.25,36),i);n.rotation.x=-Math.PI/2,n.position.set(t,.09,e),this.dynamicGroup.add(n),this.shockwaves.push({mesh:n,mat:i,x:t,z:e,radius:1.2,maxRadius:26,hitPlayer:!1})}spawnTracer(t,e,i,n,s){const o=new I().subVectors(e,t),a=o.length();if(a<.1)return;const l=new kt({color:i,transparent:!0,opacity:.92,blending:ve,depthWrite:!1}),c=new L(new Lt(s,s,a,5,1,!0),l);c.position.copy(t).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(de.DEFAULT_UP,o.normalize()),this.tracerGroup.add(c),this.tracers.push({mesh:c,mat:l,life:0,maxLife:n})}update(t){const e=this.mode==="FINALE"?.35:1,i=t*e;this.elapsed+=t,this.slopMix=Math.min(1,this.slopMix+t*.6);const n=this.mode==="FINALE"?.82:this.stage==="STAGE2_CORE"?.34:.2,s=Math.sin(this.elapsed*13.7)*Math.sin(this.elapsed*4.3)>.88?.28:0;this.glitchLevel=Math.min(1,n+s);const o=Math.sin(this.elapsed*1.65)*2.2,a=Math.sin(this.elapsed*1.15)*.028;if(this.deps.onAtmosphereChange(this.slopMix,this.glitchLevel,o,a),this.deps.audio.updateGlitchStutter(this.mode==="DRIVING"||this.mode==="ON_FOOT",t),this.gagTimer-=t,this.gagTimer<=0&&this.mode!=="FINALE"){this.gagTimer=3.2;const l=[["NaN ★","RATE US 5 STARS OR ELSE"],["4.999999 ★","SYNERGY: 404%"],["∞ ★","GENERATED IN 0.04s"],["0.00 ★","ALGORITHM ANGRY"]];this.gagIndex=(this.gagIndex+1)%l.length,this.deps.gameState.ratingOverride=l[this.gagIndex][0],this.deps.gameState.ratingTag=l[this.gagIndex][1]}this.floatingHands.forEach((l,c)=>{l.position.y=(c===0?8.2:9.4)+Math.sin(this.elapsed*1.9+c*2)*.9,l.rotation.y+=i*(c===0?.65:-.55)}),this.floatingCabs.forEach((l,c)=>{l.rotation.x+=i*(.4+c*.2),l.rotation.y+=i*(.6-c*.15),l.position.y+=Math.sin(this.elapsed*3.1+c)*.015}),this.wireRings.forEach((l,c)=>{l.rotation.x+=i*(.5+c*.25),l.rotation.y+=i*(.7-c*.18);const d=.92+Math.sin(this.elapsed*2.2+c)*.14;l.scale.setScalar(d)});for(const l of this.portalMats)l.uniforms.uTime.value=this.elapsed;for(const l of this.popups)l.alive&&(l.phase+=i*2.6,l.mesh.position.y=l.y+Math.sin(l.phase)*.24,l.mesh.lookAt(this.deps.camera.position));if(this.coreGroup.visible){this.coreGroup.position.y=xe.y+Math.sin(this.elapsed*1.8)*.65,this.coreMesh.rotation.x+=i*.9,this.coreMesh.rotation.y+=i*1.3,this.coreCage.rotation.y-=i*1.1,this.coreFlash>0&&(this.coreFlash-=i,this.coreMat.emissive.setHex(this.coreFlash>0?16777215:16723622));for(const l of this.nodes){if(!l.alive)continue;l.angle+=i*1.05,l.x=xe.x+Math.cos(l.angle)*6.8,l.y=this.coreGroup.position.y-2.4+Math.sin(this.elapsed*2.5+l.angle)*.6,l.z=xe.z+Math.sin(l.angle)*6.8,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.y+=i*2.4,l.flashTimer>0&&(l.flashTimer-=i,l.mat.emissive.setHex(l.flashTimer>0?16777215:3532543));const c=new I(l.x,l.y,l.z),d=new I(xe.x,this.coreGroup.position.y,xe.z),h=new I().subVectors(d,c);l.tether.scale.set(1,h.length(),1),l.tether.position.copy(c).addScaledVector(h,.5),l.tether.quaternion.setFromUnitVectors(de.DEFAULT_UP,h.normalize())}if((this.mode==="DRIVING"||this.mode==="ON_FOOT")&&(this.coreShockwaveCd-=i,this.coreShockwaveCd<=0&&(this.coreShockwaveCd=4.8,this.spawnShockwave(xe.x,xe.z),this.deps.audio.playDistortedChime()),this.coreSummonCd-=i,this.coreSummonCd<=0&&this.drones.filter(l=>l.alive).length<2)){this.coreSummonCd=7.2;const l=Math.random()>.5?-9.5:9.5;this.spawnGlitchDrone(l,12),this.deps.audio.playPortalWhoosh()}}if(this.updateDrones(i),this.updateShockwaves(i),this.updateTracers(t),this.mode==="FINALE"){for(const l of this.confetti)l.vy-=6.5*i,l.mesh.position.x+=l.vx*i,l.mesh.position.y+=l.vy*i,l.mesh.position.z+=l.vz*i,l.mesh.rotation.x+=l.rx*i,l.mesh.rotation.y+=l.ry*i;this.finaleTimer-=t,this.finaleTimer<=0&&this.deps.gameState.setState("ENDING")}else this.mode==="DRIVING"?this.updateDriving(i):this.mode==="ON_FOOT"?this.updateOnFoot(i):this.deps.audio.updateVehicleAudio(0,0,0,!1);this.deps.hud.updateAct4(this.getSnapshot())}updateDriving(t){const{input:e,taxi:i,city:n,particles:s,audio:o,cameraRig:a}=this.deps,l=e.getDriveInput(),c=i.update(t,l,n.aabbs);for(const d of c.collisions)s.emitCollisionSparks(d.point.x,.2,d.point.z,d.normal.x,d.normal.z),o.playCollision(d.impactSpeed),a.addShake(Math.min(1,d.impactSpeed/18));if(c.driftIntensity>.16&&c.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,s.emitDriftSmoke(c.rearLeftWorld.x,c.rearLeftWorld.y,c.rearLeftWorld.z,i.vx,i.vz,c.driftIntensity),s.emitDriftSmoke(c.rearRightWorld.x,c.rearRightWorld.y,c.rearRightWorld.z,i.vx,i.vz,c.driftIntensity);this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.16,this.updateStreetlightPool()),o.updateVehicleAudio(c.speedKmh,Math.max(l.throttle,l.brake),c.driftIntensity,!0),a.updateChase(t,i.root.position,i.heading,c.speedMs)}updateOnFoot(t){const{input:e,camera:i,audio:n}=this.deps;n.updateVehicleAudio(0,0,0,!1);const{dx:s,dy:o}=e.consumeMouseDelta(),a=.0022;this.playerYaw-=s*a,this.playerPitch=Math.max(-.8,Math.min(.95,this.playerPitch-o*a));const l=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),c=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),d=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),h=d?9.4:5.8;let u=-Math.sin(this.playerYaw)*l+Math.cos(this.playerYaw)*c,p=-Math.cos(this.playerYaw)*l-Math.sin(this.playerYaw)*c;const g=Math.hypot(u,p);g>1e-4&&(u=u/g*h,p=p/g*h,this.bobPhase+=t*(d?13:8.5)),this.playerX+=u*t,this.playerZ+=p*t,this.resolvePlayerCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-s*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(o*4e-4-this.swayY)*(1-Math.exp(-12*t));const x=g>1e-4?Math.cos(this.bobPhase*.5)*.012:0,m=g>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,f=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.15)*Math.PI):0;this.weaponRoot.position.set(.28+x+this.swayX,-.26-m+this.swayY-f*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-f*.65,this.swayX*2,f*.35);let y=0,v=0;if(this.fpsShakeTrauma>.001){const _=this.fpsShakeTrauma*this.fpsShakeTrauma*.14;y=(Math.random()*2-1)*_,v=(Math.random()*2-1)*_,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+y,1.65+m*.6+v,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ))}updateDrones(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.drones){if(n.flashTimer>0&&(n.flashTimer-=t,n.bodyMat.emissiveIntensity=n.flashTimer>0?2.5:.42),!n.alive){n.deathTilt<Math.PI/2-.05&&(n.deathTilt+=t*4,n.group.rotation.x=-n.deathTilt);continue}const s=e-n.x,o=i-n.z,a=Math.hypot(s,o);n.group.rotation.y=Math.atan2(s,o),n.strafeTimer-=t,n.strafeTimer<=0&&(n.strafeDir*=-1,n.strafeTimer=1.1+Math.random()*1.4);const l=a>.01?s/a:0,c=a>.01?o/a:1;if(n.x+=-c*n.strafeDir*2.4*t,n.z+=l*n.strafeDir*2.4*t,n.x=Math.max(-14,Math.min(14,n.x)),n.z=Math.max(-24,Math.min(26,n.z)),n.group.position.set(n.x,Math.sin(this.elapsed*6+n.x)*.14,n.z),this.mode==="ON_FOOT"&&a<34&&(n.fireCooldown-=t,n.fireCooldown<=0)){n.fireCooldown=1.85+Math.random()*1.1,this.deps.audio.playEnemyShot();const d=new I(e+(Math.random()-.5)*1.8,1.35,i+(Math.random()-.5)*1.8);this.spawnTracer(new I(n.x,1.4,n.z),d,Math.random()>.5?16727462:3532543,.14,.024),Math.hypot(d.x-e,d.z-i)<1.1&&this.damagePlayer(6)}}}updateShockwaves(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.shockwaves.length-1;n>=0;n--){const s=this.shockwaves[n];s.radius+=t*13.5,s.mesh.scale.setScalar(s.radius),s.mat.opacity=Math.max(0,(1-s.radius/s.maxRadius)*.82),!s.hitPlayer&&Math.abs(Math.hypot(e-s.x,i-s.z)-s.radius)<1.15&&(s.hitPlayer=!0,this.damagePlayer(10)),s.radius>=s.maxRadius&&(this.dynamicGroup.remove(s.mesh),s.mesh.geometry.dispose(),s.mat.dispose(),this.shockwaves.splice(n,1))}}damagePlayer(t){this.mode!=="DRIVING"&&this.mode!=="ON_FOOT"||(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.36),this.deps.cameraRig.addShake(.26),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.mode="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0,"ACT 4")))}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}resolvePlayerCollisions(t){const e=[...this.deps.city.aabbs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),o=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),a=this.playerX-s,l=this.playerZ-o,c=a*a+l*l;if(!(c>=t*t))if(c>1e-6){const d=Math.sqrt(c),h=t-d;this.playerX+=a/d*h,this.playerZ+=l/d*h}else this.playerX+=t}}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],a=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:a*a+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}function Qx(){const r=document.getElementById("game-canvas"),t=document.getElementById("ui-root"),e=new wg({canvas:r,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=Ia,e.toneMappingExposure=1.08,e.outputColorSpace=ye,e.shadowMap.enabled=!0,e.shadowMap.type=Cc;const i=new rh,n=new Q(1450552);i.background=n,i.fog=new ka(1450552,.0072),i.environment=qg(e);const s=new Xg;i.add(s.mesh);const o=new Ye(56,window.innerWidth/window.innerHeight,.08,260);o.position.set(0,6,-12),i.add(o);const a=new Cg(e),l=new Pg(i,o);a.addPass(l);const c=new fs(new Gt(window.innerWidth,window.innerHeight),.34,.42,.9);a.addPass(c);const d=new Dg;a.addPass(d);const h=new Eh({uniforms:{tDiffuse:{value:null},uTime:{value:0},uGlitch:{value:0}},vertexShader:`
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
    `});a.addPass(h);const u=new wu(6127298,2826782,.78);i.add(u);const p=new ba(9812223,1.08);p.position.set(42,68,-28),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.camera.near=10,p.shadow.camera.far=180;const g=56;p.shadow.camera.left=-g,p.shadow.camera.right=g,p.shadow.camera.top=g,p.shadow.camera.bottom=-g,p.shadow.bias=-5e-4,i.add(p),i.add(p.target);const x=new ba(7182824,.45);x.position.set(-55,38,48),x.castShadow=!1,i.add(x);const m=[];for(let gt=0;gt<6;gt++){const Wt=new yi(16757836,18,32,1.75);Wt.position.set(0,6.5,0),i.add(Wt),m.push(Wt)}const f=Vg();i.add(f.group);const y=new Kg(f.manholePositions);i.add(y.group);const v=new zx;i.add(v.root);const _=new $g(480);i.add(_.points);const R=new Zg(2800,190);i.add(R.group);const E=new Fg,w=new Ug,A=new Og,S=new Bg(o),M=new kx(f.pickupSpots,E);i.add(M.group);const C=()=>A.unlock();window.addEventListener("pointerdown",C,{once:!0}),window.addEventListener("keydown",C,{once:!0});const N=new Gx(t,E,{onStartShift:()=>{A.unlock(),E.startShift()},onReplayAct:()=>{A.unlock(),E.restartCurrentAct()},onReturnToMenu:()=>{A.unlock(),E.returnToMenu()},onAcceptCookies:()=>{A.unlock(),A.playErrorBeep(),E.addCash(5),N.showToast("+$5 data synergy bonus","gold")}}),O=new Wg(E,A,S,_,N);i.add(O.group);const B=new Hx({gameState:E,input:w,audio:A,cameraRig:S,city:f,cityChaos:O,particles:_,taxi:v,passengers:M,hud:N,streetLightPool:m}),k=new Wx({scene:i,camera:o,canvas:r,gameState:E,input:w,audio:A,cameraRig:S,city:f,cityChaos:O,particles:_,taxi:v,hud:N,streetLightPool:m});let X=0,j=0;const V=new Q(1450552),ct=new Q(1322020),ut=new Kx({scene:i,camera:o,canvas:r,gameState:E,input:w,audio:A,cameraRig:S,city:f,cityChaos:O,particles:_,taxi:v,hud:N,streetLightPool:m,onAtmosphereChange:(gt,Wt,D)=>{X=gt,j=Wt,s.setAlienAtmosphere(gt,Wt),i.fog.color.copy(V).lerp(ct,gt),i.fog.density=.0072+gt*.0022,h.uniforms.uGlitch.value=D}});let Mt=0,Xt=0,Bt=0;const q=f.flickeringNeons.map(gt=>gt.material.emissive.clone()),nt=new Jx({scene:i,camera:o,canvas:r,gameState:E,input:w,audio:A,cameraRig:S,city:f,particles:_,taxi:v,hud:N,streetLightPool:m,onAtmosphereChange:(gt,Wt,D,Pe)=>{if(Mt=gt,Bt=D,Xt=Pe,s.setSlopMix(gt),gt>.01){const Ut=performance.now()*18e-5%1,Rt=new Q().setHSL(Ut,.58,.14);i.fog.color.copy(V).lerp(Rt,gt*.72),i.fog.density=.0072+gt*.0014}else i.fog.color.copy(V),i.fog.density=.0072,f.flickeringNeons.forEach((Ut,Rt)=>{Ut.material.emissive.copy(q[Rt])});h.uniforms.uGlitch.value=Wt}}),Tt=new Map([["ACT1_TAXI",B],["ACT2_HITMAN",k],["ACT3_UFO",ut],["ACT4_GLITCH",nt]]);let ot=null;E.events.on("act:restart",({act:gt})=>{const Wt=Tt.get(gt);Wt&&Wt===ot&&Wt.reset()}),E.events.on("state:change",({to:gt})=>{const Wt=gt==="ACT1_TAXI"||gt==="ACT2_HITMAN"||gt==="ACT3_UFO";if(O.group.visible=Wt,Wt||O.updateNavChevron(v.root.position,0,0,5104639,0,!1),gt==="TRANSITION"){ot?.exit(),ot=null,A.playTeaserSting();return}if(gt==="ENDING"||gt==="MENU"){ot?.exit(),ot=null,o.rotation.z=0,Mt=0,Xt=0,Bt=0,s.setSlopMix(0),s.setAlienAtmosphere(0,0),i.fog.color.copy(V),i.fog.density=.0072,h.uniforms.uGlitch.value=0,gt==="ENDING"&&A.playBrokenFanfare();return}const D=Tt.get(gt)??null;D!==ot&&(ot?.exit(),ot=D,ot?.enter())}),E.events.on("fare:pickup",()=>A.playPickup()),E.events.on("fare:dropoff",()=>A.playDropoff()),w.onKeyPress("KeyM",()=>{A.unlock();const gt=A.toggleMute();E.setMuted(gt)}),w.onKeyPress("KeyN",()=>{A.unlock(),E.state!=="TRANSITION"&&E.triggerNextActTeaser()}),w.onKeyPress("KeyR",()=>{A.unlock(),E.state==="MENU"?E.startShift():E.restartCurrentAct()}),window.__FIVE_STARS__={getState:()=>({state:E.state,cash:E.cash,score:E.score,combo:E.combo,rating:E.rating,ratingTag:E.ratingTag,faresCompleted:E.faresCompleted,contractsCompleted:E.contractsCompleted,weirdness:E.weirdness,muted:E.muted,speedKmh:v.getSpeedKmh(),driftIntensity:v.driftIntensity,boostCharge:v.boostCharge,taxi:{x:Math.round(v.root.position.x*100)/100,z:Math.round(v.root.position.z*100)/100,heading:Math.round(v.heading*1e3)/1e3},passenger:M.getSnapshot(v.root.position),act2:k.getSnapshot(),act3:ut.getSnapshot(),act4:nt.getSnapshot()}),startShift:()=>{A.unlock(),E.startShift()},nextAct:()=>{A.unlock(),E.triggerNextActTeaser()},restart:()=>{A.unlock(),E.restartCurrentAct()}},v.reset(0,0,0),B.updateStreetlightPool(),S.updateMenuOrbit(.016,v.root.position),N.syncScreens("MENU");const Ot=()=>{const gt=window.innerWidth,Wt=window.innerHeight;o.aspect=gt/Wt,o.updateProjectionMatrix(),e.setSize(gt,Wt),a.setSize(gt,Wt),c.setSize(gt,Wt)};window.addEventListener("resize",Ot);let Vt=performance.now(),Yt=0;const ge=gt=>{requestAnimationFrame(ge);const Wt=Math.min(.05,Math.max(.001,(gt-Vt)/1e3));if(Vt=gt,Yt+=Wt,E.state==="MENU"||E.state==="TRANSITION"||E.state==="ENDING"?(S.updateMenuOrbit(Wt,v.root.position),A.updateVehicleAudio(0,0,0,!1)):ot&&ot.update(Wt),E.state==="ACT4_GLITCH"&&Mt>.05){o.rotation.z=Xt*Mt;const dt=nt.getSnapshot().mode==="ON_FOOT"?68:58;o.fov=dt+Bt*Mt,o.updateProjectionMatrix()}const Pe=E.state==="ACT2_HITMAN"&&k.getSnapshot().phase==="ON_FOOT"||E.state==="ACT3_UFO"&&ut.getSnapshot().mode==="ON_FOOT"||E.state==="ACT4_GLITCH"&&nt.getSnapshot().mode==="ON_FOOT"?o.position:v.root.position;p.position.set(Pe.x+42,68,Pe.z-28),p.target.position.copy(Pe),p.target.updateMatrixWorld();const Ut=Math.sin(Yt*3.4)>.35;for(const dt of f.blinkingLights)dt.visible=Ut;const Rt=Mt>.2?.35:X>.2?.55-j*.2:.84;for(let dt=0;dt<f.flickeringNeons.length;dt++){const te=f.flickeringNeons[dt],Ct=Math.sin(Yt*(X>.2||Mt>.2?29:19)+te.seed)*Math.sin(Yt*5.3+te.seed*.4);if(te.material.emissiveIntensity=Ct>Rt?te.baseIntensity*.22:te.baseIntensity,Mt>.1){const P=(Yt*.7+dt*.33)%1;te.material.emissive.setHSL(P,.95,.55)}}s.update(Yt,o.position),y.update(Wt),_.update(Wt),R.update(Yt,o.position),h.uniforms.uTime.value=Yt,a.render()};requestAnimationFrame(ge)}Qx();
