(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qr="172",od=0,wl=1,rd=2,sh=1,ah=2,Yi=3,en=0,Qe=1,he=2,Ji=0,ss=1,Me=2,bl=3,Tl=4,ld=5,Ln=100,cd=101,hd=102,dd=103,ud=104,pd=200,fd=201,md=202,gd=203,or=204,rr=205,xd=206,vd=207,yd=208,Md=209,_d=210,Sd=211,wd=212,bd=213,Td=214,lr=0,cr=1,hr=2,ls=3,dr=4,ur=5,pr=6,fr=7,oh=0,Ed=1,Ad=2,vn=0,rh=1,lh=2,ch=3,tl=4,Rd=5,hh=6,dh=7,El="attached",Cd="detached",uh=300,cs=301,hs=302,mr=303,gr=304,$a=306,We=1e3,Zi=1001,Ha=1002,ai=1003,ph=1004,Hs=1005,mi=1006,Fa=1007,$i=1008,nn=1009,fh=1010,mh=1011,Ys=1012,el=1013,Nn=1014,Ii=1015,zi=1016,il=1017,nl=1018,ds=1020,gh=35902,xh=1021,vh=1022,Si=1023,yh=1024,Mh=1025,as=1026,us=1027,sl=1028,al=1029,_h=1030,ol=1031,rl=1033,za=33776,Oa=33777,Ua=33778,Ba=33779,xr=35840,vr=35841,yr=35842,Mr=35843,_r=36196,Sr=37492,wr=37496,br=37808,Tr=37809,Er=37810,Ar=37811,Rr=37812,Cr=37813,Pr=37814,Ir=37815,Lr=37816,Dr=37817,Nr=37818,Fr=37819,zr=37820,Or=37821,ka=36492,Ur=36494,Br=36495,Sh=36283,kr=36284,Gr=36285,Hr=36286,Ks=2300,Zs=2301,co=2302,Al=2400,Rl=2401,Cl=2402,Pd=2500,Id=0,wh=1,Vr=2,Ld=3200,Dd=3201,bh=0,Nd=1,mn="",ve="srgb",oi="srgb-linear",Va="linear",Ee="srgb",zn=7680,Pl=519,Fd=512,zd=513,Od=514,Th=515,Ud=516,Bd=517,kd=518,Gd=519,Wr=35044,Il="300 es",ji=2e3,Wa=2001;class _s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ll=1234567;const Ws=Math.PI/180,ps=180/Math.PI;function Li(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[a&255]+$e[a>>8&255]+$e[a>>16&255]+$e[a>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function ce(a,t,e){return Math.max(t,Math.min(e,a))}function ll(a,t){return(a%t+t)%t}function Hd(a,t,e,i,n){return i+(a-t)*(n-i)/(e-t)}function Vd(a,t,e){return a!==t?(e-a)/(t-a):0}function Xs(a,t,e){return(1-e)*a+e*t}function Wd(a,t,e,i){return Xs(a,t,1-Math.exp(-e*i))}function Xd(a,t=1){return t-Math.abs(ll(a,t*2)-t)}function qd(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function Yd(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function Kd(a,t){return a+Math.floor(Math.random()*(t-a+1))}function Zd(a,t){return a+Math.random()*(t-a)}function $d(a){return a*(.5-Math.random())}function jd(a){a!==void 0&&(Ll=a);let t=Ll+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jd(a){return a*Ws}function Qd(a){return a*ps}function tu(a){return(a&a-1)===0&&a!==0}function eu(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function iu(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function nu(a,t,e,i,n){const s=Math.cos,o=Math.sin,r=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),d=s((t-i)/2),u=o((t-i)/2),p=s((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":a.set(r*h,l*d,l*u,r*c);break;case"YZY":a.set(l*u,r*h,l*d,r*c);break;case"ZXZ":a.set(l*d,l*u,r*h,r*c);break;case"XZX":a.set(r*h,l*g,l*p,r*c);break;case"YXY":a.set(l*p,r*h,l*g,r*c);break;case"ZYZ":a.set(l*g,l*p,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Pi(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ae(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const su={DEG2RAD:Ws,RAD2DEG:ps,generateUUID:Li,clamp:ce,euclideanModulo:ll,mapLinear:Hd,inverseLerp:Vd,lerp:Xs,damp:Wd,pingpong:Xd,smoothstep:qd,smootherstep:Yd,randInt:Kd,randFloat:Zd,randFloatSpread:$d,seededRandom:jd,degToRad:Jd,radToDeg:Qd,isPowerOfTwo:tu,ceilPowerOfTwo:eu,floorPowerOfTwo:iu,setQuaternionFromProperEuler:nu,normalize:Ae,denormalize:Pi};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,i,n,s,o,r,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c)}set(t,e,i,n,s,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=r,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],x=n[0],m=n[3],f=n[6],y=n[1],_=n[4],S=n[7],R=n[2],b=n[5],T=n[8];return s[0]=o*x+r*y+l*R,s[3]=o*m+r*_+l*b,s[6]=o*f+r*S+l*T,s[1]=c*x+h*y+d*R,s[4]=c*m+h*_+d*b,s[7]=c*f+h*S+d*T,s[2]=u*x+p*y+g*R,s[5]=u*m+p*_+g*b,s[8]=u*f+p*S+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*s*h+i*r*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*o-r*c,u=r*l-h*s,p=c*s-o*l,g=e*d+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(r*i-n*o)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-r*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-n*c,n*l,-n*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(ho.makeScale(t,e)),this}rotate(t){return this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new ie;function Eh(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function $s(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function au(){const a=$s("canvas");return a.style.display="block",a}const Dl={};function is(a){a in Dl||(Dl[a]=!0,console.warn(a))}function ou(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function ru(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lu(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Nl=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cu(){const a={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ee&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(n.r=os(n.r),n.g=os(n.g),n.b=os(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mn?Va:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[oi]:{primaries:t,whitePoint:i,transfer:Va,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),a}const xe=cu();function Qi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function os(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let On;class hu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{On===void 0&&(On=$s("canvas")),On.width=t.width,On.height=t.height;const i=On.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=On}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$s("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Qi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let du=0;class Ah{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(uo(n[o].image)):s.push(uo(n[o]))}else s=uo(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function uo(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?hu.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uu=0;class Ve extends _s{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,i=Zi,n=Zi,s=mi,o=$i,r=Si,l=nn,c=Ve.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Li(),this.name="",this.source=new Ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case We:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case We:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=uh;Ve.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,i=0,n=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,S=(p+1)/2,R=(f+1)/2,b=(h+u)/4,T=(d+x)/4,C=(g+m)/4;return _>S&&_>R?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=b/i,s=T/i):S>R?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=b/n,s=C/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=T/s,n=C/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pu extends _s{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ve(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Ah(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends pu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Rh extends Ve{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ai,this.minFilter=ai,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fu extends Ve{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ai,this.minFilter=ai,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,r){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==p||h!==g){let m=1-r;const f=l*u+c*p+h*g+d*x,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const R=Math.sqrt(_),b=Math.atan2(R,f*y);m=Math.sin(m*b)/R,r=Math.sin(r*b)/R}const S=r*y;if(l=l*m+u*S,c=c*m+p*S,h=h*m+g*S,d=d*m+x*S,m===1-r){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return t[e]=r*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-r*p,t[e+2]=c*g+h*p+r*u-l*d,t[e+3]=h*g-r*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),d=r(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+r+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-n)*p}else if(i>r&&i>d){const p=2*Math.sqrt(1+i-r-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(s+c)/p}else if(r>d){const p=2*Math.sqrt(1+r-i-d);this._w=(s-c)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-r);this._w=(o-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+n*c-s*l,this._y=n*h+o*l+s*r-i*c,this._z=s*h+o*c+i*l-n*r,this._w=o*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let r=o*t._w+i*t._x+n*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,i=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*n-r*i),h=2*(r*e-s*n),d=2*(s*i-o*e);return this.x=e+l*c+o*d-r*h,this.y=i+l*h+r*c-s*d,this.z=n+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,r=e.y,l=e.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const po=new A,zl=new sn;class gi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),ea.subVectors(this.max,Ps),Un.subVectors(t.a,Ps),Bn.subVectors(t.b,Ps),kn.subVectors(t.c,Ps),on.subVectors(Bn,Un),rn.subVectors(kn,Bn),wn.subVectors(Un,kn);let e=[0,-on.z,on.y,0,-rn.z,rn.y,0,-wn.z,wn.y,on.z,0,-on.x,rn.z,0,-rn.x,wn.z,0,-wn.x,-on.y,on.x,0,-rn.y,rn.x,0,-wn.y,wn.x,0];return!fo(e,Un,Bn,kn,ea)||(e=[1,0,0,0,1,0,0,0,1],!fo(e,Un,Bn,kn,ea))?!1:(ia.crossVectors(on,rn),e=[ia.x,ia.y,ia.z],fo(e,Un,Bn,kn,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gi=[new A,new A,new A,new A,new A,new A,new A,new A],Ei=new A,ta=new gi,Un=new A,Bn=new A,kn=new A,on=new A,rn=new A,wn=new A,Ps=new A,ea=new A,ia=new A,bn=new A;function fo(a,t,e,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){bn.fromArray(a,s);const r=n.x*Math.abs(bn.x)+n.y*Math.abs(bn.y)+n.z*Math.abs(bn.z),l=t.dot(bn),c=e.dot(bn),h=i.dot(bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const mu=new gi,Is=new A,mo=new A;class Ui{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):mu.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Is,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(mo)),this.expandByPoint(Is.copy(t.center).sub(mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hi=new A,go=new A,na=new A,ln=new A,xo=new A,sa=new A,vo=new A;class ja{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){go.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),ln.copy(this.origin).sub(go);const s=t.distanceTo(e)*.5,o=-this.direction.dot(na),r=ln.dot(this.direction),l=-ln.dot(na),c=ln.lengthSq(),h=Math.abs(1-o*o);let d,u,p,g;if(h>0)if(d=o*l-r,u=o*r-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const x=1/h;d*=x,u*=x,p=d*(d+o*u+2*r)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+r)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(o*s+r)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(go).addScaledVector(na,u),p}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const i=Hi.dot(this.direction),n=Hi.dot(Hi)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(r=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,n,s){xo.subVectors(e,t),sa.subVectors(i,t),vo.crossVectors(xo,sa);let o=this.direction.dot(vo),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;ln.subVectors(this.origin,t);const l=r*this.direction.dot(sa.crossVectors(ln,sa));if(l<0)return null;const c=r*this.direction.dot(xo.cross(ln));if(c<0||l+c>o)return null;const h=-r*ln.dot(vo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,i,n,s,o,r,l,c,h,d,u,p,g,x,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c,h,d,u,p,g,x,m)}set(t,e,i,n,s,o,r,l,c,h,d,u,p,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=s,f[5]=o,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Gn.setFromMatrixColumn(t,0).length(),s=1/Gn.setFromMatrixColumn(t,1).length(),o=1/Gn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,p=o*d,g=r*h,x=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-r*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u+x*r,e[4]=g*r-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=p*r-g,e[6]=x+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u-x*r,e[4]=-o*d,e[8]=g+p*r,e[1]=p+g*r,e[5]=o*h,e[9]=x-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,p=o*d,g=r*h,x=r*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,p=o*c,g=r*l,x=r*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){const u=o*l,p=o*c,g=r*l,x=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=r*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gu,t,xu)}lookAt(t,e,i){const n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),cn.crossVectors(i,ui),cn.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),cn.crossVectors(i,ui)),cn.normalize(),aa.crossVectors(ui,cn),n[0]=cn.x,n[4]=aa.x,n[8]=ui.x,n[1]=cn.y,n[5]=aa.y,n[9]=ui.y,n[2]=cn.z,n[6]=aa.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],y=i[3],_=i[7],S=i[11],R=i[15],b=n[0],T=n[4],C=n[8],w=n[12],M=n[1],P=n[5],N=n[9],z=n[13],B=n[2],G=n[6],H=n[10],K=n[14],V=n[3],rt=n[7],mt=n[11],At=n[15];return s[0]=o*b+r*M+l*B+c*V,s[4]=o*T+r*P+l*G+c*rt,s[8]=o*C+r*N+l*H+c*mt,s[12]=o*w+r*z+l*K+c*At,s[1]=h*b+d*M+u*B+p*V,s[5]=h*T+d*P+u*G+p*rt,s[9]=h*C+d*N+u*H+p*mt,s[13]=h*w+d*z+u*K+p*At,s[2]=g*b+x*M+m*B+f*V,s[6]=g*T+x*P+m*G+f*rt,s[10]=g*C+x*N+m*H+f*mt,s[14]=g*w+x*z+m*K+f*At,s[3]=y*b+_*M+S*B+R*V,s[7]=y*T+_*P+S*G+R*rt,s[11]=y*C+_*N+S*H+R*mt,s[15]=y*w+_*z+S*K+R*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+s*l*d-n*c*d-s*r*u+i*c*u+n*r*p-i*l*p)+x*(+e*l*p-e*c*u+s*o*u-n*o*p+n*c*h-s*l*h)+m*(+e*c*d-e*r*p-s*o*d+i*o*p+s*r*h-i*c*h)+f*(-n*r*h-e*l*d+e*r*u+n*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],y=d*m*c-x*u*c+x*l*p-r*m*p-d*l*f+r*u*f,_=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,S=h*x*c-g*d*c+g*r*p-o*x*p-h*r*f+o*d*f,R=g*d*l-h*x*l-g*r*u+o*x*u+h*r*m-o*d*m,b=e*y+i*_+n*S+s*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=y*T,t[1]=(x*u*s-d*m*s-x*n*p+i*m*p+d*n*f-i*u*f)*T,t[2]=(r*m*s-x*l*s+x*n*c-i*m*c-r*n*f+i*l*f)*T,t[3]=(d*l*s-r*u*s-d*n*c+i*u*c+r*n*p-i*l*p)*T,t[4]=_*T,t[5]=(h*m*s-g*u*s+g*n*p-e*m*p-h*n*f+e*u*f)*T,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*f-e*l*f)*T,t[7]=(o*u*s-h*l*s+h*n*c-e*u*c-o*n*p+e*l*p)*T,t[8]=S*T,t[9]=(g*d*s-h*x*s-g*i*p+e*x*p+h*i*f-e*d*f)*T,t[10]=(o*x*s-g*r*s+g*i*c-e*x*c-o*i*f+e*r*f)*T,t[11]=(h*r*s-o*d*s-h*i*c+e*d*c+o*i*p-e*r*p)*T,t[12]=R*T,t[13]=(h*x*n-g*d*n+g*i*u-e*x*u-h*i*m+e*d*m)*T,t[14]=(g*r*n-o*x*n-g*i*l+e*x*l+o*i*m-e*r*m)*T,t[15]=(o*d*n-h*r*n+h*i*l-e*d*l-o*i*u+e*r*u)*T,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,r=t.y,l=t.z,c=s*o,h=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*o,0,c*l-n*r,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,r=e._z,l=e._w,c=s+s,h=o+o,d=r+r,u=s*c,p=s*h,g=s*d,x=o*h,m=o*d,f=r*d,y=l*c,_=l*h,S=l*d,R=i.x,b=i.y,T=i.z;return n[0]=(1-(x+f))*R,n[1]=(p+S)*R,n[2]=(g-_)*R,n[3]=0,n[4]=(p-S)*b,n[5]=(1-(u+f))*b,n[6]=(m+y)*b,n[7]=0,n[8]=(g+_)*T,n[9]=(m-y)*T,n[10]=(1-(u+x))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Gn.set(n[0],n[1],n[2]).length();const o=Gn.set(n[4],n[5],n[6]).length(),r=Gn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ai.copy(this);const c=1/s,h=1/o,d=1/r;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,e.setFromRotationMatrix(Ai),i.x=s,i.y=o,i.z=r,this}makePerspective(t,e,i,n,s,o,r=ji){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let p,g;if(r===ji)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(r===Wa)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,r=ji){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(o-s),u=(e+t)*c,p=(i+n)*h;let g,x;if(r===ji)g=(o+s)*d,x=-2*d;else if(r===Wa)g=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Gn=new A,Ai=new jt,gu=new A(0,0,0),xu=new A(1,1,1),cn=new A,aa=new A,ui=new A,Ol=new jt,Ul=new sn;class Oi{constructor(t=0,e=0,i=0,n=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ol,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class Ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vu=0;const Bl=new A,Hn=new sn,Vi=new jt,oa=new A,Ls=new A,yu=new A,Mu=new sn,kl=new A(1,0,0),Gl=new A(0,1,0),Hl=new A(0,0,1),Vl={type:"added"},_u={type:"removed"},Vn={type:"childadded",child:null},yo={type:"childremoved",child:null};class de extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new A,e=new Oi,i=new sn,n=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new ie}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hn.setFromAxisAngle(t,e),this.quaternion.multiply(Hn),this}rotateOnWorldAxis(t,e){return Hn.setFromAxisAngle(t,e),this.quaternion.premultiply(Hn),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Hl,t)}translateOnAxis(t,e){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oa.copy(t):oa.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ls,oa,this.up):Vi.lookAt(oa,Ls,this.up),this.quaternion.setFromRotationMatrix(Vi),n&&(Vi.extractRotation(n.matrixWorld),Hn.setFromRotationMatrix(Vi),this.quaternion.premultiply(Hn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vl),Vn.child=t,this.dispatchEvent(Vn),Vn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_u),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vl),Vn.child=t,this.dispatchEvent(Vn),Vn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}de.DEFAULT_UP=new A(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ri=new A,Wi=new A,Mo=new A,Xi=new A,Wn=new A,Xn=new A,Wl=new A,_o=new A,So=new A,wo=new A,bo=new we,To=new we,Eo=new we;class _i{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ri.subVectors(t,e),n.cross(Ri);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ri.subVectors(n,e),Wi.subVectors(i,e),Mo.subVectors(t,e);const o=Ri.dot(Ri),r=Ri.dot(Wi),l=Ri.dot(Mo),c=Wi.dot(Wi),h=Wi.dot(Mo),d=o*c-r*r;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-r*h)*u,g=(o*h-r*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,i,n,s,o,r,l){return this.getBarycoord(t,e,i,n,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(r,Xi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return bo.setScalar(0),To.setScalar(0),Eo.setScalar(0),bo.fromBufferAttribute(t,e),To.fromBufferAttribute(t,i),Eo.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(bo,s.x),o.addScaledVector(To,s.y),o.addScaledVector(Eo,s.z),o}static isFrontFacing(t,e,i,n){return Ri.subVectors(i,e),Wi.subVectors(t,e),Ri.cross(Wi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),Ri.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return _i.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return _i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,r;Wn.subVectors(n,i),Xn.subVectors(s,i),_o.subVectors(t,i);const l=Wn.dot(_o),c=Xn.dot(_o);if(l<=0&&c<=0)return e.copy(i);So.subVectors(t,n);const h=Wn.dot(So),d=Xn.dot(So);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Wn,o);wo.subVectors(t,s);const p=Wn.dot(wo),g=Xn.dot(wo);if(g>=0&&p<=g)return e.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(Xn,r);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Wl.subVectors(s,n),r=(d-h)/(d-h+(p-g)),e.copy(n).addScaledVector(Wl,r);const f=1/(m+x+u);return o=x*f,r=u*f,e.copy(i).addScaledVector(Wn,o).addScaledVector(Xn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Ao(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class et{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=ll(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Ao(o,s,t+1/3),this.g=Ao(o,s,t),this.b=Ao(o,s,t-1/3)}return xe.toWorkingColorSpace(this,n),this}setStyle(t,e=ve){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const i=Ph[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return xe.fromWorkingColorSpace(je.copy(this),t),Math.round(ce(je.r*255,0,255))*65536+Math.round(ce(je.g*255,0,255))*256+Math.round(ce(je.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(je.copy(this),e);const i=je.r,n=je.g,s=je.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ve){xe.fromWorkingColorSpace(je.copy(this),t);const e=je.r,i=je.g,n=je.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(ra);const i=Xs(hn.h,ra.h,e),n=Xs(hn.s,ra.s,e),s=Xs(hn.l,ra.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new et;et.NAMES=Ph;let Su=0;class Di extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=ss,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=or,this.blendDst=rr,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zn,this.stencilZFail=zn,this.stencilZPass=zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==en&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==or&&(i.blendSrc=this.blendSrc),this.blendDst!==rr&&(i.blendDst=this.blendDst),this.blendEquation!==Ln&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ot extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new A,la=new Ht;class Ue{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wr,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wr&&(t.usage=this.usage),t}}class Ih extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Lh extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class be extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}}let wu=0;const yi=new jt,Ro=new de,qn=new A,pi=new gi,Ds=new gi,Ke=new A;class ze extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eh(t)?Lh:Ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ie().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qn).negate(),this.translate(qn.x,qn.y,qn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];Ds.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(pi.min,Ds.min),pi.expandByPoint(Ke),Ke.addVectors(pi.max,Ds.max),pi.expandByPoint(Ke)):(pi.expandByPoint(Ds.min),pi.expandByPoint(Ds.max))}pi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Ke.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ke));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Ke.fromBufferAttribute(r,c),l&&(qn.fromBufferAttribute(t,c),Ke.add(qn)),n=Math.max(n,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let C=0;C<i.count;C++)r[C]=new A,l[C]=new A;const c=new A,h=new A,d=new A,u=new Ht,p=new Ht,g=new Ht,x=new A,m=new A;function f(C,w,M){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,M),u.fromBufferAttribute(s,C),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),r[C].add(x),r[w].add(x),r[M].add(x),l[C].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,w=y.length;C<w;++C){const M=y[C],P=M.start,N=M.count;for(let z=P,B=P+N;z<B;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const _=new A,S=new A,R=new A,b=new A;function T(C){R.fromBufferAttribute(n,C),b.copy(R);const w=r[C];_.copy(w),_.sub(R.multiplyScalar(R.dot(w))).normalize(),S.crossVectors(b,w);const P=S.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,w=y.length;C<w;++C){const M=y[C],P=M.start,N=M.count;for(let z=P,B=P+N;z<B;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const n=new A,s=new A,o=new A,r=new A,l=new A,c=new A,h=new A,d=new A;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){r.isInterleavedBufferAttribute?p=l[x]*r.data.stride+r.offset:p=l[x]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Ue(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xl=new jt,Tn=new ja,ca=new Ui,ql=new A,ha=new A,da=new A,ua=new A,Co=new A,pa=new A,Yl=new A,fa=new A;class I extends de{constructor(t=new ze,e=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){pa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],d=s[l];h!==0&&(Co.fromBufferAttribute(d,t),o?pa.addScaledVector(Co,h):pa.addScaledVector(Co.sub(e),h))}e.add(pa)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),Tn.copy(t.ray).recast(t.near),!(ca.containsPoint(Tn.origin)===!1&&(Tn.intersectSphere(ca,ql)===null||Tn.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Xl.copy(s).invert(),Tn.copy(t.ray).applyMatrix4(Xl),!(i.boundingBox!==null&&Tn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,R=_;S<R;S+=3){const b=r.getX(S),T=r.getX(S+1),C=r.getX(S+2);n=ma(this,f,t,i,c,h,d,b,T,C),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),x=Math.min(r.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const y=r.getX(m),_=r.getX(m+1),S=r.getX(m+2);n=ma(this,o,t,i,c,h,d,y,_,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,R=_;S<R;S+=3){const b=S,T=S+1,C=S+2;n=ma(this,f,t,i,c,h,d,b,T,C),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const y=m,_=m+1,S=m+2;n=ma(this,o,t,i,c,h,d,y,_,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function bu(a,t,e,i,n,s,o,r){let l;if(t.side===Qe?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,t.side===en,r),l===null)return null;fa.copy(r),fa.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:a}}function ma(a,t,e,i,n,s,o,r,l,c){a.getVertexPosition(r,ha),a.getVertexPosition(l,da),a.getVertexPosition(c,ua);const h=bu(a,t,e,i,ha,da,ua,Yl);if(h){const d=new A;_i.getBarycoord(Yl,ha,da,ua,d),n&&(h.uv=_i.getInterpolatedAttribute(n,r,l,c,d,new Ht)),s&&(h.uv1=_i.getInterpolatedAttribute(s,r,l,c,d,new Ht)),o&&(h.normal=_i.getInterpolatedAttribute(o,r,l,c,d,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new A,materialIndex:0};_i.getNormal(ha,da,ua,u.normal),h.face=u,h.barycoord=d}return h}class j extends ze{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2));function g(x,m,f,y,_,S,R,b,T,C,w){const M=S/T,P=R/C,N=S/2,z=R/2,B=b/2,G=T+1,H=C+1;let K=0,V=0;const rt=new A;for(let mt=0;mt<H;mt++){const At=mt*P-z;for(let Xt=0;Xt<G;Xt++){const Jt=Xt*M-N;rt[x]=Jt*y,rt[m]=At*_,rt[f]=B,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[f]=b>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(Xt/T),d.push(1-mt/C),K+=1}}for(let mt=0;mt<C;mt++)for(let At=0;At<T;At++){const Xt=u+At+G*mt,Jt=u+At+G*(mt+1),q=u+(At+1)+G*(mt+1),at=u+(At+1)+G*mt;l.push(Xt,Jt,at),l.push(Jt,q,at),V+=6}r.addGroup(p,V,w),p+=V,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new j(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function si(a){const t={};for(let e=0;e<a.length;e++){const i=fs(a[e]);for(const n in i)t[n]=i[n]}return t}function Tu(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Dh(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const ms={clone:fs,merge:si};var Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=Au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Nh extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const dn=new A,Kl=new Ht,Zl=new Ht;class Je extends Nh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dn.x,dn.y).multiplyScalar(-t/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dn.x,dn.y).multiplyScalar(-t/dn.z)}getViewSize(t,e){return this.getViewBounds(t,Kl,Zl),e.subVectors(Zl,Kl)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ws*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yn=-90,Kn=1;class Ru extends de{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Je(Yn,Kn,t,e);n.layers=this.layers,this.add(n);const s=new Je(Yn,Kn,t,e);s.layers=this.layers,this.add(s);const o=new Je(Yn,Kn,t,e);o.layers=this.layers,this.add(o);const r=new Je(Yn,Kn,t,e);r.layers=this.layers,this.add(r);const l=new Je(Yn,Kn,t,e);l.layers=this.layers,this.add(l);const c=new Je(Yn,Kn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,r,l]=e;for(const c of e)this.remove(c);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,r),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Fh extends Ve{constructor(t,e,i,n,s,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:cs,super(t,e,i,n,s,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cu extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Fh(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new j(5,5,5),s=new Ie({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Ji});s.uniforms.tEquirect.value=e;const o=new I(n,s),r=e.minFilter;return e.minFilter===$i&&(e.minFilter=mi),new Ru(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}class cl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(t),this.density=e}clone(){return new cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zh extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Oh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wr,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ii=new A;class js{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new js(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hl extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zn;const Ns=new A,$n=new A,jn=new A,Jn=new Ht,Fs=new Ht,Uh=new jt,ga=new A,zs=new A,xa=new A,$l=new Ht,Po=new Ht,jl=new Ht;class Bh extends de{constructor(t=new hl){if(super(),this.isSprite=!0,this.type="Sprite",Zn===void 0){Zn=new ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Oh(e,5);Zn.setIndex([0,1,2,0,2,3]),Zn.setAttribute("position",new js(i,3,0,!1)),Zn.setAttribute("uv",new js(i,2,3,!1))}this.geometry=Zn,this.material=t,this.center=new Ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$n.setFromMatrixScale(this.matrixWorld),Uh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),jn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$n.multiplyScalar(-jn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;va(ga.set(-.5,-.5,0),jn,o,$n,n,s),va(zs.set(.5,-.5,0),jn,o,$n,n,s),va(xa.set(.5,.5,0),jn,o,$n,n,s),$l.set(0,0),Po.set(1,0),jl.set(1,1);let r=t.ray.intersectTriangle(ga,zs,xa,!1,Ns);if(r===null&&(va(zs.set(-.5,.5,0),jn,o,$n,n,s),Po.set(0,1),r=t.ray.intersectTriangle(ga,xa,zs,!1,Ns),r===null))return;const l=t.ray.origin.distanceTo(Ns);l<t.near||l>t.far||e.push({distance:l,point:Ns.clone(),uv:_i.getInterpolation(Ns,ga,zs,xa,$l,Po,jl,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function va(a,t,e,i,n,s){Jn.subVectors(a,e).addScalar(.5).multiply(i),n!==void 0?(Fs.x=s*Jn.x-n*Jn.y,Fs.y=n*Jn.x+s*Jn.y):Fs.copy(Jn),a.copy(t),a.x+=Fs.x,a.y+=Fs.y,a.applyMatrix4(Uh)}const Jl=new A,Ql=new we,tc=new we,Pu=new A,ec=new jt,ya=new A,Io=new Ui,ic=new jt,Lo=new ja;class Iu extends I{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=El,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ya),this.boundingBox.expandByPoint(ya)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ya),this.boundingSphere.expandByPoint(ya)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),t.ray.intersectsSphere(Io)!==!1&&(ic.copy(n).invert(),Lo.copy(t.ray).applyMatrix4(ic),!(this.boundingBox!==null&&Lo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Lo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new we,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===El?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;Ql.fromBufferAttribute(n.attributes.skinIndex,t),tc.fromBufferAttribute(n.attributes.skinWeight,t),Jl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=tc.getComponent(s);if(o!==0){const r=Ql.getComponent(s);ec.multiplyMatrices(i.bones[r].matrixWorld,i.boneInverses[r]),e.addScaledVector(Pu.copy(Jl).applyMatrix4(ec),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class kh extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gh extends Ve{constructor(t=null,e=1,i=1,n,s,o,r,l,c=ai,h=ai,d,u){super(null,o,r,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nc=new jt,Lu=new jt;class dl{constructor(t=[],e=[]){this.uuid=Li(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new jt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const r=t[s]?t[s].matrixWorld:Lu;nc.multiplyMatrices(r,e[s]),nc.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new dl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Gh(e,t,t,Si,Ii);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const s=t.bones[i];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new kh),this.bones.push(o),this.boneInverses.push(new jt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){const o=e[n];t.bones.push(o.uuid);const r=i[n];t.boneInverses.push(r.toArray())}return t}}class Xa extends Ue{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qn=new jt,sc=new jt,Ma=[],ac=new gi,Du=new jt,Os=new I,Us=new Ui;class qa extends I{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Du)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qn),ac.copy(t.boundingBox).applyMatrix4(Qn),this.boundingBox.union(ac)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qn),Us.copy(t.boundingSphere).applyMatrix4(Qn),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let r=0;r<i.length;r++)i[r]=n[o+r]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(i),t.ray.intersectsSphere(Us)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Qn),sc.multiplyMatrices(i,Qn),Os.matrixWorld=sc,Os.raycast(t,Ma);for(let o=0,r=Ma.length;o<r;o++){const l=Ma[o];l.instanceId=s,l.object=this,e.push(l)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gh(new Float32Array(n*this.count),n,this.count,sl,Ii));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Do=new A,Nu=new A,Fu=new ie;class fn{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Do.subVectors(i,e).cross(Nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Do),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Fu.getNormalMatrix(t),n=this.coplanarPoint(Do).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const En=new Ui,_a=new A;class ul{constructor(t=new fn,e=new fn,i=new fn,n=new fn,s=new fn,o=new fn){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji){const i=this.planes,n=t.elements,s=n[0],o=n[1],r=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],g=n[9],x=n[10],m=n[11],f=n[12],y=n[13],_=n[14],S=n[15];if(i[0].setComponents(l-s,u-c,m-p,S-f).normalize(),i[1].setComponents(l+s,u+c,m+p,S+f).normalize(),i[2].setComponents(l+o,u+h,m+g,S+y).normalize(),i[3].setComponents(l-o,u-h,m-g,S-y).normalize(),i[4].setComponents(l-r,u-d,m-x,S-_).normalize(),e===ji)i[5].setComponents(l+r,u+d,m+x,S+_).normalize();else if(e===Wa)i[5].setComponents(r,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),En.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),En.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(En)}intersectsSprite(t){return En.center.set(0,0,0),En.radius=.7071067811865476,En.applyMatrix4(t.matrixWorld),this.intersectsSphere(En)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(_a.x=n.normal.x>0?t.max.x:t.min.x,_a.y=n.normal.y>0?t.max.y:t.min.y,_a.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(_a)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hh extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ya=new A,Ka=new A,oc=new jt,Bs=new ja,Sa=new Ui,No=new A,rc=new A;class pl extends de{constructor(t=new ze,e=new Hh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Ya.fromBufferAttribute(e,n-1),Ka.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ya.distanceTo(Ka);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(n),Sa.radius+=s,t.ray.intersectsSphere(Sa)===!1)return;oc.copy(n).invert(),Bs.copy(t.ray).applyMatrix4(oc);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const f=h.getX(x),y=h.getX(x+1),_=wa(this,t,Bs,l,f,y);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),f=wa(this,t,Bs,l,x,m);f&&e.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const f=wa(this,t,Bs,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){const x=wa(this,t,Bs,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function wa(a,t,e,i,n,s){const o=a.geometry.attributes.position;if(Ya.fromBufferAttribute(o,n),Ka.fromBufferAttribute(o,s),e.distanceSqToSegment(Ya,Ka,No,rc)>i)return;No.applyMatrix4(a.matrixWorld);const l=t.ray.origin.distanceTo(No);if(!(l<t.near||l>t.far))return{distance:l,point:rc.clone().applyMatrix4(a.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:a}}const lc=new A,cc=new A;class zu extends pl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)lc.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+lc.distanceTo(cc);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ou extends pl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class fl extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const hc=new jt,Xr=new ja,ba=new Ui,Ta=new A;class Vh extends de{constructor(t=new ze,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(n),ba.radius+=s,t.ray.intersectsSphere(ba)===!1)return;hc.copy(n).invert(),Xr.copy(t.ray).applyMatrix4(hc);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,x=p;g<x;g++){const m=c.getX(g);Ta.fromBufferAttribute(d,m),dc(Ta,m,l,n,t,e,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,x=p;g<x;g++)Ta.fromBufferAttribute(d,g),dc(Ta,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function dc(a,t,e,i,n,s,o){const r=Xr.distanceSqToPoint(a);if(r<e){const l=new A;Xr.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class yt extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ze extends Ve{constructor(t,e,i,n,s,o,r,l,c){super(t,e,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wh extends Ve{constructor(t,e,i,n,s,o,r,l,c,h=as){if(h!==as&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===as&&(i=Nn),i===void 0&&h===us&&(i=ds),super(null,n,s,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:ai,this.minFilter=l!==void 0?l:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Uu{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let r=0,l=s-1,c;for(;r<=l;)if(n=Math.floor(r+(l-r)/2),c=i[n]-o,c<0)r=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);const h=i[n],u=i[n+1]-h,p=(o-h)/u;return(n+p)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const o=this.getPoint(n),r=this.getPoint(s),l=e||(o.isVector2?new Ht:new A);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new A,n=[],s=[],o=[],r=new A,l=new jt;for(let p=0;p<=t;p++){const g=p/t;n[p]=this.getTangentAt(g,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),r.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],r),o[0].crossVectors(n[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),r.crossVectors(n[p-1],n[p]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(ce(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(r,g))}o[p].crossVectors(n[p],s[p])}if(e===!0){let p=Math.acos(ce(s[0].dot(s[t]),-1,1));p/=t,n[0].dot(r.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function ml(){let a=0,t=0,e=0,i=0;function n(s,o,r,l){a=s,t=r,e=-3*s+3*o-2*r-l,i=2*s-2*o+r+l}return{initCatmullRom:function(s,o,r,l,c){n(o,r,c*(r-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,r,l,c,h,d){let u=(o-s)/c-(r-s)/(c+h)+(r-o)/h,p=(r-o)/h-(l-o)/(h+d)+(l-r)/d;u*=h,p*=h,n(o,r,u,p)},calc:function(s){const o=s*s,r=o*s;return a+t*s+e*o+i*r}}}const Ea=new A,Fo=new ml,zo=new ml,Oo=new ml;class Bu extends Uu{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){const i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,h;this.closed||r>0?c=n[(r-1)%s]:(Ea.subVectors(n[0],n[1]).add(n[0]),c=Ea);const d=n[r%s],u=n[(r+1)%s];if(this.closed||r+2<s?h=n[(r+2)%s]:(Ea.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Ea),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Fo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),zo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),Oo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),zo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Oo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Fo.calc(l),zo.calc(l),Oo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class gs extends ze{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],r=[],l=[],c=new A,h=new Ht;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const p=i+d/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(r,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Et extends ze{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],p=[];let g=0;const x=[],m=i/2;let f=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2));function y(){const S=new A,R=new A;let b=0;const T=(e-t)/i;for(let C=0;C<=s;C++){const w=[],M=C/s,P=M*(e-t)+t;for(let N=0;N<=n;N++){const z=N/n,B=z*l+r,G=Math.sin(B),H=Math.cos(B);R.x=P*G,R.y=-M*i+m,R.z=P*H,d.push(R.x,R.y,R.z),S.set(G,T,H).normalize(),u.push(S.x,S.y,S.z),p.push(z,1-M),w.push(g++)}x.push(w)}for(let C=0;C<n;C++)for(let w=0;w<s;w++){const M=x[w][C],P=x[w+1][C],N=x[w+1][C+1],z=x[w][C+1];(t>0||w!==0)&&(h.push(M,P,z),b+=3),(e>0||w!==s-1)&&(h.push(P,N,z),b+=3)}c.addGroup(f,b,0),f+=b}function _(S){const R=g,b=new Ht,T=new A;let C=0;const w=S===!0?t:e,M=S===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;const P=g;for(let N=0;N<=n;N++){const B=N/n*l+r,G=Math.cos(B),H=Math.sin(B);T.x=w*H,T.y=m*M,T.z=w*G,d.push(T.x,T.y,T.z),u.push(0,M,0),b.x=G*.5+.5,b.y=H*.5*M+.5,p.push(b.x,b.y),g++}for(let N=0;N<n;N++){const z=R+N,B=P+N;S===!0?h.push(B,B+1,z):h.push(B+1,B,z),C+=3}c.addGroup(f,C,S===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yn extends Et{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,t,e,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(t){return new yn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ja extends ze{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];r(n),c(i),h(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const _=new A,S=new A,R=new A;for(let b=0;b<e.length;b+=3)p(e[b+0],_),p(e[b+1],S),p(e[b+2],R),l(_,S,R,y)}function l(y,_,S,R){const b=R+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const w=y.clone().lerp(S,C/b),M=_.clone().lerp(S,C/b),P=b-C;for(let N=0;N<=P;N++)N===0&&C===b?T[C][N]=w:T[C][N]=w.clone().lerp(M,N/P)}for(let C=0;C<b;C++)for(let w=0;w<2*(b-C)-1;w++){const M=Math.floor(w/2);w%2===0?(u(T[C][M+1]),u(T[C+1][M]),u(T[C][M])):(u(T[C][M+1]),u(T[C+1][M+1]),u(T[C+1][M]))}}function c(y){const _=new A;for(let S=0;S<s.length;S+=3)_.x=s[S+0],_.y=s[S+1],_.z=s[S+2],_.normalize().multiplyScalar(y),s[S+0]=_.x,s[S+1]=_.y,s[S+2]=_.z}function h(){const y=new A;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const S=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;o.push(S,1-R)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){const _=o[y+0],S=o[y+2],R=o[y+4],b=Math.max(_,S,R),T=Math.min(_,S,R);b>.9&&T<.1&&(_<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function p(y,_){const S=y*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function g(){const y=new A,_=new A,S=new A,R=new A,b=new Ht,T=new Ht,C=new Ht;for(let w=0,M=0;w<s.length;w+=9,M+=6){y.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),S.set(s[w+6],s[w+7],s[w+8]),b.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),R.copy(y).add(_).add(S).divideScalar(3);const P=m(R);x(b,M+0,y,P),x(T,M+2,_,P),x(C,M+4,S,P)}}function x(y,_,S,R){R<0&&y.x===1&&(o[_]=y.x-1),S.x===0&&S.z===0&&(o[_]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.vertices,t.indices,t.radius,t.details)}}class Za extends Ja{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class tn extends Ja{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tn(t.radius,t.detail)}}class De extends ze{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,d=t/r,u=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const y=f*u-o;for(let _=0;_<c;_++){const S=_*d-s;g.push(S,-y,0),x.push(0,0,1),m.push(_/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<r;y++){const _=y+c*f,S=y+c*(f+1),R=y+1+c*(f+1),b=y+1+c*f;p.push(_,S,b),p.push(S,R,b)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ni extends ze{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,p=new A,g=new Ht;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){const f=s+m/i*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<n;x++){const m=x*(i+1);for(let f=0;f<i;f++){const y=f+m,_=y,S=y+i+1,R=y+i+2,b=y+1;r.push(_,S,b),r.push(S,R,b)}}this.setIndex(r),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ke extends ze{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new A,u=new A,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const y=[],_=f/i;let S=0;f===0&&o===0?S=.5/e:f===i&&l===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){const b=R/e;d.x=-t*Math.cos(n+b*s)*Math.sin(o+_*r),d.y=t*Math.cos(o+_*r),d.z=t*Math.sin(n+b*s)*Math.sin(o+_*r),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(b+S,1-_),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){const _=h[f][y+1],S=h[f][y],R=h[f+1][y],b=h[f+1][y+1];(f!==0||o>0)&&p.push(_,S,b),(f!==i-1||l<Math.PI)&&p.push(S,R,b)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mn extends ze{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],r=[],l=[],c=[],h=new A,d=new A,u=new A;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const x=g/n*s,m=p/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const x=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,y=(n+1)*p+g;o.push(x,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class gl extends ze{constructor(t=1,e=.4,i=64,n=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:o},i=Math.floor(i),n=Math.floor(n);const r=[],l=[],c=[],h=[],d=new A,u=new A,p=new A,g=new A,x=new A,m=new A,f=new A;for(let _=0;_<=i;++_){const S=_/i*s*Math.PI*2;y(S,s,o,t,p),y(S+.01,s,o,t,g),m.subVectors(g,p),f.addVectors(g,p),x.crossVectors(m,f),f.crossVectors(x,m),x.normalize(),f.normalize();for(let R=0;R<=n;++R){const b=R/n*Math.PI*2,T=-e*Math.cos(b),C=e*Math.sin(b);d.x=p.x+(T*f.x+C*x.x),d.y=p.y+(T*f.y+C*x.y),d.z=p.z+(T*f.z+C*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(_/i),h.push(R/n)}}for(let _=1;_<=i;_++)for(let S=1;S<=n;S++){const R=(n+1)*(_-1)+(S-1),b=(n+1)*_+(S-1),T=(n+1)*_+S,C=(n+1)*(_-1)+S;r.push(R,b,C),r.push(b,T,C)}this.setIndex(r),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2));function y(_,S,R,b,T){const C=Math.cos(_),w=Math.sin(_),M=R/S*_,P=Math.cos(M);T.x=b*(2+P)*.5*C,T.y=b*(2+P)*w*.5,T.z=b*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class ku extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class J extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ge extends J{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Gu extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hu extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Aa(a,t,e){return!a||!e&&a.constructor===t?a:typeof t.BYTES_PER_ELEMENT=="number"?new t(a):Array.prototype.slice.call(a)}function Vu(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Wu(a){function t(n,s){return a[n]-a[s]}const e=a.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function uc(a,t,e){const i=a.length,n=new a.constructor(i);for(let s=0,o=0;o!==i;++s){const r=e[s]*t;for(let l=0;l!==t;++l)n[o++]=a[r+l]}return n}function Xh(a,t,e,i){let n=1,s=a[0];for(;s!==void 0&&s[i]===void 0;)s=a[n++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=a[n++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=a[n++];while(s!==void 0);else do o=s[i],o!==void 0&&(t.push(s.time),e.push(o)),s=a[n++];while(s!==void 0)}class Js{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let r=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){const r=e[1];t<r&&(i=2,s=r);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){const r=i+o>>>1;t<e[r]?o=r:i=r+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Xu extends Js{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,i){const n=this.parameterPositions;let s=t-2,o=t+1,r=n[s],l=n[o];if(r===void 0)switch(this.getSettings_().endingStart){case Rl:s=t,r=2*e-i;break;case Cl:s=n.length-2,r=e+n[s]-n[s+1];break;default:s=t,r=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rl:o=t,l=2*i-e;break;case Cl:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}const c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-r),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=t*r,c=l-r,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,S=p*m-p*x;for(let R=0;R!==r;++R)s[R]=f*o[h+R]+y*o[c+R]+_*o[l+R]+S*o[d+R];return s}}class qu extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=t*r,c=l-r,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==r;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}}class Yu extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}}class Bi{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};const n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Zs:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){const i=this.times,n=i.length;let s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);const r=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*r,o*r)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let r=0;r!==s;r++){const l=i[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,o),t=!1;break}o=l}if(n!==void 0&&Vu(n))for(let r=0,l=n.length;r!==l;++r){const c=n[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===co,s=t.length-1;let o=1;for(let r=1;r<s;++r){let l=!1;const c=t[r],h=t[r+1];if(c!==h&&(r!==1||c!==t[0]))if(n)l=!0;else{const d=r*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){const x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(r!==o){t[o]=t[r];const d=r*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++o}}if(s>0){t[o]=t[s];for(let r=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[r+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Zs;class Ss extends Bi{constructor(t,e,i){super(t,e,i)}}Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ks;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class qh extends Bi{}qh.prototype.ValueTypeName="color";class xs extends Bi{}xs.prototype.ValueTypeName="number";class Ku extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=(i-e)/(n-e);let c=t*r;for(let h=c+r;c!==h;c+=4)sn.slerpFlat(s,0,o,c-r,o,c,l);return s}}class vs extends Bi{InterpolantFactoryMethodLinear(t){return new Ku(this.times,this.values,this.getValueSize(),t)}}vs.prototype.ValueTypeName="quaternion";vs.prototype.InterpolantFactoryMethodSmooth=void 0;class ws extends Bi{constructor(t,e,i){super(t,e,i)}}ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Ks;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;class ys extends Bi{}ys.prototype.ValueTypeName="vector";class Zu{constructor(t="",e=-1,i=[],n=Pd){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=Li(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,n=1/(t.fps||1);for(let o=0,r=i.length;o!==r;++o)e.push(ju(i[o]).scale(n));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=i.length;s!==o;++s)e.push(Bi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(t,e,i,n){const s=e.length,o=[];for(let r=0;r<s;r++){let l=[],c=[];l.push((r+s-1)%s,r,(r+1)%s),c.push(0,1,0);const h=Wu(l);l=uc(l,1,h),c=uc(c,1,h),!n&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new xs(".morphTargetInfluences["+e[r].name+"]",l,c).scale(1/i))}return new this(t,-1,o)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const n={},s=/^([\w-]*?)([\d]+)$/;for(let r=0,l=t.length;r<l;r++){const c=t[r],h=c.name.match(s);if(h&&h.length>1){const d=h[1];let u=n[d];u||(n[d]=u=[]),u.push(c)}}const o=[];for(const r in n)o.push(this.CreateFromMorphTargetSequence(r,n[r],e,i));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,u,p,g,x){if(p.length!==0){const m=[],f=[];Xh(p,m,f,g),m.length!==0&&x.push(new d(u,m,f))}},n=[],s=t.name||"default",o=t.fps||30,r=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const p={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)p[u[g].morphTargets[x]]=-1;for(const x in p){const m=[],f=[];for(let y=0;y!==u[g].morphTargets.length;++y){const _=u[g];m.push(_.time),f.push(_.morphTarget===x?1:0)}n.push(new xs(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{const p=".bones["+e[d].name+"]";i(ys,p+".position",u,"pos",n),i(vs,p+".quaternion",u,"rot",n),i(ys,p+".scale",u,"scl",n)}}return n.length===0?null:new this(s,l,n,r)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,n=t.length;i!==n;++i){const s=this.tracks[i];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function $u(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xs;case"vector":case"vector2":case"vector3":case"vector4":return ys;case"color":return qh;case"quaternion":return vs;case"bool":case"boolean":return Ss;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function ju(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=$u(a.type);if(a.times===void 0){const e=[],i=[];Xh(a.keys,e,i,"value"),a.times=e,a.values=i}return t.parse!==void 0?t.parse(a):new t(a.name,a.times,a.values,a.interpolation)}const gn={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class Ju{constructor(t,e,i){const n=this;let s=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){r++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,r),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,r),o===r&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const Qu=new Ju;class bs{constructor(t){this.manager=t!==void 0?t:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}bs.DEFAULT_MATERIAL_NAME="__DEFAULT";const qi={};class tp extends Error{constructor(t,e){super(t),this.response=e}}class Yh extends bs{constructor(t){super(t)}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=gn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(qi[t]!==void 0){qi[t].push({onLoad:e,onProgress:i,onError:n});return}qi[t]=[],qi[t].push({onLoad:e,onProgress:i,onError:n});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),r=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=qi[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0;let x=0;const m=new ReadableStream({start(f){y();function y(){d.read().then(({done:_,value:S})=>{if(_)f.close();else{x+=S.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let b=0,T=h.length;b<T;b++){const C=h[b];C.onProgress&&C.onProgress(R)}f.enqueue(S),y()}},_=>{f.error(_)})}}});return new Response(m)}else throw new tp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,r));case"json":return c.json();default:if(r===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(r),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{gn.add(t,c);const h=qi[t];delete qi[t];for(let d=0,u=h.length;d<u;d++){const p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=qi[t];if(h===void 0)throw this.manager.itemError(t),c;delete qi[t];for(let d=0,u=h.length;d<u;d++){const p=h[d];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class ep extends bs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=gn.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const r=$s("img");function l(){h(),gn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(d){h(),n&&n(d),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(t),r.src=t,r}}class ip extends bs{constructor(t){super(t)}load(t,e,i,n){const s=new Ve,o=new ep(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(r){s.image=r,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}}class Qa extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class np extends Qa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Uo=new jt,pc=new A,fc=new A;class xl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ul,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(pc),fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fc),e.updateMatrixWorld(),Uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sp extends xl{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=ps*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Kh extends Qa{constructor(t,e,i=0,n=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=i,this.angle=n,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new sp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const mc=new jt,ks=new A,Bo=new A;class ap extends xl{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),i.position.copy(ks),Bo.copy(i.position),Bo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Bo),i.updateMatrixWorld(),n.makeTranslation(-ks.x,-ks.y,-ks.z),mc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc)}}class bi extends Qa{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class to extends Nh{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,r=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class op extends xl{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qr extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new op}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let i=0,n=t.length;i<n;i++)e+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class rp extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class lp extends bs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=gn.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{n&&n(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader;const l=fetch(t,r).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return gn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){n&&n(c),gn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});gn.add(t,l),s.manager.itemStart(t)}}class cp extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class hp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gc(){return performance.now()}const vl="\\[\\]\\.:\\/",dp=new RegExp("["+vl+"]","g"),yl="[^"+vl+"]",up="[^"+vl.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",yl),fp=/(WCOD+)?/.source.replace("WCOD",up),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),xp=new RegExp("^"+pp+fp+mp+gp+"$"),vp=["material","materials","bones","map"];class yp{constructor(t,e,i){const n=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class Re{constructor(t,e,i){this.path=e,this.parsedPath=i||Re.parseTrackName(e),this.node=Re.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new Re.Composite(t,e,i):new Re(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(t){const e=xp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const s=i.nodeName.substring(n+1);vp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(s){for(let o=0;o<s.length;o++){const r=s[o];if(r.name===e||r.uuid===e)return r;const l=i(r.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,n=e.propertyName;let s=e.propertyIndex;if(t||(t=Re.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[n];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Re.Composite=yp;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function xc(a,t,e,i){const n=Mp(i);switch(e){case xh:return a*t;case yh:return a*t;case Mh:return a*t*2;case sl:return a*t/n.components*n.byteLength;case al:return a*t/n.components*n.byteLength;case _h:return a*t*2/n.components*n.byteLength;case ol:return a*t*2/n.components*n.byteLength;case vh:return a*t*3/n.components*n.byteLength;case Si:return a*t*4/n.components*n.byteLength;case rl:return a*t*4/n.components*n.byteLength;case za:case Oa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Ba:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case vr:case Mr:return Math.max(a,16)*Math.max(t,8)/4;case xr:case yr:return Math.max(a,8)*Math.max(t,8)/2;case _r:case Sr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case wr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case br:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Er:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Cr:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Ir:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Lr:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Nr:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Fr:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case zr:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Or:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case ka:case Ur:case Br:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Sh:case kr:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Gr:case Hr:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mp(a){switch(a){case nn:case fh:return{byteLength:1,components:1};case Ys:case mh:case zi:return{byteLength:2,components:1};case il:case nl:return{byteLength:2,components:4};case Nn:case el:case Ii:return{byteLength:4,components:1};case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zh(){let a=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function _p(a){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),r.onUploadCallback();let p;if(c instanceof Float32Array)p=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=a.SHORT;else if(c instanceof Uint32Array)p=a.UNSIGNED_INT;else if(c instanceof Int32Array)p=a.INT;else if(c instanceof Int8Array)p=a.BYTE;else if(c instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function i(r,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,r),d.length===0)a.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const x=d[p];a.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(a.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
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
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,_f=`struct PhysicalMaterial {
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
}`,Sf=`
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,If=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`#ifdef USE_MORPHTARGETS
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
#endif`,Bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,Zm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Sp,alphahash_pars_fragment:wp,alphamap_fragment:bp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Np,iridescence_fragment:Fp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:kp,color_fragment:Gp,color_pars_fragment:Hp,color_pars_vertex:Vp,color_vertex:Wp,common:Xp,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Kp,displacementmap_vertex:Zp,emissivemap_fragment:$p,emissivemap_pars_fragment:jp,colorspace_fragment:Jp,colorspace_pars_fragment:Qp,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:rf,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:df,lights_lambert_fragment:uf,lights_lambert_pars_fragment:pf,lights_pars_begin:ff,lights_toon_fragment:gf,lights_toon_pars_fragment:xf,lights_phong_fragment:vf,lights_phong_pars_fragment:yf,lights_physical_fragment:Mf,lights_physical_pars_fragment:_f,lights_fragment_begin:Sf,lights_fragment_maps:wf,lights_fragment_end:bf,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Rf,map_fragment:Cf,map_pars_fragment:Pf,map_particle_fragment:If,map_particle_pars_fragment:Lf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Ff,morphcolor_vertex:zf,morphnormal_vertex:Of,morphtarget_pars_vertex:Uf,morphtarget_vertex:Bf,normal_fragment_begin:kf,normal_fragment_maps:Gf,normal_pars_fragment:Hf,normal_pars_vertex:Vf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:Zf,opaque_fragment:$f,packing:jf,premultiplied_alpha_fragment:Jf,project_vertex:Qf,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:im,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:rm,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:dm,specularmap_fragment:um,specularmap_pars_fragment:pm,tonemapping_fragment:fm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:xm,uv_pars_fragment:vm,uv_pars_vertex:ym,uv_vertex:Mm,worldpos_vertex:_m,background_vert:Sm,background_frag:wm,backgroundCube_vert:bm,backgroundCube_frag:Tm,cube_vert:Em,cube_frag:Am,depth_vert:Rm,depth_frag:Cm,distanceRGBA_vert:Pm,distanceRGBA_frag:Im,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:Fm,meshbasic_vert:zm,meshbasic_frag:Om,meshlambert_vert:Um,meshlambert_frag:Bm,meshmatcap_vert:km,meshmatcap_frag:Gm,meshnormal_vert:Hm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Km,meshtoon_frag:Zm,points_vert:$m,points_frag:jm,shadow_vert:Jm,shadow_frag:Qm,sprite_vert:t0,sprite_frag:e0},wt={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Fi={basic:{uniforms:si([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:si([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new et(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:si([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:si([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:si([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new et(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:si([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:si([wt.points,wt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:si([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:si([wt.common,wt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:si([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:si([wt.sprite,wt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:si([wt.common,wt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:si([wt.lights,wt.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Fi.physical={uniforms:si([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Ra={r:0,b:0,g:0},An=new Oi,i0=new jt;function n0(a,t,e,i,n,s,o){const r=new et(0);let l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?e:t).get(S)),S}function x(_){let S=!1;const R=g(_);R===null?f(r,l):R&&R.isColor&&(f(R,1),S=!0);const b=a.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(a.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(_,S){const R=g(S);R&&(R.isCubeTexture||R.mapping===$a)?(h===void 0&&(h=new I(new j(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:fs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),An.copy(S.backgroundRotation),An.x*=-1,An.y*=-1,An.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(An)),h.material.toneMapped=xe.getTransfer(R.colorSpace)!==Ee,(d!==R||u!==R.version||p!==a.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,p=a.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new I(new De(2,2),new Ie({name:"BackgroundMaterial",uniforms:fs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=xe.getTransfer(R.colorSpace)!==Ee,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||p!==a.toneMapping)&&(c.material.needsUpdate=!0,d=R,u=R.version,p=a.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,S){_.getRGB(Ra,Dh(a)),i.buffers.color.setClear(Ra.r,Ra.g,Ra.b,S,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(_,S=1){r.set(_),l=S,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(r,l)},render:x,addToRenderList:m,dispose:y}}function s0(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function r(M,P,N,z,B){let G=!1;const H=d(z,N,P);s!==H&&(s=H,c(s.object)),G=p(M,z,N,B),G&&g(M,z,N,B),B!==null&&t.update(B,a.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(M,P,N,z),B!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return a.createVertexArray()}function c(M){return a.bindVertexArray(M)}function h(M){return a.deleteVertexArray(M)}function d(M,P,N){const z=N.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let G=B[P.id];G===void 0&&(G={},B[P.id]=G);let H=G[z];return H===void 0&&(H=u(l()),G[z]=H),H}function u(M){const P=[],N=[],z=[];for(let B=0;B<e;B++)P[B]=0,N[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,P,N,z){const B=s.attributes,G=P.attributes;let H=0;const K=N.getAttributes();for(const V in K)if(K[V].location>=0){const mt=B[V];let At=G[V];if(At===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),mt===void 0||mt.attribute!==At||At&&mt.data!==At.data)return!0;H++}return s.attributesNum!==H||s.index!==z}function g(M,P,N,z){const B={},G=P.attributes;let H=0;const K=N.getAttributes();for(const V in K)if(K[V].location>=0){let mt=G[V];mt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));const At={};At.attribute=mt,mt&&mt.data&&(At.data=mt.data),B[V]=At,H++}s.attributes=B,s.attributesNum=H,s.index=z}function x(){const M=s.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){const N=s.newAttributes,z=s.enabledAttributes,B=s.attributeDivisors;N[M]=1,z[M]===0&&(a.enableVertexAttribArray(M),z[M]=1),B[M]!==P&&(a.vertexAttribDivisor(M,P),B[M]=P)}function y(){const M=s.newAttributes,P=s.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==M[N]&&(a.disableVertexAttribArray(N),P[N]=0)}function _(M,P,N,z,B,G,H){H===!0?a.vertexAttribIPointer(M,P,N,B,G):a.vertexAttribPointer(M,P,N,z,B,G)}function S(M,P,N,z){x();const B=z.attributes,G=N.getAttributes(),H=P.defaultAttributeValues;for(const K in G){const V=G[K];if(V.location>=0){let rt=B[K];if(rt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){const mt=rt.normalized,At=rt.itemSize,Xt=t.get(rt);if(Xt===void 0)continue;const Jt=Xt.buffer,q=Xt.type,at=Xt.bytesPerElement,lt=q===a.INT||q===a.UNSIGNED_INT||rt.gpuType===el;if(rt.isInterleavedBufferAttribute){const nt=rt.data,bt=nt.stride,Bt=rt.offset;if(nt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<V.locationSize;Kt++)f(V.location+Kt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Kt=0;Kt<V.locationSize;Kt++)m(V.location+Kt);a.bindBuffer(a.ARRAY_BUFFER,Jt);for(let Kt=0;Kt<V.locationSize;Kt++)_(V.location+Kt,At/V.locationSize,q,mt,bt*at,(Bt+At/V.locationSize*Kt)*at,lt)}else{if(rt.isInstancedBufferAttribute){for(let nt=0;nt<V.locationSize;nt++)f(V.location+nt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let nt=0;nt<V.locationSize;nt++)m(V.location+nt);a.bindBuffer(a.ARRAY_BUFFER,Jt);for(let nt=0;nt<V.locationSize;nt++)_(V.location+nt,At/V.locationSize,q,mt,At*at,At/V.locationSize*nt*at,lt)}}else if(H!==void 0){const mt=H[K];if(mt!==void 0)switch(mt.length){case 2:a.vertexAttrib2fv(V.location,mt);break;case 3:a.vertexAttrib3fv(V.location,mt);break;case 4:a.vertexAttrib4fv(V.location,mt);break;default:a.vertexAttrib1fv(V.location,mt)}}}}y()}function R(){C();for(const M in i){const P=i[M];for(const N in P){const z=P[N];for(const B in z)h(z[B].object),delete z[B];delete P[N]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const N in P){const z=P[N];for(const B in z)h(z[B].object),delete z[B];delete P[N]}delete i[M.id]}function T(M){for(const P in i){const N=i[P];if(N[M.id]===void 0)continue;const z=N[M.id];for(const B in z)h(z[B].object),delete z[B];delete N[M.id]}}function C(){w(),o=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:C,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function a0(a,t,e){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(a.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,i,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function o0(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){return!(T!==Si&&i.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const C=T===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==nn&&i.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ii&&!C)}function l(T){if(T==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),_=a.getParameter(a.MAX_VARYING_VECTORS),S=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:R,maxSamples:b}}function r0(a){const t=this;let e=null,i=0,n=!1,s=!1;const o=new fn,r=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||n;return n=u,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=a.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:i,_=y*4;let S=f.clippingState||null;l.value=S,S=h(g,u,_,p);for(let R=0;R!==_;++R)S[R]=e[R];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,y=u.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,S=p;_!==x;++_,S+=4)o.copy(d[_]).applyMatrix4(y,r),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function l0(a){let t=new WeakMap;function e(o,r){return r===mr?o.mapping=cs:r===gr&&(o.mapping=hs),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===mr||r===gr)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Cu(l.height);return c.fromEquirectangularTexture(a,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const ns=4,vc=[.125,.215,.35,.446,.526,.582],Dn=20,ko=new to,yc=new et;let Go=null,Ho=0,Vo=0,Wo=!1;const In=(1+Math.sqrt(5))/2,ts=1/In,Mc=[new A(-In,ts,0),new A(In,ts,0),new A(-ts,0,In),new A(ts,0,In),new A(0,In,-ts),new A(0,In,ts),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Yr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Go=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Go,Ho,Vo),this._renderer.xr.enabled=Wo,t.scissorTest=!1,Ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Go=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:zi,format:Si,colorSpace:oi,depthBuffer:!1},n=_c(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c0(s)),this._blurMaterial=h0(s,t,e)}return n}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,ko)}_sceneToCubeUV(t,e,i,n){const r=new Je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(yc),h.toneMapping=vn,h.autoClear=!1;const p=new Ot({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new I(new j,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(yc),x=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(r.up.set(0,l[f],0),r.lookAt(c[f],0,0)):y===1?(r.up.set(0,0,l[f]),r.lookAt(0,c[f],0)):(r.up.set(0,l[f],0),r.lookAt(0,0,c[f]));const _=this._cubeSize;Ca(n,y*_,f>2?_:0,_,_),h.setRenderTarget(n),x&&h.render(g,r),h.render(t,r)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===cs||t.mapping===hs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new I(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Ca(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ko)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Mc[(n-s-1)%Mc.length];this._blur(t,s-1,s,o,r)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new I(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Dn-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Dn;m>Dn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Dn}`);const f=[];let y=0;for(let T=0;T<Dn;++T){const C=T/x,w=Math.exp(-C*C/2);f.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-i;const S=this._sizeLods[n],R=3*S*(n>_-ns?n-_+ns:0),b=4*(this._cubeSize-S);Ca(e,R,b,3*S,2*S),l.setRenderTarget(e),l.render(d,ko)}}function c0(a){const t=[],e=[],i=[];let n=a;const s=a-ns+1+vc.length;for(let o=0;o<s;o++){const r=Math.pow(2,n);e.push(r);let l=1/r;o>a-ns?l=vc[o-a+ns-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),_=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let b=0;b<p;b++){const T=b%3*2/3-1,C=b>2?0:-1,w=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(w,x*g*b),_.set(u,m*g*b);const M=[b,b,b,b,b,b];S.set(M,f*g*b)}const R=new ze;R.setAttribute("position",new Ue(y,x)),R.setAttribute("uv",new Ue(_,m)),R.setAttribute("faceIndex",new Ue(S,f)),t.push(R),n>ns&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _c(a,t,e){const i=new wi(a,t,e);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ca(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function h0(a,t,e){const i=new Float32Array(Dn),n=new A(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:Dn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Sc(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function wc(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function d0(a){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===mr||l===gr,h=l===cs||l===hs;if(c||h){let d=t.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Yr(a)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const p=r.image;return c&&p&&p.height>0||h&&p&&n(p)?(e===null&&(e=new Yr(a)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function n(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function u0(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&is("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function p0(a,t,e,i){const n={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete n[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],a.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let x=0;if(p!==null){const y=p.array;x=p.version;for(let _=0,S=y.length;_<S;_+=3){const R=y[_+0],b=y[_+1],T=y[_+2];u.push(R,b,b,T,T,R)}}else if(g!==void 0){const y=g.array;x=g.version;for(let _=0,S=y.length/3-1;_<S;_+=3){const R=_+0,b=_+1,T=_+2;u.push(R,b,b,T,T,R)}}else return;const m=new(Eh(u)?Lh:Ih)(u,1);m.version=x;const f=s.get(d);f&&t.remove(f),s.set(d,m)}function h(d){const u=s.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function f0(a,t,e){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,p){a.drawElements(i,p,s,u*o),e.update(p,i,1)}function c(u,p,g){g!==0&&(a.drawElementsInstanced(i,p,s,u*o,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function d(u,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];e.update(f,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function m0(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(e.calls++,o){case a.TRIANGLES:e.triangles+=r*(s/3);break;case a.LINES:e.lines+=r*(s/2);break;case a.LINE_STRIP:e.lines+=r*(s-1);break;case a.LINE_LOOP:e.lines+=r*s;break;case a.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function g0(a,t,e){const i=new WeakMap,n=new we;function s(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(r);if(u===void 0||u.count!==d){let M=function(){C.dispose(),i.delete(r),r.removeEventListener("dispose",M)};var p=M;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let S=0;g===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let R=r.attributes.position.count*S,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const T=new Float32Array(R*b*4*d),C=new Rh(T,R,b,d);C.type=Ii,C.needsUpdate=!0;const w=S*4;for(let P=0;P<d;P++){const N=f[P],z=y[P],B=_[P],G=R*b*4*P;for(let H=0;H<N.count;H++){const K=H*w;g===!0&&(n.fromBufferAttribute(N,H),T[G+K+0]=n.x,T[G+K+1]=n.y,T[G+K+2]=n.z,T[G+K+3]=0),x===!0&&(n.fromBufferAttribute(z,H),T[G+K+4]=n.x,T[G+K+5]=n.y,T[G+K+6]=n.z,T[G+K+7]=0),m===!0&&(n.fromBufferAttribute(B,H),T[G+K+8]=n.x,T[G+K+9]=n.y,T[G+K+10]=n.z,T[G+K+11]=B.itemSize===4?n.w:1)}}u={count:d,texture:C,size:new Ht(R,b)},i.set(r,u),r.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",x),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function x0(a,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function o(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const $h=new Ve,bc=new Wh(1,1),jh=new Rh,Jh=new fu,Qh=new Fh,Tc=[],Ec=[],Ac=new Float32Array(16),Rc=new Float32Array(9),Cc=new Float32Array(4);function Ts(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Tc[n];if(s===void 0&&(s=new Float32Array(n),Tc[n]=s),t!==0){i.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,a[o].toArray(s,r)}return s}function Xe(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function qe(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function eo(a,t){let e=Ec[t];e===void 0&&(e=new Int32Array(t),Ec[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function v0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function y0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2fv(this.addr,t),qe(e,t)}}function M0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;a.uniform3fv(this.addr,t),qe(e,t)}}function _0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4fv(this.addr,t),qe(e,t)}}function S0(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Cc.set(i),a.uniformMatrix2fv(this.addr,!1,Cc),qe(e,i)}}function w0(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Rc.set(i),a.uniformMatrix3fv(this.addr,!1,Rc),qe(e,i)}}function b0(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Ac.set(i),a.uniformMatrix4fv(this.addr,!1,Ac),qe(e,i)}}function T0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function E0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2iv(this.addr,t),qe(e,t)}}function A0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;a.uniform3iv(this.addr,t),qe(e,t)}}function R0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4iv(this.addr,t),qe(e,t)}}function C0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function P0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2uiv(this.addr,t),qe(e,t)}}function I0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;a.uniform3uiv(this.addr,t),qe(e,t)}}function L0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4uiv(this.addr,t),qe(e,t)}}function D0(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(bc.compareFunction=Th,s=bc):s=$h,e.setTexture2D(t||s,n)}function N0(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Jh,n)}function F0(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Qh,n)}function z0(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||jh,n)}function O0(a){switch(a){case 5126:return v0;case 35664:return y0;case 35665:return M0;case 35666:return _0;case 35674:return S0;case 35675:return w0;case 35676:return b0;case 5124:case 35670:return T0;case 35667:case 35671:return E0;case 35668:case 35672:return A0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return P0;case 36295:return I0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return z0}}function U0(a,t){a.uniform1fv(this.addr,t)}function B0(a,t){const e=Ts(t,this.size,2);a.uniform2fv(this.addr,e)}function k0(a,t){const e=Ts(t,this.size,3);a.uniform3fv(this.addr,e)}function G0(a,t){const e=Ts(t,this.size,4);a.uniform4fv(this.addr,e)}function H0(a,t){const e=Ts(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function V0(a,t){const e=Ts(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function W0(a,t){const e=Ts(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function X0(a,t){a.uniform1iv(this.addr,t)}function q0(a,t){a.uniform2iv(this.addr,t)}function Y0(a,t){a.uniform3iv(this.addr,t)}function K0(a,t){a.uniform4iv(this.addr,t)}function Z0(a,t){a.uniform1uiv(this.addr,t)}function $0(a,t){a.uniform2uiv(this.addr,t)}function j0(a,t){a.uniform3uiv(this.addr,t)}function J0(a,t){a.uniform4uiv(this.addr,t)}function Q0(a,t,e){const i=this.cache,n=t.length,s=eo(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),qe(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||$h,s[o])}function tg(a,t,e){const i=this.cache,n=t.length,s=eo(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),qe(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Jh,s[o])}function eg(a,t,e){const i=this.cache,n=t.length,s=eo(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),qe(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Qh,s[o])}function ig(a,t,e){const i=this.cache,n=t.length,s=eo(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),qe(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||jh,s[o])}function ng(a){switch(a){case 5126:return U0;case 35664:return B0;case 35665:return k0;case 35666:return G0;case 35674:return H0;case 35675:return V0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return Z0;case 36294:return $0;case 36295:return j0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ig}}class sg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=O0(e.type)}}class ag{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}}class og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const Xo=/(\w+)(\])?(\[|\.)?/g;function Pc(a,t){a.seq.push(t),a.map[t.id]=t}function rg(a,t,e){const i=a.name,n=i.length;for(Xo.lastIndex=0;;){const s=Xo.exec(i),o=Xo.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Pc(e,c===void 0?new sg(r,a,t):new ag(r,a,t));break}else{let d=e.map[r];d===void 0&&(d=new og(r),Pc(e,d)),e=d}}}class Ga{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);rg(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Ic(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const lg=37297;let cg=0;function hg(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Lc=new ie;function dg(a){xe._getMatrix(Lc,xe.workingColorSpace,a);const t=`mat3( ${Lc.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(a)){case Va:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Dc(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),n=a.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+hg(a.getShaderSource(t),o)}else return n}function ug(a,t){const e=dg(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pg(a,t){let e;switch(t){case rh:e="Linear";break;case lh:e="Reinhard";break;case ch:e="Cineon";break;case tl:e="ACESFilmic";break;case hh:e="AgX";break;case dh:e="Neutral";break;case Rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pa=new A;function fg(){xe.getLuminanceCoefficients(Pa);const a=Pa.x.toFixed(4),t=Pa.y.toFixed(4),e=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function gg(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xg(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:a.getAttribLocation(t,o),locationSize:r}}return e}function Vs(a){return a!==""}function Nc(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fc(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kr(a){return a.replace(vg,Mg)}const yg=new Map;function Mg(a,t){let e=oe[t];if(e===void 0){const i=yg.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kr(e)}const _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(a){return a.replace(_g,Sg)}function Sg(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Oc(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wg(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case cs:case hs:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tg(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case hs:t="ENVMAP_MODE_REFRACTION";break}return t}function Eg(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case oh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ed:t="ENVMAP_BLENDING_MIX";break;case Ad:t="ENVMAP_BLENDING_ADD";break}return t}function Ag(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Rg(a,t,e,i){const n=a.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=wg(e),c=bg(e),h=Tg(e),d=Eg(e),u=Ag(e),p=mg(e),g=gg(s),x=n.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),f.length>0&&(f+=`
`)):(m=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),f=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?oe.tonemapping_pars_fragment:"",e.toneMapping!==vn?pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),o=Kr(o),o=Nc(o,e),o=Fc(o,e),r=Kr(r),r=Nc(r,e),r=Fc(r,e),o=zc(o),r=zc(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=y+m+o,S=y+f+r,R=Ic(n,n.VERTEX_SHADER,_),b=Ic(n,n.FRAGMENT_SHADER,S);n.attachShader(x,R),n.attachShader(x,b),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function T(P){if(a.debug.checkShaderErrors){const N=n.getProgramInfoLog(x).trim(),z=n.getShaderInfoLog(R).trim(),B=n.getShaderInfoLog(b).trim();let G=!0,H=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(G=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,x,R,b);else{const K=Dc(n,R,"vertex"),V=Dc(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+K+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||B==="")&&(H=!1);H&&(P.diagnostics={runnable:G,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:B,prefix:f}})}n.deleteShader(R),n.deleteShader(b),C=new Ga(n,x),w=xg(n,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,lg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=b,this}let Cg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ig(t),e.set(t,i)),i}}class Ig{constructor(t){this.id=Cg++,this.code=t,this.usedTimes=0}}function Lg(a,t,e,i,n,s,o){const r=new Ch,l=new Pg,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,N,z){const B=N.fog,G=z.geometry,H=w.isMeshStandardMaterial?N.environment:null,K=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),V=K&&K.mapping===$a?K.image.height:null,rt=g[w.type];w.precision!==null&&(p=n.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const mt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,At=mt!==void 0?mt.length:0;let Xt=0;G.morphAttributes.position!==void 0&&(Xt=1),G.morphAttributes.normal!==void 0&&(Xt=2),G.morphAttributes.color!==void 0&&(Xt=3);let Jt,q,at,lt;if(rt){const st=Fi[rt];Jt=st.vertexShader,q=st.fragmentShader}else Jt=w.vertexShader,q=w.fragmentShader,l.update(w),at=l.getVertexShaderID(w),lt=l.getFragmentShaderID(w);const nt=a.getRenderTarget(),bt=a.state.buffers.depth.getReversed(),Bt=z.isInstancedMesh===!0,Kt=z.isBatchedMesh===!0,fe=!!w.map,$t=!!w.matcap,Te=!!K,D=!!w.aoMap,gt=!!w.lightMap,ot=!!w.bumpMap,pt=!!w.normalMap,it=!!w.displacementMap,Vt=!!w.emissiveMap,Mt=!!w.metalnessMap,L=!!w.roughnessMap,v=w.anisotropy>0,F=w.clearcoat>0,Z=w.dispersion>0,Q=w.iridescence>0,$=w.sheen>0,Ft=w.transmission>0,ft=v&&!!w.anisotropyMap,_t=F&&!!w.clearcoatMap,ue=F&&!!w.clearcoatNormalMap,ct=F&&!!w.clearcoatRoughnessMap,Nt=Q&&!!w.iridescenceMap,qt=Q&&!!w.iridescenceThicknessMap,Zt=$&&!!w.sheenColorMap,zt=$&&!!w.sheenRoughnessMap,me=!!w.specularMap,ee=!!w.specularColorMap,Ce=!!w.specularIntensityMap,O=Ft&&!!w.transmissionMap,vt=Ft&&!!w.thicknessMap,Y=!!w.gradientMap,tt=!!w.alphaMap,St=w.alphaTest>0,Ct=!!w.alphaHash,te=!!w.extensions;let ut=vn;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ut=a.toneMapping);const Pt={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:Jt,fragmentShader:q,defines:w.defines,customVertexShaderID:at,customFragmentShaderID:lt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Kt,batchingColor:Kt&&z._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&z.instanceColor!==null,instancingMorph:Bt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?a.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:oi,alphaToCoverage:!!w.alphaToCoverage,map:fe,matcap:$t,envMap:Te,envMapMode:Te&&K.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:gt,bumpMap:ot,normalMap:pt,displacementMap:u&&it,emissiveMap:Vt,normalMapObjectSpace:pt&&w.normalMapType===Nd,normalMapTangentSpace:pt&&w.normalMapType===bh,metalnessMap:Mt,roughnessMap:L,anisotropy:v,anisotropyMap:ft,clearcoat:F,clearcoatMap:_t,clearcoatNormalMap:ue,clearcoatRoughnessMap:ct,dispersion:Z,iridescence:Q,iridescenceMap:Nt,iridescenceThicknessMap:qt,sheen:$,sheenColorMap:Zt,sheenRoughnessMap:zt,specularMap:me,specularColorMap:ee,specularIntensityMap:Ce,transmission:Ft,transmissionMap:O,thicknessMap:vt,gradientMap:Y,opaque:w.transparent===!1&&w.blending===ss&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:St,alphaHash:Ct,combine:w.combine,mapUv:fe&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:gt&&x(w.lightMap.channel),bumpMapUv:ot&&x(w.bumpMap.channel),normalMapUv:pt&&x(w.normalMap.channel),displacementMapUv:it&&x(w.displacementMap.channel),emissiveMapUv:Vt&&x(w.emissiveMap.channel),metalnessMapUv:Mt&&x(w.metalnessMap.channel),roughnessMapUv:L&&x(w.roughnessMap.channel),anisotropyMapUv:ft&&x(w.anisotropyMap.channel),clearcoatMapUv:_t&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(w.sheenRoughnessMap.channel),specularMapUv:me&&x(w.specularMap.channel),specularColorMapUv:ee&&x(w.specularColorMap.channel),specularIntensityMapUv:Ce&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:vt&&x(w.thicknessMap.channel),alphaMapUv:tt&&x(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(pt||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(fe||tt),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&P.length>0,shadowMapType:a.shadowMap.type,toneMapping:ut,decodeVideoTexture:fe&&w.map.isVideoTexture===!0&&xe.getTransfer(w.map.colorSpace)===Ee,decodeVideoTextureEmissive:Vt&&w.emissiveMap.isVideoTexture===!0&&xe.getTransfer(w.emissiveMap.colorSpace)===Ee,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===he,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:te&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&w.extensions.multiDraw===!0||Kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function f(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(a.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),w.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),w.push(r.mask)}function S(w){const M=g[w.type];let P;if(M){const N=Fi[M];P=ms.clone(N.uniforms)}else P=w.uniforms;return P}function R(w,M){let P;for(let N=0,z=h.length;N<z;N++){const B=h[N];if(B.cacheKey===M){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Rg(a,M,w,s),h.push(P)),P}function b(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:R,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:C}}function Dg(){let a=new WeakMap;function t(o){return a.has(o)}function e(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ng(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Uc(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Bc(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(d,u,p,g,x,m){let f=a[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},a[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function r(d,u,p,g,x,m){const f=o(d,u,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):e.push(f)}function l(d,u,p,g,x,m){const f=o(d,u,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||Ng),i.length>1&&i.sort(u||Uc),n.length>1&&n.sort(u||Uc)}function h(){for(let d=t,u=a.length;d<u;d++){const p=a[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:h,sort:c}}function Fg(){let a=new WeakMap;function t(i,n){const s=a.get(i);let o;return s===void 0?(o=new Bc,a.set(i,[o])):n>=s.length?(o=new Bc,s.push(o)):o=s[n],o}function e(){a=new WeakMap}return{get:t,dispose:e}}function zg(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new et};break;case"SpotLight":e={position:new A,direction:new A,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new et,groundColor:new et};break;case"RectAreaLight":e={color:new et,position:new A,halfWidth:new A,halfHeight:new A};break}return a[t.id]=e,e}}}function Og(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Ug=0;function Bg(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function kg(a){const t=new zg,e=Og(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const n=new A,s=new jt,o=new jt;function r(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,_=0,S=0,R=0,b=0,T=0;c.sort(Bg);for(let w=0,M=c.length;w<M;w++){const P=c[w],N=P.color,z=P.intensity,B=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*z,d+=N.g*z,u+=N.b*z;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],z);T++}else if(P.isDirectionalLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,V=e.get(P);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=P.shadow.matrix,y++}i.directional[p]=H,p++}else if(P.isSpotLight){const H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(N).multiplyScalar(z),H.distance=B,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[x]=H;const K=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,K.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[x]=K.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=G,S++}x++}else if(P.isRectAreaLight){const H=t.get(P);H.color.copy(N).multiplyScalar(z),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=H,m++}else if(P.isPointLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const K=P.shadow,V=e.get(P);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=H,g++}else if(P.isHemisphereLight){const H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(z),H.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[f]=H,f++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==S||C.numSpotMaps!==R||C.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=S+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=S,C.numSpotMaps=R,C.numLightProbes=T,i.version=Ug++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const _=c[f];if(_.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),d++}else if(_.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const S=i.point[u];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:r,setupView:l,state:i}}function kc(a){const t=new kg(a),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function Gg(a){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let r;return o===void 0?(r=new kc(a),t.set(n,[r])):s>=o.length?(r=new kc(a),o.push(r)):r=o[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}const Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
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
}`;function Wg(a,t,e){let i=new ul;const n=new Ht,s=new Ht,o=new we,r=new Gu({depthPacking:Dd}),l=new Hu,c={},h=e.maxTextureSize,d={[en]:Qe,[Qe]:en,[he]:he},u=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Hg,fragmentShader:Vg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new I(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sh;let f=this.type;this.render=function(b,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=a.getRenderTarget(),M=a.getActiveCubeFace(),P=a.getActiveMipmapLevel(),N=a.state;N.setBlending(Ji),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=f!==Yi&&this.type===Yi,B=f===Yi&&this.type!==Yi;for(let G=0,H=b.length;G<H;G++){const K=b[G],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);const rt=V.getFrameExtents();if(n.multiply(rt),s.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/rt.x),n.x=s.x*rt.x,V.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/rt.y),n.y=s.y*rt.y,V.mapSize.y=s.y)),V.map===null||z===!0||B===!0){const At=this.type!==Yi?{minFilter:ai,magFilter:ai}:{};V.map!==null&&V.map.dispose(),V.map=new wi(n.x,n.y,At),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}a.setRenderTarget(V.map),a.clear();const mt=V.getViewportCount();for(let At=0;At<mt;At++){const Xt=V.getViewport(At);o.set(s.x*Xt.x,s.y*Xt.y,s.x*Xt.z,s.y*Xt.w),N.viewport(o),V.updateMatrices(K,At),i=V.getFrustum(),S(T,C,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Yi&&y(V,C),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(w,M,P)};function y(b,T){const C=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new wi(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,a.setRenderTarget(b.mapPass),a.clear(),a.renderBufferDirect(T,null,C,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,a.setRenderTarget(b.map),a.clear(),a.renderBufferDirect(T,null,C,p,x,null)}function _(b,T,C,w){let M=null;const P=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:r,a.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=M.uuid,z=T.uuid;let B=c[N];B===void 0&&(B={},c[N]=B);let G=B[z];G===void 0&&(G=M.clone(),B[z]=G,T.addEventListener("dispose",R)),M=G}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Yi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=a.properties.get(M);N.light=C}return M}function S(b,T,C,w,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Yi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const z=t.update(b),B=b.material;if(Array.isArray(B)){const G=z.groups;for(let H=0,K=G.length;H<K;H++){const V=G[H],rt=B[V.materialIndex];if(rt&&rt.visible){const mt=_(b,rt,w,M);b.onBeforeShadow(a,b,T,C,z,mt,V),a.renderBufferDirect(C,null,z,mt,b,V),b.onAfterShadow(a,b,T,C,z,mt,V)}}}else if(B.visible){const G=_(b,B,w,M);b.onBeforeShadow(a,b,T,C,z,G,null),a.renderBufferDirect(C,null,z,G,b,null),b.onAfterShadow(a,b,T,C,z,G,null)}}const N=b.children;for(let z=0,B=N.length;z<B;z++)S(N[z],T,C,w,M)}function R(b){b.target.removeEventListener("dispose",R);for(const C in c){const w=c[C],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Xg={[lr]:cr,[hr]:pr,[dr]:fr,[ls]:ur,[cr]:lr,[pr]:hr,[fr]:dr,[ur]:ls};function qg(a,t){function e(){let O=!1;const vt=new we;let Y=null;const tt=new we(0,0,0,0);return{setMask:function(St){Y!==St&&!O&&(a.colorMask(St,St,St,St),Y=St)},setLocked:function(St){O=St},setClear:function(St,Ct,te,ut,Pt){Pt===!0&&(St*=ut,Ct*=ut,te*=ut),vt.set(St,Ct,te,ut),tt.equals(vt)===!1&&(a.clearColor(St,Ct,te,ut),tt.copy(vt))},reset:function(){O=!1,Y=null,tt.set(-1,0,0,0)}}}function i(){let O=!1,vt=!1,Y=null,tt=null,St=null;return{setReversed:function(Ct){if(vt!==Ct){const te=t.get("EXT_clip_control");vt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const ut=St;St=null,this.setClear(ut)}vt=Ct},getReversed:function(){return vt},setTest:function(Ct){Ct?nt(a.DEPTH_TEST):bt(a.DEPTH_TEST)},setMask:function(Ct){Y!==Ct&&!O&&(a.depthMask(Ct),Y=Ct)},setFunc:function(Ct){if(vt&&(Ct=Xg[Ct]),tt!==Ct){switch(Ct){case lr:a.depthFunc(a.NEVER);break;case cr:a.depthFunc(a.ALWAYS);break;case hr:a.depthFunc(a.LESS);break;case ls:a.depthFunc(a.LEQUAL);break;case dr:a.depthFunc(a.EQUAL);break;case ur:a.depthFunc(a.GEQUAL);break;case pr:a.depthFunc(a.GREATER);break;case fr:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}tt=Ct}},setLocked:function(Ct){O=Ct},setClear:function(Ct){St!==Ct&&(vt&&(Ct=1-Ct),a.clearDepth(Ct),St=Ct)},reset:function(){O=!1,Y=null,tt=null,St=null,vt=!1}}}function n(){let O=!1,vt=null,Y=null,tt=null,St=null,Ct=null,te=null,ut=null,Pt=null;return{setTest:function(st){O||(st?nt(a.STENCIL_TEST):bt(a.STENCIL_TEST))},setMask:function(st){vt!==st&&!O&&(a.stencilMask(st),vt=st)},setFunc:function(st,xt,kt){(Y!==st||tt!==xt||St!==kt)&&(a.stencilFunc(st,xt,kt),Y=st,tt=xt,St=kt)},setOp:function(st,xt,kt){(Ct!==st||te!==xt||ut!==kt)&&(a.stencilOp(st,xt,kt),Ct=st,te=xt,ut=kt)},setLocked:function(st){O=st},setClear:function(st){Pt!==st&&(a.clearStencil(st),Pt=st)},reset:function(){O=!1,vt=null,Y=null,tt=null,St=null,Ct=null,te=null,ut=null,Pt=null}}}const s=new e,o=new i,r=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,_=null,S=null,R=null,b=null,T=new et(0,0,0),C=0,w=!1,M=null,P=null,N=null,z=null,B=null;const G=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,K=0;const V=a.getParameter(a.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=K>=2);let rt=null,mt={};const At=a.getParameter(a.SCISSOR_BOX),Xt=a.getParameter(a.VIEWPORT),Jt=new we().fromArray(At),q=new we().fromArray(Xt);function at(O,vt,Y,tt){const St=new Uint8Array(4),Ct=a.createTexture();a.bindTexture(O,Ct),a.texParameteri(O,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(O,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let te=0;te<Y;te++)O===a.TEXTURE_3D||O===a.TEXTURE_2D_ARRAY?a.texImage3D(vt,0,a.RGBA,1,1,tt,0,a.RGBA,a.UNSIGNED_BYTE,St):a.texImage2D(vt+te,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,St);return Ct}const lt={};lt[a.TEXTURE_2D]=at(a.TEXTURE_2D,a.TEXTURE_2D,1),lt[a.TEXTURE_CUBE_MAP]=at(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[a.TEXTURE_2D_ARRAY]=at(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),lt[a.TEXTURE_3D]=at(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),nt(a.DEPTH_TEST),o.setFunc(ls),ot(!1),pt(wl),nt(a.CULL_FACE),D(Ji);function nt(O){h[O]!==!0&&(a.enable(O),h[O]=!0)}function bt(O){h[O]!==!1&&(a.disable(O),h[O]=!1)}function Bt(O,vt){return d[O]!==vt?(a.bindFramebuffer(O,vt),d[O]=vt,O===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=vt),O===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=vt),!0):!1}function Kt(O,vt){let Y=p,tt=!1;if(O){Y=u.get(vt),Y===void 0&&(Y=[],u.set(vt,Y));const St=O.textures;if(Y.length!==St.length||Y[0]!==a.COLOR_ATTACHMENT0){for(let Ct=0,te=St.length;Ct<te;Ct++)Y[Ct]=a.COLOR_ATTACHMENT0+Ct;Y.length=St.length,tt=!0}}else Y[0]!==a.BACK&&(Y[0]=a.BACK,tt=!0);tt&&a.drawBuffers(Y)}function fe(O){return g!==O?(a.useProgram(O),g=O,!0):!1}const $t={[Ln]:a.FUNC_ADD,[cd]:a.FUNC_SUBTRACT,[hd]:a.FUNC_REVERSE_SUBTRACT};$t[dd]=a.MIN,$t[ud]=a.MAX;const Te={[pd]:a.ZERO,[fd]:a.ONE,[md]:a.SRC_COLOR,[or]:a.SRC_ALPHA,[_d]:a.SRC_ALPHA_SATURATE,[yd]:a.DST_COLOR,[xd]:a.DST_ALPHA,[gd]:a.ONE_MINUS_SRC_COLOR,[rr]:a.ONE_MINUS_SRC_ALPHA,[Md]:a.ONE_MINUS_DST_COLOR,[vd]:a.ONE_MINUS_DST_ALPHA,[Sd]:a.CONSTANT_COLOR,[wd]:a.ONE_MINUS_CONSTANT_COLOR,[bd]:a.CONSTANT_ALPHA,[Td]:a.ONE_MINUS_CONSTANT_ALPHA};function D(O,vt,Y,tt,St,Ct,te,ut,Pt,st){if(O===Ji){x===!0&&(bt(a.BLEND),x=!1);return}if(x===!1&&(nt(a.BLEND),x=!0),O!==ld){if(O!==m||st!==w){if((f!==Ln||S!==Ln)&&(a.blendEquation(a.FUNC_ADD),f=Ln,S=Ln),st)switch(O){case ss:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Me:a.blendFunc(a.ONE,a.ONE);break;case bl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Tl:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ss:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Me:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case bl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Tl:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,R=null,b=null,T.set(0,0,0),C=0,m=O,w=st}return}St=St||vt,Ct=Ct||Y,te=te||tt,(vt!==f||St!==S)&&(a.blendEquationSeparate($t[vt],$t[St]),f=vt,S=St),(Y!==y||tt!==_||Ct!==R||te!==b)&&(a.blendFuncSeparate(Te[Y],Te[tt],Te[Ct],Te[te]),y=Y,_=tt,R=Ct,b=te),(ut.equals(T)===!1||Pt!==C)&&(a.blendColor(ut.r,ut.g,ut.b,Pt),T.copy(ut),C=Pt),m=O,w=!1}function gt(O,vt){O.side===he?bt(a.CULL_FACE):nt(a.CULL_FACE);let Y=O.side===Qe;vt&&(Y=!Y),ot(Y),O.blending===ss&&O.transparent===!1?D(Ji):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const tt=O.stencilWrite;r.setTest(tt),tt&&(r.setMask(O.stencilWriteMask),r.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),r.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Vt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(a.SAMPLE_ALPHA_TO_COVERAGE):bt(a.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){M!==O&&(O?a.frontFace(a.CW):a.frontFace(a.CCW),M=O)}function pt(O){O!==od?(nt(a.CULL_FACE),O!==P&&(O===wl?a.cullFace(a.BACK):O===rd?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):bt(a.CULL_FACE),P=O}function it(O){O!==N&&(H&&a.lineWidth(O),N=O)}function Vt(O,vt,Y){O?(nt(a.POLYGON_OFFSET_FILL),(z!==vt||B!==Y)&&(a.polygonOffset(vt,Y),z=vt,B=Y)):bt(a.POLYGON_OFFSET_FILL)}function Mt(O){O?nt(a.SCISSOR_TEST):bt(a.SCISSOR_TEST)}function L(O){O===void 0&&(O=a.TEXTURE0+G-1),rt!==O&&(a.activeTexture(O),rt=O)}function v(O,vt,Y){Y===void 0&&(rt===null?Y=a.TEXTURE0+G-1:Y=rt);let tt=mt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},mt[Y]=tt),(tt.type!==O||tt.texture!==vt)&&(rt!==Y&&(a.activeTexture(Y),rt=Y),a.bindTexture(O,vt||lt[O]),tt.type=O,tt.texture=vt)}function F(){const O=mt[rt];O!==void 0&&O.type!==void 0&&(a.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{a.compressedTexImage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{a.compressedTexImage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{a.texSubImage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{a.texSubImage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{a.texStorage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{a.texStorage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{a.texImage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{a.texImage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(O){Jt.equals(O)===!1&&(a.scissor(O.x,O.y,O.z,O.w),Jt.copy(O))}function zt(O){q.equals(O)===!1&&(a.viewport(O.x,O.y,O.z,O.w),q.copy(O))}function me(O,vt){let Y=c.get(vt);Y===void 0&&(Y=new WeakMap,c.set(vt,Y));let tt=Y.get(O);tt===void 0&&(tt=a.getUniformBlockIndex(vt,O.name),Y.set(O,tt))}function ee(O,vt){const tt=c.get(vt).get(O);l.get(vt)!==tt&&(a.uniformBlockBinding(vt,tt,O.__bindingPointIndex),l.set(vt,tt))}function Ce(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},rt=null,mt={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,_=null,S=null,R=null,b=null,T=new et(0,0,0),C=0,w=!1,M=null,P=null,N=null,z=null,B=null,Jt.set(0,0,a.canvas.width,a.canvas.height),q.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:nt,disable:bt,bindFramebuffer:Bt,drawBuffers:Kt,useProgram:fe,setBlending:D,setMaterial:gt,setFlipSided:ot,setCullFace:pt,setLineWidth:it,setPolygonOffset:Vt,setScissorTest:Mt,activeTexture:L,bindTexture:v,unbindTexture:F,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:Nt,texImage3D:qt,updateUBOMapping:me,uniformBlockBinding:ee,texStorage2D:ue,texStorage3D:ct,texSubImage2D:$,texSubImage3D:Ft,compressedTexSubImage2D:ft,compressedTexSubImage3D:_t,scissor:Zt,viewport:zt,reset:Ce}}function Yg(a,t,e,i,n,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,v){return p?new OffscreenCanvas(L,v):$s("canvas")}function x(L,v,F){let Z=1;const Q=Mt(L);if((Q.width>F||Q.height>F)&&(Z=F/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const $=Math.floor(Z*Q.width),Ft=Math.floor(Z*Q.height);d===void 0&&(d=g($,Ft));const ft=v?g($,Ft):d;return ft.width=$,ft.height=Ft,ft.getContext("2d").drawImage(L,0,0,$,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Ft+")."),ft}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){a.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?a.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function _(L,v,F,Z,Q=!1){if(L!==null){if(a[L]!==void 0)return a[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=v;if(v===a.RED&&(F===a.FLOAT&&($=a.R32F),F===a.HALF_FLOAT&&($=a.R16F),F===a.UNSIGNED_BYTE&&($=a.R8)),v===a.RED_INTEGER&&(F===a.UNSIGNED_BYTE&&($=a.R8UI),F===a.UNSIGNED_SHORT&&($=a.R16UI),F===a.UNSIGNED_INT&&($=a.R32UI),F===a.BYTE&&($=a.R8I),F===a.SHORT&&($=a.R16I),F===a.INT&&($=a.R32I)),v===a.RG&&(F===a.FLOAT&&($=a.RG32F),F===a.HALF_FLOAT&&($=a.RG16F),F===a.UNSIGNED_BYTE&&($=a.RG8)),v===a.RG_INTEGER&&(F===a.UNSIGNED_BYTE&&($=a.RG8UI),F===a.UNSIGNED_SHORT&&($=a.RG16UI),F===a.UNSIGNED_INT&&($=a.RG32UI),F===a.BYTE&&($=a.RG8I),F===a.SHORT&&($=a.RG16I),F===a.INT&&($=a.RG32I)),v===a.RGB_INTEGER&&(F===a.UNSIGNED_BYTE&&($=a.RGB8UI),F===a.UNSIGNED_SHORT&&($=a.RGB16UI),F===a.UNSIGNED_INT&&($=a.RGB32UI),F===a.BYTE&&($=a.RGB8I),F===a.SHORT&&($=a.RGB16I),F===a.INT&&($=a.RGB32I)),v===a.RGBA_INTEGER&&(F===a.UNSIGNED_BYTE&&($=a.RGBA8UI),F===a.UNSIGNED_SHORT&&($=a.RGBA16UI),F===a.UNSIGNED_INT&&($=a.RGBA32UI),F===a.BYTE&&($=a.RGBA8I),F===a.SHORT&&($=a.RGBA16I),F===a.INT&&($=a.RGBA32I)),v===a.RGB&&F===a.UNSIGNED_INT_5_9_9_9_REV&&($=a.RGB9_E5),v===a.RGBA){const Ft=Q?Va:xe.getTransfer(Z);F===a.FLOAT&&($=a.RGBA32F),F===a.HALF_FLOAT&&($=a.RGBA16F),F===a.UNSIGNED_BYTE&&($=Ft===Ee?a.SRGB8_ALPHA8:a.RGBA8),F===a.UNSIGNED_SHORT_4_4_4_4&&($=a.RGBA4),F===a.UNSIGNED_SHORT_5_5_5_1&&($=a.RGB5_A1)}return($===a.R16F||$===a.R32F||$===a.RG16F||$===a.RG32F||$===a.RGBA16F||$===a.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function S(L,v){let F;return L?v===null||v===Nn||v===ds?F=a.DEPTH24_STENCIL8:v===Ii?F=a.DEPTH32F_STENCIL8:v===Ys&&(F=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===ds?F=a.DEPTH_COMPONENT24:v===Ii?F=a.DEPTH_COMPONENT32F:v===Ys&&(F=a.DEPTH_COMPONENT16),F}function R(L,v){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ai&&L.minFilter!==mi?Math.log2(Math.max(v.width,v.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?v.mipmaps.length:1}function b(L){const v=L.target;v.removeEventListener("dispose",b),C(v),v.isVideoTexture&&h.delete(v)}function T(L){const v=L.target;v.removeEventListener("dispose",T),M(v)}function C(L){const v=i.get(L);if(v.__webglInit===void 0)return;const F=L.source,Z=u.get(F);if(Z){const Q=Z[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(L),Object.keys(Z).length===0&&u.delete(F)}i.remove(L)}function w(L){const v=i.get(L);a.deleteTexture(v.__webglTexture);const F=L.source,Z=u.get(F);delete Z[v.__cacheKey],o.memory.textures--}function M(L){const v=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let Q=0;Q<v.__webglFramebuffer[Z].length;Q++)a.deleteFramebuffer(v.__webglFramebuffer[Z][Q]);else a.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&a.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)a.deleteFramebuffer(v.__webglFramebuffer[Z]);else a.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&a.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&a.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&a.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&a.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=L.textures;for(let Z=0,Q=F.length;Z<Q;Z++){const $=i.get(F[Z]);$.__webglTexture&&(a.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(F[Z])}i.remove(L)}let P=0;function N(){P=0}function z(){const L=P;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),P+=1,L}function B(L){const v=[];return v.push(L.wrapS),v.push(L.wrapT),v.push(L.wrapR||0),v.push(L.magFilter),v.push(L.minFilter),v.push(L.anisotropy),v.push(L.internalFormat),v.push(L.format),v.push(L.type),v.push(L.generateMipmaps),v.push(L.premultiplyAlpha),v.push(L.flipY),v.push(L.unpackAlignment),v.push(L.colorSpace),v.join()}function G(L,v){const F=i.get(L);if(L.isVideoTexture&&it(L),L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,L,v);return}}e.bindTexture(a.TEXTURE_2D,F.__webglTexture,a.TEXTURE0+v)}function H(L,v){const F=i.get(L);if(L.version>0&&F.__version!==L.version){q(F,L,v);return}e.bindTexture(a.TEXTURE_2D_ARRAY,F.__webglTexture,a.TEXTURE0+v)}function K(L,v){const F=i.get(L);if(L.version>0&&F.__version!==L.version){q(F,L,v);return}e.bindTexture(a.TEXTURE_3D,F.__webglTexture,a.TEXTURE0+v)}function V(L,v){const F=i.get(L);if(L.version>0&&F.__version!==L.version){at(F,L,v);return}e.bindTexture(a.TEXTURE_CUBE_MAP,F.__webglTexture,a.TEXTURE0+v)}const rt={[We]:a.REPEAT,[Zi]:a.CLAMP_TO_EDGE,[Ha]:a.MIRRORED_REPEAT},mt={[ai]:a.NEAREST,[ph]:a.NEAREST_MIPMAP_NEAREST,[Hs]:a.NEAREST_MIPMAP_LINEAR,[mi]:a.LINEAR,[Fa]:a.LINEAR_MIPMAP_NEAREST,[$i]:a.LINEAR_MIPMAP_LINEAR},At={[Fd]:a.NEVER,[Gd]:a.ALWAYS,[zd]:a.LESS,[Th]:a.LEQUAL,[Od]:a.EQUAL,[kd]:a.GEQUAL,[Ud]:a.GREATER,[Bd]:a.NOTEQUAL};function Xt(L,v){if(v.type===Ii&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===mi||v.magFilter===Fa||v.magFilter===Hs||v.magFilter===$i||v.minFilter===mi||v.minFilter===Fa||v.minFilter===Hs||v.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(L,a.TEXTURE_WRAP_S,rt[v.wrapS]),a.texParameteri(L,a.TEXTURE_WRAP_T,rt[v.wrapT]),(L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY)&&a.texParameteri(L,a.TEXTURE_WRAP_R,rt[v.wrapR]),a.texParameteri(L,a.TEXTURE_MAG_FILTER,mt[v.magFilter]),a.texParameteri(L,a.TEXTURE_MIN_FILTER,mt[v.minFilter]),v.compareFunction&&(a.texParameteri(L,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(L,a.TEXTURE_COMPARE_FUNC,At[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ai||v.minFilter!==Hs&&v.minFilter!==$i||v.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");a.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Jt(L,v){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,v.addEventListener("dispose",b));const Z=v.source;let Q=u.get(Z);Q===void 0&&(Q={},u.set(Z,Q));const $=B(v);if($!==L.__cacheKey){Q[$]===void 0&&(Q[$]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Q[$].usedTimes++;const Ft=Q[L.__cacheKey];Ft!==void 0&&(Q[L.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(v)),L.__cacheKey=$,L.__webglTexture=Q[$].texture}return F}function q(L,v,F){let Z=a.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=a.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=a.TEXTURE_3D);const Q=Jt(L,v),$=v.source;e.bindTexture(Z,L.__webglTexture,a.TEXTURE0+F);const Ft=i.get($);if($.version!==Ft.__version||Q===!0){e.activeTexture(a.TEXTURE0+F);const ft=xe.getPrimaries(xe.workingColorSpace),_t=v.colorSpace===mn?null:xe.getPrimaries(v.colorSpace),ue=v.colorSpace===mn||ft===_t?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,v.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,v.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ct=x(v.image,!1,n.maxTextureSize);ct=Vt(v,ct);const Nt=s.convert(v.format,v.colorSpace),qt=s.convert(v.type);let Zt=_(v.internalFormat,Nt,qt,v.colorSpace,v.isVideoTexture);Xt(Z,v);let zt;const me=v.mipmaps,ee=v.isVideoTexture!==!0,Ce=Ft.__version===void 0||Q===!0,O=$.dataReady,vt=R(v,ct);if(v.isDepthTexture)Zt=S(v.format===us,v.type),Ce&&(ee?e.texStorage2D(a.TEXTURE_2D,1,Zt,ct.width,ct.height):e.texImage2D(a.TEXTURE_2D,0,Zt,ct.width,ct.height,0,Nt,qt,null));else if(v.isDataTexture)if(me.length>0){ee&&Ce&&e.texStorage2D(a.TEXTURE_2D,vt,Zt,me[0].width,me[0].height);for(let Y=0,tt=me.length;Y<tt;Y++)zt=me[Y],ee?O&&e.texSubImage2D(a.TEXTURE_2D,Y,0,0,zt.width,zt.height,Nt,qt,zt.data):e.texImage2D(a.TEXTURE_2D,Y,Zt,zt.width,zt.height,0,Nt,qt,zt.data);v.generateMipmaps=!1}else ee?(Ce&&e.texStorage2D(a.TEXTURE_2D,vt,Zt,ct.width,ct.height),O&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,ct.width,ct.height,Nt,qt,ct.data)):e.texImage2D(a.TEXTURE_2D,0,Zt,ct.width,ct.height,0,Nt,qt,ct.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ee&&Ce&&e.texStorage3D(a.TEXTURE_2D_ARRAY,vt,Zt,me[0].width,me[0].height,ct.depth);for(let Y=0,tt=me.length;Y<tt;Y++)if(zt=me[Y],v.format!==Si)if(Nt!==null)if(ee){if(O)if(v.layerUpdates.size>0){const St=xc(zt.width,zt.height,v.format,v.type);for(const Ct of v.layerUpdates){const te=zt.data.subarray(Ct*St/zt.data.BYTES_PER_ELEMENT,(Ct+1)*St/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Y,0,0,Ct,zt.width,zt.height,1,Nt,te)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Y,0,0,0,zt.width,zt.height,ct.depth,Nt,zt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Y,Zt,zt.width,zt.height,ct.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?O&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,Y,0,0,0,zt.width,zt.height,ct.depth,Nt,qt,zt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,Y,Zt,zt.width,zt.height,ct.depth,0,Nt,qt,zt.data)}else{ee&&Ce&&e.texStorage2D(a.TEXTURE_2D,vt,Zt,me[0].width,me[0].height);for(let Y=0,tt=me.length;Y<tt;Y++)zt=me[Y],v.format!==Si?Nt!==null?ee?O&&e.compressedTexSubImage2D(a.TEXTURE_2D,Y,0,0,zt.width,zt.height,Nt,zt.data):e.compressedTexImage2D(a.TEXTURE_2D,Y,Zt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?O&&e.texSubImage2D(a.TEXTURE_2D,Y,0,0,zt.width,zt.height,Nt,qt,zt.data):e.texImage2D(a.TEXTURE_2D,Y,Zt,zt.width,zt.height,0,Nt,qt,zt.data)}else if(v.isDataArrayTexture)if(ee){if(Ce&&e.texStorage3D(a.TEXTURE_2D_ARRAY,vt,Zt,ct.width,ct.height,ct.depth),O)if(v.layerUpdates.size>0){const Y=xc(ct.width,ct.height,v.format,v.type);for(const tt of v.layerUpdates){const St=ct.data.subarray(tt*Y/ct.data.BYTES_PER_ELEMENT,(tt+1)*Y/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,tt,ct.width,ct.height,1,Nt,qt,St)}v.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Nt,qt,ct.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Zt,ct.width,ct.height,ct.depth,0,Nt,qt,ct.data);else if(v.isData3DTexture)ee?(Ce&&e.texStorage3D(a.TEXTURE_3D,vt,Zt,ct.width,ct.height,ct.depth),O&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Nt,qt,ct.data)):e.texImage3D(a.TEXTURE_3D,0,Zt,ct.width,ct.height,ct.depth,0,Nt,qt,ct.data);else if(v.isFramebufferTexture){if(Ce)if(ee)e.texStorage2D(a.TEXTURE_2D,vt,Zt,ct.width,ct.height);else{let Y=ct.width,tt=ct.height;for(let St=0;St<vt;St++)e.texImage2D(a.TEXTURE_2D,St,Zt,Y,tt,0,Nt,qt,null),Y>>=1,tt>>=1}}else if(me.length>0){if(ee&&Ce){const Y=Mt(me[0]);e.texStorage2D(a.TEXTURE_2D,vt,Zt,Y.width,Y.height)}for(let Y=0,tt=me.length;Y<tt;Y++)zt=me[Y],ee?O&&e.texSubImage2D(a.TEXTURE_2D,Y,0,0,Nt,qt,zt):e.texImage2D(a.TEXTURE_2D,Y,Zt,Nt,qt,zt);v.generateMipmaps=!1}else if(ee){if(Ce){const Y=Mt(ct);e.texStorage2D(a.TEXTURE_2D,vt,Zt,Y.width,Y.height)}O&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,Nt,qt,ct)}else e.texImage2D(a.TEXTURE_2D,0,Zt,Nt,qt,ct);m(v)&&f(Z),Ft.__version=$.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function at(L,v,F){if(v.image.length!==6)return;const Z=Jt(L,v),Q=v.source;e.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture,a.TEXTURE0+F);const $=i.get(Q);if(Q.version!==$.__version||Z===!0){e.activeTexture(a.TEXTURE0+F);const Ft=xe.getPrimaries(xe.workingColorSpace),ft=v.colorSpace===mn?null:xe.getPrimaries(v.colorSpace),_t=v.colorSpace===mn||Ft===ft?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,v.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,v.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const ue=v.isCompressedTexture||v.image[0].isCompressedTexture,ct=v.image[0]&&v.image[0].isDataTexture,Nt=[];for(let tt=0;tt<6;tt++)!ue&&!ct?Nt[tt]=x(v.image[tt],!0,n.maxCubemapSize):Nt[tt]=ct?v.image[tt].image:v.image[tt],Nt[tt]=Vt(v,Nt[tt]);const qt=Nt[0],Zt=s.convert(v.format,v.colorSpace),zt=s.convert(v.type),me=_(v.internalFormat,Zt,zt,v.colorSpace),ee=v.isVideoTexture!==!0,Ce=$.__version===void 0||Z===!0,O=Q.dataReady;let vt=R(v,qt);Xt(a.TEXTURE_CUBE_MAP,v);let Y;if(ue){ee&&Ce&&e.texStorage2D(a.TEXTURE_CUBE_MAP,vt,me,qt.width,qt.height);for(let tt=0;tt<6;tt++){Y=Nt[tt].mipmaps;for(let St=0;St<Y.length;St++){const Ct=Y[St];v.format!==Si?Zt!==null?ee?O&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,0,0,Ct.width,Ct.height,Zt,Ct.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,me,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?O&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,0,0,Ct.width,Ct.height,Zt,zt,Ct.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,me,Ct.width,Ct.height,0,Zt,zt,Ct.data)}}}else{if(Y=v.mipmaps,ee&&Ce){Y.length>0&&vt++;const tt=Mt(Nt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,vt,me,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ct){ee?O&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Nt[tt].width,Nt[tt].height,Zt,zt,Nt[tt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,me,Nt[tt].width,Nt[tt].height,0,Zt,zt,Nt[tt].data);for(let St=0;St<Y.length;St++){const te=Y[St].image[tt].image;ee?O&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,0,0,te.width,te.height,Zt,zt,te.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,me,te.width,te.height,0,Zt,zt,te.data)}}else{ee?O&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Zt,zt,Nt[tt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,me,Zt,zt,Nt[tt]);for(let St=0;St<Y.length;St++){const Ct=Y[St];ee?O&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,0,0,Zt,zt,Ct.image[tt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,me,Zt,zt,Ct.image[tt])}}}m(v)&&f(a.TEXTURE_CUBE_MAP),$.__version=Q.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function lt(L,v,F,Z,Q,$){const Ft=s.convert(F.format,F.colorSpace),ft=s.convert(F.type),_t=_(F.internalFormat,Ft,ft,F.colorSpace),ue=i.get(v),ct=i.get(F);if(ct.__renderTarget=v,!ue.__hasExternalTextures){const Nt=Math.max(1,v.width>>$),qt=Math.max(1,v.height>>$);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,_t,Nt,qt,v.depth,0,Ft,ft,null):e.texImage2D(Q,$,_t,Nt,qt,0,Ft,ft,null)}e.bindFramebuffer(a.FRAMEBUFFER,L),pt(v)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Z,Q,ct.__webglTexture,0,ot(v)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Z,Q,ct.__webglTexture,$),e.bindFramebuffer(a.FRAMEBUFFER,null)}function nt(L,v,F){if(a.bindRenderbuffer(a.RENDERBUFFER,L),v.depthBuffer){const Z=v.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,$=S(v.stencilBuffer,Q),Ft=v.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ft=ot(v);pt(v)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ft,$,v.width,v.height):F?a.renderbufferStorageMultisample(a.RENDERBUFFER,ft,$,v.width,v.height):a.renderbufferStorage(a.RENDERBUFFER,$,v.width,v.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ft,a.RENDERBUFFER,L)}else{const Z=v.textures;for(let Q=0;Q<Z.length;Q++){const $=Z[Q],Ft=s.convert($.format,$.colorSpace),ft=s.convert($.type),_t=_($.internalFormat,Ft,ft,$.colorSpace),ue=ot(v);F&&pt(v)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,ue,_t,v.width,v.height):pt(v)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ue,_t,v.width,v.height):a.renderbufferStorage(a.RENDERBUFFER,_t,v.width,v.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function bt(L,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,L),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);const Q=Z.__webglTexture,$=ot(v);if(v.depthTexture.format===as)pt(v)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0);else if(v.depthTexture.format===us)pt(v)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Bt(L){const v=i.get(L),F=L.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Z}if(L.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");bt(v.__webglFramebuffer,L)}else if(F){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(a.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=a.createRenderbuffer(),nt(v.__webglDepthbuffer[Z],L,!1);else{const Q=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer[Z];a.bindRenderbuffer(a.RENDERBUFFER,$),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,$)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=a.createRenderbuffer(),nt(v.__webglDepthbuffer,L,!1);else{const Z=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,Q)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Kt(L,v,F){const Z=i.get(L);v!==void 0&&lt(Z.__webglFramebuffer,L,L.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),F!==void 0&&Bt(L)}function fe(L){const v=L.texture,F=i.get(L),Z=i.get(v);L.addEventListener("dispose",T);const Q=L.textures,$=L.isWebGLCubeRenderTarget===!0,Ft=Q.length>1;if(Ft||(Z.__webglTexture===void 0&&(Z.__webglTexture=a.createTexture()),Z.__version=v.version,o.memory.textures++),$){F.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ft]=[];for(let _t=0;_t<v.mipmaps.length;_t++)F.__webglFramebuffer[ft][_t]=a.createFramebuffer()}else F.__webglFramebuffer[ft]=a.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ft=0;ft<v.mipmaps.length;ft++)F.__webglFramebuffer[ft]=a.createFramebuffer()}else F.__webglFramebuffer=a.createFramebuffer();if(Ft)for(let ft=0,_t=Q.length;ft<_t;ft++){const ue=i.get(Q[ft]);ue.__webglTexture===void 0&&(ue.__webglTexture=a.createTexture(),o.memory.textures++)}if(L.samples>0&&pt(L)===!1){F.__webglMultisampledFramebuffer=a.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ft=0;ft<Q.length;ft++){const _t=Q[ft];F.__webglColorRenderbuffer[ft]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,F.__webglColorRenderbuffer[ft]);const ue=s.convert(_t.format,_t.colorSpace),ct=s.convert(_t.type),Nt=_(_t.internalFormat,ue,ct,_t.colorSpace,L.isXRRenderTarget===!0),qt=ot(L);a.renderbufferStorageMultisample(a.RENDERBUFFER,qt,Nt,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.RENDERBUFFER,F.__webglColorRenderbuffer[ft])}a.bindRenderbuffer(a.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=a.createRenderbuffer(),nt(F.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if($){e.bindTexture(a.TEXTURE_CUBE_MAP,Z.__webglTexture),Xt(a.TEXTURE_CUBE_MAP,v);for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)lt(F.__webglFramebuffer[ft][_t],L,v,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else lt(F.__webglFramebuffer[ft],L,v,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(v)&&f(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let ft=0,_t=Q.length;ft<_t;ft++){const ue=Q[ft],ct=i.get(ue);e.bindTexture(a.TEXTURE_2D,ct.__webglTexture),Xt(a.TEXTURE_2D,ue),lt(F.__webglFramebuffer,L,ue,a.COLOR_ATTACHMENT0+ft,a.TEXTURE_2D,0),m(ue)&&f(a.TEXTURE_2D)}e.unbindTexture()}else{let ft=a.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Xt(ft,v),v.mipmaps&&v.mipmaps.length>0)for(let _t=0;_t<v.mipmaps.length;_t++)lt(F.__webglFramebuffer[_t],L,v,a.COLOR_ATTACHMENT0,ft,_t);else lt(F.__webglFramebuffer,L,v,a.COLOR_ATTACHMENT0,ft,0);m(v)&&f(ft),e.unbindTexture()}L.depthBuffer&&Bt(L)}function $t(L){const v=L.textures;for(let F=0,Z=v.length;F<Z;F++){const Q=v[F];if(m(Q)){const $=y(L),Ft=i.get(Q).__webglTexture;e.bindTexture($,Ft),f($),e.unbindTexture()}}}const Te=[],D=[];function gt(L){if(L.samples>0){if(pt(L)===!1){const v=L.textures,F=L.width,Z=L.height;let Q=a.COLOR_BUFFER_BIT;const $=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ft=i.get(L),ft=v.length>1;if(ft)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(a.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+_t,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Ft.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+_t,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),ft){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ft.__webglColorRenderbuffer[_t]);const ue=i.get(v[_t]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,ue,0)}a.blitFramebuffer(0,0,F,Z,0,0,F,Z,Q,a.NEAREST),l===!0&&(Te.length=0,D.length=0,Te.push(a.COLOR_ATTACHMENT0+_t),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Te.push($),D.push($),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,D)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(a.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+_t,a.RENDERBUFFER,Ft.__webglColorRenderbuffer[_t]);const ue=i.get(v[_t]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Ft.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+_t,a.TEXTURE_2D,ue,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const v=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[v])}}}function ot(L){return Math.min(n.maxSamples,L.samples)}function pt(L){const v=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function it(L){const v=o.render.frame;h.get(L)!==v&&(h.set(L,v),L.update())}function Vt(L,v){const F=L.colorSpace,Z=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==oi&&F!==mn&&(xe.getTransfer(F)===Ee?(Z!==Si||Q!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function Mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Kt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=pt}function Kg(a,t){function e(i,n=mn){let s;const o=xe.getTransfer(n);if(i===nn)return a.UNSIGNED_BYTE;if(i===il)return a.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return a.UNSIGNED_SHORT_5_5_5_1;if(i===gh)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return a.BYTE;if(i===mh)return a.SHORT;if(i===Ys)return a.UNSIGNED_SHORT;if(i===el)return a.INT;if(i===Nn)return a.UNSIGNED_INT;if(i===Ii)return a.FLOAT;if(i===zi)return a.HALF_FLOAT;if(i===xh)return a.ALPHA;if(i===vh)return a.RGB;if(i===Si)return a.RGBA;if(i===yh)return a.LUMINANCE;if(i===Mh)return a.LUMINANCE_ALPHA;if(i===as)return a.DEPTH_COMPONENT;if(i===us)return a.DEPTH_STENCIL;if(i===sl)return a.RED;if(i===al)return a.RED_INTEGER;if(i===_h)return a.RG;if(i===ol)return a.RG_INTEGER;if(i===rl)return a.RGBA_INTEGER;if(i===za||i===Oa||i===Ua||i===Ba)if(o===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xr||i===vr||i===yr||i===Mr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_r||i===Sr||i===wr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===_r||i===Sr)return o===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===br||i===Tr||i===Er||i===Ar||i===Rr||i===Cr||i===Pr||i===Ir||i===Lr||i===Dr||i===Nr||i===Fr||i===zr||i===Or)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===br)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Er)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ar)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ir)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zr)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Or)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===Ur||i===Br)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ka)return o===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ur)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Br)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sh||i===kr||i===Gr||i===Hr)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ka)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const Zg={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new yt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`;class Jg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Ve,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ie({vertexShader:$g,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new De(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qg extends _s{constructor(t,e){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const x=new Jg,m=e.getContextAttributes();let f=null,y=null;const _=[],S=[],R=new Ht;let b=null;const T=new Je;T.viewport=new we;const C=new Je;C.viewport=new we;const w=[T,C],M=new cp;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=_[q];return at===void 0&&(at=new qo,_[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=_[q];return at===void 0&&(at=new qo,_[q]=at),at.getGripSpace()},this.getHand=function(q){let at=_[q];return at===void 0&&(at=new qo,_[q]=at),at.getHandSpace()};function z(q){const at=S.indexOf(q.inputSource);if(at===-1)return;const lt=_[at];lt!==void 0&&(lt.update(q.inputSource,q.frame,c||o),lt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",G);for(let q=0;q<_.length;q++){const at=S[q];at!==null&&(S[q]=null,_[q].disconnect(at))}P=null,N=null,x.reset(),t.setRenderTarget(f),p=null,u=null,d=null,n=null,y=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",B),n.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let lt=null,nt=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?us:as,nt=m.stencil?ds:Nn);const Bt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Bt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new wi(u.textureWidth,u.textureHeight,{format:Si,type:nn,depthTexture:new Wh(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,lt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new wi(p.framebufferWidth,p.framebufferHeight,{format:Si,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),Jt.setContext(n),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(q){for(let at=0;at<q.removed.length;at++){const lt=q.removed[at],nt=S.indexOf(lt);nt>=0&&(S[nt]=null,_[nt].disconnect(lt))}for(let at=0;at<q.added.length;at++){const lt=q.added[at];let nt=S.indexOf(lt);if(nt===-1){for(let Bt=0;Bt<_.length;Bt++)if(Bt>=S.length){S.push(lt),nt=Bt;break}else if(S[Bt]===null){S[Bt]=lt,nt=Bt;break}if(nt===-1)break}const bt=_[nt];bt&&bt.connect(lt)}}const H=new A,K=new A;function V(q,at,lt){H.setFromMatrixPosition(at.matrixWorld),K.setFromMatrixPosition(lt.matrixWorld);const nt=H.distanceTo(K),bt=at.projectionMatrix.elements,Bt=lt.projectionMatrix.elements,Kt=bt[14]/(bt[10]-1),fe=bt[14]/(bt[10]+1),$t=(bt[9]+1)/bt[5],Te=(bt[9]-1)/bt[5],D=(bt[8]-1)/bt[0],gt=(Bt[8]+1)/Bt[0],ot=Kt*D,pt=Kt*gt,it=nt/(-D+gt),Vt=it*-D;if(at.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Vt),q.translateZ(it),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),bt[10]===-1)q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Mt=Kt+it,L=fe+it,v=ot-Vt,F=pt+(nt-Vt),Z=$t*fe/L*Mt,Q=Te*fe/L*Mt;q.projectionMatrix.makePerspective(v,F,Z,Q,Mt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function rt(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let at=q.near,lt=q.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(lt=x.depthFar)),M.near=C.near=T.near=at,M.far=C.far=T.far=lt,(P!==M.near||N!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,N=M.far),T.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;const nt=q.parent,bt=M.cameras;rt(M,nt);for(let Bt=0;Bt<bt.length;Bt++)rt(bt[Bt],nt);bt.length===2?V(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),mt(q,M,nt)};function mt(q,at,lt){lt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ps*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let At=null;function Xt(q,at){if(h=at.getViewerPose(c||o),g=at,h!==null){const lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let nt=!1;lt.length!==M.cameras.length&&(M.cameras.length=0,nt=!0);for(let Bt=0;Bt<lt.length;Bt++){const Kt=lt[Bt];let fe=null;if(p!==null)fe=p.getViewport(Kt);else{const Te=d.getViewSubImage(u,Kt);fe=Te.viewport,Bt===0&&(t.setRenderTargetTextures(y,Te.colorTexture,u.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(y))}let $t=w[Bt];$t===void 0&&($t=new Je,$t.layers.enable(Bt),$t.viewport=new we,w[Bt]=$t),$t.matrix.fromArray(Kt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Kt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(fe.x,fe.y,fe.width,fe.height),Bt===0&&(M.matrix.copy($t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),nt===!0&&M.cameras.push($t)}const bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const Bt=d.getDepthInformation(lt[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(t,Bt,n.renderState)}}for(let lt=0;lt<_.length;lt++){const nt=S[lt],bt=_[lt];nt!==null&&bt!==void 0&&bt.update(nt,at,c||o)}At&&At(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),g=null}const Jt=new Zh;Jt.setAnimationLoop(Xt),this.setAnimationLoop=function(q){At=q},this.dispose=function(){}}}const Rn=new Oi,tx=new jt;function ex(a,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Dh(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,y,_,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,y,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),_=y.envMap,S=y.envMapRotation;_&&(m.envMap.value=_,Rn.copy(S),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),m.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(Rn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ix(a,t,e,i){let n={},s={},o=[];const r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const S=_.program;i.uniformBlockBinding(y,S)}function c(y,_){let S=n[y.id];S===void 0&&(g(y),S=h(y),n[y.id]=S,y.addEventListener("dispose",m));const R=_.program;i.updateUBOMapping(y,R);const b=t.render.frame;s[y.id]!==b&&(u(y),s[y.id]=b)}function h(y){const _=d();y.__bindingPointIndex=_;const S=a.createBuffer(),R=y.__size,b=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,S),a.bufferData(a.UNIFORM_BUFFER,R,b),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,_,S),S}function d(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=n[y.id],S=y.uniforms,R=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,_);for(let b=0,T=S.length;b<T;b++){const C=Array.isArray(S[b])?S[b]:[S[b]];for(let w=0,M=C.length;w<M;w++){const P=C[w];if(p(P,b,w,R)===!0){const N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let G=0;G<z.length;G++){const H=z[G],K=x(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,a.bufferSubData(a.UNIFORM_BUFFER,N+B,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,N,P.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(y,_,S,R){const b=y.value,T=_+"_"+S;if(R[T]===void 0)return typeof b=="number"||typeof b=="boolean"?R[T]=b:R[T]=b.clone(),!0;{const C=R[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(y){const _=y.uniforms;let S=0;const R=16;for(let T=0,C=_.length;T<C;T++){const w=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,P=w.length;M<P;M++){const N=w[M],z=Array.isArray(N.value)?N.value:[N.value];for(let B=0,G=z.length;B<G;B++){const H=z[B],K=x(H),V=S%R,rt=V%K.boundary,mt=V+rt;S+=rt,mt!==0&&R-mt<K.storage&&(S+=R-mt),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=K.storage}}}const b=S%R;return b>0&&(S+=R-b),y.__size=S,y.__cache={},this}function x(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),a.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function f(){for(const y in n)a.deleteBuffer(n[y]);o=[],n={},s={}}return{bind:l,update:c,dispose:f}}class nx{constructor(t={}){const{canvas:e=au(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=vn,this.toneMappingExposure=1;const S=this;let R=!1,b=0,T=0,C=null,w=-1,M=null;const P=new we,N=new we;let z=null;const B=new et(0);let G=0,H=e.width,K=e.height,V=1,rt=null,mt=null;const At=new we(0,0,H,K),Xt=new we(0,0,H,K);let Jt=!1;const q=new ul;let at=!1,lt=!1;this.transmissionResolutionScale=1;const nt=new jt,bt=new jt,Bt=new A,Kt=new we,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function Te(){return C===null?V:1}let D=i;function gt(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qr}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),D===null){const U="webgl2";if(D=gt(U,E),D===null)throw gt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ot,pt,it,Vt,Mt,L,v,F,Z,Q,$,Ft,ft,_t,ue,ct,Nt,qt,Zt,zt,me,ee,Ce,O;function vt(){ot=new u0(D),ot.init(),ee=new Kg(D,ot),pt=new o0(D,ot,t,ee),it=new qg(D,ot),pt.reverseDepthBuffer&&u&&it.buffers.depth.setReversed(!0),Vt=new m0(D),Mt=new Dg,L=new Yg(D,ot,it,Mt,pt,ee,Vt),v=new l0(S),F=new d0(S),Z=new _p(D),Ce=new s0(D,Z),Q=new p0(D,Z,Vt,Ce),$=new x0(D,Q,Z,Vt),Zt=new g0(D,pt,L),ct=new r0(Mt),Ft=new Lg(S,v,F,ot,pt,Ce,ct),ft=new ex(S,Mt),_t=new Fg,ue=new Gg(ot),qt=new n0(S,v,F,it,$,p,l),Nt=new Wg(S,$,pt),O=new ix(D,Vt,pt,it),zt=new a0(D,ot,Vt),me=new f0(D,ot,Vt),Vt.programs=Ft.programs,S.capabilities=pt,S.extensions=ot,S.properties=Mt,S.renderLists=_t,S.shadowMap=Nt,S.state=it,S.info=Vt}vt();const Y=new Qg(S,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(H,K,!1))},this.getSize=function(E){return E.set(H,K)},this.setSize=function(E,U,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,K=U,e.width=Math.floor(E*V),e.height=Math.floor(U*V),X===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(H*V,K*V).floor()},this.setDrawingBufferSize=function(E,U,X){H=E,K=U,V=X,e.width=Math.floor(E*X),e.height=Math.floor(U*X),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(At)},this.setViewport=function(E,U,X,W){E.isVector4?At.set(E.x,E.y,E.z,E.w):At.set(E,U,X,W),it.viewport(P.copy(At).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,U,X,W){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,U,X,W),it.scissor(N.copy(Xt).multiplyScalar(V).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){it.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(E=!0,U=!0,X=!0){let W=0;if(E){let k=!1;if(C!==null){const dt=C.texture.format;k=dt===rl||dt===ol||dt===al}if(k){const dt=C.texture.type,Tt=dt===nn||dt===Nn||dt===Ys||dt===ds||dt===il||dt===nl,Lt=qt.getClearColor(),Rt=qt.getClearAlpha(),Wt=Lt.r,Gt=Lt.g,Dt=Lt.b;Tt?(g[0]=Wt,g[1]=Gt,g[2]=Dt,g[3]=Rt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Wt,x[1]=Gt,x[2]=Dt,x[3]=Rt,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}U&&(W|=D.DEPTH_BUFFER_BIT),X&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),qt.dispose(),_t.dispose(),ue.dispose(),Mt.dispose(),v.dispose(),F.dispose(),$.dispose(),Ce.dispose(),O.dispose(),Ft.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ne),Y.removeEventListener("sessionend",Qt),re.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=Vt.autoReset,U=Nt.enabled,X=Nt.autoUpdate,W=Nt.needsUpdate,k=Nt.type;vt(),Vt.autoReset=E,Nt.enabled=U,Nt.autoUpdate=X,Nt.needsUpdate=W,Nt.type=k}function Ct(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function te(E){const U=E.target;U.removeEventListener("dispose",te),ut(U)}function ut(E){Pt(E),Mt.remove(E)}function Pt(E){const U=Mt.get(E).programs;U!==void 0&&(U.forEach(function(X){Ft.releaseProgram(X)}),E.isShaderMaterial&&Ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,X,W,k,dt){U===null&&(U=fe);const Tt=k.isMesh&&k.matrixWorld.determinant()<0,Lt=hi(E,U,X,W,k);it.setMaterial(W,Tt);let Rt=X.index,Wt=1;if(W.wireframe===!0){if(Rt=Q.getWireframeAttribute(X),Rt===void 0)return;Wt=2}const Gt=X.drawRange,Dt=X.attributes.position;let Yt=Gt.start*Wt,ae=(Gt.start+Gt.count)*Wt;dt!==null&&(Yt=Math.max(Yt,dt.start*Wt),ae=Math.min(ae,(dt.start+dt.count)*Wt)),Rt!==null?(Yt=Math.max(Yt,0),ae=Math.min(ae,Rt.count)):Dt!=null&&(Yt=Math.max(Yt,0),ae=Math.min(ae,Dt.count));const Pe=ae-Yt;if(Pe<0||Pe===1/0)return;Ce.setup(k,W,Lt,X,Rt);let _e,le=zt;if(Rt!==null&&(_e=Z.get(Rt),le=me,le.setIndex(_e)),k.isMesh)W.wireframe===!0?(it.setLineWidth(W.wireframeLinewidth*Te()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(k.isLine){let Ut=W.linewidth;Ut===void 0&&(Ut=1),it.setLineWidth(Ut*Te()),k.isLineSegments?le.setMode(D.LINES):k.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else k.isPoints?le.setMode(D.POINTS):k.isSprite&&le.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)le.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))le.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ut=k._multiDrawStarts,Oe=k._multiDrawCounts,ge=k._multiDrawCount,Ye=Rt?Z.get(Rt).bytesPerElement:1,ki=Mt.get(W).currentProgram.getUniforms();for(let di=0;di<ge;di++)ki.setValue(D,"_gl_DrawID",di),le.render(Ut[di]/Ye,Oe[di])}else if(k.isInstancedMesh)le.renderInstances(Yt,Pe,k.count);else if(X.isInstancedBufferGeometry){const Ut=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Oe=Math.min(X.instanceCount,Ut);le.renderInstances(Yt,Pe,Oe)}else le.render(Yt,Pe)};function st(E,U,X){E.transparent===!0&&E.side===he&&E.forceSinglePass===!1?(E.side=Qe,E.needsUpdate=!0,ht(E,U,X),E.side=en,E.needsUpdate=!0,ht(E,U,X),E.side=he):ht(E,U,X)}this.compile=function(E,U,X=null){X===null&&(X=E),f=ue.get(X),f.init(U),_.push(f),X.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),E!==X&&E.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const W=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const dt=k.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){const Lt=dt[Tt];st(Lt,X,k),W.add(Lt)}else st(dt,X,k),W.add(dt)}),_.pop(),f=null,W},this.compileAsync=function(E,U,X=null){const W=this.compile(E,U,X);return new Promise(k=>{function dt(){if(W.forEach(function(Tt){Mt.get(Tt).currentProgram.isReady()&&W.delete(Tt)}),W.size===0){k(E);return}setTimeout(dt,10)}ot.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let xt=null;function kt(E){xt&&xt(E)}function ne(){re.stop()}function Qt(){re.start()}const re=new Zh;re.setAnimationLoop(kt),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(E){xt=E,Y.setAnimationLoop(E),E===null?re.stop():re.start()},Y.addEventListener("sessionstart",ne),Y.addEventListener("sessionend",Qt),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,U,C),f=ue.get(E,_.length),f.init(U),_.push(f),bt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(bt),lt=this.localClippingEnabled,at=ct.init(this.clippingPlanes,lt),m=_t.get(E,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const dt=S.xr.getDepthSensingMesh();dt!==null&&ye(dt,U,-1/0,S.sortObjects)}ye(E,U,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(rt,mt),$t=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$t&&qt.addToRenderList(m,E),this.info.render.frame++,at===!0&&ct.beginShadows();const X=f.state.shadowsArray;Nt.render(X,E,U),at===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,k=m.transmissive;if(f.setupLights(),U.isArrayCamera){const dt=U.cameras;if(k.length>0)for(let Tt=0,Lt=dt.length;Tt<Lt;Tt++){const Rt=dt[Tt];Ne(W,k,E,Rt)}$t&&qt.render(E);for(let Tt=0,Lt=dt.length;Tt<Lt;Tt++){const Rt=dt[Tt];se(m,E,Rt,Rt.viewport)}}else k.length>0&&Ne(W,k,E,U),$t&&qt.render(E),se(m,E,U);C!==null&&T===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(S,E,U),Ce.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(f=_[_.length-1],at===!0&&ct.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ye(E,U,X,W){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){W&&Kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);const Tt=$.update(E),Lt=E.material;Lt.visible&&m.push(E,Tt,Lt,X,Kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const Tt=$.update(E),Lt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Kt.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Kt.copy(Tt.boundingSphere.center)),Kt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(Lt)){const Rt=Tt.groups;for(let Wt=0,Gt=Rt.length;Wt<Gt;Wt++){const Dt=Rt[Wt],Yt=Lt[Dt.materialIndex];Yt&&Yt.visible&&m.push(E,Tt,Yt,X,Kt.z,Dt)}}else Lt.visible&&m.push(E,Tt,Lt,X,Kt.z,null)}}const dt=E.children;for(let Tt=0,Lt=dt.length;Tt<Lt;Tt++)ye(dt[Tt],U,X,W)}function se(E,U,X,W){const k=E.opaque,dt=E.transmissive,Tt=E.transparent;f.setupLightsView(X),at===!0&&ct.setGlobalState(S.clippingPlanes,X),W&&it.viewport(P.copy(W)),k.length>0&&ti(k,U,X),dt.length>0&&ti(dt,U,X),Tt.length>0&&ti(Tt,U,X),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Ne(E,U,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new wi(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?zi:nn,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const dt=f.state.transmissionRenderTarget[W.id],Tt=W.viewport||P;dt.setSize(Tt.z*S.transmissionResolutionScale,Tt.w*S.transmissionResolutionScale);const Lt=S.getRenderTarget();S.setRenderTarget(dt),S.getClearColor(B),G=S.getClearAlpha(),G<1&&S.setClearColor(16777215,.5),S.clear(),$t&&qt.render(X);const Rt=S.toneMapping;S.toneMapping=vn;const Wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),at===!0&&ct.setGlobalState(S.clippingPlanes,W),ti(E,X,W),L.updateMultisampleRenderTarget(dt),L.updateRenderTargetMipmap(dt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Dt=0,Yt=U.length;Dt<Yt;Dt++){const ae=U[Dt],Pe=ae.object,_e=ae.geometry,le=ae.material,Ut=ae.group;if(le.side===he&&Pe.layers.test(W.layers)){const Oe=le.side;le.side=Qe,le.needsUpdate=!0,ri(Pe,X,W,_e,le,Ut),le.side=Oe,le.needsUpdate=!0,Gt=!0}}Gt===!0&&(L.updateMultisampleRenderTarget(dt),L.updateRenderTargetMipmap(dt))}S.setRenderTarget(Lt),S.setClearColor(B,G),Wt!==void 0&&(W.viewport=Wt),S.toneMapping=Rt}function ti(E,U,X){const W=U.isScene===!0?U.overrideMaterial:null;for(let k=0,dt=E.length;k<dt;k++){const Tt=E[k],Lt=Tt.object,Rt=Tt.geometry,Wt=W===null?Tt.material:W,Gt=Tt.group;Lt.layers.test(X.layers)&&ri(Lt,U,X,Rt,Wt,Gt)}}function ri(E,U,X,W,k,dt){E.onBeforeRender(S,U,X,W,k,dt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(S,U,X,W,E,dt),k.transparent===!0&&k.side===he&&k.forceSinglePass===!1?(k.side=Qe,k.needsUpdate=!0,S.renderBufferDirect(X,U,W,k,E,dt),k.side=en,k.needsUpdate=!0,S.renderBufferDirect(X,U,W,k,E,dt),k.side=he):S.renderBufferDirect(X,U,W,k,E,dt),E.onAfterRender(S,U,X,W,k,dt)}function ht(E,U,X){U.isScene!==!0&&(U=fe);const W=Mt.get(E),k=f.state.lights,dt=f.state.shadowsArray,Tt=k.state.version,Lt=Ft.getParameters(E,k.state,dt,U,X),Rt=Ft.getProgramCacheKey(Lt);let Wt=W.programs;W.environment=E.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(E.isMeshStandardMaterial?F:v).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",te),Wt=new Map,W.programs=Wt);let Gt=Wt.get(Rt);if(Gt!==void 0){if(W.currentProgram===Gt&&W.lightsStateVersion===Tt)return _n(E,Lt),Gt}else Lt.uniforms=Ft.getUniforms(E),E.onBeforeCompile(Lt,S),Gt=Ft.acquireProgram(Lt,Rt),Wt.set(Rt,Gt),W.uniforms=Lt.uniforms;const Dt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=ct.uniform),_n(E,Lt),W.needsLights=Ti(E),W.lightsStateVersion=Tt,W.needsLights&&(Dt.ambientLightColor.value=k.state.ambient,Dt.lightProbe.value=k.state.probe,Dt.directionalLights.value=k.state.directional,Dt.directionalLightShadows.value=k.state.directionalShadow,Dt.spotLights.value=k.state.spot,Dt.spotLightShadows.value=k.state.spotShadow,Dt.rectAreaLights.value=k.state.rectArea,Dt.ltc_1.value=k.state.rectAreaLTC1,Dt.ltc_2.value=k.state.rectAreaLTC2,Dt.pointLights.value=k.state.point,Dt.pointLightShadows.value=k.state.pointShadow,Dt.hemisphereLights.value=k.state.hemi,Dt.directionalShadowMap.value=k.state.directionalShadowMap,Dt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Dt.spotShadowMap.value=k.state.spotShadowMap,Dt.spotLightMatrix.value=k.state.spotLightMatrix,Dt.spotLightMap.value=k.state.spotLightMap,Dt.pointShadowMap.value=k.state.pointShadowMap,Dt.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Gt,W.uniformsList=null,Gt}function Le(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Ga.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function _n(E,U){const X=Mt.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function hi(E,U,X,W,k){U.isScene!==!0&&(U=fe),L.resetTextureUnits();const dt=U.fog,Tt=W.isMeshStandardMaterial?U.environment:null,Lt=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:oi,Rt=(W.isMeshStandardMaterial?F:v).get(W.envMap||Tt),Wt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!X.morphAttributes.position,Yt=!!X.morphAttributes.normal,ae=!!X.morphAttributes.color;let Pe=vn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pe=S.toneMapping);const _e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,le=_e!==void 0?_e.length:0,Ut=Mt.get(W),Oe=f.state.lights;if(at===!0&&(lt===!0||E!==M)){const ei=E===M&&W.id===w;ct.setState(W,E,ei)}let ge=!1;W.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Oe.state.version||Ut.outputColorSpace!==Lt||k.isBatchedMesh&&Ut.batching===!1||!k.isBatchedMesh&&Ut.batching===!0||k.isBatchedMesh&&Ut.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ut.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ut.instancing===!1||!k.isInstancedMesh&&Ut.instancing===!0||k.isSkinnedMesh&&Ut.skinning===!1||!k.isSkinnedMesh&&Ut.skinning===!0||k.isInstancedMesh&&Ut.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ut.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ut.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ut.instancingMorph===!1&&k.morphTexture!==null||Ut.envMap!==Rt||W.fog===!0&&Ut.fog!==dt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ct.numPlanes||Ut.numIntersection!==ct.numIntersection)||Ut.vertexAlphas!==Wt||Ut.vertexTangents!==Gt||Ut.morphTargets!==Dt||Ut.morphNormals!==Yt||Ut.morphColors!==ae||Ut.toneMapping!==Pe||Ut.morphTargetsCount!==le)&&(ge=!0):(ge=!0,Ut.__version=W.version);let Ye=Ut.currentProgram;ge===!0&&(Ye=ht(W,U,k));let ki=!1,di=!1,Cs=!1;const Fe=Ye.getUniforms(),xi=Ut.uniforms;if(it.useProgram(Ye.program)&&(ki=!0,di=!0,Cs=!0),W.id!==w&&(w=W.id,di=!0),ki||M!==E){it.buffers.depth.getReversed()?(nt.copy(E.projectionMatrix),ru(nt),lu(nt),Fe.setValue(D,"projectionMatrix",nt)):Fe.setValue(D,"projectionMatrix",E.projectionMatrix),Fe.setValue(D,"viewMatrix",E.matrixWorldInverse);const li=Fe.map.cameraPosition;li!==void 0&&li.setValue(D,Bt.setFromMatrixPosition(E.matrixWorld)),pt.logarithmicDepthBuffer&&Fe.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Fe.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,di=!0,Cs=!0)}if(k.isSkinnedMesh){Fe.setOptional(D,k,"bindMatrix"),Fe.setOptional(D,k,"bindMatrixInverse");const ei=k.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),Fe.setValue(D,"boneTexture",ei.boneTexture,L))}k.isBatchedMesh&&(Fe.setOptional(D,k,"batchingTexture"),Fe.setValue(D,"batchingTexture",k._matricesTexture,L),Fe.setOptional(D,k,"batchingIdTexture"),Fe.setValue(D,"batchingIdTexture",k._indirectTexture,L),Fe.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Fe.setValue(D,"batchingColorTexture",k._colorsTexture,L));const vi=X.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&Zt.update(k,X,Ye),(di||Ut.receiveShadow!==k.receiveShadow)&&(Ut.receiveShadow=k.receiveShadow,Fe.setValue(D,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(xi.envMap.value=Rt,xi.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(xi.envMapIntensity.value=U.environmentIntensity),di&&(Fe.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ut.needsLights&&an(xi,Cs),dt&&W.fog===!0&&ft.refreshFogUniforms(xi,dt),ft.refreshMaterialUniforms(xi,W,V,K,f.state.transmissionRenderTarget[E.id]),Ga.upload(D,Le(Ut),xi,L)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ga.upload(D,Le(Ut),xi,L),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Fe.setValue(D,"center",k.center),Fe.setValue(D,"modelViewMatrix",k.modelViewMatrix),Fe.setValue(D,"normalMatrix",k.normalMatrix),Fe.setValue(D,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ei=W.uniformsGroups;for(let li=0,lo=ei.length;li<lo;li++){const Sn=ei[li];O.update(Sn,Ye),O.bind(Sn,Ye)}}return Ye}function an(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Ti(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,X){Mt.get(E.texture).__webglTexture=U,Mt.get(E.depthTexture).__webglTexture=X;const W=Mt.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=X===void 0,W.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const X=Mt.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0};const Fn=D.createFramebuffer();this.setRenderTarget=function(E,U=0,X=0){C=E,b=U,T=X;let W=!0,k=null,dt=!1,Tt=!1;if(E){const Rt=Mt.get(E);if(Rt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(Rt.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Rt.__hasExternalTextures)L.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Dt=E.depthTexture;if(Rt.__boundDepthTexture!==Dt){if(Dt!==null&&Mt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}const Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Tt=!0);const Gt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[U])?k=Gt[U][X]:k=Gt[U],dt=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?k=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[X]:k=Gt,P.copy(E.viewport),N.copy(E.scissor),z=E.scissorTest}else P.copy(At).multiplyScalar(V).floor(),N.copy(Xt).multiplyScalar(V).floor(),z=Jt;if(X!==0&&(k=Fn),it.bindFramebuffer(D.FRAMEBUFFER,k)&&W&&it.drawBuffers(E,k),it.viewport(P),it.scissor(N),it.setScissorTest(z),dt){const Rt=Mt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,Rt.__webglTexture,X)}else if(Tt){const Rt=Mt.get(E.texture),Wt=U;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,X,Wt)}else if(E!==null&&X!==0){const Rt=Mt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,X)}w=-1},this.readRenderTargetPixels=function(E,U,X,W,k,dt,Tt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){it.bindFramebuffer(D.FRAMEBUFFER,Lt);try{const Rt=E.texture,Wt=Rt.format,Gt=Rt.type;if(!pt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-W&&X>=0&&X<=E.height-k&&D.readPixels(U,X,W,k,ee.convert(Wt),ee.convert(Gt),dt)}finally{const Rt=C!==null?Mt.get(C).__webglFramebuffer:null;it.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,W,k,dt,Tt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){const Rt=E.texture,Wt=Rt.format,Gt=Rt.type;if(!pt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-W&&X>=0&&X<=E.height-k){it.bindFramebuffer(D.FRAMEBUFFER,Lt);const Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),D.readPixels(U,X,W,k,ee.convert(Wt),ee.convert(Gt),0);const Yt=C!==null?Mt.get(C).__webglFramebuffer:null;it.bindFramebuffer(D.FRAMEBUFFER,Yt);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ou(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.deleteBuffer(Dt),D.deleteSync(ae),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,X=0){E.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-X),k=Math.floor(E.image.width*W),dt=Math.floor(E.image.height*W),Tt=U!==null?U.x:0,Lt=U!==null?U.y:0;L.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Tt,Lt,k,dt),it.unbindTexture()};const Qs=D.createFramebuffer(),Rs=D.createFramebuffer();this.copyTextureToTexture=function(E,U,X=null,W=null,k=0,dt=null){E.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],U=arguments[2],dt=arguments[3]||0,X=null),dt===null&&(k!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=k,k=0):dt=0);let Tt,Lt,Rt,Wt,Gt,Dt,Yt,ae,Pe;const _e=E.isCompressedTexture?E.mipmaps[dt]:E.image;if(X!==null)Tt=X.max.x-X.min.x,Lt=X.max.y-X.min.y,Rt=X.isBox3?X.max.z-X.min.z:1,Wt=X.min.x,Gt=X.min.y,Dt=X.isBox3?X.min.z:0;else{const vi=Math.pow(2,-k);Tt=Math.floor(_e.width*vi),Lt=Math.floor(_e.height*vi),E.isDataArrayTexture?Rt=_e.depth:E.isData3DTexture?Rt=Math.floor(_e.depth*vi):Rt=1,Wt=0,Gt=0,Dt=0}W!==null?(Yt=W.x,ae=W.y,Pe=W.z):(Yt=0,ae=0,Pe=0);const le=ee.convert(U.format),Ut=ee.convert(U.type);let Oe;U.isData3DTexture?(L.setTexture3D(U,0),Oe=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(L.setTexture2DArray(U,0),Oe=D.TEXTURE_2D_ARRAY):(L.setTexture2D(U,0),Oe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const ge=D.getParameter(D.UNPACK_ROW_LENGTH),Ye=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ki=D.getParameter(D.UNPACK_SKIP_PIXELS),di=D.getParameter(D.UNPACK_SKIP_ROWS),Cs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_e.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dt);const Fe=E.isDataArrayTexture||E.isData3DTexture,xi=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const vi=Mt.get(E),ei=Mt.get(U),li=Mt.get(vi.__renderTarget),lo=Mt.get(ei.__renderTarget);it.bindFramebuffer(D.READ_FRAMEBUFFER,li.__webglFramebuffer),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,lo.__webglFramebuffer);for(let Sn=0;Sn<Rt;Sn++)Fe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,k,Dt+Sn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(U).__webglTexture,dt,Pe+Sn)),D.blitFramebuffer(Wt,Gt,Tt,Lt,Yt,ae,Tt,Lt,D.DEPTH_BUFFER_BIT,D.NEAREST);it.bindFramebuffer(D.READ_FRAMEBUFFER,null),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Mt.has(E)){const vi=Mt.get(E),ei=Mt.get(U);it.bindFramebuffer(D.READ_FRAMEBUFFER,Qs),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rs);for(let li=0;li<Rt;li++)Fe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vi.__webglTexture,k,Dt+li):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vi.__webglTexture,k),xi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ei.__webglTexture,dt,Pe+li):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ei.__webglTexture,dt),k!==0?D.blitFramebuffer(Wt,Gt,Tt,Lt,Yt,ae,Tt,Lt,D.COLOR_BUFFER_BIT,D.NEAREST):xi?D.copyTexSubImage3D(Oe,dt,Yt,ae,Pe+li,Wt,Gt,Tt,Lt):D.copyTexSubImage2D(Oe,dt,Yt,ae,Wt,Gt,Tt,Lt);it.bindFramebuffer(D.READ_FRAMEBUFFER,null),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xi?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Oe,dt,Yt,ae,Pe,Tt,Lt,Rt,le,Ut,_e.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Oe,dt,Yt,ae,Pe,Tt,Lt,Rt,le,_e.data):D.texSubImage3D(Oe,dt,Yt,ae,Pe,Tt,Lt,Rt,le,Ut,_e):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,dt,Yt,ae,Tt,Lt,le,Ut,_e.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,dt,Yt,ae,_e.width,_e.height,le,_e.data):D.texSubImage2D(D.TEXTURE_2D,dt,Yt,ae,Tt,Lt,le,Ut,_e);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ye),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ki),D.pixelStorei(D.UNPACK_SKIP_ROWS,di),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Cs),dt===0&&U.generateMipmaps&&D.generateMipmap(Oe),it.unbindTexture()},this.copyTextureToTexture3D=function(E,U,X=null,W=null,k=0){return E.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,W=arguments[1]||null,E=arguments[2],U=arguments[3],k=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,X,W,k)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),it.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,it.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const td={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sx=new to(-1,1,1,-1,0,1);class ax extends ze{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}}const ox=new ax;class _l{constructor(t){this._mesh=new I(ox,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ed extends Es{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ms.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new _l(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Gc extends Es{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class rx extends Es{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class lx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Ht);this._width=i.width,this._height=i.height,e=new wi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ed(td),this.copyPass.material.blending=Ji,this.clock=new hp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Gc!==void 0&&(o instanceof Gc?i=!0:o instanceof rx&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class cx extends Es{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new et}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const hx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ms extends Es{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Ht(t.x,t.y):new Ht(256,256),this.clearColor=new et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wi(s,o,{type:zi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new wi(s,o,{type:zi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new wi(s,o,{type:zi});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}const r=hx;this.highPassUniforms=ms.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ht(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=td;this.copyUniforms=ms.clone(h.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Me,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new et,this.oldClearAlpha=1,this.basic=new Ot,this.fsQuad=new _l(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Ht(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ms.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ms.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ht(.5,.5)},direction:{value:new Ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ms.BlurDirectionX=new Ht(1,0);Ms.BlurDirectionY=new Ht(0,1);const dx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ux extends Es{constructor(){super();const t=dx;this.uniforms=ms.clone(t.uniforms),this.material=new ku({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new _l(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class px{listeners=new Map;on(t,e){let i=this.listeners.get(t);return i||(i=new Set,this.listeners.set(t,i)),i.add(e),()=>this.off(t,e)}once(t,e){const i=n=>{this.off(t,i),e(n)};return this.on(t,i)}off(t,e){const i=this.listeners.get(t);i&&(i.delete(e),i.size===0&&this.listeners.delete(t))}emit(t,e){const i=this.listeners.get(t);if(i)for(const n of Array.from(i))n(e)}}class fx{events=new px;_state="MENU";_activeAct="ACT1_TAXI";_teaserTarget;cash=0;rating=5;ratingTag="";ratingOverride="";faresCompleted=0;contractsCompleted=0;weirdness=0;muted=!1;runStartTimeMs=Date.now();score=0;combo=1;comboTimer=0;comboMaxTime=4.6;overdriveRemaining=0;addComboScore(t,e,i="gold"){this.comboTimer=this.comboMaxTime;const n=Math.round(e*this.combo);return this.score+=n,this.events.emit("combo:popup",{label:t,points:n,combo:this.combo,tone:i}),this.combo<5&&this.combo++,n}tickCombo(t){this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=1)),this.overdriveRemaining>0&&(this.overdriveRemaining=Math.max(0,this.overdriveRemaining-t))}getElapsedSeconds(){return Math.max(1,Math.round((Date.now()-this.runStartTimeMs)/1e3))}get state(){return this._state}get activeAct(){return this._activeAct}get teaserTarget(){return this._teaserTarget}setState(t,e){const i=this._state;this._state=t,this._teaserTarget=e,(t==="FREE_ROAM"||t==="RACE"||t==="ACT1_TAXI"||t==="ACT2_HITMAN"||t==="ACT3_UFO"||t==="ACT4_GLITCH")&&(this._activeAct=t),this.events.emit("state:change",{from:i,to:t,teaserTarget:e})}startShift(){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.setState("ACT1_TAXI")}startFreeRoam(){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.setState("FREE_ROAM")}startRace(){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.setState("RACE")}startAct(t){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.setState(t)}returnToMenu(){this.ratingOverride="",this.ratingTag="",this.setState("MENU")}advanceNextAct(){if(this._activeAct==="ACT1_TAXI"){this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT2_HITMAN"){this.setState("ACT3_UFO");return}if(this._activeAct==="ACT3_UFO"){this.weirdness=999,this.setState("ACT4_GLITCH");return}if(this._activeAct==="ACT4_GLITCH"){this.weirdness=999,this.setState("ENDING");return}this.triggerNextActTeaser()}triggerNextActTeaser(){if(this._state==="FREE_ROAM"||this._state==="RACE")return;if(this._activeAct==="ACT1_TAXI"&&this._state==="ACT1_TAXI"){this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT2_HITMAN"&&this._state==="ACT2_HITMAN"){this.setState("ACT3_UFO");return}if(this._activeAct==="ACT3_UFO"&&this._state==="ACT3_UFO"){this.weirdness=999,this.setState("ACT4_GLITCH");return}if(this._activeAct==="ACT4_GLITCH"&&this._state==="ACT4_GLITCH"){this.weirdness=999,this.setState("ENDING");return}const e={MENU:"ACT2_HITMAN",FREE_ROAM:"FREE_ROAM",RACE:"RACE",ACT1_TAXI:"ACT2_HITMAN",ACT2_HITMAN:"ACT3_UFO",ACT3_UFO:"ACT4_GLITCH",ACT4_GLITCH:"ENDING",TRANSITION:"ACT4_GLITCH",ENDING:"MENU"}[this._activeAct];if(e==="ENDING"){this.weirdness=999,this.setState("ENDING");return}this.setState("TRANSITION",e)}restartCurrentAct(){if(this._activeAct==="RACE"){this.events.emit("act:restart",{act:"RACE"}),this.setState("RACE");return}if(this._activeAct==="FREE_ROAM"){this.events.emit("act:restart",{act:"FREE_ROAM"}),this.setState("FREE_ROAM");return}if(this._activeAct==="ACT1_TAXI"){this.resetAct1Stats(),this.runStartTimeMs=Date.now(),this.events.emit("act:restart",{act:"ACT1_TAXI"}),this.setState("ACT1_TAXI");return}if(this._activeAct==="ACT2_HITMAN"){this.contractsCompleted=0,this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT2_HITMAN"}),this.setState("ACT2_HITMAN");return}if(this._activeAct==="ACT3_UFO"){this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT3_UFO"}),this.setState("ACT3_UFO");return}if(this._activeAct==="ACT4_GLITCH"){this.ratingTag="",this.ratingOverride="",this.events.emit("act:restart",{act:"ACT4_GLITCH"}),this.setState("ACT4_GLITCH");return}this.events.emit("act:restart",{act:this._activeAct}),this.setState(this._activeAct)}addCash(t){this.cash=Math.max(0,Math.round(this.cash+t))}adjustRating(t){const e=this.rating;return this.rating=Math.min(5,Math.max(1,Math.round((this.rating+t)*100)/100)),this.rating-e}incrementWeirdness(t=1){this.weirdness=Math.max(0,this.weirdness+t)}setMuted(t){this.muted=t,this.events.emit("audio:mute",{muted:t})}resetAct1Stats(){this.cash=0,this.rating=5,this.ratingTag="",this.ratingOverride="",this.faresCompleted=0,this.contractsCompleted=0,this.weirdness=0,this.score=0,this.combo=1,this.comboTimer=0,this.overdriveRemaining=0}}class mx{keys=new Set;keyPressHandlers=new Map;mouseButtons=new Set;mouseDeltaX=0;mouseDeltaY=0;lockedElement=null;disposed=!1;onKeyDownBound=t=>this.handleKeyDown(t);onKeyUpBound=t=>this.handleKeyUp(t);onBlurBound=()=>this.handleBlur();onMouseMoveBound=t=>this.handleMouseMove(t);onMouseDownBound=t=>this.mouseButtons.add(t.button);onMouseUpBound=t=>this.mouseButtons.delete(t.button);onPointerLockChangeBound=()=>{this.lockedElement=document.pointerLockElement};constructor(){window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("mousemove",this.onMouseMoveBound),window.addEventListener("mousedown",this.onMouseDownBound),window.addEventListener("mouseup",this.onMouseUpBound),document.addEventListener("pointerlockchange",this.onPointerLockChangeBound)}onKeyPress(t,e){let i=this.keyPressHandlers.get(t);return i||(i=new Set,this.keyPressHandlers.set(t,i)),i.add(e),()=>{const n=this.keyPressHandlers.get(t);n&&(n.delete(e),n.size===0&&this.keyPressHandlers.delete(t))}}isKeyDown(t){return this.keys.has(t)}getDriveInput(){const t=this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,e=this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0,i=this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0,n=this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0,s=this.keys.has("Space"),o=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");return{throttle:t,brake:e,steer:i-n,handbrake:s,boost:o}}requestPointerLock(t){if(document.pointerLockElement!==t&&typeof t.requestPointerLock=="function")try{const e=t.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitPointerLock(){document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}isPointerLocked(){return this.lockedElement!==null}consumeMouseDelta(){const t=this.mouseDeltaX,e=this.mouseDeltaY;return this.mouseDeltaX=0,this.mouseDeltaY=0,{dx:t,dy:e}}isMouseButtonDown(t){return this.mouseButtons.has(t)}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("mousemove",this.onMouseMoveBound),window.removeEventListener("mousedown",this.onMouseDownBound),window.removeEventListener("mouseup",this.onMouseUpBound),document.removeEventListener("pointerlockchange",this.onPointerLockChangeBound))}handleKeyDown(t){const e=t.target;if(!(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))&&((t.code==="Space"||t.code==="ArrowUp"||t.code==="ArrowDown"||t.code==="ArrowLeft"||t.code==="ArrowRight")&&t.preventDefault(),this.keys.add(t.code),!t.repeat)){const i=this.keyPressHandlers.get(t.code);if(i)for(const n of Array.from(i))n()}}handleKeyUp(t){this.keys.delete(t.code)}handleBlur(){this.keys.clear(),this.mouseButtons.clear(),this.mouseDeltaX=0,this.mouseDeltaY=0}handleMouseMove(t){this.lockedElement&&(this.mouseDeltaX+=t.movementX,this.mouseDeltaY+=t.movementY)}}const Hc={taxi:{mainWave:"sawtooth",harmWave:"triangle",subWave:"sine",baseHz:48,maxHz:128,harmMult:1,subMult:.5,harmGain:.25,subGain:.48,filterMin:180,filterMax:780,filterQ:1.5,presenceHz:620,presenceGainDb:1.5,turboAmount:0,turboBaseHz:600,turboSweepHz:400,volumeScale:.9},audi_rs6:{mainWave:"sawtooth",harmWave:"square",subWave:"triangle",baseHz:42,maxHz:148,harmMult:.75,subMult:.5,harmGain:.34,subGain:.62,filterMin:210,filterMax:1220,filterQ:2.3,presenceHz:460,presenceGainDb:4.5,turboAmount:.032,turboBaseHz:780,turboSweepHz:920,volumeScale:1.08},porsche_911:{mainWave:"sawtooth",harmWave:"sawtooth",subWave:"triangle",baseHz:66,maxHz:245,harmMult:1.5,subMult:.5,harmGain:.38,subGain:.35,filterMin:320,filterMax:1850,filterQ:2.8,presenceHz:1180,presenceGainDb:4,turboAmount:.01,turboBaseHz:1100,turboSweepHz:650,volumeScale:.96},ferrari_488:{mainWave:"sawtooth",harmWave:"sawtooth",subWave:"triangle",baseHz:60,maxHz:230,harmMult:1.333,subMult:.5,harmGain:.42,subGain:.38,filterMin:300,filterMax:1980,filterQ:3.1,presenceHz:1020,presenceGainDb:5,turboAmount:.024,turboBaseHz:960,turboSweepHz:860,volumeScale:1},bugatti_chiron:{mainWave:"triangle",harmWave:"sawtooth",subWave:"sine",baseHz:38,maxHz:138,harmMult:1.25,subMult:.5,harmGain:.36,subGain:.78,filterMin:180,filterMax:1120,filterQ:1.8,presenceHz:360,presenceGainDb:5.5,turboAmount:.048,turboBaseHz:520,turboSweepHz:1180,volumeScale:1.12}};class gx{ctx=null;masterGain=null;engineOscMain=null;engineOscHarm=null;engineOscSub=null;engineHarmGain=null;engineSubGain=null;engineTurboOsc=null;engineTurboGain=null;engineFilter=null;enginePresence=null;engineGain=null;currentProfileId="taxi";rainGain=null;screechFilter=null;screechTone=null;screechGain=null;muted=!1;masterVolume=.88;sfxVolume=.72;lastCollisionMs=0;tensionTimer=0;ufoHumTimer=0;glitchStutterTimer=0;effectiveGain(){return this.muted?0:Math.min(1,this.masterVolume*this.sfxVolume)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.effectiveGain();const e=this.ctx.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=12,e.ratio.value=5,this.masterGain.connect(e),e.connect(this.ctx.destination),this.setupEngineLayer(),this.setupRainLayer(),this.setupScreechLayer(),this.applyEngineProfile(this.currentProfileId)}this.ctx.state==="suspended"&&this.ctx.resume()}isMuted(){return this.muted}setVolumes(t,e){this.masterVolume=Math.max(0,Math.min(1,t)),this.sfxVolume=Math.max(0,Math.min(1,e)),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.effectiveGain(),this.ctx.currentTime,.04)}setMuted(t){if(this.muted=t,this.masterGain&&this.ctx){const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.effectiveGain(),e,.04)}}setVehicleProfile(t){this.currentProfileId=t,this.applyEngineProfile(t)}applyEngineProfile(t){if(!this.engineOscMain||!this.engineOscHarm||!this.engineOscSub||!this.engineFilter||!this.enginePresence||!this.engineHarmGain||!this.engineSubGain)return;const e=Hc[t];this.engineOscMain.type=e.mainWave,this.engineOscHarm.type=e.harmWave,this.engineOscSub.type=e.subWave,this.engineHarmGain.gain.value=e.harmGain,this.engineSubGain.gain.value=e.subGain,this.engineFilter.Q.value=e.filterQ,this.enginePresence.frequency.value=e.presenceHz,this.enginePresence.gain.value=e.presenceGainDb}toggleMute(){return this.setMuted(!this.muted),this.muted}updateVehicleAudio(t,e,i,n,s=!1,o=-1,r=1,l){if(l&&l!==this.currentProfileId&&this.setVehicleProfile(l),!this.ctx||this.ctx.state!=="running")return;const c=this.ctx.currentTime,h=Hc[this.currentProfileId];if(this.engineOscMain&&this.engineOscHarm&&this.engineOscSub&&this.engineFilter&&this.engineGain&&this.engineTurboOsc&&this.engineTurboGain){const d=Math.min(1.3,Math.max(0,t/160)),u=o>=0?Math.min(1.15,Math.max(.12,o)):Math.min(1.05,.16+d*.85),p=n?(h.baseHz+u*(h.maxHz-h.baseHz)+(s?24:0))*(o>=0?1:r):h.baseHz*.82,g=n?h.filterMin+u*(h.filterMax-h.filterMin)+Math.abs(e)*280+(s?480:0):150,x=n?(.048+u*.068+Math.abs(e)*.025+(s?.036:0))*h.volumeScale:.018;this.engineOscMain.frequency.setTargetAtTime(p,c,.04),this.engineOscHarm.frequency.setTargetAtTime(p*h.harmMult,c,.04),this.engineOscSub.frequency.setTargetAtTime(p*h.subMult,c,.045),this.engineFilter.frequency.setTargetAtTime(g,c,.055),this.engineGain.gain.setTargetAtTime(x,c,.055);const m=n&&h.turboAmount>0?h.turboAmount*(.25+u*.85)*(e>.1||s?1.25:.35)+(s?.018:0):0;this.engineTurboOsc.frequency.setTargetAtTime(h.turboBaseHz+u*h.turboSweepHz,c,.08),this.engineTurboGain.gain.setTargetAtTime(m,c,.07)}if(this.rainGain&&this.rainGain.gain.setTargetAtTime(n?.11:.085,c,.25),this.screechGain&&this.screechFilter&&this.screechTone){const d=n?Math.min(1,Math.max(0,i)):0,u=d>.08?d*.13:0;this.screechGain.gain.setTargetAtTime(u,c,.035),this.screechFilter.frequency.setTargetAtTime(1380+d*480,c,.05),this.screechTone.frequency.setTargetAtTime(890+d*200,c,.05)}}playCollision(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=performance.now();if(e-this.lastCollisionMs<180)return;this.lastCollisionMs=e;const i=this.ctx.currentTime,n=Math.min(1,Math.max(.2,t/22)),s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(118+n*30,i),s.frequency.exponentialRampToValueAtTime(34,i+.22),o.gain.setValueAtTime(.32*n,i),o.gain.exponentialRampToValueAtTime(.001,i+.25),s.connect(o),o.connect(this.masterGain),s.start(i),s.stop(i+.26);const r=.16,l=Math.floor(this.ctx.sampleRate*r),c=this.ctx.createBuffer(1,l,this.ctx.sampleRate),h=c.getChannelData(0);for(let g=0;g<l;g++)h[g]=(Math.random()*2-1)*Math.exp(-g/(l*.28));const d=this.ctx.createBufferSource();d.buffer=c;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=520+n*650;const p=this.ctx.createGain();p.gain.setValueAtTime(.24*n,i),p.gain.exponentialRampToValueAtTime(.001,i+r),d.connect(u),u.connect(p),p.connect(this.masterGain),d.start(i)}playPickup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(329.63,t,.38,.11,"triangle"),this.playTone(493.88,t+.08,.45,.09,"sine"),this.playTone(739.99,t+.16,.55,.06,"sine")}playDropoff(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(392,t,.26,.1,"triangle"),this.playTone(493.88,t+.07,.28,.1,"triangle"),this.playTone(587.33,t+.14,.34,.11,"sine"),this.playTone(783.99,t+.21,.52,.1,"sine")}playTeaserSting(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(55,t),e.frequency.exponentialRampToValueAtTime(41.2,t+1.6);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(95,t+1.7),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.24,t+.08),i.gain.exponentialRampToValueAtTime(.001,t+1.8),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.85),this.playTone(110,t+.02,1.4,.07,"triangle"),this.playTone(155.56,t+.05,1.5,.06,"sine")}playGunshot(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(195,t),e.frequency.exponentialRampToValueAtTime(42,t+.095),i.gain.setValueAtTime(.28,t),i.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.12);const n=.09,s=Math.floor(this.ctx.sampleRate*n),o=this.ctx.createBuffer(1,s,this.ctx.sampleRate),r=o.getChannelData(0);for(let d=0;d<s;d++)r[d]=(Math.random()*2-1)*Math.exp(-d/(s*.2));const l=this.ctx.createBufferSource();l.buffer=o;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1450+Math.random()*280,t),c.Q.value=.85;const h=this.ctx.createGain();h.gain.setValueAtTime(.26,t),h.gain.exponentialRampToValueAtTime(.001,t+n),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(t)}playEnemyShot(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.08,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(i*.24));const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=980,r.Q.value=1.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.14,t),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(r),r.connect(l),l.connect(this.masterGain),o.start(t),this.playTone(130,t,.06,.09,"sine")}playReload(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(620,t,.06,.09,"square"),this.playTone(440,t+.52,.08,.1,"triangle"),this.playTone(780,t+.96,.07,.09,"sawtooth"),this.playTone(960,t+1.01,.06,.07,"square")}playHitMarker(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(2400,t,.036,.085,"triangle")}playPlayerDamage(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(98,t),e.frequency.exponentialRampToValueAtTime(30,t+.18);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=260,i.gain.setValueAtTime(.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.21)}playCashPickup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(880,t,.12,.08,"sine"),this.playTone(1318.5,t+.07,.22,.08,"sine")}updateShootoutTension(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.tensionTimer=0;return}if(this.tensionTimer-=e,this.tensionTimer<=0){this.tensionTimer=.625;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(55,i),n.frequency.exponentialRampToValueAtTime(48,i+.22),s.type="lowpass",s.frequency.value=160,o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.085,i+.025),o.gain.exponentialRampToValueAtTime(.001,i+.28),n.connect(s),s.connect(o),o.connect(this.masterGain),n.start(i),n.stop(i+.3)}}playAlienHorn(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=[55,58.27,82.41];for(const i of e){const n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(i,t),n.frequency.exponentialRampToValueAtTime(i*.72,t+2.2),s.type="lowpass",s.frequency.setValueAtTime(160,t),s.frequency.exponentialRampToValueAtTime(640,t+.55),s.frequency.exponentialRampToValueAtTime(140,t+2.2),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.11,t+.25),o.gain.exponentialRampToValueAtTime(.001,t+2.35),n.connect(s),s.connect(o),o.connect(this.masterGain),n.start(t),n.stop(t+2.4)}}updateUfoHum(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.ufoHumTimer=0;return}if(this.ufoHumTimer-=e,this.ufoHumTimer<=0){this.ufoHumTimer=.85;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(74,i),n.frequency.linearRampToValueAtTime(92,i+.42),n.frequency.linearRampToValueAtTime(70,i+.84),s.gain.setValueAtTime(.001,i),s.gain.linearRampToValueAtTime(.045,i+.22),s.gain.exponentialRampToValueAtTime(.001,i+.86),n.connect(s),s.connect(this.masterGain),n.start(i),n.stop(i+.88)}}playLaserCharge(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(210,t),e.frequency.exponentialRampToValueAtTime(1180,t+1.15);const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(1900,t+1.15),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.075,t+.9),i.gain.exponentialRampToValueAtTime(.001,t+1.2),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.22)}playLaserZap(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(860,t),e.frequency.exponentialRampToValueAtTime(55,t+.35),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.4)}playPortalWhoosh(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.9,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(220,t),r.frequency.exponentialRampToValueAtTime(1600,t+.42),r.frequency.exponentialRampToValueAtTime(260,t+e),r.Q.value=3.2;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.22,t+.28),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(r),r.connect(l),l.connect(this.masterGain),o.start(t)}playExplosion(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(110,t),e.frequency.exponentialRampToValueAtTime(24,t+1.1),i.gain.setValueAtTime(.38,t),i.gain.exponentialRampToValueAtTime(.001,t+1.2),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.25);const n=1,s=Math.floor(this.ctx.sampleRate*n),o=this.ctx.createBuffer(1,s,this.ctx.sampleRate),r=o.getChannelData(0);for(let d=0;d<s;d++)r[d]=(Math.random()*2-1)*Math.exp(-d/(s*.36));const l=this.ctx.createBufferSource();l.buffer=o;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(980,t),c.frequency.exponentialRampToValueAtTime(120,t+n);const h=this.ctx.createGain();h.gain.setValueAtTime(.3,t),h.gain.exponentialRampToValueAtTime(.001,t+n),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(t)}playBossSting(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(73.42,t,1.5,.16,"sawtooth"),this.playTone(110,t+.04,1.4,.11,"triangle"),this.playTone(155.56,t+.08,1.5,.1,"sawtooth")}updateGlitchStutter(t,e){if(!t||!this.ctx||!this.masterGain||this.ctx.state!=="running"||this.muted){this.glitchStutterTimer=0;return}if(this.glitchStutterTimer-=e,this.glitchStutterTimer<=0){this.glitchStutterTimer=.28+Math.random()*.24;const i=this.ctx.currentTime,n=[55,110,61.74,82.41,146.83],s=n[Math.floor(Math.random()*n.length)],o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="square",o.frequency.setValueAtTime(s,i),o.frequency.setValueAtTime(s*(Math.random()>.5?1.5:.75),i+.055);const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=420,r.gain.setValueAtTime(.032,i),r.gain.exponentialRampToValueAtTime(.001,i+.12),o.connect(l),l.connect(r),r.connect(this.masterGain),o.start(i),o.stop(i+.13)}}playDistortedChime(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(587.33,t,.14,.075,"square"),this.playTone(622.25,t+.03,.18,.065,"sawtooth"),this.playTone(1046.5,t+.07,.12,.045,"square")}playErrorBeep(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(880,t,.07,.08,"square"),this.playTone(440,t+.08,.11,.09,"square")}playBrokenFanfare(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(261.63,t,.18,.1,"sawtooth"),this.playTone(329.63,t+.16,.18,.1,"sawtooth"),this.playTone(392,t+.32,.22,.11,"sawtooth"),this.playTone(523.25,t+.52,.32,.12,"square");const e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(518,t+.82),e.frequency.linearRampToValueAtTime(212,t+1.45),e.frequency.setValueAtTime(311,t+1.48),e.frequency.exponentialRampToValueAtTime(72,t+2),i.gain.setValueAtTime(.11,t+.82),i.gain.exponentialRampToValueAtTime(.001,t+2.05),e.connect(i),i.connect(this.masterGain),e.start(t+.82),e.stop(t+2.08)}playBoostWhoosh(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.55,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let d=0;d<i;d++)s[d]=(Math.random()*2-1)*Math.exp(-d/(i*.5));const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(280,t),r.frequency.exponentialRampToValueAtTime(1950,t+.22),r.frequency.exponentialRampToValueAtTime(520,t+e),r.Q.value=1.6;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.28,t+.05),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(r),r.connect(l),l.connect(this.masterGain),o.start(t);const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sawtooth",c.frequency.setValueAtTime(65,t),c.frequency.exponentialRampToValueAtTime(185,t+.28),h.gain.setValueAtTime(.14,t),h.gain.exponentialRampToValueAtTime(.001,t+.35),c.connect(h),h.connect(this.masterGain),c.start(t),c.stop(t+.36)}playPropSmash(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.14,i=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(i*.22));const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(750+Math.random()*420,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.18,t),l.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(r),r.connect(l),l.connect(this.masterGain),o.start(t),this.playTone(220+Math.random()*90,t,.08,.09,"triangle")}playCarHorn(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(349.23,t,.24,.075,"sawtooth"),this.playTone(440,t,.24,.065,"sawtooth")}playComboUp(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,i=440+Math.min(5,t)*95;this.playTone(i,e,.1,.065,"triangle"),this.playTone(i*1.25,e+.05,.14,.055,"sine")}playPickupPowerup(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(523.25,t,.12,.09,"triangle"),this.playTone(659.25,t+.06,.14,.09,"triangle"),this.playTone(1046.5,t+.12,.24,.09,"sine")}playTone(t,e,i,n,s){if(!this.ctx||!this.masterGain)return;const o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type=s,o.frequency.setValueAtTime(t,e),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(n,e+.02),r.gain.exponentialRampToValueAtTime(.001,e+i),o.connect(r),r.connect(this.masterGain),o.start(e),o.stop(e+i+.02)}setupEngineLayer(){!this.ctx||!this.masterGain||(this.engineOscMain=this.ctx.createOscillator(),this.engineOscMain.type="sawtooth",this.engineOscMain.frequency.value=46,this.engineOscHarm=this.ctx.createOscillator(),this.engineOscHarm.type="triangle",this.engineOscHarm.frequency.value=46,this.engineOscSub=this.ctx.createOscillator(),this.engineOscSub.type="sine",this.engineOscSub.frequency.value=23,this.engineHarmGain=this.ctx.createGain(),this.engineHarmGain.gain.value=.25,this.engineSubGain=this.ctx.createGain(),this.engineSubGain.gain.value=.45,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=180,this.engineFilter.Q.value=2,this.enginePresence=this.ctx.createBiquadFilter(),this.enginePresence.type="peaking",this.enginePresence.frequency.value=600,this.enginePresence.Q.value=1.1,this.enginePresence.gain.value=2,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=.02,this.engineTurboOsc=this.ctx.createOscillator(),this.engineTurboOsc.type="sine",this.engineTurboOsc.frequency.value=820,this.engineTurboGain=this.ctx.createGain(),this.engineTurboGain.gain.value=0,this.engineOscMain.connect(this.engineFilter),this.engineOscHarm.connect(this.engineHarmGain),this.engineHarmGain.connect(this.engineFilter),this.engineOscSub.connect(this.engineSubGain),this.engineSubGain.connect(this.engineFilter),this.engineFilter.connect(this.enginePresence),this.enginePresence.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineTurboOsc.connect(this.engineTurboGain),this.engineTurboGain.connect(this.masterGain),this.engineOscMain.start(),this.engineOscHarm.start(),this.engineOscSub.start(),this.engineTurboOsc.start())}setupRainLayer(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.sampleRate*3,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);let n=0,s=0,o=0,r=0,l=0,c=0,h=0;for(let g=0;g<t;g++){const x=Math.random()*2-1;n=.99886*n+x*.0555179,s=.99332*s+x*.0750759,o=.969*o+x*.153852,r=.8665*r+x*.3104856,l=.55*l+x*.5329522,c=-.7616*c-x*.016898,i[g]=(n+s+o+r+l+c+h+x*.5362)*.09,h=x*.115926}const d=this.ctx.createBufferSource();d.buffer=e,d.loop=!0;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=1150,u.Q.value=.55;const p=this.ctx.createBiquadFilter();p.type="highshelf",p.frequency.value=3200,p.gain.value=3.5,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=.11,d.connect(u),u.connect(p),p.connect(this.rainGain),this.rainGain.connect(this.masterGain),d.start()}setupScreechLayer(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.sampleRate*1.5,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);for(let o=0;o<t;o++)i[o]=Math.random()*2-1;const n=this.ctx.createBufferSource();n.buffer=e,n.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1450,this.screechFilter.Q.value=9,this.screechTone=this.ctx.createOscillator(),this.screechTone.type="triangle",this.screechTone.frequency.value=920;const s=this.ctx.createGain();s.gain.value=.08,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,n.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechTone.connect(s),s.connect(this.screechGain),this.screechGain.connect(this.masterGain),n.start(),this.screechTone.start()}playGearShift(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.075),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let l=0;l<e;l++)n[l]=(Math.random()*2-1)*Math.exp(-l/(e*.25));const s=this.ctx.createBufferSource();s.buffer=i;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=420;const r=this.ctx.createGain();r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(.001,t+.08),s.connect(o),o.connect(r),r.connect(this.masterGain),s.start(t)}playCarSwitch(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;this.playTone(440,t,.1,.09,"triangle"),this.playTone(659.25,t+.06,.16,.1,"sine")}playDownshiftCrackle(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;for(let e=0;e<2;e++){const i=t+e*.055,n=Math.floor(this.ctx.sampleRate*.04),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),o=s.getChannelData(0);for(let h=0;h<n;h++)o[h]=(Math.random()*2-1)*Math.exp(-h/(n*.22));const r=this.ctx.createBufferSource();r.buffer=s;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=680+e*240;const c=this.ctx.createGain();c.gain.setValueAtTime(.14,i),c.gain.exponentialRampToValueAtTime(.001,i+.045),r.connect(l),l.connect(c),c.connect(this.masterGain),r.start(i)}}playRaceBeep(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime;this.playTone(t?880:440,e,t?.38:.16,t?.2:.14,t?"sawtooth":"triangle")}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}function Vc(a){let t=a;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}class xx{camera;chaseHeading=0;currentPos=new A(0,8,-14);currentLook=new A(0,1.5,4);currentFov=58;shakeTrauma=0;menuAngle=.45;bobPhase=0;viewMode="CHASE_CLOSE";constructor(t){this.camera=t}cycleViewMode(){const t=["CHASE_CLOSE","CHASE_FAR","HOOD"],e=t.indexOf(this.viewMode);return this.viewMode=t[(e+1)%t.length],this.viewMode}getViewModeLabel(){return this.viewMode==="CHASE_CLOSE"?"CLOSE CHASE":this.viewMode==="CHASE_FAR"?"FAR CHASE":"HOOD CAM"}snapBehind(t,e){this.chaseHeading=e;const i=Math.sin(e),n=Math.cos(e);this.currentPos.set(t.x-i*10.6,t.y+4.9,t.z-n*10.6),this.currentLook.set(t.x+i*6.5,t.y+1.5,t.z+n*6.5),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}addShake(t){this.shakeTrauma=Math.min(1,this.shakeTrauma+t)}updateMenuOrbit(t,e){this.menuAngle+=t*.14;const i=11.2,n=e.x+Math.sin(this.menuAngle)*i,s=e.z+Math.cos(this.menuAngle)*i,o=3.45+Math.sin(this.menuAngle*1.4)*.35,r=1-Math.exp(-3*t);this.currentPos.x+=(n-this.currentPos.x)*r,this.currentPos.y+=(o-this.currentPos.y)*r,this.currentPos.z+=(s-this.currentPos.z)*r,this.currentLook.x+=(e.x-this.currentLook.x)*r,this.currentLook.y+=(e.y+1.25-this.currentLook.y)*r,this.currentLook.z+=(e.z-this.currentLook.z)*r,this.currentFov+=(54-this.currentFov)*r,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}updateChase(t,e,i,n,s=!1,o=0,r=0){const l=Math.min(1,Math.abs(n)/48);this.bobPhase+=t*(4.8+l*14+(s?8:0));const c=Math.sin(this.bobPhase)*(.04*l+(s?.025:0));if(this.viewMode==="HOOD"){const H=Math.sin(i),K=Math.cos(i),V=Math.min(84,62+l*12+(s?10:0));this.currentFov+=(V-this.currentFov)*(1-Math.exp(-8*t)),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let rt=0,mt=0;if(this.shakeTrauma>.001||s){const At=this.shakeTrauma*this.shakeTrauma*.25+(s?.022:0);rt=(Math.random()*2-1)*At,mt=(Math.random()*2-1)*At,this.shakeTrauma=Math.max(0,this.shakeTrauma-t*2.8)}this.camera.position.set(e.x+H*1.15+rt,e.y+1.32+c*.4+mt,e.z+K*1.15),this.camera.lookAt(e.x+H*24,e.y+1.12,e.z+K*24);return}let h=i;const d=Math.hypot(o,r);if(d>8.5){const H=Math.atan2(o,r);if(Math.sin(i)*(o/d)+Math.cos(i)*(r/d)>.25){const V=Vc(H-i);h=i+V*.48}}const u=Vc(h-this.chaseHeading),p=1-Math.exp((s?-7.2:-5.8)*t);this.chaseHeading+=u*p;const g=Math.sin(this.chaseHeading),x=Math.cos(this.chaseHeading),m=this.viewMode==="CHASE_CLOSE",f=(m?7.3:10.2)+l*(m?1.9:2.1)+(s?.7:0),y=(m?2.85:4.25)+l*.25+c,_=e.x-g*f,S=e.y+y,R=e.z-x*f,b=1-Math.exp(-9.5*t);this.currentPos.x+=(_-this.currentPos.x)*b,this.currentPos.y+=(S-this.currentPos.y)*b,this.currentPos.z+=(R-this.currentPos.z)*b;const T=6.8+l*4.6+(s?2:0),C=e.x+Math.sin(i)*T,w=e.y+(m?1.2:1.45),M=e.z+Math.cos(i)*T,P=1-Math.exp(-11.5*t);this.currentLook.x+=(C-this.currentLook.x)*P,this.currentLook.y+=(w-this.currentLook.y)*P,this.currentLook.z+=(M-this.currentLook.z)*P;const N=Math.min(82,56+l*16+(s?10:0)),z=1-Math.exp((s?-8.5:-5.2)*t);this.currentFov+=(N-this.currentFov)*z,Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let B=0,G=0;if(this.shakeTrauma>.001||s){const H=this.shakeTrauma*this.shakeTrauma*.62+(s?.042:0);B=(Math.random()*2-1)*H,G=(Math.random()*2-1)*H,this.shakeTrauma=Math.max(0,this.shakeTrauma-t*2.8)}this.camera.position.set(this.currentPos.x+B,this.currentPos.y+G,this.currentPos.z),this.camera.lookAt(this.currentLook.x+B*.45,this.currentLook.y+G*.45,this.currentLook.z)}}class io extends I{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Je;const i=this,n=e.color!==void 0?new et(e.color):new et(8355711),s=e.textureWidth||512,o=e.textureHeight||512,r=e.clipBias||0,l=e.shader||io.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new fn,d=new A,u=new A,p=new A,g=new jt,x=new A(0,0,-1),m=new we,f=new A,y=new A,_=new we,S=new jt,R=this.camera,b=new wi(s,o,{samples:c,type:zi}),T=new Ie({name:l.name!==void 0?l.name:"unspecified",uniforms:ms.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=n,T.uniforms.textureMatrix.value=S,this.material=T,this.onBeforeRender=function(C,w,M){if(u.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),f.subVectors(u,p),f.dot(d)>0)return;f.reflect(d).negate(),f.add(u),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),y.subVectors(u,x),y.reflect(d).negate(),y.add(u),R.position.copy(f),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(d),R.lookAt(y),R.far=M.far,R.updateMatrixWorld(),R.projectionMatrix.copy(M.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(R.projectionMatrix),S.multiply(R.matrixWorldInverse),S.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const P=R.projectionMatrix;_.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],_.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],_.z=-1,_.w=(1+P.elements[10])/P.elements[14],m.multiplyScalar(2/m.dot(_)),P.elements[2]=m.x,P.elements[6]=m.y,P.elements[10]=m.z+1-r,P.elements[14]=m.w,i.visible=!1;const N=C.getRenderTarget(),z=C.xr.enabled,B=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(w,R),C.xr.enabled=z,C.shadowMap.autoUpdate=B,C.setRenderTarget(N);const G=M.viewport;G!==void 0&&C.state.viewport(G),i.visible=!0},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}}io.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const ni=32,Yo=[-72,-24,24,72],vx=[-96,-48,0,48,96],un=104;function As(a){let t=a>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function yx(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const n=i.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const l=r.getContext("2d");e.fillStyle="#202633",e.fillRect(0,0,512,512),n.fillStyle="#aeaeae",n.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512),l.fillStyle="#f6f6f6",l.fillRect(0,0,512,512);const c=As(1949);for(let d=0;d<12e3;d++){const u=c()*512,p=c()*512,g=22+Math.floor(c()*30),x=c()>.88?3:c()>.5?2:1;e.fillStyle=`rgb(${g}, ${g+4}, ${g+12})`,e.fillRect(u,p,x,x);const m=95+Math.floor(c()*68);o.fillStyle=`rgb(${m},${m},${m})`,o.fillRect(u,p,x,x)}for(let d=0;d<14;d++){const u=c()*512,p=c()*512,g=24+c()*64,x=16+c()*44;e.fillStyle=`rgba(14, 17, 24, ${.18+c()*.22})`,e.fillRect(u,p,g,x),n.fillStyle="rgba(92, 92, 92, 0.35)",n.fillRect(u,p,g,x)}for(let d=0;d<8;d++){const u=c()*512;e.fillStyle="rgba(15, 19, 28, 0.16)",e.fillRect(u,0,12+c()*16,512),n.fillStyle="rgba(65, 65, 65, 0.28)",n.fillRect(u,0,12+c()*16,512)}for(let d=0;d<22;d++){let u=c()*512,p=c()*512,g=c()*Math.PI*2;const x=6+Math.floor(c()*9),m=[[u,p]];for(let y=0;y<x;y++){g+=(c()-.5)*.95;const _=9+c()*18;u+=Math.cos(g)*_,p+=Math.sin(g)*_,m.push([u,p])}const f=y=>{y.beginPath(),y.moveTo(m[0][0],m[0][1]);for(let _=1;_<m.length;_++)y.lineTo(m[_][0],m[_][1]);y.stroke()};e.strokeStyle="rgba(68, 80, 102, 0.24)",e.lineWidth=2.6,f(e),e.strokeStyle="rgba(8, 10, 15, 0.72)",e.lineWidth=1.25,f(e),n.strokeStyle="rgba(30, 30, 30, 0.72)",n.lineWidth=2,f(n),o.strokeStyle="rgba(18, 18, 18, 0.92)",o.lineWidth=2.2,f(o)}for(let d=0;d<20;d++){const u=c()*512,p=c()*512,g=34+c()*76,x=26+c()*58,m=(f,y,_,S)=>{const R=f.createRadialGradient(u,p,g*.1,u,p,g);R.addColorStop(0,y),R.addColorStop(.62,_),R.addColorStop(1,S),f.save(),f.translate(u,p),f.scale(1,x/g),f.translate(-u,-p),f.fillStyle=R,f.beginPath(),f.arc(u,p,g,0,Math.PI*2),f.fill(),f.restore()};m(n,"rgba(12,12,12,0.96)","rgba(26,26,26,0.85)","rgba(174,174,174,0)"),m(o,"rgba(128,128,128,0.95)","rgba(128,128,128,0.65)","rgba(128,128,128,0)"),m(e,"rgba(10,13,20,0.48)","rgba(12,16,25,0.28)","rgba(10,13,20,0)"),m(l,"rgba(154,154,154,0.9)","rgba(206,206,206,0.65)","rgba(246,246,246,0)")}const h=(d,u)=>{const p=new Ze(d);return u&&(p.colorSpace=ve),p.wrapS=We,p.wrapT=We,p.repeat.set(7,7),p.anisotropy=8,p};return{albedo:h(t,!0),roughness:h(i,!1),bump:h(s,!1),alpha:h(r,!1)}}function Wc(a,t){const n=document.createElement("canvas");n.width=256,n.height=64;const s=n.getContext("2d"),o=As(t);s.fillStyle=a,s.fillRect(0,0,256,64);for(let l=0;l<420;l++){const c=o()*256,h=o()*64,d=3+o()*14,u=2+o()*8;s.globalCompositeOperation=o()>.35?"destination-out":"source-atop",s.fillStyle=s.globalCompositeOperation==="destination-out"?`rgba(0,0,0,${.18+o()*.45})`:`rgba(18,22,30,${.25+o()*.35})`,s.fillRect(c,h,d,u)}s.globalCompositeOperation="source-over";const r=new Ze(n);return r.colorSpace=ve,r.wrapS=We,r.wrapT=We,r.anisotropy=4,r}function Mx(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const n=i.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d");e.fillStyle="#3d4554",e.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),o.fillStyle="#a0a0a0",o.fillRect(0,0,512,512);const r=As(991);for(let h=0;h<6500;h++){const d=r()*512,u=r()*512,p=46+Math.floor(r()*28);e.fillStyle=`rgb(${p}, ${p+5}, ${p+12})`,e.fillRect(d,u,2,2);const g=105+Math.floor(r()*55);n.fillStyle=`rgb(${g},${g},${g})`,n.fillRect(d,u,2,2)}for(let h=0;h<12;h++){const d=r()*512,u=r()*512,p=28+r()*58,g=o.createRadialGradient(d,u,4,d,u,p);g.addColorStop(0,"rgba(32,32,32,0.8)"),g.addColorStop(1,"rgba(160,160,160,0)"),o.fillStyle=g,o.beginPath(),o.arc(d,u,p,0,Math.PI*2),o.fill();const x=e.createRadialGradient(d,u,4,d,u,p);x.addColorStop(0,"rgba(18,22,30,0.28)"),x.addColorStop(1,"rgba(18,22,30,0)"),e.fillStyle=x,e.beginPath(),e.arc(d,u,p,0,Math.PI*2),e.fill()}const l=128;for(let h=0;h<=512;h+=l)e.fillStyle="rgba(14, 17, 24, 0.72)",e.fillRect(h-2,0,4,512),e.fillRect(0,h-2,512,4),e.fillStyle="rgba(128, 144, 172, 0.2)",e.fillRect(h+2,0,2,512),e.fillRect(0,h+2,512,2),n.fillStyle="#202020",n.fillRect(h-2,0,4,512),n.fillRect(0,h-2,512,4);const c=(h,d)=>{const u=new Ze(h);return d&&(u.colorSpace=ve),u.wrapS=We,u.wrapT=We,u.repeat.set(3,3),u.anisotropy=4,u};return{map:c(t,!0),bumpMap:c(i,!1),roughnessMap:c(s,!1)}}function Ia(a,t){const n=As(a),s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const l=r.getContext("2d"),c=document.createElement("canvas");c.width=512,c.height=512;const h=c.getContext("2d"),d=document.createElement("canvas");d.width=512,d.height=512;const u=d.getContext("2d"),p=[{base:[64,52,50],brick:[78,60,56],mortar:"#2a2426",trim:"#4e484a"},{base:[56,62,74],brick:[70,77,92],mortar:"#262b35",trim:"#525b6d"},{base:[74,67,58],brick:[88,79,68],mortar:"#332f29",trim:"#665d52"},{base:[52,56,66],brick:[64,70,82],mortar:"#222630",trim:"#474f5e"}],g=p[t%p.length];o.fillStyle=g.mortar,o.fillRect(0,0,512,512),l.fillStyle="#555555",l.fillRect(0,0,512,512),h.fillStyle="#c4c4c4",h.fillRect(0,0,512,512),u.fillStyle="#000000",u.fillRect(0,0,512,512);const x=t%2===0?10:16,m=t%2===0?24:36;for(let P=0;P*x<512;P++){const N=P*x,z=P%2*(m*.5);for(let B=-m;B<512+m;B+=m){const G=Math.floor((n()-.5)*18),H=Math.max(20,Math.min(125,g.brick[0]+G)),K=Math.max(20,Math.min(125,g.brick[1]+G)),V=Math.max(20,Math.min(130,g.brick[2]+G));o.fillStyle=`rgb(${H},${K},${V})`,o.fillRect(B+z+1,N+1,m-2,x-2);const rt=128+Math.floor((n()-.5)*44);l.fillStyle=`rgb(${rt},${rt},${rt})`,l.fillRect(B+z+1,N+1,m-2,x-2)}}for(let P=0;P<42;P++){const N=n()*512,z=4+n()*18,B=o.createLinearGradient(0,0,0,512);B.addColorStop(0,`rgba(14,18,26,${.08+n()*.14})`),B.addColorStop(1,`rgba(14,18,26,${.18+n()*.22})`),o.fillStyle=B,o.fillRect(N,0,z,512),h.fillStyle=`rgba(58,58,58,${.25+n()*.3})`,h.fillRect(N,0,z,512)}const f=t===2?4:5,y=t===0?7:6,_=28,S=26,R=(512-_*2)/f,b=(512-S*2)/y,T=R*.56,C=b*.62;for(let P=0;P<y;P++){const N=S+P*b;o.fillStyle=g.trim,o.fillRect(0,N-8,512,6),o.fillStyle="rgba(0,0,0,0.45)",o.fillRect(0,N-2,512,4),l.fillStyle="#d8d8d8",l.fillRect(0,N-8,512,6);for(let z=0;z<f;z++){const B=_+z*R+(R-T)*.5,G=N+(b-C)*.48;if(o.fillStyle=g.trim,o.fillRect(B-5,G-8,T+10,7),o.fillRect(B-6,G+C+1,T+12,7),l.fillStyle="#eaeaea",l.fillRect(B-5,G-8,T+10,7),l.fillRect(B-6,G+C+1,T+12,7),o.fillStyle="rgba(8, 10, 14, 0.55)",o.fillRect(B-4,G+C+8,T+8,12),o.fillStyle="#181c24",o.fillRect(B-3,G-2,T+6,C+4),l.fillStyle="#1e1e1e",l.fillRect(B,G,T,C),h.fillStyle="#1a1a1a",h.fillRect(B,G,T,C),n()<(t===1?.34:.38)){const V=n();let rt="#f2c78c",mt="#5c3718",At="#e0ab66",Xt="#2d1a0a";V>.72?(rt="#d69752",mt="#3b200f",At="#bd7b38",Xt="#1e0e06"):V>.56?(rt="#9fc4d4",mt="#2c424f",At="#7da9be",Xt="#14232d"):V>.48&&(rt="#bf858d",mt="#3d2026",At="#996069",Xt="#1e0f12");const Jt=o.createLinearGradient(B,G,B,G+C);Jt.addColorStop(0,rt),Jt.addColorStop(.55,mt),Jt.addColorStop(1,"#141114"),o.fillStyle=Jt,o.fillRect(B,G,T,C);const q=u.createLinearGradient(B,G,B,G+C);q.addColorStop(0,At),q.addColorStop(.58,Xt),q.addColorStop(1,"#000000"),u.globalAlpha=.55+n()*.32,u.fillStyle=q,u.fillRect(B,G,T,C),u.globalAlpha=1;const at=B+T*(.3+n()*.4),lt=G+C*.28,nt=u.createRadialGradient(at,lt,2,at,lt,T*.45);if(nt.addColorStop(0,"rgba(255, 232, 190, 0.52)"),nt.addColorStop(1,"rgba(0, 0, 0, 0)"),u.fillStyle=nt,u.fillRect(B,G,T,C),n()>.35){const bt=C*(.22+n()*.28);o.fillStyle="rgba(18, 16, 20, 0.65)",o.fillRect(B,G,T,bt),u.fillStyle="rgba(0, 0, 0, 0.72)",u.fillRect(B,G,T,bt);for(let Bt=G+3;Bt<G+bt;Bt+=5)o.fillStyle="rgba(200, 175, 130, 0.14)",o.fillRect(B,Bt,T,1)}else o.fillStyle="rgba(20, 16, 22, 0.7)",o.fillRect(B,G,T*.18,C),o.fillRect(B+T*.82,G,T*.18,C),u.fillStyle="rgba(0, 0, 0, 0.78)",u.fillRect(B,G,T*.18,C),u.fillRect(B+T*.82,G,T*.18,C)}else{const V=o.createLinearGradient(B,G,B+T,G+C);V.addColorStop(0,"#1f2b3f"),V.addColorStop(.45,"#121926"),V.addColorStop(1,"#0d121c"),o.fillStyle=V,o.fillRect(B,G,T,C)}o.fillStyle="#14171f",o.fillRect(B+T*.5-1.5,G,3,C),o.fillRect(B,G+C*.5-1.5,T,3),u.fillStyle="#000000",u.fillRect(B+T*.5-2,G,4,C),u.fillRect(B,G+C*.5-2,T,4),l.fillStyle="#999999",l.fillRect(B+T*.5-1.5,G,3,C),l.fillRect(B,G+C*.5-1.5,T,3)}}const w=o.createLinearGradient(0,512*.72,0,512);w.addColorStop(0,"rgba(0,0,0,0)"),w.addColorStop(1,"rgba(10,12,18,0.45)"),o.fillStyle=w,o.fillRect(0,512*.72,512,512*.28);const M=(P,N)=>{const z=new Ze(P);return N&&(z.colorSpace=ve),z.wrapS=We,z.wrapT=We,z.anisotropy=4,z};return{map:M(s,!0),bumpMap:M(r,!1),roughnessMap:M(c,!1),emissiveMap:M(d,!0)}}function Ko(a){const i=As(a),n=document.createElement("canvas");n.width=512,n.height=160;const s=n.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=160;const r=o.getContext("2d");s.fillStyle="#252934",s.fillRect(0,0,512,160);for(let h=0;h<600;h++){const d=30+Math.floor(i()*18);s.fillStyle=`rgba(${d},${d+2},${d+8},0.45)`,s.fillRect(i()*512,i()*160,6,4)}r.fillStyle="#000000",r.fillRect(0,0,512,160),s.fillStyle="#181b22",s.fillRect(0,130,512,30),s.fillStyle="#363c4b",s.fillRect(0,0,512,16);for(let h=0;h<4;h++){const d=16+h*124,u=104,p=98,g=26;if(i()>.35){const m=i()>.25,f=s.createLinearGradient(d,g,d,g+p);f.addColorStop(0,m?"#9b7345":"#4a687a"),f.addColorStop(.55,m?"#3b2616":"#1e2f3b"),f.addColorStop(1,"#121014"),s.fillStyle=f,s.fillRect(d,g,u,p);const y=r.createLinearGradient(d,g,d,g+p);y.addColorStop(0,m?"#7a542d":"#355060"),y.addColorStop(.65,m?"#26160a":"#101d26"),y.addColorStop(1,"#000000"),r.globalAlpha=.55+i()*.2,r.fillStyle=y,r.fillRect(d,g,u,p),r.globalAlpha=1;const _=r.createRadialGradient(d+u*.5,g+18,2,d+u*.5,g+28,u*.45);_.addColorStop(0,m?"rgba(235, 190, 120, 0.42)":"rgba(155, 200, 225, 0.32)"),_.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=_,r.fillRect(d,g,u,p),s.fillStyle="rgba(10, 12, 16, 0.65)",s.fillRect(d,g+p-18,u,18),r.fillStyle="rgba(0, 0, 0, 0.72)",r.fillRect(d,g+p-18,u,18)}else s.fillStyle="#121722",s.fillRect(d,g,u,p);s.strokeStyle="#12151c",s.lineWidth=5,s.strokeRect(d,g,u,p),s.fillStyle="#12151c",s.fillRect(d+u*.5-1.5,g,3,p),s.fillRect(d,g+26,u,3),r.fillStyle="#000000",r.fillRect(d+u*.5-2,g,4,p),r.fillRect(d,g+26,u,4)}const l=new Ze(n);l.colorSpace=ve;const c=new Ze(o);return c.colorSpace=ve,{map:l,emissiveMap:c}}function Zo(a,t){const e=document.createElement("canvas");e.width=256,e.height=64;const i=e.getContext("2d"),n=24;for(let r=0;r<256;r+=n)i.fillStyle=r/n%2===0?a:t,i.fillRect(r,0,n,64);const s=i.createLinearGradient(0,0,0,64);s.addColorStop(0,"rgba(0,0,0,0.35)"),s.addColorStop(1,"rgba(0,0,0,0.12)"),i.fillStyle=s,i.fillRect(0,0,256,64);const o=new Ze(e);return o.colorSpace=ve,o}function $o(a,t,e=!1){const i=document.createElement("canvas");i.width=e?160:512,i.height=e?512:160;const n=i.getContext("2d");n.fillStyle="#0c0f17",n.fillRect(0,0,i.width,i.height),n.strokeStyle="rgba(255,255,255,0.04)",n.lineWidth=2;for(let o=0;o<i.height;o+=16)n.beginPath(),n.moveTo(0,o),n.lineTo(i.width,o),n.stroke();if(n.strokeStyle=t,n.lineWidth=6,n.shadowColor=t,n.shadowBlur=16,n.strokeRect(12,12,i.width-24,i.height-24),n.lineWidth=2,n.strokeStyle="rgba(255,255,255,0.6)",n.shadowBlur=0,n.strokeRect(12,12,i.width-24,i.height-24),n.textAlign="center",n.textBaseline="middle",e){const o=a.replace(/\s+/g,"").slice(0,8).split(""),r=(i.height-64)/Math.max(1,o.length);n.font='bold 48px "Georgia", "Times New Roman", serif',o.forEach((l,c)=>{const h=32+r*(c+.5);n.shadowColor=t,n.shadowBlur=14,n.fillStyle=t,n.fillText(l,i.width/2,h),n.shadowBlur=0,n.fillStyle="#ffffff",n.globalAlpha=.72,n.fillText(l,i.width/2,h),n.globalAlpha=1})}else n.font='bold 60px "Georgia", "Times New Roman", serif',n.shadowColor=t,n.shadowBlur=16,n.fillStyle=t,n.fillText(a,i.width/2,i.height/2+2),n.shadowBlur=0,n.fillStyle="#ffffff",n.globalAlpha=.72,n.fillText(a,i.width/2,i.height/2+2),n.globalAlpha=1;const s=new Ze(i);return s.colorSpace=ve,s.anisotropy=4,s}const La=[{text:"HOTEL NOIR",color:"#ff4fa3"},{text:"BLUE MOON",color:"#4de3ff"},{text:"JAZZ LOUNGE",color:"#ffbe4a"},{text:"PAWN 24H",color:"#ff4d5a"},{text:"MIDNIGHT",color:"#6ae8ff"},{text:"VELVET CLUB",color:"#ff52a2"},{text:"COCKTAILS",color:"#ffbf52"},{text:"THEATER",color:"#70f0ff"},{text:"MOTEL",color:"#ff5666"},{text:"CASINO",color:"#ffd166"},{text:"GARAGE",color:"#ff9e44"}],Xc=["Blue Moon Jazz Club","Grand Noir Hotel","5th & Mercer","Midnight Diner","St. Jude Pawn","Velvet Lounge","Pier 9 Overpass","Black Cat Motel","Clocktower Plaza","Red Lantern Bar","Union Arcade","Gilded Casino","Harbor Street","Mercer Loans","Rainy 4th Ave","Old Theater Row"];function _x(){const a=new yt,t=[],e=[],i=[],n=[],s=[],o=As(5050),r=new io(new De(240,240),{clipBias:.003,textureWidth:512,textureHeight:512,color:2502722});r.rotation.x=-Math.PI/2,r.position.y=0,a.add(r);const l=new I(new De(240,240),new J({color:1054242,roughness:.78,metalness:.12}));l.rotation.x=-Math.PI/2,l.position.y=-.02,l.receiveShadow=!0,a.add(l);const c=new I(new Ni(118,220,32),new J({color:922400,roughness:.92}));c.rotation.x=-Math.PI/2,c.position.y=-.01,a.add(c);const{albedo:h,roughness:d,bump:u,alpha:p}=yx(),g=new Ge({map:h,roughnessMap:d,bumpMap:u,bumpScale:.055,alphaMap:p,transparent:!0,depthWrite:!0,roughness:1,metalness:.14,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.25}),x=new I(new De(240,240),g);x.rotation.x=-Math.PI/2,x.position.y=.014,x.receiveShadow=!0,a.add(x);const m=Wc("#b5903d",311),f=Wc("#8d97aa",419),y=new J({map:m,roughness:.56,metalness:.08,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),_=new J({map:f,roughness:.58,metalness:.06,transparent:!0,opacity:.54,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),S=new De(ni,.18),R=new De(.18,ni),b=new De(.76,2.7),T=new De(2.7,.76);for(const ut of vx)for(const Pt of Yo){const st=new I(S,y);st.rotation.x=-Math.PI/2,st.position.set(Pt,.024,ut-.22),a.add(st);const xt=new I(S,y);xt.rotation.x=-Math.PI/2,xt.position.set(Pt,.024,ut+.22),a.add(xt);const kt=new I(R,y);kt.rotation.x=-Math.PI/2,kt.position.set(ut-.22,.024,Pt),a.add(kt);const ne=new I(R,y);ne.rotation.x=-Math.PI/2,ne.position.set(ut+.22,.024,Pt),a.add(ne);for(let Qt=-3;Qt<=3;Qt++){const re=new I(T,_);re.rotation.x=-Math.PI/2,re.position.set(ut+Qt*1.9,.026,Pt-ni*.5-1.7),a.add(re);const ye=new I(T,_);ye.rotation.x=-Math.PI/2,ye.position.set(ut+Qt*1.9,.026,Pt+ni*.5+1.7),a.add(ye);const se=new I(b,_);se.rotation.x=-Math.PI/2,se.position.set(Pt-ni*.5-1.7,.026,ut+Qt*1.9),a.add(se);const Ne=new I(b,_);Ne.rotation.x=-Math.PI/2,Ne.position.set(Pt+ni*.5+1.7,.026,ut+Qt*1.9),a.add(Ne)}}const C=Mx(),w=new J({map:C.map,bumpMap:C.bumpMap,bumpScale:.04,roughnessMap:C.roughnessMap,roughness:.9,metalness:.12,envMapIntensity:1.05}),M=new J({color:6055546,bumpMap:C.bumpMap,bumpScale:.05,roughness:.48,metalness:.18,envMapIntensity:1.15}),P=new J({color:3882829,roughness:.68,metalness:.15,envMapIntensity:.9}),N=new J({color:1909036,roughness:.85,metalness:.12}),z=new J({color:1580068,roughness:.42,metalness:.78}),B=new J({color:4928806,roughness:.82,metalness:.05}),G=new J({color:1448484,roughness:.45,metalness:.72}),K=[Ia(101,0),Ia(202,1),Ia(303,2),Ia(404,3)].map(ut=>new J({map:ut.map,bumpMap:ut.bumpMap,bumpScale:.08,roughnessMap:ut.roughnessMap,emissive:new et(16777215),emissiveMap:ut.emissiveMap,emissiveIntensity:1.05,roughness:.95,metalness:.16,envMapIntensity:1.05})),V=[Ko(601),Ko(602),Ko(603)].map(ut=>new J({map:ut.map,emissive:new et(16777215),emissiveMap:ut.emissiveMap,emissiveIntensity:.62,roughness:.42,metalness:.25})),rt=[new J({map:Zo("#5e1d26","#28151a"),roughness:.82}),new J({map:Zo("#1b3c3c","#122424"),roughness:.82}),new J({map:Zo("#222d4a","#161c2e"),roughness:.82})],mt=new J({color:16766856,emissive:new et(16758860),emissiveIntensity:2.5,roughness:.15}),At=new Ie({uniforms:{uColor:{value:new et(16763243)},uOpacity:{value:.048}},vertexShader:`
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
    `,transparent:!0,blending:Me,depthWrite:!1,side:he}),Xt=new Et(.11,.18,7.2,7),Jt=new j(.14,.14,2.35),q=new Et(.14,.42,.24,10),at=new ke(.22,10,10),lt=new yn(3.4,7,22,1,!0),nt=new Ot({color:16726843}),bt=new ke(.22,6,6),Bt=La.map(ut=>{const Pt=$o(ut.text,ut.color,!1);return new J({map:Pt,emissive:new et(16777215),emissiveMap:Pt,emissiveIntensity:1.75,roughness:.22})}),Kt=La.map(ut=>{const Pt=$o(ut.text,ut.color,!0);return new J({map:Pt,emissive:new et(16777215),emissiveMap:Pt,emissiveIntensity:1.8,roughness:.22})}),fe=(ut,Pt,st,xt)=>{const kt=new yt;kt.position.set(ut,.3,Pt);const ne=new I(Xt,z);ne.position.y=3.6,ne.castShadow=!0,kt.add(ne);const Qt=new I(new Et(.24,.32,.7,8),z);Qt.position.y=.35,kt.add(Qt);const re=new I(Jt,z);re.position.set(st*1.05,7.1,xt*1.05),Math.abs(st)>Math.abs(xt)&&(re.rotation.y=Math.PI/2),kt.add(re);const ye=st*2.15,se=xt*2.15,Ne=new I(q,z);Ne.position.set(ye,7.02,se),kt.add(Ne);const ti=new I(at,mt);ti.position.set(ye,6.84,se),kt.add(ti);const ri=new I(lt,At);ri.position.set(ye,3.1,se),kt.add(ri),a.add(kt),e.push({x:ut+ye,y:6.5,z:Pt+se})},$t=(ut,Pt,st,xt)=>{const kt=new yt;kt.position.set(ut,0,Pt),kt.rotation.y=st;const ne=Math.min(4,Math.floor((xt-6)/4.2));for(let Qt=0;Qt<ne;Qt++){const re=5.4+Qt*4.2,ye=new I(new j(3.4,.1,1.05),z);ye.position.set(0,re,.52),kt.add(ye);const se=new I(new j(3.4,.08,.06),z);se.position.set(0,re+.9,1),kt.add(se);for(const Ne of[-1.6,-.5,.5,1.6]){const ti=new I(new j(.06,.92,.06),z);ti.position.set(Ne,re+.45,1),kt.add(ti)}if(Qt<ne-1){const Ne=new I(new j(.12,4.4,.1),z);Ne.position.set(Qt%2===0?.25:-.25,re+2.1,.72),Ne.rotation.z=Qt%2===0?.46:-.46,kt.add(Ne)}}a.add(kt)},Te=(ut,Pt,st)=>{const xt=new yt;xt.position.set(ut,Pt,st);for(const[Qt,re]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){const ye=new I(new j(.14,2.2,.14),z);ye.position.set(Qt,1.1,re),xt.add(ye)}const kt=new I(new Et(1.35,1.35,2.5,12),B);kt.position.y=3.45,xt.add(kt);const ne=new I(new yn(1.55,1.15,12),z);ne.position.y=5.25,xt.add(ne),a.add(xt)},D=[],gt=[],ot=[],pt=[],it=[],Vt=[],Mt=new jt,L=new sn,v=new A,F=new A(1,1,1),Z=(ut,Pt,st,xt,kt=0,ne=1)=>{v.set(Pt,st,xt),L.setFromAxisAngle(de.DEFAULT_UP,kt),F.set(ne,ne,ne),Mt.compose(v,L,F),ut.push(Mt.clone())},Q=new j(ni,.3,ni),$=new j(ni+.36,.34,.42),Ft=new j(.42,.34,ni+.36);let ft=0;const _t=[];for(let ut=0;ut<4;ut++)for(let Pt=0;Pt<4;Pt++){const st=Yo[ut],xt=Yo[Pt],kt=new I(Q,w);kt.position.set(st,.15,xt),kt.receiveShadow=!0,a.add(kt);const ne=new I($,M);ne.position.set(st,.17,xt-ni*.5),ne.receiveShadow=!0,a.add(ne);const Qt=new I($,M);Qt.position.set(st,.17,xt+ni*.5),Qt.receiveShadow=!0,a.add(Qt);const re=new I(Ft,M);re.position.set(st-ni*.5,.17,xt),re.receiveShadow=!0,a.add(re);const ye=new I(Ft,M);ye.position.set(st+ni*.5,.17,xt),ye.receiveShadow=!0,a.add(ye);const se=ni*.5-1.05;fe(st-se,xt-se,-1,0),fe(st+se,xt+se,1,0),Z(D,st+se,.3,xt-se+1.8),Z(gt,st-se+.5,.3,xt+se-1.2),Z(gt,st+se-.6,.3,xt+se-.6),Z(pt,st-se+.6,.3,xt-3.6,Math.PI/2),Z(it,st+6.5,.3,xt-se+.8,0),Z(Vt,st-8.2,.3,xt+se-1.1,.2),Z(Vt,st-7.3,.3,xt+se-1.1,-.15);for(const[ht,Le]of[[st-se+.4,xt-se+.4],[st+se-.4,xt-se+.4],[st-se+.4,xt+se-.4],[st+se-.4,xt+se-.4]])Z(ot,ht,.3,Le);if((ut+Pt)%3===0){const ht=new yt;ht.position.set(st-se+.9,.3,xt+6.2);const Le=new I(new j(1.75,.12,4.2),z);Le.position.y=2.45,ht.add(Le);for(const an of[-1.85,1.85]){const Ti=new I(new j(.1,2.45,.1),z);Ti.position.set(.75,1.22,an),ht.add(Ti)}const _n=new I(new j(.08,2.2,3.9),new J({color:3886950,transparent:!0,opacity:.42,roughness:.1,metalness:.8}));_n.position.set(.75,1.2,0),ht.add(_n);const hi=new I(new j(.12,1.5,1.05),new J({color:16768678,emissive:new et(16758872),emissiveIntensity:1.15,roughness:.25}));hi.position.set(.72,1.25,-1.25),ht.add(hi),a.add(ht)}const Ne=12.8,ti=Math.floor(o()*3),ri=[];if(ti===0){const ht=Ne-.6,Le=ht-.6;ri.push({x:st-ht*.5-.3,z:xt-ht*.5-.3,w:Le,d:Le},{x:st+ht*.5+.3,z:xt-ht*.5-.3,w:Le,d:Le},{x:st-ht*.5-.3,z:xt+ht*.5+.3,w:Le,d:Le},{x:st+ht*.5+.3,z:xt+ht*.5+.3,w:Le,d:Le})}else ti===1?ri.push({x:st-5.8,z:xt,w:12.2,d:24.4},{x:st+6.8,z:xt-6.3,w:10.6,d:11.4},{x:st+6.8,z:xt+6.3,w:10.6,d:11.4}):ri.push({x:st,z:xt-6.6,w:24.4,d:11.4},{x:st,z:xt+6.6,w:24.4,d:11.4});for(const ht of ri){const Le=16+o()*26,_n=Math.floor(o()*K.length),hi=K[_n],an=V[Math.floor(o()*V.length)],Ti=3.8,Fn=new I(new j(ht.w,Ti,ht.d),[an,an,N,N,an,an]);Fn.position.set(ht.x,.3+Ti*.5,ht.z),Fn.castShadow=!0,Fn.receiveShadow=!0,a.add(Fn);const Qs=new I(new j(ht.w+.65,.42,ht.d+.65),P);Qs.position.set(ht.x,.3+Ti+.08,ht.z),a.add(Qs);const Rs=Le-Ti,E=new I(new j(ht.w-.12,Rs,ht.d-.12),[hi,hi,N,N,hi,hi]);if(E.position.set(ht.x,.3+Ti+Rs*.5,ht.z),E.castShadow=!0,E.receiveShadow=!0,a.add(E),Le>20){const Wt=new I(new j(ht.w+.45,.34,ht.d+.45),P);Wt.position.set(ht.x,.3+Ti+Rs*.52,ht.z),a.add(Wt)}const U=new I(new j(ht.w+.95,.68,ht.d+.95),P);U.position.set(ht.x,.3+Le+.1,ht.z),a.add(U);const X=new I(new j(ht.w+.5,.95,ht.d+.5),N);X.position.set(ht.x,.3+Le+.72,ht.z),a.add(X);let W=.3+Le+.7;if(Le>27){const Wt=ht.w*.66,Gt=ht.d*.66,Dt=4.2+o()*3.8,Yt=new I(new j(Wt,Dt,Gt),[hi,hi,N,N,hi,hi]);Yt.position.set(ht.x,W+Dt*.5,ht.z),Yt.castShadow=!0,a.add(Yt);const ae=new I(new j(Wt+.65,.52,Gt+.65),P);ae.position.set(ht.x,W+Dt,ht.z),a.add(ae),W+=Dt+.25}if(o()>.58)Te(ht.x+(o()-.5)*2.4,W,ht.z+(o()-.5)*2.4);else if(o()>.25){const Wt=Math.min(ht.w*.3,3.4),Gt=Math.min(ht.d*.3,3.4),Dt=1.6+o()*1.8,Yt=new I(new j(Wt,Dt,Gt),P);Yt.position.set(ht.x+(o()-.5)*(ht.w*.28),W+Dt*.5,ht.z+(o()-.5)*(ht.d*.28)),a.add(Yt)}if(Le>28&&o()>.35){const Wt=new I(new Et(.06,.14,6.2,6),z);Wt.position.set(ht.x,W+3.1,ht.z),a.add(Wt);const Gt=new I(bt,nt);Gt.position.set(ht.x,W+6.25,ht.z),a.add(Gt),i.push(Gt)}t.push({minX:ht.x-ht.w*.5,maxX:ht.x+ht.w*.5,minZ:ht.z-ht.d*.5,maxZ:ht.z+ht.d*.5,height:Le+.3});const k=Math.abs(ht.x-ht.w*.5-(st-Ne)),dt=Math.abs(ht.x+ht.w*.5-(st+Ne)),Tt=Math.abs(ht.z-ht.d*.5-(xt-Ne)),Lt=Math.abs(ht.z+ht.d*.5-(xt+Ne));let Rt=null;if(Lt<1?Rt="S":Tt<1?Rt="N":dt<1?Rt="E":k<1&&(Rt="W"),Rt){const Wt=rt[Math.floor(o()*rt.length)];let Gt=ht.x,Dt=ht.z,Yt=0,ae=0,Pe=0;if(Rt==="S"?(Dt=ht.z+ht.d*.5,Yt=0,Pe=1):Rt==="N"?(Dt=ht.z-ht.d*.5,Yt=Math.PI,Pe=-1):Rt==="E"?(Gt=ht.x+ht.w*.5,Yt=Math.PI/2,ae=1):(Gt=ht.x-ht.w*.5,Yt=-Math.PI/2,ae=-1),o()>.3){const _e=new I(new j(Math.min(ht.w,ht.d)*.52,.14,1.55),Wt);_e.position.set(Gt+ae*.65,3.25,Dt+Pe*.65),_e.rotation.y=Yt,_e.rotation.x=.28,a.add(_e)}if(o()>.58&&$t(Gt,Dt,Yt,Le),o()>.38){const _e=La[ft%La.length],le=Bt[ft%Bt.length];ft++;const Ut=new yt,Oe=4.4+o()*2.1,ge=new I(new j(5.6,1.84,.36),G),Ye=new I(new De(5.3,1.56),le);Ye.position.z=.19,Ut.add(ge,Ye),Ut.position.set(Gt+ae*.28,Oe,Dt+Pe*.28),Ut.rotation.y=Yt,a.add(Ut),_t.push({sign:Ye,outX:ae,outZ:Pe,distSq:Ut.position.x*Ut.position.x+Ut.position.z*Ut.position.z,colorHex:_e.color})}if(o()>.68){const _e=Kt[ft%Kt.length].clone();ft++;const le=new yt,Ut=new I(new j(.28,5.2,1.55),G),Oe=new I(new De(1.42,4.9),_e);Oe.position.x=.15,Oe.rotation.y=Math.PI/2;const ge=new I(new De(1.42,4.9),_e);ge.position.x=-.15,ge.rotation.y=-Math.PI/2;const Ye=new I(new j(.1,.1,1),z);Ye.position.set(0,1.6,-1.1);const ki=new I(new j(.1,.1,1),z);ki.position.set(0,-1.6,-1.1),le.add(Ut,Oe,ge,Ye,ki),le.position.set(Gt+ae*1.4,8.2+o()*3,Dt+Pe*1.4),le.rotation.y=Yt,a.add(le),n.length<3&&n.push({material:_e,baseIntensity:1.85,seed:o()*100})}}}}const ue=[{text:"BLUE MOON",color:"#4de3ff"},{text:"HOTEL NOIR",color:"#ff4fa3"},{text:"JAZZ LOUNGE",color:"#ffbe4a"},{text:"PAWN 24H",color:"#ff4d5a"}];_t.sort((ut,Pt)=>ut.distSq-Pt.distSq);for(let ut=0;ut<Math.min(4,_t.length);ut++){const Pt=_t[ut],st=ue[ut],xt=$o(st.text,st.color,!1),kt=new J({map:xt,emissive:new et(16777215),emissiveMap:xt,emissiveIntensity:1.9,roughness:.2});Pt.sign.material=kt;const ne=Pt.sign.getWorldPosition(new A),Qt=new bi(new et(st.color),12.5,19,1.9);Qt.position.set(ne.x+Pt.outX*1.6,ne.y-.6,ne.z+Pt.outZ*1.6),a.add(Qt)}const ct=(ut,Pt,st,xt=!1)=>{if(st.length===0)return;const kt=new qa(ut,Pt,st.length);kt.castShadow=xt,kt.receiveShadow=!0,st.forEach((ne,Qt)=>kt.setMatrixAt(Qt,ne)),kt.instanceMatrix.needsUpdate=!0,a.add(kt)};ct(new Et(.22,.26,.85,8),new J({color:6037793,roughness:.52,metalness:.48}),D,!0),ct(new Et(.32,.28,.92,10),new J({color:3884110,roughness:.46,metalness:.72}),gt,!0),ct(new Et(.14,.16,.9,8),z,ot),ct(new j(.55,1.05,.48),new J({color:2508899,roughness:.48,metalness:.35}),pt,!0),ct(new j(1.9,.52,.62),B,it,!0),ct(new j(.75,.72,.75),new J({color:6046252,roughness:.84,metalness:.05}),Vt,!0);const Nt=(ut,Pt,st)=>{const xt=new yt;xt.position.set(ut,.3,Pt),xt.rotation.y=st;const kt=new I(new Et(.1,.14,5.4,7),z);kt.position.y=2.7,xt.add(kt);const ne=new I(new j(.12,.12,2.8),z);ne.position.set(0,5.2,1.4),xt.add(ne);const Qt=new I(new j(.42,1.05,.38),z);Qt.position.set(0,4.9,2.65),xt.add(Qt);const re=[16723512,16758832,2678896],ye=Math.floor(o()*3);re.forEach((se,Ne)=>{const ti=Ne===ye,ri=new I(new gs(.11,10),new Ot({color:ti?se:1711652}));ri.position.set(.22,5.22-Ne*.32,2.65),ri.rotation.y=Math.PI/2,xt.add(ri)}),a.add(xt)};for(const ut of[-48,0,48])for(const Pt of[-48,0,48])Nt(ut+8.6,Pt+8.6,Math.PI*.5),Nt(ut-8.6,Pt-8.6,-Math.PI*.5);const qt=[1844534,3021346,2238256,1977382],Zt=[{x:-6.2,z:-20,heading:0},{x:6.2,z:-32,heading:Math.PI},{x:-28,z:-6.2,heading:Math.PI*.5},{x:22,z:6.2,heading:-Math.PI*.5},{x:6.2,z:68,heading:0},{x:-41.8,z:22,heading:Math.PI}],zt=new Et(.36,.36,.26,12),me=new J({color:1316636,roughness:.85}),ee=new Ot({color:12722736}),Ce=new Ot({color:14464108});for(let ut=0;ut<Zt.length;ut++){const Pt=Zt[ut],st=new yt,xt=new Ge({color:qt[ut%qt.length],roughness:.32,metalness:.45,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.35}),kt=new I(new j(1.9,.72,4.35),xt);kt.position.y=.68,kt.castShadow=!0,kt.receiveShadow=!0,st.add(kt);const ne=new I(new j(1.62,.58,2.1),xt);ne.position.set(0,1.3,-.18),ne.castShadow=!0,st.add(ne);for(const[Qt,re]of[[-.92,1.35],[.92,1.35],[-.92,-1.35],[.92,-1.35]]){const ye=new I(zt,me);ye.rotation.z=Math.PI/2,ye.position.set(Qt,.36,re),st.add(ye)}for(const Qt of[-.65,.65]){const re=new I(new j(.24,.1,.05),ee);re.position.set(Qt,.74,-2.18),st.add(re);const ye=new I(new gs(.11,8),Ce);ye.position.set(Qt,.74,2.19),st.add(ye)}st.position.set(Pt.x,0,Pt.z),st.rotation.y=Pt.heading,a.add(st)}s.push({x:3.4,z:10},{x:-4.2,z:-12},{x:18,z:2.5},{x:-20,z:-2.2},{x:3,z:36},{x:44.5,z:26},{x:-44.2,z:-18},{x:26,z:-44.5},{x:-16,z:45.2},{x:52,z:54});const O=18,vt=un*2+O*2,Y=new J({color:2501949,roughness:.72,metalness:.1});for(const[ut,Pt,st,xt]of[[0,-113,vt,O],[0,un+O*.5,vt,O],[-113,0,O,vt],[un+O*.5,0,O,vt]]){const kt=new I(new j(st,.35,xt),Y);kt.position.set(ut,.175,Pt),a.add(kt)}const tt=new J({color:1450035,roughness:.85,metalness:.15});for(let ut=0;ut<44;ut++){const Pt=ut%4,st=-118+ut*21%236,xt=16+o()*18,kt=14+o()*14,ne=28+o()*52;let Qt=0,re=0;Pt===0?(Qt=st,re=-(un+20+o()*10)):Pt===1?(Qt=st,re=un+20+o()*10):Pt===2?(Qt=-(un+20+o()*10),re=st):(Qt=un+20+o()*10,re=st);const ye=new I(new j(xt,ne,kt),tt);ye.position.set(Qt,ne*.5,re),a.add(ye)}const St=un-.2;t.push({minX:-140,maxX:140,minZ:-140,maxZ:-St,height:12,isBoundary:!0},{minX:-140,maxX:140,minZ:St,maxZ:140,height:12,isBoundary:!0},{minX:-140,maxX:-St,minZ:-140,maxZ:140,height:12,isBoundary:!0},{minX:St,maxX:140,minZ:-140,maxZ:140,height:12,isBoundary:!0});const te=[{x:-3.8,z:24,sx:-9.8,sz:24,heading:0},{x:3.8,z:-24,sx:9.8,sz:-24,heading:Math.PI},{x:24,z:-3.8,sx:24,sz:-9.8,heading:Math.PI*.5},{x:-24,z:3.8,sx:-24,sz:9.8,heading:-Math.PI*.5},{x:44.2,z:24,sx:38.2,sz:24,heading:0},{x:-44.2,z:-24,sx:-38.2,sz:-24,heading:Math.PI},{x:24,z:44.2,sx:24,sz:38.2,heading:Math.PI*.5},{x:-24,z:-44.2,sx:-24,sz:-38.2,heading:-Math.PI*.5},{x:51.8,z:-24,sx:57.8,sz:-24,heading:Math.PI},{x:-51.8,z:24,sx:-57.8,sz:24,heading:0},{x:72,z:-44.2,sx:72,sz:-38.2,heading:Math.PI*.5},{x:-72,z:44.2,sx:-72,sz:38.2,heading:-Math.PI*.5},{x:44.2,z:72,sx:38.2,sz:72,heading:0},{x:-44.2,z:-72,sx:-38.2,sz:-72,heading:Math.PI},{x:72,z:51.8,sx:72,sz:57.8,heading:Math.PI*.5},{x:-72,z:-51.8,sx:-72,sz:-57.8,heading:-Math.PI*.5}].map((ut,Pt)=>({x:ut.x,z:ut.z,heading:ut.heading,sidewalkX:ut.sx,sidewalkZ:ut.sz,label:Xc[Pt%Xc.length]}));return{group:a,reflector:r,aabbs:t,pickupSpots:te,streetlights:e,blinkingLights:i,flickeringNeons:n,manholePositions:s,boundsLimit:St}}class Sx{group=new yt;propsGroup=new yt;trafficGroup=new yt;pickupGroup=new yt;navChevron=new yt;navMat;props=[];traffic=[];pickups=[];maxActiveTraffic=24;gameState;audio;cameraRig;particles;hud;repairGeo=new tn(.45,0);repairMat=new J({color:3735436,emissive:new et(1497450),emissiveIntensity:1.8});ammoMat=new J({color:16765514,emissive:new et(16752410),emissiveIntensity:1.8});overMat=new J({color:3532543,emissive:new et(51455),emissiveIntensity:2});constructor(t,e,i,n,s){this.gameState=t,this.audio=e,this.cameraRig=i,this.particles=n,this.hud=s,this.group.add(this.propsGroup,this.trafficGroup,this.pickupGroup),this.navMat=new Ot({color:5104639,transparent:!0,opacity:.9});const o=new I(new j(.28,.14,.85),this.navMat),r=new I(new yn(.42,.72,4),this.navMat);r.rotation.x=Math.PI/2,r.position.z=.65,this.navChevron.add(o,r),this.navChevron.visible=!1,this.group.add(this.navChevron),this.populateBreakableProps(),this.populateTrafficCars()}populateBreakableProps(){const t=new yn(.28,.72,8),e=new J({color:16739106,emissive:new et(4856320),emissiveIntensity:.4,roughness:.45}),i=new Et(.32,.28,.88,8),n=new J({color:4871522,roughness:.42,metalness:.72}),s=new j(.76,.72,.76),o=new J({color:7556912,roughness:.8}),r=new j(.6,1.15,.36),l=new J({color:2282478,emissive:new et(959942),emissiveIntensity:1.2,roughness:.25}),c=(d,u,p)=>{const g=p==="cone"?t:p==="can"?i:p==="crate"?s:r,x=p==="cone"?e:p==="can"?n:p==="crate"?o:l,m=p==="cone"?.36:p==="can"?.44:p==="crate"?.36:.58,f=new I(g,x);f.position.set(d,m,u),f.castShadow=!0,this.propsGroup.add(f),this.props.push({mesh:f,homeX:d,homeY:m,homeZ:u,x:d,y:m,z:u,vx:0,vy:0,vz:0,rx:0,rz:0,smashed:!1,radius:.55,respawnTimer:0})},h=[[-6.8,12,"cone"],[-6.8,14,"cone"],[-6.8,16,"cone"],[6.8,12,"cone"],[6.8,14,"cone"],[7.4,17,"can"],[-7.4,-10,"can"],[-7.4,-12,"crate"],[7.4,-10,"sign"],[12,6.8,"cone"],[14,6.8,"cone"],[17,7.3,"crate"],[-12,-6.8,"cone"],[-14,-6.8,"can"],[-17,-7.3,"sign"],[7.4,32,"can"],[-7.4,34,"crate"],[7.4,36,"cone"],[34,7.2,"sign"],[36,7.2,"cone"],[-34,-7.2,"crate"],[40.6,14,"cone"],[40.6,16,"can"],[-40.6,-14,"cone"],[14,40.6,"can"],[16,40.6,"sign"],[-14,-40.6,"crate"],[55.2,16,"cone"],[55.2,18,"crate"],[-55.2,-16,"can"],[16,-40.6,"cone"],[18,-40.6,"sign"],[-16,40.6,"crate"],[6.8,-36,"cone"],[-6.8,-38,"can"],[7.2,-40,"crate"],[38,-7.2,"cone"],[40,-7.2,"can"],[-38,7.2,"sign"],[-40,7.2,"crate"],[54,-7.2,"cone"],[56,-7.2,"can"],[-54,7.2,"cone"],[-56,7.2,"crate"],[40.6,-16,"sign"],[-40.6,16,"can"],[7.2,56,"cone"],[-7.2,56,"crate"],[7.2,-56,"sign"],[-7.2,-56,"cone"]];for(const[d,u,p]of h)c(d,u,p)}populateTrafficCars(){const t=[9119285,2774128,3894866,7035710,4996974,8142630,1976635,10033947,1013358,3621201,11817737,1920728,7153881,12456508,4674921,13358561],e=new Et(.35,.35,.25,10),i=new J({color:1382172,roughness:.85}),n=new Ot({color:16773314}),s=new J({color:791588,roughness:.14,metalness:.82}),o=["sedan","coupe","suv","van","exotic"];[{axis:"Z",dir:1,lane:-3.6,pos:-58,speed:12.8,style:"coupe"},{axis:"Z",dir:1,lane:-3.6,pos:34,speed:12,style:"sedan"},{axis:"Z",dir:-1,lane:3.6,pos:66,speed:11.6,style:"suv"},{axis:"Z",dir:-1,lane:3.6,pos:-32,speed:12.4,style:"exotic"},{axis:"X",dir:1,lane:3.6,pos:-64,speed:12.2,style:"suv"},{axis:"X",dir:1,lane:3.6,pos:28,speed:11.5,style:"van"},{axis:"X",dir:-1,lane:-3.6,pos:68,speed:13,style:"coupe"},{axis:"X",dir:-1,lane:-3.6,pos:-34,speed:12.5,style:"sedan"},{axis:"Z",dir:1,lane:44.4,pos:-56,speed:12,style:"exotic"},{axis:"Z",dir:1,lane:44.4,pos:18,speed:11.2,style:"sedan"},{axis:"Z",dir:-1,lane:51.6,pos:54,speed:12.6,style:"coupe"},{axis:"Z",dir:-1,lane:-44.4,pos:50,speed:12.2,style:"van"},{axis:"Z",dir:-1,lane:-44.4,pos:-26,speed:11.8,style:"suv"},{axis:"Z",dir:1,lane:-51.6,pos:-42,speed:13.1,style:"coupe"},{axis:"X",dir:1,lane:-44.4,pos:-44,speed:11.6,style:"sedan"},{axis:"X",dir:1,lane:-44.4,pos:38,speed:12.8,style:"exotic"},{axis:"X",dir:-1,lane:-51.6,pos:62,speed:11.2,style:"suv"},{axis:"X",dir:-1,lane:44.4,pos:58,speed:12.5,style:"sedan"},{axis:"X",dir:-1,lane:44.4,pos:-18,speed:11.8,style:"van"},{axis:"X",dir:1,lane:51.6,pos:-60,speed:13.2,style:"coupe"},{axis:"Z",dir:1,lane:92.4,pos:-30,speed:13.5,style:"exotic"},{axis:"Z",dir:-1,lane:-92.4,pos:28,speed:12.4,style:"suv"},{axis:"X",dir:1,lane:92.4,pos:-28,speed:11.8,style:"van"},{axis:"X",dir:-1,lane:-92.4,pos:32,speed:13,style:"coupe"}].forEach((l,c)=>{const h=new yt,d=l.style??o[c%o.length],u=new Ge({color:t[c%t.length],roughness:d==="van"?.52:.28,metalness:d==="van"?.2:.52,clearcoat:d==="van"?.25:.9,clearcoatRoughness:.16}),p=new J({color:16720435,emissive:new et(16716836),emissiveIntensity:1.5,roughness:.2}),g=d==="coupe"||d==="exotic"?.56:d==="van"?1.48:d==="suv"?.82:.7,x=d==="van"?4.85:d==="suv"?4.45:d==="exotic"?4.4:4.18,m=d==="exotic"?2.02:d==="van"?2:1.9,f=d==="van"?1.02:d==="exotic"||d==="coupe"?.56:.68,y=new I(new j(m,g,x),u);if(y.position.y=f,y.castShadow=!0,h.add(y),d!=="van"){const b=m*.84,T=d==="suv"?.64:d==="exotic"||d==="coupe"?.42:.54,C=d==="suv"?2.85:d==="coupe"||d==="exotic"?1.72:2.05,w=d==="suv"?-.32:-.15,M=new I(new j(b,T,C),u);M.position.set(0,f+g*.5+T*.46,w),M.castShadow=!0,h.add(M);const P=new I(new j(b*.94,T*.72,.06),s);P.position.set(0,f+g*.5+T*.46,w+C*.5+.01),P.rotation.x=-.35,h.add(P)}else{const b=new I(new j(m*.88,.62,.06),s);b.position.set(0,1.32,x*.5+.01),h.add(b)}if(d==="exotic"){const b=new I(new j(m*.94,.06,.3),new J({color:1119e3,roughness:.4}));b.position.set(0,f+.48,-x*.46),h.add(b)}const _=x*.31;for(const[b,T]of[[-m*.48,_],[m*.48,_],[-m*.48,-_],[m*.48,-_]]){const C=new I(e,i);C.rotation.z=Math.PI/2,C.position.set(b,.35,T),h.add(C)}for(const b of[-m*.34,m*.34]){const T=new I(new gs(.13,8),n);T.position.set(b,f,x*.5+.02),h.add(T);const C=new I(new j(.32,.1,.05),p);C.position.set(b,f+.04,-x*.5-.02),h.add(C)}const S=l.axis==="Z"?l.lane:l.pos,R=l.axis==="X"?l.lane:l.pos;h.position.set(S,0,R),h.rotation.y=l.axis==="Z"?l.dir===1?0:Math.PI:l.dir===1?Math.PI/2:-Math.PI/2,this.trafficGroup.add(h),this.traffic.push({group:h,brakeMat:p,axis:l.axis,dir:l.dir,laneCoord:l.lane,pos:l.pos,baseSpeed:l.speed,speed:l.speed,x:S,z:R,vx:0,vy:0,vz:0,spinY:0,wrecked:!1,exploded:!1,nearMissCooldown:0,hornCooldown:0,respawnTimer:0})})}setMaxActiveTraffic(t){this.maxActiveTraffic=Math.max(0,Math.min(this.traffic.length,Math.round(t)));for(let e=0;e<this.traffic.length;e++){const i=this.traffic[e];e>=this.maxActiveTraffic?i.group.visible=!1:(!i.wrecked||i.respawnTimer>0)&&(i.group.visible=!0)}}reset(){for(const t of this.props)t.smashed=!1,t.respawnTimer=0,t.x=t.homeX,t.y=t.homeY,t.z=t.homeZ,t.vx=0,t.vy=0,t.vz=0,t.mesh.position.set(t.homeX,t.homeY,t.homeZ),t.mesh.rotation.set(0,0,0),t.mesh.visible=!0;for(let t=0;t<this.traffic.length;t++)this.resetTrafficCar(this.traffic[t]),this.traffic[t].group.visible=t<this.maxActiveTraffic;this.pickupGroup.clear(),this.pickups.length=0,this.navChevron.visible=!1}resetTrafficCar(t){t.wrecked=!1,t.exploded=!1,t.respawnTimer=0,t.speed=t.baseSpeed,t.pos=t.dir===1?-90:90,t.x=t.axis==="Z"?t.laneCoord:t.pos,t.z=t.axis==="X"?t.laneCoord:t.pos,t.vx=0,t.vy=0,t.vz=0,t.spinY=0,t.group.position.set(t.x,0,t.z),t.group.rotation.set(0,t.axis==="Z"?t.dir===1?0:Math.PI:t.dir===1?Math.PI/2:-Math.PI/2,0),t.group.visible=!0}spawnPickup(t,e,i){const n=i??(Math.random()<.35?"REPAIR":Math.random()<.65?"AMMO":"OVERDRIVE"),s=n==="REPAIR"?this.repairMat:n==="AMMO"?this.ammoMat:this.overMat,o=new I(this.repairGeo,s);o.position.set(t,.72,e),this.pickupGroup.add(o),this.pickups.push({mesh:o,kind:n,x:t,z:e,age:0,collected:!1})}hitPropByRay(t,e,i,n,s,o,r){for(const l of this.props){if(l.smashed)continue;const c=t-l.x,h=e-l.y,d=i-l.z,u=c*n+h*s+d*o,p=c*c+h*h+d*d-(l.radius+.35)*(l.radius+.35),g=u*u-p;if(g<0)continue;const x=-u-Math.sqrt(g);if(x>=0&&x<r)return this.launchProp(l,n*16,7.5,o*16),!0}return!1}launchProp(t,e,i,n){t.smashed=!0,t.respawnTimer=18,t.vx=e+(Math.random()-.5)*4,t.vy=i+Math.random()*4,t.vz=n+(Math.random()-.5)*4,t.rx=(Math.random()-.5)*14,t.rz=(Math.random()-.5)*14,this.particles.emitCollisionSparks(t.x,t.y,t.z,0,1),this.audio.playPropSmash();const s=this.gameState.combo;this.gameState.addComboScore("SMASH",100,"cyan"),s>=2&&this.audio.playComboUp(this.gameState.combo),Math.random()<.22&&this.spawnPickup(t.x,t.z)}updateNavChevron(t,e,i,n,s,o){if(this.navChevron.visible=o,!o)return;this.navMat.color.setHex(n);const r=e-t.x,l=i-t.z;if(Math.hypot(r,l)<6.5){this.navChevron.visible=!1;return}this.navChevron.position.set(t.x,3.55+Math.sin(s*4.5)*.28,t.z),this.navChevron.rotation.y=Math.atan2(r,l)}updateDriving(t,e,i,n){const s=e.root.position.x,o=e.root.position.z,r=e.getSpeedMs();this.updateProps(t,s,o,e.vx,e.vz,r>2.5);for(let l=0;l<this.traffic.length;l++){if(l>=this.maxActiveTraffic)continue;const c=this.traffic[l];if(c.nearMissCooldown>0&&(c.nearMissCooldown-=t),c.hornCooldown>0&&(c.hornCooldown-=t),c.wrecked){c.respawnTimer-=t,c.vy-=18*t,c.x+=c.vx*t,c.z+=c.vz*t,c.group.position.set(c.x,Math.max(0,c.group.position.y+c.vy*t),c.z),c.group.rotation.y+=c.spinY*t,c.vx*=Math.exp(-1.5*t),c.vz*=Math.exp(-1.5*t),c.respawnTimer<=0&&this.resetTrafficCar(c);continue}const h=s-c.x,d=o-c.z,u=Math.hypot(h,d),p=c.axis==="Z"?(o-c.z)*c.dir>0&&Math.abs(s-c.x)<3.2&&u<13:(s-c.x)*c.dir>0&&Math.abs(o-c.z)<3.2&&u<13;let g=!1;for(let m=0;m<this.traffic.length;m++){const f=this.traffic[m];if(f===c||f.wrecked||f.axis!==c.axis||f.dir!==c.dir||Math.abs(f.laneCoord-c.laneCoord)>2.2)continue;const y=(f.pos-c.pos)*c.dir;if(y>0&&y<11.5){g=!0;break}}if(p||g?(c.speed=Math.max(0,c.speed-22*t),c.brakeMat.emissiveIntensity=4.2,p&&c.hornCooldown<=0&&u<10&&(c.hornCooldown=2.8,this.audio.playCarHorn())):(c.speed=Math.min(c.baseSpeed,c.speed+10*t),c.brakeMat.emissiveIntensity=1.5),c.pos+=c.dir*c.speed*t,c.pos>96&&(c.pos=-96),c.pos<-96&&(c.pos=96),c.x=c.axis==="Z"?c.laneCoord:c.pos,c.z=c.axis==="X"?c.laneCoord:c.pos,c.group.position.set(c.x,0,c.z),u<2.95){c.wrecked=!0,c.respawnTimer=11;const m=u>.01?-h/u:1,f=u>.01?-d/u:0,y=i||r>24;c.vx=m*(y?28:14)+e.vx*.45,c.vz=f*(y?28:14)+e.vz*.45,c.vy=y?9.5:3.2,c.spinY=(Math.random()>.5?1:-1)*(y?9.5:4.5),this.cameraRig.addShake(y?.62:.35),this.particles.emitCollisionSparks((s+c.x)*.5,.8,(o+c.z)*.5,m,f),y?(c.exploded=!0,this.audio.playExplosion(),this.particles.emitPlasmaBurst(c.x,1,c.z,1,.55,.14,24),this.gameState.addComboScore("WRECKED",350,"crimson"),this.gameState.addCash(40),this.spawnPickup(c.x,c.z)):(this.audio.playCollision(r),this.gameState.addComboScore("SIDE-SWIPE",150,"gold"))}else u<5&&r>18&&c.nearMissCooldown<=0&&(c.nearMissCooldown=3.2,this.gameState.addComboScore("NEAR MISS",200,"cyan"),this.audio.playComboUp(this.gameState.combo))}this.updatePickups(t,s,o,3.2,l=>{l==="OVERDRIVE"?(e.boostCharge=1,this.hud.showToast("NITRO REFILLED!","info")):l==="REPAIR"&&(this.gameState.adjustRating(.4),this.hud.flashRating("boost"),this.hud.showToast("REPAIR +0.4 ★","gold")),n?.(l)})}updateOnFoot(t,e,i,n){this.updateProps(t,e,i,0,0,!1),this.updatePickups(t,e,i,2.2,n)}updateProps(t,e,i,n,s,o){for(const r of this.props){if(!r.smashed){o&&Math.hypot(e-r.x,i-r.z)<2.1&&this.launchProp(r,n*1.35,6.2,s*1.35);continue}if(r.respawnTimer-=t,r.respawnTimer<=0){r.smashed=!1,r.x=r.homeX,r.y=r.homeY,r.z=r.homeZ,r.mesh.position.set(r.x,r.y,r.z),r.mesh.rotation.set(0,0,0);continue}r.vy-=19*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.y<.25&&(r.y=.25,r.vy=-r.vy*.35,r.vx*=.72,r.vz*=.72,r.rx*=.72,r.rz*=.72),r.mesh.position.set(r.x,r.y,r.z),r.mesh.rotation.x+=r.rx*t,r.mesh.rotation.z+=r.rz*t}}updatePickups(t,e,i,n,s){for(const o of this.pickups)o.collected||(o.age+=t,o.mesh.position.y=.72+Math.sin(o.age*4.2)*.16,o.mesh.rotation.y+=t*2.6,Math.hypot(e-o.x,i-o.z)<n&&(o.collected=!0,o.mesh.visible=!1,this.audio.playPickupPowerup(),s(o.kind)))}}class wx{mesh;material;constructor(){const t=new ke(225,32,20);this.material=new Ie({uniforms:{uTime:{value:0},uMoonDir:{value:new A(.45,.56,-.35).normalize()},uAlienMix:{value:0},uLightning:{value:0},uSlopMix:{value:0}},vertexShader:`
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
      `,side:Qe,depthWrite:!1,fog:!1}),this.mesh=new I(t,this.material),this.mesh.frustumCulled=!1}setAlienAtmosphere(t,e){this.material.uniforms.uAlienMix.value=t,this.material.uniforms.uLightning.value=e}setSlopMix(t){this.material.uniforms.uSlopMix.value=t}update(t,e){this.material.uniforms.uTime.value=t,this.mesh.position.copy(e)}}function bx(a){const t=new zh;t.background=new et(725538);const e=new Ie({vertexShader:`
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
    `,side:Qe}),i=new I(new ke(20,16,12),e);t.add(i);const n=(r,l,c,h,d,u,p)=>{const g=new Ot({color:new et(u).multiplyScalar(p),side:he}),x=new I(new De(h,d),g);x.position.set(r,l,c),x.lookAt(0,0,0),t.add(x)};n(5,11,-4,9,9,10076159,1.85),n(-7,9,6,8,6,6063574,1.05),n(10,2.5,4,4.5,1.8,16758860,2.8),n(-10,2.5,-5,4.5,1.8,16755261,2.6),n(3,2.8,-11,5,1.6,16763506,2.3),n(-4,2.2,10,4.2,1.6,16752184,2.1),n(9,1.6,-7,3.8,1.3,4577023,2.1),n(-9,1.8,7,3.6,1.3,16731290,1.8),n(0,1.5,11,4,1,6475775,1.5);for(let r=0;r<8;r++){const l=r/8*Math.PI*2+.25;n(Math.cos(l)*12,4.5+r%2*1.8,Math.sin(l)*12,2.2,2.8,r%3===0?9224928:16763778,1.15)}const s=new Yr(a);s.compileEquirectangularShader();const o=s.fromScene(t,.045);return t.traverse(r=>{r instanceof I&&(r.geometry.dispose(),Array.isArray(r.material)?r.material.forEach(l=>l.dispose()):r.material.dispose())}),s.dispose(),o.texture}function Tx(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);i.addColorStop(0,"rgba(215, 228, 245, 0.55)"),i.addColorStop(.4,"rgba(182, 200, 224, 0.30)"),i.addColorStop(.75,"rgba(140, 160, 190, 0.08)"),i.addColorStop(1,"rgba(140, 160, 190, 0.0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const n=new Ze(t);return n.colorSpace=ve,n}class Ex{group=new yt;puffs=[];constructor(t){const e=Tx(),i=new Et(.62,.62,.03,14),n=new J({color:1974827,roughness:.45,metalness:.78}),s=new Ni(.56,.66,16),o=new J({color:3883602,roughness:.55,metalness:.65,side:he});for(const r of t){const l=new I(i,n);l.position.set(r.x,.025,r.z),this.group.add(l);const c=new I(s,o);c.rotation.x=-Math.PI/2,c.position.set(r.x,.036,r.z),this.group.add(c);const h=4;for(let d=0;d<h;d++){const u=new hl({map:e,color:13162734,transparent:!0,opacity:0,depthWrite:!1}),p=new Bh(u),g=3.2+Math.random()*1.6,x={sprite:p,mat:u,originX:r.x,originZ:r.z,age:d/h*g,maxAge:g,riseSpeed:.95+Math.random()*.45,driftX:.32+Math.random()*.25,driftZ:.14+(Math.random()-.5)*.2,baseScale:1.1+Math.random()*.45};this.group.add(p),this.puffs.push(x)}}}update(t){for(const e of this.puffs){e.age+=t,e.age>=e.maxAge&&(e.age-=e.maxAge);const i=e.age/e.maxAge;e.sprite.position.set(e.originX+e.driftX*e.age+Math.sin(i*5+e.originX)*.22,.18+e.riseSpeed*e.age,e.originZ+e.driftZ*e.age+Math.cos(i*4.2+e.originZ)*.18);const n=e.baseScale*(.75+i*2.4);e.sprite.scale.set(n,n,1);const s=Math.min(1,i/.14),o=1-Math.pow(i,1.25);e.mat.opacity=s*o*.48}}}class Ax{group=new yt;streakMaterial;splashMaterial;streakGeo;instGeo;maxDropCount;maxSplashCount;constructor(t=2800,e=190){this.maxDropCount=t,this.maxSplashCount=e;const i=new ze;this.streakGeo=i;const n=6,s=t*n,o=new Float32Array(s*3),r=new Float32Array(s*3),l=new Float32Array(s*2),c=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];for(let x=0;x<t;x++){const m=Math.random(),f=Math.random(),y=Math.random();for(let _=0;_<n;_++){const S=x*n+_;r[S*3]=m,r[S*3+1]=f,r[S*3+2]=y,l[S*2]=c[_][0],l[S*2+1]=c[_][1]}}i.setAttribute("position",new Ue(o,3)),i.setAttribute("aSeed",new Ue(r,3)),i.setAttribute("uv",new Ue(l,2)),this.streakMaterial=new Ie({uniforms:{uTime:{value:0},uCameraPos:{value:new A},uBoxSize:{value:new A(62,26,62)},uWind:{value:new A(.7,0,.32)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,side:he,blending:Me});const h=new I(i,this.streakMaterial);h.frustumCulled=!1,this.group.add(h);const d=new De(1,1);d.rotateX(-Math.PI/2);const u=new rp;this.instGeo=u,u.index=d.index,u.attributes.position=d.attributes.position,u.attributes.uv=d.attributes.uv;const p=new Float32Array(e*3);for(let x=0;x<e;x++)p[x*3]=Math.random(),p[x*3+1]=Math.random(),p[x*3+2]=Math.random();u.setAttribute("aSeed",new Xa(p,3)),u.instanceCount=e,this.splashMaterial=new Ie({uniforms:{uTime:{value:0},uCenter:{value:new A},uArea:{value:38}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Me});const g=new I(u,this.splashMaterial);g.frustumCulled=!1,this.group.add(g),d.dispose()}setDensity(t){const e=Math.max(0,Math.min(1,t));this.streakGeo.setDrawRange(0,Math.floor(this.maxDropCount*e)*6),this.instGeo.instanceCount=Math.floor(this.maxSplashCount*e),this.group.visible=e>.01}update(t,e){this.streakMaterial.uniforms.uTime.value=t,this.streakMaterial.uniforms.uCameraPos.value.copy(e),this.splashMaterial.uniforms.uTime.value=t,this.splashMaterial.uniforms.uCenter.value.copy(e)}}function Rx(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);i.addColorStop(0,"rgba(255, 255, 255, 0.95)"),i.addColorStop(.35,"rgba(215, 226, 245, 0.55)"),i.addColorStop(1,"rgba(215, 226, 245, 0.0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const n=new Ze(t);return n.colorSpace=ve,n}class Cx{points;maxParticles;slots=[];positions;colors;cursor=0;constructor(t=280){this.maxParticles=t,this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3);for(let n=0;n<t;n++)this.slots.push({active:!1,life:0,maxLife:1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,baseR:1,baseG:1,baseB:1,drag:1.5,gravity:0}),this.positions[n*3+1]=-999;const e=new ze;e.setAttribute("position",new Ue(this.positions,3)),e.setAttribute("color",new Ue(this.colors,3));const i=new fl({size:1.55,map:Rx(),vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,blending:Me,sizeAttenuation:!0});this.points=new Vh(e,i),this.points.frustumCulled=!1}emitDriftSmoke(t,e,i,n,s,o){const r=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,r.active=!0,r.life=0,r.maxLife=.45+Math.random()*.4,r.x=t+(Math.random()-.5)*.25,r.y=e+.1,r.z=i+(Math.random()-.5)*.25,r.vx=n*.25+(Math.random()-.5)*2.2,r.vy=.9+Math.random()*1.4,r.vz=s*.25+(Math.random()-.5)*2.2,r.drag=2.6,r.gravity=-.3;const l=.35+o*.35;r.baseR=l*.88,r.baseG=l*.94,r.baseB=l*1.15}emitCollisionSparks(t,e,i,n,s){for(let r=0;r<12;r++){const l=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.life=0,l.maxLife=.2+Math.random()*.25,l.x=t,l.y=e+.55,l.z=i,l.vx=n*(3+Math.random()*6)+(Math.random()-.5)*5,l.vy=2+Math.random()*5,l.vz=s*(3+Math.random()*6)+(Math.random()-.5)*5,l.drag=1.2,l.gravity=12,l.baseR=1,l.baseG=.72+Math.random()*.2,l.baseB=.28}}emitBloodBurst(t,e,i,n,s){for(let r=0;r<10;r++){const l=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.life=0,l.maxLife=.26+Math.random()*.22,l.x=t+(Math.random()-.5)*.16,l.y=e+(Math.random()-.5)*.18,l.z=i+(Math.random()-.5)*.16,l.vx=n*(2+Math.random()*4.5)+(Math.random()-.5)*3.8,l.vy=1.2+Math.random()*3.5,l.vz=s*(2+Math.random()*4.5)+(Math.random()-.5)*3.8,l.drag=2,l.gravity=9.5,l.baseR=.92+Math.random()*.08,l.baseG=.08+Math.random()*.06,l.baseB=.12}}emitPlasmaBurst(t,e,i,n,s,o,r=16){for(let l=0;l<r;l++){const c=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles;const h=Math.random()*Math.PI*2,d=2.5+Math.random()*9.5;c.active=!0,c.life=0,c.maxLife=.35+Math.random()*.45,c.x=t+(Math.random()-.5)*.35,c.y=e+(Math.random()-.5)*.35,c.z=i+(Math.random()-.5)*.35,c.vx=Math.cos(h)*d,c.vy=1.5+Math.random()*8.5,c.vz=Math.sin(h)*d,c.drag=1.4,c.gravity=5.5,c.baseR=n,c.baseG=s,c.baseB=o}}emitExhaustFlame(t,e,i,n,s){const o=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,o.active=!0,o.life=0,o.maxLife=.16+Math.random()*.12,o.x=t+(Math.random()-.5)*.18,o.y=e+(Math.random()-.5)*.12,o.z=i+(Math.random()-.5)*.18,o.vx=-n*.35+(Math.random()-.5)*1.4,o.vy=.25+Math.random()*.8,o.vz=-s*.35+(Math.random()-.5)*1.4,o.drag=3.5,o.gravity=-.8;const r=Math.random()>.45;o.baseR=r?.25:1,o.baseG=r?.92:.65,o.baseB=r?1:.18}emitShellSpark(t,e,i,n,s){const o=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,o.active=!0,o.life=0,o.maxLife=.22+Math.random()*.16,o.x=t,o.y=e,o.z=i,o.vx=n*(2.6+Math.random()*1.8)+(Math.random()-.5)*.8,o.vy=2+Math.random()*1.6,o.vz=s*(2.6+Math.random()*1.8)+(Math.random()-.5)*.8,o.drag=.8,o.gravity=13,o.baseR=1,o.baseG=.82,o.baseB=.24}update(t){const e=this.points.geometry.getAttribute("position"),i=this.points.geometry.getAttribute("color");for(let n=0;n<this.maxParticles;n++){const s=this.slots[n];if(!s.active)continue;if(s.life+=t,s.life>=s.maxLife){s.active=!1,this.positions[n*3+1]=-999,this.colors[n*3]=0,this.colors[n*3+1]=0,this.colors[n*3+2]=0;continue}const o=Math.exp(-s.drag*t);s.vx*=o,s.vz*=o,s.vy-=s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;const r=1-s.life/s.maxLife,l=n*3;this.positions[l]=s.x,this.positions[l+1]=s.y,this.positions[l+2]=s.z,this.colors[l]=s.baseR*r,this.colors[l+1]=s.baseG*r,this.colors[l+2]=s.baseB*r}e.needsUpdate=!0,i.needsUpdate=!0}clear(){for(let t=0;t<this.maxParticles;t++)this.slots[t].active=!1,this.positions[t*3+1]=-999,this.colors[t*3]=0,this.colors[t*3+1]=0,this.colors[t*3+2]=0;this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("color").needsUpdate=!0}}function qc(a,t){if(t===Id)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(t===Vr||t===wh){let e=a.getIndex();if(e===null){const o=[],r=a.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)o.push(l);a.setIndex(o),e=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}const i=e.count-2,n=[];if(t===Vr)for(let o=1;o<=i;o++)n.push(e.getX(0)),n.push(e.getX(o)),n.push(e.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(n.push(e.getX(o)),n.push(e.getX(o+1)),n.push(e.getX(o+2))):(n.push(e.getX(o+2)),n.push(e.getX(o+1)),n.push(e.getX(o)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=a.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),a}class Px extends bs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Fx(e)}),this.register(function(e){return new zx(e)}),this.register(function(e){return new Xx(e)}),this.register(function(e){return new qx(e)}),this.register(function(e){return new Yx(e)}),this.register(function(e){return new Ux(e)}),this.register(function(e){return new Bx(e)}),this.register(function(e){return new kx(e)}),this.register(function(e){return new Gx(e)}),this.register(function(e){return new Nx(e)}),this.register(function(e){return new Hx(e)}),this.register(function(e){return new Ox(e)}),this.register(function(e){return new Wx(e)}),this.register(function(e){return new Vx(e)}),this.register(function(e){return new Lx(e)}),this.register(function(e){return new Kx(e)}),this.register(function(e){return new Zx(e)})}load(t,e,i,n){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=qs.extractUrlBase(t);o=qs.resolveURL(c,this.path)}else o=qs.extractUrlBase(t);this.manager.itemStart(t);const r=function(c){n?n(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Yh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},r)}catch(h){r(h)}},i,r)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,n){let s;const o={},r={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===id){try{o[pe.KHR_BINARY_GLTF]=new $x(t)}catch(d){n&&n(d);return}s=JSON.parse(o[pe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new cv(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case pe.KHR_MATERIALS_UNLIT:o[d]=new Dx;break;case pe.KHR_DRACO_MESH_COMPRESSION:o[d]=new jx(s,this.dracoLoader);break;case pe.KHR_TEXTURE_TRANSFORM:o[d]=new Jx;break;case pe.KHR_MESH_QUANTIZATION:o[d]=new Qx;break;default:u.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(r),c.parse(i,n)}parseAsync(t,e){const i=this;return new Promise(function(n,s){i.parse(t,e,n,s)})}}function Ix(){let a={};return{get:function(t){return a[t]},add:function(t,e){a[t]=e},remove:function(t){delete a[t]},removeAll:function(){a={}}}}const pe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Lx{constructor(t){this.parser=t,this.name=pe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let i=0,n=e.length;i<n;i++){const s=e[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,i="light:"+t;let n=e.cache.get(i);if(n)return n;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new et(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],oi);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bi(h),c.distance=d;break;case"spot":c=new Kh(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),n=Promise.resolve(c),e.cache.add(i,n),n}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,i=this.parser,s=i.json.nodes[t],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return i._getNodeRef(e.cache,r,l)})}}class Dx{constructor(){this.name=pe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(t,e,i){const n=[];t.color=new et(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],oi),t.opacity=o[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(t,"map",s.baseColorTexture,ve))}return Promise.all(n)}}class Nx{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class Fx{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const r=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ht(r,r)}return Promise.all(s)}}class zx{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_DISPERSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Ox{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Ux{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SHEEN}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new et(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=n.extensions[this.name];if(o.sheenColorFactor!==void 0){const r=o.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],oi)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ve)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Bx{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class kx{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_VOLUME}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const r=o.attenuationColor||[1,1,1];return e.attenuationColor=new et().setRGB(r[0],r[1],r[2],oi),Promise.all(s)}}class Gx{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IOR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Hx{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SPECULAR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(e,"specularIntensityMap",o.specularTexture));const r=o.specularColorFactor||[1,1,1];return e.specularColor=new et().setRGB(r[0],r[1],r[2],oi),o.specularColorTexture!==void 0&&s.push(i.assignTexture(e,"specularColorMap",o.specularColorTexture,ve)),Promise.all(s)}}class Vx{constructor(t){this.parser=t,this.name=pe.EXT_MATERIALS_BUMP}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Wx{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ge}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Xx{constructor(t){this.parser=t,this.name=pe.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,i=e.json,n=i.textures[t];if(!n.extensions||!n.extensions[this.name])return null;const s=n.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class qx{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,s=n.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],r=n.images[o.source];let l=i.textureLoader;if(r.uri){const c=i.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,o.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Yx{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,s=n.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],r=n.images[o.source];let l=i.textureLoader;if(r.uri){const c=i.options.manager.getHandler(r.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,o.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Kx{constructor(t){this.name=pe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(r){const l=n.byteOffset||0,c=n.byteLength||0,h=n.count,d=n.byteStride,u=new Uint8Array(r,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,n.mode,n.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(p),h,d,u,n.mode,n.filter),p})})}else return null}}class Zx{constructor(t){this.name=pe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=e.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==Mi.TRIANGLES&&c.mode!==Mi.TRIANGLE_STRIP&&c.mode!==Mi.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=i.extensions[this.name].attributes,r=[],l={};for(const c in o)r.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return r.length<1?null:(r.push(this.parser.createNodeMesh(t)),Promise.all(r).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(const g of d){const x=new jt,m=new A,f=new sn,y=new A(1,1,1),_=new qa(g.geometry,g.material,u);for(let S=0;S<u;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,S),l.SCALE&&y.fromBufferAttribute(l.SCALE,S),_.setMatrixAt(S,x.compose(m,f,y));for(const S in l)if(S==="_COLOR_0"){const R=l[S];_.instanceColor=new Xa(R.array,R.itemSize,R.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&g.geometry.setAttribute(S,l[S]);de.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const id="glTF",Gs=12,Yc={JSON:1313821514,BIN:5130562};class $x{constructor(t){this.name=pe.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Gs),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==id)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-Gs,s=new DataView(t,Gs);let o=0;for(;o<n;){const r=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===Yc.JSON){const c=new Uint8Array(t,Gs+o,r);this.content=i.decode(c)}else if(l===Yc.BIN){const c=Gs+o;this.body=t.slice(c,c+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class jx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const i=this.json,n=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,r={},l={},c={};for(const h in o){const d=Zr[h]||h.toLowerCase();r[d]=o[h]}for(const h in t.attributes){const d=Zr[h]||h.toLowerCase();if(o[h]!==void 0){const u=i.accessors[t.attributes[h]],p=rs[u.componentType];c[d]=p.name,l[d]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){n.decodeDracoFile(h,function(p){for(const g in p.attributes){const x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}d(p)},r,c,oi,u)})})}}class Jx{constructor(){this.name=pe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Qx{constructor(){this.name=pe.KHR_MESH_QUANTIZATION}}class nd extends Js{constructor(t,e,i,n){super(t,e,i,n)}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n*3+n;for(let o=0;o!==n;o++)e[o]=i[s+o];return e}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=r*2,c=r*3,h=n-e,d=(i-e)/h,u=d*d,p=u*d,g=t*c,x=g-c,m=-2*p+3*u,f=p-u,y=1-m,_=f-u+d;for(let S=0;S!==r;S++){const R=o[x+S+r],b=o[x+S+l]*h,T=o[g+S+r],C=o[g+S]*h;s[S]=y*R+_*b+m*T+f*C}return s}}const tv=new sn;class ev extends nd{interpolate_(t,e,i,n){const s=super.interpolate_(t,e,i,n);return tv.fromArray(s).normalize().toArray(s),s}}const Mi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kc={9728:ai,9729:mi,9984:ph,9985:Fa,9986:Hs,9987:$i},Zc={33071:Zi,33648:Ha,10497:We},jo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iv={CUBICSPLINE:void 0,LINEAR:Zs,STEP:Ks},Jo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nv(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new J({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:en})),a.DefaultMaterial}function Cn(a,t,e){for(const i in e.extensions)a[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function Ki(a,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(a.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function sv(a,t,e){let i=!1,n=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const d=t[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(n=!0),d.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(a);const o=[],r=[],l=[];for(let c=0,h=t.length;c<h;c++){const d=t[c];if(i){const u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):a.attributes.position;o.push(u)}if(n){const u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):a.attributes.normal;r.push(u)}if(s){const u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):a.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return i&&(a.morphAttributes.position=h),n&&(a.morphAttributes.normal=d),s&&(a.morphAttributes.color=u),a.morphTargetsRelative=!0,a})}function av(a,t){if(a.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)a.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(a.morphTargetInfluences.length===e.length){a.morphTargetDictionary={};for(let i=0,n=e.length;i<n;i++)a.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ov(a){let t;const e=a.extensions&&a.extensions[pe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Qo(e.attributes):t=a.indices+":"+Qo(a.attributes)+":"+a.mode,a.targets!==void 0)for(let i=0,n=a.targets.length;i<n;i++)t+=":"+Qo(a.targets[i]);return t}function Qo(a){let t="";const e=Object.keys(a).sort();for(let i=0,n=e.length;i<n;i++)t+=e[i]+":"+a[e[i]]+";";return t}function $r(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rv(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const lv=new jt;class cv{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Ix,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,o=-1;if(typeof navigator<"u"){const r=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(r)===!0;const l=r.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=r.indexOf("Firefox")>-1,o=s?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&o<98?this.textureLoader=new ip(this.options.manager):this.textureLoader=new lp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const r={scene:o[0][n.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:n.asset,parser:i,userData:{}};return Cn(s,r,n),Ki(r,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(const l of r.scenes)l.updateMatrixWorld();t(r)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=e.length;n<s;n++){const o=e[n].joints;for(let r=0,l=o.length;r<l;r++)t[o[r]].isBone=!0}for(let n=0,s=t.length;n<s;n++){const o=t[n];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;const n=i.clone(),s=(o,r)=>{const l=this.associations.get(o);l!=null&&this.associations.set(r,l);for(const[c,h]of o.children.entries())s(h,r.children[c])};return s(i,n),n.name+="_instance_"+t.uses[e]++,n}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const n=t(e[i]);if(n)return n}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let n=0;n<e.length;n++){const s=t(e[n]);s&&i.push(s)}return i}getDependency(t,e){const i=t+":"+e;let n=this.cache.get(i);if(!n){switch(t){case"scene":n=this.loadScene(e);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":n=this.loadAccessor(e);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":n=this.loadBuffer(e);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":n=this.loadSkin(e);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":n=this.loadCamera(e);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!n)throw new Error("Unknown type: "+t);break}this.cache.add(i,n)}return n}getDependencies(t){let e=this.cache.get(t);if(!e){const i=this,n=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(n.map(function(s,o){return i.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[pe.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(s,o){i.load(qs.resolveURL(e.uri,n.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){const n=e.byteLength||0,s=e.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(t){const e=this,i=this.json,n=this.json.accessors[t];if(n.bufferView===void 0&&n.sparse===void 0){const o=jo[n.type],r=rs[n.componentType],l=n.normalized===!0,c=new r(n.count*o);return Promise.resolve(new Ue(c,o,l))}const s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(o){const r=o[0],l=jo[n.type],c=rs[n.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=n.byteOffset||0,p=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,g=n.normalized===!0;let x,m;if(p&&p!==d){const f=Math.floor(u/p),y="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+f+":"+n.count;let _=e.cache.get(y);_||(x=new c(r,f*p,n.count*p/h),_=new Oh(x,p/h),e.cache.add(y,_)),m=new js(_,l,u%p/h,g)}else r===null?x=new c(n.count*l):x=new c(r,u,n.count*l),m=new Ue(x,l,g);if(n.sparse!==void 0){const f=jo.SCALAR,y=rs[n.sparse.indices.componentType],_=n.sparse.indices.byteOffset||0,S=n.sparse.values.byteOffset||0,R=new y(o[1],_,n.sparse.count*f),b=new c(o[2],S,n.sparse.count*l);r!==null&&(m=new Ue(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=R.length;T<C;T++){const w=R[T];if(m.setX(w,b[T*l]),l>=2&&m.setY(w,b[T*l+1]),l>=3&&m.setZ(w,b[T*l+2]),l>=4&&m.setW(w,b[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,i=this.options,s=e.textures[t].source,o=e.images[s];let r=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(r=l)}return this.loadTextureImage(t,s,r)}loadTextureImage(t,e,i){const n=this,s=this.json,o=s.textures[t],r=s.images[e],l=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,i).then(function(h){h.flipY=!1,h.name=o.name||r.name||"",h.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(h.name=r.uri);const u=(s.samplers||{})[o.sampler]||{};return h.magFilter=Kc[u.magFilter]||mi,h.minFilter=Kc[u.minFilter]||$i,h.wrapS=Zc[u.wrapS]||We,h.wrapT=Zc[u.wrapT]||We,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ai&&h.minFilter!==mi,n.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const i=this,n=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const o=n.images[t],r=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:o.mimeType});return l=r.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,p){let g=u;e.isImageBitmapLoader===!0&&(g=function(x){const m=new Ve(x);m.needsUpdate=!0,u(m)}),e.load(qs.resolveURL(d,s.path),g,void 0,p)})}).then(function(d){return c===!0&&r.revokeObjectURL(l),Ki(d,o),d.userData.mimeType=o.mimeType||rv(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=h,h}assignTexture(t,e,i,n){const s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[pe.KHR_TEXTURE_TRANSFORM]){const r=i.extensions!==void 0?i.extensions[pe.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const l=s.associations.get(o);o=s.extensions[pe.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),s.associations.set(o,l)}}return n!==void 0&&(o.colorSpace=n),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let i=t.material;const n=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const r="PointsMaterial:"+i.uuid;let l=this.cache.get(r);l||(l=new fl,Di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(r,l)),i=l}else if(t.isLine){const r="LineBasicMaterial:"+i.uuid;let l=this.cache.get(r);l||(l=new Hh,Di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(r,l)),i=l}if(n||s||o){let r="ClonedMaterial:"+i.uuid+":";n&&(r+="derivative-tangents:"),s&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return J}loadMaterial(t){const e=this,i=this.json,n=this.extensions,s=i.materials[t];let o;const r={},l=s.extensions||{},c=[];if(l[pe.KHR_MATERIALS_UNLIT]){const d=n[pe.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(r,s,e))}else{const d=s.pbrMetallicRoughness||{};if(r.color=new et(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],oi),r.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(e.assignTexture(r,"map",d.baseColorTexture,ve)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),c.push(e.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,r)})))}s.doubleSided===!0&&(r.side=he);const h=s.alphaMode||Jo.OPAQUE;if(h===Jo.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,h===Jo.MASK&&(r.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ot&&(c.push(e.assignTexture(r,"normalMap",s.normalTexture)),r.normalScale=new Ht(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;r.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Ot&&(c.push(e.assignTexture(r,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ot){const d=s.emissiveFactor;r.emissive=new et().setRGB(d[0],d[1],d[2],oi)}return s.emissiveTexture!==void 0&&o!==Ot&&c.push(e.assignTexture(r,"emissiveMap",s.emissiveTexture,ve)),Promise.all(c).then(function(){const d=new o(r);return s.name&&(d.name=s.name),Ki(d,s),e.associations.set(d,{materials:t}),s.extensions&&Cn(n,d,s),d})}createUniqueName(t){const e=Re.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,i=this.extensions,n=this.primitiveCache;function s(r){return i[pe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,e).then(function(l){return $c(l,r,e)})}const o=[];for(let r=0,l=t.length;r<l;r++){const c=t[r],h=ov(c),d=n[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[pe.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=$c(new ze,c,e),n[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){const e=this,i=this.json,n=this.extensions,s=i.meshes[t],o=s.primitives,r=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?nv(this.cache):this.getDependency("material",o[l].material);r.push(h)}return r.push(e.loadGeometries(o)),Promise.all(r).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,g=h.length;p<g;p++){const x=h[p],m=o[p];let f;const y=c[p];if(m.mode===Mi.TRIANGLES||m.mode===Mi.TRIANGLE_STRIP||m.mode===Mi.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new Iu(x,y):new I(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Mi.TRIANGLE_STRIP?f.geometry=qc(f.geometry,wh):m.mode===Mi.TRIANGLE_FAN&&(f.geometry=qc(f.geometry,Vr));else if(m.mode===Mi.LINES)f=new zu(x,y);else if(m.mode===Mi.LINE_STRIP)f=new pl(x,y);else if(m.mode===Mi.LINE_LOOP)f=new Ou(x,y);else if(m.mode===Mi.POINTS)f=new Vh(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&av(f,s),f.name=e.createUniqueName(s.name||"mesh_"+t),Ki(f,s),m.extensions&&Cn(n,f,m),e.assignFinalMaterial(f),d.push(f)}for(let p=0,g=d.length;p<g;p++)e.associations.set(d[p],{meshes:t,primitives:p});if(d.length===1)return s.extensions&&Cn(n,d[0],s),d[0];const u=new yt;s.extensions&&Cn(n,u,s),e.associations.set(u,{meshes:t});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}loadCamera(t){let e;const i=this.json.cameras[t],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new Je(su.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(e=new to(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),Ki(e,i),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],i=[];for(let n=0,s=e.joints.length;n<s;n++)i.push(this._loadNodeShallow(e.joints[n]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const s=n.pop(),o=n,r=[],l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){r.push(d);const u=new jt;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new dl(r,l)})}loadAnimation(t){const e=this.json,i=this,n=e.animations[t],s=n.name?n.name:"animation_"+t,o=[],r=[],l=[],c=[],h=[];for(let d=0,u=n.channels.length;d<u;d++){const p=n.channels[d],g=n.samplers[p.sampler],x=p.target,m=x.node,f=n.parameters!==void 0?n.parameters[g.input]:g.input,y=n.parameters!==void 0?n.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),r.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],p=d[1],g=d[2],x=d[3],m=d[4],f=[];for(let y=0,_=u.length;y<_;y++){const S=u[y],R=p[y],b=g[y],T=x[y],C=m[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const w=i._createAnimationTracks(S,R,b,T,C);if(w)for(let M=0;M<w.length;M++)f.push(w[M])}return new Zu(s,void 0,f)})}createNodeMesh(t){const e=this.json,i=this,n=e.nodes[t];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){const o=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let l=0,c=n.weights.length;l<c;l++)r.morphTargetInfluences[l]=n.weights[l]}),o})}loadNode(t){const e=this.json,i=this,n=e.nodes[t],s=i._loadNodeShallow(t),o=[],r=n.children||[];for(let c=0,h=r.length;c<h;c++)o.push(i.getDependency("node",r[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,lv)});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);return h})}_loadNodeShallow(t){const e=this.json,i=this.extensions,n=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?n.createUniqueName(s.name):"",r=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&r.push(l),s.camera!==void 0&&r.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){r.push(c)}),this.nodeCache[t]=Promise.all(r).then(function(c){let h;if(s.isBone===!0?h=new kh:c.length>1?h=new yt:c.length===1?h=c[0]:h=new de,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=o),Ki(h,s),s.extensions&&Cn(i,h,s),s.matrix!==void 0){const d=new jt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return n.associations.has(h)||n.associations.set(h,{}),n.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,i=this.json.scenes[t],n=this,s=new yt;i.name&&(s.name=n.createUniqueName(i.name)),Ki(s,i),i.extensions&&Cn(e,s,i);const o=i.nodes||[],r=[];for(let l=0,c=o.length;l<c;l++)r.push(n.getDependency("node",o[l]));return Promise.all(r).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);const c=h=>{const d=new Map;for(const[u,p]of n.associations)(u instanceof Di||u instanceof Ve)&&d.set(u,p);return h.traverse(u=>{const p=n.associations.get(u);p!=null&&d.set(u,p)}),d};return n.associations=c(s),s})}_createAnimationTracks(t,e,i,n,s){const o=[],r=t.name?t.name:t.uuid,l=[];pn[s.path]===pn.weights?t.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(r);let c;switch(pn[s.path]){case pn.weights:c=xs;break;case pn.rotation:c=vs;break;case pn.position:case pn.scale:c=ys;break;default:switch(i.itemSize){case 1:c=xs;break;case 2:case 3:default:c=ys;break}break}const h=n.interpolation!==void 0?iv[n.interpolation]:Zs,d=this._getArrayFromAccessor(i);for(let u=0,p=l.length;u<p;u++){const g=new c(l[u]+"."+pn[s.path],e.array,d,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const i=$r(e.constructor),n=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)n[s]=e[s]*i;e=n}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const n=this instanceof vs?ev:nd;return new n(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function hv(a,t,e){const i=t.attributes,n=new gi;if(i.POSITION!==void 0){const r=e.json.accessors[i.POSITION],l=r.min,c=r.max;if(l!==void 0&&c!==void 0){if(n.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),r.normalized){const h=$r(rs[r.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const r=new A,l=new A;for(let c=0,h=s.length;c<h;c++){const d=s[c];if(d.POSITION!==void 0){const u=e.json.accessors[d.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){const x=$r(rs[u.componentType]);l.multiplyScalar(x)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(r)}a.boundingBox=n;const o=new Ui;n.getCenter(o.center),o.radius=n.min.distanceTo(n.max)/2,a.boundingSphere=o}function $c(a,t,e){const i=t.attributes,n=[];function s(o,r){return e.getDependency("accessor",o).then(function(l){a.setAttribute(r,l)})}for(const o in i){const r=Zr[o]||o.toLowerCase();r in a.attributes||n.push(s(i[o],r))}if(t.indices!==void 0&&!a.index){const o=e.getDependency("accessor",t.indices).then(function(r){a.setIndex(r)});n.push(o)}return xe.workingColorSpace!==oi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xe.workingColorSpace}" not supported.`),Ki(a,t),hv(a,t,e),Promise.all(n).then(function(){return t.targets!==void 0?sv(a,t.targets,e):a})}const fi=[{id:"taxi",name:"Yellow Cab",shortName:"YELLOW CAB",drivetrain:"RWD",tagline:"Rain-soaked classic · Five stars or die",accentHex:"#f5b942",stats:{speed:58,accel:56,drift:76},maxForward:35,boostMaxForward:47,accel:18,boostAccel:42,brakeForce:32,steerRate:2.35,highSpeedSteerDamp:.013,grip:8,driftGrip:2.3,driftAssist:5.5,bodyRollScale:1,enginePitchScale:.92,maxDisplayKmh:175,headlightX:.66,headlightY:.86,headlightZ:2.22,taillightX:.68,taillightY:.78,taillightZ:-2.18,exhaustX:.52,exhaustY:.34,exhaustZ:-2.35,rearWheelZ:-1.42,wheelHalfWidth:.95},{id:"audi_rs6",name:"Audi RS6 Avant",shortName:"AUDI RS6",drivetrain:"QUATTRO AWD",tagline:"Nardo Grey twin-turbo V8 wagon · Unstoppable grip",accentHex:"#c8d4e3",stats:{speed:82,accel:82,drift:84},maxForward:48,boostMaxForward:62,accel:26,boostAccel:54,brakeForce:40,steerRate:2.55,highSpeedSteerDamp:.011,grip:9.8,driftGrip:2.8,driftAssist:4.8,bodyRollScale:.68,enginePitchScale:1.05,maxDisplayKmh:230,headlightX:.74,headlightY:.68,headlightZ:2.32,taillightX:.72,taillightY:.82,taillightZ:-2.34,exhaustX:.58,exhaustY:.3,exhaustZ:-2.4,rearWheelZ:-1.46,wheelHalfWidth:.96},{id:"porsche_911",name:"Porsche 911 GT3",shortName:"PORSCHE 911",drivetrain:"RWD",tagline:"Guards Red flat-six scalpel · Razor cornering",accentHex:"#ff3b4f",stats:{speed:86,accel:88,drift:88},maxForward:50,boostMaxForward:64,accel:27,boostAccel:56,brakeForce:42,steerRate:2.68,highSpeedSteerDamp:.0105,grip:9.4,driftGrip:2.5,driftAssist:5.4,bodyRollScale:.58,enginePitchScale:1.24,maxDisplayKmh:240,headlightX:.72,headlightY:.66,headlightZ:2.18,taillightX:.7,taillightY:.74,taillightZ:-2.24,exhaustX:.22,exhaustY:.3,exhaustZ:-2.28,rearWheelZ:-1.36,wheelHalfWidth:.96},{id:"ferrari_488",name:"Ferrari 488 Pista",shortName:"FERRARI 488",drivetrain:"RWD",tagline:"Rosso Corsa mid-engine V8 · Pure drift theater",accentHex:"#ff2b2b",stats:{speed:91,accel:92,drift:96},maxForward:52,boostMaxForward:67,accel:29,boostAccel:60,brakeForce:43,steerRate:2.72,highSpeedSteerDamp:.0108,grip:8.8,driftGrip:2.2,driftAssist:6.2,bodyRollScale:.52,enginePitchScale:1.32,maxDisplayKmh:250,headlightX:.76,headlightY:.62,headlightZ:2.22,taillightX:.68,taillightY:.74,taillightZ:-2.24,exhaustX:.36,exhaustY:.34,exhaustZ:-2.3,rearWheelZ:-1.38,wheelHalfWidth:.98},{id:"bugatti_chiron",name:"Bugatti Chiron",shortName:"BUGATTI",drivetrain:"AWD",tagline:"French Racing Blue W16 · Brutal hypercar velocity",accentHex:"#2e90ff",stats:{speed:100,accel:99,drift:80},maxForward:58,boostMaxForward:75,accel:34,boostAccel:68,brakeForce:46,steerRate:2.48,highSpeedSteerDamp:.01,grip:9.6,driftGrip:2.7,driftAssist:5,bodyRollScale:.48,enginePitchScale:.86,maxDisplayKmh:280,headlightX:.74,headlightY:.62,headlightZ:2.24,taillightX:.72,taillightY:.72,taillightZ:-2.28,exhaustX:.26,exhaustY:.32,exhaustZ:-2.34,rearWheelZ:-1.42,wheelHalfWidth:1}];function tr(a){return fi.find(t=>t.id===a)??fi[0]}function Da(a,t,e,i,n){const s=new yt,o=new yt,r=new I(new Et(a,a,t,20),i);r.rotation.z=Math.PI/2,r.castShadow=!0,o.add(r);const l=new I(new Et(a*.72,a*.72,t+.02,16),new J({color:1448226,roughness:.4,metalness:.8}));l.rotation.z=Math.PI/2,o.add(l);const c=new j(t+.04,a*1.32,.055);for(let u=0;u<5;u++){const p=new I(c,n);p.rotation.x=u/5*Math.PI,o.add(p)}const h=new I(new Et(a*.19,a*.19,t+.055,12),n);h.rotation.z=Math.PI/2,o.add(h),s.add(o);const d=new I(new j(t*.7,a*.42,a*.34),new J({color:e,roughness:.28,metalness:.45}));return d.position.set(0,a*.08,-a*.42),s.add(d),{pivot:s,spin:o}}function no(a,t,e,i,n,s,o,r=13292512){const l=new J({color:1119e3,roughness:.86,metalness:.08}),c=new J({color:r,roughness:.2,metalness:.92}),h=Da(n,s,o,l,c);h.pivot.position.set(t,n,e),a.add(h.pivot);const d=Da(n,s,o,l,c);d.pivot.position.set(-t,n,e),a.add(d.pivot);const u=Da(n,s+.04,o,l,c);u.pivot.position.set(t,n,i),a.add(u.pivot);const p=Da(n,s+.04,o,l,c);return p.pivot.position.set(-t,n,i),a.add(p.pivot),{frontLeftPivot:h.pivot,frontRightPivot:d.pivot,wheelSpinMeshes:[h.spin,d.spin,u.spin,p.spin]}}function xn(a,t=.22,e=.55){return new Ge({color:a,roughness:t,metalness:e,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.25})}function Sl(a=1119001){return new J({color:a,roughness:.26,metalness:.65})}function so(){return new Ge({color:725536,roughness:.08,metalness:.85,clearcoat:1,clearcoatRoughness:.06})}function ao(){return new J({color:14870768,roughness:.15,metalness:.96})}function oo(){return new J({color:16777215,emissive:new et(15398399),emissiveIntensity:3.1,roughness:.1})}function ro(){return new J({color:16720435,emissive:new et(16717862),emissiveIntensity:2.3,roughness:.16})}function It(a,t,e,i,n,s,o,r,l=0,c=0,h=0){const d=new I(new j(t,e,i),r);return d.position.set(n,s,o),l&&(d.rotation.x=l),c&&(d.rotation.y=c),h&&(d.rotation.z=h),d.castShadow=!0,d.receiveShadow=!0,a.add(d),d}function dv(){const a=new yt,t=xn(8555414,.2,.42),e=Sl(856086),i=ao(),n=so(),s=oo(),o=ro();It(a,2.02,.18,4.62,0,.28,0,e),It(a,1.98,.08,.34,0,.22,2.24,e),It(a,1.92,.24,.3,0,.3,-2.26,e),It(a,1.98,.56,4.58,0,.62,0,t);for(const h of[-1,1])It(a,.16,.42,1.18,h*1.01,.56,1.44,t),It(a,.18,.44,1.24,h*1.02,.58,-1.46,t),It(a,.1,.1,1.85,h*1.03,.26,-.02,e);It(a,1.84,.16,1.62,0,.94,1.42,t,.06);for(const h of[-.42,.42])It(a,.06,.04,1.45,h,1.02,1.4,t,.06);It(a,1.68,.52,2.72,0,1.16,-.58,t),It(a,1.6,.08,2.66,0,1.42,-.62,t),It(a,1.56,.48,.08,0,1.15,.78,n,-.58),It(a,1.52,.4,.08,0,1.15,-1.96,n,.46);for(const h of[-1,1])It(a,.05,.34,2.26,h*.85,1.17,-.62,n),It(a,.07,.38,.09,h*.86,1.17,-.25,e),It(a,.07,.38,.11,h*.86,1.17,-1.18,e),It(a,.24,.11,.16,h*1.04,.98,.62,e),It(a,.045,.045,2.15,h*.66,1.48,-.78,i);It(a,1.54,.08,.36,0,1.43,-2.04,e,-.08),It(a,1.18,.46,.12,0,.52,2.28,e);for(const h of[-1,1])It(a,.36,.28,.12,h*.76,.45,2.26,e),It(a,.32,.035,.06,h*.76,.45,2.31,i);const r=new Mn(.058,.011,8,18);for(let h=0;h<4;h++){const d=new I(r,i);d.position.set((h-1.5)*.086,.58,2.355),a.add(d)}for(const h of[-1,1]){It(a,.42,.1,.08,h*.74,.72,2.28,e),It(a,.36,.038,.05,h*.74,.69,2.32,s);for(let d=0;d<3;d++)It(a,.06,.038,.05,h*(.62+d*.1),.74,2.32,s)}It(a,1.82,.065,.06,0,.82,-2.31,o);for(const h of[-1,1])It(a,.26,.12,.07,h*.72,.83,-2.31,o);const l=new Et(.11,.11,.22,14);for(const h of[-1,1]){const d=new I(l,i);d.rotation.x=Math.PI/2,d.scale.set(1.38,1,.82),d.position.set(h*.58,.29,-2.35),a.add(d);const u=new I(new Et(.088,.088,.24,12),e);u.rotation.x=Math.PI/2,u.scale.set(1.32,1,.78),u.position.set(h*.58,.29,-2.36),a.add(u)}const c=no(a,.96,1.44,-1.46,.39,.3,14228516,14015718);return{group:a,...c,brakeMat:o}}function uv(){const a=new yt,t=xn(14228516,.2,.48),e=Sl(1119001),i=so(),n=oo(),s=ro(),o=ao();It(a,1.98,.14,4.46,0,.24,0,e),It(a,1.94,.44,4.42,0,.52,-.02,t),It(a,1.72,.22,1.5,0,.7,1.38,t,.16);for(const l of[-1,1])It(a,.24,.42,1.15,l*.92,.58,1.36,t),It(a,.3,.48,1.36,l*.92,.62,-1.32,t);It(a,1.56,.46,1.88,0,1,-.18,t),It(a,1.48,.12,1.38,0,1.24,-.1,t),It(a,1.48,.38,.08,0,.98,.78,i,-.68),It(a,1.44,.1,1.18,0,.98,-1.24,i,.36);for(const l of[-1,1])It(a,.05,.3,1.48,l*.79,1.01,-.14,i),It(a,.22,.1,.14,l*.95,.88,.55,t);for(const l of[-.36,.36])It(a,.06,.42,.22,l,.96,-1.86,e,-.2);It(a,1.92,.06,.36,0,1.16,-2.02,e,-.12);for(const l of[-.96,.96])It(a,.04,.24,.42,l,1.14,-2.02,e);It(a,1.52,.22,.1,0,.34,2.18,e);for(const l of[-1,1]){const c=new I(new Et(.16,.18,.16,16),n);c.rotation.x=Math.PI/2-.36,c.position.set(l*.72,.72,2.02),a.add(c)}It(a,1.76,.065,.06,0,.74,-2.23,s);for(const l of[-.14,.14]){const c=new I(new Et(.065,.065,.18,12),o);c.rotation.x=Math.PI/2,c.position.set(l,.3,-2.26),a.add(c)}const r=no(a,.95,1.38,-1.36,.38,.3,16106496,2501430);return{group:a,...r,brakeMat:s}}function pv(){const a=new yt,t=xn(14685718,.18,.45),e=xn(16054009,.2,.2),i=xn(1057098,.22,.4),n=Sl(1053464),s=so(),o=oo(),r=ro(),l=ao();It(a,2.04,.12,4.5,0,.22,0,n),It(a,2,.38,4.44,0,.46,-.02,t),It(a,1.88,.18,1.48,0,.61,1.44,t,.14),It(a,.26,.015,4.42,0,.67,0,e),It(a,.1,.018,4.42,0,.67,0,i),It(a,1.56,.38,1.46,0,.9,.08,t),It(a,.26,.02,1.44,0,1.1,.08,e),It(a,1.5,.36,.08,0,.88,.88,s,-.82),It(a,.72,.14,1,0,.74,-1.24,xn(12062222,.3,.6)),It(a,1.18,.06,1.16,0,.84,-1.24,s,.1);for(const h of[-1,1])It(a,.2,.3,.88,h*.95,.62,-.92,n),It(a,.24,.12,.6,h*.94,.68,-.95,t),It(a,.05,.26,1.24,h*.79,.92,.1,s);It(a,1.92,.12,.24,0,.76,-2.18,t,-.18);for(const h of[-1,1]){It(a,.14,.06,.56,h*.78,.62,1.96,o,.2,h*-.12);const d=new I(new Et(.11,.11,.08,16),r);d.rotation.x=Math.PI/2,d.position.set(h*.68,.72,-2.23),a.add(d);const u=new I(new Et(.068,.068,.18,12),l);u.rotation.x=Math.PI/2,u.position.set(h*.36,.32,-2.28),a.add(u)}It(a,1.72,.18,.22,0,.26,-2.2,n);const c=no(a,.97,1.4,-1.38,.37,.3,15251761,13358561);return{group:a,...c,brakeMat:r}}function fv(){const a=new yt,t=xn(942808,.18,.65),e=xn(1250847,.18,.72),i=ao(),n=so(),s=oo(),o=ro();It(a,2.1,.14,4.58,0,.24,0,e),It(a,2.08,.44,2.38,0,.52,1.08,t),It(a,2.12,.48,2.3,0,.54,-1.16,e),It(a,1.62,.4,1.72,0,.92,.02,t),It(a,1.56,.36,.08,0,.91,.92,n,-.78),It(a,1.5,.1,1.15,0,.88,-1.12,e,.24);for(const c of[-1,1]){const h=new I(new Mn(.46,.036,8,20,Math.PI*1.12),i);h.rotation.y=Math.PI/2,h.rotation.z=-Math.PI*.56,h.position.set(c*1.06,.68,-.05),a.add(h),It(a,.05,.28,1.32,c*.83,.93,.02,n)}const r=new I(new Mn(.28,.04,8,20,Math.PI*1.35),i);r.rotation.z=Math.PI*.82,r.position.set(0,.42,2.28),a.add(r),It(a,.52,.4,.06,0,.41,2.24,e);for(const c of[-1,1])for(let h=0;h<4;h++)It(a,.055,.055,.06,c*(.58+h*.085),.64,2.25,s);It(a,1.94,.045,.06,0,.72,-2.31,o);for(const c of[-.52,.52])It(a,.06,.24,.2,c,.88,-2.02,e);It(a,1.88,.055,.36,0,1.02,-2.08,e,-.1);for(const c of[-.26,-.09,.09,.26]){const h=new I(new Et(.052,.052,.16,10),i);h.rotation.x=Math.PI/2,h.position.set(c,.32,-2.34),a.add(h)}const l=no(a,1,1.42,-1.42,.39,.32,3051775,14870768);return{group:a,...l,brakeMat:o}}function sd(a){switch(a){case"audi_rs6":return dv();case"porsche_911":return uv();case"ferrari_488":return pv();case"bugatti_chiron":return fv()}}const jc="./models/taxi.glb",mv=4.65,gv=2.25,xv=0;function vv(){const a=document.createElement("canvas");a.width=256,a.height=32;const t=a.getContext("2d"),e=16;for(let n=0;n<a.width;n+=e)for(let s=0;s<a.height;s+=e){const o=(n/e+s/e)%2===0;t.fillStyle=o?"#111216":"#f2c144",t.fillRect(n,s,e,e)}const i=new Ze(a);return i.colorSpace=ve,i.wrapS=We,i.wrapT=We,i}function yv(){const a=document.createElement("canvas");a.width=256,a.height=96;const t=a.getContext("2d");t.fillStyle="#ffcb57",t.fillRect(0,0,a.width,a.height),t.strokeStyle="#18181b",t.lineWidth=8,t.strokeRect(4,4,a.width-8,a.height-8),t.fillStyle="#141418",t.font='bold 60px "Consolas", "Arial", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI",a.width/2,a.height/2+2);const e=new Ze(a);return e.colorSpace=ve,e}class Mv{root=new yt;bodyPivot=new yt;proceduralBodyGroup=new yt;proceduralWheelsGroup=new yt;glbWrapper=new yt;frontLeftPivot=new yt;frontRightPivot=new yt;wheelSpinMeshes=[];roofSignMat;roofBeaconLight;brakeLightMat;tailGlowLight;headlightCones=[];headSpotLights=[];rearBrakeLenses=[];rearBrakeHalos=[];heading=0;vx=0;vz=0;forwardSpeed=0;lateralSpeed=0;driftIntensity=0;boostCharge=.55;isBoosting=!1;vehicleId="taxi";gear=1;rpm=.2;steerSensitivity=1;raceSpeedScale=1;customCarVisuals=new Map;glbLoaded=!1;prevGear=1;boostTimer=0;driftAccum=0;wasHandbraking=!1;exhaustFlames=[];steerVisual=0;rollVisual=0;pitchVisual=0;idleTime=0;occupied=!1;wheelRadius=.42;rearLeftLocal=new A(.95,.08,-1.42);rearRightLocal=new A(-.95,.08,-1.42);rearLeftWorld=new A;rearRightWorld=new A;constructor(){this.root.add(this.bodyPivot),this.bodyPivot.add(this.proceduralBodyGroup),this.bodyPivot.add(this.glbWrapper),this.root.add(this.proceduralWheelsGroup);const t=new J({color:15906077,emissive:new et(3810816),emissiveIntensity:.35,roughness:.34,metalness:.38}),e=new J({color:12748046,emissive:new et(2627584),emissiveIntensity:.25,roughness:.42,metalness:.34}),i=new J({color:13358561,roughness:.2,metalness:.88}),n=new J({color:988970,roughness:.12,metalness:.82}),s=new J({color:1382172,roughness:.88,metalness:.06}),o=new J({color:14210508,roughness:.65,metalness:.05}),r=new J({color:1184794,roughness:.75,metalness:.3}),l=new I(new j(1.92,.32,4.45),r);l.position.set(0,.42,0),l.castShadow=!0,l.receiveShadow=!0,this.proceduralBodyGroup.add(l);const c=new I(new j(1.88,.56,4.32),t);c.position.set(0,.82,0),c.castShadow=!0,c.receiveShadow=!0,this.proceduralBodyGroup.add(c);const h=new I(new j(1.42,.34,1.52),t);h.position.set(0,1.18,1.24),h.rotation.x=.05,h.castShadow=!0,this.proceduralBodyGroup.add(h);const d=new I(new j(1.62,.28,1.05),t);d.position.set(0,1.13,-1.55),d.rotation.x=-.1,d.castShadow=!0,this.proceduralBodyGroup.add(d);const u=new I(new j(1.68,.68,2.02),t);u.position.set(0,1.44,-.12),u.castShadow=!0,u.receiveShadow=!0,this.proceduralBodyGroup.add(u);const p=new I(new j(1.56,.14,1.88),e);p.position.set(0,1.82,-.12),p.castShadow=!0,this.proceduralBodyGroup.add(p);const g=new I(new j(1.52,.46,.08),n);g.position.set(0,1.46,.88),g.rotation.x=-.18,this.proceduralBodyGroup.add(g);const x=new I(new j(1.46,.42,.08),n);x.position.set(0,1.46,-1.12),x.rotation.x=.22,this.proceduralBodyGroup.add(x);const m=new j(.06,.42,1.56),f=new I(m,n);f.position.set(.84,1.47,-.12),this.proceduralBodyGroup.add(f);const y=new I(m,n);y.position.set(-.84,1.47,-.12),this.proceduralBodyGroup.add(y);const _=vv(),S=new J({map:_,roughness:.45,metalness:.15}),R=new j(.03,.18,2.35),b=new I(R,S);b.position.set(.955,.88,-.05),this.proceduralBodyGroup.add(b);const T=new I(R,S);T.position.set(-.955,.88,-.05),this.proceduralBodyGroup.add(T);const C=new j(.38,.42,1.15),w=[[.92,1.38],[-.92,1.38],[.92,-1.42],[-.92,-1.42]];for(const[ot,pt]of w){const it=new I(C,e);it.position.set(ot,.62,pt),it.castShadow=!0,this.proceduralBodyGroup.add(it)}const M=new j(.24,.08,1.68),P=new I(M,r);P.position.set(.98,.34,-.02),this.proceduralBodyGroup.add(P);const N=new I(M,r);N.position.set(-.98,.34,-.02),this.proceduralBodyGroup.add(N);const z=new I(new j(.98,.56,.12),i);z.position.set(0,.88,2.15),this.proceduralBodyGroup.add(z);const B=new I(new j(2.14,.18,.24),i);B.position.set(0,.48,2.28),this.proceduralBodyGroup.add(B);const G=new I(new j(2.12,.18,.24),i);G.position.set(0,.48,-2.28),this.proceduralBodyGroup.add(G);const H=yv();this.roofSignMat=new J({map:H,emissive:new et(16758835),emissiveMap:H,emissiveIntensity:2,roughness:.25});const K=new I(new j(.76,.08,.34),r);K.position.set(0,1.91,.2),this.proceduralBodyGroup.add(K);const V=new I(new j(.68,.24,.26),this.roofSignMat);V.position.set(0,2.06,.2),this.proceduralBodyGroup.add(V),this.roofBeaconLight=new bi(16760388,.72,2.1,2),this.roofBeaconLight.position.set(0,2.22,.2),this.bodyPivot.add(this.roofBeaconLight);const rt=new J({color:16775393,emissive:new et(16772016),emissiveIntensity:3.1,roughness:.1}),mt=new Et(.18,.18,.22,10),At=new gs(.15,10),Xt=new yn(2.15,13.5,20,1,!0),Jt=new Ie({uniforms:{uColor:{value:new et(16772290)},uOpacity:{value:.17}},vertexShader:`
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
      `,transparent:!0,blending:Me,depthWrite:!1,side:he});for(const ot of[-1,1]){const pt=ot*.66,it=new I(mt,i);it.rotation.x=Math.PI/2,it.position.set(pt,.86,2.1),this.proceduralBodyGroup.add(it);const Vt=new I(At,rt);Vt.position.set(pt,.86,2.22),this.bodyPivot.add(Vt);const Mt=new Kh(16773324,30,56,.52,.86,1.55);Mt.position.set(pt,.92,2.18),Mt.castShadow=!1;const L=new de;L.position.set(pt*.65,-.35,19),this.bodyPivot.add(L),Mt.target=L,this.bodyPivot.add(Mt);const v=new I(Xt,Jt);v.rotation.x=-Math.PI/2+.05,v.position.set(pt,.56,8.95),this.bodyPivot.add(v),this.headlightCones.push(v),this.headSpotLights.push({light:Mt,target:L,lens:Vt,cone:v,side:ot})}this.brakeLightMat=new J({color:16722742,emissive:new et(16717862),emissiveIntensity:1.65,roughness:.16});const q=document.createElement("canvas");q.width=64,q.height=64;const at=q.getContext("2d"),lt=at.createRadialGradient(32,32,2,32,32,32);lt.addColorStop(0,"rgba(255, 70, 80, 0.95)"),lt.addColorStop(.35,"rgba(255, 24, 38, 0.45)"),lt.addColorStop(1,"rgba(255, 16, 28, 0)"),at.fillStyle=lt,at.fillRect(0,0,64,64);const nt=new Ze(q);nt.colorSpace=ve;const bt=new j(.26,.085,.04);for(const ot of[-1,1]){const pt=new I(bt,this.brakeLightMat);pt.position.set(ot*.68,.78,-2.18),this.bodyPivot.add(pt),this.rearBrakeLenses.push({mesh:pt,side:ot});const it=new Bh(new hl({map:nt,transparent:!0,opacity:.55,blending:Me,depthWrite:!1}));it.position.set(ot*.68,.78,-2.23),it.scale.set(.68,.42,1),this.bodyPivot.add(it),this.rearBrakeHalos.push({sprite:it,side:ot})}this.tailGlowLight=new bi(16720434,1.35,6.8,2),this.tailGlowLight.position.set(0,.36,-3.15),this.bodyPivot.add(this.tailGlowLight);const Bt=new yn(.18,1.35,10,1,!0),Kt=new Ot({color:3532543,transparent:!0,opacity:.9,blending:Me,depthWrite:!1,side:he});for(const ot of[-.52,.52]){const pt=new I(Bt,Kt);pt.rotation.x=Math.PI/2,pt.position.set(ot,.34,-2.85),pt.visible=!1,this.bodyPivot.add(pt),this.exhaustFlames.push(pt)}const fe=()=>{const ot=new yt,pt=new I(new Et(this.wheelRadius,this.wheelRadius,.28,16),s);pt.rotation.z=Math.PI/2,pt.castShadow=!0,ot.add(pt);const it=new I(new Et(.3,.3,.29,14),o);it.rotation.z=Math.PI/2,ot.add(it);const Vt=new I(new Et(.16,.16,.31,10),i);return Vt.rotation.z=Math.PI/2,ot.add(Vt),ot},$t=fe();this.frontLeftPivot.position.set(.95,this.wheelRadius,1.38),this.frontLeftPivot.add($t),this.proceduralWheelsGroup.add(this.frontLeftPivot),this.wheelSpinMeshes.push($t);const Te=fe();this.frontRightPivot.position.set(-.95,this.wheelRadius,1.38),this.frontRightPivot.add(Te),this.proceduralWheelsGroup.add(this.frontRightPivot),this.wheelSpinMeshes.push(Te);const D=fe();D.position.set(.95,this.wheelRadius,-1.42),this.proceduralWheelsGroup.add(D),this.wheelSpinMeshes.push(D);const gt=fe();gt.position.set(-.95,this.wheelRadius,-1.42),this.proceduralWheelsGroup.add(gt),this.wheelSpinMeshes.push(gt),this.loadTaxiModel(jc)}loadTaxiModel(t){new Px().load(t,i=>{const n=i.scene,o=new gi().setFromObject(n).getSize(new A);o.x>o.z&&(n.rotation.y+=Math.PI/2),n.rotation.y+=xv,n.updateMatrixWorld(!0);const l=new gi().setFromObject(n).getSize(new A),c=mv/Math.max(.001,l.z),h=gv/Math.max(.001,l.x),d=Math.min(c,h);n.scale.setScalar(d),n.updateMatrixWorld(!0);const u=new gi().setFromObject(n),p=u.getCenter(new A);n.position.set(-p.x,-u.min.y,-p.z),n.updateMatrixWorld(!0);const g=new et(2037510),x=new et(1,.85,.48);n.traverse(M=>{if(!(M instanceof I))return;M.castShadow=!0,M.receiveShadow=!0;const P=N=>{if(N instanceof J){const z=N.emissive.r+N.emissive.g+N.emissive.b>.01||!!N.emissiveMap,B=N.color.clone();B.r>.45&&B.g>.35&&B.multiply(x);const G=new Ge({color:B,map:N.map,normalMap:N.normalMap,roughnessMap:N.roughnessMap,metalnessMap:N.metalnessMap,emissive:z?N.emissive.clone():g.clone(),emissiveMap:N.emissiveMap,emissiveIntensity:z?N.emissiveIntensity:.03,roughness:Math.min(N.roughness,.52),metalness:Math.min(N.metalness,.38),clearcoat:.62,clearcoatRoughness:.28,envMapIntensity:.58,transparent:N.transparent,opacity:N.opacity});return N.dispose(),G}return N};Array.isArray(M.material)?M.material=M.material.map(P):M.material&&(M.material=P(M.material))}),this.glbWrapper.clear(),this.glbWrapper.add(n),this.glbWrapper.updateMatrixWorld(!0);const m=new gi().setFromObject(n),f=m.getSize(new A),y=m.min,_=m.max,S=f.x*.34,R=f.y*.42,b=_.z-.05;for(const M of this.headSpotLights){const P=M.side*S;M.lens.position.set(P,R,b+.02),M.lens.scale.setScalar(.85),M.light.position.set(P,R+.04,b),M.target.position.set(P*.65,-.35,b+17),M.cone.position.set(P,R-.28,b+6.75)}const T=f.x*.34,C=f.y*.4,w=y.z-.02;for(const M of this.rearBrakeLenses)M.mesh.position.set(M.side*T,C,w),M.mesh.scale.set(1.05,.95,.9);for(const M of this.rearBrakeHalos)M.sprite.position.set(M.side*T,C,w-.07);this.tailGlowLight.position.set(0,f.y*.22,y.z-.82),this.roofBeaconLight.position.set(0,_.y+.22,f.z*.04),this.rearLeftLocal.set(f.x*.44,.08,y.z+f.z*.22),this.rearRightLocal.set(-f.x*.44,.08,y.z+f.z*.22),this.glbLoaded=!0,this.vehicleId==="taxi"?(this.proceduralBodyGroup.visible=!1,this.proceduralWheelsGroup.visible=!1,this.glbWrapper.visible=!0):this.glbWrapper.visible=!1},void 0,i=>{console.warn(`Could not load ${jc}, keeping procedural taxi fallback.`,i)})}setOccupied(t){this.occupied=t,this.roofSignMat.emissiveIntensity=t?.22:2.1,this.roofBeaconLight.intensity=t||this.vehicleId!=="taxi"?0:.72}getVehicleSpec(){return tr(this.vehicleId)}setVehicle(t){this.vehicleId=t;const e=tr(t),i=t==="taxi";if(i){this.glbWrapper.visible=this.glbLoaded,this.proceduralBodyGroup.visible=!this.glbLoaded,this.proceduralWheelsGroup.visible=!this.glbLoaded,this.roofBeaconLight.intensity=this.occupied?0:.72;for(const[,n]of this.customCarVisuals)n.group.visible=!1}else{if(this.glbWrapper.visible=!1,this.proceduralBodyGroup.visible=!1,this.proceduralWheelsGroup.visible=!1,this.roofBeaconLight.intensity=0,!this.customCarVisuals.has(t)){const n=sd(t);this.customCarVisuals.set(t,n),this.bodyPivot.add(n.group)}for(const[n,s]of this.customCarVisuals)s.group.visible=n===t}for(const n of this.headSpotLights)n.lens.visible=i,n.lens.position.set(n.side*e.headlightX,e.headlightY,e.headlightZ),n.light.position.set(n.side*e.headlightX,e.headlightY+.06,e.headlightZ),n.cone.position.set(n.side*e.headlightX,e.headlightY-.3,e.headlightZ+6.7);for(const n of this.rearBrakeLenses)n.mesh.visible=i,n.mesh.position.set(n.side*e.taillightX,e.taillightY,e.taillightZ);for(const n of this.rearBrakeHalos)n.sprite.position.set(n.side*e.taillightX,e.taillightY,e.taillightZ-.06);this.tailGlowLight.position.set(0,e.taillightY-.32,e.taillightZ-.9);for(let n=0;n<this.exhaustFlames.length;n++){const s=n===0?-1:1;this.exhaustFlames[n].position.set(s*e.exhaustX,e.exhaustY,e.exhaustZ-.55)}return this.rearLeftLocal.set(e.wheelHalfWidth,.08,e.rearWheelZ),this.rearRightLocal.set(-e.wheelHalfWidth,.08,e.rearWheelZ),e}cycleVehicle(){const t=fi.findIndex(i=>i.id===this.vehicleId),e=fi[(t+1)%fi.length];return this.setVehicle(e.id)}isOccupied(){return this.occupied}reset(t=0,e=0,i=0){this.root.position.set(t,0,e),this.heading=i,this.root.rotation.y=i,this.vx=0,this.vz=0,this.forwardSpeed=0,this.lateralSpeed=0,this.driftIntensity=0,this.boostCharge=.55,this.isBoosting=!1,this.boostTimer=0,this.driftAccum=0,this.wasHandbraking=!1,this.gear=1,this.prevGear=1,this.rpm=.2;for(const n of this.exhaustFlames)n.visible=!1;this.steerVisual=0,this.rollVisual=0,this.pitchVisual=0,this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.y=0,this.setOccupied(!1)}getSpeedMs(){return Math.hypot(this.vx,this.vz)}getSpeedKmh(){return this.getSpeedMs()*3.6}triggerExternalBoost(t){this.boostTimer=Math.max(this.boostTimer,t),this.isBoosting=!0,this.boostCharge=Math.min(1,this.boostCharge+.28)}update(t,e,i){this.idleTime+=t;const n=tr(this.vehicleId),s=Math.sin(this.heading),o=Math.cos(this.heading);let r=this.vx*s+this.vz*o,l=this.vx*o-this.vz*s;const c=Math.hypot(this.vx,this.vz);let h=!1,d=0;e.handbrake&&Math.abs(r)>6.5&&(this.driftAccum+=t,this.boostCharge=Math.min(1,this.boostCharge+t*.46)),!e.handbrake&&this.wasHandbraking&&(this.driftAccum>.35&&(d=Math.min(450,Math.round(this.driftAccum*190)),e.throttle>0&&this.boostCharge>=.22&&(this.boostTimer=Math.max(this.boostTimer,.7),this.boostCharge=Math.max(0,this.boostCharge-.22),h=!0)),this.driftAccum=0),this.wasHandbraking=e.handbrake,e.boost&&this.boostCharge>.08&&!e.handbrake&&(!this.isBoosting&&this.boostCharge>=.18&&(h=!0),this.boostTimer=Math.max(this.boostTimer,.14),this.boostCharge=Math.max(0,this.boostCharge-t*.42)),this.boostTimer>0?(this.boostTimer=Math.max(0,this.boostTimer-t),this.isBoosting=!0):this.isBoosting=!1;const u=1-Math.exp(-10.5*t);this.steerVisual+=(e.steer-this.steerVisual)*u;const p=Math.abs(r),g=Math.min(1,p/5)*(r>=-.2?1:-1),x=1/(1+c*n.highSpeedSteerDamp),m=(e.handbrake?n.steerRate*1.32:n.steerRate)*this.steerSensitivity*this.steerVisual*g*x;this.heading+=m*t;const f=Math.sin(this.heading),y=Math.cos(this.heading);r=this.vx*f+this.vz*y,l=this.vx*y-this.vz*f;const _=(this.isBoosting?n.boostMaxForward:n.maxForward)*this.raceSpeedScale,S=-14,R=Math.min(1,Math.max(0,r/Math.max(1,n.maxForward*this.raceSpeedScale))),b=1-.34*R*R;let T=0;if(this.isBoosting)T=n.boostAccel*this.raceSpeedScale;else if(e.throttle>0)T=r<-.5?n.brakeForce*1.2:n.accel*this.raceSpeedScale*b*e.throttle;else if(e.brake>0)r>.6?T=-n.brakeForce*e.brake:T=-16*e.brake;else{const lt=Math.exp(-.95*t);r*=lt,Math.abs(r)<.08&&(r=0)}if(e.handbrake){const lt=5.2*t;r>0?r=Math.max(0,r-lt):r<0&&(r=Math.min(0,r+lt))}r=Math.max(S,Math.min(_,r+T*t));const C=e.handbrake?n.driftGrip:n.grip;l*=Math.exp(-C*t),e.handbrake&&p>6.5&&Math.abs(this.steerVisual)>.08&&(l-=this.steerVisual*n.driftAssist*t),l=Math.max(-19,Math.min(19,l)),this.vx=f*r+y*l,this.vz=y*r-f*l,this.root.position.x+=this.vx*t,this.root.position.z+=this.vz*t;const w=this.resolveCollisions(i);this.forwardSpeed=this.vx*f+this.vz*y,this.lateralSpeed=this.vx*y-this.vz*f;const M=Math.min(1,Math.max(0,Math.abs(this.forwardSpeed)/n.maxForward));if(this.forwardSpeed<-.5)this.gear=1,this.rpm=.25+Math.min(.6,Math.abs(this.forwardSpeed)/14*.6);else{const lt=Math.min(6,Math.max(1,Math.floor(M*5.8)+1));this.gear=lt;const nt=(lt-1)/5.8,bt=Math.min(1,Math.max(0,(M-nt)*5.8)),Bt=Math.min(1,.22+bt*.72+(this.isBoosting?.14:0));this.rpm+=(Bt-this.rpm)*(1-Math.exp(-10*t))}this.prevGear=this.gear,this.prevGear;const P=Math.abs(this.lateralSpeed),N=Math.min(1,Math.hypot(this.vx,this.vz)/14),z=(e.handbrake&&N>.3?.52:0)+Math.min(1,P/7.2);this.driftIntensity=Math.min(1,z*N),this.root.rotation.y=this.heading;const B=this.forwardSpeed*t/this.wheelRadius,G=this.vehicleId==="taxi"?void 0:this.customCarVisuals.get(this.vehicleId);if(G){for(const lt of G.wheelSpinMeshes)lt.rotation.x+=B;G.frontLeftPivot.rotation.y=this.steerVisual*.44,G.frontRightPivot.rotation.y=this.steerVisual*.44}else{for(const lt of this.wheelSpinMeshes)lt.rotation.x+=B;this.frontLeftPivot.rotation.y=this.steerVisual*.46,this.frontRightPivot.rotation.y=this.steerVisual*.46}const H=Math.min(1,Math.abs(this.forwardSpeed)/15),K=(this.steerVisual*H*.125+this.lateralSpeed/16*.065)*n.bodyRollScale,V=e.brake>0&&this.forwardSpeed>.5||e.handbrake&&this.forwardSpeed>1.5,rt=(this.isBoosting?-.08:V?.075:e.throttle>0?-.045*e.throttle:0)*Math.max(.55,n.bodyRollScale),mt=1-Math.exp(-10.5*t);this.rollVisual+=(K-this.rollVisual)*mt,this.pitchVisual+=(rt-this.pitchVisual)*mt;for(const lt of this.exhaustFlames)if(lt.visible=this.isBoosting,this.isBoosting){const nt=.8+Math.random()*.65;lt.scale.set(.85+Math.random()*.3,nt,.85+Math.random()*.3),lt.material.color.setHex(Math.random()>.35?3532543:16755234)}this.bodyPivot.rotation.z=this.rollVisual,this.bodyPivot.rotation.x=this.pitchVisual,this.bodyPivot.position.y=Math.sin(this.idleTime*22)*.006;const At=V?4.4:2.25;this.brakeLightMat.emissiveIntensity=At,G&&(G.brakeMat.emissiveIntensity=At),this.tailGlowLight.intensity=V?4.2:1.5;for(const lt of this.rearBrakeHalos){const nt=lt.sprite.material;nt.opacity=V?.92:.54;const bt=V?.95:.68;lt.sprite.scale.set(bt,V?.54:.4,1)}const Xt=this.getForwardWallDistance(i,7.5),Jt=Math.min(1,Math.max(0,Xt/7.5)),q=9+Jt*21;for(const lt of this.headSpotLights)lt.light.intensity=q;const at=.03+Jt*.075+Math.sin(this.idleTime*11)*.005;for(const lt of this.headlightCones){const nt=lt.material;nt.uniforms?.uOpacity&&(nt.uniforms.uOpacity.value=at)}return this.rearLeftWorld.copy(this.rearLeftLocal).applyAxisAngle(de.DEFAULT_UP,this.heading).add(this.root.position),this.rearRightWorld.copy(this.rearRightLocal).applyAxisAngle(de.DEFAULT_UP,this.heading).add(this.root.position),{speedMs:Math.hypot(this.vx,this.vz),speedKmh:this.getSpeedKmh(),forwardSpeed:this.forwardSpeed,lateralSpeed:this.lateralSpeed,driftIntensity:this.driftIntensity,boostCharge:this.boostCharge,isBoosting:this.isBoosting,boostJustTriggered:h,driftCompletedPoints:d,gear:this.gear,rpm:this.rpm,rearLeftWorld:this.rearLeftWorld,rearRightWorld:this.rearRightWorld,collisions:w}}resolveCollisions(t){const e=[-1.15,0,1.15],i=1.12,n=[];let s=0,o=null;const r=Math.sin(this.heading),l=Math.cos(this.heading);for(let c=0;c<3;c++)for(const h of e){const d=this.root.position.x+r*h,u=this.root.position.z+l*h;for(const p of t){const g=Math.max(p.minX,Math.min(d,p.maxX)),x=Math.max(p.minZ,Math.min(u,p.maxZ)),m=d-g,f=u-x,y=m*m+f*f;if(y>=i*i)continue;let _=0,S=0,R=0;if(y>1e-6){const T=Math.sqrt(y);_=m/T,S=f/T,R=i-T}else{const T=d-p.minX,C=p.maxX-d,w=u-p.minZ,M=p.maxZ-u,P=Math.min(T,C,w,M);P===T?(_=-1,R=T+i):P===C?(_=1,R=C+i):P===w?(S=-1,R=w+i):(S=1,R=M+i)}this.root.position.x+=_*R,this.root.position.z+=S*R;const b=this.vx*_+this.vz*S;if(b<0){const T=-b,C=-S,w=_,M=this.vx*C+this.vz*w,P=T*.14,N=M*.88;this.vx=_*P+C*N,this.vz=S*P+w*N,c===0&&T>3.2&&T>s&&(s=T,o={impactSpeed:T,point:{x:g,z:x},normal:{x:_,z:S}})}}}return o&&n.push(o),n}getForwardWallDistance(t,e){const i=Math.sin(this.heading),n=Math.cos(this.heading),s=this.root.position.x+i*2.2,o=this.root.position.z+n*2.2,r=Math.abs(i)>1e-5?1/i:1e9,l=Math.abs(n)>1e-5?1/n:1e9;let c=e;for(const h of t){const d=(h.minX-s)*r,u=(h.maxX-s)*r,p=(h.minZ-o)*l,g=(h.maxZ-o)*l,x=Math.max(Math.min(d,u),Math.min(p,g)),m=Math.min(Math.max(d,u),Math.max(p,g));m>=0&&x<=m&&x<c&&(c=Math.max(0,x))}return c}getTaxiAABB(){const t=Math.abs(Math.sin(this.heading)),e=Math.abs(Math.cos(this.heading)),i=e*1.15+t*2.35,n=t*1.15+e*2.35;return{minX:this.root.position.x-i,maxX:this.root.position.x+i,minZ:this.root.position.z-n,maxZ:this.root.position.z+n,height:1.75}}}const Pn=[{passengerName:"Arthur Vance",subtitle:"Nervous Accountant",basePayout:40,parTimeSec:45,weirdnessGain:1,pickupSpotIdx:0,dropoffSpotIdx:4,lines:[`"Don't take Mercer. The streetlamps blinked out twice before I got in."`,'"Funny thing... I could swear the same guy walked past me on three corners."',`"Keep the change, pal. Tonight this city feels like it's holding its breath."`]},{passengerName:"Evelyn Cross",subtitle:"The Dame in Red",basePayout:55,parTimeSec:40,weirdnessGain:2,pickupSpotIdx:2,dropoffSpotIdx:1,lines:[`"Step on it. My husband thinks I'm dead, and the police agree with him."`,'"Look up through the windshield—did the clouds always hum like that?"',`"They're watching the cabbies, darling. Stay on five stars, or disappear."`]},{passengerName:"Mr. Grey",subtitle:"The Quiet Man",basePayout:75,parTimeSec:42,weirdnessGain:3,pickupSpotIdx:3,dropoffSpotIdx:0,lines:['"Your odometer reads zero, driver. Mine stopped at midnight ten years ago."',`"Notice the rain? It doesn't fall on the alleys behind the Velvet Lounge."`,'"Pull over here. Someone upstairs just moved your name to the red ledger."']}];function Jc(a){return new Ie({uniforms:{uColor:{value:new et(a)},uTime:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:he,blending:Me})}function _v(){const a=new yt,t=new J({color:1448484,roughness:.65,metalness:.15}),e=new J({color:2502208,emissive:new et(2044746),emissiveIntensity:.55,roughness:.55}),i=new I(new Et(.24,.38,1.32,8),t);i.position.y=.66,i.castShadow=!0,a.add(i);const n=new I(new j(.68,.22,.32),e);n.position.y=1.24,a.add(n);const s=new I(new ke(.18,10,10),t);s.position.y=1.54,a.add(s);const o=new I(new Et(.32,.32,.04,12),e);o.position.y=1.66,a.add(o);const r=new I(new Et(.16,.2,.16,10),t);r.position.y=1.75,a.add(r);const l=new yt;l.position.set(.36,1.28,0);const c=new I(new j(.12,.56,.12),t);return c.position.y=.24,l.add(c),a.add(l),{group:a,arm:l}}class Sv{group=new yt;spots;gameState;markerGroup=new yt;beamMatPickup;beamMatDropoff;beamMesh;ringMesh;ringMat;innerRingMesh;innerRingMat;markerLight;passengerRig;fareIndex=0;phase="PICKUP";activeSpot;timerRemaining=45;rideElapsed=0;dialogueStep=0;hadHardCollisionOnRide=!1;tooFastInZone=!1;animTime=0;completeDelayTimer=-1;constructor(t,e){this.spots=t,this.gameState=e,this.activeSpot=t[0],this.beamMatPickup=Jc(5104639),this.beamMatDropoff=Jc(16763210),this.beamMesh=new I(new Et(.6,1.35,18,24,1,!0),this.beamMatPickup),this.beamMesh.position.y=9,this.markerGroup.add(this.beamMesh),this.ringMat=new Ot({color:5104639,transparent:!0,opacity:.58,side:he,blending:Me,depthWrite:!1}),this.ringMesh=new I(new Ni(3.55,3.92,40),this.ringMat),this.ringMesh.rotation.x=-Math.PI/2,this.ringMesh.position.y=.08,this.markerGroup.add(this.ringMesh),this.innerRingMat=new Ot({color:5104639,transparent:!0,opacity:.28,side:he,blending:Me,depthWrite:!1}),this.innerRingMesh=new I(new Ni(2.6,2.74,40),this.innerRingMat),this.innerRingMesh.rotation.x=-Math.PI/2,this.innerRingMesh.position.y=.085,this.markerGroup.add(this.innerRingMesh),this.markerLight=new bi(5104639,11,18,1.8),this.markerLight.position.y=2.8,this.markerGroup.add(this.markerLight),this.group.add(this.markerGroup),this.passengerRig=_v(),this.group.add(this.passengerRig.group),this.reset()}setVisible(t){this.group.visible=t}reset(){this.fareIndex=0,this.phase="PICKUP",this.rideElapsed=0,this.dialogueStep=0,this.hadHardCollisionOnRide=!1,this.tooFastInZone=!1,this.completeDelayTimer=-1,this.markerGroup.visible=!0,this.placePickupTarget()}notifyCollision(t){this.phase==="DROPOFF"&&t>7&&(this.hadHardCollisionOnRide=!0)}getSnapshot(t){const e=Pn[Math.min(this.fareIndex,Pn.length-1)],i=Math.hypot(t.x-this.activeSpot.x,t.z-this.activeSpot.z);return{phase:this.phase,fareIndex:this.fareIndex,totalFares:Pn.length,targetX:this.activeSpot.x,targetZ:this.activeSpot.z,targetLabel:this.activeSpot.label,passengerName:e.passengerName,distance:i,timerRemaining:this.timerRemaining,tooFastInZone:this.tooFastInZone}}update(t,e,i,n){this.animTime+=t,this.beamMatPickup.uniforms.uTime.value=this.animTime,this.beamMatDropoff.uniforms.uTime.value=this.animTime;const s=Math.sin(this.animTime*3.2),o=.96+s*.05;this.ringMesh.scale.set(o,o,1),this.ringMat.opacity=.46+s*.14;const r=Math.sin(this.animTime*3.2+1.1),l=.93+r*.07;if(this.innerRingMesh.scale.set(l,l,1),this.innerRingMat.opacity=.22+r*.1,this.passengerRig.group.visible&&(this.passengerRig.arm.rotation.z=-.35+Math.sin(this.animTime*5.2)*.48,this.passengerRig.group.lookAt(e.x,this.passengerRig.group.position.y,e.z)),this.phase==="COMPLETE"){this.completeDelayTimer>0&&(this.completeDelayTimer-=t,this.completeDelayTimer<=0&&this.gameState.advanceNextAct());return}const c=Pn[this.fareIndex],d=Math.hypot(e.x-this.activeSpot.x,e.z-this.activeSpot.z)<=5.4,u=i<11.5;if(this.tooFastInZone=d&&!u,this.phase==="PICKUP"){d&&u&&(this.phase="DROPOFF",this.rideElapsed=0,this.dialogueStep=0,this.hadHardCollisionOnRide=!1,this.timerRemaining=c.parTimeSec,this.tooFastInZone=!1,this.passengerRig.group.visible=!1,n(!0),this.placeDropoffTarget(),this.gameState.events.emit("fare:pickup",{fareIndex:this.fareIndex,passengerName:c.passengerName,destinationName:this.activeSpot.label}),this.gameState.events.emit("hud:toast",{text:`${c.passengerName} aboard — head to ${this.activeSpot.label}`,tone:"gold"}));return}this.rideElapsed+=t,this.timerRemaining=Math.max(0,this.timerRemaining-t);const p=[.45,6.2,12.2];if(this.dialogueStep<3&&this.rideElapsed>=p[this.dialogueStep]&&(this.gameState.events.emit("fare:dialogue",{speaker:`${c.passengerName} · ${c.subtitle}`,line:c.lines[this.dialogueStep],lineIndex:this.dialogueStep}),this.dialogueStep++),d&&u){this.dialogueStep<3&&this.gameState.events.emit("fare:dialogue",{speaker:`${c.passengerName} · ${c.subtitle}`,line:c.lines[2],lineIndex:2});const g=this.timerRemaining>0?Math.round(this.timerRemaining/c.parTimeSec*30):0,x=c.basePayout+g,m=this.hadHardCollisionOnRide?.1:.3;this.gameState.addCash(x);const f=this.gameState.adjustRating(m);this.gameState.faresCompleted=this.fareIndex+1,this.gameState.incrementWeirdness(c.weirdnessGain),n(!1),this.gameState.events.emit("fare:dropoff",{fareIndex:this.fareIndex,payout:c.basePayout,bonus:g,ratingDelta:f,weirdness:this.gameState.weirdness}),this.fareIndex++,this.fareIndex>=Pn.length?(this.phase="COMPLETE",this.markerGroup.visible=!1,this.completeDelayTimer=.75,this.gameState.events.emit("hud:toast",{text:`Shift complete · +$${x} · Something is coming...`,tone:"gold"})):(this.phase="PICKUP",this.placePickupTarget(),this.gameState.events.emit("hud:toast",{text:`Fare complete · +$${x} (${g>0?`+$${g} fast bonus`:"on time"})`,tone:"gold"}))}}placePickupTarget(){const t=Pn[this.fareIndex];this.activeSpot=this.spots[t.pickupSpotIdx%this.spots.length],this.markerGroup.position.set(this.activeSpot.x,0,this.activeSpot.z),this.beamMesh.material=this.beamMatPickup,this.ringMat.color.setHex(5104639),this.innerRingMat.color.setHex(5104639),this.markerLight.color.setHex(5104639),this.passengerRig.group.position.set(this.activeSpot.sidewalkX,.3,this.activeSpot.sidewalkZ),this.passengerRig.group.visible=!0}placeDropoffTarget(){const t=Pn[this.fareIndex];this.activeSpot=this.spots[t.dropoffSpotIdx%this.spots.length],this.markerGroup.position.set(this.activeSpot.x,0,this.activeSpot.z),this.beamMesh.material=this.beamMatDropoff,this.ringMat.color.setHex(16763210),this.innerRingMat.color.setHex(16763210),this.markerLight.color.setHex(16763210)}}const er=[{kind:"synth",title:"94.5 NIGHT PHONK FM",subtitle:"Built-in Drift Synth · 128 BPM",bpm:128,bassNotes:[41.2,41.2,49,41.2,36.7,36.7,43.65,38.89],leadNotes:[329.63,392,329.63,493.88,293.66,329.63,392,261.63],style:"phonk"},{kind:"synth",title:"101.8 MIDNIGHT HOUSE FM",subtitle:"Built-in Deep Club Groove · 122 BPM",bpm:122,bassNotes:[55,55,65.41,73.42,49,49,65.41,58.27],leadNotes:[220,261.63,329.63,392,246.94,293.66,329.63,392],style:"house"},{kind:"synth",title:"88.2 NOIR LOUNGE FM",subtitle:"Built-in Rainy Midnight R&B · 94 BPM",bpm:94,bassNotes:[43.65,43.65,49,55,38.89,38.89,43.65,49],leadNotes:[261.63,311.13,392,466.16,233.08,293.66,349.23,415.3],style:"lounge"}];function Qc(a){const t=a.trim();if(!t)return null;if(/^[A-Za-z0-9_-]{11}$/.test(t))return{videoId:t};if(/^(PL|OLAK5uy_|RD|UU|FL)[A-Za-z0-9_-]{8,}$/.test(t))return{listId:t};try{const e=new URL(t.startsWith("http")?t:`https://${t}`),i=e.hostname.replace(/^www\.|^m\.|^music\./,""),n=e.searchParams.get("list")||void 0;if(i==="youtu.be"){const s=e.pathname.replace(/^\//,"").split("/")[0];return/^[A-Za-z0-9_-]{11}$/.test(s)?n?{videoId:s,listId:n}:{videoId:s}:n?{listId:n}:null}if(i==="youtube.com"||i==="youtube-nocookie.com"){const s=e.searchParams.get("v");if(s&&/^[A-Za-z0-9_-]{11}$/.test(s))return n?{videoId:s,listId:n}:{videoId:s};const o=e.pathname.match(/^\/(shorts|embed|live)\/([A-Za-z0-9_-]{11})/);if(o)return n?{videoId:o[2],listId:n}:{videoId:o[2]};if(n&&/^[A-Za-z0-9_-]{8,}$/.test(n))return{listId:n}}}catch{return null}return null}class wv{fmEntries=[...er];localEntries=[];ytEntries=[];mode="fm";fmIndex=0;localIndex=0;ytIndex=0;playing=!1;muted=!1;volume=.95;masterVolume=.88;initialized=!1;statusMessage="";audioEl;ctx=null;busGain=null;stepTimer=null;step=0;ytContainer=null;ytPlayer=null;ytReady=!1;ytApiPromise=null;ytConsecutiveErrors=0;listeners=new Set;noticeListeners=new Set;constructor(){this.audioEl=new Audio,this.audioEl.preload="auto",this.audioEl.volume=this.volume,this.audioEl.addEventListener("ended",()=>{this.playing&&this.mode==="local"&&this.next()}),this.audioEl.addEventListener("error",()=>{this.mode==="local"&&this.localEntries.length>0&&(this.emitNotice("Local audio failed — switching to FM","warn"),this.setMode("fm"))})}onChange(t){return this.listeners.add(t),t(this.getState()),()=>this.listeners.delete(t)}onNotice(t){return this.noticeListeners.add(t),()=>this.noticeListeners.delete(t)}emitNotice(t,e="info"){this.statusMessage=t;for(const i of this.noticeListeners)i(t,e)}emit(){const t=this.getState();for(const e of this.listeners)e(t)}mountYouTubeContainer(t){this.ytContainer=t}async init(){if(!this.initialized){this.initialized=!0;try{const t=await fetch("./music/playlist.json");if(!t.ok)return;const e=await t.json();if(!Array.isArray(e))return;let i=0,n=0;for(const s of e){const o=s.file?.trim();if(o){const l=`./music/${encodeURIComponent(o).replace(/%2F/g,"/")}`;try{(await fetch(l,{method:"HEAD"})).ok&&(this.localEntries.push({kind:"audio",title:s.title||o,subtitle:s.artist?`${s.artist} · Local Track`:"Local Playlist",url:l}),i++)}catch{}}const r=s.youtubeId?.trim();if(r){const l=Qc(r);l&&(this.ytEntries.push({kind:"youtube",title:s.title||"YouTube Track",subtitle:s.artist?`${s.artist} · YouTube`:"YouTube Stream",videoId:l.videoId,listId:l.listId}),n++)}}(i>0||n>0)&&(n>0&&this.mode==="yt"&&this.playing&&this.startCurrentEntry(),this.emit())}catch{}}}addLocalFiles(t){const e=Array.from(t).filter(n=>n.type.startsWith("audio/")?!0:/\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(n.name));if(e.length===0)return 0;const i=this.localEntries.length;for(const n of e){const s=n.name.replace(/\.[^/.]+$/,"").replace(/[_]+/g," ");this.localEntries.push({kind:"audio",title:s,subtitle:"Custom Local Track",url:URL.createObjectURL(n)})}return this.localIndex=i,this.mode="local",this.playing=!0,this.statusMessage="",this.startCurrentEntry(),this.emit(),e.length}loadYouTubeUrl(t){const e=Qc(t);if(!e)return this.emitNotice("Invalid YouTube URL or ID","warn"),{ok:!1,error:"Invalid YouTube URL or ID"};const i=e.listId&&!e.videoId?"YouTube Playlist":`YouTube Track (${e.videoId??e.listId})`,n={kind:"youtube",title:i,subtitle:e.listId?"Streaming Playlist · YouTube":"Streaming Audio · YouTube",videoId:e.videoId,listId:e.listId};return this.ytEntries.push(n),this.ytIndex=this.ytEntries.length-1,this.ytConsecutiveErrors=0,this.mode="yt",this.playing=!0,this.statusMessage="Connecting to YouTube...",this.emit(),this.startYouTubeEntry(n,!0),{ok:!0,label:i}}setMode(t){if(this.mode!==t){if(this.stopSynth(),this.audioEl.pause(),this.pauseYouTube(),this.mode=t,this.statusMessage="",this.ytConsecutiveErrors=0,t==="local"&&this.localEntries.length===0){this.emit();return}if(t==="yt"&&this.ytEntries.length===0){this.emit();return}if(t==="yt"&&this.ytEntries.length>0){this.playing=!0,this.startCurrentEntry(),this.emit();return}this.playing&&this.startCurrentEntry(),this.emit()}}ensureAudioContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-12,e.knee.value=14,e.ratio.value=4.5,this.busGain=this.ctx.createGain(),this.busGain.gain.value=this.muted?0:this.getSynthGain(),this.busGain.connect(e),e.connect(this.ctx.destination)}this.ctx.state==="suspended"&&this.ctx.resume()}ensureYouTubeApi(){return window.YT&&typeof window.YT.Player=="function"?Promise.resolve(!0):this.ytApiPromise?this.ytApiPromise:(this.ytApiPromise=new Promise(t=>{let e=!1;const i=l=>{e||(e=!0,window.clearTimeout(n),l||(this.ytApiPromise=null),t(l))},n=window.setTimeout(()=>i(!1),6e3),s=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=()=>{typeof s=="function"&&s(),i(!!(window.YT&&typeof window.YT.Player=="function"))},document.querySelector('script[data-yt-iframe-api="1"]'))return;const r=document.createElement("script");r.src="https://www.youtube.com/iframe_api",r.async=!0,r.dataset.ytIframeApi="1",r.onerror=()=>i(!1),document.head.appendChild(r)}),this.ytApiPromise)}async startYouTubeEntry(t,e){if(!this.ytContainer)return;if(!await this.ensureYouTubeApi()||!window.YT){this.mode==="yt"&&(this.emitNotice("YouTube unavailable offline — falling back to FM","warn"),this.mode="fm",this.playing=!0,this.startCurrentEntry(),this.emit());return}if(this.mode==="yt"){if(!this.ytPlayer){const n=document.createElement("div");this.ytContainer.innerHTML="",this.ytContainer.appendChild(n),this.ytReady=!1,this.ytPlayer=new window.YT.Player(n,{width:"100%",height:"118",videoId:t.listId?void 0:t.videoId,playerVars:{autoplay:e?1:0,controls:1,modestbranding:1,rel:0,playsinline:1,origin:window.location.origin},events:{onReady:()=>{if(this.ytReady=!0,this.applyYouTubeVolume(),this.mode!=="yt"){this.pauseYouTube();return}const s=this.ytEntries[this.ytIndex];s&&this.dispatchYouTubeLoad(s,this.playing)},onStateChange:s=>{if(s.data===1){this.ytConsecutiveErrors=0,this.statusMessage="";const o=this.ytPlayer?.getVideoData?.(),r=this.ytEntries[this.ytIndex];r&&o?.title&&r.title.startsWith("YouTube ")&&(r.title=o.title,o.author&&(r.subtitle=`${o.author} · YouTube`)),this.emit()}else s.data===0&&this.playing&&this.mode==="yt"&&this.next()},onError:()=>{this.handleYouTubeError()}}});return}this.ytReady&&this.dispatchYouTubeLoad(t,e)}}dispatchYouTubeLoad(t,e){!this.ytPlayer||!this.ytReady||(this.applyYouTubeVolume(),t.listId?e?this.ytPlayer.loadPlaylist({list:t.listId,listType:"playlist",index:0}):this.ytPlayer.cuePlaylist({list:t.listId,listType:"playlist",index:0}):t.videoId&&(e?this.ytPlayer.loadVideoById(t.videoId):this.ytPlayer.cueVideoById(t.videoId)))}handleYouTubeError(){if(this.mode==="yt"){if(this.ytConsecutiveErrors++,this.ytEntries.length>1&&this.ytConsecutiveErrors<this.ytEntries.length){this.ytIndex=(this.ytIndex+1)%this.ytEntries.length;const t=this.ytEntries[this.ytIndex];this.statusMessage="Track blocked — skipping...",this.emit(),this.startYouTubeEntry(t,this.playing);return}this.ytConsecutiveErrors=0,this.pauseYouTube(),this.emitNotice("YouTube embed failed — falling back to FM","warn"),this.mode="fm",this.playing=!0,this.startCurrentEntry(),this.emit()}}getSynthGain(){return Math.min(1,this.masterVolume*this.volume*.88)}getLocalVolume(){return Math.min(1,this.masterVolume*this.volume)}getYouTubeVolume(){return Math.round(Math.min(1,this.masterVolume*this.volume*1.18)*100)}setMasterVolume(t){this.masterVolume=Math.max(0,Math.min(1,t)),this.applyAllVolumes()}applyAllVolumes(){this.audioEl.muted=this.muted,this.audioEl.volume=this.muted?0:this.getLocalVolume(),this.busGain&&this.ctx&&this.busGain.gain.setTargetAtTime(this.muted?0:this.getSynthGain(),this.ctx.currentTime,.04),this.applyYouTubeVolume()}applyYouTubeVolume(){!this.ytPlayer||!this.ytReady||(this.ytPlayer.setVolume(this.getYouTubeVolume()),this.muted?this.ytPlayer.mute():this.ytPlayer.unMute())}pauseYouTube(){if(this.ytPlayer&&this.ytReady)try{this.ytPlayer.pauseVideo()}catch{}}play(){this.playing=!0,this.startCurrentEntry(),this.emit()}pause(){this.playing=!1,this.stopSynth(),this.audioEl.pause(),this.pauseYouTube(),this.emit()}togglePlay(){return this.playing?this.pause():this.play(),this.playing}next(){if(this.mode==="fm")this.fmIndex=(this.fmIndex+1)%this.fmEntries.length;else if(this.mode==="local"){if(this.localEntries.length===0)return;this.localIndex=(this.localIndex+1)%this.localEntries.length}else{if(this.ytEntries.length===0)return;if(this.ytEntries[this.ytIndex]?.listId&&this.ytPlayer&&this.ytReady&&this.ytEntries.length===1){this.ytPlayer.nextVideo(),this.emit();return}this.ytIndex=(this.ytIndex+1)%this.ytEntries.length}this.playing&&this.startCurrentEntry(),this.emit()}prev(){if(this.mode==="fm")this.fmIndex=(this.fmIndex-1+this.fmEntries.length)%this.fmEntries.length;else if(this.mode==="local"){if(this.localEntries.length===0)return;this.localIndex=(this.localIndex-1+this.localEntries.length)%this.localEntries.length}else{if(this.ytEntries.length===0)return;if(this.ytEntries[this.ytIndex]?.listId&&this.ytPlayer&&this.ytReady&&this.ytEntries.length===1){this.ytPlayer.previousVideo(),this.emit();return}this.ytIndex=(this.ytIndex-1+this.ytEntries.length)%this.ytEntries.length}this.playing&&this.startCurrentEntry(),this.emit()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.applyAllVolumes(),this.emit()}setMuted(t){this.muted=t,this.applyAllVolumes(),this.emit()}getState(){if(this.mode==="local"){const e=this.localEntries[this.localIndex];return{mode:"local",playing:this.playing&&!!e,muted:this.muted,volume:this.volume,title:e?e.title:"LOCAL PLAYLIST EMPTY",subtitle:e?e.subtitle:"No local files yet — click + MP3 or drop files",isCustomTrack:!!e,ytActive:!1,localCount:this.localEntries.length,ytCount:this.ytEntries.length,customCount:this.localEntries.length+this.ytEntries.length,trackIndex:e?this.localIndex:0,totalTracks:this.localEntries.length,statusMessage:this.statusMessage}}if(this.mode==="yt"){const e=this.ytEntries[this.ytIndex],i=e&&this.ytEntries.length>1?`${e.subtitle} (${this.ytIndex+1}/${this.ytEntries.length})`:e?.subtitle??"";return{mode:"yt",playing:this.playing&&!!e,muted:this.muted,volume:this.volume,title:e?e.title:"YOUTUBE STREAM",subtitle:this.statusMessage?this.statusMessage:e?i:"Paste a YouTube video or playlist URL below",isCustomTrack:!!e,ytActive:!!e,localCount:this.localEntries.length,ytCount:this.ytEntries.length,customCount:this.localEntries.length+this.ytEntries.length,trackIndex:e?this.ytIndex:0,totalTracks:this.ytEntries.length,statusMessage:this.statusMessage}}const t=this.fmEntries[this.fmIndex]??er[0];return{mode:"fm",playing:this.playing,muted:this.muted,volume:this.volume,title:t.title,subtitle:t.subtitle,isCustomTrack:!1,ytActive:!1,localCount:this.localEntries.length,ytCount:this.ytEntries.length,customCount:this.localEntries.length+this.ytEntries.length,trackIndex:this.fmIndex,totalTracks:this.fmEntries.length,statusMessage:this.statusMessage}}stopSynth(){this.stepTimer!==null&&(window.clearInterval(this.stepTimer),this.stepTimer=null)}startCurrentEntry(){if(this.stopSynth(),this.mode==="local"){this.pauseYouTube();const i=this.localEntries[this.localIndex];if(!i)return;this.audioEl.src=i.url,this.audioEl.muted=this.muted,this.audioEl.volume=this.muted?0:this.getLocalVolume(),this.audioEl.play().catch(()=>{});return}if(this.mode==="yt"){this.audioEl.pause();const i=this.ytEntries[this.ytIndex];if(!i)return;this.ytPlayer&&this.ytReady?this.dispatchYouTubeLoad(i,!0):this.startYouTubeEntry(i,!0);return}this.audioEl.pause(),this.pauseYouTube();const t=this.fmEntries[this.fmIndex]??er[0];this.ensureAudioContext(),this.step=0;const e=60/t.bpm/2*1e3;this.triggerSynthStep(t),this.stepTimer=window.setInterval(()=>{this.playing&&this.mode==="fm"&&this.triggerSynthStep(t)},e)}triggerSynthStep(t){if(!this.ctx||!this.busGain||this.ctx.state!=="running")return;const e=this.ctx.currentTime,i=this.step%16,n=Math.floor(i/2)%t.bassNotes.length;if(this.step++,t.style==="house"?i%2===0:t.style==="phonk"?i===0||i===6||i===10:i===0||i===7||i===10){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t.style==="phonk"?135:112,e),r.frequency.exponentialRampToValueAtTime(34,e+.14),l.gain.setValueAtTime(t.style==="lounge"?.34:.48,e),l.gain.exponentialRampToValueAtTime(.001,e+.18),r.connect(l),l.connect(this.busGain),r.start(e),r.stop(e+.2)}if(i%2===1||t.style==="phonk"&&i%4===2){const r=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.035),this.ctx.sampleRate),l=r.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=(Math.random()*2-1)*Math.exp(-u/(l.length*.3));const c=this.ctx.createBufferSource();c.buffer=r;const h=this.ctx.createBiquadFilter();h.type="highpass",h.frequency.value=t.style==="house"?7500:5800;const d=this.ctx.createGain();d.gain.setValueAtTime(t.style==="lounge"?.05:.09,e),c.connect(h),h.connect(d),d.connect(this.busGain),c.start(e)}if(i===4||i===12){const r=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.11),this.ctx.sampleRate),l=r.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=(Math.random()*2-1)*Math.exp(-u/(l.length*.32));const c=this.ctx.createBufferSource();c.buffer=r;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=1850;const d=this.ctx.createGain();d.gain.setValueAtTime(t.style==="lounge"?.1:.16,e),c.connect(h),h.connect(d),d.connect(this.busGain),c.start(e)}if(i%2===0||t.style==="house"&&i%4===3){const r=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),c=this.ctx.createGain();r.type=t.style==="phonk"?"sawtooth":"triangle",r.frequency.setValueAtTime(t.bassNotes[n],e),l.type="lowpass",l.frequency.setValueAtTime(t.style==="phonk"?280:380,e),c.gain.setValueAtTime(.28,e),c.gain.exponentialRampToValueAtTime(.001,e+.34),r.connect(l),l.connect(c),c.connect(this.busGain),r.start(e),r.stop(e+.36)}if(t.style==="phonk"?i===0||i===3||i===6||i===10||i===14:t.style==="house"?i===0||i===6||i===12:i===0||i===8){const r=t.leadNotes[n],l=this.ctx.createOscillator(),c=this.ctx.createBiquadFilter(),h=this.ctx.createGain();l.type=t.style==="phonk"?"square":t.style==="house"?"sawtooth":"sine",l.frequency.setValueAtTime(r,e),c.type="lowpass",c.frequency.value=t.style==="phonk"?1450:t.style==="house"?1800:950;const d=t.style==="lounge"?.85:.24;h.gain.setValueAtTime(t.style==="phonk"?.08:.09,e),h.gain.exponentialRampToValueAtTime(.001,e+d),l.connect(c),c.connect(h),h.connect(this.busGain),l.start(e),l.stop(e+d+.02)}}}const th="five-stars-settings-v1",ci={graphics:"HIGH",masterVolume:.88,sfxVolume:.72,musicVolume:.95,showRadio:!0,showMinimap:!0,showSpeedometer:!0,showPopups:!0,showFps:!1,defaultCamera:"CHASE_CLOSE",steerSensitivity:1};function ir(a,t){const e=Number(a);return Number.isFinite(e)?Math.max(0,Math.min(1,e)):t}function bv(a,t,e,i){const n=Number(a);return Number.isFinite(n)?Math.max(t,Math.min(e,n)):i}class Tv{current;listeners=new Set;constructor(){this.current=this.load()}load(){try{const t=window.localStorage.getItem(th);if(!t)return{...ci};const e=JSON.parse(t),i=e.graphics==="LOW"||e.graphics==="MEDIUM"||e.graphics==="HIGH"?e.graphics:ci.graphics,n=e.defaultCamera==="CHASE_CLOSE"||e.defaultCamera==="CHASE_FAR"||e.defaultCamera==="HOOD"?e.defaultCamera:ci.defaultCamera;return{graphics:i,masterVolume:ir(e.masterVolume,ci.masterVolume),sfxVolume:ir(e.sfxVolume,ci.sfxVolume),musicVolume:ir(e.musicVolume,ci.musicVolume),showRadio:typeof e.showRadio=="boolean"?e.showRadio:ci.showRadio,showMinimap:typeof e.showMinimap=="boolean"?e.showMinimap:ci.showMinimap,showSpeedometer:typeof e.showSpeedometer=="boolean"?e.showSpeedometer:ci.showSpeedometer,showPopups:typeof e.showPopups=="boolean"?e.showPopups:ci.showPopups,showFps:typeof e.showFps=="boolean"?e.showFps:ci.showFps,defaultCamera:n,steerSensitivity:bv(e.steerSensitivity,.6,1.5,ci.steerSensitivity)}}catch{return{...ci}}}save(){try{window.localStorage.setItem(th,JSON.stringify(this.current))}catch{}}get(){return{...this.current}}update(t){this.current={...this.current,...t},this.save();const e=this.get();for(const i of this.listeners)i(e);return e}reset(){this.current={...ci},this.save();const t=this.get();for(const e of this.listeners)e(t);return t}onChange(t){return this.listeners.add(t),t(this.get()),()=>this.listeners.delete(t)}}const jr=[{id:"midnight_circuit",name:"Midnight Circuit",subtitle:"Fast GP loop · Chicanes · Neon grandstands",width:17,accentHex:"#35e6ff",lengthHint:"1.1 KM"},{id:"harbor_touge",name:"Harbor Touge",subtitle:"Drifty piers · Hairpins · Boost bridges",width:13.5,accentHex:"#ff3da6",lengthHint:"1.0 KM"}];function Ev(a){const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d");e.fillStyle="#181e2a",e.fillRect(0,0,t.width,t.height);for(let s=0;s<6500;s++){const o=Math.random()*t.width,r=Math.random()*t.height,l=18+Math.floor(Math.random()*24);e.fillStyle=`rgb(${l},${l+4},${l+12})`,e.fillRect(o,r,2,2)}const i=e.createLinearGradient(0,0,t.width,0);i.addColorStop(0,"rgba(0,0,0,0.35)"),i.addColorStop(.25,"rgba(60,85,120,0.14)"),i.addColorStop(.5,"rgba(10,14,22,0.08)"),i.addColorStop(.75,"rgba(60,85,120,0.14)"),i.addColorStop(1,"rgba(0,0,0,0.35)"),e.fillStyle=i,e.fillRect(0,0,t.width,t.height),e.fillStyle="rgba(220,232,250,0.68)",e.fillRect(10,0,5,t.height),e.fillRect(t.width-15,0,5,t.height),e.fillStyle=a,e.globalAlpha=.42;for(let s=0;s<t.height;s+=64)e.fillRect(t.width/2-2,s+8,4,30);e.globalAlpha=1;const n=new Ze(t);return n.colorSpace=ve,n.wrapS=Zi,n.wrapT=We,n.repeat.set(1,46),n}function Av(){const a=document.createElement("canvas");a.width=64,a.height=128;const t=a.getContext("2d");for(let i=0;i<a.height;i+=32)t.fillStyle=i/32%2===0?"#e62e3d":"#edf2f7",t.fillRect(0,i,a.width,32);const e=new Ze(a);return e.colorSpace=ve,e.wrapS=We,e.wrapT=We,e.repeat.set(1,88),e}function Rv(){const a=document.createElement("canvas");a.width=256,a.height=64;const t=a.getContext("2d"),e=16;for(let n=0;n<a.width;n+=e)for(let s=0;s<a.height;s+=e)t.fillStyle=(n/e+s/e)%2===0?"#0d1018":"#f8fafc",t.fillRect(n,s,e,e);const i=new Ze(a);return i.colorSpace=ve,i}function nr(a,t,e,i,n,s=1){const o=a.length,r=new Float32Array((o+1)*2*3),l=new Float32Array((o+1)*2*2),c=[];for(let d=0;d<=o;d++){const u=a[d%o],p=u.point.x-u.right.x*t,g=u.point.z-u.right.z*t,x=u.point.x+u.right.x*e,m=u.point.z+u.right.z*e,f=d*2;r[f*3]=p,r[f*3+1]=i,r[f*3+2]=g,r[(f+1)*3]=x,r[(f+1)*3+1]=n,r[(f+1)*3+2]=m;const y=d/o*s;if(l[f*2]=0,l[f*2+1]=y,l[(f+1)*2]=1,l[(f+1)*2+1]=y,d<o){const _=f,S=f+1,R=f+2,b=f+3;c.push(_,S,R,S,b,R)}}const h=new ze;return h.setAttribute("position",new Ue(r,3)),h.setAttribute("uv",new Ue(l,2)),h.setIndex(c),h.computeVertexNormals(),h}function Na(a,t,e,i=0){const n=a.length,s=new Float32Array((n+1)*2*3),o=[];for(let l=0;l<=n;l++){const c=a[l%n],h=c.point.x+c.right.x*t,d=c.point.z+c.right.z*t,u=l*2;if(s[u*3]=h,s[u*3+1]=i,s[u*3+2]=d,s[(u+1)*3]=h,s[(u+1)*3+1]=i+e,s[(u+1)*3+2]=d,l<n){const p=u,g=u+1,x=u+2,m=u+3;o.push(p,g,x,g,m,x)}}const r=new ze;return r.setAttribute("position",new Ue(s,3)),r.setIndex(o),r.computeVertexNormals(),r}function eh(a,t,e,i,n){const s=new yt,o=new J({color:1975862,roughness:.45,metalness:.72}),r=new Ot({color:e}),l=t*2+2.8,c=i?7.6:6.4;for(const p of[-1,1]){const g=new I(new j(.7,c,.7),o);g.position.set(p*(t+1.4),c/2,0),s.add(g);const x=new I(new j(.18,c-.6,.8),r);x.position.set(p*(t+1),c/2,0),s.add(x)}const h=i&&n?new J({map:n,roughness:.45}):o,d=new I(new j(l,i?1.5:.65,i?1.2:.55),h);d.position.set(0,c,0),s.add(d);const u=new I(new j(l-.6,.16,1.32),r);return u.position.set(0,c-(i?.8:.36),0),s.add(u),s.position.set(a.point.x,0,a.point.z),s.rotation.y=a.heading,s}function Cv(a){return a==="harbor_touge"?[new A(0,0,0),new A(0,0,75),new A(24,0,125),new A(82,0,130),new A(110,0,96),new A(78,0,56),new A(118,0,12),new A(132,0,-58),new A(96,0,-118),new A(34,0,-124),new A(-12,0,-86),new A(-32,0,-138),new A(-92,0,-130),new A(-118,0,-72),new A(-76,0,-28),new A(-106,0,34),new A(-72,0,92),new A(-24,0,54),new A(-4,0,-40)]:[new A(0,0,0),new A(0,0,110),new A(22,0,168),new A(98,0,174),new A(156,0,126),new A(148,0,48),new A(96,0,8),new A(128,0,-52),new A(146,0,-128),new A(82,0,-172),new A(-6,0,-158),new A(-68,0,-122),new A(-128,0,-142),new A(-164,0,-82),new A(-136,0,-8),new A(-96,0,44),new A(-112,0,112),new A(-66,0,150),new A(-18,0,82),new A(-4,0,-58)]}function Pv(a){const t=jr.find(gt=>gt.id===a)??jr[0],e=t.width*.5,i=new yt,n=a==="harbor_touge",s=Cv(a),o=new Bu(s,!0,"catmullrom",.45),r=o.getLength(),l=260,c=[];for(let gt=0;gt<l;gt++){const ot=gt/l,pt=o.getPointAt(ot);pt.y=0;const it=o.getTangentAt(ot).setY(0).normalize(),Vt=new A(-it.z,0,it.x).normalize(),Mt=Math.atan2(it.x,it.z);c.push({u:ot,point:pt,tangent:it,right:Vt,heading:Mt,curvature:0})}for(let gt=0;gt<l;gt++){const ot=c[(gt-2+l)%l];let it=c[(gt+2)%l].heading-ot.heading;for(;it>Math.PI;)it-=Math.PI*2;for(;it<-Math.PI;)it+=Math.PI*2;c[gt].curvature=Math.abs(it)}let h=1/0,d=-1/0,u=1/0,p=-1/0;for(const gt of c)gt.point.x<h&&(h=gt.point.x),gt.point.x>d&&(d=gt.point.x),gt.point.z<u&&(u=gt.point.z),gt.point.z>p&&(p=gt.point.z);const g=Math.max(1,d-h),x=Math.max(1,p-u),m=Math.max(g,x),f=.1,y=(gt,ot)=>({x:f+((gt-h)/m+(m-g)/(2*m))*(1-f*2),y:f+((ot-u)/m+(m-x)/(2*m))*(1-f*2)}),_=[];for(let gt=0;gt<l;gt+=2)_.push(y(c[gt].point.x,c[gt].point.z));const S=n?new Ge({color:463652,roughness:.16,metalness:.72,clearcoat:1,clearcoatRoughness:.18}):new J({color:725020,roughness:.9,metalness:.08}),R=new I(new De(900,900),S);R.rotation.x=-Math.PI/2,R.position.y=n?-.35:-.18,R.receiveShadow=!0,i.add(R);const b=Ev(t.accentHex),T=new Ge({map:b,roughness:.28,metalness:.2,clearcoat:.75,clearcoatRoughness:.26,side:he}),C=new I(nr(c,e,e,.02,.02,1),T);C.receiveShadow=!0,i.add(C);const w=Av(),M=new J({map:w,roughness:.52,side:he});i.add(new I(nr(c,e+1.15,-e,.08,.03,1),M)),i.add(new I(nr(c,-e,e+1.15,.03,.08,1),M));const P=new J({color:1778483,roughness:.65,metalness:.28,side:he}),N=n?16727462:3532543,z=n?3532543:16103746,B=new Ot({color:N,side:he}),G=new Ot({color:z,side:he}),H=e+1.25;i.add(new I(Na(c,-H,.95,0),P)),i.add(new I(Na(c,H,.95,0),P)),i.add(new I(Na(c,-H,.16,.96),B)),i.add(new I(Na(c,H,.16,.96),G));const K=Rv(),V=new I(new De(e*2,3.2),new Ot({map:K,side:he}));V.rotation.x=-Math.PI/2,V.rotation.z=-c[0].heading,V.position.set(c[0].point.x,.045,c[0].point.z),i.add(V),i.add(eh(c[0],e,n?16727462:16103746,!0,K));for(let gt=1;gt<=6;gt++){const ot=Math.floor(gt/7*l);i.add(eh(c[ot],e,gt%2===0?N:z,!1))}const rt=[],mt=Math.floor(l/10),At=new Et(.11,.15,7.2,6),Xt=new J({color:1975862,roughness:.5,metalness:.7}),Jt=new j(.95,.18,.36),q=new Ot({color:n?6485503:16764016}),at=new qa(At,Xt,mt*2),lt=new qa(Jt,q,mt*2),nt=new de;let bt=0;for(let gt=0;gt<mt;gt++){const ot=c[gt*10];for(const pt of[-1,1]){const it=ot.point.x+ot.right.x*pt*(e+2.4),Vt=ot.point.z+ot.right.z*pt*(e+2.4);nt.position.set(it,3.6,Vt),nt.rotation.set(0,ot.heading,0),nt.scale.setScalar(1),nt.updateMatrix(),at.setMatrixAt(bt,nt.matrix),nt.position.set(ot.point.x+ot.right.x*pt*(e+1.5),7.1,ot.point.z+ot.right.z*pt*(e+1.5)),nt.updateMatrix(),lt.setMatrixAt(bt,nt.matrix),pt===1&&rt.push({x:it,y:6.4,z:Vt}),bt++}}if(at.instanceMatrix.needsUpdate=!0,lt.instanceMatrix.needsUpdate=!0,i.add(at,lt),n){const gt=[9119285,1920728,1013358,11817737];for(let ot=0;ot<14;ot++){const pt=c[(ot*18+8)%l],it=ot%2===0?1:-1,Vt=new I(new j(4.2,4.2,11.5),new J({color:gt[ot%gt.length],roughness:.65,metalness:.3}));Vt.position.set(pt.point.x+pt.right.x*it*(e+6.5),2.1,pt.point.z+pt.right.z*it*(e+6.5)),Vt.rotation.y=pt.heading,i.add(Vt)}}else{const gt=new J({color:1449002,roughness:.7}),ot=new Ot({color:3532543});for(const pt of[-1,1]){const it=new yt,Vt=new I(new j(10,9.5,44),gt);Vt.position.y=4.75,it.add(Vt);const Mt=new I(new j(11.5,.5,45),ot);Mt.position.y=9.75,it.add(Mt),it.position.set(pt*(e+10.5),0,12),i.add(it)}}const Bt=new Ot({color:n?16727462:16103746});for(let gt=0;gt<l;gt+=6){const ot=c[gt];if(ot.curvature<.22)continue;const pt=c[(gt-2+l)%l];let Vt=c[(gt+2)%l].heading-pt.heading;for(;Vt>Math.PI;)Vt-=Math.PI*2;for(;Vt<-Math.PI;)Vt+=Math.PI*2;const Mt=Vt>0?-1:1,L=new I(new j(1.5,1.1,.25),Bt);L.position.set(ot.point.x+ot.right.x*Mt*(e+2),1.65,ot.point.z+ot.right.z*Mt*(e+2)),L.rotation.y=ot.heading,i.add(L)}const Kt=n?[.16,.42,.66,.87]:[.22,.55,.82],fe=[],$t=new De(4.4,9),Te=new Ot({color:n?16727462:3532543,transparent:!0,opacity:.78,blending:Me,depthWrite:!1,side:he});for(const gt of Kt){const ot=c[Math.floor(gt*l)%l],pt=new I($t,Te);pt.rotation.x=-Math.PI/2,pt.rotation.z=-ot.heading,pt.position.set(ot.point.x,.06,ot.point.z),i.add(pt),fe.push({u:gt,x:ot.point.x,z:ot.point.z,mesh:pt})}return{id:a,meta:t,group:i,curve:o,totalLength:r,halfWidth:e,samples:c,boostPads:fe,lamps:rt,minimapPoints:_,worldToMinimap:y,dispose:()=>{i.traverse(gt=>{if(gt instanceof I){gt.geometry.dispose();const ot=Array.isArray(gt.material)?gt.material:[gt.material];for(const pt of ot)pt.dispose()}}),b.dispose(),w.dispose(),K.dispose()}}}function ad(a){return`five-stars-best-lap-${a}`}function Jr(a){try{const t=Number(window.localStorage.getItem(ad(a)));return Number.isFinite(t)&&t>1?t:null}catch{return null}}function Iv(a,t){try{window.localStorage.setItem(ad(a),t.toFixed(2))}catch{}}function Lv(){const a=new yt,t=new Ge({color:15906077,roughness:.3,clearcoat:.8}),e=new J({color:16720435,emissive:new et(16717862),emissiveIntensity:2}),i=new I(new j(1.9,.72,4.3),t);i.position.y=.68,a.add(i);const n=new I(new j(1.62,.56,2),t);n.position.set(0,1.28,-.15),a.add(n);const s=new I(new j(1.6,.1,.08),e);s.position.set(0,.76,-2.18),a.add(s);const o=new yt,r=new yt;return{group:a,frontLeftPivot:o,frontRightPivot:r,wheelSpinMeshes:[],brakeMat:e}}class Dv{id="RACE";scene;gameState;input;audio;cameraRig;particles;taxi;hud;streetLightPool;config={trackId:"midnight_circuit",laps:3,difficulty:"MEDIUM"};track=null;rivalsGroup=new yt;rivals=[];playerU=0;playerLap=1;passedHalfway=!1;playerProgress=0;countdownTimer=0;lastBeepStep=4;elapsedRaceSec=0;currentLapStartSec=0;bestLapSec=null;splitDeltaSec=null;finished=!1;isNewRecord=!1;finalRank=1;boostPadCooldown=0;smokeTimer=0;lastGear=1;lightUpdateTimer=0;animTime=0;constructor(t){this.scene=t.scene,this.gameState=t.gameState,this.input=t.input,this.audio=t.audio,this.cameraRig=t.cameraRig,this.particles=t.particles,this.taxi=t.taxi,this.hud=t.hud,this.streetLightPool=t.streetLightPool,this.scene.add(this.rivalsGroup)}configure(t){return this.config={...this.config,...t},this.getConfig()}getConfig(){return{...this.config}}enter(){this.rivalsGroup.visible=!0,this.taxi.raceSpeedScale=1.24,this.reset()}exit(){this.taxi.raceSpeedScale=1,this.rivalsGroup.visible=!1,this.clearRivals(),this.track&&(this.scene.remove(this.track.group),this.track.dispose(),this.track=null),this.audio.updateVehicleAudio(0,0,0,!1)}reset(){(!this.track||this.track.id!==this.config.trackId)&&(this.track&&(this.scene.remove(this.track.group),this.track.dispose()),this.track=Pv(this.config.trackId),this.scene.add(this.track.group)),this.clearRivals(),this.particles.clear(),this.bestLapSec=Jr(this.config.trackId),this.splitDeltaSec=null,this.finished=!1,this.isNewRecord=!1,this.finalRank=1,this.elapsedRaceSec=0,this.currentLapStartSec=0,this.countdownTimer=2.4,this.lastBeepStep=4,this.boostPadCooldown=0,this.lastGear=1,this.smokeTimer=0,this.passedHalfway=!1,this.playerLap=1;const t=this.sampleAt(.985),e=t.point.x+t.right.x*2.8,i=t.point.z+t.right.z*2.8;this.playerU=.985,this.playerProgress=-.015,this.taxi.reset(e,i,t.heading),this.taxi.boostCharge=.7,this.cameraRig.snapBehind(this.taxi.root.position,this.taxi.heading);const n=fi.filter(r=>r.id!==this.taxi.vehicleId),s=this.config.difficulty==="EASY"?.76:this.config.difficulty==="HARD"?1.03:.9,o=[{u:.996,lane:-2.8},{u:.996,lane:2.8},{u:.985,lane:-2.8}];for(let r=0;r<3;r++){const l=n[r%n.length],c=l.id==="taxi"?Lv():sd(l.id),h=o[r],d=this.sampleAt(h.u),u=d.point.x+d.right.x*h.lane,p=d.point.z+d.right.z*h.lane;c.group.position.set(u,0,p),c.group.rotation.y=d.heading,this.rivalsGroup.add(c.group),this.rivals.push({id:l.id,name:l.name,color:l.accentHex,visual:c,u:h.u,lap:1,laneOffset:h.lane,targetLane:h.lane,laneTimer:1.5+r*.8,speed:0,basePace:(44+r*2.2)*s,x:u,z:p,heading:d.heading})}this.hud.setRaceFinishVisible(!1),this.updateStreetlightPool()}clearRivals(){this.rivalsGroup.clear(),this.rivals.length=0}sampleAt(t){const e=this.track,i=(t%1+1)%1,n=Math.floor(i*e.samples.length)%e.samples.length;return e.samples[n]}findNearestSample(t,e,i){const n=this.track,s=n.samples.length,o=Math.floor((i%1+1)%1*s)%s;let r=o,l=1/0;const c=26;for(let h=-c;h<=c;h++){const d=(o+h+s)%s,u=n.samples[d],p=t-u.point.x,g=e-u.point.z,x=p*p+g*g;x<l&&(l=x,r=d)}return{index:r,distSq:l}}getSnapshot(){const t=this.track,e=this.countdownTimer>1.6?"3":this.countdownTimer>.8?"2":this.countdownTimer>0?"1":this.elapsedRaceSec<.75?"GO!":"";return{trackId:this.config.trackId,trackName:t?.meta.name??"Midnight Circuit",position:this.computePosition(),totalRacers:4,lap:Math.min(this.playerLap,this.config.laps),totalLaps:this.config.laps,lapTimeSec:Math.max(0,this.elapsedRaceSec-this.currentLapStartSec),totalTimeSec:this.elapsedRaceSec,bestLapSec:this.bestLapSec,splitDeltaSec:this.splitDeltaSec,countdownText:e,finished:this.finished,isNewRecord:this.isNewRecord,speedKmh:this.taxi.getSpeedKmh(),driftIntensity:this.taxi.driftIntensity,boostCharge:this.taxi.boostCharge,isBoosting:this.taxi.isBoosting,gear:this.taxi.gear,rpm:this.taxi.rpm,vehicle:this.taxi.getVehicleSpec(),cameraModeLabel:this.cameraRig.getViewModeLabel(),minimap:t?{points:t.minimapPoints,player:{...t.worldToMinimap(this.taxi.root.position.x,this.taxi.root.position.z),heading:this.taxi.heading},rivals:this.rivals.map(i=>({...t.worldToMinimap(i.x,i.z),color:i.color}))}:{points:[],player:{x:.5,y:.5,heading:0},rivals:[]}}}computePosition(){if(this.finished)return this.finalRank;let t=1;for(const e of this.rivals)(e.u>.92&&e.lap===1?e.u-1:e.lap-1+e.u)>this.playerProgress&&t++;return t}update(t){const e=this.track;if(!e)return;this.animTime+=t,this.gameState.tickCombo(t);for(const p of e.boostPads){const g=p.mesh.material;g.opacity=.55+Math.sin(this.animTime*8+p.u*15)*.25}if(this.countdownTimer>0){this.countdownTimer=Math.max(0,this.countdownTimer-t);const p=Math.ceil(this.countdownTimer/.8);p<this.lastBeepStep&&p>=1&&(this.lastBeepStep=p,this.audio.playRaceBeep(!1)),this.countdownTimer===0&&this.audio.playRaceBeep(!0),this.audio.updateVehicleAudio(0,.2,0,!0,!1,.22,this.taxi.getVehicleSpec().enginePitchScale,this.taxi.vehicleId),this.cameraRig.updateChase(t,this.taxi.root.position,this.taxi.heading,0,!1,0,0),this.hud.updateRace(this.getSnapshot());return}this.finished||(this.elapsedRaceSec+=t),this.boostPadCooldown>0&&(this.boostPadCooldown-=t);const i=this.finished?{throttle:.25,brake:0,steer:0,handbrake:!1,boost:!1}:this.input.getDriveInput(),n=this.taxi.update(t,i,[]),s=this.taxi.getVehicleSpec();n.gear>this.lastGear&&i.throttle>0&&n.speedMs>6?this.audio.playGearShift():n.gear<this.lastGear&&i.throttle===0&&n.speedMs>18&&this.audio.playDownshiftCrackle(),this.lastGear=n.gear,n.boostJustTriggered&&(this.audio.playBoostWhoosh(),this.cameraRig.addShake(.2)),n.driftCompletedPoints>0&&!this.finished&&(this.gameState.addComboScore("DRIFT",n.driftCompletedPoints,"gold"),this.audio.playComboUp(this.gameState.combo)),n.isBoosting&&(this.particles.emitExhaustFlame(n.rearLeftWorld.x,n.rearLeftWorld.y+.16,n.rearLeftWorld.z,this.taxi.vx,this.taxi.vz),this.particles.emitExhaustFlame(n.rearRightWorld.x,n.rearRightWorld.y+.16,n.rearRightWorld.z,this.taxi.vx,this.taxi.vz));const o=this.findNearestSample(this.taxi.root.position.x,this.taxi.root.position.z,this.playerU),r=e.samples[o.index],l=this.taxi.root.position.x-r.point.x,c=this.taxi.root.position.z-r.point.z,h=l*r.right.x+c*r.right.z,d=e.halfWidth-1.25;if(Math.abs(h)>d){const p=Math.sign(h)*d,g=l*r.tangent.x+c*r.tangent.z;this.taxi.root.position.x=r.point.x+r.tangent.x*g+r.right.x*p,this.taxi.root.position.z=r.point.z+r.tangent.z*g+r.right.z*p;const x=(this.taxi.vx*r.right.x+this.taxi.vz*r.right.z)*Math.sign(h);x>0&&(this.taxi.vx-=r.right.x*Math.sign(h)*x*1.15,this.taxi.vz-=r.right.z*Math.sign(h)*x*1.15,x>4&&(this.audio.playCollision(x),this.cameraRig.addShake(Math.min(.45,x/24)),this.particles.emitCollisionSparks(this.taxi.root.position.x,.35,this.taxi.root.position.z,-r.right.x*Math.sign(h),-r.right.z*Math.sign(h))))}const u=this.playerU;if(this.playerU=r.u,this.playerU>.35&&this.playerU<.72&&(this.passedHalfway=!0),!this.finished&&this.passedHalfway&&u>.85&&this.playerU<.15){this.passedHalfway=!1;const p=this.elapsedRaceSec-this.currentLapStartSec;this.currentLapStartSec=this.elapsedRaceSec,this.bestLapSec===null||p<this.bestLapSec?(this.splitDeltaSec=this.bestLapSec!==null?p-this.bestLapSec:null,this.bestLapSec=p,this.isNewRecord=!0,Iv(this.config.trackId,p)):this.splitDeltaSec=p-this.bestLapSec,this.playerLap>=this.config.laps?(this.finalRank=this.computePosition(),this.finished=!0,this.audio.playDropoff(),this.hud.setRaceFinishVisible(!0,this.finalRank,this.elapsedRaceSec,this.bestLapSec,this.isNewRecord)):(this.playerLap++,this.audio.playPickup(),this.hud.showToast(`LAP ${this.playerLap} / ${this.config.laps}`,"gold"))}if(this.playerProgress=this.playerLap===1&&!this.passedHalfway&&this.playerU>.9?this.playerU-1:this.playerLap-1+this.playerU,!this.finished&&this.boostPadCooldown<=0){for(const p of e.boostPads)if(Math.hypot(this.taxi.root.position.x-p.x,this.taxi.root.position.z-p.z)<5.6){this.boostPadCooldown=1,this.taxi.triggerExternalBoost(1.15),this.audio.playBoostWhoosh(),this.cameraRig.addShake(.28),this.gameState.addComboScore("BOOST PAD",150,"cyan");break}}if(this.updateRivals(t,e),n.driftIntensity>.16&&n.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,this.particles.emitDriftSmoke(n.rearLeftWorld.x,n.rearLeftWorld.y,n.rearLeftWorld.z,this.taxi.vx,this.taxi.vz,n.driftIntensity),this.particles.emitDriftSmoke(n.rearRightWorld.x,n.rearRightWorld.y,n.rearRightWorld.z,this.taxi.vx,this.taxi.vz,n.driftIntensity);else this.smokeTimer=0;this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.16,this.updateStreetlightPool()),this.audio.updateVehicleAudio(n.speedKmh,Math.max(i.throttle,i.brake),n.driftIntensity,!0,n.isBoosting,n.rpm,s.enginePitchScale,this.taxi.vehicleId),this.cameraRig.updateChase(t,this.taxi.root.position,this.taxi.heading,n.speedMs,n.isBoosting,this.taxi.vx,this.taxi.vz),this.hud.updateRace(this.getSnapshot())}updateRivals(t,e){const i=this.taxi.root.position.x,n=this.taxi.root.position.z;for(const s of this.rivals){s.laneTimer-=t,s.laneTimer<=0&&(s.laneTimer=2+Math.random()*2.5,s.targetLane=(Math.random()-.5)*(e.halfWidth*1.15)),s.laneOffset+=(s.targetLane-s.laneOffset)*(1-Math.exp(-2.4*t));const o=this.sampleAt(s.u),r=this.sampleAt(s.u+.025),l=Math.max(.58,1-r.curvature*1.15),c=s.u>.9&&s.lap===1&&s.speed<2?s.u-1:s.lap-1+s.u,h=this.playerProgress-c,d=Math.max(.84,Math.min(1.16,1+h*.45)),u=s.basePace*l*d;s.speed+=(u-s.speed)*(1-Math.exp(-2.5*t));const p=s.u;s.u=(s.u+s.speed*t/e.totalLength)%1,p>.85&&s.u<.15&&s.lap++,s.x=o.point.x+o.right.x*s.laneOffset,s.z=o.point.z+o.right.z*s.laneOffset,s.heading=o.heading,s.visual.group.position.set(s.x,0,s.z),s.visual.group.rotation.y=s.heading;const g=s.speed*t/.39;for(const y of s.visual.wheelSpinMeshes)y.rotation.x+=g;const x=i-s.x,m=n-s.z,f=Math.hypot(x,m);if(f>.01&&f<2.8){const y=(2.8-f)*.5;this.taxi.root.position.x+=x/f*y,this.taxi.root.position.z+=m/f*y,this.taxi.vx+=x/f*3.5,this.taxi.vz+=m/f*3.5,this.cameraRig.addShake(.18)}}}updateStreetlightPool(){const t=this.track;if(!t||t.lamps.length===0)return;const e=this.taxi.root.position.x,i=this.taxi.root.position.z,n=t.lamps.map(s=>({l:s,d:(s.x-e)*(s.x-e)+(s.z-i)*(s.z-i)})).sort((s,o)=>s.d-o.d);for(let s=0;s<this.streetLightPool.length;s++){const o=n[s];o&&this.streetLightPool[s].position.set(o.l.x,o.l.y,o.l.z)}}}function es(a){const t=Math.floor(a/60),e=a-t*60;return`${String(t).padStart(2,"0")}:${e<10?"0":""}${e.toFixed(2)}`}class Nv{root;gameState;titleScreen;hudLayer;teaserScreen;flatlinedScreen;endingScreen;cookieToastEl;cookieTextEl;endingCashEl;endingTimeEl;endingRatingEl;damageFlashEl;cookieIdx=0;ratingValueEl;ratingTagEl;starEls=[];cashEl;fareProgressEl;objectiveBadgeEl;objectiveTextEl;compassCardEl;compassArrowEl;compassLabelEl;compassDistEl;timerPillEl;slowdownPillEl;contextPromptEl;bossBarEl;bossNameEl;bossHpFillEl;bossHpTextEl;flatlinedHintEl;flatlinedBtnEl;actPillEl;audioPillEl;speedPanelEl;speedNumEl;speedFillEl;vehicleTagEl;gearBadgeEl;rpmFillEl;nitroFillEl;nitroLabelEl;driftBadgeEl;storyTopLeftEl;freeRoamPanelEl;frCarNameEl;frDrivetrainEl;frTopSpeedEl;frCamLabelEl;radioWidgetEl;radioTitleEl;radioSubtitleEl;radioPlayBtnEl;radioEqEl;radioVolInputEl;radioFileInputEl;radioYtMountEl;radioYtBarEl;radioYtInputEl;radioModeEls=[];comboBadgeEl;comboMultEl;comboFillEl;popupStackEl;overdriveBadgeEl;controlsHintEl;titleTaglineEl;statSpeedEl;statAccelEl;statDriftEl;carPillEls=[];menuTabBtns=[];menuTabPanels=[];storyActBtns=[];raceTrackCards=[];raceLapBtns=[];raceDiffBtns=[];settingsDrawerEl;fpsBadgeEl;racePanelEl;racePosEl;raceLapEl;raceTimerEl;raceBestEl;raceSplitEl;raceTrackNameEl;raceCountdownEl;minimapCanvasEl;raceFinishScreenEl;rfRankEl;rfTotalEl;rfBestEl;rfRecordEl;setPresetBtns=[];setCamBtns=[];setMasterInput;setSfxInput;setMusicInput;setSteerInput;setMasterVal;setSfxVal;setMusicVal;setSteerVal;setRadioToggle;setMinimapToggle;setSpeedoToggle;setPopupsToggle;setFpsToggle;selectedStoryAct="ACT1_TAXI";selectedRaceConfig={trackId:"midnight_circuit",laps:3,difficulty:"MEDIUM"};cachedSettings=null;currentState="MENU";crosshairEl;hitmarkerEl;combatPanelEl;hpValEl;hpFillEl;ammoNumEl;reloadBadgeEl;targetsValEl;toastEl;dialogueBoxEl;dialogueSpeakerEl;dialogueLineEl;teaserEyebrowEl;teaserTitleEl;teaserCopyEl;teaserHintEl;replayBtnEl;summaryCashEl;summaryRatingEl;summaryWeirdEl;toastTimeout;dialogueTimeout;ratingFlashTimeout;hitmarkerTimeout;damageTimeout;constructor(t,e,i){this.root=t,this.gameState=e;const n=fi.map((c,h)=>`<button type="button" class="car-pill${h===0?" active":""}" data-car-id="${c.id}" style="--car-accent:${c.accentHex}">${c.shortName}</button>`).join(""),s=jr.map((c,h)=>{const d=Jr(c.id);return`<button type="button" class="track-card${h===0?" active":""}" data-track-id="${c.id}" style="--track-accent:${c.accentHex}">
        <div class="track-card-top">
          <span class="track-name">${c.name}</span>
          <span class="track-len">${c.lengthHint}</span>
        </div>
        <div class="track-sub">${c.subtitle}</div>
        <div class="track-best" data-track-best="${c.id}">BEST ${d!==null?es(d):"--:--.--"}</div>
      </button>`}).join("");this.root.innerHTML=`
      <div class="vignette"></div>
      <div class="damage-flash" data-el="damageFlash"></div>

      <!-- MINIMALIST MAIN MENU OVERLAY -->
      <section class="overlay-screen title-screen minimal-menu" data-screen="title">
        <div class="menu-topbar">
          <div class="menu-brand">
            <div class="menu-eyebrow">Noir Racing &bull; Night Shift</div>
            <h1 class="menu-logo">FIVE STARS <span class="or-die">OR DIE</span></h1>
          </div>
          <button type="button" class="menu-icon-btn" data-action="openSettings">&#9881; SETTINGS</button>
        </div>

        <div class="menu-bottom-dock">
          <!-- Mode Selector Panel (Bottom-Left) -->
          <div class="hud-panel menu-mode-panel">
            <div class="mode-tabs">
              <button type="button" class="mode-tab active" data-menu-tab="story">STORY</button>
              <button type="button" class="mode-tab" data-menu-tab="race">RACE</button>
              <button type="button" class="mode-tab" data-menu-tab="freeroam">FREE ROAM</button>
            </div>

            <div class="mode-pane" data-menu-pane="story">
              <div class="mode-copy">Four-act noir rampage: taxi shift, hitman setup, UFO boss, glitch finale.</div>
              <div class="act-pick-row">
                <button type="button" class="chip-btn active" data-story-act="ACT1_TAXI">ACT 1</button>
                <button type="button" class="chip-btn" data-story-act="ACT2_HITMAN">ACT 2</button>
                <button type="button" class="chip-btn" data-story-act="ACT3_UFO">ACT 3</button>
                <button type="button" class="chip-btn" data-story-act="ACT4_GLITCH">ACT 4</button>
              </div>
              <button type="button" class="noir-btn menu-play-btn" data-action="start">PLAY STORY</button>
            </div>

            <div class="mode-pane hidden" data-menu-pane="race">
              <div class="track-grid">${s}</div>
              <div class="race-opts-row">
                <div class="opt-group">
                  <span class="opt-label">LAPS</span>
                  <button type="button" class="chip-btn" data-race-lap="1">1</button>
                  <button type="button" class="chip-btn active" data-race-lap="3">3</button>
                  <button type="button" class="chip-btn" data-race-lap="5">5</button>
                </div>
                <div class="opt-group">
                  <span class="opt-label">AI</span>
                  <button type="button" class="chip-btn" data-race-diff="EASY">EASY</button>
                  <button type="button" class="chip-btn active" data-race-diff="MEDIUM">MED</button>
                  <button type="button" class="chip-btn" data-race-diff="HARD">HARD</button>
                </div>
              </div>
              <button type="button" class="noir-btn freeroam-btn menu-play-btn" data-action="startRace">START RACE</button>
            </div>

            <div class="mode-pane hidden" data-menu-pane="freeroam">
              <div class="mode-copy">Open rainy streets, 24 traffic cars, drift combos, boost &amp; your own radio playlist.</div>
              <button type="button" class="noir-btn freeroam-btn menu-play-btn" data-action="freeroam">ENTER FREE ROAM</button>
            </div>
          </div>

          <!-- Garage Bar with Stat Bars (Bottom-Right) -->
          <div class="hud-panel menu-garage-panel">
            <div class="garage-header">
              <span class="garage-label">GARAGE</span>
              <span class="garage-tagline" data-el="titleTagline">${fi[0].tagline}</span>
            </div>
            <div class="car-pills-row compact">${n}</div>
            <div class="car-stats-grid">
              <div class="car-stat"><span>SPEED</span><div class="stat-track"><div class="stat-fill speed" data-el="statSpeed" style="width:${fi[0].stats.speed}%"></div></div></div>
              <div class="car-stat"><span>ACCEL</span><div class="stat-track"><div class="stat-fill accel" data-el="statAccel" style="width:${fi[0].stats.accel}%"></div></div></div>
              <div class="car-stat"><span>DRIFT</span><div class="stat-track"><div class="stat-fill drift" data-el="statDrift" style="width:${fi[0].stats.drift}%"></div></div></div>
            </div>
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
          <div class="hud-top-right-row">
            <div class="fps-pill hidden" data-el="fpsBadge">60 FPS</div>
            <div class="hud-panel act-pill" data-el="actPill">ACT I &bull; NOIR TAXI</div>
            <button type="button" class="hud-gear-btn" data-action="openSettingsHud" title="Settings">&#9881;</button>
          </div>
          <div class="audio-pill" data-el="audio">SOUND ON [M]</div>
          <canvas width="144" height="144" class="minimap-canvas hidden" data-el="minimapCanvas"></canvas>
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

        <div class="hud-panel hud-race-panel hidden" data-el="racePanel">
          <div class="fr-header">
            <div>
              <div class="race-pos-big" data-el="racePos">1 / 4</div>
              <div class="fr-drivetrain" data-el="raceTrackName">MIDNIGHT CIRCUIT</div>
            </div>
            <button type="button" class="fr-menu-btn" data-action="raceMenu">MENU</button>
          </div>
          <div class="race-metrics">
            <div><span>LAP</span><strong data-el="raceLap">1 / 3</strong></div>
            <div><span>TIME</span><strong data-el="raceTimer">00:00.00</strong></div>
            <div><span>BEST</span><strong data-el="raceBest">--:--.--</strong></div>
            <div class="race-split" data-el="raceSplit"></div>
          </div>
        </div>

        <div class="race-countdown hidden" data-el="raceCountdown">3</div>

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
      <!-- RACE FINISH OVERLAY -->
      <section class="overlay-screen teaser-screen hidden" data-screen="raceFinish">
        <div class="teaser-card race-finish-card">
          <div class="teaser-eyebrow">Checkered Flag</div>
          <h2 class="teaser-title" data-el="rfRank">1ST PLACE</h2>
          <div class="record-badge hidden" data-el="rfRecord">NEW LAP RECORD</div>
          <div class="teaser-summary">
            <div class="summary-item">
              <span class="summary-label">Total Time</span>
              <span class="summary-val" data-el="rfTotal">00:00.00</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Best Lap</span>
              <span class="summary-val" data-el="rfBest">--:--.--</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Racers</span>
              <span class="summary-val">4 CARS</span>
            </div>
          </div>
          <div class="ending-actions">
            <button type="button" class="noir-btn" data-action="raceAgain">Race Again</button>
            <button type="button" class="noir-btn freeroam-btn" data-action="switchTrack">Switch Track</button>
            <button type="button" class="noir-btn secondary-btn" data-action="rfMenu">Menu</button>
          </div>
        </div>
      </section>

      <!-- PERSISTENT SETTINGS DRAWER -->
      <aside class="settings-drawer hidden" data-screen="settings">
        <div class="settings-head">
          <div>
            <div class="settings-eyebrow">Preferences</div>
            <h3>SETTINGS</h3>
          </div>
          <button type="button" class="fr-menu-btn" data-action="closeSettings">CLOSE</button>
        </div>

        <div class="settings-section">
          <div class="settings-label">Graphics Preset</div>
          <div class="chip-row">
            <button type="button" class="chip-btn" data-set-preset="LOW">LOW</button>
            <button type="button" class="chip-btn" data-set-preset="MEDIUM">MEDIUM</button>
            <button type="button" class="chip-btn" data-set-preset="HIGH">HIGH</button>
          </div>
        </div>

        <div class="settings-section">
          <div class="settings-label">Audio Balance</div>
          <label class="slider-row"><span>Master</span><input type="range" min="0" max="100" data-el="setMaster" /><strong data-el="setMasterVal">88%</strong></label>
          <label class="slider-row"><span>Engine / SFX</span><input type="range" min="0" max="100" data-el="setSfx" /><strong data-el="setSfxVal">72%</strong></label>
          <label class="slider-row"><span>Radio / Music</span><input type="range" min="0" max="100" data-el="setMusic" /><strong data-el="setMusicVal">95%</strong></label>
        </div>

        <div class="settings-section">
          <div class="settings-label">HUD Visibility</div>
          <div class="toggle-grid">
            <label class="toggle-item"><input type="checkbox" data-el="setShowRadio" /><span>Radio</span></label>
            <label class="toggle-item"><input type="checkbox" data-el="setShowMinimap" /><span>Minimap</span></label>
            <label class="toggle-item"><input type="checkbox" data-el="setShowSpeedo" /><span>Speedometer</span></label>
            <label class="toggle-item"><input type="checkbox" data-el="setShowPopups" /><span>Combo Pop-ups</span></label>
            <label class="toggle-item"><input type="checkbox" data-el="setShowFps" /><span>FPS Counter</span></label>
          </div>
        </div>

        <div class="settings-section">
          <div class="settings-label">Default Camera</div>
          <div class="chip-row">
            <button type="button" class="chip-btn" data-set-cam="CHASE_CLOSE">CLOSE</button>
            <button type="button" class="chip-btn" data-set-cam="CHASE_FAR">FAR</button>
            <button type="button" class="chip-btn" data-set-cam="HOOD">HOOD</button>
          </div>
          <label class="slider-row"><span>Steering</span><input type="range" min="60" max="150" data-el="setSteer" /><strong data-el="setSteerVal">100%</strong></label>
        </div>

        <button type="button" class="noir-btn secondary-btn settings-reset-btn" data-action="resetSettings">Reset Defaults</button>
      </aside>
    `,this.titleScreen=this.q('[data-screen="title"]'),this.hudLayer=this.q('[data-screen="hud"]'),this.teaserScreen=this.q('[data-screen="teaser"]'),this.flatlinedScreen=this.q('[data-screen="flatlined"]'),this.endingScreen=this.q('[data-screen="ending"]'),this.cookieToastEl=this.q('[data-el="cookieToast"]'),this.cookieTextEl=this.q('[data-el="cookieText"]'),this.endingCashEl=this.q('[data-el="endingCash"]'),this.endingTimeEl=this.q('[data-el="endingTime"]'),this.endingRatingEl=this.q('[data-el="endingRating"]'),this.damageFlashEl=this.q('[data-el="damageFlash"]'),this.ratingValueEl=this.q('[data-el="rating"]'),this.ratingTagEl=this.q('[data-el="ratingTag"]');const o=this.q('[data-el="stars"]');this.starEls=Array.from(o.querySelectorAll(".star")),this.cashEl=this.q('[data-el="cash"]'),this.fareProgressEl=this.q('[data-el="fares"]'),this.objectiveBadgeEl=this.q('[data-el="objBadge"]'),this.objectiveTextEl=this.q('[data-el="objText"]'),this.compassCardEl=this.q('[data-el="compassCard"]'),this.compassArrowEl=this.q('[data-el="compassArrow"]'),this.compassLabelEl=this.q('[data-el="compassLabel"]'),this.compassDistEl=this.q('[data-el="compassDist"]'),this.timerPillEl=this.q('[data-el="timer"]'),this.slowdownPillEl=this.q('[data-el="slowdown"]'),this.bossBarEl=this.q('[data-el="bossBar"]'),this.bossNameEl=this.q('[data-el="bossName"]'),this.bossHpFillEl=this.q('[data-el="bossHpFill"]'),this.bossHpTextEl=this.q('[data-el="bossHpText"]'),this.contextPromptEl=this.q('[data-el="contextPrompt"]'),this.flatlinedHintEl=this.q('[data-el="flatlinedHint"]'),this.flatlinedBtnEl=this.q('[data-action="retry"]'),this.actPillEl=this.q('[data-el="actPill"]'),this.audioPillEl=this.q('[data-el="audio"]'),this.speedPanelEl=this.q('[data-el="speedPanel"]'),this.speedNumEl=this.q('[data-el="speedNum"]'),this.speedFillEl=this.q('[data-el="speedFill"]'),this.vehicleTagEl=this.q('[data-el="vehicleTag"]'),this.gearBadgeEl=this.q('[data-el="gearBadge"]'),this.rpmFillEl=this.q('[data-el="rpmFill"]'),this.nitroFillEl=this.q('[data-el="nitroFill"]'),this.nitroLabelEl=this.q('[data-el="nitroLabel"]'),this.driftBadgeEl=this.q('[data-el="drift"]'),this.storyTopLeftEl=this.q('[data-el="storyTopLeft"]'),this.freeRoamPanelEl=this.q('[data-el="freeRoamPanel"]'),this.frCarNameEl=this.q('[data-el="frCarName"]'),this.frDrivetrainEl=this.q('[data-el="frDrivetrain"]'),this.frTopSpeedEl=this.q('[data-el="frTopSpeed"]'),this.frCamLabelEl=this.q('[data-el="frCamLabel"]'),this.radioWidgetEl=this.q('[data-el="radioWidget"]'),this.radioTitleEl=this.q('[data-el="radioTitle"]'),this.radioSubtitleEl=this.q('[data-el="radioSubtitle"]'),this.radioPlayBtnEl=this.q('[data-el="radioPlayBtn"]'),this.radioEqEl=this.q('[data-el="radioEq"]'),this.radioVolInputEl=this.q('[data-el="radioVol"]'),this.radioFileInputEl=this.q('[data-el="radioFileInput"]'),this.radioYtMountEl=this.q('[data-el="radioYtMount"]'),this.radioYtBarEl=this.q('[data-el="radioYtBar"]'),this.radioYtInputEl=this.q('[data-el="radioYtInput"]'),this.radioModeEls=Array.from(this.root.querySelectorAll(".radio-mode-pill")),this.comboBadgeEl=this.q('[data-el="comboBadge"]'),this.comboMultEl=this.q('[data-el="comboMult"]'),this.comboFillEl=this.q('[data-el="comboFill"]'),this.popupStackEl=this.q('[data-el="popupStack"]'),this.overdriveBadgeEl=this.q('[data-el="overdriveBadge"]'),this.controlsHintEl=this.q('[data-el="controlsHint"]'),this.titleTaglineEl=this.q('[data-el="titleTagline"]'),this.statSpeedEl=this.q('[data-el="statSpeed"]'),this.statAccelEl=this.q('[data-el="statAccel"]'),this.statDriftEl=this.q('[data-el="statDrift"]'),this.carPillEls=Array.from(this.root.querySelectorAll(".car-pill")),this.menuTabBtns=Array.from(this.root.querySelectorAll(".mode-tab")),this.menuTabPanels=Array.from(this.root.querySelectorAll(".mode-pane")),this.storyActBtns=Array.from(this.root.querySelectorAll("[data-story-act]")),this.raceTrackCards=Array.from(this.root.querySelectorAll("[data-track-id]")),this.raceLapBtns=Array.from(this.root.querySelectorAll("[data-race-lap]")),this.raceDiffBtns=Array.from(this.root.querySelectorAll("[data-race-diff]")),this.settingsDrawerEl=this.q('[data-screen="settings"]'),this.fpsBadgeEl=this.q('[data-el="fpsBadge"]'),this.racePanelEl=this.q('[data-el="racePanel"]'),this.racePosEl=this.q('[data-el="racePos"]'),this.raceLapEl=this.q('[data-el="raceLap"]'),this.raceTimerEl=this.q('[data-el="raceTimer"]'),this.raceBestEl=this.q('[data-el="raceBest"]'),this.raceSplitEl=this.q('[data-el="raceSplit"]'),this.raceTrackNameEl=this.q('[data-el="raceTrackName"]'),this.raceCountdownEl=this.q('[data-el="raceCountdown"]'),this.minimapCanvasEl=this.q('[data-el="minimapCanvas"]'),this.raceFinishScreenEl=this.q('[data-screen="raceFinish"]'),this.rfRankEl=this.q('[data-el="rfRank"]'),this.rfTotalEl=this.q('[data-el="rfTotal"]'),this.rfBestEl=this.q('[data-el="rfBest"]'),this.rfRecordEl=this.q('[data-el="rfRecord"]'),this.setPresetBtns=Array.from(this.root.querySelectorAll("[data-set-preset]")),this.setCamBtns=Array.from(this.root.querySelectorAll("[data-set-cam]")),this.setMasterInput=this.q('[data-el="setMaster"]'),this.setSfxInput=this.q('[data-el="setSfx"]'),this.setMusicInput=this.q('[data-el="setMusic"]'),this.setSteerInput=this.q('[data-el="setSteer"]'),this.setMasterVal=this.q('[data-el="setMasterVal"]'),this.setSfxVal=this.q('[data-el="setSfxVal"]'),this.setMusicVal=this.q('[data-el="setMusicVal"]'),this.setSteerVal=this.q('[data-el="setSteerVal"]'),this.setRadioToggle=this.q('[data-el="setShowRadio"]'),this.setMinimapToggle=this.q('[data-el="setShowMinimap"]'),this.setSpeedoToggle=this.q('[data-el="setShowSpeedo"]'),this.setPopupsToggle=this.q('[data-el="setShowPopups"]'),this.setFpsToggle=this.q('[data-el="setShowFps"]'),this.crosshairEl=this.q('[data-el="crosshair"]'),this.hitmarkerEl=this.q('[data-el="hitmarker"]'),this.combatPanelEl=this.q('[data-el="combatPanel"]'),this.hpValEl=this.q('[data-el="hpVal"]'),this.hpFillEl=this.q('[data-el="hpFill"]'),this.ammoNumEl=this.q('[data-el="ammoNum"]'),this.reloadBadgeEl=this.q('[data-el="reloadBadge"]'),this.targetsValEl=this.q('[data-el="targetsVal"]'),this.toastEl=this.q('[data-el="toast"]'),this.dialogueBoxEl=this.q('[data-el="dialogueBox"]'),this.dialogueSpeakerEl=this.q('[data-el="dialogueSpeaker"]'),this.dialogueLineEl=this.q('[data-el="dialogueLine"]'),this.teaserEyebrowEl=this.q('[data-el="teaserEyebrow"]'),this.teaserTitleEl=this.q('[data-el="teaserTitle"]'),this.teaserCopyEl=this.q('[data-el="teaserCopy"]'),this.teaserHintEl=this.q('[data-el="teaserHint"]'),this.replayBtnEl=this.q('[data-action="replay"]'),this.summaryCashEl=this.q('[data-el="summaryCash"]'),this.summaryRatingEl=this.q('[data-el="summaryRating"]'),this.summaryWeirdEl=this.q('[data-el="summaryWeird"]'),this.q('[data-action="start"]').addEventListener("click",()=>{i.onStartAct(this.selectedStoryAct)}),this.q('[data-action="startRace"]').addEventListener("click",()=>{i.onStartRace({...this.selectedRaceConfig})}),this.q('[data-action="freeroam"]').addEventListener("click",i.onStartFreeRoam),this.q('[data-action="frMenu"]').addEventListener("click",i.onReturnToMenu),this.q('[data-action="raceMenu"]').addEventListener("click",i.onReturnToMenu),this.q('[data-action="rfMenu"]').addEventListener("click",i.onReturnToMenu),this.q('[data-action="raceAgain"]').addEventListener("click",()=>{this.raceFinishScreenEl.classList.add("hidden"),i.onReplayAct()}),this.q('[data-action="switchTrack"]').addEventListener("click",()=>{this.selectedRaceConfig.trackId=this.selectedRaceConfig.trackId==="midnight_circuit"?"harbor_touge":"midnight_circuit",this.syncRacePickers(),this.raceFinishScreenEl.classList.add("hidden"),i.onStartRace({...this.selectedRaceConfig})});for(const c of this.menuTabBtns)c.addEventListener("click",()=>{const h=c.getAttribute("data-menu-tab");for(const d of this.menuTabBtns)d.classList.toggle("active",d===c);for(const d of this.menuTabPanels)d.classList.toggle("hidden",d.getAttribute("data-menu-pane")!==h)});for(const c of this.storyActBtns)c.addEventListener("click",()=>{const h=c.getAttribute("data-story-act");this.selectedStoryAct=h;for(const d of this.storyActBtns)d.classList.toggle("active",d===c)});for(const c of this.raceTrackCards)c.addEventListener("click",()=>{const h=c.getAttribute("data-track-id");this.selectedRaceConfig.trackId=h,this.syncRacePickers()});for(const c of this.raceLapBtns)c.addEventListener("click",()=>{this.selectedRaceConfig.laps=Number(c.getAttribute("data-race-lap")),this.syncRacePickers()});for(const c of this.raceDiffBtns)c.addEventListener("click",()=>{this.selectedRaceConfig.difficulty=c.getAttribute("data-race-diff"),this.syncRacePickers()});const r=c=>{const h=c??this.settingsDrawerEl.classList.contains("hidden");this.settingsDrawerEl.classList.toggle("hidden",!h)};this.q('[data-action="openSettings"]').addEventListener("click",()=>r(!0)),this.q('[data-action="openSettingsHud"]').addEventListener("click",()=>r()),this.q('[data-action="closeSettings"]').addEventListener("click",()=>r(!1)),this.q('[data-action="resetSettings"]').addEventListener("click",i.onSettingsReset);for(const c of this.setPresetBtns)c.addEventListener("click",()=>{i.onSettingsChange({graphics:c.getAttribute("data-set-preset")})});for(const c of this.setCamBtns)c.addEventListener("click",()=>{i.onSettingsChange({defaultCamera:c.getAttribute("data-set-cam")})});this.setMasterInput.addEventListener("input",()=>i.onSettingsChange({masterVolume:Number(this.setMasterInput.value)/100})),this.setSfxInput.addEventListener("input",()=>i.onSettingsChange({sfxVolume:Number(this.setSfxInput.value)/100})),this.setMusicInput.addEventListener("input",()=>i.onSettingsChange({musicVolume:Number(this.setMusicInput.value)/100})),this.setSteerInput.addEventListener("input",()=>i.onSettingsChange({steerSensitivity:Number(this.setSteerInput.value)/100})),this.setRadioToggle.addEventListener("change",()=>i.onSettingsChange({showRadio:this.setRadioToggle.checked})),this.setMinimapToggle.addEventListener("change",()=>i.onSettingsChange({showMinimap:this.setMinimapToggle.checked})),this.setSpeedoToggle.addEventListener("change",()=>i.onSettingsChange({showSpeedometer:this.setSpeedoToggle.checked})),this.setPopupsToggle.addEventListener("change",()=>i.onSettingsChange({showPopups:this.setPopupsToggle.checked})),this.setFpsToggle.addEventListener("change",()=>i.onSettingsChange({showFps:this.setFpsToggle.checked})),this.replayBtnEl.addEventListener("click",i.onReplayAct),this.q('[data-action="retry"]').addEventListener("click",i.onReplayAct),this.q('[data-action="replayEnding"]').addEventListener("click",i.onReplayAct),this.q('[data-action="backMenu"]').addEventListener("click",i.onReturnToMenu),this.q('[data-action="acceptCookies"]').addEventListener("click",()=>{i.onAcceptCookies(),this.cycleCookieCopy()});for(const c of this.carPillEls)c.addEventListener("click",()=>{const h=c.getAttribute("data-car-id");h&&i.onSelectVehicle(h)});this.q('[data-action="radioPrev"]').addEventListener("click",i.onRadioPrev),this.q('[data-action="radioToggle"]').addEventListener("click",i.onRadioToggle),this.q('[data-action="radioNext"]').addEventListener("click",i.onRadioNext),this.radioVolInputEl.addEventListener("input",()=>{i.onRadioVolume(Number(this.radioVolInputEl.value)/100)}),this.q('[data-action="radioAdd"]').addEventListener("click",()=>{this.radioFileInputEl.click()}),this.radioFileInputEl.addEventListener("change",()=>{this.radioFileInputEl.files&&this.radioFileInputEl.files.length>0&&(i.onRadioFiles(this.radioFileInputEl.files),this.radioFileInputEl.value="")});for(const c of this.radioModeEls)c.addEventListener("click",()=>{const h=c.getAttribute("data-radio-mode");h&&i.onRadioMode(h)});const l=()=>{const c=this.radioYtInputEl.value.trim();c&&(i.onRadioYouTubeUrl(c),this.radioYtInputEl.value="",this.radioYtInputEl.blur())};this.q('[data-action="radioYtLoad"]').addEventListener("click",l),this.radioYtInputEl.addEventListener("keydown",c=>{c.key==="Enter"?(c.preventDefault(),l()):c.key==="Escape"&&this.radioYtInputEl.blur()}),this.bindEvents()}q(t){const e=this.root.querySelector(t);if(!e)throw new Error(`Missing HUD element: ${t}`);return e}bindEvents(){this.gameState.events.on("state:change",({to:t,teaserTarget:e})=>{this.syncScreens(t,e)}),this.gameState.events.on("fare:dialogue",({speaker:t,line:e})=>{this.showDialogue(t,e)}),this.gameState.events.on("hud:toast",({text:t,tone:e})=>{this.showToast(t,e??"info")}),this.gameState.events.on("audio:mute",({muted:t})=>{this.audioPillEl.textContent=t?"MUTED [M]":"SOUND ON [M]",this.audioPillEl.classList.toggle("muted",t)}),this.gameState.events.on("fare:dropoff",({ratingDelta:t})=>{t>0&&this.flashRating("boost"),this.renderStats()}),this.gameState.events.on("act:restart",()=>{this.clearTransients(),this.renderStats()}),this.gameState.events.on("combo:popup",({label:t,points:e,combo:i,tone:n})=>{this.spawnArcadePopup(`${t} +${e}`,i,n)})}spawnArcadePopup(t,e,i){if(this.cachedSettings&&!this.cachedSettings.showPopups)return;const n=document.createElement("div");for(n.className=`arcade-popup ${i}`,n.textContent=e>=2?`${t} (x${e})`:t,this.popupStackEl.prepend(n);this.popupStackEl.children.length>4;)this.popupStackEl.lastElementChild?.remove();window.setTimeout(()=>n.remove(),1250)}updateNitroBar(t,e){const i=Math.max(0,Math.min(100,t*100));this.nitroFillEl.style.width=`${i.toFixed(1)}%`,this.nitroFillEl.classList.toggle("boosting",e),this.nitroFillEl.classList.toggle("ready",!e&&t>=.25),this.nitroLabelEl.textContent=e?"TURBO BOOST!":t>=.25?"NITRO [SHIFT]":"CHARGING [SPACE]",this.nitroLabelEl.classList.toggle("boosting",e)}updateComboDisplay(){const t=this.gameState.combo,e=this.gameState.comboTimer,i=e>0&&t>=1;if(this.comboBadgeEl.classList.toggle("hidden",!i),!i)return;this.comboMultEl.textContent=`x${t}`;const n=Math.max(0,Math.min(100,e/this.gameState.comboMaxTime*100));this.comboFillEl.style.width=`${n.toFixed(1)}%`}flashRating(t){this.ratingValueEl.classList.remove("hurt","boost"),this.ratingValueEl.offsetWidth,this.ratingValueEl.classList.add(t),window.clearTimeout(this.ratingFlashTimeout),this.ratingFlashTimeout=window.setTimeout(()=>{this.ratingValueEl.classList.remove("hurt","boost")},520)}showToast(t,e="info"){this.toastEl.textContent=t,this.toastEl.className=`toast-banner visible ${e}`,window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.remove("visible")},3100)}showDialogue(t,e){this.dialogueSpeakerEl.textContent=t,this.dialogueLineEl.textContent=e,this.dialogueBoxEl.classList.add("visible"),window.clearTimeout(this.dialogueTimeout),this.dialogueTimeout=window.setTimeout(()=>{this.dialogueBoxEl.classList.remove("visible")},5200)}clearTransients(){window.clearTimeout(this.toastTimeout),window.clearTimeout(this.dialogueTimeout),this.toastEl.classList.remove("visible"),this.dialogueBoxEl.classList.remove("visible")}setActiveVehicleUI(t){const e=fi.find(i=>i.id===t)??fi[0];this.titleTaglineEl.textContent=e.tagline,this.statSpeedEl.style.width=`${e.stats.speed}%`,this.statAccelEl.style.width=`${e.stats.accel}%`,this.statDriftEl.style.width=`${e.stats.drift}%`,this.vehicleTagEl.textContent=e.shortName,this.frCarNameEl.textContent=e.name,this.frDrivetrainEl.textContent=e.drivetrain;for(const i of this.carPillEls)i.classList.toggle("active",i.getAttribute("data-car-id")===t)}syncRacePickers(){for(const t of this.raceTrackCards){const e=t.getAttribute("data-track-id");t.classList.toggle("active",e===this.selectedRaceConfig.trackId);const i=t.querySelector("[data-track-best]"),n=Jr(e);i&&(i.textContent=`BEST ${n!==null?es(n):"--:--.--"}`)}for(const t of this.raceLapBtns)t.classList.toggle("active",Number(t.getAttribute("data-race-lap"))===this.selectedRaceConfig.laps);for(const t of this.raceDiffBtns)t.classList.toggle("active",t.getAttribute("data-race-diff")===this.selectedRaceConfig.difficulty)}applySettings(t){this.cachedSettings=t;for(const e of this.setPresetBtns)e.classList.toggle("active",e.getAttribute("data-set-preset")===t.graphics);for(const e of this.setCamBtns)e.classList.toggle("active",e.getAttribute("data-set-cam")===t.defaultCamera);this.setMasterInput.value=String(Math.round(t.masterVolume*100)),this.setSfxInput.value=String(Math.round(t.sfxVolume*100)),this.setMusicInput.value=String(Math.round(t.musicVolume*100)),this.setSteerInput.value=String(Math.round(t.steerSensitivity*100)),this.setMasterVal.textContent=`${Math.round(t.masterVolume*100)}%`,this.setSfxVal.textContent=`${Math.round(t.sfxVolume*100)}%`,this.setMusicVal.textContent=`${Math.round(t.musicVolume*100)}%`,this.setSteerVal.textContent=`${Math.round(t.steerSensitivity*100)}%`,this.setRadioToggle.checked=t.showRadio,this.setMinimapToggle.checked=t.showMinimap,this.setSpeedoToggle.checked=t.showSpeedometer,this.setPopupsToggle.checked=t.showPopups,this.setFpsToggle.checked=t.showFps,this.fpsBadgeEl.classList.toggle("hidden",!t.showFps),this.radioWidgetEl.classList.toggle("settings-hidden",!t.showRadio),this.speedPanelEl.classList.toggle("settings-hidden",!t.showSpeedometer),this.popupStackEl.classList.toggle("hidden",!t.showPopups),this.currentState==="RACE"&&this.minimapCanvasEl.classList.toggle("hidden",!t.showMinimap)}updateFps(t){this.cachedSettings?.showFps&&(this.fpsBadgeEl.textContent=`${Math.round(t)} FPS`)}setRaceFinishVisible(t,e=1,i=0,n=null,s=!1){if(this.raceFinishScreenEl.classList.toggle("hidden",!t),!t)return;const o=e===1?"1ST PLACE":e===2?"2ND PLACE":e===3?"3RD PLACE":"4TH PLACE";this.rfRankEl.textContent=o,this.rfTotalEl.textContent=es(i),this.rfBestEl.textContent=n!==null?es(n):"--:--.--",this.rfRecordEl.classList.toggle("hidden",!s),this.syncRacePickers()}updateRace(t){if(this.updateComboDisplay(),this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/(t.vehicle.maxDisplayKmh*1.24)*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting),this.updateGearRpm(t.gear,t.rpm,t.vehicle.shortName),this.racePosEl.textContent=`${t.position} / ${t.totalRacers}`,this.raceTrackNameEl.textContent=t.trackName.toUpperCase(),this.raceLapEl.textContent=`${t.lap} / ${t.totalLaps}`,this.raceTimerEl.textContent=es(t.lapTimeSec),this.raceBestEl.textContent=t.bestLapSec!==null?es(t.bestLapSec):"--:--.--",t.splitDeltaSec!==null){const e=t.splitDeltaSec<=0?"":"+";this.raceSplitEl.textContent=`${e}${t.splitDeltaSec.toFixed(2)}s`,this.raceSplitEl.className=`race-split ${t.splitDeltaSec<=0?"ahead":"behind"}`}else this.raceSplitEl.textContent="";this.raceCountdownEl.classList.toggle("hidden",!t.countdownText),t.countdownText&&(this.raceCountdownEl.textContent=t.countdownText,this.raceCountdownEl.classList.toggle("go",t.countdownText==="GO!")),!this.cachedSettings||this.cachedSettings.showMinimap?(this.minimapCanvasEl.classList.remove("hidden"),this.drawMinimap(t.minimap)):this.minimapCanvasEl.classList.add("hidden")}drawMinimap(t){const e=this.minimapCanvasEl.getContext("2d");if(!e||t.points.length<2)return;const i=this.minimapCanvasEl.width,n=this.minimapCanvasEl.height;e.clearRect(0,0,i,n),e.fillStyle="rgba(6, 10, 20, 0.78)",e.fillRect(0,0,i,n),e.strokeStyle="rgba(53, 230, 255, 0.35)",e.lineWidth=1,e.strokeRect(.5,.5,i-1,n-1),e.beginPath(),t.points.forEach((s,o)=>{o===0?e.moveTo(s.x*i,s.y*n):e.lineTo(s.x*i,s.y*n)}),e.closePath(),e.strokeStyle="rgba(200, 220, 250, 0.52)",e.lineWidth=5,e.stroke(),e.strokeStyle="#35e6ff",e.lineWidth=2,e.stroke(),e.fillStyle="#f5b942",e.beginPath(),e.arc(t.points[0].x*i,t.points[0].y*n,3.2,0,Math.PI*2),e.fill();for(const s of t.rivals)e.fillStyle=s.color,e.beginPath(),e.arc(s.x*i,s.y*n,3.4,0,Math.PI*2),e.fill();e.fillStyle="#fff6df",e.strokeStyle="#ff3da6",e.lineWidth=1.5,e.beginPath(),e.arc(t.player.x*i,t.player.y*n,4.4,0,Math.PI*2),e.fill(),e.stroke()}getYouTubeMountElement(){return this.radioYtMountEl}updateRadioState(t){this.radioTitleEl.textContent=t.title,this.radioSubtitleEl.textContent=t.subtitle,this.radioPlayBtnEl.innerHTML=t.playing?"&#10074;&#10074;":"&#9654;",this.radioEqEl.classList.toggle("playing",t.playing&&!t.muted),this.radioVolInputEl.value=String(Math.round(t.volume*100)),this.radioYtBarEl.classList.toggle("hidden",t.mode!=="yt"),this.radioYtMountEl.classList.toggle("open",t.mode==="yt"&&t.ytActive);for(const e of this.radioModeEls)e.classList.toggle("active",e.getAttribute("data-radio-mode")===t.mode)}updateGearRpm(t,e,i){this.gearBadgeEl.textContent=`G${t}`;const n=Math.max(8,Math.min(100,e*100));this.rpmFillEl.style.width=`${n.toFixed(1)}%`,this.rpmFillEl.classList.toggle("redline",e>.84),i&&(this.vehicleTagEl.textContent=i)}updateFreeRoam(t){this.updateComboDisplay(),this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/t.vehicle.maxDisplayKmh*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting),this.updateGearRpm(t.gear,t.rpm,t.vehicle.shortName),this.frTopSpeedEl.textContent=`${Math.round(t.maxSpeedKmh)} KM/H`,this.frCamLabelEl.textContent=t.cameraModeLabel}syncScreens(t,e){this.currentState=t,this.titleScreen.classList.toggle("hidden",t!=="MENU"),t==="MENU"&&this.syncRacePickers();const i=t==="FREE_ROAM"||t==="RACE"||t==="ACT1_TAXI"||t==="ACT2_HITMAN"||t==="ACT3_UFO"||t==="ACT4_GLITCH";this.hudLayer.classList.toggle("hidden",!i);const n=t==="FREE_ROAM",s=t==="RACE";this.freeRoamPanelEl.classList.toggle("hidden",!n),this.racePanelEl.classList.toggle("hidden",!s),this.storyTopLeftEl.classList.toggle("hidden",n||s),this.radioWidgetEl.classList.toggle("hidden",!i),this.radioWidgetEl.classList.remove("fps-hidden"),this.minimapCanvasEl.classList.toggle("hidden",!s||(this.cachedSettings?!this.cachedSettings.showMinimap:!1)),this.raceCountdownEl.classList.add("hidden"),this.raceFinishScreenEl.classList.add("hidden");const o=t==="TRANSITION";if(this.teaserScreen.classList.toggle("hidden",!o),this.endingScreen.classList.toggle("hidden",t!=="ENDING"),this.flatlinedScreen.classList.add("hidden"),this.bossBarEl.classList.add("hidden"),t!=="ACT4_GLITCH"&&this.cookieToastEl.classList.add("hidden"),o&&(this.populateTeaser(e??t),this.summaryCashEl.textContent=`$${this.gameState.cash}`,this.summaryRatingEl.textContent=this.gameState.ratingOverride||`${this.gameState.rating.toFixed(1)} ★`,this.summaryWeirdEl.textContent=this.gameState.weirdness>=999?"MAX":`${this.gameState.weirdness} / 13`),t==="ENDING"){const r=this.gameState.getElapsedSeconds(),l=Math.floor(r/60),c=String(r%60).padStart(2,"0");this.endingCashEl.textContent=`$${this.gameState.cash}`,this.endingTimeEl.textContent=`${l}:${c}`,this.endingRatingEl.textContent="5.00 ★ / 0.00 ★"}s?(this.actPillEl.textContent="RACE MODE • NIGHT GP",this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; C Cam &bull; [ ] Radio &bull; R Restart",this.crosshairEl.classList.add("hidden"),this.combatPanelEl.classList.add("hidden"),this.speedPanelEl.classList.remove("hidden"),this.compassCardEl.classList.add("hidden"),this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.contextPromptEl.classList.remove("visible"),this.ratingTagEl.classList.add("hidden")):n?(this.actPillEl.textContent="FREE ROAM • MIDNIGHT CRUISE",this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; V Car &bull; C Cam &bull; [ ] Radio &bull; M Mute",this.crosshairEl.classList.add("hidden"),this.combatPanelEl.classList.add("hidden"),this.speedPanelEl.classList.remove("hidden"),this.compassCardEl.classList.add("hidden"),this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.contextPromptEl.classList.remove("visible"),this.ratingTagEl.classList.add("hidden")):t==="ACT1_TAXI"?(this.actPillEl.textContent="ACT I • NOIR TAXI",this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; V Car &bull; C Cam &bull; [ ] Radio &bull; N Next Act",this.crosshairEl.classList.add("hidden"),this.combatPanelEl.classList.add("hidden"),this.speedPanelEl.classList.remove("hidden"),this.compassCardEl.classList.remove("hidden"),this.contextPromptEl.classList.remove("visible"),this.ratingTagEl.classList.add("hidden"),this.renderStats()):t==="ACT2_HITMAN"?(this.actPillEl.textContent="ACT II • THE SETUP",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats()):t==="ACT3_UFO"?(this.actPillEl.textContent="ACT III • FIRST CONTACT",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats()):t==="ACT4_GLITCH"&&(this.actPillEl.textContent="ACT IV • AI-SLOP APOCALYPSE",this.timerPillEl.classList.add("hidden"),this.slowdownPillEl.classList.remove("visible"),this.renderStats())}setCookieSpamVisible(t){this.cookieToastEl.classList.toggle("hidden",!t)}cycleCookieCopy(){const t=["Thank you! Now consenting to 9,812 extra hallucinated cookies.","By braking near a curb you agreed to our 6-finger arbitration clause.","NEW TOS: All five-star reviews are legally binding until heat death."];this.cookieIdx=(this.cookieIdx+1)%t.length,this.cookieTextEl.textContent=t[this.cookieIdx]}setFlatlinedVisible(t,e="ACT 2"){this.flatlinedScreen.classList.toggle("hidden",!t);const i=e==="ACT 4"?"Act 4":e==="ACT 3"?"Act 3":"Act 2";this.flatlinedHintEl.textContent=`Press R to retry ${i}`,this.flatlinedBtnEl.textContent=`Retry ${i}`,t&&(this.crosshairEl.classList.add("hidden"),this.contextPromptEl.classList.remove("visible"))}triggerHitMarker(t){this.hitmarkerEl.classList.remove("visible","kill"),this.hitmarkerEl.offsetWidth,this.hitmarkerEl.classList.add("visible"),t&&this.hitmarkerEl.classList.add("kill"),window.clearTimeout(this.hitmarkerTimeout),this.hitmarkerTimeout=window.setTimeout(()=>{this.hitmarkerEl.classList.remove("visible","kill")},t?180:110)}flashDamage(){this.damageFlashEl.classList.remove("visible"),this.damageFlashEl.offsetWidth,this.damageFlashEl.classList.add("visible"),window.clearTimeout(this.damageTimeout),this.damageTimeout=window.setTimeout(()=>{this.damageFlashEl.classList.remove("visible")},240)}populateTeaser(t){if(t==="ACT3_UFO"){this.teaserEyebrowEl.textContent="Act II Complete · Next Act Locked",this.teaserTitleEl.textContent="ACT 3: FIRST CONTACT",this.teaserCopyEl.textContent="The gunsmoke barely settles before the sky hums louder than the engine. Searchlights pierce the rain—and they aren't police.",this.teaserHintEl.textContent="Press R to replay Act 2",this.replayBtnEl.textContent="Replay Act 2";return}if(t==="ACT4_GLITCH"){this.teaserEyebrowEl.textContent="Reality Integrity: 0%",this.teaserTitleEl.textContent="ACT 4: AI-SLOP APOCALYPSE",this.teaserCopyEl.textContent="The mothership erupts in green pixels. The Don's fedora dissolves into polygons. Five stars wasn't a rating—it was a prompt.",this.teaserHintEl.textContent="Press R to replay Act 3",this.replayBtnEl.textContent="Replay Act 3";return}this.teaserEyebrowEl.textContent="Shift Over · Next Act Locked",this.teaserTitleEl.textContent="ACT 2: THE SETUP",this.teaserCopyEl.textContent="The streetlamps flicker dead. Three black sedans block the avenue. Whatever Mr. Grey signed tonight, you are no longer just the wheelman.",this.teaserHintEl.textContent="Press R to replay Act 1",this.replayBtnEl.textContent="Replay Act 1"}renderStats(){const t=this.gameState.rating,e=this.gameState.state==="ACT3_UFO"||this.gameState.state==="ACT4_GLITCH";this.ratingValueEl.textContent=this.gameState.ratingOverride&&e?this.gameState.ratingOverride:`${t.toFixed(1)} ★`;const i=e?5:Math.round(t);this.starEls.forEach((n,s)=>{n.classList.toggle("filled",s<i)}),this.cashEl.textContent=`$${this.gameState.cash}`,this.gameState.ratingTag&&(this.gameState.state==="ACT2_HITMAN"||e)?(this.ratingTagEl.textContent=this.gameState.ratingTag,this.ratingTagEl.classList.remove("hidden")):this.ratingTagEl.classList.add("hidden")}updateAct4(t){this.renderStats();const e=t.stage==="STAGE2_CORE";this.fareProgressEl.textContent=e?t.coreExposed?"CORE EXPOSED":`NODES ${t.nodesRemaining} / 3`:`DRONES ${t.dronesRemaining}`;const i=t.mode==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.radioWidgetEl.classList.toggle("fps-hidden",i),this.compassCardEl.classList.toggle("hidden",e||i),this.bossBarEl.classList.toggle("hidden",!e),e&&(this.bossNameEl.textContent=t.coreExposed?"THE PROMPT CORE [EXPOSED]":"THE PROMPT CORE [SHIELDED]",this.bossHpTextEl.textContent=`${t.coreHp} / ${t.coreMaxHp}`,this.bossHpFillEl.style.width=`${Math.max(0,t.coreHp/t.coreMaxHp*100)}%`),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=e?t.coreExposed?"Shatter the Prompt Core!":`Destroy ${t.nodesRemaining} Hallucination Nodes`:`Purge glitch drones (${t.dronesRemaining})`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=String(t.ammo);const n=t.isReloading||t.ammo<=6;n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=e?t.coreExposed?`CORE HP: ${t.coreHp}`:`NODES: ${t.nodesRemaining}`:`DRONES: ${t.dronesRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; E Exit Cab &bull; M Mute &bull; N Ending &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/122*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,o=Math.sin(t.taxiHeading),r=Math.cos(t.taxiHeading),l=n*o+s*r,c=n*-r+s*o,h=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${h.toFixed(1)}deg)`;const d=this.compassArrowEl.querySelector("path");d&&d.setAttribute("fill","#ff3da6"),this.compassLabelEl.textContent="Core",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}updateAct3(t){this.renderStats(),this.updateComboDisplay();const e=t.stage==="BOSS";this.fareProgressEl.textContent=e?"BOSS FIGHT":`PYLONS ${t.pylonsRemaining} / 3`;const i=t.mode==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.radioWidgetEl.classList.toggle("fps-hidden",i),this.compassCardEl.classList.toggle("hidden",e||i),this.overdriveBadgeEl.classList.toggle("hidden",t.overdriveRemaining<=0),this.bossBarEl.classList.toggle("hidden",!e),e&&(this.bossNameEl.textContent=t.bossName,this.bossHpTextEl.textContent=`${t.bossHp} / ${t.bossMaxHp}`,this.bossHpFillEl.style.width=`${Math.max(0,t.bossHp/t.bossMaxHp*100)}%`),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=e?"Defeat Don Corleone Prime":`UFO Shields: ${Math.round(t.ufoHp/t.ufoMaxHp*100)}%`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=t.overdriveRemaining>0?"∞":String(t.ammo);const n=t.overdriveRemaining<=0&&(t.isReloading||t.ammo<=6);n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=e?`BOSS HP: ${t.bossHp}`:`PYLONS: ${t.pylonsRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; E Exit Cab &bull; N Next Act &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/160*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,o=Math.sin(t.taxiHeading),r=Math.cos(t.taxiHeading),l=n*o+s*r,c=n*-r+s*o,h=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${h.toFixed(1)}deg)`;const d=this.compassArrowEl.querySelector("path");d&&d.setAttribute("fill","#28ff99"),this.compassLabelEl.textContent=e?"Boss":"UFO",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}updateAct2(t){this.renderStats(),this.updateComboDisplay();const e=Math.min(t.contractIndex+1,t.totalContracts);this.fareProgressEl.textContent=`HIT ${e} / ${t.totalContracts}`;const i=t.phase==="ON_FOOT";if(this.crosshairEl.classList.toggle("hidden",!i),this.combatPanelEl.classList.toggle("hidden",!i),this.speedPanelEl.classList.toggle("hidden",i),this.radioWidgetEl.classList.toggle("fps-hidden",i),this.compassCardEl.classList.toggle("hidden",i&&!t.contractCleared),this.overdriveBadgeEl.classList.toggle("hidden",t.overdriveRemaining<=0),this.objectiveBadgeEl.classList.toggle("contract",!0),this.objectiveBadgeEl.classList.remove("dropoff"),this.objectiveTextEl.textContent=t.contractCleared?"Return to cab [E]":i?`Eliminate targets (${t.targetsRemaining})`:`Hit · ${t.contractLocation}`,i){this.controlsHintEl.innerHTML="WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry",this.hpValEl.textContent=`${t.hp}`,this.hpFillEl.style.width=`${Math.max(0,t.hp/t.maxHp*100)}%`,this.hpFillEl.classList.toggle("low",t.hp<=30),this.ammoNumEl.textContent=t.overdriveRemaining>0?"∞":String(t.ammo);const n=t.overdriveRemaining<=0&&(t.isReloading||t.ammo<=6);n&&(this.reloadBadgeEl.textContent=t.isReloading?"RELOADING...":"LOW AMMO [F]"),this.reloadBadgeEl.classList.toggle("active",n),this.targetsValEl.textContent=t.contractCleared?"AREA CLEAR":`TARGETS: ${t.targetsRemaining}`}else{this.controlsHintEl.innerHTML="WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; E Exit Cab &bull; N Next Act &bull; R Retry",this.speedNumEl.textContent=String(Math.round(t.speedKmh)),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/160*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting);const n=t.targetX-t.taxiX,s=t.targetZ-t.taxiZ,o=Math.sin(t.taxiHeading),r=Math.cos(t.taxiHeading),l=n*o+s*r,c=n*-r+s*o,h=Math.atan2(c,l)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${h.toFixed(1)}deg)`;const d=this.compassArrowEl.querySelector("path");d&&d.setAttribute("fill","#ff2e44"),this.compassLabelEl.textContent="Contract",this.compassDistEl.textContent=`${Math.round(t.distance)}m`}this.contextPromptEl.textContent=t.promptText,this.contextPromptEl.classList.toggle("visible",t.promptText.length>0)}update(t){this.renderStats(),this.updateComboDisplay();const e=Math.round(t.speedKmh),i=t.maxDisplayKmh??175;this.speedNumEl.textContent=String(e),this.speedFillEl.style.width=`${Math.min(100,t.speedKmh/i*100)}%`,this.driftBadgeEl.classList.toggle("active",t.driftIntensity>.24),this.updateNitroBar(t.boostCharge,t.isBoosting),t.gear!==void 0&&t.rpm!==void 0&&this.updateGearRpm(t.gear,t.rpm,t.vehicleName);const n=t.passenger,s=Math.min(n.fareIndex+1,n.totalFares);this.fareProgressEl.textContent=`FARE ${s} / ${n.totalFares}`;const o=n.phase==="DROPOFF";this.objectiveBadgeEl.classList.toggle("dropoff",o),this.objectiveTextEl.textContent=n.phase==="COMPLETE"?"Shift complete":o?`Drop off · ${n.targetLabel}`:`Pickup · ${n.targetLabel}`;const r=n.targetX-t.taxiX,l=n.targetZ-t.taxiZ,c=Math.sin(t.taxiHeading),h=Math.cos(t.taxiHeading),d=r*c+l*h,u=r*-h+l*c,p=Math.atan2(u,d)*(180/Math.PI);this.compassArrowEl.style.transform=`rotate(${p.toFixed(1)}deg)`;const g=this.compassArrowEl.querySelector("path");if(g&&g.setAttribute("fill",o?"#f5b942":"#4de3ff"),this.compassLabelEl.textContent=o?"Dropoff":"Pickup",this.compassDistEl.textContent=`${Math.round(n.distance)}m`,o){const x=Math.ceil(n.timerRemaining),m=String(Math.floor(x/60)).padStart(2,"0"),f=String(x%60).padStart(2,"0");this.timerPillEl.textContent=`${m}:${f}`,this.timerPillEl.classList.remove("hidden"),this.timerPillEl.classList.toggle("urgent",x<=10)}else this.timerPillEl.classList.add("hidden");this.slowdownPillEl.classList.toggle("visible",n.tooFastInZone)}}class Fv{id="FREE_ROAM";deps;smokeTimer=0;lightUpdateTimer=0;maxSpeedKmh=0;lastGear=1;nearestLamps=[];constructor(t){this.deps=t}enter(){this.reset();const t=this.deps.taxi.getVehicleSpec();this.deps.hud.showToast(`FREE ROAM — ${t.name} (${t.drivetrain}) · Press [V] to swap cars`,"info")}reset(){this.deps.taxi.reset(0,0,0),this.deps.cityChaos.reset(),this.deps.cityChaos.updateNavChevron(this.deps.taxi.root.position,0,0,5104639,0,!1),this.deps.particles.clear(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.smokeTimer=0,this.maxSpeedKmh=0,this.lastGear=1,this.updateStreetlightPool()}update(t){const{input:e,taxi:i,city:n,cityChaos:s,particles:o,audio:r,cameraRig:l,hud:c,gameState:h}=this.deps;h.tickCombo(t);const d=e.getDriveInput(),u=i.update(t,d,n.aabbs),p=i.getVehicleSpec();u.speedKmh>this.maxSpeedKmh&&(this.maxSpeedKmh=u.speedKmh),u.gear>this.lastGear&&d.throttle>0&&u.speedMs>6&&r.playGearShift(),this.lastGear=u.gear,u.boostJustTriggered&&(r.playBoostWhoosh(),l.addShake(.22)),u.driftCompletedPoints>0&&(h.addComboScore("DRIFT",u.driftCompletedPoints,"gold"),r.playComboUp(h.combo)),u.isBoosting&&(o.emitExhaustFlame(u.rearLeftWorld.x,u.rearLeftWorld.y+.16,u.rearLeftWorld.z,i.vx,i.vz),o.emitExhaustFlame(u.rearRightWorld.x,u.rearRightWorld.y+.16,u.rearRightWorld.z,i.vx,i.vz)),s.updateDriving(t,i,u.isBoosting),s.updateNavChevron(i.root.position,0,0,5104639,0,!1);for(const g of u.collisions)o.emitCollisionSparks(g.point.x,.2,g.point.z,g.normal.x,g.normal.z),r.playCollision(g.impactSpeed),l.addShake(Math.min(1,g.impactSpeed/18));if(u.driftIntensity>.16&&u.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,o.emitDriftSmoke(u.rearLeftWorld.x,u.rearLeftWorld.y,u.rearLeftWorld.z,i.vx,i.vz,u.driftIntensity),o.emitDriftSmoke(u.rearRightWorld.x,u.rearRightWorld.y,u.rearRightWorld.z,i.vx,i.vz,u.driftIntensity);else this.smokeTimer=0;this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.12,this.updateStreetlightPool()),r.updateVehicleAudio(u.speedKmh,Math.max(d.throttle,d.brake),u.driftIntensity,!0,u.isBoosting,u.rpm,p.enginePitchScale,i.vehicleId),l.updateChase(t,i.root.position,i.heading,u.speedMs,u.isBoosting,i.vx,i.vz),c.updateFreeRoam({speedKmh:u.speedKmh,maxSpeedKmh:this.maxSpeedKmh,driftIntensity:u.driftIntensity,boostCharge:u.boostCharge,isBoosting:u.isBoosting,gear:u.gear,rpm:u.rpm,vehicle:p,cameraModeLabel:l.getViewModeLabel()})}exit(){this.deps.audio.updateVehicleAudio(0,0,0,!1)}updateStreetlightPool(){const t=this.deps.taxi.root.position.x,e=this.deps.taxi.root.position.z,i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],r=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:r*r+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}class zv{id="ACT1_TAXI";deps;smokeTimer=0;ratingPenaltyCooldown=0;lightUpdateTimer=0;animTime=0;lastGear=1;nearestLamps=[];constructor(t){this.deps=t}enter(){this.deps.passengers.setVisible(!0),this.reset(),this.deps.hud.showToast("Follow the cyan beam to pick up your first fare","info")}reset(){this.deps.taxi.reset(0,0,0),this.deps.cityChaos.reset(),this.deps.particles.clear(),this.deps.passengers.reset(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.smokeTimer=0,this.ratingPenaltyCooldown=0,this.updateStreetlightPool()}update(t){this.animTime+=t;const{input:e,taxi:i,city:n,cityChaos:s,particles:o,audio:r,passengers:l,cameraRig:c,hud:h,gameState:d}=this.deps;d.tickCombo(t);const u=e.getDriveInput(),p=i.update(t,u,n.aabbs),g=i.getVehicleSpec();p.gear>this.lastGear&&u.throttle>0&&p.speedMs>6&&r.playGearShift(),this.lastGear=p.gear,p.boostJustTriggered&&(r.playBoostWhoosh(),c.addShake(.22)),p.driftCompletedPoints>0&&(d.addComboScore("DRIFT",p.driftCompletedPoints,"gold"),r.playComboUp(d.combo)),p.isBoosting&&(o.emitExhaustFlame(p.rearLeftWorld.x,p.rearLeftWorld.y+.16,p.rearLeftWorld.z,i.vx,i.vz),o.emitExhaustFlame(p.rearRightWorld.x,p.rearRightWorld.y+.16,p.rearRightWorld.z,i.vx,i.vz)),s.updateDriving(t,i,p.isBoosting),this.ratingPenaltyCooldown>0&&(this.ratingPenaltyCooldown-=t);for(const m of p.collisions)if(o.emitCollisionSparks(m.point.x,.2,m.point.z,m.normal.x,m.normal.z),r.playCollision(m.impactSpeed),c.addShake(Math.min(1,m.impactSpeed/18)),l.notifyCollision(m.impactSpeed),d.events.emit("taxi:collision",{impactSpeed:m.impactSpeed,point:m.point,normal:m.normal}),m.impactSpeed>6.8&&this.ratingPenaltyCooldown<=0){const f=m.impactSpeed>15?-.35:-.2,y=d.adjustRating(f);this.ratingPenaltyCooldown=1,y<0&&(h.flashRating("hurt"),h.showToast(`Rough driving! Rating ${y.toFixed(1)} ★`,"warn"))}if(p.driftIntensity>.16&&p.speedMs>4){this.smokeTimer+=t;const m=.028;for(;this.smokeTimer>=m;)this.smokeTimer-=m,o.emitDriftSmoke(p.rearLeftWorld.x,p.rearLeftWorld.y,p.rearLeftWorld.z,i.vx,i.vz,p.driftIntensity),o.emitDriftSmoke(p.rearRightWorld.x,p.rearRightWorld.y,p.rearRightWorld.z,i.vx,i.vz,p.driftIntensity)}else this.smokeTimer=0;l.update(t,i.root.position,p.speedMs,m=>{i.setOccupied(m)}),this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.12,this.updateStreetlightPool()),r.updateVehicleAudio(p.speedKmh,Math.max(u.throttle,u.brake),p.driftIntensity,!0,p.isBoosting,p.rpm,g.enginePitchScale,i.vehicleId),c.updateChase(t,i.root.position,i.heading,p.speedMs,p.isBoosting,i.vx,i.vz);const x=l.getSnapshot(i.root.position);s.updateNavChevron(i.root.position,x.targetX,x.targetZ,x.phase==="DROPOFF"?16763210:5104639,this.animTime,x.phase!=="COMPLETE"),h.update({speedKmh:p.speedKmh,driftIntensity:p.driftIntensity,boostCharge:p.boostCharge,isBoosting:p.isBoosting,gear:p.gear,rpm:p.rpm,vehicleName:g.shortName,maxDisplayKmh:g.maxDisplayKmh,taxiHeading:i.heading,taxiX:i.root.position.x,taxiZ:i.root.position.z,passenger:x})}exit(){this.deps.passengers.setVisible(!1),this.deps.audio.updateVehicleAudio(0,0,0,!1)}updateStreetlightPool(){const t=this.deps.taxi.root.position.x,e=this.deps.taxi.root.position.z,i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],r=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:r*r+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}const Ci=[{title:"Alleyway Snitch",location:"5th & Mercer",briefing:'"He sold your plate to the Syndicate. Park by the crimson beacon and finish it."',payout:150,weirdnessGain:2,ratingTag:"NO WITNESSES",parkX:0,parkZ:28,arenaX:0,arenaZ:48,cover:[{x:-4.2,z:42.5,w:2.4,h:1.25,d:1.3,kind:"crate"},{x:4.5,z:44.5,w:2.8,h:1.35,d:1.5,kind:"dumpster"},{x:-2,z:51.5,w:2.5,h:1.25,d:1.25,kind:"crate"},{x:5.2,z:53,w:2.2,h:1.2,d:1.2,kind:"crate"}],enemies:[{x:-3.8,z:46.5,hp:70},{x:3.8,z:47.2,hp:70},{x:.2,z:52.2,hp:80},{x:6.2,z:49.5,hp:65,isFlanker:!0}]},{title:"Neon Corner Ambush",location:"Velvet Crossroads",briefing:`"Five shooters waiting in the rain. Use the dumpsters—don't drop your stars."`,payout:250,weirdnessGain:2,ratingTag:"CLEAN HIT",parkX:30,parkZ:48,arenaX:48,arenaZ:48,cover:[{x:41.5,z:44.2,w:1.4,h:1.25,d:2.4,kind:"crate"},{x:42.5,z:52,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:48,z:46.5,w:2,h:1.25,d:1.4,kind:"crate"},{x:52.5,z:43.2,w:2.6,h:1.35,d:1.5,kind:"dumpster"},{x:53,z:52.8,w:2.2,h:1.25,d:1.4,kind:"crate"},{x:55.2,z:48,w:1.4,h:1.25,d:2.5,kind:"crate"}],enemies:[{x:45.2,z:43.5,hp:75},{x:45.8,z:53.2,hp:75},{x:50.8,z:45,hp:80,isFlanker:!0},{x:51.5,z:51.4,hp:80},{x:54,z:48,hp:90,isFlanker:!0}]},{title:"Syndicate Captain",location:"Midnight Plaza",briefing:'"The Captain himself. Four guards and a steel vest. Ends tonight."',payout:500,weirdnessGain:3,ratingTag:"5★ HITMAN",parkX:-30,parkZ:0,arenaX:-48,arenaZ:0,cover:[{x:-41.5,z:-3.8,w:1.4,h:1.25,d:2.6,kind:"crate"},{x:-41.5,z:4,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:-47.5,z:-5.2,w:2.4,h:1.25,d:1.4,kind:"crate"},{x:-47.5,z:5.2,w:2.4,h:1.25,d:1.4,kind:"crate"},{x:-53.2,z:-2.8,w:1.5,h:1.35,d:2.8,kind:"dumpster"},{x:-53.2,z:2.8,w:1.5,h:1.35,d:2.8,kind:"dumpster"}],enemies:[{x:-45.5,z:-5.8,hp:85},{x:-45.5,z:5.8,hp:85},{x:-51.5,z:-5.2,hp:90,isFlanker:!0},{x:-51.5,z:5.2,hp:90,isFlanker:!0},{x:-52,z:0,hp:260,isBoss:!0}]}];function Ov(){return new Ie({uniforms:{uColor:{value:new et(16723524)},uTime:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:he,blending:Me})}function sr(a,t,e,i,n,s,o,r){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,h=Math.abs(s)>1e-6?1/s:1e9,d=(o.minX-a)*l,u=(o.maxX-a)*l,p=(0-t)*c,g=(o.height-t)*c,x=(o.minZ-e)*h,m=(o.maxZ-e)*h,f=Math.max(Math.min(d,u),Math.min(p,g),Math.min(x,m)),y=Math.min(Math.max(d,u),Math.max(p,g),Math.max(x,m));return y>=0&&f<=y&&f<=r?f>=0?f:0:null}class Uv{id="ACT2_HITMAN";deps;worldGroup=new yt;arenaGroup=new yt;tracerGroup=new yt;pickupGroup=new yt;beaconGroup=new yt;beaconBeamMat;beaconOuterRing;beaconOuterMat;beaconInnerRing;beaconInnerMat;beaconLight;weaponRoot=new yt;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;phase="DRIVING";contractIndex=0;contractCleared=!1;enemies=[];coverAABBs=[];allSolidAABBs=[];tracers=[];cashPickups=[];barrels=[];hitstopTimer=0;playerX=0;playerZ=0;playerYaw=0;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;muzzleFlashTimer=0;fpsShakeTrauma=0;animTime=0;smokeTimer=0;lightUpdateTimer=0;ratingPenaltyCooldown=0;completeDelayTimer=-1;nearestLamps=[];tmpOrigin=new A;tmpDir=new A;tmpEnd=new A;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.arenaGroup),this.worldGroup.add(this.tracerGroup),this.worldGroup.add(this.pickupGroup),this.beaconBeamMat=Ov();const e=new I(new Et(.65,1.5,18,24,1,!0),this.beaconBeamMat);e.position.y=9,this.beaconGroup.add(e),this.beaconOuterMat=new Ot({color:16723524,transparent:!0,opacity:.62,side:he,blending:Me,depthWrite:!1}),this.beaconOuterRing=new I(new Ni(4.1,4.55,40),this.beaconOuterMat),this.beaconOuterRing.rotation.x=-Math.PI/2,this.beaconOuterRing.position.y=.08,this.beaconGroup.add(this.beaconOuterRing),this.beaconInnerMat=new Ot({color:16739194,transparent:!0,opacity:.32,side:he,blending:Me,depthWrite:!1}),this.beaconInnerRing=new I(new Ni(2.9,3.08,40),this.beaconInnerMat),this.beaconInnerRing.rotation.x=-Math.PI/2,this.beaconInnerRing.position.y=.085,this.beaconGroup.add(this.beaconInnerRing),this.beaconLight=new bi(16723524,14,20,1.7),this.beaconLight.position.y=2.6,this.beaconGroup.add(this.beaconLight),this.worldGroup.add(this.beaconGroup),this.deps.scene.add(this.worldGroup);const{muzzleFlash:i,muzzleLight:n}=this.buildTommyGunViewmodel();this.muzzleFlashMesh=i,this.muzzleLight=n,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGunViewmodel(){const t=new J({color:2501688,roughness:.32,metalness:.82}),e=new J({color:1448226,roughness:.45,metalness:.72}),i=new J({color:6042653,roughness:.62,metalness:.08}),n=new J({color:13935690,roughness:.35,metalness:.8}),s=new I(new j(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const o=new I(new Et(.018,.022,.46,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.012,-.5),this.weaponRoot.add(o);for(let y=0;y<6;y++){const _=new I(new Et(.026,.026,.012,10),t);_.rotation.x=Math.PI/2,_.position.set(0,.012,-.34-y*.026),this.weaponRoot.add(_)}const r=new I(new Et(.024,.024,.075,10),t);r.rotation.x=Math.PI/2,r.position.set(0,.012,-.74),this.weaponRoot.add(r);const l=new I(new Et(.095,.095,.072,16),e);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new I(new Et(.025,.025,.078,12),n);c.rotation.x=Math.PI/2,c.position.set(0,-.11,-.2),this.weaponRoot.add(c);const h=new I(new j(.068,.11,.28),i);h.position.set(0,-.04,.2),h.rotation.x=-.14,this.weaponRoot.add(h);const d=new I(new j(.044,.135,.055),i);d.position.set(0,-.095,-.46),d.rotation.x=.2,this.weaponRoot.add(d);const u=new I(new j(.012,.036,.018),n);u.position.set(0,.052,-.71),this.weaponRoot.add(u);const p=new I(new j(.055,.025,.022),t);p.position.set(0,.058,.06),this.weaponRoot.add(p);const g=new tn(.14,0),x=new Ot({color:16765546,transparent:!0,opacity:.95,blending:Me,depthWrite:!1}),m=new I(g,x);m.scale.set(.95,.95,2.2),m.position.set(0,.012,-.82),m.visible=!1,this.weaponRoot.add(m);const f=new bi(16758861,0,8.5,2);return f.position.set(0,.04,-.9),this.weaponRoot.add(f),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:m,muzzleLight:f}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.hud.showDialogue("Act II · The Setup",Ci[0].briefing),this.deps.hud.showToast("Drive to the crimson contract beacon","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateShootoutTension(!1,0),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearDynamicEntities()}reset(){this.clearDynamicEntities(),this.contractIndex=0,this.contractCleared=!1,this.phase="DRIVING",this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.completeDelayTimer=-1,this.ratingPenaltyCooldown=0,this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=56,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.taxi.reset(0,0,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.deps.hud.setFlatlinedVisible(!1),this.setupContract(0),this.updateStreetlightPool()}getSnapshot(){const t=Ci[Math.min(this.contractIndex,Ci.length-1)],e=this.deps.taxi.root.position,i=this.phase==="DRIVING",n=i?t.parkX:this.contractCleared?e.x:t.arenaX,s=i?t.parkZ:this.contractCleared?e.z:t.arenaZ,o=i?e.x:this.playerX,r=i?e.z:this.playerZ,l=Math.hypot(o-n,r-s),c=i&&Math.hypot(e.x-t.parkX,e.z-t.parkZ)<=9.5&&this.deps.taxi.getSpeedMs()<12.5,h=this.phase==="ON_FOOT"&&this.contractCleared&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<=6.2,d=c?"PRESS [E] TO EXIT CAB":h?"PRESS [E] TO RETURN TO CAB":"";let u=0;for(const p of this.enemies)p.alive&&u++;return{phase:this.phase,contractIndex:this.contractIndex,totalContracts:Ci.length,contractTitle:t.title,contractLocation:t.location,targetX:n,targetZ:s,distance:l,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,targetsRemaining:u,contractCleared:this.contractCleared,canToggleCab:c||h,promptText:d,speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:e.x,taxiZ:e.z,boostCharge:this.deps.taxi.boostCharge,isBoosting:this.deps.taxi.isBoosting,overdriveRemaining:this.deps.gameState.overdriveRemaining}}clearDynamicEntities(){this.arenaGroup.clear(),this.tracerGroup.clear(),this.pickupGroup.clear(),this.enemies.length=0,this.coverAABBs.length=0,this.tracers.length=0,this.cashPickups.length=0,this.barrels.length=0,this.rebuildSolidAABBs()}rebuildSolidAABBs(){this.allSolidAABBs=[...this.deps.city.aabbs,...this.coverAABBs]}setupContract(t){this.clearDynamicEntities(),this.contractIndex=t,this.contractCleared=!1;const e=Ci[t];this.beaconGroup.position.set(e.parkX,0,e.parkZ),this.beaconGroup.visible=!0;const i=new J({color:6111529,roughness:.78,metalness:.08}),n=new J({color:3876888,roughness:.82,metalness:.1}),s=new J({color:2507068,roughness:.56,metalness:.45}),o=new J({color:1448224,roughness:.7,metalness:.25});for(const u of e.cover){const p=new I(new j(u.w,u.h,u.d),u.kind==="dumpster"?s:i);p.position.set(u.x,u.h*.5,u.z),p.castShadow=!0,p.receiveShadow=!0,this.arenaGroup.add(p);const g=new I(new j(u.w+.1,.12,u.d+.1),u.kind==="dumpster"?o:n);g.position.set(u.x,u.h+.04,u.z),this.arenaGroup.add(g),this.coverAABBs.push({minX:u.x-u.w*.5,maxX:u.x+u.w*.5,minZ:u.z-u.d*.5,maxZ:u.z+u.d*.5,height:u.h})}this.rebuildSolidAABBs();for(const u of e.enemies)this.spawnMobster(u);const r=new Et(.46,.48,1.15,12),l=new J({color:13378088,emissive:new et(5900296),emissiveIntensity:.45,roughness:.42,metalness:.35}),c=new Et(.49,.49,.16,12),h=new Ot({color:16765514}),d=[[e.arenaX-3.2,e.arenaZ-1.5],[e.arenaX+3.2,e.arenaZ-.8],[e.arenaX+.5,e.arenaZ+2.8]];for(const[u,p]of d){const g=new I(r,l);g.position.set(u,.58,p),g.castShadow=!0;const x=new I(c,h);x.position.y=.08,g.add(x),this.arenaGroup.add(g),this.barrels.push({mesh:g,x:u,z:p,exploded:!1})}}spawnMobster(t){const e=new yt,i=t.isBoss?1.24:1,n=new J({color:t.isBoss?3872032:1580070,roughness:.62,metalness:.18}),s=new J({color:t.isBoss?7022645:2765122,emissive:new et(t.isBoss?3804182:725019),emissiveIntensity:.45,roughness:.55}),o=new Ot({color:16723524}),r=new J({color:1843240,roughness:.35,metalness:.8}),l=new I(new Et(.28,.44,1.38,10),n);l.position.y=.69,l.castShadow=!0,e.add(l);const c=new I(new j(.76,.24,.34),s);c.position.y=1.28,c.castShadow=!0,e.add(c);const h=new I(new ke(.2,10,10),n);h.position.y=1.56,e.add(h);const d=new ke(.036,6,6),u=new I(d,o);u.position.set(.075,1.58,.17),e.add(u);const p=new I(d,o);p.position.set(-.075,1.58,.17),e.add(p);const g=new I(new Et(.35,.35,.045,12),s);g.position.y=1.69,e.add(g);const x=new I(new Et(.18,.22,.18,10),n);x.position.y=1.79,e.add(x);const m=new I(new j(.09,.11,.68),r);m.position.set(-.34,1.18,.34),e.add(m);const f=new I(new ke(.12,8,8),new Ot({color:16755251,transparent:!0,opacity:.95,blending:Me}));f.position.set(-.34,1.18,.72),f.visible=!1,e.add(f);let y,_;if(t.isBoss){y=new yt,y.position.set(0,2.25,0);const S=new I(new De(1.35,.16),new Ot({color:724502,side:he}));y.add(S),_=new I(new De(1.26,.1),new Ot({color:16723524,side:he})),_.position.z=.01,y.add(_),e.add(y)}e.scale.setScalar(i),e.position.set(t.x,0,t.z),this.arenaGroup.add(e),this.enemies.push({group:e,muzzleGlint:f,muzzleWorld:new A,hpBarFill:_,hpBarGroup:y,x:t.x,z:t.z,hp:t.hp,maxHp:t.hp,alive:!0,isBoss:!!t.isBoss,isFlanker:!!t.isFlanker,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.5,fireCooldown:.9+Math.random()*1.1,telegraphTimer:0,deathTilt:0,flashTimer:0,bodyMat:n})}handleInteract(){if(this.deps.gameState.state!=="ACT2_HITMAN"||this.phase==="DEAD")return;const t=Ci[this.contractIndex],e=this.deps.taxi.root.position;this.phase==="DRIVING"?Math.hypot(e.x-t.parkX,e.z-t.parkZ)<=9.5&&this.deps.taxi.getSpeedMs()<12.5&&this.exitCab():this.phase==="ON_FOOT"&&this.contractCleared&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<=6.2&&this.returnToCab()}exitCab(){const t=Ci[this.contractIndex],e=this.deps.taxi;e.vx=0,e.vz=0,e.forwardSpeed=0,e.lateralSpeed=0,e.driftIntensity=0;const i=Math.cos(e.heading),n=-Math.sin(e.heading);this.playerX=e.root.position.x+i*2.5,this.playerZ=e.root.position.z+n*2.5,this.resolveCircleCollisions(.55);const s=t.arenaX-this.playerX,o=t.arenaZ-this.playerZ;this.playerYaw=Math.atan2(-s,-o),this.playerPitch=0,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=66,this.deps.camera.updateProjectionMatrix(),this.phase="ON_FOOT",this.beaconGroup.visible=!1,this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas),this.deps.hud.showToast("Eliminate all targets · Left Click Shoot · F Reload","warn")}returnToCab(){if(this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.phase="DRIVING",this.deps.camera.fov=56,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading),this.contractIndex+1>=Ci.length){this.deps.hud.showToast("All contracts cleared — something watches from above...","gold"),this.deps.gameState.triggerNextActTeaser();return}this.setupContract(this.contractIndex+1);const t=Ci[this.contractIndex];this.deps.hud.showDialogue(`Contract ${this.contractIndex+1} · ${t.title}`,t.briefing),this.deps.hud.showToast(`Head to ${t.location} (crimson beacon)`,"warn")}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT2_HITMAN"||this.phase!=="ON_FOOT"||t.button===0&&(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT2_HITMAN"||this.phase!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.25,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.phase!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;if(this.ammo<=0){this.startReload();return}const t=this.deps.gameState.overdriveRemaining>0;t||this.ammo--,this.fireCooldown=t?.058:.11,this.muzzleFlashTimer=.05,this.recoilKick=Math.min(.12,this.recoilKick+(t?.048:.072)),this.recoilPitch+=(t?.011:.018)+(Math.random()-.5)*.004,this.fpsShakeTrauma=Math.min(.7,this.fpsShakeTrauma+.25),this.deps.audio.playGunshot();const e=Math.cos(this.playerYaw),i=-Math.sin(this.playerYaw),n=this.muzzleTipAnchor.getWorldPosition(new A);this.deps.particles.emitShellSpark(n.x-this.tmpDir.x*.2,n.y-.04,n.z-this.tmpDir.z*.2,e,i),!t&&this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);let s=90;for(const d of this.allSolidAABBs){const u=sr(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,d,s);u!==null&&u<s&&(s=u)}let o=null,r=s,l=!1;for(const d of this.enemies){if(!d.alive)continue;const u=d.isBoss?1.24:1,p=.52*u,g=1.92*u,x=this.tmpOrigin.x-d.x,m=this.tmpOrigin.z-d.z,f=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(f<1e-6)continue;const y=2*(x*this.tmpDir.x+m*this.tmpDir.z),_=x*x+m*m-p*p,S=y*y-4*f*_;if(S<0)continue;const R=(-y-Math.sqrt(S))/(2*f);if(R<0||R>=r)continue;const b=this.tmpOrigin.y+this.tmpDir.y*R;b>=0&&b<=g&&(r=R,o=d,l=b>=1.38*u)}let c=null;for(const d of this.barrels){if(d.exploded)continue;const u=this.tmpOrigin.x-d.x,p=this.tmpOrigin.y-.6,g=this.tmpOrigin.z-d.z,x=u*this.tmpDir.x+p*this.tmpDir.y+g*this.tmpDir.z,m=u*u+p*p+g*g-.72*.72,f=x*x-m;if(f>=0){const y=-x-Math.sqrt(f);y>=0&&y<r&&(r=y,c=d,o=null)}}const h=this.muzzleTipAnchor.getWorldPosition(new A);if(c)this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,r),this.detonateBarrel(c);else if(o){this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,r);const d=l?58:30;this.damageMobster(o,d,this.tmpEnd,-this.tmpDir.x,-this.tmpDir.z,l)}else this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,s),this.deps.cityChaos.hitPropByRay(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,s),s<89.5&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.55),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z);this.spawnTracer(h,this.tmpEnd,t?3532543:16769126,.085,t?.032:.024)}detonateBarrel(t){t.exploded=!0,t.mesh.visible=!1,this.hitstopTimer=.062,this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.72),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(t.x,.9,t.z,1,.52,.14,34),this.deps.gameState.addComboScore("BOOM",300,"crimson");const e=new A(t.x,1,t.z);for(const i of this.enemies){if(!i.alive)continue;const n=Math.hypot(i.x-t.x,i.z-t.z);if(n<7.8){const s=n>.01?(t.x-i.x)/n:1,o=n>.01?(t.z-i.z)/n:0;this.damageMobster(i,120,e,s,o,!1)}}}damageMobster(t,e,i,n,s,o=!1){if(t.hp-=e,t.flashTimer=.09,t.x-=n*.45,t.z-=s*.45,t.group.position.set(t.x,0,t.z),this.deps.particles.emitBloodBurst(i.x,i.y,i.z,n,s),this.deps.audio.playHitMarker(),t.hpBarFill){const l=Math.max(0,t.hp/t.maxHp);t.hpBarFill.scale.x=Math.max(.001,l),t.hpBarFill.position.x=-(1-l)*.63}const r=t.hp<=0;if(this.deps.hud.triggerHitMarker(r),r&&t.alive){t.alive=!1,t.muzzleGlint.visible=!1,t.hpBarGroup&&(t.hpBarGroup.visible=!1),this.hitstopTimer=Math.max(this.hitstopTimer,.042),this.fpsShakeTrauma=Math.min(.85,this.fpsShakeTrauma+.28);const l=t.isBoss?"OVERKILL":o?"HEADSHOT":"KILL",c=t.isBoss?500:o?300:200;this.deps.gameState.addComboScore(l,c,t.isBoss?"crimson":"gold"),this.deps.audio.playComboUp(this.deps.gameState.combo),this.spawnCashPickup(t.x,t.z,t.isBoss?120:35),(Math.random()<.45||t.isBoss)&&this.deps.cityChaos.spawnPickup(t.x+.6,t.z+.4),this.enemies.filter(d=>d.alive).length===0&&this.onContractCleared()}}onContractCleared(){this.contractCleared=!0;const t=Ci[this.contractIndex];this.deps.gameState.addCash(t.payout),this.deps.gameState.contractsCompleted=this.contractIndex+1,this.deps.gameState.incrementWeirdness(t.weirdnessGain),this.deps.gameState.ratingTag=t.ratingTag,this.hp=Math.min(this.maxHp,this.hp+35),this.deps.audio.playDropoff(),this.deps.hud.flashRating("boost"),this.deps.hud.showToast(`Contract clear · +$${t.payout} · ${t.ratingTag} · Return to cab [E]`,"gold")}spawnCashPickup(t,e,i){const n=new I(new j(.42,.14,.24),new J({color:5698189,emissive:new et(2278750),emissiveIntensity:1.5,roughness:.3}));n.position.set(t,.45,e),this.pickupGroup.add(n),this.cashPickups.push({mesh:n,x:t,z:e,value:i,collected:!1,phase:Math.random()*Math.PI*2})}spawnTracer(t,e,i,n,s){const o=new A().subVectors(e,t),r=o.length();if(r<.1)return;const l=new Ot({color:i,transparent:!0,opacity:.92,blending:Me,depthWrite:!1}),c=new Et(s,s,r,5,1,!0),h=new I(c,l);h.position.copy(t).addScaledVector(o,.5),h.quaternion.setFromUnitVectors(de.DEFAULT_UP,o.normalize()),this.tracerGroup.add(h),this.tracers.push({mesh:h,life:0,maxLife:n,mat:l})}update(t){if(this.animTime+=t,this.deps.gameState.tickCombo(t),this.beaconBeamMat.uniforms.uTime.value=this.animTime,this.hitstopTimer>0){this.hitstopTimer-=t,this.deps.hud.updateAct2(this.getSnapshot());return}const e=t,i=Math.sin(this.animTime*3.8);this.beaconOuterRing.scale.setScalar(.95+i*.06),this.beaconOuterMat.opacity=.48+i*.16,this.beaconInnerRing.scale.setScalar(.93+Math.sin(this.animTime*3.8+1.2)*.07),this.updateTracers(e),this.updateCashPickups(e),this.phase==="DRIVING"?this.updateDrivingPhase(e):this.phase==="ON_FOOT"?this.updateOnFootPhase(e):(this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateShootoutTension(!1,e)),this.completeDelayTimer>0&&(this.completeDelayTimer-=e,this.completeDelayTimer<=0&&this.deps.gameState.triggerNextActTeaser()),this.deps.hud.updateAct2(this.getSnapshot())}updateDrivingPhase(t){const{input:e,taxi:i,cityChaos:n,particles:s,audio:o,cameraRig:r,hud:l,gameState:c}=this.deps;o.updateShootoutTension(!1,t);const h=e.getDriveInput(),d=i.update(t,h,this.allSolidAABBs);d.boostJustTriggered&&(o.playBoostWhoosh(),r.addShake(.22)),d.driftCompletedPoints>0&&(c.addComboScore("DRIFT",d.driftCompletedPoints,"gold"),o.playComboUp(c.combo)),d.isBoosting&&(s.emitExhaustFlame(d.rearLeftWorld.x,d.rearLeftWorld.y+.16,d.rearLeftWorld.z,i.vx,i.vz),s.emitExhaustFlame(d.rearRightWorld.x,d.rearRightWorld.y+.16,d.rearRightWorld.z,i.vx,i.vz)),n.updateDriving(t,i,d.isBoosting);const u=Ci[this.contractIndex];n.updateNavChevron(i.root.position,u.parkX,u.parkZ,16723524,this.animTime,!0),this.ratingPenaltyCooldown>0&&(this.ratingPenaltyCooldown-=t);for(const g of d.collisions)if(s.emitCollisionSparks(g.point.x,.2,g.point.z,g.normal.x,g.normal.z),o.playCollision(g.impactSpeed),r.addShake(Math.min(1,g.impactSpeed/18)),g.impactSpeed>6.8&&this.ratingPenaltyCooldown<=0){const x=c.adjustRating(-.15);this.ratingPenaltyCooldown=1,x<0&&l.flashRating("hurt")}if(d.driftIntensity>.16&&d.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,s.emitDriftSmoke(d.rearLeftWorld.x,d.rearLeftWorld.y,d.rearLeftWorld.z,i.vx,i.vz,d.driftIntensity),s.emitDriftSmoke(d.rearRightWorld.x,d.rearRightWorld.y,d.rearRightWorld.z,i.vx,i.vz,d.driftIntensity);else this.smokeTimer=0;this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.12,this.updateStreetlightPool());const p=i.getVehicleSpec();o.updateVehicleAudio(d.speedKmh,Math.max(h.throttle,h.brake),d.driftIntensity,!0,d.isBoosting,d.rpm,p.enginePitchScale,i.vehicleId),r.updateChase(t,i.root.position,i.heading,d.speedMs,d.isBoosting,i.vx,i.vz)}updateOnFootPhase(t){const{input:e,camera:i,audio:n,cityChaos:s,gameState:o,hud:r}=this.deps;n.updateVehicleAudio(0,0,0,!1),n.updateShootoutTension(!this.contractCleared,t),s.updateNavChevron(this.deps.taxi.root.position,0,0,16723524,this.animTime,!1),s.updateOnFoot(t,this.playerX,this.playerZ,T=>{T==="REPAIR"?(this.hp=Math.min(this.maxHp,this.hp+35),r.showToast("REPAIR +35 HP","gold")):T==="AMMO"?(this.ammo=this.maxAmmo,this.reloadTimer=0,r.showToast("AMMO REFILLED!","gold")):(o.overdriveRemaining=7,r.showToast("OVERDRIVE! 2x FIRE RATE","info"))});const{dx:l,dy:c}=e.consumeMouseDelta(),h=.0022;this.playerYaw-=l*h,this.playerPitch=Math.max(-.85,Math.min(.85,this.playerPitch-c*h));const d=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),u=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),p=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),g=p?9.2:5.6;let x=-Math.sin(this.playerYaw)*d+Math.cos(this.playerYaw)*u,m=-Math.cos(this.playerYaw)*d-Math.sin(this.playerYaw)*u;const f=Math.hypot(x,m);f>1e-4&&(x=x/f*g,m=m/f*g,this.bobPhase+=t*(p?13:8.5)),this.playerX+=x*t,this.playerZ+=m*t,this.resolveCircleCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-l*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(c*4e-4-this.swayY)*(1-Math.exp(-12*t));const y=f>1e-4?Math.cos(this.bobPhase*.5)*.012:0,_=f>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,S=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.25)*Math.PI):0;this.weaponRoot.position.set(.28+y+this.swayX,-.26-_+this.swayY-S*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-S*.65,this.swayX*2,S*.35);let R=0,b=0;if(this.fpsShakeTrauma>.001){const T=this.fpsShakeTrauma*this.fpsShakeTrauma*.12;R=(Math.random()*2-1)*T,b=(Math.random()*2-1)*T,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+R,1.65+_*.6+b,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,i.rotation.z=0,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ)),this.updateEnemies(t)}updateEnemies(t){const e=this.deps.camera.position;for(const i of this.enemies){if(i.flashTimer>0&&(i.flashTimer-=t,i.bodyMat.emissive.setHex(i.flashTimer>0?16729156:i.isBoss?3804182:0)),!i.alive){i.deathTilt<Math.PI/2-.05&&(i.deathTilt=Math.min(Math.PI/2-.05,i.deathTilt+t*4.5),i.group.rotation.x=-i.deathTilt,i.group.position.y=Math.sin(i.deathTilt)*.2);continue}const n=this.playerX-i.x,s=this.playerZ-i.z,o=Math.hypot(n,s);o>.01&&(i.group.rotation.y=Math.atan2(n,s)),i.hpBarGroup&&i.hpBarGroup.lookAt(e),i.strafeTimer-=t,i.strafeTimer<=0&&(i.strafeDir*=-1,i.strafeTimer=1.2+Math.random()*1.4);const r=i.isFlanker?3.2:i.isBoss?1.8:2.1,l=o>.01?n/o:0,c=o>.01?s/o:1,h=-c*i.strafeDir,d=l*i.strafeDir,u=i.x,p=i.z;i.x+=h*r*t,i.z+=d*r*t,i.isFlanker&&o>11&&(i.x+=l*2.2*t,i.z+=c*2.2*t);for(const g of this.allSolidAABBs){const x=Math.max(g.minX,Math.min(i.x,g.maxX)),m=Math.max(g.minZ,Math.min(i.z,g.maxZ)),f=i.x-x,y=i.z-m;if(f*f+y*y<.65*.65){i.x=u,i.z=p,i.strafeDir*=-1;break}}i.group.position.set(i.x,0,i.z),this.phase==="ON_FOOT"&&o<34&&(i.telegraphTimer>0?(i.telegraphTimer-=t,i.muzzleGlint.visible=!0,i.telegraphTimer<=0&&(i.muzzleGlint.visible=!1,this.enemyFire(i),i.fireCooldown=i.isBoss?.68:1.35+Math.random()*.9)):(i.fireCooldown-=t,i.fireCooldown<=0&&this.hasLineOfSight(i.x,1.35,i.z,this.playerX,1.35,this.playerZ)&&(i.telegraphTimer=.32)))}}hasLineOfSight(t,e,i,n,s,o){const r=n-t,l=s-e,c=o-i,h=Math.hypot(r,l,c);if(h<.1)return!0;const d=r/h,u=l/h,p=c/h;for(const g of this.allSolidAABBs)if(sr(t,e,i,d,u,p,g,h-.3)!==null)return!1;return!0}enemyFire(t){t.muzzleGlint.getWorldPosition(t.muzzleWorld),this.deps.audio.playEnemyShot();const e=t.isBoss?.05:.095,i=this.playerX+(Math.random()-.5)*e*14,n=1.25+(Math.random()-.5)*.6,s=this.playerZ+(Math.random()-.5)*e*14,o=i-t.muzzleWorld.x,r=n-t.muzzleWorld.y,l=s-t.muzzleWorld.z,c=Math.hypot(o,r,l);if(c<.1)return;const h=o/c,d=r/c,u=l/c;let p=c,g=!1;for(const m of this.allSolidAABBs){const f=sr(t.muzzleWorld.x,t.muzzleWorld.y,t.muzzleWorld.z,h,d,u,m,p);f!==null&&f<p&&(p=f,g=!0)}const x=new A(t.muzzleWorld.x+h*p,t.muzzleWorld.y+d*p,t.muzzleWorld.z+u*p);this.spawnTracer(t.muzzleWorld,x,16742178,.12,.022),!g&&Math.hypot(x.x-this.playerX,x.z-this.playerZ)<1.15&&this.damagePlayer(t.isBoss?14:8)}damagePlayer(t){this.phase==="ON_FOOT"&&(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.42),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.phase="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0)))}resolveCircleCollisions(t){const e=[...this.allSolidAABBs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),o=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),r=this.playerX-s,l=this.playerZ-o,c=r*r+l*l;if(!(c>=t*t))if(c>1e-6){const h=Math.sqrt(c),d=t-h;this.playerX+=r/h*d,this.playerZ+=l/h*d}else this.playerX+=t}}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}updateCashPickups(t){for(const e of this.cashPickups)e.collected||(e.phase+=t*3.5,e.mesh.position.y=.48+Math.sin(e.phase)*.14,e.mesh.rotation.y+=t*1.8,this.phase==="ON_FOOT"&&Math.hypot(this.playerX-e.x,this.playerZ-e.z)<2.2&&(e.collected=!0,e.mesh.visible=!1,this.deps.gameState.addCash(e.value),this.deps.audio.playCashPickup(),this.deps.hud.showToast(`+$${e.value} cash drop`,"gold")))}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],r=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:r*r+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}const He={x:0,y:17.5,z:8},Bv=[{x:-9.5,z:8},{x:9.5,z:8},{x:0,z:22}];function ih(a,t){return new Ie({uniforms:{uColor:{value:new et(a)},uOpacity:{value:t},uTime:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:he,blending:Me})}function kv(a,t){return new Ie({uniforms:{uTime:{value:0},uColorA:{value:new et(a)},uColorB:{value:new et(t)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:he,blending:Me})}function Gv(a,t,e,i,n,s,o,r){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,h=Math.abs(s)>1e-6?1/s:1e9,d=(o.minX-a)*l,u=(o.maxX-a)*l,p=(0-t)*c,g=(o.height-t)*c,x=(o.minZ-e)*h,m=(o.maxZ-e)*h,f=Math.max(Math.min(d,u),Math.min(p,g),Math.min(x,m)),y=Math.min(Math.max(d,u),Math.max(p,g),Math.max(x,m));return y>=0&&f<=y&&f<=r?f>=0?f:0:null}class Hv{id="ACT3_UFO";deps;worldGroup=new yt;dynamicGroup=new yt;tracerGroup=new yt;ufoGroup=new yt;ufoSpinRing=new yt;ufoCoreMesh;ufoCoreMat;ufoTractorMat;ufoLight;ufoHp=360;ufoMaxHp=360;ufoCoreFlash=0;portalGroup=new yt;portalMats=[];bossGroup=new yt;bossCoatMat;bossMuzzleGlint;bossX=0;bossZ=18;bossHp=560;bossMaxHp=560;bossAlive=!1;bossFlash=0;bossFireCooldown=1.6;bossTelegraph=0;bossSummonCooldown=6.5;bossShockwaveCooldown=5;bossStrafeDir=1;bossDeathTilt=0;weaponRoot=new yt;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;pylons=[];minions=[];lasers=[];shockwaves=[];tracers=[];cashBills=[];barrels=[];hitstopTimer=0;mode="DRIVING";stage="INVASION";alienMix=0;lightning=0;lightningTimer=3;glitchIntensity=0;victoryTimer=-1;laserCooldown=2.8;ratingGagTimer=4;ratingGagIndex=0;elapsed=0;playerX=0;playerZ=-20;playerYaw=Math.PI;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;muzzleFlashTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;fpsShakeTrauma=0;smokeTimer=0;lightUpdateTimer=0;nearestLamps=[];tmpOrigin=new A;tmpDir=new A;tmpEnd=new A;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.dynamicGroup),this.worldGroup.add(this.tracerGroup),this.worldGroup.add(this.portalGroup);const e=new J({color:3885145,roughness:.28,metalness:.85,envMapIntensity:1.4}),i=new I(new Et(7.8,12.2,2.3,32),e);i.castShadow=!0,this.ufoGroup.add(i);const n=new I(new Mn(11.8,.55,10,32),e);n.rotation.x=Math.PI/2,n.position.y=-.95,this.ufoGroup.add(n);const s=new I(new ke(5.2,24,16,0,Math.PI*2,0,Math.PI/2),new Ge({color:2112306,emissive:new et(669730),emissiveIntensity:.85,roughness:.14,metalness:.3,clearcoat:1}));s.position.y=1.1,this.ufoGroup.add(s);const o=new ke(.45,8,8),r=new Ot({color:2686873}),l=new Ot({color:16727462});for(let M=0;M<16;M++){const P=M/16*Math.PI*2,N=new I(o,M%2===0?r:l);N.position.set(Math.cos(P)*11.4,-.78,Math.sin(P)*11.4),this.ufoSpinRing.add(N)}this.ufoGroup.add(this.ufoSpinRing),this.ufoCoreMat=new J({color:7403775,emissive:new et(2879231),emissiveIntensity:2.2,roughness:.2}),this.ufoCoreMesh=new I(new ke(2.35,16,12),this.ufoCoreMat),this.ufoCoreMesh.position.y=-1.75,this.ufoGroup.add(this.ufoCoreMesh),this.ufoTractorMat=ih(2686873,.22);const c=new I(new Et(2.6,8.8,17.5,28,1,!0),this.ufoTractorMat);c.position.y=-10,this.ufoGroup.add(c),this.ufoLight=new bi(2686873,28,42,1.5),this.ufoLight.position.y=-3,this.ufoGroup.add(this.ufoLight),this.ufoGroup.position.set(He.x,He.y,He.z),this.worldGroup.add(this.ufoGroup),this.bossCoatMat=new J({color:2102566,roughness:.56,metalness:.25});const h=new J({color:5185078,emissive:new et(2624022),emissiveIntensity:.5,roughness:.45}),d=new J({color:16103746,roughness:.28,metalness:.85}),u=new I(new Et(.62,.96,2.55,12),this.bossCoatMat);u.position.y=1.28,u.castShadow=!0,this.bossGroup.add(u);const p=new I(new j(1.75,.55,.78),h);p.position.y=2.4,p.castShadow=!0,this.bossGroup.add(p);const g=new I(new ke(.42,12,12),this.bossCoatMat);g.position.y=2.98,this.bossGroup.add(g);const x=new Ot({color:16762939});for(const M of[-.15,.15]){const P=new I(new ke(.075,8,8),x);P.position.set(M,3.02,.35),this.bossGroup.add(P)}const m=new I(new Et(.035,.035,.34,8),new J({color:6042653,roughness:.8}));m.rotation.x=Math.PI/2,m.position.set(.18,2.84,.44),this.bossGroup.add(m);const f=new I(new ke(.055,8,8),new Ot({color:16734754}));f.position.set(.18,2.84,.62),this.bossGroup.add(f);const y=new I(new Et(.95,.95,.09,16),h);y.position.y=3.24,this.bossGroup.add(y);const _=new I(new Et(.42,.52,.42,12),this.bossCoatMat);_.position.y=3.46,this.bossGroup.add(_);const S=new I(new Et(.48,.49,.09,12),d);S.position.y=3.31,this.bossGroup.add(S);const R=new I(new j(.22,.28,1.85),d);R.position.set(-.78,2.05,.88),this.bossGroup.add(R);const b=new I(new Et(.26,.26,.18,12),h);b.rotation.x=Math.PI/2,b.position.set(-.78,1.78,.95),this.bossGroup.add(b),this.bossMuzzleGlint=new I(new ke(.26,8,8),new Ot({color:16762939,transparent:!0,opacity:.95,blending:Me})),this.bossMuzzleGlint.position.set(-.78,2.05,1.85),this.bossMuzzleGlint.visible=!1,this.bossGroup.add(this.bossMuzzleGlint),this.bossGroup.visible=!1,this.worldGroup.add(this.bossGroup);const T=[{x:0,y:2.6,z:19.5,r:3.1,cA:16723622,cB:3532543},{x:-12,y:2.1,z:12,r:2.2,cA:2686873,cB:9125375},{x:12,y:2.1,z:12,r:2.2,cA:16755234,cB:16723594}];for(const M of T){const P=kv(M.cA,M.cB);this.portalMats.push(P);const N=new I(new De(M.r*2,M.r*2),P);N.position.set(M.x,M.y,M.z),this.portalGroup.add(N)}this.portalGroup.visible=!1,this.deps.scene.add(this.worldGroup);const{muzzleFlash:C,muzzleLight:w}=this.buildTommyGun();this.muzzleFlashMesh=C,this.muzzleLight=w,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGun(){const t=new J({color:2501688,roughness:.32,metalness:.82}),e=new J({color:1448226,roughness:.45,metalness:.72}),i=new J({color:6042653,roughness:.62,metalness:.08}),n=new J({color:13935690,roughness:.35,metalness:.8}),s=new I(new j(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const o=new I(new Et(.018,.022,.46,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.012,-.5),this.weaponRoot.add(o);for(let p=0;p<6;p++){const g=new I(new Et(.026,.026,.012,10),t);g.rotation.x=Math.PI/2,g.position.set(0,.012,-.34-p*.026),this.weaponRoot.add(g)}const r=new I(new Et(.095,.095,.072,16),e);r.rotation.x=Math.PI/2,r.position.set(0,-.11,-.2),this.weaponRoot.add(r);const l=new I(new Et(.025,.025,.078,12),n);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new I(new j(.044,.135,.055),i);c.position.set(0,-.095,-.46),c.rotation.x=.2,this.weaponRoot.add(c);const h=new I(new j(.012,.036,.018),n);h.position.set(0,.052,-.71),this.weaponRoot.add(h);const d=new I(new tn(.14,0),new Ot({color:16765546,transparent:!0,opacity:.95,blending:Me,depthWrite:!1}));d.scale.set(.95,.95,2.2),d.position.set(0,.012,-.82),d.visible=!1,this.weaponRoot.add(d);const u=new bi(16758861,0,8.5,2);return u.position.set(0,.04,-.9),this.weaponRoot.add(u),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:d,muzzleLight:u}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.audio.playAlienHorn(),this.deps.hud.showDialogue("Act III · First Contact",'"The sky just tore open over 5th & Mercer. Exit the cab [E] and shatter the 3 cyan pylons!"'),this.deps.hud.showToast("FIRST CONTACT — Dodge orbital lasers or press [E] to fight","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateUfoHum(!1,0),this.deps.onAtmosphereChange(0,0,0),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearEntities()}reset(){this.clearEntities(),this.mode="DRIVING",this.stage="INVASION",this.alienMix=.35,this.lightning=0,this.lightningTimer=2.8,this.glitchIntensity=0,this.victoryTimer=-1,this.laserCooldown=2.6,this.ufoHp=this.ufoMaxHp,this.ufoCoreFlash=0,this.ufoGroup.visible=!0,this.ufoGroup.position.set(He.x,He.y,He.z),this.portalGroup.visible=!1,this.bossGroup.visible=!1,this.bossAlive=!1,this.bossHp=this.bossMaxHp,this.bossDeathTilt=0,this.bossFlash=0,this.bossTelegraph=0,this.bossFireCooldown=1.6,this.bossSummonCooldown=6.5,this.bossShockwaveCooldown=5,this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.deps.gameState.ratingOverride="6.66 ★",this.deps.gameState.ratingTag="REALITY: 12%",this.deps.hud.setFlatlinedVisible(!1),this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=58,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.cityChaos.reset(),this.hitstopTimer=0,this.deps.taxi.reset(0,-24,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading);for(const t of Bv)this.spawnPylon(t.x,t.z);this.spawnBarrel(-7.2,5),this.spawnBarrel(7.2,5),this.spawnBarrel(-6.5,16),this.spawnBarrel(6.5,16),this.spawnMinion(-5.5,13.5,!0),this.spawnMinion(5.5,13.5,!0),this.spawnMinion(0,17,!0),this.deps.onAtmosphereChange(this.alienMix,0,0),this.updateStreetlightPool()}clearEntities(){this.dynamicGroup.clear(),this.tracerGroup.clear(),this.pylons.length=0,this.minions.length=0,this.lasers.length=0,this.shockwaves.length=0,this.tracers.length=0,this.cashBills.length=0,this.barrels.length=0}spawnBarrel(t,e){const i=new J({color:13378082,emissive:new et(5572616),emissiveIntensity:.7,roughness:.45,metalness:.35}),n=new Ot({color:16765514}),s=new I(new Et(.46,.46,1.18,12),i);s.position.set(t,.59,e),s.castShadow=!0;const o=new I(new Et(.48,.48,.14,12),n);o.position.y=.18,s.add(o),this.dynamicGroup.add(s),this.barrels.push({mesh:s,x:t,z:e,hp:20,alive:!0})}detonateBarrel(t){if(!t.alive)return;t.alive=!1,t.mesh.visible=!1,this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.58),this.deps.cameraRig.addShake(.62),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(t.x,1.1,t.z,1,.48,.12,32),this.deps.gameState.addComboScore("BOOM",300,"crimson"),this.deps.hud.showToast("BARREL DETONATED!","gold");const e=7.8;for(const i of this.minions){if(!i.alive)continue;const n=Math.hypot(i.x-t.x,i.z-t.z);n<=e&&(i.hp-=120,i.flashTimer=.12,n>.05&&(i.x+=(i.x-t.x)/n*1.4,i.z+=(i.z-t.z)/n*1.4,i.group.position.set(i.x,0,i.z)),i.hp<=0&&(i.alive=!1,i.muzzleGlint.visible=!1,this.spawnCashBill(i.x,1,i.z),this.deps.cityChaos.spawnPickup(i.x+.4,i.z),this.deps.gameState.addComboScore("OVERKILL",250,"gold")))}for(const i of this.pylons)i.alive&&Math.hypot(i.x-t.x,i.z-t.z)<=e+1&&(i.hp-=95,i.flashTimer=.14,i.hp<=0&&(i.alive=!1,i.group.visible=!1,i.tether.visible=!1,this.ufoHp-=120,this.deps.particles.emitPlasmaBurst(i.x,2.4,i.z,.2,.95,1,22),this.deps.gameState.addCash(125),this.deps.cityChaos.spawnPickup(i.x,i.z),this.deps.hud.showToast("Pylon shattered! UFO shields dropping!","gold"),(this.ufoHp<=0||this.pylons.every(n=>!n.alive))&&this.triggerPhase2Boss()));this.bossAlive&&Math.hypot(this.bossX-t.x,this.bossZ-t.z)<=e+1&&(this.bossHp-=110,this.bossFlash=.14,this.bossHp<=0&&this.triggerVictoryClimax())}spawnPylon(t,e){const i=new yt,n=new J({color:5697791,emissive:new et(2025215),emissiveIntensity:2.1,roughness:.2}),s=new J({color:2502205,roughness:.45,metalness:.78}),o=new I(new Et(1.05,1.35,.7,6),s);o.position.y=.35,i.add(o);const r=new I(new tn(.95,0),n);r.scale.set(.75,2.25,.75),r.position.y=2.6,i.add(r);const l=new I(new Mn(1.35,.08,8,24),new Ot({color:7403775}));l.position.y=2.6,i.add(l);const c=new A(t,3.8,e),h=new A(He.x,He.y-1.8,He.z),d=new A().subVectors(h,c),u=new I(new Et(.08,.08,d.length(),6,1,!0),new Ot({color:3532543,transparent:!0,opacity:.48,blending:Me,depthWrite:!1}));u.position.copy(c).addScaledVector(d,.5),u.quaternion.setFromUnitVectors(de.DEFAULT_UP,d.normalize()),this.dynamicGroup.add(u),i.position.set(t,0,e),this.dynamicGroup.add(i),this.pylons.push({group:i,ring:l,tether:u,coreMat:n,x:t,z:e,hp:120,maxHp:120,alive:!0,flashTimer:0})}spawnMinion(t,e,i){const n=new yt,s=new J({color:i?1452838:2496292,emissive:new et(i?602146:2362140),emissiveIntensity:.45,roughness:.55}),o=new Ot({color:i?2686873:16727462}),r=new I(new Et(.28,.44,1.38,8),s);r.position.y=.69,r.castShadow=!0,n.add(r);const l=new I(new ke(.2,8,8),s);l.position.y=1.56,n.add(l);for(const d of[-.075,.075]){const u=new I(new ke(.038,6,6),o);u.position.set(d,1.58,.17),n.add(u)}const c=new I(new Et(.35,.35,.045,10),s);c.position.y=1.69,n.add(c);const h=new I(new ke(.11,6,6),new Ot({color:i?2686873:16733610,blending:Me}));h.position.set(-.3,1.18,.55),h.visible=!1,n.add(h),n.position.set(t,0,e),this.dynamicGroup.add(n),this.minions.push({group:n,bodyMat:s,muzzleGlint:h,x:t,z:e,hp:65,alive:!0,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.4,fireCooldown:1.2+Math.random()*1.2,telegraphTimer:0,flashTimer:0,deathTilt:0})}triggerPhase2Boss(){this.stage!=="BOSS"&&(this.stage="BOSS",this.deps.audio.playPortalWhoosh(),this.deps.audio.playBossSting(),this.portalGroup.visible=!0,this.bossX=0,this.bossZ=18,this.bossHp=this.bossMaxHp,this.bossAlive=!0,this.bossDeathTilt=0,this.bossGroup.position.set(this.bossX,0,this.bossZ),this.bossGroup.rotation.set(0,Math.PI,0),this.bossGroup.visible=!0,this.deps.particles.emitPlasmaBurst(0,2.6,18,1,.25,.85,28),this.deps.gameState.ratingTag="FEDORA DETECTED",this.deps.hud.showDialogue("Don Corleone Prime",`"You drove through MY rift without a five-star rating. Make him an offer he can't survive."`),this.deps.hud.showToast("BOSS: DON CORLEONE PRIME","warn"))}triggerVictoryClimax(){this.bossAlive=!1,this.mode="VICTORY",this.victoryTimer=2.4,this.ufoGroup.visible=!1,this.portalGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(He.x,He.y-3,He.z,.2,1,.65,42),this.deps.particles.emitPlasmaBurst(this.bossX,2.2,this.bossZ,1,.65,.2,30),this.deps.gameState.addCash(1e3),this.deps.gameState.weirdness=999,this.deps.gameState.ratingOverride="99999 ★",this.deps.gameState.ratingTag="REALITY: 0%",this.deps.hud.showToast("MOTHERSHIP DESTROYED — REALITY COLLAPSING...","gold")}getSnapshot(){const t=this.deps.taxi.root.position,e=this.mode==="DRIVING",i=e?t.x:this.playerX,n=e?t.z:this.playerZ,s=this.stage==="BOSS"?this.bossX:He.x,o=this.stage==="BOSS"?this.bossZ:He.z,r=e&&this.deps.taxi.getSpeedMs()<14,l=this.mode==="ON_FOOT"&&Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8,c=r?"PRESS [E] TO EXIT CAB & FIGHT":l?"PRESS [E] TO RETURN TO CAB":"";return{mode:this.mode,stage:this.stage,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,pylonsRemaining:this.pylons.filter(h=>h.alive).length,ufoHp:Math.ceil(Math.max(0,this.ufoHp)),ufoMaxHp:this.ufoMaxHp,bossName:"DON CORLEONE PRIME",bossHp:Math.ceil(Math.max(0,this.bossHp)),bossMaxHp:this.bossMaxHp,enemiesRemaining:this.minions.filter(h=>h.alive).length,canToggleCab:r||l,promptText:c,speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:t.x,taxiZ:t.z,targetX:s,targetZ:o,distance:Math.hypot(i-s,n-o),boostCharge:this.deps.taxi.boostCharge,isBoosting:this.deps.taxi.isBoosting,overdriveRemaining:this.deps.gameState.overdriveRemaining}}handleInteract(){if(this.deps.gameState.state==="ACT3_UFO"&&!(this.mode==="DEAD"||this.mode==="VICTORY")){if(this.mode==="DRIVING")this.deps.taxi.getSpeedMs()<14&&this.exitCab();else if(this.mode==="ON_FOOT"){const t=this.deps.taxi.root.position;Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8&&this.returnToCab()}}}exitCab(){const t=this.deps.taxi;t.vx=0,t.vz=0,t.forwardSpeed=0,t.lateralSpeed=0,t.driftIntensity=0;const e=Math.cos(t.heading),i=-Math.sin(t.heading);this.playerX=t.root.position.x+e*2.5,this.playerZ=t.root.position.z+i*2.5,this.resolvePlayerCollisions(.55);const n=this.stage==="BOSS"?this.bossX:He.x,s=this.stage==="BOSS"?this.bossZ:He.z;this.playerYaw=Math.atan2(-(n-this.playerX),-(s-this.playerZ)),this.playerPitch=.08,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=68,this.deps.camera.updateProjectionMatrix(),this.mode="ON_FOOT",this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas)}returnToCab(){this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.mode="DRIVING",this.deps.camera.fov=58,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading)}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT3_UFO"||this.mode!=="ON_FOOT"||t.button!==0||(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT3_UFO"||this.mode!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.2,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.mode!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;const t=this.deps.gameState.overdriveRemaining>0;if(!t&&this.ammo<=0){this.startReload();return}t||this.ammo--,this.fireCooldown=t?.055:.11,this.muzzleFlashTimer=.048,this.recoilKick=Math.min(.12,this.recoilKick+(t?.046:.068)),this.recoilPitch+=t?.01:.017,this.fpsShakeTrauma=Math.min(.7,this.fpsShakeTrauma+(t?.14:.22)),this.deps.audio.playGunshot(),!t&&this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);const e=Math.cos(this.playerYaw),i=-Math.sin(this.playerYaw);this.deps.particles.emitShellSpark(this.playerX+e*.34,1.48,this.playerZ+i*.34,e,i);let n=95;for(const u of this.deps.city.aabbs){const p=Gv(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,u,n);p!==null&&p<n&&(n=p)}let s=!1,o=n,r="NONE",l=null,c=null,h=null;for(const u of this.barrels){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-.68*.68,y=m*m-4*x*f;if(y<0)continue;const _=(-m-Math.sqrt(y))/(2*x),S=this.tmpOrigin.y+this.tmpDir.y*_;_>=0&&_<o&&S>=0&&S<=1.35&&(o=_,r="BARREL",h=u)}if(this.bossAlive){const u=this.tmpOrigin.x-this.bossX,p=this.tmpOrigin.z-this.bossZ,g=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(g>1e-6){const x=2*(u*this.tmpDir.x+p*this.tmpDir.z),m=u*u+p*p-1.15*1.15,f=x*x-4*g*m;if(f>=0){const y=(-x-Math.sqrt(f))/(2*g),_=this.tmpOrigin.y+this.tmpDir.y*y;y>=0&&y<o&&_>=0&&_<=3.7&&(o=y,r="BOSS")}}}for(const u of this.pylons){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-1.2*1.2,y=m*m-4*x*f;if(y<0)continue;const _=(-m-Math.sqrt(y))/(2*x),S=this.tmpOrigin.y+this.tmpDir.y*_;_>=0&&_<o&&S>=0&&S<=4.8&&(o=_,r="PYLON",l=u)}for(const u of this.minions){if(!u.alive)continue;const p=this.tmpOrigin.x-u.x,g=this.tmpOrigin.z-u.z,x=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(x<1e-6)continue;const m=2*(p*this.tmpDir.x+g*this.tmpDir.z),f=p*p+g*g-.56*.56,y=m*m-4*x*f;if(y<0)continue;const _=(-m-Math.sqrt(y))/(2*x),S=this.tmpOrigin.y+this.tmpDir.y*_;_>=0&&_<o&&S>=0&&S<=1.95&&(o=_,r="MINION",c=u)}if(this.stage==="INVASION"&&this.ufoGroup.visible){const u=this.ufoGroup.position.x,p=this.ufoGroup.position.y-1.75,g=this.ufoGroup.position.z,x=this.tmpOrigin.x-u,m=this.tmpOrigin.y-p,f=this.tmpOrigin.z-g,y=x*this.tmpDir.x+m*this.tmpDir.y+f*this.tmpDir.z,_=x*x+m*m+f*f-3.2*3.2,S=y*y-_;if(S>=0){const R=-y-Math.sqrt(S);R>=0&&R<o&&(o=R,r="UFO")}}const d=this.muzzleTipAnchor.getWorldPosition(new A);this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,o),r==="BARREL"&&h?(h.hp-=26,this.deps.audio.playHitMarker(),this.deps.hud.triggerHitMarker(h.hp<=0),this.deps.particles.emitCollisionSparks(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z),s=!0,h.hp<=0&&this.detonateBarrel(h)):r==="BOSS"&&this.bossAlive?(this.bossHp-=t?34:28,this.bossFlash=.08,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.72,.2,8),Math.random()<.45&&this.spawnCashBill(this.bossX,2.2,this.bossZ),this.deps.hud.triggerHitMarker(this.bossHp<=0),s=!0,this.bossHp<=0&&(this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.deps.gameState.addComboScore("OVERKILL",500,"gold"),this.triggerVictoryClimax())):r==="PYLON"&&l?(l.hp-=t?38:32,l.flashTimer=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.22,.94,1,9),this.deps.hud.triggerHitMarker(l.hp<=0),s=!0,l.hp<=0&&(l.alive=!1,l.group.visible=!1,l.tether.visible=!1,this.ufoHp-=120,this.hitstopTimer=Math.max(this.hitstopTimer,.065),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(l.x,2.4,l.z,.2,.95,1,22),this.deps.gameState.addCash(125),this.deps.gameState.addComboScore("SHATTERED",400,"cyan"),this.deps.cityChaos.spawnPickup(l.x,l.z),this.deps.hud.showToast("Pylon shattered! UFO shields dropping!","gold"),(this.ufoHp<=0||this.pylons.every(u=>!u.alive))&&this.triggerPhase2Boss())):r==="MINION"&&c?(c.hp-=30,c.flashTimer=.08,c.x+=this.tmpDir.x*.42,c.z+=this.tmpDir.z*.42,c.group.position.set(c.x,0,c.z),this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.2,1,.6,8),this.deps.hud.triggerHitMarker(c.hp<=0),s=!0,c.hp<=0&&(c.alive=!1,c.muzzleGlint.visible=!1,this.hitstopTimer=Math.max(this.hitstopTimer,.042),this.deps.gameState.addComboScore("OVERKILL",250,"gold"),this.spawnCashBill(c.x,1,c.z),Math.random()<.42&&this.deps.cityChaos.spawnPickup(c.x+.5,c.z))):r==="UFO"&&(this.ufoHp-=22,this.ufoCoreFlash=.1,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.35,.95,1,10),this.deps.hud.triggerHitMarker(this.ufoHp<=0),s=!0,this.ufoHp<=0&&this.triggerPhase2Boss()),s||(this.deps.cityChaos.hitPropByRay(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,o),o<94&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.4),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z)),this.spawnTracer(d,this.tmpEnd,t?3532543:16769126,.085,t?.032:.024)}spawnCashBill(t,e,i){const n=new I(new j(.45,.08,.24),new Ot({color:5046152}));n.position.set(t,e,i),this.dynamicGroup.add(n);const s=Math.random()*Math.PI*2;this.cashBills.push({mesh:n,x:t,y:e,z:i,vx:Math.cos(s)*(2.5+Math.random()*4),vy:3.5+Math.random()*3.5,vz:Math.sin(s)*(2.5+Math.random()*4),collected:!1,age:0})}spawnOrbitalLaser(){const t=this.mode==="DRIVING"?this.deps.taxi.root.position:new A(this.playerX,0,this.playerZ),e=t.x+(Math.random()-.5)*9,i=t.z+(Math.random()-.5)*9,n=new Ot({color:16723524,transparent:!0,opacity:.72,side:he,blending:Me,depthWrite:!1}),s=new I(new Ni(2.1,2.75,28),n);s.rotation.x=-Math.PI/2,s.position.set(e,.06,i),this.dynamicGroup.add(s);const o=ih(16723558,.85),r=new I(new Et(1.1,1.5,26,20,1,!0),o);r.position.set(e,13,i),r.visible=!1,this.dynamicGroup.add(r),this.deps.audio.playLaserCharge(),this.lasers.push({targetRing:s,targetMat:n,beam:r,beamMat:o,x:e,z:i,sweepVx:(Math.random()-.5)*3.2,sweepVz:(Math.random()-.5)*3.2,phase:"TELEGRAPH",timer:1.35,damageTick:0})}spawnShockwave(t,e){const i=new Ot({color:16755234,transparent:!0,opacity:.85,side:he,blending:Me,depthWrite:!1}),n=new I(new Ni(.85,1.25,36),i);n.rotation.x=-Math.PI/2,n.position.set(t,.09,e),this.dynamicGroup.add(n),this.shockwaves.push({mesh:n,mat:i,x:t,z:e,radius:1.2,maxRadius:24,hitPlayer:!1})}spawnTracer(t,e,i,n,s){const o=new A().subVectors(e,t),r=o.length();if(r<.1)return;const l=new Ot({color:i,transparent:!0,opacity:.92,blending:Me,depthWrite:!1}),c=new I(new Et(s,s,r,5,1,!0),l);c.position.copy(t).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(de.DEFAULT_UP,o.normalize()),this.tracerGroup.add(c),this.tracers.push({mesh:c,mat:l,life:0,maxLife:n})}update(t){if(this.hitstopTimer>0){this.hitstopTimer-=t,this.deps.hud.updateAct3(this.getSnapshot());return}const e=t;if(this.elapsed+=e,this.deps.gameState.tickCombo(e),this.alienMix=Math.min(1,this.alienMix+e*.45),this.lightningTimer-=e,this.lightningTimer<=0&&(this.lightning=1,this.lightningTimer=3.2+Math.random()*4.5),this.lightning*=Math.exp(-5.5*e),this.ratingGagTimer-=e,this.ratingGagTimer<=0&&this.mode!=="VICTORY"){this.ratingGagTimer=4.2;const i=[["6.66 ★","REALITY: 12%"],["4.99 ★","FEDORA DETECTED"],["ERROR ★","ALIEN SURGE FEE"]];this.ratingGagIndex=(this.ratingGagIndex+1)%i.length,this.deps.gameState.ratingOverride=i[this.ratingGagIndex][0],this.deps.gameState.ratingTag=i[this.ratingGagIndex][1]}this.mode==="VICTORY"&&(this.glitchIntensity=Math.min(1,this.glitchIntensity+e*1.1),this.victoryTimer-=e,this.victoryTimer<=0&&this.deps.gameState.triggerNextActTeaser()),this.deps.onAtmosphereChange(this.alienMix,this.lightning,this.glitchIntensity),this.deps.audio.updateUfoHum(this.mode!=="VICTORY"&&this.mode!=="DEAD",e),this.ufoGroup.visible&&(this.ufoSpinRing.rotation.y+=e*1.15,this.ufoGroup.position.y=He.y+Math.sin(this.elapsed*1.3)*.75,this.ufoTractorMat.uniforms.uTime.value=this.elapsed,this.ufoCoreFlash>0&&(this.ufoCoreFlash-=e,this.ufoCoreMat.emissive.setHex(this.ufoCoreFlash>0?16777215:2879231)));for(const i of this.pylons)i.alive&&(i.ring.rotation.y+=e*2.4,i.ring.rotation.x=Math.sin(this.elapsed*2+i.x)*.35,i.flashTimer>0&&(i.flashTimer-=e,i.coreMat.emissive.setHex(i.flashTimer>0?16777215:2025215)));if(this.portalGroup.visible)for(const i of this.portalMats)i.uniforms.uTime.value=this.elapsed;(this.mode==="DRIVING"||this.mode==="ON_FOOT")&&(this.laserCooldown-=e,this.laserCooldown<=0&&this.lasers.length<2&&(this.spawnOrbitalLaser(),this.laserCooldown=this.stage==="BOSS"?3.8:3.2)),this.updateLasers(e),this.updateShockwaves(e),this.updateTracers(e),this.updateCashBills(e),this.updateMinions(e),this.bossGroup.visible&&this.updateBoss(e),this.mode==="DRIVING"?this.updateDriving(e):this.mode==="ON_FOOT"?this.updateOnFoot(e):this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.hud.updateAct3(this.getSnapshot())}updateDriving(t){const{input:e,taxi:i,city:n,cityChaos:s,particles:o,audio:r,cameraRig:l,gameState:c}=this.deps,h=e.getDriveInput(),d=i.update(t,h,n.aabbs);d.boostJustTriggered&&(r.playBoostWhoosh(),l.addShake(.22)),d.driftCompletedPoints>0&&(c.addComboScore("DRIFT",d.driftCompletedPoints,"gold"),r.playComboUp(c.combo)),d.isBoosting&&(o.emitExhaustFlame(d.rearLeftWorld.x,d.rearLeftWorld.y+.16,d.rearLeftWorld.z,i.vx,i.vz),o.emitExhaustFlame(d.rearRightWorld.x,d.rearRightWorld.y+.16,d.rearRightWorld.z,i.vx,i.vz)),s.updateDriving(t,i,d.isBoosting,x=>{x==="REPAIR"&&(this.hp=Math.min(this.maxHp,this.hp+25)),x==="AMMO"&&(this.ammo=this.maxAmmo),x==="OVERDRIVE"&&(c.overdriveRemaining=7)});const u=this.stage==="BOSS"?this.bossX:He.x,p=this.stage==="BOSS"?this.bossZ:He.z;s.updateNavChevron(i.root.position,u,p,2686873,this.elapsed,this.mode==="DRIVING");for(const x of d.collisions)o.emitCollisionSparks(x.point.x,.2,x.point.z,x.normal.x,x.normal.z),r.playCollision(x.impactSpeed),l.addShake(Math.min(1,x.impactSpeed/18));if(d.driftIntensity>.16&&d.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,o.emitDriftSmoke(d.rearLeftWorld.x,d.rearLeftWorld.y,d.rearLeftWorld.z,i.vx,i.vz,d.driftIntensity),o.emitDriftSmoke(d.rearRightWorld.x,d.rearRightWorld.y,d.rearRightWorld.z,i.vx,i.vz,d.driftIntensity);this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.14,this.updateStreetlightPool());const g=i.getVehicleSpec();r.updateVehicleAudio(d.speedKmh,Math.max(h.throttle,h.brake),d.driftIntensity,!0,d.isBoosting,d.rpm,g.enginePitchScale,i.vehicleId),l.updateChase(t,i.root.position,i.heading,d.speedMs,d.isBoosting,i.vx,i.vz)}updateOnFoot(t){const{input:e,camera:i,audio:n,cityChaos:s,gameState:o,hud:r}=this.deps;n.updateVehicleAudio(0,0,0,!1),s.updateNavChevron(this.deps.taxi.root.position,0,0,2686873,this.elapsed,!1),s.updateOnFoot(t,this.playerX,this.playerZ,T=>{T==="REPAIR"?(this.hp=Math.min(this.maxHp,this.hp+30),r.showToast("REPAIR +30 HP","gold")):T==="AMMO"?(this.ammo=this.maxAmmo,this.reloadTimer=0,r.showToast("AMMO FULL","info")):T==="OVERDRIVE"&&(o.overdriveRemaining=7,this.ammo=this.maxAmmo,this.reloadTimer=0,r.showToast("OVERDRIVE! 2X FIRE RATE","info"))});const{dx:l,dy:c}=e.consumeMouseDelta(),h=.0022;this.playerYaw-=l*h,this.playerPitch=Math.max(-.8,Math.min(.95,this.playerPitch-c*h));const d=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),u=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),p=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),g=p?9.4:5.8;let x=-Math.sin(this.playerYaw)*d+Math.cos(this.playerYaw)*u,m=-Math.cos(this.playerYaw)*d-Math.sin(this.playerYaw)*u;const f=Math.hypot(x,m);f>1e-4&&(x=x/f*g,m=m/f*g,this.bobPhase+=t*(p?13:8.5)),this.playerX+=x*t,this.playerZ+=m*t,this.resolvePlayerCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-l*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(c*4e-4-this.swayY)*(1-Math.exp(-12*t));const y=f>1e-4?Math.cos(this.bobPhase*.5)*.012:0,_=f>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,S=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.2)*Math.PI):0;this.weaponRoot.position.set(.28+y+this.swayX,-.26-_+this.swayY-S*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-S*.65,this.swayX*2,S*.35);let R=0,b=0;if(this.fpsShakeTrauma>.001){const T=this.fpsShakeTrauma*this.fpsShakeTrauma*.14;R=(Math.random()*2-1)*T,b=(Math.random()*2-1)*T,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+R,1.65+_*.6+b,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,i.rotation.z=0,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ))}updateLasers(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.lasers.length-1;n>=0;n--){const s=this.lasers[n];if(s.timer-=t,s.beamMat.uniforms.uTime.value=this.elapsed,s.phase==="TELEGRAPH"){const o=.8+Math.sin(this.elapsed*18)*.14;s.targetRing.scale.setScalar(o),s.timer<=0&&(s.phase="FIRE",s.timer=.85,s.beam.visible=!0,this.deps.audio.playLaserZap(),this.deps.cameraRig.addShake(.32),this.fpsShakeTrauma=Math.max(this.fpsShakeTrauma,.35),this.deps.particles.emitPlasmaBurst(s.x,.6,s.z,1,.22,.45,16))}else s.x+=s.sweepVx*t,s.z+=s.sweepVz*t,s.targetRing.position.set(s.x,.06,s.z),s.beam.position.set(s.x,13,s.z),s.damageTick-=t,s.damageTick<=0&&Math.hypot(e-s.x,i-s.z)<2.8&&(s.damageTick=.35,this.damagePlayer(10)),s.timer<=0&&(this.dynamicGroup.remove(s.targetRing),this.dynamicGroup.remove(s.beam),s.targetRing.geometry.dispose(),s.targetMat.dispose(),s.beam.geometry.dispose(),s.beamMat.dispose(),this.lasers.splice(n,1))}}updateShockwaves(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.shockwaves.length-1;n>=0;n--){const s=this.shockwaves[n];s.radius+=t*13.5,s.mesh.scale.setScalar(s.radius),s.mat.opacity=Math.max(0,(1-s.radius/s.maxRadius)*.85),!s.hitPlayer&&Math.abs(Math.hypot(e-s.x,i-s.z)-s.radius)<1.15&&(s.hitPlayer=!0,this.damagePlayer(12)),s.radius>=s.maxRadius&&(this.dynamicGroup.remove(s.mesh),s.mesh.geometry.dispose(),s.mat.dispose(),this.shockwaves.splice(n,1))}}updateBoss(t){if(!this.bossAlive){this.bossDeathTilt<Math.PI/2-.05&&(this.bossDeathTilt+=t*2.8,this.bossGroup.rotation.x=-this.bossDeathTilt);return}const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;if(this.bossGroup.rotation.y=Math.atan2(e-this.bossX,i-this.bossZ),this.bossX+=this.bossStrafeDir*2.6*t,Math.abs(this.bossX)>7.5&&(this.bossStrafeDir*=-1),this.bossGroup.position.set(this.bossX,0,this.bossZ),this.bossFlash>0&&(this.bossFlash-=t,this.bossCoatMat.emissive.setHex(this.bossFlash>0?16759603:0)),!(this.mode!=="DRIVING"&&this.mode!=="ON_FOOT")&&(this.bossTelegraph>0?(this.bossTelegraph-=t,this.bossMuzzleGlint.visible=!0,this.bossTelegraph<=0&&(this.bossMuzzleGlint.visible=!1,this.bossFireVolley(e,i),this.bossFireCooldown=2)):(this.bossFireCooldown-=t,this.bossFireCooldown<=0&&(this.bossTelegraph=.4)),this.bossShockwaveCooldown-=t,this.bossShockwaveCooldown<=0&&(this.bossShockwaveCooldown=5.4,this.spawnShockwave(this.bossX,this.bossZ),this.deps.audio.playLaserZap()),this.bossSummonCooldown-=t,this.bossSummonCooldown<=0&&this.minions.filter(n=>n.alive).length<3)){this.bossSummonCooldown=7.5;const n=Math.random()>.5?-10.5:10.5;this.spawnMinion(n,12,!1),this.deps.particles.emitPlasmaBurst(n,1.5,12,1,.25,.85,12),this.deps.audio.playPortalWhoosh()}}bossFireVolley(t,e){this.deps.audio.playEnemyShot();const i=new A(this.bossX,2.05,this.bossZ),n=Math.atan2(t-this.bossX,e-this.bossZ);for(let s=-2;s<=2;s++){const o=n+s*.12,r=new A(this.bossX+Math.sin(o)*38,1.2,this.bossZ+Math.cos(o)*38);this.spawnTracer(i,r,16755234,.16,.036)}Math.hypot(t-this.bossX,e-this.bossZ)<28&&Math.random()<.55&&this.damagePlayer(9)}updateMinions(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.minions){if(n.flashTimer>0&&(n.flashTimer-=t,n.bodyMat.emissive.setHex(n.flashTimer>0?16777215:602146)),!n.alive){n.deathTilt<Math.PI/2-.05&&(n.deathTilt+=t*4.2,n.group.rotation.x=-n.deathTilt);continue}const s=e-n.x,o=i-n.z,r=Math.hypot(s,o);n.group.rotation.y=Math.atan2(s,o),n.strafeTimer-=t,n.strafeTimer<=0&&(n.strafeDir*=-1,n.strafeTimer=1.2+Math.random()*1.3);const l=r>.01?s/r:0,c=r>.01?o/r:1;if(n.x+=-c*n.strafeDir*2.2*t,n.z+=l*n.strafeDir*2.2*t,n.x=Math.max(-14,Math.min(14,n.x)),n.z=Math.max(-28,Math.min(28,n.z)),n.group.position.set(n.x,0,n.z),this.mode==="ON_FOOT"&&r<34)if(n.telegraphTimer>0){if(n.telegraphTimer-=t,n.muzzleGlint.visible=!0,n.telegraphTimer<=0){n.muzzleGlint.visible=!1,this.deps.audio.playEnemyShot();const h=new A(e+(Math.random()-.5)*1.6,1.35,i+(Math.random()-.5)*1.6);this.spawnTracer(new A(n.x,1.2,n.z),h,2686873,.12,.022),Math.hypot(h.x-e,h.z-i)<1.1&&this.damagePlayer(6),n.fireCooldown=1.6+Math.random()*1}}else n.fireCooldown-=t,n.fireCooldown<=0&&(n.telegraphTimer=.34)}}damagePlayer(t){this.mode!=="DRIVING"&&this.mode!=="ON_FOOT"||(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.38),this.deps.cameraRig.addShake(.28),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.mode="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0,"ACT 3")))}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}updateCashBills(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.cashBills)n.collected||(n.age+=t,n.y>.35&&(n.vy-=9.5*t,n.x+=n.vx*t,n.y=Math.max(.35,n.y+n.vy*t),n.z+=n.vz*t),n.mesh.position.set(n.x,n.y+Math.sin(n.age*4)*.06,n.z),n.mesh.rotation.y+=t*3,Math.hypot(e-n.x,i-n.z)<2.6&&(n.collected=!0,n.mesh.visible=!1,this.deps.gameState.addCash(15),this.deps.audio.playCashPickup()))}resolvePlayerCollisions(t){const e=[...this.deps.city.aabbs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),o=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),r=this.playerX-s,l=this.playerZ-o,c=r*r+l*l;if(!(c>=t*t))if(c>1e-6){const h=Math.sqrt(c),d=t-h;this.playerX+=r/h*d,this.playerZ+=l/h*d}else this.playerX+=t}}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],r=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:r*r+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}const Se={x:0,y:7.5,z:14};function ar(a,t,e,i,n){const s=document.createElement("canvas");s.width=512,s.height=192;const o=s.getContext("2d");o.fillStyle=e,o.fillRect(0,0,s.width,s.height),o.strokeStyle=i,o.lineWidth=10,o.strokeRect(8,8,s.width-16,s.height-16),o.fillStyle="rgba(255,255,255,0.08)",o.fillRect(0,42,s.width,8),o.fillRect(0,128,s.width,6),o.textAlign="center",o.textBaseline="middle",o.fillStyle=n,o.font='bold 48px "Impact", "Arial Black", sans-serif',o.fillText(a,s.width/2,t?78:96),t&&(o.fillStyle="#ffffff",o.font='bold 26px "Consolas", monospace',o.fillText(t,s.width/2,134));const r=new Ze(s);return r.colorSpace=ve,r}function Vv(a,t){return new Ie({uniforms:{uTime:{value:0},uColorA:{value:new et(a)},uColorB:{value:new et(t)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:he,blending:Me})}function nh(){const a=new yt,t=new J({color:16765514,emissive:new et(6699776),emissiveIntensity:.45,roughness:.35,metalness:.2}),e=new I(new j(1.75,1.85,.72),t);a.add(e);const i=new I(new Et(.32,.38,1.65,8),t);i.position.set(-.78,1.55,0),i.rotation.z=.22,a.add(i);for(let s=0;s<6;s++){const o=-.68+s*.28,r=new I(new Et(.14,.14,.92,6),t);r.rotation.z=Math.PI/2,r.position.set(.98,o,.12+s%2*.08),a.add(r)}const n=new I(new j(1.9,.55,.9),new Ot({color:16723622}));return n.position.set(-.1,-1.2,0),a.add(n),a}function Wv(){const a=new yt,t=new J({color:16105512,emissive:new et(4861952),emissiveIntensity:.35,roughness:.32}),e=new Ot({color:3532543,wireframe:!0}),i=new I(new j(1.9,.72,4.1),t),n=new I(new j(1.6,.62,1.9),t);n.position.set(0,.62,-.15);const s=new I(new j(2.1,1.45,4.3),e);return s.position.y=.3,a.add(i,n,s),a}function Xv(a,t,e,i,n,s,o,r){const l=Math.abs(i)>1e-6?1/i:1e9,c=Math.abs(n)>1e-6?1/n:1e9,h=Math.abs(s)>1e-6?1/s:1e9,d=(o.minX-a)*l,u=(o.maxX-a)*l,p=(0-t)*c,g=(o.height-t)*c,x=(o.minZ-e)*h,m=(o.maxZ-e)*h,f=Math.max(Math.min(d,u),Math.min(p,g),Math.min(x,m)),y=Math.min(Math.max(d,u),Math.max(p,g),Math.max(x,m));return y>=0&&f<=y&&f<=r?f>=0?f:0:null}class qv{id="ACT4_GLITCH";deps;worldGroup=new yt;propsGroup=new yt;dynamicGroup=new yt;tracerGroup=new yt;finaleGroup=new yt;floatingHands=[];floatingCabs=[];wireRings=[];portalMats=[];coreGroup=new yt;coreMesh;coreCage;coreMat;coreLight;coreHp=480;coreMaxHp=480;coreFlash=0;coreShockwaveCd=4.6;coreSummonCd=6.5;weaponRoot=new yt;muzzleFlashMesh;muzzleLight;muzzleTipAnchor=new de;drones=[];popups=[];nodes=[];shockwaves=[];tracers=[];confetti=[];mode="DRIVING";stage="STAGE1_SWARM";elapsed=0;slopMix=0;glitchLevel=.25;finaleTimer=-1;gagTimer=3.2;gagIndex=0;playerX=0;playerZ=-20;playerYaw=Math.PI;playerPitch=0;hp=100;maxHp=100;ammo=24;maxAmmo=24;fireCooldown=0;reloadTimer=0;muzzleFlashTimer=0;bobPhase=0;swayX=0;swayY=0;recoilKick=0;recoilPitch=0;fpsShakeTrauma=0;smokeTimer=0;lightUpdateTimer=0;nearestLamps=[];tmpOrigin=new A;tmpDir=new A;tmpEnd=new A;onKeyEBound=()=>this.handleInteract();onKeyFBound=()=>this.startReload();onCanvasMouseDownBound=t=>this.handleCanvasMouseDown(t);unbindE=null;unbindF=null;constructor(t){this.deps=t,this.worldGroup.visible=!1,this.worldGroup.add(this.propsGroup,this.dynamicGroup,this.tracerGroup,this.finaleGroup);const e=nh();e.position.set(-10.5,8.2,6),this.propsGroup.add(e),this.floatingHands.push(e);const i=nh();i.position.set(10.5,9.4,15),i.scale.x=-1,this.propsGroup.add(i),this.floatingHands.push(i);const n=[{text:"DELVERABLE!",sub:"Q4 SYNERGY 8K HDR",x:-11,y:12.2,z:20,ry:.35,bg:"#260822",b:"#ff3da6",fg:"#ffd24a"},{text:"5 STARS SYNERGY",sub:"MANDATORY ENTHUSIASM",x:11.5,y:12.8,z:10,ry:-.45,bg:"#071f2b",b:"#35e6ff",fg:"#35e6ff"},{text:"PROMPT: TAXI COOL 8K",sub:"REALISTIC RAIN NO HANDS",x:0,y:14.5,z:26,ry:0,bg:"#211805",b:"#ffd24a",fg:"#ff52a2"},{text:"TRENDNG DRIVER #1",sub:"NO REFUNDS GENERATED",x:-14,y:6.2,z:-2,ry:.85,bg:"#160b2e",b:"#a855f7",fg:"#4aff9d"}];for(const h of n){const d=ar(h.text,h.sub,h.bg,h.b,h.fg),u=new I(new j(7.2,2.7,.28),new Ot({map:d}));u.position.set(h.x,h.y,h.z),u.rotation.y=h.ry,this.propsGroup.add(u)}const s=[{x:-8.5,y:6.8,z:-8,rx:.25,rz:2.9},{x:9,y:7.5,z:2,rx:-.3,rz:.5},{x:3.5,y:10.6,z:21,rx:.15,rz:-.4}];for(const h of s){const d=Wv();d.position.set(h.x,h.y,h.z),d.rotation.set(h.rx,Math.random()*Math.PI,h.rz),this.propsGroup.add(d),this.floatingCabs.push(d)}const o=[3532543,16727462,16765514];for(let h=0;h<3;h++){const d=h===1?new gl(2.6,.25,48,8):new Mn(5.5+h*2.2,.18,8,28),u=new I(d,new Ot({color:o[h],wireframe:!0,transparent:!0,opacity:.65}));u.position.set(0,12.5+h*1.6,12),this.propsGroup.add(u),this.wireRings.push(u)}const r=[{x:-9.5,y:2.2,z:12,cA:16723622,cB:3532543},{x:9.5,y:2.2,z:12,cA:16765514,cB:10173951}];for(const h of r){const d=Vv(h.cA,h.cB);this.portalMats.push(d);const u=new I(new De(4.4,4.4),d);u.position.set(h.x,h.y,h.z),this.propsGroup.add(u)}this.coreMat=new J({color:16732067,emissive:new et(16723622),emissiveIntensity:1.85,roughness:.18,metalness:.65}),this.coreMesh=new I(new Za(2.1,1),this.coreMat),this.coreGroup.add(this.coreMesh),this.coreCage=new I(new Za(2.95,0),new Ot({color:3532543,wireframe:!0})),this.coreGroup.add(this.coreCage),this.coreLight=new bi(16727462,26,36,1.5),this.coreGroup.add(this.coreLight),this.coreGroup.position.set(Se.x,Se.y,Se.z),this.coreGroup.visible=!1,this.worldGroup.add(this.coreGroup),this.deps.scene.add(this.worldGroup);const{muzzleFlash:l,muzzleLight:c}=this.buildTommyGun();this.muzzleFlashMesh=l,this.muzzleLight=c,this.weaponRoot.visible=!1,this.deps.camera.add(this.weaponRoot)}buildTommyGun(){const t=new J({color:2501688,roughness:.32,metalness:.82}),e=new J({color:1448226,roughness:.45,metalness:.72}),i=new J({color:6042653,roughness:.62,metalness:.08}),n=new J({color:13935690,roughness:.35,metalness:.8}),s=new I(new j(.085,.095,.42),t);s.position.set(0,0,-.1),this.weaponRoot.add(s);const o=new I(new Et(.018,.022,.46,10),e);o.rotation.x=Math.PI/2,o.position.set(0,.012,-.5),this.weaponRoot.add(o);const r=new I(new Et(.095,.095,.072,16),e);r.rotation.x=Math.PI/2,r.position.set(0,-.11,-.2),this.weaponRoot.add(r);const l=new I(new Et(.025,.025,.078,12),n);l.rotation.x=Math.PI/2,l.position.set(0,-.11,-.2),this.weaponRoot.add(l);const c=new I(new j(.044,.135,.055),i);c.position.set(0,-.095,-.46),c.rotation.x=.2,this.weaponRoot.add(c);const h=new I(new tn(.14,0),new Ot({color:3532543,transparent:!0,opacity:.95,blending:Me,depthWrite:!1}));h.scale.set(.95,.95,2.2),h.position.set(0,.012,-.82),h.visible=!1,this.weaponRoot.add(h);const d=new bi(3532543,0,8.5,2);return d.position.set(0,.04,-.9),this.weaponRoot.add(d),this.muzzleTipAnchor.position.set(0,.012,-.8),this.weaponRoot.add(this.muzzleTipAnchor),this.weaponRoot.position.set(.28,-.26,-.46),{muzzleFlash:h,muzzleLight:d}}enter(){this.worldGroup.visible=!0,this.unbindE=this.deps.input.onKeyPress("KeyE",this.onKeyEBound),this.unbindF=this.deps.input.onKeyPress("KeyF",this.onKeyFBound),this.deps.canvas.addEventListener("mousedown",this.onCanvasMouseDownBound),this.reset(),this.deps.audio.playDistortedChime(),this.deps.audio.playErrorBeep(),this.deps.hud.showDialogue("Act IV · AI-Slop Apocalypse",'"The city has been fine-tuned too far. Exit [E] and purge the T-posing passengers & the Prompt Core!"'),this.deps.hud.showToast("WARNING: REALITY HALLUCINATING — PRESS [E] TO FIGHT","warn")}exit(){this.worldGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.audio.updateVehicleAudio(0,0,0,!1),this.deps.audio.updateGlitchStutter(!1,0),this.deps.onAtmosphereChange(0,0,0,0),this.deps.hud.setCookieSpamVisible(!1),this.unbindE?.(),this.unbindF?.(),this.unbindE=null,this.unbindF=null,this.deps.canvas.removeEventListener("mousedown",this.onCanvasMouseDownBound),this.clearDynamic()}reset(){this.clearDynamic(),this.mode="DRIVING",this.stage="STAGE1_SWARM",this.slopMix=.65,this.glitchLevel=.22,this.finaleTimer=-1,this.coreGroup.visible=!1,this.coreHp=this.coreMaxHp,this.coreFlash=0,this.coreShockwaveCd=4.6,this.coreSummonCd=6.5,this.hp=this.maxHp,this.ammo=this.maxAmmo,this.fireCooldown=0,this.reloadTimer=0,this.muzzleFlashTimer=0,this.recoilKick=0,this.recoilPitch=0,this.fpsShakeTrauma=0,this.deps.gameState.ratingOverride="NaN ★",this.deps.gameState.ratingTag="RATE US 5 STARS OR ELSE",this.deps.gameState.weirdness=999,this.deps.hud.setFlatlinedVisible(!1),this.deps.hud.setCookieSpamVisible(!0),this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.deps.camera.fov=58,this.deps.camera.rotation.z=0,this.deps.camera.updateProjectionMatrix(),this.deps.particles.clear(),this.deps.taxi.reset(0,-24,0),this.deps.taxi.setOccupied(!1),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading);const t=[{x:-6.5,z:10},{x:6.5,z:10},{x:-3.5,z:15},{x:3.5,z:15},{x:0,z:19},{x:0,z:8}];for(const i of t)this.spawnGlitchDrone(i.x,i.z);const e=[{title:"ACCEPT 4,291",sub:"COOKIES? [SHOOT TO CLOSE]",x:-5.5,y:3.1,z:4.5,bg:"#1e1030",b:"#ff3da6",fg:"#ffd24a"},{title:"UPGRADE TO",sub:"5★ PRO+ ($99.99/SEC)",x:5.5,y:3.3,z:4.5,bg:"#082430",b:"#35e6ff",fg:"#4aff9d"},{title:"VERIFY HUMAN",sub:"SELECT ALL TAXIS (0/9)",x:0,y:4.2,z:10.5,bg:"#2c1905",b:"#ffd24a",fg:"#ff6b7a"}];for(const i of e){const n=ar(i.title,i.sub,i.bg,i.b,i.fg),s=new I(new De(3.4,1.35),new Ot({map:n,side:he}));s.position.set(i.x,i.y,i.z),this.dynamicGroup.add(s),this.popups.push({mesh:s,x:i.x,y:i.y,z:i.z,alive:!0,phase:Math.random()*6.28})}this.deps.onAtmosphereChange(this.slopMix,this.glitchLevel,0,0),this.updateStreetlightPool()}clearDynamic(){this.dynamicGroup.clear(),this.tracerGroup.clear(),this.finaleGroup.clear(),this.drones.length=0,this.popups.length=0,this.nodes.length=0,this.shockwaves.length=0,this.tracers.length=0,this.confetti.length=0}spawnGlitchDrone(t,e){const i=new yt,n=[16723622,3532543,16765514],s=n[Math.floor(Math.random()*n.length)],o=new J({color:2102568,emissive:new et(s),emissiveIntensity:.42,roughness:.45}),r=new Ot({color:s,wireframe:!0}),l=new I(new j(.68,1.35,.36),o);l.position.y=1.05,i.add(l);const c=new I(new j(2.15,.2,.2),o);c.position.y=1.48,i.add(c);for(const u of[-1,1])for(let p=0;p<6;p++){const g=new I(new j(.18,.04,.04),new Ot({color:16765514}));g.position.set(u*1.15,1.34+p*.055,(p-2.5)*.035),i.add(g)}const h=new I(new j(.42,.42,.42),o);h.position.y=1.96,i.add(h);const d=new I(new j(.9,2.2,.6),r);d.position.y=1.12,i.add(d),i.position.set(t,0,e),this.dynamicGroup.add(i),this.drones.push({group:i,bodyMat:o,x:t,z:e,hp:60,alive:!0,strafeDir:Math.random()>.5?1:-1,strafeTimer:1+Math.random()*1.4,fireCooldown:1.4+Math.random()*1.4,flashTimer:0,deathTilt:0})}enterStage2Core(){if(this.stage==="STAGE2_CORE")return;this.stage="STAGE2_CORE",this.coreGroup.visible=!0,this.coreHp=this.coreMaxHp,this.deps.audio.playBossSting(),this.deps.particles.emitPlasmaBurst(Se.x,Se.y,Se.z,1,.25,.85,30);const t=[3532543,16727462,16765514];for(let e=0;e<3;e++){const i=new J({color:t[e],emissive:new et(t[e]),emissiveIntensity:2,roughness:.2}),n=new I(new tn(.95,0),i);this.dynamicGroup.add(n);const s=new I(new Et(.08,.08,1,6,1,!0),new Ot({color:t[e],transparent:!0,opacity:.6,blending:Me,depthWrite:!1}));this.dynamicGroup.add(s),this.nodes.push({mesh:n,mat:i,tether:s,angle:e/3*Math.PI*2,x:Se.x,y:Se.y-2.2,z:Se.z,hp:110,alive:!0,flashTimer:0})}this.deps.hud.showDialogue("THE PROMPT CORE",'"ERROR: TOO MANY FINGERS DETECTED. Destroy the 3 orbiting Hallucination Nodes to expose the Core!"'),this.deps.hud.showToast("STAGE 2: DESTROY THE 3 HALLUCINATION NODES","warn")}triggerFinale(){this.mode="FINALE",this.finaleTimer=2.6,this.coreGroup.visible=!1,this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setCookieSpamVisible(!1),this.deps.audio.playBrokenFanfare(),this.deps.gameState.addCash(5e3),this.deps.gameState.weirdness=999,this.deps.particles.emitPlasmaBurst(Se.x,Se.y,Se.z,1,.85,.2,48),this.deps.particles.emitPlasmaBurst(Se.x,Se.y,Se.z,.2,.95,1,42);const t=new j(.65,.08,.34),e=new Ot({color:3735418}),i=new tn(.45,0),n=new Ot({color:16765514});for(let o=0;o<64;o++){const r=o%2===0,l=new I(r?i:t,r?n:e);l.position.set(Se.x,Se.y,Se.z),this.finaleGroup.add(l);const c=Math.random()*Math.PI*2,h=4+Math.random()*14;this.confetti.push({mesh:l,vx:Math.cos(c)*h,vy:3+Math.random()*11,vz:Math.sin(c)*h,rx:(Math.random()-.5)*6,ry:(Math.random()-.5)*6})}const s=[{t:"GENERATED IN 0.04s",y:6.2,x:-4.5,bg:"#160926",b:"#35e6ff",fg:"#ffd24a"},{t:"NO REFUNDS",y:4.8,x:4.8,bg:"#260814",b:"#ff3da6",fg:"#ffffff"},{t:"5.00 ★ SYNERGY",y:8,x:0,bg:"#211904",b:"#ffd24a",fg:"#38ff7a"}];for(const o of s){const r=ar(o.t,"",o.bg,o.b,o.fg),l=new I(new De(5.6,1.8),new Ot({map:r,side:he}));l.position.set(o.x,o.y,12),this.finaleGroup.add(l)}this.deps.hud.showToast("CORE SHATTERED · GENERATED IN 0.04s · NO REFUNDS","gold")}getSnapshot(){const t=this.deps.taxi.root.position,e=this.mode==="DRIVING",i=e?t.x:this.playerX,n=e?t.z:this.playerZ,s=this.nodes.filter(c=>c.alive).length,o=this.stage==="STAGE2_CORE"&&s===0,r=e&&this.deps.taxi.getSpeedMs()<14,l=this.mode==="ON_FOOT"&&Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8;return{mode:this.mode,stage:this.stage,hp:Math.ceil(this.hp),maxHp:this.maxHp,ammo:this.ammo,maxAmmo:this.maxAmmo,isReloading:this.reloadTimer>0,dronesRemaining:this.drones.filter(c=>c.alive).length,nodesRemaining:s,coreHp:Math.ceil(Math.max(0,this.coreHp)),coreMaxHp:this.coreMaxHp,coreExposed:o,canToggleCab:r||l,promptText:r?"PRESS [E] TO EXIT CAB & PURGE":l?"PRESS [E] TO RETURN TO CAB":"",speedKmh:this.deps.taxi.getSpeedKmh(),driftIntensity:this.deps.taxi.driftIntensity,taxiHeading:this.deps.taxi.heading,taxiX:t.x,taxiZ:t.z,targetX:Se.x,targetZ:Se.z,distance:Math.hypot(i-Se.x,n-Se.z)}}handleInteract(){if(this.deps.gameState.state==="ACT4_GLITCH"&&!(this.mode==="DEAD"||this.mode==="FINALE")){if(this.mode==="DRIVING")this.deps.taxi.getSpeedMs()<14&&this.exitCab();else if(this.mode==="ON_FOOT"){const t=this.deps.taxi.root.position;Math.hypot(this.playerX-t.x,this.playerZ-t.z)<=6.8&&this.returnToCab()}}}exitCab(){const t=this.deps.taxi;t.vx=0,t.vz=0,t.forwardSpeed=0,t.lateralSpeed=0,t.driftIntensity=0;const e=Math.cos(t.heading),i=-Math.sin(t.heading);this.playerX=t.root.position.x+e*2.5,this.playerZ=t.root.position.z+i*2.5,this.resolvePlayerCollisions(.55),this.playerYaw=Math.atan2(-(Se.x-this.playerX),-(Se.z-this.playerZ)),this.playerPitch=.08,this.deps.camera.rotation.order="YXZ",this.deps.camera.fov=68,this.deps.camera.updateProjectionMatrix(),this.mode="ON_FOOT",this.weaponRoot.visible=!0,this.deps.input.consumeMouseDelta(),this.deps.input.requestPointerLock(this.deps.canvas)}returnToCab(){this.deps.input.exitPointerLock(),this.weaponRoot.visible=!1,this.mode="DRIVING",this.deps.camera.fov=58,this.deps.camera.rotation.z=0,this.deps.camera.updateProjectionMatrix(),this.deps.cameraRig.snapBehind(this.deps.taxi.root.position,this.deps.taxi.heading)}handleCanvasMouseDown(t){this.deps.gameState.state!=="ACT4_GLITCH"||this.mode!=="ON_FOOT"||t.button!==0||(this.deps.audio.unlock(),this.deps.input.isPointerLocked()||this.deps.input.requestPointerLock(this.deps.canvas),this.tryFire())}startReload(){this.deps.gameState.state!=="ACT4_GLITCH"||this.mode!=="ON_FOOT"||this.reloadTimer>0||this.ammo>=this.maxAmmo||(this.reloadTimer=1.15,this.deps.audio.playReload(),this.deps.hud.showToast("Reloading...","info"))}tryFire(){if(this.mode!=="ON_FOOT"||this.reloadTimer>0||this.fireCooldown>0)return;if(this.ammo<=0){this.startReload();return}this.ammo--,this.fireCooldown=.11,this.muzzleFlashTimer=.048,this.recoilKick=Math.min(.11,this.recoilKick+.068),this.recoilPitch+=.017,this.fpsShakeTrauma=Math.min(.65,this.fpsShakeTrauma+.22),this.deps.audio.playGunshot(),this.ammo===0&&this.startReload(),this.tmpOrigin.copy(this.deps.camera.position),this.deps.camera.getWorldDirection(this.tmpDir);let t=95;for(const c of this.deps.city.aabbs){const h=Xv(this.tmpOrigin.x,this.tmpOrigin.y,this.tmpOrigin.z,this.tmpDir.x,this.tmpDir.y,this.tmpDir.z,c,t);h!==null&&h<t&&(t=h)}let e=t,i="NONE",n=null,s=null,o=null;for(const c of this.drones){if(!c.alive)continue;const h=this.tmpOrigin.x-c.x,d=this.tmpOrigin.z-c.z,u=this.tmpDir.x*this.tmpDir.x+this.tmpDir.z*this.tmpDir.z;if(u<1e-6)continue;const p=2*(h*this.tmpDir.x+d*this.tmpDir.z),g=h*h+d*d-.85*.85,x=p*p-4*u*g;if(x<0)continue;const m=(-p-Math.sqrt(x))/(2*u),f=this.tmpOrigin.y+this.tmpDir.y*m;m>=0&&m<e&&f>=0&&f<=2.3&&(e=m,i="DRONE",n=c)}for(const c of this.popups){if(!c.alive)continue;const h=this.tmpOrigin.x-c.x,d=this.tmpOrigin.y-c.y,u=this.tmpOrigin.z-c.z,p=h*this.tmpDir.x+d*this.tmpDir.y+u*this.tmpDir.z,g=h*h+d*d+u*u-1.55*1.55,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="POPUP",s=c)}}for(const c of this.nodes){if(!c.alive)continue;const h=this.tmpOrigin.x-c.x,d=this.tmpOrigin.y-c.y,u=this.tmpOrigin.z-c.z,p=h*this.tmpDir.x+d*this.tmpDir.y+u*this.tmpDir.z,g=h*h+d*d+u*u-1.35*1.35,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="NODE",o=c)}}if(this.stage==="STAGE2_CORE"&&this.coreGroup.visible){const c=this.coreGroup.position.y,h=this.tmpOrigin.x-Se.x,d=this.tmpOrigin.y-c,u=this.tmpOrigin.z-Se.z,p=h*this.tmpDir.x+d*this.tmpDir.y+u*this.tmpDir.z,g=h*h+d*d+u*u-2.9*2.9,x=p*p-g;if(x>=0){const m=-p-Math.sqrt(x);m>=0&&m<e&&(e=m,i="CORE")}}const r=this.muzzleTipAnchor.getWorldPosition(new A);this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir,e),i==="DRONE"&&n?(n.hp-=30,n.flashTimer=.08,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.25,.85,8),this.deps.hud.triggerHitMarker(n.hp<=0),n.hp<=0&&(n.alive=!1,this.deps.audio.playDistortedChime(),this.deps.gameState.addCash(75),this.stage==="STAGE1_SWARM"&&this.drones.every(c=>!c.alive)&&this.enterStage2Core())):i==="POPUP"&&s?(s.alive=!1,s.mesh.visible=!1,this.deps.audio.playErrorBeep(),this.deps.particles.emitPlasmaBurst(s.x,s.y,s.z,.2,.95,1,14),this.deps.gameState.addCash(50),this.deps.hud.triggerHitMarker(!0),this.deps.hud.showToast("POP-UP TERMINATED · +$50","gold")):i==="NODE"&&o?(o.hp-=30,o.flashTimer=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,.25,.95,1,10),this.deps.hud.triggerHitMarker(o.hp<=0),o.hp<=0&&(o.alive=!1,o.mesh.visible=!1,o.tether.visible=!1,this.deps.audio.playDistortedChime(),this.deps.audio.playExplosion(),this.deps.particles.emitPlasmaBurst(o.x,o.y,o.z,1,.85,.2,20),this.nodes.every(c=>!c.alive)&&this.deps.hud.showToast("PROMPT CORE EXPOSED — FIRE AT WILL!","gold"))):i==="CORE"?this.nodes.some(h=>h.alive)?(this.deps.audio.playErrorBeep(),this.deps.hud.showToast(`SHIELDED — DESTROY ${this.nodes.filter(h=>h.alive).length} ORBITING NODES FIRST`,"warn")):(this.coreHp-=32,this.coreFlash=.09,this.deps.audio.playHitMarker(),this.deps.particles.emitPlasmaBurst(this.tmpEnd.x,this.tmpEnd.y,this.tmpEnd.z,1,.72,.25,10),this.deps.hud.triggerHitMarker(this.coreHp<=0),this.coreHp<=0&&this.triggerFinale()):e<94&&this.deps.particles.emitCollisionSparks(this.tmpEnd.x,Math.max(.15,this.tmpEnd.y-.4),this.tmpEnd.z,-this.tmpDir.x,-this.tmpDir.z);const l=Math.random()>.5?3532543:16732067;this.spawnTracer(r,this.tmpEnd,l,.085,.026)}spawnShockwave(t,e){const i=new Ot({color:Math.random()>.5?16723622:3532543,transparent:!0,opacity:.82,side:he,blending:Me,depthWrite:!1}),n=new I(new Ni(.85,1.25,36),i);n.rotation.x=-Math.PI/2,n.position.set(t,.09,e),this.dynamicGroup.add(n),this.shockwaves.push({mesh:n,mat:i,x:t,z:e,radius:1.2,maxRadius:26,hitPlayer:!1})}spawnTracer(t,e,i,n,s){const o=new A().subVectors(e,t),r=o.length();if(r<.1)return;const l=new Ot({color:i,transparent:!0,opacity:.92,blending:Me,depthWrite:!1}),c=new I(new Et(s,s,r,5,1,!0),l);c.position.copy(t).addScaledVector(o,.5),c.quaternion.setFromUnitVectors(de.DEFAULT_UP,o.normalize()),this.tracerGroup.add(c),this.tracers.push({mesh:c,mat:l,life:0,maxLife:n})}update(t){const e=this.mode==="FINALE"?.35:1,i=t*e;this.elapsed+=t,this.slopMix=Math.min(1,this.slopMix+t*.6);const n=this.mode==="FINALE"?.82:this.stage==="STAGE2_CORE"?.34:.2,s=Math.sin(this.elapsed*13.7)*Math.sin(this.elapsed*4.3)>.88?.28:0;this.glitchLevel=Math.min(1,n+s);const o=Math.sin(this.elapsed*1.65)*2.2,r=Math.sin(this.elapsed*1.15)*.028;if(this.deps.onAtmosphereChange(this.slopMix,this.glitchLevel,o,r),this.deps.audio.updateGlitchStutter(this.mode==="DRIVING"||this.mode==="ON_FOOT",t),this.gagTimer-=t,this.gagTimer<=0&&this.mode!=="FINALE"){this.gagTimer=3.2;const l=[["NaN ★","RATE US 5 STARS OR ELSE"],["4.999999 ★","SYNERGY: 404%"],["∞ ★","GENERATED IN 0.04s"],["0.00 ★","ALGORITHM ANGRY"]];this.gagIndex=(this.gagIndex+1)%l.length,this.deps.gameState.ratingOverride=l[this.gagIndex][0],this.deps.gameState.ratingTag=l[this.gagIndex][1]}this.floatingHands.forEach((l,c)=>{l.position.y=(c===0?8.2:9.4)+Math.sin(this.elapsed*1.9+c*2)*.9,l.rotation.y+=i*(c===0?.65:-.55)}),this.floatingCabs.forEach((l,c)=>{l.rotation.x+=i*(.4+c*.2),l.rotation.y+=i*(.6-c*.15),l.position.y+=Math.sin(this.elapsed*3.1+c)*.015}),this.wireRings.forEach((l,c)=>{l.rotation.x+=i*(.5+c*.25),l.rotation.y+=i*(.7-c*.18);const h=.92+Math.sin(this.elapsed*2.2+c)*.14;l.scale.setScalar(h)});for(const l of this.portalMats)l.uniforms.uTime.value=this.elapsed;for(const l of this.popups)l.alive&&(l.phase+=i*2.6,l.mesh.position.y=l.y+Math.sin(l.phase)*.24,l.mesh.lookAt(this.deps.camera.position));if(this.coreGroup.visible){this.coreGroup.position.y=Se.y+Math.sin(this.elapsed*1.8)*.65,this.coreMesh.rotation.x+=i*.9,this.coreMesh.rotation.y+=i*1.3,this.coreCage.rotation.y-=i*1.1,this.coreFlash>0&&(this.coreFlash-=i,this.coreMat.emissive.setHex(this.coreFlash>0?16777215:16723622));for(const l of this.nodes){if(!l.alive)continue;l.angle+=i*1.05,l.x=Se.x+Math.cos(l.angle)*6.8,l.y=this.coreGroup.position.y-2.4+Math.sin(this.elapsed*2.5+l.angle)*.6,l.z=Se.z+Math.sin(l.angle)*6.8,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.y+=i*2.4,l.flashTimer>0&&(l.flashTimer-=i,l.mat.emissive.setHex(l.flashTimer>0?16777215:3532543));const c=new A(l.x,l.y,l.z),h=new A(Se.x,this.coreGroup.position.y,Se.z),d=new A().subVectors(h,c);l.tether.scale.set(1,d.length(),1),l.tether.position.copy(c).addScaledVector(d,.5),l.tether.quaternion.setFromUnitVectors(de.DEFAULT_UP,d.normalize())}if((this.mode==="DRIVING"||this.mode==="ON_FOOT")&&(this.coreShockwaveCd-=i,this.coreShockwaveCd<=0&&(this.coreShockwaveCd=4.8,this.spawnShockwave(Se.x,Se.z),this.deps.audio.playDistortedChime()),this.coreSummonCd-=i,this.coreSummonCd<=0&&this.drones.filter(l=>l.alive).length<2)){this.coreSummonCd=7.2;const l=Math.random()>.5?-9.5:9.5;this.spawnGlitchDrone(l,12),this.deps.audio.playPortalWhoosh()}}if(this.updateDrones(i),this.updateShockwaves(i),this.updateTracers(t),this.mode==="FINALE"){for(const l of this.confetti)l.vy-=6.5*i,l.mesh.position.x+=l.vx*i,l.mesh.position.y+=l.vy*i,l.mesh.position.z+=l.vz*i,l.mesh.rotation.x+=l.rx*i,l.mesh.rotation.y+=l.ry*i;this.finaleTimer-=t,this.finaleTimer<=0&&this.deps.gameState.setState("ENDING")}else this.mode==="DRIVING"?this.updateDriving(i):this.mode==="ON_FOOT"?this.updateOnFoot(i):this.deps.audio.updateVehicleAudio(0,0,0,!1);this.deps.hud.updateAct4(this.getSnapshot())}updateDriving(t){const{input:e,taxi:i,city:n,particles:s,audio:o,cameraRig:r}=this.deps,l=e.getDriveInput(),c=i.update(t,l,n.aabbs);for(const h of c.collisions)s.emitCollisionSparks(h.point.x,.2,h.point.z,h.normal.x,h.normal.z),o.playCollision(h.impactSpeed),r.addShake(Math.min(1,h.impactSpeed/18));if(c.driftIntensity>.16&&c.speedMs>4)for(this.smokeTimer+=t;this.smokeTimer>=.028;)this.smokeTimer-=.028,s.emitDriftSmoke(c.rearLeftWorld.x,c.rearLeftWorld.y,c.rearLeftWorld.z,i.vx,i.vz,c.driftIntensity),s.emitDriftSmoke(c.rearRightWorld.x,c.rearRightWorld.y,c.rearRightWorld.z,i.vx,i.vz,c.driftIntensity);this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.16,this.updateStreetlightPool()),o.updateVehicleAudio(c.speedKmh,Math.max(l.throttle,l.brake),c.driftIntensity,!0),r.updateChase(t,i.root.position,i.heading,c.speedMs)}updateOnFoot(t){const{input:e,camera:i,audio:n}=this.deps;n.updateVehicleAudio(0,0,0,!1);const{dx:s,dy:o}=e.consumeMouseDelta(),r=.0022;this.playerYaw-=s*r,this.playerPitch=Math.max(-.8,Math.min(.95,this.playerPitch-o*r));const l=(e.isKeyDown("KeyW")||e.isKeyDown("ArrowUp")?1:0)-(e.isKeyDown("KeyS")||e.isKeyDown("ArrowDown")?1:0),c=(e.isKeyDown("KeyD")||e.isKeyDown("ArrowRight")?1:0)-(e.isKeyDown("KeyA")||e.isKeyDown("ArrowLeft")?1:0),h=e.isKeyDown("ShiftLeft")||e.isKeyDown("ShiftRight"),d=h?9.4:5.8;let u=-Math.sin(this.playerYaw)*l+Math.cos(this.playerYaw)*c,p=-Math.cos(this.playerYaw)*l-Math.sin(this.playerYaw)*c;const g=Math.hypot(u,p);g>1e-4&&(u=u/g*d,p=p/g*d,this.bobPhase+=t*(h?13:8.5)),this.playerX+=u*t,this.playerZ+=p*t,this.resolvePlayerCollisions(.55),this.fireCooldown>0&&(this.fireCooldown-=t),this.reloadTimer>0&&(this.reloadTimer-=t,this.reloadTimer<=0&&(this.ammo=this.maxAmmo)),e.isMouseButtonDown(0)&&this.tryFire(),this.muzzleFlashTimer>0?(this.muzzleFlashTimer-=t,this.muzzleFlashMesh.visible=!0,this.muzzleFlashMesh.rotation.z=Math.random()*Math.PI,this.muzzleLight.intensity=9):(this.muzzleFlashMesh.visible=!1,this.muzzleLight.intensity=0),this.recoilKick*=Math.exp(-16*t),this.recoilPitch*=Math.exp(-12*t),this.swayX+=(-s*5e-4-this.swayX)*(1-Math.exp(-12*t)),this.swayY+=(o*4e-4-this.swayY)*(1-Math.exp(-12*t));const x=g>1e-4?Math.cos(this.bobPhase*.5)*.012:0,m=g>1e-4?Math.abs(Math.sin(this.bobPhase))*.018:0,f=this.reloadTimer>0?Math.sin((1-this.reloadTimer/1.15)*Math.PI):0;this.weaponRoot.position.set(.28+x+this.swayX,-.26-m+this.swayY-f*.14,-.46+this.recoilKick),this.weaponRoot.rotation.set(this.recoilKick*1.4-f*.65,this.swayX*2,f*.35);let y=0,_=0;if(this.fpsShakeTrauma>.001){const S=this.fpsShakeTrauma*this.fpsShakeTrauma*.14;y=(Math.random()*2-1)*S,_=(Math.random()*2-1)*S,this.fpsShakeTrauma=Math.max(0,this.fpsShakeTrauma-t*3.8)}i.position.set(this.playerX+y,1.65+m*.6+_,this.playerZ),i.rotation.order="YXZ",i.rotation.y=this.playerYaw,i.rotation.x=this.playerPitch+this.recoilPitch,this.lightUpdateTimer-=t,this.lightUpdateTimer<=0&&(this.lightUpdateTimer=.2,this.updateStreetlightPoolAt(this.playerX,this.playerZ))}updateDrones(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(const n of this.drones){if(n.flashTimer>0&&(n.flashTimer-=t,n.bodyMat.emissiveIntensity=n.flashTimer>0?2.5:.42),!n.alive){n.deathTilt<Math.PI/2-.05&&(n.deathTilt+=t*4,n.group.rotation.x=-n.deathTilt);continue}const s=e-n.x,o=i-n.z,r=Math.hypot(s,o);n.group.rotation.y=Math.atan2(s,o),n.strafeTimer-=t,n.strafeTimer<=0&&(n.strafeDir*=-1,n.strafeTimer=1.1+Math.random()*1.4);const l=r>.01?s/r:0,c=r>.01?o/r:1;if(n.x+=-c*n.strafeDir*2.4*t,n.z+=l*n.strafeDir*2.4*t,n.x=Math.max(-14,Math.min(14,n.x)),n.z=Math.max(-24,Math.min(26,n.z)),n.group.position.set(n.x,Math.sin(this.elapsed*6+n.x)*.14,n.z),this.mode==="ON_FOOT"&&r<34&&(n.fireCooldown-=t,n.fireCooldown<=0)){n.fireCooldown=1.85+Math.random()*1.1,this.deps.audio.playEnemyShot();const h=new A(e+(Math.random()-.5)*1.8,1.35,i+(Math.random()-.5)*1.8);this.spawnTracer(new A(n.x,1.4,n.z),h,Math.random()>.5?16727462:3532543,.14,.024),Math.hypot(h.x-e,h.z-i)<1.1&&this.damagePlayer(6)}}}updateShockwaves(t){const e=this.mode==="DRIVING"?this.deps.taxi.root.position.x:this.playerX,i=this.mode==="DRIVING"?this.deps.taxi.root.position.z:this.playerZ;for(let n=this.shockwaves.length-1;n>=0;n--){const s=this.shockwaves[n];s.radius+=t*13.5,s.mesh.scale.setScalar(s.radius),s.mat.opacity=Math.max(0,(1-s.radius/s.maxRadius)*.82),!s.hitPlayer&&Math.abs(Math.hypot(e-s.x,i-s.z)-s.radius)<1.15&&(s.hitPlayer=!0,this.damagePlayer(10)),s.radius>=s.maxRadius&&(this.dynamicGroup.remove(s.mesh),s.mesh.geometry.dispose(),s.mat.dispose(),this.shockwaves.splice(n,1))}}damagePlayer(t){this.mode!=="DRIVING"&&this.mode!=="ON_FOOT"||(this.hp=Math.max(0,this.hp-t),this.fpsShakeTrauma=Math.min(1,this.fpsShakeTrauma+.36),this.deps.cameraRig.addShake(.26),this.deps.audio.playPlayerDamage(),this.deps.hud.flashDamage(),this.hp<=0&&(this.mode="DEAD",this.weaponRoot.visible=!1,this.deps.input.exitPointerLock(),this.deps.hud.setFlatlinedVisible(!0,"ACT 4")))}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life+=t,i.life>=i.maxLife?(this.tracerGroup.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.tracers.splice(e,1)):i.mat.opacity=(1-i.life/i.maxLife)*.92}}resolvePlayerCollisions(t){const e=[...this.deps.city.aabbs,this.deps.taxi.getTaxiAABB()];for(let i=0;i<3;i++)for(const n of e){const s=Math.max(n.minX,Math.min(this.playerX,n.maxX)),o=Math.max(n.minZ,Math.min(this.playerZ,n.maxZ)),r=this.playerX-s,l=this.playerZ-o,c=r*r+l*l;if(!(c>=t*t))if(c>1e-6){const h=Math.sqrt(c),d=t-h;this.playerX+=r/h*d,this.playerZ+=l/h*d}else this.playerX+=t}}updateStreetlightPool(){const t=this.deps.taxi.root.position;this.updateStreetlightPoolAt(t.x,t.z)}updateStreetlightPoolAt(t,e){const i=this.deps.city.streetlights,n=this.deps.streetLightPool;this.nearestLamps.length=0;for(let s=0;s<i.length;s++){const o=i[s],r=o.x-t,l=o.z-e;this.nearestLamps.push({anchor:o,distSq:r*r+l*l})}this.nearestLamps.sort((s,o)=>s.distSq-o.distSq);for(let s=0;s<n.length;s++){const o=this.nearestLamps[s];o&&n[s].position.set(o.anchor.x,o.anchor.y,o.anchor.z)}}}function Yv(){const a=document.getElementById("game-canvas"),t=document.getElementById("ui-root"),e=new nx({canvas:a,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=tl,e.toneMappingExposure=1.08,e.outputColorSpace=ve,e.shadowMap.enabled=!0,e.shadowMap.type=ah;const i=new zh,n=new et(1450552);i.background=n,i.fog=new cl(1450552,.0072),i.environment=bx(e);const s=new wx;i.add(s.mesh);const o=new Je(56,window.innerWidth/window.innerHeight,.08,260);o.position.set(0,6,-12),i.add(o);const r=new lx(e),l=new cx(i,o);r.addPass(l);const c=new Ms(new Ht(window.innerWidth,window.innerHeight),.34,.42,.9);r.addPass(c);const h=new ux;r.addPass(h);const d=new ed({uniforms:{tDiffuse:{value:null},uTime:{value:0},uGlitch:{value:0}},vertexShader:`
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
    `});r.addPass(d);const u=new np(6127298,2826782,.78);i.add(u);const p=new qr(9812223,1.08);p.position.set(42,68,-28),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.camera.near=10,p.shadow.camera.far=180;const g=56;p.shadow.camera.left=-g,p.shadow.camera.right=g,p.shadow.camera.top=g,p.shadow.camera.bottom=-g,p.shadow.bias=-5e-4,i.add(p),i.add(p.target);const x=new qr(7182824,.45);x.position.set(-55,38,48),x.castShadow=!1,i.add(x);const m=[];for(let v=0;v<6;v++){const F=new bi(16757836,18,32,1.75);F.position.set(0,6.5,0),i.add(F),m.push(F)}const f=_x();i.add(f.group);const y=new Ex(f.manholePositions);i.add(y.group);const _=new Mv;i.add(_.root);const S=new Cx(480);i.add(S.points);const R=new Ax(2800,190);i.add(R.group);const b=new fx,T=new mx,C=new Tv,w=new gx,M=new wv;M.init();const P=new xx(o),N=new Sv(f.pickupSpots,b);i.add(N.group);const z=()=>w.unlock();window.addEventListener("pointerdown",z,{once:!0}),window.addEventListener("keydown",z,{once:!0});const B=(v,F=!0)=>{const Z=_.setVehicle(v);w.setVehicleProfile(v),H.setActiveVehicleUI(v),F&&(w.unlock(),w.playCarSwitch(),H.showToast(`${Z.name} · ${Z.drivetrain}`,"info"))};let G=null;const H=new Nv(t,b,{onStartShift:()=>{w.unlock(),b.startShift(),M.getState().playing||M.play()},onStartAct:v=>{w.unlock(),b.startAct(v),M.getState().playing||M.play()},onStartFreeRoam:()=>{w.unlock(),b.startFreeRoam(),M.getState().playing||M.play()},onStartRace:v=>{w.unlock(),G?.configure(v),b.startRace(),M.getState().playing||M.play()},onSelectVehicle:v=>B(v,!0),onReplayAct:()=>{w.unlock(),b.restartCurrentAct()},onReturnToMenu:()=>{w.unlock(),b.returnToMenu()},onAcceptCookies:()=>{w.unlock(),w.playErrorBeep(),b.addCash(5),H.showToast("+$5 data synergy bonus","gold")},onRadioToggle:()=>{w.unlock(),M.togglePlay()},onRadioPrev:()=>{w.unlock(),M.prev()},onRadioNext:()=>{w.unlock(),M.next()},onRadioVolume:v=>{C.update({musicVolume:v})},onRadioFiles:v=>{w.unlock();const F=M.addLocalFiles(v);F>0&&H.showToast(`Loaded ${F} local track${F>1?"s":""} into radio`,"gold")},onRadioMode:v=>{w.unlock(),M.setMode(v)},onRadioYouTubeUrl:v=>{w.unlock();const F=M.loadYouTubeUrl(v);F.ok&&H.showToast(`Streaming: ${F.label}`,"gold")},onSettingsChange:v=>{C.update(v)},onSettingsReset:()=>{C.reset(),H.showToast("Settings reset to defaults","info")}});M.mountYouTubeContainer(H.getYouTubeMountElement()),M.onChange(v=>H.updateRadioState(v)),M.onNotice((v,F)=>H.showToast(v,F)),window.addEventListener("dragover",v=>{v.preventDefault()}),window.addEventListener("drop",v=>{if(v.preventDefault(),v.dataTransfer?.files&&v.dataTransfer.files.length>0){w.unlock();const F=M.addLocalFiles(v.dataTransfer.files);F>0&&H.showToast(`Added ${F} track${F>1?"s":""} to radio!`,"gold")}});const K=new Sx(b,w,P,S,H);i.add(K.group);const V=v=>{H.applySettings(v),w.setVolumes(v.masterVolume,v.sfxVolume),M.setMasterVolume(v.masterVolume),M.setVolume(v.musicVolume),_.steerSensitivity=v.steerSensitivity,P.viewMode=v.defaultCamera,v.graphics==="LOW"?(e.setPixelRatio(1),f.reflector.visible=!1,R.setDensity(.3),c.enabled=!1,d.enabled=!1,K.setMaxActiveTraffic(8)):v.graphics==="MEDIUM"?(e.setPixelRatio(Math.min(window.devicePixelRatio,1.35)),f.reflector.visible=!0,R.setDensity(.62),c.enabled=!0,d.enabled=!0,K.setMaxActiveTraffic(16)):(e.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.reflector.visible=!0,R.setDensity(1),c.enabled=!0,d.enabled=!0,K.setMaxActiveTraffic(24)),e.setSize(window.innerWidth,window.innerHeight),r.setSize(window.innerWidth,window.innerHeight),c.setSize(window.innerWidth,window.innerHeight)};C.onChange(V);const rt=new Dv({scene:i,gameState:b,input:T,audio:w,cameraRig:P,particles:S,taxi:_,hud:H,streetLightPool:m});G=rt;const mt=new Fv({gameState:b,input:T,audio:w,cameraRig:P,city:f,cityChaos:K,particles:S,taxi:_,hud:H,streetLightPool:m}),At=new zv({gameState:b,input:T,audio:w,cameraRig:P,city:f,cityChaos:K,particles:S,taxi:_,passengers:N,hud:H,streetLightPool:m}),Xt=new Uv({scene:i,camera:o,canvas:a,gameState:b,input:T,audio:w,cameraRig:P,city:f,cityChaos:K,particles:S,taxi:_,hud:H,streetLightPool:m});let Jt=0,q=0;const at=new et(1450552),lt=new et(1322020),nt=new Hv({scene:i,camera:o,canvas:a,gameState:b,input:T,audio:w,cameraRig:P,city:f,cityChaos:K,particles:S,taxi:_,hud:H,streetLightPool:m,onAtmosphereChange:(v,F,Z)=>{Jt=v,q=F,s.setAlienAtmosphere(v,F),i.fog.color.copy(at).lerp(lt,v),i.fog.density=.0072+v*.0022,d.uniforms.uGlitch.value=Z}});let bt=0,Bt=0,Kt=0;const fe=f.flickeringNeons.map(v=>v.material.emissive.clone()),$t=new qv({scene:i,camera:o,canvas:a,gameState:b,input:T,audio:w,cameraRig:P,city:f,particles:S,taxi:_,hud:H,streetLightPool:m,onAtmosphereChange:(v,F,Z,Q)=>{if(bt=v,Kt=Z,Bt=Q,s.setSlopMix(v),v>.01){const $=performance.now()*18e-5%1,Ft=new et().setHSL($,.58,.14);i.fog.color.copy(at).lerp(Ft,v*.72),i.fog.density=.0072+v*.0014}else i.fog.color.copy(at),i.fog.density=.0072,f.flickeringNeons.forEach(($,Ft)=>{$.material.emissive.copy(fe[Ft])});d.uniforms.uGlitch.value=F}}),Te=new Map([["FREE_ROAM",mt],["RACE",rt],["ACT1_TAXI",At],["ACT2_HITMAN",Xt],["ACT3_UFO",nt],["ACT4_GLITCH",$t]]);let D=null;b.events.on("act:restart",({act:v})=>{const F=Te.get(v);F&&F===D&&F.reset()}),b.events.on("state:change",({to:v})=>{const F=v==="RACE";f.group.visible=!F,y.group.visible=!F,F&&N.setVisible(!1);const Z=v==="MENU"||v==="FREE_ROAM"||v==="ACT1_TAXI"||v==="ACT2_HITMAN"||v==="ACT3_UFO";if(K.group.visible=Z,(!Z||v==="MENU"||v==="FREE_ROAM")&&K.updateNavChevron(_.root.position,0,0,5104639,0,!1),v==="TRANSITION"){D?.exit(),D=null,w.playTeaserSting();return}if(v==="ENDING"||v==="MENU"){D?.exit(),D=null,o.rotation.z=0,bt=0,Bt=0,Kt=0,s.setSlopMix(0),s.setAlienAtmosphere(0,0),i.fog.color.copy(at),i.fog.density=.0072,d.uniforms.uGlitch.value=0,v==="ENDING"&&w.playBrokenFanfare();return}const Q=Te.get(v)??null;Q!==D&&(D?.exit(),D=Q,D?.enter())}),b.events.on("fare:pickup",()=>w.playPickup()),b.events.on("fare:dropoff",()=>w.playDropoff());const gt=()=>b.state==="ACT2_HITMAN"&&Xt.getSnapshot().phase==="ON_FOOT"||b.state==="ACT3_UFO"&&nt.getSnapshot().mode==="ON_FOOT"||b.state==="ACT4_GLITCH"&&$t.getSnapshot().mode==="ON_FOOT";T.onKeyPress("KeyM",()=>{w.unlock();const v=w.toggleMute();M.setMuted(v),b.setMuted(v)}),T.onKeyPress("KeyV",()=>{if(gt())return;w.unlock();const v=_.cycleVehicle();w.setVehicleProfile(v.id),H.setActiveVehicleUI(v.id),w.playCarSwitch(),H.showToast(`${v.name} · ${v.drivetrain}`,"info")}),T.onKeyPress("KeyC",()=>{gt()||b.state==="MENU"||(P.cycleViewMode(),H.showToast(`CAMERA: ${P.getViewModeLabel()}`,"info"))}),T.onKeyPress("BracketLeft",()=>{w.unlock(),M.prev(),H.showToast(`RADIO: ${M.getState().title}`,"info")}),T.onKeyPress("BracketRight",()=>{w.unlock(),M.next(),H.showToast(`RADIO: ${M.getState().title}`,"info")}),T.onKeyPress("KeyP",()=>{w.unlock();const v=M.togglePlay();H.showToast(v?`PLAYING: ${M.getState().title}`:"RADIO PAUSED","info")}),T.onKeyPress("KeyN",()=>{w.unlock(),b.state!=="TRANSITION"&&b.state!=="FREE_ROAM"&&b.state!=="RACE"&&b.triggerNextActTeaser()}),T.onKeyPress("KeyR",()=>{w.unlock(),b.state==="MENU"?b.startShift():b.restartCurrentAct()}),window.__FIVE_STARS__={getState:()=>({state:b.state,cash:b.cash,score:b.score,combo:b.combo,rating:b.rating,ratingTag:b.ratingTag,faresCompleted:b.faresCompleted,contractsCompleted:b.contractsCompleted,weirdness:b.weirdness,muted:b.muted,speedKmh:_.getSpeedKmh(),driftIntensity:_.driftIntensity,boostCharge:_.boostCharge,vehicleId:_.vehicleId,gear:_.gear,cameraMode:P.getViewModeLabel(),radio:M.getState(),taxi:{x:Math.round(_.root.position.x*100)/100,z:Math.round(_.root.position.z*100)/100,heading:Math.round(_.heading*1e3)/1e3},passenger:N.getSnapshot(_.root.position),race:rt.getSnapshot(),settings:C.get(),act2:Xt.getSnapshot(),act3:nt.getSnapshot(),act4:$t.getSnapshot()}),startShift:()=>{w.unlock(),b.startShift()},startFreeRoam:()=>{w.unlock(),b.startFreeRoam()},startRace:v=>{w.unlock(),v&&rt.configure({trackId:v}),b.startRace()},nextAct:()=>{w.unlock(),b.triggerNextActTeaser()},restart:()=>{w.unlock(),b.restartCurrentAct()}},_.reset(0,0,0),At.updateStreetlightPool(),P.updateMenuOrbit(.016,_.root.position),H.syncScreens("MENU");const ot=()=>{const v=window.innerWidth,F=window.innerHeight;o.aspect=v/F,o.updateProjectionMatrix(),e.setSize(v,F),r.setSize(v,F),c.setSize(v,F)};window.addEventListener("resize",ot);let pt=performance.now(),it=0,Vt=0,Mt=0;const L=v=>{requestAnimationFrame(L);const F=Math.min(.05,Math.max(.001,(v-pt)/1e3));if(pt=v,it+=F,Vt++,Mt+=F,Mt>=.4&&(H.updateFps(Vt/Mt),Vt=0,Mt=0),b.state==="MENU"||b.state==="TRANSITION"||b.state==="ENDING"?(P.updateMenuOrbit(F,_.root.position),w.updateVehicleAudio(0,0,0,!1)):D&&D.update(F),b.state==="ACT4_GLITCH"&&bt>.05){o.rotation.z=Bt*bt;const ft=$t.getSnapshot().mode==="ON_FOOT"?68:58;o.fov=ft+Kt*bt,o.updateProjectionMatrix()}const Q=b.state==="ACT2_HITMAN"&&Xt.getSnapshot().phase==="ON_FOOT"||b.state==="ACT3_UFO"&&nt.getSnapshot().mode==="ON_FOOT"||b.state==="ACT4_GLITCH"&&$t.getSnapshot().mode==="ON_FOOT"?o.position:_.root.position;p.position.set(Q.x+42,68,Q.z-28),p.target.position.copy(Q),p.target.updateMatrixWorld();const $=Math.sin(it*3.4)>.35;for(const ft of f.blinkingLights)ft.visible=$;const Ft=bt>.2?.35:Jt>.2?.55-q*.2:.84;for(let ft=0;ft<f.flickeringNeons.length;ft++){const _t=f.flickeringNeons[ft],ue=Math.sin(it*(Jt>.2||bt>.2?29:19)+_t.seed)*Math.sin(it*5.3+_t.seed*.4);if(_t.material.emissiveIntensity=ue>Ft?_t.baseIntensity*.22:_t.baseIntensity,bt>.1){const ct=(it*.7+ft*.33)%1;_t.material.emissive.setHSL(ct,.95,.55)}}s.update(it,o.position),y.update(F),S.update(F),R.update(it,o.position),d.uniforms.uTime.value=it,r.render()};requestAnimationFrame(L)}Yv();
